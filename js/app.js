import { PRESETS, CATEGORIES, cleanMission, encodeMission, decodeMission, missionId, formatMinutes, bnDigits, dailyPreset, distanceKm } from "./mission.js?v=9";

import { liveMode, createLiveMission, updateLive, getLive, subscribeLive, bumpCounter, subscribeCounters } from "./live.js?v=9";
const $ = (id) => document.getElementById(id);
const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const starsHtml = (n) => `<span class="on">${"★".repeat(n)}</span><span class="off">${"☆".repeat(5 - n)}</span>`;


/* english + bangla */
const STR = {
  en: {
    appTitle: "Send Them a Mission", tagline: "Turn any favour into a game quest.",
    writeMission: "1 · Write the mission", previewSend: "2 · Preview & send",
    from: "From", to: "To", missionTitle: "Mission title", briefing: "Briefing",
    location: "Location", reward: "Reward", forWho: "For", timeLimit: "Time limit",
    difficulty: "Difficulty", surprise: "Surprise me", copyLink: "Copy mission link",
    share: "Share…", downloadCard: "Download card", acceptDare: "Accept if you dare.",
    hint: "Send the link on Messenger, WhatsApp or Facebook. They open it, get the briefing, and the clock starts when they accept. No account for anyone.",
    footer: "Made for friends, partners and brave roommates. Send a dare, watch it happen live.",
    accept: "Accept mission", decline: "Decline", complete: "Mission complete",
    giveUp: "Give up", sendBack: "Send one back", shareResult: "Share result",
    createOwn: "Create your own", incoming: "Incoming mission",
    forFrom: (to, from) => `For ${to} · from ${from}`,
    noBriefing: "No extra briefing. You know what to do.", anywhere: "Anywhere",
    presetLoaded: "Preset loaded — make it yours",
    linkCopied: "Mission link copied — send it to them",
    missionCopied: "Mission copied — paste it anywhere",
    cardDownloaded: "Mission card downloaded", resultCopied: "Result copied",
    copyPrompt: "Copy your mission link:",
    accepted: "Mission accepted. Clock is running.",
    stampDone: "MISSION COMPLETE", stampFail: "MISSION FAILED",
    doneText: (m) => `Well done, ${m.to}. Claim your reward from ${m.from}: ${m.reward}.`,
    declineText: (m) => `${m.to} declined the mission. ${m.from} has been notified in spirit. Shame level: maximum.`,
    giveUpText: (m) => `${m.to} gave up. The mission remains undefeated.`,
    timeoutText: (m) => `Time's up, ${m.to}. The reward "${m.reward}" slips away... this time.`,
    endedText: (m) => `This mission already ended, ${m.to}. Send one back and take revenge.`,
    shareDone: (m) => `Mission complete: ${m.title}. Reward claimed: ${m.reward}.`,
    shareFail: (m) => `Mission failed: ${m.title}. I regret everything.`,
    shareSend: (m) => `${m.to}, you have a mission: ${m.title}. Reward: ${m.reward}.`,
    revenge: "Revenge Mission",
    yourTurn: (back) => `Your turn, ${back.from}. Send one back to ${back.to}.`,
    phFrom: "Your name", phTo: "Their name", phTitle: "Operation Cha Run",
    phDetails: "What exactly must they do?", phPlace: "Nearest cha stall", phReward: "50 hearts",
    minutes: (n) => formatMinutes(n, "en"),
    tracking: "Live tracking", proof: "Proof photo (optional)",
    all: "All", trending: "Trending",
    statusSent: "Sent — waiting for them to open it",
    statusAccepted: "Accepted — clock is running",
    statusComplete: "Mission complete!",
    statusFailed: "Mission failed",
    statusDeclined: "Declined. Ouch.",
    demoHint: "Demo live: syncs across tabs on this device. Connect Firebase (SETUP_LIVE.md) for real two-phone live sync.",
    liveHint: "Live: this panel updates the moment they accept or finish.",
    reactionSent: "Reaction sent", statSent: "missions sent", statDone: "completed", statMode: "live sync", dailyDare: "Daily dare", useDaily: "Use it",
    hearts: "Hearts", groupMission: "Group mission (first to finish wins)",
    addPin: "Add map pin", pinHint: "Tap the map to drop the pin. Pin the shop, not your home.",
    history: "Your missions", resultCard: "Download result card", rematch: "Rematch: Level +1",
    statusSeen: "Opened — they are looking at it", streak: (n) => n ? `🔥 ${n} day streak` : "",
    distanceAway: (km) => `📍 ${km} away`, openMap: "Open in Maps",
    winner: (name) => `🏆 ${name} finished first`, joined: (name) => `${name} joined`,
  },
  bn: {
    appTitle: "মিশন পাঠাও", tagline: "যেকোনো কাজকে গেমের মিশন বানিয়ে ফেলো।",
    writeMission: "১ · মিশন লেখো", previewSend: "২ · দেখো আর পাঠাও",
    from: "কে পাঠাচ্ছে", to: "কার জন্য", missionTitle: "মিশনের নাম", briefing: "বিস্তারিত",
    location: "জায়গা", reward: "পুরস্কার", forWho: "কার জন্য", timeLimit: "সময়সীমা",
    difficulty: "কঠিনতা", surprise: "চমকে দাও", copyLink: "মিশনের লিংক কপি করো",
    share: "শেয়ার করো…", downloadCard: "কার্ড ডাউনলোড", acceptDare: "সাহস থাকলে গ্রহণ করো।",
    hint: "লিংকটা মেসেঞ্জার, হোয়াটসঅ্যাপ বা ফেসবুকে পাঠাও। ওরা খুললেই মিশনের বিস্তারিত দেখবে, গ্রহণ করলেই ঘড়ি চলা শুরু। কারো অ্যাকাউন্ট লাগবে না।",
    footer: "বন্ধু, প্রিয়জন আর সাহসী রুমমেটদের জন্য। ডেয়ার পাঠাও, লাইভ দেখো।",
    accept: "মিশন গ্রহণ করো", decline: "প্রত্যাখ্যান", complete: "মিশন সম্পূর্ণ",
    giveUp: "হাল ছেড়ে দাও", sendBack: "পাল্টা মিশন পাঠাও", shareResult: "ফলাফল শেয়ার করো",
    createOwn: "নিজের মিশন বানাও", incoming: "নতুন মিশন এসেছে",
    forFrom: (to, from) => `${to}-এর জন্য · পাঠিয়েছে ${from}`,
    noBriefing: "আর কোনো বিস্তারিত নেই। তুমি জানো কী করতে হবে।", anywhere: "যেকোনো জায়গায়",
    presetLoaded: "প্রিসেট লোড হয়েছে — এবার নিজের মতো সাজাও",
    linkCopied: "মিশনের লিংক কপি হয়েছে — পাঠিয়ে দাও",
    missionCopied: "মিশন কপি হয়েছে — যেকোনো জায়গায় পেস্ট করো",
    cardDownloaded: "মিশনের কার্ড ডাউনলোড হয়েছে", resultCopied: "ফলাফল কপি হয়েছে",
    copyPrompt: "তোমার মিশনের লিংক কপি করো:",
    accepted: "মিশন গ্রহণ হয়েছে। ঘড়ি চলছে।",
    stampDone: "মিশন সম্পূর্ণ", stampFail: "মিশন ব্যর্থ",
    doneText: (m) => `দারুণ, ${m.to}! ${m.from}-এর কাছ থেকে পুরস্কার বুঝে নাও: ${m.reward}।`,
    declineText: (m) => `${m.to} মিশন প্রত্যাখ্যান করেছে। ${m.from} মনে মনে খবর পেয়ে গেছে। লজ্জা: সর্বোচ্চ।`,
    giveUpText: (m) => `${m.to} হাল ছেড়ে দিয়েছে। মিশন এখনো অপরাজিত।`,
    timeoutText: (m) => `সময় শেষ, ${m.to}। পুরস্কার "${m.reward}" এবার হাতছাড়া হলো...`,
    endedText: (m) => `এই মিশন আগেই শেষ হয়ে গেছে, ${m.to}। পাল্টা মিশন পাঠিয়ে প্রতিশোধ নাও।`,
    shareDone: (m) => `মিশন সম্পূর্ণ: ${m.title}। পুরস্কার পেয়েছি: ${m.reward}।`,
    shareFail: (m) => `মিশন ব্যর্থ: ${m.title}। সবকিছু নিয়ে আফসোস হচ্ছে।`,
    shareSend: (m) => `${m.to}, তোমার জন্য একটা মিশন আছে: ${m.title}। পুরস্কার: ${m.reward}।`,
    revenge: "প্রতিশোধের মিশন",
    yourTurn: (back) => `এবার তোমার পালা, ${back.from}। ${back.to}-কে পাল্টা মিশন পাঠাও।`,
    phFrom: "তোমার নাম", phTo: "ওর নাম", phTitle: "অপারেশন চা রান",
    phDetails: "ঠিক কী করতে হবে ওকে?", phPlace: "কাছের চায়ের দোকান", phReward: "৫০ হার্ট",
    minutes: (n) => formatMinutes(n, "bn"),
    tracking: "লাইভ ট্র্যাকিং", proof: "প্রমাণের ছবি (ঐচ্ছিক)",
    all: "সব", trending: "ট্রেন্ডিং",
    statusSent: "পাঠানো হয়েছে — ওর খোলার অপেক্ষায়",
    statusAccepted: "গ্রহণ করেছে — ঘড়ি চলছে",
    statusComplete: "মিশন সম্পূর্ণ!",
    statusFailed: "মিশন ব্যর্থ",
    statusDeclined: "প্রত্যাখ্যান করেছে। আহারে।",
    demoHint: "ডেমো লাইভ: এই ডিভাইসের ট্যাবগুলোর মধ্যে সিঙ্ক হয়। আসল দুই-ফোন লাইভ সিঙ্কের জন্য Firebase যোগ করো (SETUP_LIVE.md)।",
    liveHint: "লাইভ: ও গ্রহণ বা শেষ করলেই এই প্যানেল আপডেট হবে।",
    reactionSent: "রিঅ্যাকশন পাঠানো হয়েছে", statSent: "মিশন পাঠানো", statDone: "সম্পূর্ণ", statMode: "লাইভ সিঙ্ক", dailyDare: "আজকের ডেয়ার", useDaily: "এটা নাও",
    hearts: "হার্ট", groupMission: "গ্রুপ মিশন (আগে শেষ করলেই জয়)",
    addPin: "ম্যাপ পিন যোগ করো", pinHint: "ম্যাপে ট্যাপ করে পিন বসাও। দোকানে পিন দাও, বাসায় না।",
    history: "তোমার মিশনগুলো", resultCard: "রেজাল্ট কার্ড ডাউনলোড", rematch: "রিম্যাচ: লেভেল +১",
    statusSeen: "খুলেছে — দেখছে এখন", streak: (n) => n ? `🔥 ${bnDigits(n)} দিনের স্ট্রিক` : "",
    distanceAway: (km) => `📍 ${km} দূরে`, openMap: "ম্যাপে খোলো",
    winner: (name) => `🏆 ${name} সবার আগে শেষ করেছে`, joined: (name) => `${name} যোগ দিয়েছে`,
  },
};
let lang = "en";
const t = (key, arg) => {
  const v = STR[lang][key] ?? STR.en[key];
  return typeof v === "function" ? v(arg) : v;
};
function setLang(next, rerender = true) {
  lang = next === "bn" ? "bn" : "en";
  document.documentElement.lang = lang;
  try { localStorage.setItem("mission-lang", lang); } catch { /* private mode */ }
  $("langEn").classList.toggle("active", lang === "en");
  $("langBn").classList.toggle("active", lang === "bn");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $("newMissionBtn").textContent = t("createOwn");
  $("fromInput").placeholder = t("phFrom");
  $("toInput").placeholder = t("phTo");
  $("titleInput").placeholder = t("phTitle");
  $("detailsInput").placeholder = t("phDetails");
  $("placeInput").placeholder = t("phPlace");
  $("rewardInput").placeholder = t("phReward");
  for (const opt of $("categoryInput").options) {
    opt.textContent = lang === "bn" ? CATEGORIES[opt.value].labelBn : CATEGORIES[opt.value].label;
  }
  for (const opt of $("minutesInput").options) opt.textContent = t("minutes", Number(opt.value));
  if (rerender) {
    renderPresets();
    // if the form still holds an untouched preset, swap it to the new language
    const current = $("titleInput").value;
    const match = PRESETS.find((p) => p.title === current || p.titleBn === current);
    if (match && !$("creator").hidden) {
      const keep = readForm();
      writeForm({ ...presetFor(match), from: keep.from, to: keep.to });
    } else refresh();
  }
}

let toastTimer;
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function fillCard(prefix, m) {
  const cat = CATEGORIES[m.category];
  $(prefix + "Kicker").textContent = `${cat.icon} ${t("incoming")} · ${lang === "bn" ? cat.labelBn : cat.label}`;
  $(prefix + "Title").textContent = m.title;
  $(prefix + "FromTo").textContent = STR[lang].forFrom(m.to, m.from);
  $(prefix + "Details").textContent = m.details || t("noBriefing");
  $(prefix + "Place").textContent = m.place || t("anywhere");
  $(prefix + "Time").textContent = formatMinutes(m.minutes, lang);
  $(prefix + "Diff").innerHTML = starsHtml(m.difficulty);
  $(prefix + "Reward").textContent = m.reward;
  const heartsEl = $(prefix + "Hearts");
  if (heartsEl) heartsEl.textContent = "♥".repeat(m.hearts || 2) + (m.level > 1 ? `  Lv.${m.level}` : "");
}

/* creator */
let pinCoords = null;
let dailyKey = "";
let missionLevel = 1;
function readForm() {
  return cleanMission({
    from: $("fromInput").value,
    to: $("toInput").value,
    title: $("titleInput").value,
    details: $("detailsInput").value,
    place: $("placeInput").value,
    reward: $("rewardInput").value,
    category: $("categoryInput").value,
    minutes: $("minutesInput").value,
    difficulty: $("difficultyInput").value,
    hearts: $("heartsInput").value,
    group: $("groupInput").checked,
    lat: pinCoords?.lat ?? null, lng: pinCoords?.lng ?? null,
    daily: dailyKey, level: missionLevel,
    lang,
  });
}

function writeForm(m) {
  $("fromInput").value = m.from === "Someone" ? "" : m.from;
  $("toInput").value = m.to === "Agent" ? "" : m.to;
  $("titleInput").value = m.title;
  $("detailsInput").value = m.details;
  $("placeInput").value = m.place;
  $("rewardInput").value = m.reward;
  $("categoryInput").value = m.category;
  $("minutesInput").value = String(m.minutes);
  if ($("minutesInput").value !== String(m.minutes)) $("minutesInput").value = "60";
  $("difficultyInput").value = m.difficulty;
  if (m.hearts) $("heartsInput").value = String(m.hearts);
  $("groupInput").checked = Boolean(m.group);
  pinCoords = m.lat != null ? { lat: m.lat, lng: m.lng } : null;
  dailyKey = m.daily || "";
  missionLevel = m.level || 1;
  refresh();
}

function refresh() {
  const m = readForm();
  $("diffLabel").innerHTML = starsHtml(m.difficulty);
  fillCard("card", m);
}

function missionLink(m) {
  const nonce = Math.random().toString(36).slice(2, 10);
  return `${location.origin}${location.pathname}?m=${encodeMission({ ...m, nonce })}`;
}

let currentLive = null;
let unsubTrack = null;
async function liveMissionLink(m) {
  try {
    const record = await createLiveMission(m);
    currentLive = record;
    saveHistory(record);
    startTracking(record.id);
    return `${location.origin}${location.pathname}?live=${record.id}&m=${encodeMission(m)}`;
  } catch {
    return missionLink(m);
  }
}
function statusText(status) {
  return {
    sent: t("statusSent"), accepted: t("statusAccepted"),
    complete: t("statusComplete"), failed: t("statusFailed"),
    declined: t("statusDeclined"),
  }[status] || status;
}
function saveHistory(record) {
  try {
    const list = JSON.parse(localStorage.getItem("stm-history") || "[]")
      .filter((h) => h.id !== record.id);
    list.unshift({ id: record.id, title: record.mission.title, to: record.mission.to, at: Date.now() });
    localStorage.setItem("stm-history", JSON.stringify(list.slice(0, 10)));
  } catch { /* private mode */ }
  renderHistory();
}
function renderHistory() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("stm-history") || "[]"); } catch { /* ignore */ }
  $("historyBox").hidden = !list.length;
  const box = $("historyList");
  box.innerHTML = "";
  for (const h of list) {
    const b = document.createElement("button");
    b.textContent = `${h.title} → ${h.to}`;
    b.onclick = () => startTracking(h.id);
    box.appendChild(b);
  }
}
let trackTick = null;
function startTracking(id) {
  $("tracking").hidden = false;
  $("liveBadge").textContent = liveMode === "firebase" ? "Live" : "Demo live";
  $("trackHint").textContent = liveMode === "firebase" ? t("liveHint") : t("demoHint");
  unsubTrack?.();
  unsubTrack = subscribeLive(id, (record) => {
    currentLive = record;
    $("trackStatus").textContent =
      record.status === "sent" && record.seenAt ? t("statusSeen") : statusText(record.status);
    if (record.proof) { $("trackProof").src = record.proof; $("trackProof").hidden = false; }
    const parts = record.participants || [];
    $("trackParticipants").innerHTML = parts.map((p) =>
      `<p class="participant">${p.doneAt ? t("winner", p.name) : t("joined", p.name)}</p>`).join("");
    clearInterval(trackTick);
    const clock = () => {
      if (record.status === "accepted" && record.deadline) {
        const left = Math.max(0, record.deadline - Date.now());
        const s = Math.floor(left / 1000);
        $("trackClock").textContent =
          `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      } else $("trackClock").textContent = "";
    };
    clock();
    trackTick = setInterval(clock, 1000);
  });
}

async function copyText(text, okText) {
  try {
    await navigator.clipboard.writeText(text);
    toast(okText);
  } catch {
    prompt(t("copyPrompt"), text);
  }
}

function presetFor(p) {
  if (lang !== "bn") return p;
  return { ...p, title: p.titleBn, details: p.detailsBn, place: p.placeBn, reward: p.rewardBn };
}
let presetFilter = "all";
const TRENDING = ["Eye Trend Test", "If You Laugh, You Lose", "No Phone For 1 Hour", "Oldest Selfie Drop", "Operation Cha Run", "54321 Challenge"];
function renderFilters() {
  const box = $("presetFilters");
  if (!box) return;
  box.innerHTML = "";
  const opts = [["all", t("all")], ["trending", t("trending")], ["friend", lang === "bn" ? CATEGORIES.friend.labelBn : "Friend"], ["partner", lang === "bn" ? CATEGORIES.partner.labelBn : "Partner"], ["family", lang === "bn" ? CATEGORIES.family.labelBn : "Family"], ["team", lang === "bn" ? CATEGORIES.team.labelBn : "Team"]];
  for (const [value, label] of opts) {
    const b = document.createElement("button");
    b.textContent = label;
    b.classList.toggle("active", presetFilter === value);
    b.onclick = () => { presetFilter = value; renderFilters(); renderPresets(); };
    box.appendChild(b);
  }
}
function renderPresets() {
  const box = $("presets");
  if (!box) return;
  renderFilters();
  box.innerHTML = "";
  const list = PRESETS.filter((p) =>
    presetFilter === "all" ? true :
    presetFilter === "trending" ? TRENDING.includes(p.title) :
    p.category === presetFilter);
  for (const p of list) {
    const b = document.createElement("button");
    b.className = "preset";
    b.textContent = presetFor(p).title;
    b.onclick = () => {
      const keep = readForm();
      writeForm({ ...presetFor(p), from: keep.from, to: keep.to });
      toast(t("presetLoaded"));
    };
    box.appendChild(b);
  }
  refresh();
}
function initCreator() {
  renderPresets();
  for (const id of ["fromInput", "toInput", "titleInput", "detailsInput", "placeInput", "rewardInput", "categoryInput", "minutesInput", "difficultyInput", "heartsInput", "groupInput"]) {
    $(id).addEventListener("input", refresh);
  }
  $("randomBtn").onclick = () => {
    const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    const keep = readForm();
    writeForm({ ...presetFor(p), from: keep.from, to: keep.to });
  };
  $("copyBtn").onclick = async () => copyText(await liveMissionLink(readForm()), t("linkCopied"));
  $("shareBtn").onclick = async () => {
    const m = readForm();
    const data = { title: "Send Them a Mission", text: t("shareSend", m), url: await liveMissionLink(m) };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* user closed the sheet */ }
    } else {
      copyText(`${data.text} ${data.url}`, t("missionCopied"));
    }
  };
  $("cardBtn").onclick = () => downloadCard(readForm());
  document.querySelectorAll("#senderReactions button").forEach((b) => {
    b.onclick = async () => {
      if (!currentLive) return;
      const reactions = [...(currentLive.reactions || []), b.dataset.react].slice(-30);
      await updateLive(currentLive.id, { reactions });
      toast(t("reactionSent"));
    };
  });
  // daily dare + streak
  const daily = dailyPreset();
  $("dailyTitle").textContent = presetFor(daily.preset).title;
  let streak = 0;
  try { streak = Number(localStorage.getItem("stm-streak") || 0); } catch { /* ignore */ }
  $("streakText").textContent = t("streak", streak);
  $("dailyBtn").onclick = () => {
    const keep = readForm();
    writeForm({ ...presetFor(daily.preset), from: keep.from, to: keep.to, daily: daily.key });
    toast(t("presetLoaded"));
  };
  // map pin, leaflet loaded only when asked
  $("mapToggle").onclick = async () => {
    const box = $("mapBox");
    box.hidden = !box.hidden;
    if (box.hidden || window.__stmMap) return;
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    await new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      sc.onload = res; sc.onerror = rej;
      document.head.appendChild(sc);
    }).catch(() => toast("Map failed to load"));
    if (!window.L) return;
    const map = L.map("map").setView([23.8103, 90.4125], 12);
    window.__stmMap = map;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    let marker = null;
    map.on("click", (e) => {
      pinCoords = { lat: e.latlng.lat, lng: e.latlng.lng };
      if (marker) marker.setLatLng(e.latlng);
      else marker = L.marker(e.latlng).addTo(map);
      refresh();
    });
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => map.setView([pos.coords.latitude, pos.coords.longitude], 14),
        () => {}, { timeout: 4000 });
    }
  };
  $("trackCardBtn").onclick = () => {
    if (currentLive) downloadResultCard(currentLive.mission,
      currentLive.status === "complete", currentLive.proof || "");
  };
  renderHistory();
  writeForm({ ...presetFor(PRESETS[0]), from: "", to: "" });
  // reopen tracking for the most recent mission
  try {
    const list = JSON.parse(localStorage.getItem("stm-history") || "[]");
    if (list.length) startTracking(list[0].id);
  } catch { /* ignore */ }
}

/* share card image */
function downloadCard(m) {
  const cv = document.createElement("canvas");
  cv.width = 1080; cv.height = 1350;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#070b14"; ctx.fillRect(0, 0, 1080, 1350);
  const glow = ctx.createRadialGradient(900, 120, 40, 900, 120, 620);
  glow.addColorStop(0, "rgba(61,255,136,.28)"); glow.addColorStop(1, "rgba(61,255,136,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 1080, 1350);
  // radar rings
  ctx.strokeStyle = "rgba(61,255,136,.5)"; ctx.lineWidth = 5;
  for (const r of [70, 130, 195]) { ctx.beginPath(); ctx.arc(880, 230, r, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = "#3dff88"; ctx.beginPath(); ctx.arc(880, 230, 16, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#ffc24b"; ctx.font = "700 34px 'Hind Siliguri', 'Noto Sans Bengali', 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  ctx.fillText(lang === "bn" ? "নতুন মিশন এসেছে" : "INCOMING MISSION", 80, 150);
  ctx.fillStyle = "#e8f2ff"; ctx.font = "800 84px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  wrapText(ctx, m.title, 80, 260, 920, 96, 3);
  ctx.fillStyle = "#39d5ff"; ctx.font = "600 40px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  ctx.fillText(STR[lang].forFrom(m.to, m.from), 80, 580);
  ctx.fillStyle = "#c9d9f2"; ctx.font = "40px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  wrapText(ctx, m.details || t("noBriefing"), 80, 660, 920, 54, 4);

  const rows = [
    [t("location").toUpperCase(), m.place || t("anywhere")],
    [t("timeLimit").toUpperCase(), formatMinutes(m.minutes, lang)],
    [t("difficulty").toUpperCase(), stars(m.difficulty)],
    [t("reward").toUpperCase(), m.reward],
  ];
  let y = 940;
  for (const [label, value] of rows) {
    ctx.fillStyle = "#93a7c4"; ctx.font = "700 26px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
    ctx.fillText(label, 80, y);
    ctx.fillStyle = "#e8f2ff"; ctx.font = "700 42px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
    ctx.fillText(value.slice(0, 34), 420, y);
    y += 78;
  }
  ctx.fillStyle = "#3dff88"; ctx.font = "800 38px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  ctx.fillText(t("acceptDare"), 80, 1290);

  const a = document.createElement("a");
  a.download = "mission-card.png";
  a.href = cv.toDataURL("image/png");
  a.click();
  toast(t("cardDownloaded"));
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text).split(/\s+/);
  let line = "", lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y); y += lineHeight; lines++;
      if (lines >= maxLines) return;
      line = word;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y);
}

/* receiver */
function initReceiver(m, liveId = null) {
  $("creator").hidden = true;
  $("receiver").hidden = false;
  $("newMissionBtn").hidden = false;
  $("newMissionBtn").onclick = () => { location.href = location.pathname; };
  fillCard("recv", m);

  const key = `mission-${missionId(m)}`;
  let proofData = "";
  const syncLive = (patch) => { if (liveId) updateLive(liveId, patch).catch(() => {}); };
  if (liveId) {
    bumpCounter("opened");
    getLive(liveId).then((record) => {
      if (record && record.status === "sent" && !record.seenAt) {
        updateLive(liveId, { seenAt: Date.now() }).catch(() => {});
      }
    }).catch(() => {});
    subscribeLive(liveId, (record) => {
      $("recvReactions").textContent = (record.reactions || []).join(" ");
      if (record.proof && !proofData) { proofData = record.proof; }
    });
  }
  if (m.lat != null && m.lng != null) {
    const mapUrl = `https://www.openstreetmap.org/?mlat=${m.lat}&mlon=${m.lng}#map=16/${m.lat}/${m.lng}`;
    $("recvDistance").innerHTML = `<a href="${mapUrl}" target="_blank" rel="noopener" style="color:inherit">📍 ${t("openMap")}</a>`;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const km = distanceKm(pos.coords.latitude, pos.coords.longitude, m.lat, m.lng);
        const label = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
        $("recvDistance").innerHTML =
          `<a href="${mapUrl}" target="_blank" rel="noopener" style="color:inherit">${t("distanceAway", label)} · ${t("openMap")}</a>`;
      }, () => {}, { timeout: 5000 });
    }
  }
  $("proofInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    proofData = await compressPhoto(file);
    $("proofPreview").src = proofData;
    $("proofPreview").hidden = false;
  });
  let state = null;
  try { state = JSON.parse(localStorage.getItem(key) || "null"); } catch { state = null; }

  let tick = null;
  function save(s) {
    state = s;
    try { localStorage.setItem(key, JSON.stringify(s)); } catch { /* private mode */ }
  }
  function show(id) {
    for (const x of ["recvActions", "recvRunning", "recvDone"]) $(x).hidden = x !== id;
  }
  function finish(done, text, celebrate = true, liveStatus = null, replay = false) {
    clearInterval(tick);
    // reopened a finished link, just show the stamp
    if (!replay) save({ status: done ? "complete" : "failed", at: Date.now(), startedAt: state?.startedAt });
    if (!replay) syncLive({ status: liveStatus || (done ? "complete" : "failed"), proof: proofData });
    if (!replay && done && liveId) bumpCounter("completed");
    if (!replay && done && m.daily) {
      try {
        const last = localStorage.getItem("stm-streak-day");
        let streak = Number(localStorage.getItem("stm-streak") || 0);
        if (last !== m.daily) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          streak = last === yesterday ? streak + 1 : 1;
          localStorage.setItem("stm-streak", String(streak));
          localStorage.setItem("stm-streak-day", m.daily);
        }
      } catch { /* ignore */ }
    }
    if (!replay && done && m.group && liveId) {
      getLive(liveId).then((record) => {
        if (!record) return;
        const parts = (record.participants || []).map((p) =>
          p.name === m.to ? { ...p, doneAt: Date.now() } : p);
        if (!parts.some((p) => p.name === m.to)) parts.push({ name: m.to, doneAt: Date.now() });
        updateLive(liveId, { participants: parts }).catch(() => {});
      }).catch(() => {});
    }
    show("recvDone");
    const stamp = $("doneStamp");
    stamp.textContent = done ? t("stampDone") : t("stampFail");
    stamp.classList.toggle("failed", !done);
    $("doneText").textContent = text;
    if (done && celebrate) confetti();
  }
  function runTimer() {
    show("recvRunning");
    const total = m.minutes * 60 * 1000;
    const update = () => {
      const left = state.deadline - Date.now();
      if (left <= 0) {
        $("timerText").textContent = "00:00";
        finish(false, t("timeoutText", m));
        return;
      }
      const s = Math.ceil(left / 1000);
      const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
      const clock = hh > 0
        ? `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
        : `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
      $("timerText").textContent = lang === "bn" ? bnDigits(clock) : clock;
      $("timerText").classList.toggle("low", left < 60000);
      $("timerBar").style.width = `${Math.max(0, Math.min(100, (left / total) * 100))}%`;
    };
    update();
    tick = setInterval(update, 500);
  }

  $("acceptBtn").onclick = () => {
    const deadline = Date.now() + m.minutes * 60 * 1000;
    save({ status: "running", deadline, startedAt: Date.now() });
    syncLive({ status: "accepted", deadline });
    if (liveId) bumpCounter("accepted");
    if (m.group && liveId) {
      getLive(liveId).then((record) => {
        if (!record) return;
        const parts = record.participants || [];
        if (!parts.some((p) => p.name === m.to)) {
          updateLive(liveId, { participants: [...parts, { name: m.to, at: Date.now() }] }).catch(() => {});
        }
      }).catch(() => {});
    }
    toast(t("accepted"));
    runTimer();
  };
  $("declineBtn").onclick = () => finish(false, t("declineText", m), true, "declined");
  $("completeBtn").onclick = () => finish(true, t("doneText", m));
  $("giveUpBtn").onclick = () => finish(false, t("giveUpText", m));
  $("counterBtn").onclick = () => {
    const back = { ...m, from: m.to, to: m.from, title: "", details: "", reward: "" };
    location.href = `${location.pathname}?back=${encodeMission(back)}`;
  };
  $("resultCardBtn").onclick = () => {
    const done = state?.status === "complete";
    const elapsed = state?.startedAt && state?.at
      ? `⏱ ${Math.max(1, Math.round((state.at - state.startedAt) / 60000))} min` : "";
    downloadResultCard(m, done, proofData, elapsed);
  };
  $("rematchBtn").onclick = () => {
    const back = { ...m, from: m.to, to: m.from, level: Math.min(9, (m.level || 1) + 1),
      difficulty: Math.min(5, m.difficulty + 1),
      minutes: Math.max(15, Math.round(m.minutes * 0.75)) };
    location.href = `${location.pathname}?back=${encodeMission(back)}`;
  };
  $("shareResultBtn").onclick = async () => {
    const done = state?.status === "complete";
    const text = done ? t("shareDone", m) : t("shareFail", m);
    if (navigator.share) {
      try { await navigator.share({ title: "Send Them a Mission", text, url: location.href }); } catch { /* closed */ }
    } else copyText(`${text} ${location.href}`, t("resultCopied"));
  };

  if (state?.status === "running" && state.deadline > Date.now()) runTimer();
  else if (state?.status === "running") finish(false, t("timeoutText", m), false);
  else if (state?.status === "complete") finish(true, t("doneText", m), false, null, true);
  else if (state?.status === "failed") finish(false, t("endedText", m), false, null, true);
  else show("recvActions");
}

/* result card */
function downloadResultCard(m, done, proof, elapsedText = "") {
  const cv = document.createElement("canvas");
  cv.width = 1080; cv.height = 1350;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#070b14"; ctx.fillRect(0, 0, 1080, 1350);
  const finish = () => {
    ctx.fillStyle = "#ffc24b"; ctx.font = "700 34px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif";
    ctx.fillText(lang === "bn" ? "মিশন রেজাল্ট" : "MISSION RESULT", 80, 130);
    ctx.fillStyle = "#e8f2ff"; ctx.font = "800 76px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif";
    wrapText(ctx, m.title, 80, 230, 920, 88, 2);
    ctx.fillStyle = "#39d5ff"; ctx.font = "600 40px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif";
    ctx.fillText(STR[lang].forFrom(m.to, m.from), 80, 430);
    ctx.save();
    ctx.translate(540, 1050); ctx.rotate(-0.06);
    ctx.strokeStyle = done ? "#3dff88" : "#ff5d5d"; ctx.lineWidth = 8;
    ctx.strokeRect(-380, -80, 760, 160);
    ctx.fillStyle = done ? "#3dff88" : "#ff5d5d";
    ctx.font = "900 72px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(done ? (lang === "bn" ? "মিশন সম্পূর্ণ" : "MISSION COMPLETE") : (lang === "bn" ? "মিশন ব্যর্থ" : "MISSION FAILED"), 0, 26);
    ctx.restore();
    ctx.textAlign = "left";
    ctx.fillStyle = "#ff5d8f"; ctx.font = "60px system-ui,sans-serif";
    ctx.fillText("♥".repeat(m.hearts || 2), 80, 1240);
    if (elapsedText) {
      ctx.fillStyle = "#c9d9f2"; ctx.font = "700 40px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif";
      ctx.fillText(elapsedText, 420, 1240);
    }
    const a = document.createElement("a");
    a.download = "mission-result.png";
    a.href = cv.toDataURL("image/png");
    a.click();
  };
  if (proof) {
    const img = new Image();
    img.onload = () => {
      const scale = Math.max(920 / img.width, 420 / img.height);
      const w = img.width * scale, h = img.height * scale;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(80, 480, 920, 420, 24); ctx.clip();
      ctx.drawImage(img, 80 + (920 - w) / 2, 480 + (420 - h) / 2, w, h);
      ctx.restore();
      finish();
    };
    img.onerror = finish;
    img.src = proof;
  } else finish();
}

/* shrink proof photo */
function compressPhoto(file) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 720 / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      resolve(cv.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => resolve("");
    img.src = URL.createObjectURL(file);
  });
}

/* small confetti, canvas only */
function confetti() {
  const cv = $("confetti");
  cv.hidden = false;
  cv.width = innerWidth; cv.height = innerHeight;
  const ctx = cv.getContext("2d");
  const colors = ["#3dff88", "#ffc24b", "#39d5ff", "#ff5a6e", "#e8f2ff"];
  const bits = Array.from({ length: 140 }, () => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.4,
    w: 6 + Math.random() * 7, h: 9 + Math.random() * 9,
    vy: 2.4 + Math.random() * 3.4, vx: -1.4 + Math.random() * 2.8,
    rot: Math.random() * Math.PI, vr: -0.12 + Math.random() * 0.24,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
  const start = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.rot += b.vr;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
      ctx.fillStyle = b.color; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      ctx.restore();
    }
    if (now - start < 2600) requestAnimationFrame(frame);
    else { cv.hidden = true; ctx.clearRect(0, 0, cv.width, cv.height); }
  })(start);
}

/* boot */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => { /* offline is a bonus */ });
}
const params = new URLSearchParams(location.search);
const incoming = decodeMission(params.get("m"));
const back = decodeMission(params.get("back"));
let savedLang = null;
try { savedLang = localStorage.getItem("mission-lang"); } catch { /* private mode */ }
const startLang = incoming?.lang || back?.lang || savedLang || (navigator.language?.startsWith("bn") ? "bn" : "en");
$("langEn").onclick = () => { setLang("en"); if (incoming) fillCard("recv", incoming); };
$("langBn").onclick = () => { setLang("bn"); if (incoming) fillCard("recv", incoming); };
subscribeCounters((c) => {
  const fmt = (n) => lang === "bn" ? bnDigits(n) : String(n);
  $("statSent").textContent = fmt(c.sent);
  $("statDone").textContent = fmt(c.completed);
  $("statMode").textContent = liveMode === "firebase" ? "Live" : "Demo";
});
setLang(startLang, false);
if (incoming) {
  initReceiver(incoming, params.get("live"));
} else {
  initCreator();
  if (back) {
    writeForm({ ...back, title: t("revenge"), details: "", reward: "" });
    toast(t("yourTurn", back));
  }
}
