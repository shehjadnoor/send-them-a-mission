// live sync over firestore REST, demo mode without config
import { FIREBASE_CONFIG } from "./firebase-config.js?v=63";

export const liveMode = FIREBASE_CONFIG?.apiKey ? "firebase" : "demo";

const BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents`;

// plain js value -> firestore REST value
function enc(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === "string") return { stringValue: v };
  if (typeof v === "boolean") return { booleanValue: v };
  if (typeof v === "number") return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
}
function dec(v) {
  if (!v) return null;
  if ("nullValue" in v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(dec);
  if ("mapValue" in v) return Object.fromEntries(
    Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)]));
  return null;
}
const encFields = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, enc(v)]));
const decFields = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, dec(v)]));

async function fsFetch(path, options = {}) {
  // a hung request must not leave buttons stuck forever
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15000);
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...options,
      signal: ctl.signal,
      headers: { "Content-Type": "application/json" },
    });
  } finally { clearTimeout(timer); }
  if (!res.ok) throw new Error(`firestore ${res.status}`);
  return res.json();
}

const localListeners = new Set();
const channel = "BroadcastChannel" in window ? new BroadcastChannel("send-them-a-mission") : null;
const localKey = (id) => `live-mission-${id}`;

export function newLiveId() {
  // link id is the only key, keep it unguessable
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return [...bytes].map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 20);
}

export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}
export function newSenderKey() {
  return [...crypto.getRandomValues(new Uint8Array(16))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createLiveMission(mission) {
  const id = newLiveId();
  // sender key stays on the sender device, only its hash goes to the cloud,
  // so the receiver cannot approve their own proof through the API
  const senderKey = newSenderKey();
  // proof encryption keypair: public half in the cloud, private half
  // stays on the sender device, so only the sender can read proof
  const pair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]);
  const senderPub = JSON.stringify(await crypto.subtle.exportKey("jwk", pair.publicKey));
  const senderPriv = JSON.stringify(await crypto.subtle.exportKey("jwk", pair.privateKey));
  const record = { id, mission, status: "sent", createdAt: Date.now(), deadline: null,
    proof: "", reactions: [], senderHash: await sha256Hex(senderKey), senderPub };
  if (liveMode === "firebase") {
    await fsFetch(`/missions?documentId=${encodeURIComponent(id)}`, {
      method: "POST",
      body: JSON.stringify({ fields: encFields(record) }),
    });
  } else {
    localStorage.setItem(localKey(id), JSON.stringify(record));
    channel?.postMessage({ id });
  }
  bumpCounter("sent");
  return { ...record, senderKey, senderPriv };
}

export async function updateLive(id, patch) {
  if (liveMode === "firebase") {
    const mask = Object.keys(patch).map((k) => `updateMask.fieldPaths=${k}`).join("&");
    await fsFetch(`/missions/${encodeURIComponent(id)}?${mask}`, {
      method: "PATCH",
      body: JSON.stringify({ fields: encFields(patch) }),
    });
    return;
  }
  const raw = localStorage.getItem(localKey(id));
  if (!raw) return;
  const record = { ...JSON.parse(raw), ...patch };
  localStorage.setItem(localKey(id), JSON.stringify(record));
  channel?.postMessage({ id });
  localListeners.forEach((fn) => fn(id));
}

export async function getLive(id) {
  if (liveMode === "firebase") {
    try {
      const doc = await fsFetch(`/missions/${encodeURIComponent(id)}`);
      return decFields(doc.fields);
    } catch {
      return null;
    }
  }
  const raw = localStorage.getItem(localKey(id));
  return raw ? JSON.parse(raw) : null;
}

export function subscribeLive(id, onChange) {
  if (liveMode === "firebase") {
    let last = "";
    let stopped = false;
    let seq = 0;
    let delivered = 0;
    const poll = async () => {
      if (document.hidden) return;
      const mine = ++seq;
      const record = await getLive(id);
      if (record && !stopped && mine > delivered) {
        delivered = mine;
        const key = JSON.stringify(record);
        if (key !== last) { last = key; onChange(record); }
      }
    };
    poll();
    const timer = setInterval(poll, 2000);
    return () => { stopped = true; clearInterval(timer); };
  }
  const emit = async () => {
    const record = await getLive(id);
    if (record) onChange(record);
  };
  const onMsg = (e) => { if (e.data?.id === id) emit(); };
  const onStorage = (e) => { if (e.key === localKey(id)) emit(); };
  channel?.addEventListener("message", onMsg);
  window.addEventListener("storage", onStorage);
  const onLocal = (changedId) => { if (changedId === id) emit(); };
  localListeners.add(onLocal);
  emit();
  return () => {
    channel?.removeEventListener("message", onMsg);
    window.removeEventListener("storage", onStorage);
    localListeners.delete(onLocal);
  };
}

// counters
const countersKey = "stm-counters";
function localCounters() {
  try { return { sent: 0, completed: 0, opened: 0, accepted: 0, ...JSON.parse(localStorage.getItem(countersKey)) }; }
  catch { return { sent: 0, completed: 0, opened: 0, accepted: 0 }; }
}
export async function bumpCounter(kind) {
  if (liveMode === "firebase") {
    try {
      await fsFetch(":commit", {
        method: "POST",
        body: JSON.stringify({
          writes: [{
            transform: {
              document: `projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/counters/global`,
              fieldTransforms: [{ fieldPath: kind, increment: { integerValue: "1" } }],
            },
          }],
        }),
      });
    } catch { /* counters are best-effort */ }
    return;
  }
  const c = localCounters();
  c[kind] = (c[kind] || 0) + 1;
  localStorage.setItem(countersKey, JSON.stringify(c));
  channel?.postMessage({ counters: true });
}
export function subscribeCounters(onChange) {
  if (liveMode === "firebase") {
    let stopped = false;
    const poll = async () => {
      if (document.hidden) return;
      try {
        const doc = await fsFetch("/counters/global");
        const d = decFields(doc.fields);
        if (!stopped) onChange({ sent: d.sent || 0, completed: d.completed || 0, opened: d.opened || 0, accepted: d.accepted || 0 });
      } catch {
        // keep the last numbers (or the dashes) instead of flashing fake zeros;
        // the next poll retries in a few seconds
      }
    };
    poll();
    const timer = setInterval(poll, 5000);
    return () => { stopped = true; clearInterval(timer); };
  }
  const emit = () => onChange(localCounters());
  const onMsg = (e) => { if (e.data?.counters) emit(); };
  const onStorage = (e) => { if (e.key === countersKey) emit(); };
  channel?.addEventListener("message", onMsg);
  window.addEventListener("storage", onStorage);
  emit();
  return () => {
    channel?.removeEventListener("message", onMsg);
    window.removeEventListener("storage", onStorage);
  };
}

// cloud profile snapshot under a recovery code
export async function saveCloudProfile(code, data) {
  if (liveMode !== "firebase") throw new Error("demo");
  await fsFetch(`/profiles/${encodeURIComponent(code)}?updateMask.fieldPaths=data&updateMask.fieldPaths=updatedAt`, {
    method: "PATCH",
    body: JSON.stringify({ fields: encFields({ data: JSON.stringify(data), updatedAt: Date.now() }) }),
  });
}
export async function loadCloudProfile(code) {
  if (liveMode !== "firebase") return null;
  try {
    const doc = await fsFetch(`/profiles/${encodeURIComponent(code)}`);
    const fields = decFields(doc.fields);
    return fields.data ? JSON.parse(fields.data) : null;
  } catch {
    return null;
  }
}
