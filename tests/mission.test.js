import test from "node:test";
import assert from "node:assert/strict";
import { cleanMission, encodeMission, decodeMission, missionId, formatMinutes, PRESETS } from "../js/mission.js";

test("encode/decode round-trips, including Bangla text", () => {
  const m = { from: "ট্রয়", to: "Mehedi", title: "Operation Cha Run ☕", details: "Bring cha & singara — no excuses!", place: "GEC মোড়", reward: "50 hearts", difficulty: 4, minutes: 90, category: "partner" };
  assert.deepEqual(decodeMission(encodeMission(m)), cleanMission(m));
});

test("bad codes decode to null, not a crash", () => {
  assert.equal(decodeMission(""), null);
  assert.equal(decodeMission(null), null);
  assert.equal(decodeMission("!!!not-base64!!!"), null);
  assert.equal(decodeMission(encodeMission({}).slice(0, 4)), null);
});

test("cleanMission clamps and defaults", () => {
  const m = cleanMission({ difficulty: 99, minutes: 1, category: "alien", title: "x".repeat(200) });
  assert.equal(m.difficulty, 5);
  assert.equal(m.minutes, 5);
  assert.equal(m.category, "friend");
  assert.equal(m.title.length, 60);
  assert.equal(cleanMission({}).from, "Someone");
});

test("every preset is a valid mission", () => {
  for (const p of PRESETS) {
    const m = cleanMission(p);
    assert.ok(m.title.length > 3);
    assert.ok(m.difficulty >= 1 && m.difficulty <= 5);
    assert.deepEqual(decodeMission(encodeMission(p)), m);
  }
});

test("mission id is stable and differs per mission", () => {
  assert.equal(missionId(PRESETS[0]), missionId({ ...PRESETS[0] }));
  assert.notEqual(missionId(PRESETS[0]), missionId(PRESETS[1]));
});

test("formatMinutes reads like a human wrote it", () => {
  assert.equal(formatMinutes(15), "15 min");
  assert.equal(formatMinutes(60), "1 hour");
  assert.equal(formatMinutes(90), "1h 30m");
  assert.equal(formatMinutes(1440), "1 day");
});

test("same mission sent twice gets different ids", () => {
  const a = { ...PRESETS[0], nonce: "abc123" };
  const b = { ...PRESETS[0], nonce: "xyz789" };
  assert.notEqual(missionId(a), missionId(b));
  assert.equal(decodeMission(encodeMission(a)).nonce, "abc123");
});

test("preset times exist in the time picker", () => {
  const picker = [15, 30, 60, 120, 180, 240, 720, 1440, 4320];
  for (const p of PRESETS) assert.ok(picker.includes(p.minutes), p.title);
});

test("language survives the link, defaults to english", () => {
  assert.equal(decodeMission(encodeMission({ lang: "bn" })).lang, "bn");
  assert.equal(decodeMission(encodeMission({})).lang, "en");
  assert.equal(decodeMission(encodeMission({ lang: "fr" })).lang, "en");
});

test("every preset has a full bangla version", () => {
  for (const p of PRESETS) {
    for (const k of ["titleBn", "detailsBn", "placeBn", "rewardBn"]) {
      assert.ok(p[k] && /[\u0980-\u09FF]/.test(p[k]), `${p.title} missing ${k}`);
    }
  }
});

test("bangla time uses bangla digits and words", () => {
  assert.equal(formatMinutes(60, "bn"), "১ ঘণ্টা");
  assert.equal(formatMinutes(90, "bn"), "১ ঘণ্টা ৩০ মিনিট");
  assert.equal(formatMinutes(15, "bn"), "১৫ মিনিট");
});

test("cleanMission rounds hearts/level and rejects bad pins/daily", () => {
  const m = cleanMission({ hearts: 2.5, level: 1.5, lat: 9999, lng: -9999, daily: "not-a-date" });
  assert.equal(m.hearts, 3);
  assert.equal(m.level, 2);
  assert.equal(m.lat, null);
  assert.equal(m.lng, null);
  assert.equal(m.daily, "");
  assert.equal(cleanMission({ daily: "2026-12-27" }).daily, "2026-12-27");
  assert.equal(cleanMission({ lat: 23.8, lng: 90.4 }).lat, 23.8);
});

test("daily dare key is the local date", async () => {
  const { dailyPreset } = await import("../js/mission.js");
  assert.equal(dailyPreset(new Date(2026, 11, 27, 0, 30)).key, "2026-12-27");
  assert.equal(dailyPreset(new Date(2026, 11, 27, 23, 30)).key, "2026-12-27");
});

test("bangla presets have no latin digits or english leftovers", () => {
  for (const p of PRESETS) {
    for (const k of ["titleBn", "detailsBn", "placeBn", "rewardBn"]) {
      assert.ok(!/[0-9]/.test(p[k]), `${p.title} ${k} has latin digit`);
      assert.ok(!/\b(MVP|x2)\b/.test(p[k]), `${p.title} ${k} has english leftover`);
    }
  }
});

test("cloud list guards drop junk types a link holder can write", async () => {
  const { strList, partList } = await import("../js/mission.js");
  assert.deepEqual(strList("x"), []);
  assert.deepEqual(strList(["🔥", null, 5, "👏"]), ["🔥", "👏"]);
  assert.deepEqual(strList(null), []);
  assert.deepEqual(partList([null, "x", { name: "A" }]), [{ name: "A" }]);
  assert.deepEqual(partList({ name: "A" }), []);
});
