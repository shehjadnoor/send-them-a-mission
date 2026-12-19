// mission data helpers, no dom here so tests can use them

export const CATEGORIES = {
  friend: { label: "Friend", labelBn: "বন্ধু", icon: "◆" },
  partner: { label: "Partner", labelBn: "প্রিয়জন", icon: "♥" },
  family: { label: "Family", labelBn: "পরিবার", icon: "⌂" },
  team: { label: "Team", labelBn: "দল", icon: "▲" },
};

export const PRESETS = [
  { title: "Operation Cha Run", details: "Bring hot cha and singara. No excuses, traffic is not a boss fight.", place: "Nearest cha stall", reward: "50 hearts + full respect", difficulty: 2, category: "friend", minutes: 60, titleBn: "অপারেশন চা রান", detailsBn: "গরম চা আর সিঙ্গারা নিয়ে আসো। কোনো অজুহাত চলবে না, জ্যাম কোনো বস ফাইট না।", placeBn: "কাছের চায়ের দোকান", rewardBn: "৫০ হার্ট + পুরো সম্মান" },
  { title: "Apologize Properly", details: "Say sorry like you mean it. Eye contact. No laughing. Bonus if you bring snacks.", place: "Face to face", reward: "Forgiveness unlocked", difficulty: 4, category: "partner", minutes: 180, titleBn: "ঠিকমতো সরি বলো", detailsBn: "মন থেকে সরি বলো। চোখে চোখ রাখো। হাসা যাবে না। নাস্তা আনলে বোনাস।", placeBn: "সামনাসামনি", rewardBn: "ক্ষমা আনলক" },
  { title: "Survive The Bazar", details: "Buy everything on the list, bargain at least once, return with change and your dignity.", place: "Local bazar", reward: "Family hero title", difficulty: 3, category: "family", minutes: 120, titleBn: "বাজারে টিকে থাকো", detailsBn: "লিস্টের সবকিছু কেনো, অন্তত একবার দরদাম করো, খুচরা টাকা আর সম্মান নিয়ে ফিরো।", placeBn: "এলাকার বাজার", rewardBn: "পরিবারের হিরো খেতাব" },
  { title: "No Phone For 1 Hour", details: "Phone face down. Talk like it's 2005. First one to check loses.", place: "Anywhere together", reward: "100 respect points", difficulty: 5, category: "partner", minutes: 60, titleBn: "১ ঘণ্টা ফোন ছাড়া", detailsBn: "ফোন উল্টে রাখো। ২০০৫ সালের মতো গল্প করো। আগে যে চেক করবে, সে হারবে।", placeBn: "একসাথে যেকোনো জায়গায়", rewardBn: "১০০ সম্মান পয়েন্ট" },
  { title: "Finish The Assignment", details: "No 'starting tomorrow'. Screenshot the finished work as proof.", place: "Your desk", reward: "Treat from me", difficulty: 3, category: "team", minutes: 240, titleBn: "অ্যাসাইনমেন্ট শেষ করো", detailsBn: "'কাল থেকে শুরু' চলবে না। শেষ করে স্ক্রিনশট পাঠাও প্রমাণ হিসেবে।", placeBn: "তোমার ডেস্ক", rewardBn: "আমার পক্ষ থেকে ট্রিট" },
  { title: "Morning Walk Mission", details: "Wake up, walk 20 minutes, send a sunrise photo as proof.", place: "Outside, yes really", reward: "Breakfast on me", difficulty: 2, category: "friend", minutes: 720, titleBn: "সকালের হাঁটা মিশন", detailsBn: "ঘুম থেকে উঠে ২০ মিনিট হাঁটো, সূর্যোদয়ের ছবি পাঠাও প্রমাণ হিসেবে।", placeBn: "বাইরে, হ্যাঁ সত্যিই", rewardBn: "নাস্তা আমার পক্ষ থেকে" },
  { title: "Eye Trend Test", details: "Film the 3-look eye trend: help me, he's cute, he's annoying. Eyes only, no talking.", place: "Front camera", reward: "Trendsetter badge", difficulty: 3, category: "partner", minutes: 30, titleBn: "আই ট্রেন্ড টেস্ট", detailsBn: "৩টা চাহনির আই ট্রেন্ড ভিডিও করো: বাঁচাও, ও কিউট, ও বিরক্তিকর। শুধু চোখ, কথা না।", placeBn: "ফ্রন্ট ক্যামেরা", rewardBn: "ট্রেন্ডসেটার ব্যাজ" },
  { title: "If You Laugh, You Lose", details: "Keep a straight face for 60 seconds while I try everything to break you.", place: "Face to face", reward: "Stone Face title", difficulty: 3, category: "friend", minutes: 15, titleBn: "হাসলেই হার", detailsBn: "৬০ সেকেন্ড গম্ভীর মুখ রাখো, আমি হাসানোর সব চেষ্টা করব।", placeBn: "সামনাসামনি", rewardBn: "পাথর-মুখ খেতাব" },
  { title: "Blindfold Task", details: "Blindfold on. Make a sandwich / pour a drink following only my voice instructions.", place: "Kitchen", reward: "Trust level +100", difficulty: 4, category: "partner", minutes: 30, titleBn: "চোখ বাঁধা টাস্ক", detailsBn: "চোখ বেঁধে শুধু আমার কথামতো স্যান্ডউইচ বানাও / পানীয় ঢালো।", placeBn: "রান্নাঘর", rewardBn: "বিশ্বাস লেভেল +১০০" },
  { title: "Plank-Off", details: "Both plank at the same time. First to drop does a dare chosen by the winner.", place: "Living room floor", reward: "Winner picks dinner", difficulty: 4, category: "friend", minutes: 15, titleBn: "প্ল্যাংক যুদ্ধ", detailsBn: "দুজনে একসাথে প্ল্যাংক করো। আগে যে পড়বে, বিজয়ীর পছন্দের ডেয়ার করবে।", placeBn: "বসার ঘরের মেঝে", rewardBn: "বিজয়ী ডিনার বাছবে" },
  { title: "Grocery Race", details: "Split the list in half, race the bazar. Loser cooks dinner.", place: "Bazar / supershop", reward: "Dinner cooked for you", difficulty: 3, category: "family", minutes: 60, titleBn: "বাজার রেস", detailsBn: "লিস্ট অর্ধেক করে বাজারে রেস দাও। যে হারবে, সে ডিনার রাঁধবে।", placeBn: "বাজার / সুপারশপ", rewardBn: "তোমার জন্য রাঁধা ডিনার" },
  { title: "54321 Challenge", details: "5 compliments, 4 things you love, 3 plans together, 2 minutes eye contact, 1 hug.", place: "Somewhere quiet", reward: "Heart explosion", difficulty: 2, category: "partner", minutes: 30, titleBn: "৫৪৩২১ চ্যালেঞ্জ", detailsBn: "৫টা প্রশংসা, ৪টা ভালো লাগা, ৩টা একসাথে পরিকল্পনা, ২ মিনিট চোখে চোখ, ১টা জড়িয়ে ধরা।", placeBn: "নিরিবিলি জায়গা", rewardBn: "হার্ট বিস্ফোরণ" },
  { title: "Impression Round", details: "Do my impression for 30 seconds — walk, laugh, phone voice. I rate it.", place: "Anywhere", reward: "Comedy crown", difficulty: 2, category: "friend", minutes: 15, titleBn: "নকল রাউন্ড", detailsBn: "৩০ সেকেন্ড আমার নকল করো — হাঁটা, হাসি, ফোনের গলা। আমি নম্বর দেব।", placeBn: "যেকোনো জায়গায়", rewardBn: "কমেডি মুকুট" },
  { title: "Oldest Selfie Drop", details: "Post the oldest selfie on your phone to your story. No deleting for 1 hour.", place: "Your story", reward: "Bravery badge", difficulty: 4, category: "friend", minutes: 60, titleBn: "সবচেয়ে পুরনো সেলফি", detailsBn: "ফোনের সবচেয়ে পুরনো সেলফি স্টোরিতে দাও। ১ ঘণ্টা ডিলিট করা যাবে না।", placeBn: "তোমার স্টোরি", rewardBn: "সাহসের ব্যাজ" },
  { title: "Sing The Chorus", details: "Sing the chorus of your favourite song, full concert energy, no music.", place: "Anywhere brave", reward: "Stage star title", difficulty: 3, category: "friend", minutes: 15, titleBn: "কোরাস গাও", detailsBn: "প্রিয় গানের কোরাস গাও, পুরো কনসার্টের এনার্জি, মিউজিক ছাড়া।", placeBn: "সাহসী যেকোনো জায়গা", rewardBn: "স্টেজ স্টার খেতাব" },
  { title: "Profile Pic Takeover", details: "I pick your profile picture for the next 24 hours. No negotiation.", place: "Your profile", reward: "Chaos points x2", difficulty: 5, category: "friend", minutes: 1440, titleBn: "প্রোফাইল ছবি দখল", detailsBn: "পরের ২৪ ঘণ্টা তোমার প্রোফাইল ছবি আমি বাছব। কোনো দরদাম চলবে না।", placeBn: "তোমার প্রোফাইল", rewardBn: "ক্যাওস পয়েন্ট x২" },
  { title: "Cook For The Family", details: "Cook one full dish for everyone. Photo proof before serving.", place: "Home kitchen", reward: "Family chef title", difficulty: 3, category: "family", minutes: 180, titleBn: "পরিবারের জন্য রান্না", detailsBn: "সবার জন্য একটা পুরো পদ রাঁধো। পরিবেশনের আগে ছবি প্রমাণ।", placeBn: "বাসার রান্নাঘর", rewardBn: "পরিবারের শেফ খেতাব" },
  { title: "Ship It Today", details: "Finish the one task you've been avoiding. Send proof before the timer ends.", place: "Your workspace", reward: "Team MVP badge", difficulty: 4, category: "team", minutes: 240, titleBn: "আজই শেষ করো", detailsBn: "যে কাজটা এড়িয়ে যাচ্ছ, আজ সেটাই শেষ করো। সময় শেষের আগে প্রমাণ পাঠাও।", placeBn: "তোমার ওয়ার্কস্পেস", rewardBn: "টিম MVP ব্যাজ" },
];

export function cleanMission(raw = {}) {
  const text = (v, max) => String(v ?? "").trim().slice(0, max);
  const difficulty = Math.min(5, Math.max(1, Math.round(Number(raw.difficulty) || 3)));
  const minutes = Math.min(10080, Math.max(5, Math.round(Number(raw.minutes) || 60)));
  return {
    from: text(raw.from, 24) || "Someone",
    to: text(raw.to, 24) || "Agent",
    title: text(raw.title, 60) || "Secret Mission",
    details: text(raw.details, 220),
    place: text(raw.place, 48),
    reward: text(raw.reward, 48) || "Respect",
    difficulty,
    minutes,
    category: CATEGORIES[raw.category] ? raw.category : "friend",
    lang: raw.lang === "bn" ? "bn" : "en",
    // unique per send, so the same mission sent again is a fresh run
    nonce: String(raw.nonce ?? "").replace(/[^a-z0-9]/gi, "").slice(0, 12),
    hearts: Math.min(3, Math.max(1, Number(raw.hearts) || 2)),
    group: Boolean(raw.group),
    lat: Number.isFinite(Number(raw.lat)) && raw.lat !== null && raw.lat !== "" ? Number(raw.lat) : null,
    lng: Number.isFinite(Number(raw.lng)) && raw.lng !== null && raw.lng !== "" ? Number(raw.lng) : null,
    daily: String(raw.daily ?? "").slice(0, 10),
    level: Math.min(9, Math.max(1, Number(raw.level) || 1)),
  };
}

// url-safe base64 of utf8 json, works in browser and node
export function encodeMission(mission) {
  const json = JSON.stringify(cleanMission(mission));
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function decodeMission(code) {
  if (!code || typeof code !== "string") return null;
  try {
    const b64 = code.replaceAll("-", "+").replaceAll("_", "/");
    const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return cleanMission(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}

export function missionId(mission) {
  // short stable id from the encoded form, for local progress
  const code = encodeMission(mission);
  let hash = 0;
  for (let i = 0; i < code.length; i++) hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export function bnDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => BN_DIGITS[d]);
}

export function formatMinutes(minutes, lang = "en") {
  if (lang === "bn") {
    if (minutes < 60) return `${bnDigits(minutes)} মিনিট`;
    if (minutes < 1440) {
      const h = Math.floor(minutes / 60);
      const m = minutes % 60;
      return m ? `${bnDigits(h)} ঘণ্টা ${bnDigits(m)} মিনিট` : `${bnDigits(h)} ঘণ্টা`;
    }
    return `${bnDigits(Math.round(minutes / 144) / 10)} দিন`;
  }
  if (minutes < 60) return `${minutes} min`;
  if (minutes < 1440) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h}h ${m}m` : `${h} hour${h > 1 ? "s" : ""}`;
  }
  const d = Math.round(minutes / 144) / 10;
  return `${d} day${d > 1 ? "s" : ""}`;
}

// daily dare: same preset for everyone on a given date
export function dailyPreset(date = new Date()) {
  const key = date.toISOString().slice(0, 10);
  let hash = 0;
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return { preset: PRESETS[hash % PRESETS.length], key };
}
export function distanceKm(lat1, lng1, lat2, lng2) {
  const rad = (d) => d * Math.PI / 180;
  const a = Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
