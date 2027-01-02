import { PRESETS, CATEGORIES, cleanMission, encodeMission, decodeMission, missionId, formatMinutes, bnDigits, dailyPreset, distanceKm, strList, partList } from "./mission.js?v=66";

import { liveMode, createLiveMission, updateLive, getLive, subscribeLive, bumpCounter, subscribeCounters, saveCloudProfile, loadCloudProfile, sha256Hex, newSenderKey } from "./live.js?v=66";
const $ = (id) => document.getElementById(id);
// escape user text before it goes into innerHTML
const esc = (v) => String(v ?? "").replace(/[&<>"']/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// a link holder can write any proof string to the cloud, so only a
// real base64 image/video proof may ever be rendered or enlarged
const safeProof = (v) => typeof v === "string"
  && /^data:(image|video)\/[a-z0-9][a-z0-9.+-]*;base64,[a-z0-9+/=\s]+$/i.test(v) ? v : "";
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
    tracking: "Live tracking", proof: "Proof (optional)",
    all: "All", trending: "Trending",
    statusSent: "Sent — waiting for them to open it",
    statusAccepted: "Accepted — clock is running",
    statusComplete: "Mission complete!",
    statusFailed: "Mission failed",
    statusDeclined: "Declined. Ouch.",
    demoHint: "Demo live: syncs across tabs on this device.",
    liveHint: "Live: this panel updates the moment they accept or finish.",
    reactionSent: "Reaction sent", statSent: "missions sent", statDone: "completed", statPlayed: "played", dailyDare: "Daily dare", useDaily: "Use it",
    hearts: "Hearts", groupMission: "Group mission (first to finish wins)",
    addPin: "Add map pin", pinHint: "Tap the map to drop the pin. Pin the shop, not your home.",
    history: "Your missions", resultCard: "Download result card", rematch: "Rematch: Level +1",
    statusSeen: "Opened — they are looking at it", streak: (n) => n ? `🔥 ${n} day streak` : "",
    distanceAway: (km) => `📍 ${km} away`, openMap: "Open in Maps",
    winner: (name) => `🏆 ${name} finished first`, joined: (name) => `${name} joined`,
    statVisited: "visited", profile: "Profile", help: "Help", howToPlay: "How to play", helpStep1: "Pick a dare and write who it is for.", helpStep2: "Send the short link on WhatsApp or Messenger.", helpStep3: "They accept, do the mission and send proof.", helpStep4: "You approve in Tracking. Proof is encrypted, only you can see it.", helpNote: "No signup for anyone. Tracking works in the same phone and browser you sent from.", recvHelp1: "Read your mission. Check the time and reward.", recvHelp2: "Tap Accept when you are ready — the clock starts.", recvHelp3: "Do it, then send proof: photo, video or text, as asked.", recvHelp4: "Sender approves and you are done. Proof is encrypted, only they see it.", recvHelpNote: "No signup needed. Closed it by mistake? Open the same link again in the same browser.", gotIt: "Got it", tabCreate: "Create", tabHof: "Hall of Fame", tabTrack: "Tracking", viewTracking: "View live tracking →", trackEmpty: "No mission here yet. Tracking lives on the device/browser you sent from — same phone, same browser. Or paste the mission link below.",
    trackLinkPh: "Paste mission link to track", trackLinkBtn: "Track", customTime: "Custom…", unitMin: "minutes", unitHour: "hours", unitDay: "days", starText: "Liked it? A star helps a lot.", starBtn: "Star on GitHub", proofEither: "Photo or text", proofPhoto: "Photo only", proofTextOpt: "Text answer only", proofNone: "No proof, trust",
    trophies: "Trophies", sentTab: "Sent", receivedTab: "Received", badges: "Badges",
    proofType: "Proof needed", saveDare: "Save as my dare", approve: "Approve ✓", reject: "Reject ✗",
    cancelMission: "Cancel mission", proofText: "Your answer / proof text",
    yourName: "Your name", pickAvatar: "Pick an avatar", avatarPhoto: "Or upload a photo",
    save: "Save", close: "Close", statusPending: "Proof submitted — your call",
    statusWaiting: "Waiting for approval…", statusCancelled: "Mission cancelled",
    statusExpired: "Mission expired", needProof: "Add the proof first", resubmit: "Resubmit proof", retry: "Retry", punishLabel: "Punishment dare if they give up (optional)",
    punishAccept: "Accept punishment", punishSkip: "Skip",
    punishOffer: (p) => `Punishment dare: ${p}`, punishDone: "Punishment accepted. Respect.",
    revengeSend: "Send revenge mission", gaveUpCard: "GAVE UP", linkLoading: "Loading mission…", linkFailed: "Could not load this mission. Check your internet and retry — the link is fine.", levelNext: (xp) => `${xp} XP to next level`, winRate: (p,w,l) => `${p}% completed · ${w} done · ${l} gave up/failed`, videoTooBig: "Video too big (max ~450KB). Send a short clip or paste a video link as text proof.", proofTooBig: "Proof too big — send a smaller photo or a shorter clip.", proofLocked: "Proof is locked on this browser — approve from the phone and browser you sent from, so the proof is not lost.", proofHint: "Up to 4 photos, or one short video", takePhoto: "📷 Take photo", xpHow: "Win: difficulty × 10 + hearts × 5 XP · Give up: −difficulty × 5 XP, streak resets",
    levelProgress: "Level progress", proofLabel: "Proof", sendReaction: "Send a reaction", youSent: "You sent:", approveKeyFail: "Approve failed: sender key mismatch. Open Tracking in the browser you sent from.", approveNetFail: "Approve failed: connection problem. Tap again.", recentForm: "Recent form, last 10 (green = done, red = gave up)",
    completionRate: "Completion rate", xpWin: (x) => `Win this: +${x} XP`, recordVideo: "🎥 Record video", fromGallery: "🖼 Gallery",
    approvedText: (m) => `Approved! ${m.from} accepted your proof. Reward: ${m.reward}`,
    rejectedText: (note) => `Rejected: ${note || "not good enough, try again"}`,
    hofEmpty: "Nothing here yet. Send or accept a mission first.",
    rival: (name, w, l) => `You vs ${name}: ${w}–${l}`,
    cloudHint: "Save profile + achievements to cloud with a recovery code. No account.",
    cloudSave: "Save to cloud", restoreCode: "Restore with code", cloudRestore: "Restore",
    cloudSaved: (code) => `Your recovery code: ${code} — screenshot it, it restores everything on a new phone.`,
    cloudRestored: "Profile restored!", cloudNotFound: "Code not found",
    mapFailed: "Map failed to load", clearLabel: "Clear",
    cloudSaveFailed: "Cloud save failed — check connection / rules", actionFailed: "That did not go through — check connection and try again", actionKeyFailed: "That did not go through — this mission cannot be approved from this browser. Refresh and try once.",
    liveBadge: "Live", demoBadge: "Demo live", rejectNotePh: "Note if rejecting (optional)", homeBtn: "🏠 Home", trackNote: "Note", setName: "Tap Profile to set your name",
  },
  bn: {
    appTitle: "মিশন পাঠাও", tagline: "যেকোনো কাজকে গেমের মিশন বানিয়ে ফেল।",
    writeMission: "১ · মিশন লিখ", previewSend: "২ · দেখে পাঠিয়ে দে",
    from: "তোর নাম", to: "কারে পাঠাবি", missionTitle: "মিশনের নাম", briefing: "কী করতে হবে",
    location: "জায়গা", reward: "রিওয়ার্ড", forWho: "কার জন্য", timeLimit: "সময়",
    difficulty: "কতটা কঠিন", surprise: "র‍্যান্ডম দে", copyLink: "লিংক কপি কর",
    share: "শেয়ার কর…", downloadCard: "কার্ড ডাউনলোড", acceptDare: "সাহস আছে? অ্যাকসেপ্ট কর।",
    hint: "লিংকটা মেসেঞ্জার, হোয়াটসঅ্যাপ বা ফেসবুকে পাঠা। ও খুললেই মিশন দেখবে, অ্যাকসেপ্ট করলেই ঘড়ি চলা শুরু। কারো অ্যাকাউন্ট লাগবে না।",
    footer: "বন্ধু, প্রিয়জন আর সাহসী রুমমেটদের জন্য। ডেয়ার পাঠা, লাইভ দেখ।",
    accept: "অ্যাকসেপ্ট করলাম", decline: "থাক, পারবো না", complete: "হয়ে গেছে!",
    giveUp: "হাল ছেড়ে দিলাম", sendBack: "পাল্টা মিশন পাঠা", shareResult: "রেজাল্ট শেয়ার কর",
    createOwn: "নিজের মিশন বানা", incoming: "নতুন মিশন আসছে",
    forFrom: (to, from) => `${to}-এর জন্য · পাঠাইছে ${from}`,
    noBriefing: "আর কিছু নাই। তুই জানিস কী করতে হবে।", anywhere: "যেকোনো জায়গায়",
    presetLoaded: "ডেয়ার লোড হইছে — এবার নিজের মতো সাজা",
    linkCopied: "লিংক কপি হইছে — পাঠিয়ে দে",
    missionCopied: "মিশন কপি হইছে — যেকোনো জায়গায় পেস্ট কর",
    cardDownloaded: "মিশনের কার্ড ডাউনলোড হইছে", resultCopied: "রেজাল্ট কপি হইছে",
    copyPrompt: "তোর মিশনের লিংক কপি কর:",
    accepted: "অ্যাকসেপ্ট হইছে। ঘড়ি চলছে।",
    stampDone: "মিশন ডান!", stampFail: "মিশন ফেইল",
    doneText: (m) => `সেরা, ${m.to}! ${m.from}-এর কাছ থেকে রিওয়ার্ড বুঝে নে: ${m.reward}।`,
    declineText: (m) => `${m.to} মিশনটা না করে দিছে। ${m.from} খবর পেয়ে গেছে। লজ্জা লেভেল: ফুল।`,
    giveUpText: (m) => `${m.to} হাল ছেড়ে দিছে। মিশন এখনো অপরাজিত।`,
    timeoutText: (m) => `সময় শেষ, ${m.to}। রিওয়ার্ড "${m.reward}" এবার হাতছাড়া...`,
    endedText: (m) => `এই মিশন আগেই শেষ, ${m.to}। পাল্টা মিশন পাঠিয়ে শোধ নে।`,
    shareDone: (m) => `মিশন ডান: ${m.title}। রিওয়ার্ড পাইছি: ${m.reward}।`,
    shareFail: (m) => `মিশন ফেইল: ${m.title}। পুরাই আফসোস।`,
    shareSend: (m) => `${m.to}, তোর জন্য একটা মিশন আছে: ${m.title}। রিওয়ার্ড: ${m.reward}।`,
    revenge: "শোধের মিশন",
    yourTurn: (back) => `এবার তোর পালা, ${back.from}। ${back.to}-রে পাল্টা মিশন পাঠা।`,
    phFrom: "তোর নাম", phTo: "ওর নাম", phTitle: "অপারেশন চা রান",
    phDetails: "ওরে ঠিক কী করতে হবে?", phPlace: "কাছের চায়ের দোকান", phReward: "৫০ হার্ট",
    minutes: (n) => formatMinutes(n, "bn"),
    tracking: "লাইভ ট্র্যাকিং", proof: "প্রুফ (না দিলেও চলবে)",
    all: "সব", trending: "ট্রেন্ডিং",
    statusSent: "পাঠাইছি — ও খুললেই দেখবি",
    statusAccepted: "অ্যাকসেপ্ট করছে — ঘড়ি চলছে",
    statusComplete: "মিশন ডান!",
    statusFailed: "মিশন ফেইল",
    statusDeclined: "না করে দিছে। আহারে।",
    demoHint: "ডেমো লাইভ: এই ডিভাইসের ট্যাবগুলোর মধ্যে সিঙ্ক হয়।",
    liveHint: "লাইভ: ও অ্যাকসেপ্ট বা শেষ করলেই এখানে আপডেট দেখবি।",
    reactionSent: "রিঅ্যাকশন পাঠাইছি — ওর স্ক্রিনে দেখবে", statSent: "পাঠানো", statDone: "ডান", statPlayed: "খেলা", dailyDare: "আজকের ডেয়ার", useDaily: "এটা নে",
    hearts: "হার্ট", groupMission: "গ্রুপ মিশন (আগে শেষ করলেই জয়)",
    addPin: "ম্যাপে পিন বসা", pinHint: "ম্যাপে ট্যাপ করে পিন বসা। দোকানে পিন দে, বাসায় না।",
    history: "তোর মিশনগুলো", resultCard: "রেজাল্ট কার্ড ডাউনলোড", rematch: "রিম্যাচ: লেভেল +১",
    statusSeen: "খুলেছে — দেখছে এখন", streak: (n) => n ? `🔥 ${bnDigits(n)} দিনের স্ট্রিক` : "",
    distanceAway: (km) => `📍 ${km} দূরে`, openMap: "ম্যাপে খোল",
    winner: (name) => `🏆 ${name} সবার আগে শেষ করছে`, joined: (name) => `${name} ঢুকছে`,
    statVisited: "দেখা", profile: "প্রোফাইল", help: "সাহায্য", howToPlay: "কেমনে খেলবি", helpStep1: "একটা ডেয়ার বাছ, কার জন্য লিখ।", helpStep2: "ছোট লিংকটা হোয়াটসঅ্যাপ বা মেসেঞ্জারে পাঠা।", helpStep3: "সে অ্যাকসেপ্ট করে মিশন ডান করে প্রুফ পাঠাবে।", helpStep4: "ট্র্যাকিং থেকে অ্যাপ্রুভ কর। প্রুফ এনক্রিপ্টেড, শুধু তুই দেখতে পারবি।", helpNote: "কারো সাইনআপ লাগবে না। যে ফোন আর ব্রাউজার থেকে পাঠাইছিস, ট্র্যাকিং ওইখানেই কাজ করবে।", recvHelp1: "মিশনটা পড়, টাইম আর রিওয়ার্ডটা দেখ।", recvHelp2: "রেডি হইলে \"অ্যাকসেপ্ট করলাম\" চাপ — টাইমার শুরু।", recvHelp3: "কাজটা করে প্রুফ পাঠা — ছবি, ভিডিও বা লেখা, যেটা চাইছে।", recvHelp4: "যে পাঠাইছে সে অ্যাপ্রুভ করলেই ডান। প্রুফ এনক্রিপ্টেড, শুধু সে-ই দেখতে পারবে।", recvHelpNote: "সাইনআপ লাগবে না। ভুলে বন্ধ করে ফেললে একই লিংক একই ব্রাউজারে আবার খুলিস।", gotIt: "বুঝছি", tabCreate: "মিশন বানা", tabTrack: "ট্র্যাকিং", viewTracking: "লাইভ ট্র্যাকিং দেখ →", trackEmpty: "এখানে এখনো মিশন নাই। ট্র্যাকিং থাকে যে ফোন/ব্রাউজার থেকে পাঠাইছিস সেখানেই — একই ফোন, একই ব্রাউজার। বা নিচে মিশনের লিংক পেস্ট কর।",
    trackLinkPh: "ট্র্যাক করতে মিশনের লিংক পেস্ট কর", trackLinkBtn: "ট্র্যাক কর", customTime: "নিজের মতো…", unitMin: "মিনিট", unitHour: "ঘণ্টা", unitDay: "দিন", starText: "ভালো লাগছে? একটা স্টার দিলে অনেক উপকার।", starBtn: "GitHub-এ স্টার দে", proofEither: "ছবি বা লেখা", proofPhoto: "শুধু ছবি", proofTextOpt: "শুধু লেখা উত্তর", proofNone: "প্রুফ নাই, বিশ্বাস", tabHof: "হল অব ফেম",
    trophies: "ট্রফি", sentTab: "পাঠাইছি", receivedTab: "পাইছি", badges: "ব্যাজ",
    proofType: "প্রুফ লাগবে", saveDare: "আমার ডেয়ার সেভ কর", approve: "ঠিক আছে ✓", reject: "হয় নাই ✗",
    cancelMission: "মিশন বাতিল", proofText: "তোর উত্তর / প্রুফ",
    yourName: "তোর নাম", pickAvatar: "অ্যাভাটার বাছ", avatarPhoto: "বা ছবি দে",
    save: "সেভ", close: "বন্ধ কর", statusPending: "প্রুফ আসছে — তোর সিদ্ধান্ত",
    statusWaiting: "অ্যাপ্রুভের অপেক্ষায়…", statusCancelled: "মিশন বাতিল",
    statusExpired: "মিশনের সময় শেষ", needProof: "আগে প্রুফ দে", resubmit: "আবার প্রুফ পাঠা", retry: "আবার চেষ্টা কর", punishLabel: "হাল ছাড়লে শাস্তির ডেয়ার (না দিলেও চলবে)",
    punishAccept: "শাস্তি মেনে নিলাম", punishSkip: "বাদ দিলাম",
    punishOffer: (p) => `শাস্তির ডেয়ার: ${p}`, punishDone: "শাস্তি মেনে নিছে। রেসপেক্ট।",
    revengeSend: "শোধের মিশন পাঠা", gaveUpCard: "হাল ছাড়ছে", linkLoading: "মিশন লোড হচ্ছে…", linkFailed: "মিশনটা লোড হয় নাই। নেট চেক করে আবার চেষ্টা কর — লিংক ঠিক আছে।", levelNext: (xp) => `পরের লেভেলে ${bnDigits(xp)} XP বাকি`, winRate: (p,w,l) => `${bnDigits(p)}% শেষ · ${bnDigits(w)} ডান · ${bnDigits(l)} হাল ছাড়া/ফেইল`, videoTooBig: "ভিডিও বড় বেশি (বড়জোর ৪৫০KB)। ছোট ক্লিপ দে, না হলে লেখা প্রুফে ভিডিও লিংক দে।", proofTooBig: "প্রুফটা বড় বেশি — ছোট ছবি বা ছোট ক্লিপ দে।", proofLocked: "এই ব্রাউজারে প্রুফ খুলবে না — যে ফোন আর ব্রাউজার থেকে পাঠাইছিস সেখান থেকে অ্যাপ্রুভ কর, নাইলে প্রুফ হারিয়ে যাবে।", proofHint: "৪টার বেশি ছবি না, বা একটা ছোট ভিডিও", takePhoto: "📷 ছবি তোল", xpHow: "জিতলে: ডিফিকাল্টি × ১০ + হার্ট × ৫ XP · হাল ছাড়লে: −ডিফিকাল্টি × ৫ XP, স্ট্রিক শেষ",
    levelProgress: "লেভেলের অগ্রগতি", proofLabel: "প্রুফ", sendReaction: "রিঅ্যাকশন পাঠা", youSent: "তুই পাঠাইছিস:", approveKeyFail: "হয় নাই: যে ব্রাউজার থেকে পাঠাইছিস সেখান থেকে ট্র্যাকিং খোল।", approveNetFail: "হয় নাই: নেটের সমস্যা। আবার চাপ দে।", recentForm: "শেষ ১০ মিশন (সবুজ = ডান, লাল = হাল ছাড়া)",
    completionRate: "সফলতার হার", xpWin: (x) => `জিতলে পাবি +${bnDigits(x)} XP`, recordVideo: "🎥 ভিডিও কর", fromGallery: "🖼 গ্যালারি",
    approvedText: (m) => `অ্যাপ্রুভ হইছে! ${m.from} প্রুফ মেনে নিছে। রিওয়ার্ড: ${m.reward}`,
    rejectedText: (note) => `হয় নাই: ${note || "আরেকবার চেষ্টা কর"}`,
    hofEmpty: "এখানে এখনো কিছু নাই। আগে একটা মিশন পাঠা বা অ্যাকসেপ্ট কর।",
    rival: (name, w, l) => `তুই বনাম ${name}: ${bnDigits(w)}–${bnDigits(l)}`,
    cloudHint: "প্রোফাইল + অ্যাচিভমেন্ট ক্লাউডে সেভ কর রিকভারি কোড দিয়ে। অ্যাকাউন্ট লাগবে না।",
    cloudSave: "ক্লাউডে সেভ কর", restoreCode: "কোড দিয়ে ফিরিয়ে আন", cloudRestore: "ফিরিয়ে আন",
    cloudSaved: (code) => `তোর রিকভারি কোড: ${code} — স্ক্রিনশট নিয়ে রাখ, নতুন ফোনে সব ফিরে আসবে।`,
    cloudRestored: "প্রোফাইল ফিরে আসছে!", cloudNotFound: "কোডটা পাওয়া যায় নাই",
    mapFailed: "ম্যাপ লোড হয় নাই", clearLabel: "মুছে ফেল",
    cloudSaveFailed: "ক্লাউডে সেভ হয় নাই — নেট / রুলস চেক কর", actionFailed: "হয় নাই — নেট চেক করে আবার চেষ্টা কর", actionKeyFailed: "হয় নাই — এই মিশনটা এই ব্রাউজার থেকে অ্যাপ্রুভ করা যাবে না। রিফ্রেশ করে আরেকবার চেষ্টা কর।",
    liveBadge: "লাইভ", demoBadge: "ডেমো লাইভ", rejectNotePh: "না করলে কারণ লিখ (না দিলেও চলবে)", homeBtn: "🏠 হোমে যা", trackNote: "নোট", setName: "প্রোফাইলে গিয়ে নাম বসা",
  },
};
let lang = "en";
let lastCounters = null;
function renderCounters(c) {
  const fmt = (n) => lang === "bn" ? bnDigits(n) : String(n);
  $("statVisited").textContent = fmt(c.opened || 0);
  $("statSent").textContent = fmt(c.sent || 0);
  $("statDone").textContent = fmt(c.completed || 0);
  $("statPlayed").textContent = fmt(c.accepted || 0);
}
const t = (key, ...args) => {
  const v = STR[lang][key] ?? STR.en[key];
  return typeof v === "function" ? v(...args) : v;
};
function setLang(next, rerender = true) {
  lang = next === "bn" ? "bn" : "en";
  document.documentElement.lang = lang;
  try { localStorage.setItem("mission-lang", lang); } catch { /* private mode */ }
  $("langEn").classList.toggle("active", lang === "en");
  $("langBn").classList.toggle("active", lang === "bn");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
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
  for (const opt of $("minutesInput").options) if (opt.value !== "custom") opt.textContent = t("minutes", Number(opt.value));
  const proofLabels = { either: "proofEither", photo: "proofPhoto", text: "proofTextOpt", none: "proofNone" };
  for (const opt of $("proofTypeInput").options) opt.textContent = t(proofLabels[opt.value]);
  if (rerender) {
    renderPresets();
    renderHof();
    if (lastCounters) renderCounters(lastCounters);
    $("dailyTitle").textContent = presetFor(dailyPreset().preset).title;
    let streak = 0;
    try { streak = Number(localStorage.getItem("stm-streak") || 0); } catch { /* private mode */ }
    $("streakText").textContent = t("streak", streak);
    if (trackId) {
      $("liveBadge").textContent = liveMode === "firebase" ? t("liveBadge") : t("demoBadge");
      $("trackHint").textContent = liveMode === "firebase" ? t("liveHint") : t("demoHint");
      // polls only fire on cloud change, so redraw the tracking text
      // here or it stays in the old language
      if (currentLive?.id === trackId) {
        $("tabTrack").textContent = t("tabTrack") + (currentLive.status === "pending" ? " ●" : "");
        $("trackStatus").textContent =
          currentLive.status === "sent" && currentLive.seenAt
            ? t("statusSeen") : statusText(currentLive.status);
        const reactions = strList(currentLive.reactions);
        $("sentReactions").textContent = reactions.length
          ? `${t("youSent")} ${reactions.join(" ")}` : "";
        const note = currentLive.note === "punishment accepted" ? t("punishDone")
          : (typeof currentLive.note === "string" ? currentLive.note : "");
        $("trackNote").textContent = note ? `${t("trackNote")}: ${note}` : "";
        $("trackParticipants").innerHTML = partList(currentLive.participants).map((p) =>
          `<p class="participant">${esc(p.doneAt ? t("winner", p.name) : t("joined", p.name))}</p>`).join("");
      }
    }
    if ($("recvHomeBtn")) $("recvHomeBtn").textContent = t("homeBtn");
    $("rejectNote").placeholder = t("rejectNotePh");
    $("recvClose")?.setAttribute("aria-label", t("close"));
    document.querySelector(".lang-toggle")?.setAttribute("aria-label", lang === "bn" ? "ভাষা" : "Language");
    if (window.__recvMission && !$("receiver").hidden) fillCard("recv", window.__recvMission);
    document.querySelectorAll("#senderReactions button").forEach((b) =>
      b.setAttribute("aria-label", `${t("sendReaction")} ${b.dataset.react}`));
    document.querySelectorAll(".clear-x").forEach((x) => x.setAttribute("aria-label", t("clearLabel")));
    // if the form still holds an untouched preset, swap it to the new language
    const current = $("titleInput").value;
    const match = PRESETS.find((p) => p.title === current || p.titleBn === current);
    if (match && !$("creator").hidden) {
      const keep = readForm();
      const p = presetFor(match);
      // swap only fields still holding the preset text, keep user tweaks
      // and sender settings like punish, group and the map pin
      const swap = (mine, en, bn, next) => (mine === en || mine === bn ? next : mine);
      writeForm({ ...keep, ...p, from: keep.from, to: keep.to,
        details: swap(keep.details, match.details, match.detailsBn, p.details),
        place: swap(keep.place, match.place, match.placeBn, p.place),
        reward: swap(keep.reward, match.reward, match.rewardBn, p.reward),
        minutes: keep.minutes, difficulty: keep.difficulty, category: keep.category,
        punish: keep.punish, proofType: keep.proofType, group: keep.group,
        hearts: keep.hearts, lat: keep.lat, lng: keep.lng,
        daily: keep.daily, level: keep.level });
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
  $(prefix + "FromTo").textContent =
    `${m.avatar ? m.avatar + " " : ""}${STR[lang].forFrom(m.to, m.from)}`;
  $(prefix + "Details").textContent = m.details || t("noBriefing");
  $(prefix + "Place").textContent = m.place || t("anywhere");
  $(prefix + "Time").textContent = formatMinutes(m.minutes, lang);
  $(prefix + "Diff").innerHTML = starsHtml(m.difficulty);
  $(prefix + "Reward").textContent = m.reward;
  const heartsEl = $(prefix + "Hearts");
  if (heartsEl) heartsEl.textContent = "♥".repeat(m.hearts || 2) + (m.level > 1 ? `  ${lang === "bn" ? `লেভেল ${bnDigits(m.level)}` : `Level ${m.level}`}` : "") + `  ·  ${t("xpWin", (m.difficulty || 2) * 10 + (m.hearts || 2) * 5)}`;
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
    minutes: $("minutesInput").value === "custom"
      ? Math.max(5, Math.min(10080, (Number($("customTimeNum").value) || 45) * Number($("customTimeUnit").value)))
      : $("minutesInput").value,
    difficulty: $("difficultyInput").value,
    hearts: $("heartsInput").value,
    group: $("groupInput").checked,
    lat: pinCoords?.lat ?? null, lng: pinCoords?.lng ?? null,
    daily: dailyKey, level: missionLevel,
    proofType: $("proofTypeInput").value,
    punish: $("punishInput").value,
    avatar: getProfile()?.avatar || "",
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
  if ($("minutesInput").value !== String(m.minutes)) {
    $("minutesInput").value = "custom";
    if (m.minutes % 1440 === 0) { $("customTimeNum").value = m.minutes / 1440; $("customTimeUnit").value = "1440"; }
    else if (m.minutes % 60 === 0) { $("customTimeNum").value = m.minutes / 60; $("customTimeUnit").value = "60"; }
    else { $("customTimeNum").value = m.minutes; $("customTimeUnit").value = "1"; }
  }
  $("customTimeBox").hidden = $("minutesInput").value !== "custom";
  $("difficultyInput").value = m.difficulty;
  if (m.hearts) $("heartsInput").value = String(m.hearts);
  $("groupInput").checked = Boolean(m.group);
  pinCoords = m.lat != null ? { lat: m.lat, lng: m.lng } : null;
  dailyKey = m.daily || "";
  missionLevel = m.level || 1;
  if (m.proofType) $("proofTypeInput").value = m.proofType;
  $("punishInput").value = m.punish || "";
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
let liveLinkCache = null;
let liveLinkQueue = Promise.resolve();
async function liveMissionLink(m) {
  // same unchanged form = same mission, so copy, share and quick-share
  // all hand out one link instead of creating a new mission each tap
  const key = JSON.stringify(m);
  if (liveLinkCache?.key === key) {
    const cache = liveLinkCache;
    const url = await cache.promise;
    if (cache.id) {
      // a finished mission must not be handed out again: tracking only
      // clears the cache while that mission is on screen, so check the
      // cloud copy too when the sender has been tracking something else
      const rec = currentLive?.id === cache.id ? currentLive
        : await getLive(cache.id).catch(() => null);
      const done = rec && (["complete", "failed", "declined", "cancelled", "expired"]
        .includes(rec.status)
        || (rec.status === "sent" && Date.now() - rec.createdAt > 24 * 3600 * 1000));
      if (done) {
        if (liveLinkCache === cache) liveLinkCache = null;
        return liveMissionLink(m);
      }
      if (currentLive?.id !== cache.id) {
        $("quickShare").hidden = false;
        startTracking(cache.id);
      }
    }
    return url;
  }
  const cache = { key, id: "", promise: null };
  // creations run one at a time: editing the form and tapping copy
  // again while the first link is still being made must not let the
  // older mission finish last and steal tracking/history from the new one
  cache.promise = liveLinkQueue.then(async () => {
    try {
      let record;
      try { record = await createLiveMission(m); }
      catch { record = await createLiveMission(m); }
      cache.id = record.id;
      currentLive = record;
      saveHistory(record);
      try {
        const recent = JSON.parse(localStorage.getItem("stm-recent") || "[]")
          .filter((n) => n !== m.to);
        recent.unshift(m.to);
        localStorage.setItem("stm-recent", JSON.stringify(recent.slice(0, 5)));
        window.__renderRecent?.();
      } catch { /* ignore */ }
      $("quickShare").hidden = false;
      startTracking(record.id);
      return `${location.origin}${location.pathname}?m=${record.id}`;
    } catch {
      // do not cache the long fallback, next tap retries the short link
      if (liveLinkCache === cache) liveLinkCache = null;
      toast(lang === "bn" ? "লাইভ লিংক বানাতে সমস্যা, লম্বা লিংক দেওয়া হলো" : "Live link failed, long link used");
      return missionLink(m);
    }
  });
  liveLinkQueue = cache.promise.catch(() => {});
  liveLinkCache = cache;
  return cache.promise;
}
function statusText(status) {
  return {
    sent: t("statusSent"), accepted: t("statusAccepted"), running: t("statusAccepted"),
    complete: t("statusComplete"), failed: t("statusFailed"),
    declined: t("statusDeclined"), pending: t("statusPending"),
    cancelled: t("statusCancelled"), expired: t("statusExpired"),
  }[status] || status;
}
const safeList = (key) => {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(v) ? v : [];
  } catch { return []; }
};
// save a list, dropping oldest saved proofs first if storage is full,
// so sender keys (approve/decrypt) are the last thing ever lost
function saveList(key, list) {
  try { localStorage.setItem(key, JSON.stringify(list)); return true; }
  catch { /* full, prune below */ }
  for (const item of [...list].reverse()) {
    if (!item.proof) continue;
    item.proof = "";
    try { localStorage.setItem(key, JSON.stringify(list)); return true; }
    catch { /* keep pruning */ }
  }
  try { localStorage.setItem(key, JSON.stringify(list.slice(0, 5))); return true; }
  catch { return false; }
}
function saveHistory(record) {
  const list = safeList("stm-history").filter((h) => h.id !== record.id);
  list.unshift({ id: record.id, title: record.mission.title, to: record.mission.to, at: Date.now(), senderKey: record.senderKey || "", senderPriv: record.senderPriv || "" });
  saveList("stm-history", list.slice(0, 10));
  renderHistory();
}
function renderHistory() {
  const list = safeList("stm-history");
  $("historyBox").hidden = !list.length;
  const box = $("historyList");
  box.innerHTML = "";
  for (const h of list) {
    const b = document.createElement("button");
    b.textContent = `${h.proof ? "📷 " : ""}${h.title} → ${h.to}`;
    b.onclick = () => { switchTab("track"); startTracking(h.id); };
    box.appendChild(b);
  }
}
let trackTick = null;
let trackId = "";
let senderBusy = false;
let reactUnsent = 0;
let reactPendingId = "";
function startTracking(id) {
  if (!/^[A-Za-z0-9]{8,24}$/.test(id || "")) { toast(t("linkFailed")); return; }
  trackId = id;
  // clear the old mission out first, so approve/cancel can never act
  // on the previous mission while the new one is still loading
  currentLive = null;
  clearInterval(trackTick);
  $("trackTitle").textContent = "";
  $("trackMeta").textContent = "";
  $("trackStatus").textContent = "—";
  $("trackClock").textContent = "";
  $("trackParticipants").innerHTML = "";
  $("sentReactions").textContent = "";
  $("trackProofText").textContent = "";
  $("trackProof").hidden = true;
  $("trackProofVideo").hidden = true;
  $("trackProofLabel").hidden = true;
  $("validateBox").hidden = true;
  $("cancelBtn").hidden = true;
  $("revengeBtn").hidden = true;
  getLive(id).then((r) => {
    if (!r && trackId === id && !currentLive) toast(t("linkFailed"));
  }).catch(() => {});
  $("tracking").hidden = false;
  $("trackEmpty").hidden = true;
  $("viewTrackBtn").hidden = false;
  $("liveBadge").textContent = liveMode === "firebase" ? t("liveBadge") : t("demoBadge");
  $("trackHint").textContent = liveMode === "firebase" ? t("liveHint") : t("demoHint");
  unsubTrack?.();
  let lastStatus = "";
  unsubTrack = subscribeLive(id, async (record) => {
    if (record.status !== lastStatus && lastStatus) ping();
    lastStatus = record.status;
    if (record.status === "sent" && Date.now() - record.createdAt > 24 * 3600 * 1000) {
      record = { ...record, status: "expired" };
    }
    // finished mission: next copy/share of the same form makes a fresh one
    if (liveLinkCache?.id === record.id &&
        ["complete", "failed", "declined", "cancelled", "expired"].includes(record.status)) {
      liveLinkCache = null;
    }
    // a poll fetched before a reaction landed must not revert the
    // optimistic list, or the next tap sends without that reaction
    if (currentLive?.id === record.id) {
      const local = strList(currentLive.reactions);
      const cloud = strList(record.reactions);
      const cloudIsPrefix = cloud.length < local.length
        && cloud.every((r, i) => r === local[i]);
      if (cloudIsPrefix || (reactUnsent > 0 && reactPendingId === record.id)) {
        record = { ...record, reactions: local };
      }
    }
    currentLive = record;
    $("validateBox").hidden = record.status !== "pending";
    $("approveBtn").disabled = senderBusy;
    $("tabTrack").textContent = t("tabTrack") + (record.status === "pending" ? " ●" : "");
    let proofText = typeof record.proofText === "string" ? record.proofText : "";
    if (!proofText) {
      try {
        proofText = JSON.parse(localStorage.getItem("stm-history") || "[]")
          .find((x) => x.id === record.id)?.proofText || "";
      } catch { /* ignore */ }
    }
    $("trackProofText").textContent = proofText;
    $("trackTitle").textContent = `${record.mission.title} → ${record.mission.to}`;
    $("trackMeta").textContent = [record.mission.details, record.mission.reward]
      .filter(Boolean).join(" · ");
    const reactions = strList(record.reactions);
    $("sentReactions").textContent = reactions.length
      ? `${t("youSent")} ${reactions.join(" ")}` : "";
    $("trackProofText").hidden = !proofText;
    $("cancelBtn").hidden = ["complete", "failed", "declined", "cancelled", "expired"].includes(record.status);
    $("revengeBtn").hidden = !["failed", "declined"].includes(record.status);
    $("trackStatus").textContent =
      record.status === "sent" && record.seenAt ? t("statusSeen") : statusText(record.status);
    // encrypted proof: only this device holds the private key
    if (isEncProof(record.proof) && !record.decrypted) {
      try {
        const priv = JSON.parse(localStorage.getItem("stm-history") || "[]")
          .find((x) => x.id === record.id)?.senderPriv;
        if (priv) {
          const encProof = record.proof;
          const plain = await decryptProof(priv, encProof);
          if (trackId !== id) return; // switched missions mid-decrypt
          // a resubmit landed mid-decrypt: this decrypt is the old
          // proof, never let it stand in for (or approve) the new one
          if (currentLive && currentLive.id === id
              && currentLive.proof !== encProof && !currentLive.decrypted) return;
          record = { ...record, proof: plain.proof || "",
            proofText: plain.proofText || "", decrypted: true };
          currentLive = record;
          $("trackProofText").textContent = record.proofText;
          $("trackProofText").hidden = !record.proofText;
        }
      } catch { /* wrong device, proof stays locked */ }
    }
    if ($("trackNote")) {
      const note = record.note === "punishment accepted" ? t("punishDone")
        : (typeof record.note === "string" ? record.note : "");
      $("trackNote").textContent = note ? `${t("trackNote")}: ${note}` : "";
      $("trackNote").hidden = !note;
    }
    // cloud proof is deleted after approval, fall back to the local copy;
    // only ever render a real base64 proof, never a string a link
    // holder planted (it could break out of the enlarge window)
    let proof = safeProof(record.proof);
    if (!proof && record.status === "complete") {
      try {
        proof = safeProof(JSON.parse(localStorage.getItem("stm-history") || "[]")
          .find((x) => x.id === record.id)?.proof);
      } catch { /* ignore */ }
    }
    $("trackProofLabel").hidden = !proof;
    if (proof && proof.startsWith("data:video")) {
      $("trackProofVideo").src = proof; $("trackProofVideo").hidden = false; $("trackProof").hidden = true;
    } else if (proof) {
      $("trackProof").src = proof; $("trackProof").hidden = false; $("trackProofVideo").hidden = true;
    } else {
      $("trackProof").hidden = true; $("trackProofVideo").hidden = true;
    }
    const parts = partList(record.participants);
    $("trackParticipants").innerHTML = parts.map((p) =>
      `<p class="participant">${esc(p.doneAt ? t("winner", p.name) : t("joined", p.name))}</p>`).join("");
    clearInterval(trackTick);
    const clock = () => {
      // polls only fire on cloud change, so crossing the 24h accept
      // window while watching would leave "sent" up forever
      if (record.status === "sent" && Date.now() - record.createdAt > 24 * 3600 * 1000
          && trackId === id && currentLive?.id === id && currentLive.status === "sent") {
        record = { ...record, status: "expired" };
        currentLive = { ...currentLive, status: "expired" };
        $("trackStatus").textContent = statusText("expired");
        $("cancelBtn").hidden = true;
        $("validateBox").hidden = true;
        if (liveLinkCache?.id === id) liveLinkCache = null;
      }
      if (record.status === "accepted" && record.deadline) {
        const left = Math.max(0, record.deadline - Date.now());
        const s = Math.floor(left / 1000);
        const clock = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
        $("trackClock").textContent = lang === "bn" ? bnDigits(clock) : clock;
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
    const ta = document.createElement("textarea");
    ta.value = text;
    // iphone safari: select() alone selects nothing, and a small
    // font makes the page zoom in and stay zoomed
    ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
    ta.style.fontSize = "16px";
    document.body.appendChild(ta);
    ta.contentEditable = "true";
    ta.readOnly = false;
    const range = document.createRange();
    range.selectNodeContents(ta);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
    if (ok) toast(okText);
    else prompt(t("copyPrompt"), text);
  }
}

function presetFor(p) {
  if (lang !== "bn") return p;
  return { ...p, title: p.titleBn, details: p.detailsBn, place: p.placeBn, reward: p.rewardBn };
}
let presetFilter = "all";
const TRENDING = ["Eye Trend Test", "If You Laugh, You Lose", "No Phone For 1 Hour", "Oldest Selfie Drop", "Operation Cha Run", "54321 Challenge", "Group Chat Spam Dare", "Tag List Risk", "Fuchka Speed Round", "Cha Bill On You", "Profile Pic Takeover", "No Scroll Morning"];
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
  const customBtn = document.createElement("button");
  customBtn.className = "preset custom-chip";
  customBtn.textContent = lang === "bn" ? "✏️ নিজের মতো" : "✏️ Custom";
  customBtn.onclick = () => {
    dailyKey = "";
    for (const id of ["titleInput", "detailsInput", "placeInput", "rewardInput", "punishInput"]) $(id).value = "";
    refresh();
    $("titleInput").focus();
    toast(lang === "bn" ? "এবার নিজের ডেয়ার লিখ" : "Write your own dare");
  };
  box.appendChild(customBtn);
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
      // preset fills the dare, sender settings stay as set
      writeForm({ ...presetFor(p), from: keep.from, to: keep.to, daily: "",
        punish: keep.punish, proofType: keep.proofType, group: keep.group,
        hearts: keep.hearts, lat: keep.lat, lng: keep.lng });
      toast(t("presetLoaded"));
    };
    box.appendChild(b);
  }
  refresh();
}
function initCreator() {
  renderPresets();
  $("minutesInput").addEventListener("change", () => {
    $("customTimeBox").hidden = $("minutesInput").value !== "custom";
  });
  for (const id of ["fromInput", "toInput", "titleInput", "detailsInput", "placeInput", "rewardInput", "categoryInput", "minutesInput", "customTimeNum", "customTimeUnit", "difficultyInput", "heartsInput", "groupInput"]) {
    $(id).addEventListener("input", refresh);
  }
  // tap a preset-filled field and typing replaces it, no manual deleting
  for (const id of ["titleInput", "detailsInput", "placeInput", "rewardInput"]) {
    $(id).addEventListener("focus", (e) => setTimeout(() => e.target.select(), 0));
  }
  $("randomBtn").onclick = () => {
    const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    const keep = readForm();
    writeForm({ ...presetFor(p), from: keep.from, to: keep.to, daily: "",
      punish: keep.punish, proofType: keep.proofType, group: keep.group,
      hearts: keep.hearts, lat: keep.lat, lng: keep.lng });
  };
  $("copyBtn").onclick = async () => copyText(await liveMissionLink(readForm()), t("linkCopied"));
  $("shareBtn").onclick = async () => {
    const m = readForm();
    const data = { title: "Send Them a Mission", text: t("shareSend", m), url: await liveMissionLink(m) };
    if (navigator.share) {
      try { await navigator.share(data); }
      catch (err) {
        // creating the link first can lose the tap activation on some
        // phones, so share gets refused; copy instead of doing nothing
        if (err?.name !== "AbortError") copyText(`${data.text} ${data.url}`, t("missionCopied"));
      }
    } else {
      copyText(`${data.text} ${data.url}`, t("missionCopied"));
    }
  };
  $("cardBtn").onclick = () => downloadCard(readForm());
  let reactQueue = Promise.resolve();
  document.querySelectorAll("#senderReactions button").forEach((b) => {
    b.onclick = () => {
      if (!currentLive) return;
      const id = currentLive.id;
      const mine = b.dataset.react;
      const reactions = [...strList(currentLive.reactions), mine].slice(-30);
      currentLive = { ...currentLive, reactions };
      $("sentReactions").textContent = `${t("youSent")} ${reactions.join(" ")}`;
      reactUnsent++;
      reactPendingId = id;
      reactQueue = reactQueue.then(async () => {
        try {
          // send the newest list, so a failed tap dropped below is
          // not resurrected by a later queued send
          const latest = currentLive?.id === id
            ? strList(currentLive.reactions) : reactions;
          await updateLive(id, { reactions: latest });
          toast(t("reactionSent"));
        } catch {
          toast(t("actionFailed"));
          if (currentLive?.id === id) {
            const list = strList(currentLive.reactions);
            const at = list.lastIndexOf(mine);
            if (at >= 0) list.splice(at, 1);
            currentLive = { ...currentLive, reactions: list };
            $("sentReactions").textContent = list.length
              ? `${t("youSent")} ${list.join(" ")}` : "";
          }
        } finally { reactUnsent--; }
      });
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
    writeForm({ ...presetFor(daily.preset), from: keep.from, to: keep.to, daily: daily.key,
      punish: keep.punish, proofType: keep.proofType, group: keep.group,
      hearts: keep.hearts, lat: keep.lat, lng: keep.lng });
    toast(t("presetLoaded"));
  };
  // map pin, leaflet loaded only when asked
  $("mapToggle").onclick = async () => {
    const box = $("mapBox");
    box.hidden = !box.hidden;
    if (box.hidden || window.__stmMap || window.__stmMapLoading) return;
    window.__stmMapLoading = true;
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(css);
    await new Promise((res, rej) => {
      const sc = document.createElement("script");
      sc.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      sc.onload = res; sc.onerror = rej;
      document.head.appendChild(sc);
    }).catch(() => toast(t("mapFailed")));
    window.__stmMapLoading = false;
    if (!window.L) return;
    const map = L.map("map").setView([23.8103, 90.4125], 12);
    window.__stmMap = map;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    let marker = null;
    window.__stmClearPin = () => { pinCoords = null; if (marker) { map.removeLayer(marker); marker = null; } refresh(); };
    if (pinCoords) marker = L.marker([pinCoords.lat, pinCoords.lng]).addTo(map);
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
  $("clearPinBtn").onclick = () => {
    if (window.__stmClearPin) window.__stmClearPin();
    else { pinCoords = null; refresh(); }
  };
  $("trackCardBtn").onclick = () => {
    if (!currentLive) return;
    let proof = safeProof(currentLive.proof);
    if (!proof) {
      try {
        proof = safeProof(JSON.parse(localStorage.getItem("stm-history") || "[]")
          .find((x) => x.id === currentLive.id)?.proof);
      } catch { /* ignore */ }
    }
    downloadResultCard(currentLive.mission, currentLive.status === "complete", proof);
  };
  // approve / reject / cancel
  // sender-only actions prove the key and rotate it, so a key seen in
  // the doc after one action is already useless
  const senderAction = async (makePatch) => {
    const id = currentLive.id;
    const load = () => {
      const hist = JSON.parse(localStorage.getItem("stm-history") || "[]");
      return { hist, item: hist.find((x) => x.id === id) };
    };
    const save = (hist) => {
      try { localStorage.setItem("stm-history", JSON.stringify(hist)); } catch { /* ignore */ }
    };
    let keys = [];
    try {
      const { item } = load();
      keys = [...new Set([item?.senderKey, item?.senderNextKey].filter(Boolean))];
    } catch { /* ignore */ }
    if (!keys.length) {
      // no key on this browser, let the server say so plainly
      await updateLive(id, makePatch());
      return;
    }
    let lastErr = null;
    for (const key of keys) {
      const nextKey = newSenderKey();
      // save both keys before sending: if the reply gets lost after the
      // server applied it, the next tap can still prove the new key
      try {
        const { hist, item } = load();
        if (item) { item.senderKey = key; item.senderNextKey = nextKey; save(hist); }
      } catch { /* ignore */ }
      try {
        await updateLive(id, {
          ...makePatch(), senderKey: key, senderHash: await sha256Hex(nextKey),
        });
        try {
          const { hist, item } = load();
          if (item) { item.senderKey = nextKey; delete item.senderNextKey; save(hist); }
        } catch { /* ignore */ }
        return;
      } catch (err) {
        lastErr = err;
        // 403 means it definitely did not apply, so the saved pending
        // key is worth trying; anything else may have applied already
        if (!String(err?.message || "").includes("403")) break;
      }
    }
    throw lastErr || new Error("sender action failed");
  };
  const senderFail = (err) =>
    toast(t(String(err?.message || "").includes("403") ? "actionKeyFailed" : "actionFailed"));
  $("approveBtn").onclick = async () => {
    if (!currentLive || senderBusy || currentLive.status !== "pending") return;
    senderBusy = true;
    $("approveBtn").disabled = true;
    const approveId = currentLive.id;
    // approving deletes the cloud proof, so an encrypted one has to be
    // opened (and saved below) first; a fast tap before the tracking
    // decrypt lands, or the wrong browser, must not destroy it unseen
    if (isEncProof(currentLive.proof) && !currentLive.decrypted) {
      try {
        const priv = JSON.parse(localStorage.getItem("stm-history") || "[]")
          .find((x) => x.id === currentLive.id)?.senderPriv;
        if (!priv) throw new Error("no private key here");
        const encId = currentLive.id, encProof = currentLive.proof;
        const plain = await decryptProof(priv, encProof);
        // a resubmit landing mid-decrypt is a different proof: do not
        // approve (and delete) that one unseen, tap again instead
        if (currentLive.id !== encId
            || (currentLive.proof !== encProof && !currentLive.decrypted)) {
          throw new Error("proof changed mid-decrypt");
        }
        currentLive = { ...currentLive, proof: plain.proof || "",
          proofText: plain.proofText || "", decrypted: true };
      } catch {
        senderBusy = false;
        $("approveBtn").disabled = false;
        toast(t("proofLocked"));
        return;
      }
    }
    try {
      const hist = JSON.parse(localStorage.getItem("stm-history") || "[]");
      const item = hist.find((x) => x.id === currentLive.id);
      if (item && !isEncProof(currentLive.proof)) {
        item.proof = currentLive.proof || "";
        item.proofText = currentLive.proofText || "";
        if (!saveList("stm-history", hist) && (currentLive.proof || currentLive.proofText)) {
          // approving deletes the cloud proof; if the local copy cannot
          // be saved at all, stop instead of destroying the only copy
          senderBusy = false;
          $("approveBtn").disabled = false;
          toast(t("proofLocked"));
          return;
        }
      }
    } catch { /* ignore */ }
    // proof leaves the cloud once approved, so the link stops showing it
    try {
      await senderAction(() => ({ status: "complete", proof: "", proofText: "" }));
    } catch (err) {
      senderBusy = false;
      $("approveBtn").disabled = false;
      senderFail(err);
      return;
    }
    senderBusy = false;
    // reflect it now: until the next poll the buttons would still
    // look tappable and a second tap earns a misleading key error
    if (currentLive?.id === approveId && currentLive.status === "pending") {
      currentLive = { ...currentLive, status: "complete", proof: "", proofText: "" };
      $("validateBox").hidden = true;
      $("cancelBtn").hidden = true;
      $("trackStatus").textContent = statusText("complete");
      $("tabTrack").textContent = t("tabTrack");
    }
    bumpCounter("completed");
    ping();
  };
  $("rejectBtn").onclick = async () => {
    if (!currentLive || senderBusy || currentLive.status !== "pending") return;
    senderBusy = true;
    $("approveBtn").disabled = true;
    const rejectId = currentLive.id;
    const minutes = currentLive.mission.minutes;
    const deadline = Date.now() + minutes * 60 * 1000;
    try {
      await senderAction(() => ({
        status: "accepted", note: $("rejectNote").value.trim(), deadline,
      }));
    } catch (err) {
      senderBusy = false;
      $("approveBtn").disabled = false;
      senderFail(err);
      return;
    }
    senderBusy = false;
    if (currentLive?.id === rejectId && currentLive.status === "pending") {
      currentLive = { ...currentLive, status: "accepted", deadline };
      $("validateBox").hidden = true;
      $("trackStatus").textContent = statusText("accepted");
      $("tabTrack").textContent = t("tabTrack");
    }
    ping("fail");
    $("rejectNote").value = "";
  };
  $("trackProof").onclick = () => {
    const src = safeProof($("trackProof").src);
    if (!src) return;
    const w = window.open("");
    if (!w) return;
    // build with dom nodes, never string-interpolate the proof url
    w.document.title = "Proof";
    w.document.body.style.cssText = "margin:0;background:#070b14;display:grid;place-items:center;min-height:100vh";
    const img = w.document.createElement("img");
    img.src = src;
    img.style.cssText = "max-width:100%;max-height:100vh";
    w.document.body.appendChild(img);
  };
  $("revengeBtn").onclick = () => {
    if (!currentLive) return;
    const mm = currentLive.mission;
    switchTab("create");
    writeForm({ ...mm, title: "", details: "", reward: "", daily: "", lat: null, lng: null, punish: "" });
    toast(t("yourTurn", { from: mm.from, to: mm.to }));
  };
  $("cancelBtn").onclick = async () => {
    if (!currentLive || senderBusy
        || ["complete", "failed", "declined", "cancelled", "expired"].includes(currentLive.status)) return;
    senderBusy = true;
    const cancelId = currentLive.id;
    try {
      await senderAction(() => ({ status: "cancelled" }));
      if (currentLive?.id === cancelId) {
        currentLive = { ...currentLive, status: "cancelled" };
        $("validateBox").hidden = true;
        $("cancelBtn").hidden = true;
        $("trackStatus").textContent = statusText("cancelled");
        $("tabTrack").textContent = t("tabTrack");
      }
    } catch (err) { senderFail(err); }
    senderBusy = false;
  };
  // recent opponents
  const renderRecent = () => {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("stm-recent") || "[]"); } catch { /* ignore */ }
    $("recentBox").innerHTML = "";
    for (const name of list) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => { $("toInput").value = name; refresh(); };
      $("recentBox").appendChild(b);
    }
  };
  window.__renderRecent = renderRecent;
  renderRecent();
  // saved dares
  const renderSaved = () => {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("stm-saved-dares") || "[]"); } catch { /* ignore */ }
    $("savedDares").innerHTML = "";
    for (const d of list) {
      const b = document.createElement("button");
      b.textContent = `★ ${d.title}`;
      b.onclick = () => writeForm({ ...d, from: $("fromInput").value, to: $("toInput").value });
      $("savedDares").appendChild(b);
    }
  };
  $("saveDareBtn").onclick = () => {
    try {
      const list = safeList("stm-saved-dares");
      list.unshift({ ...readForm(), daily: "" });
      localStorage.setItem("stm-saved-dares", JSON.stringify(list.slice(0, 10)));
    } catch { /* ignore */ }
    renderSaved();
    toast(t("saveDare"));
  };
  renderSaved();
  // quick share
  document.querySelectorAll("#quickShare button").forEach((b) => {
    b.onclick = async () => {
      // open the tab inside the tap, browsers block it after the await
      const win = window.open("", "_blank");
      const url = await liveMissionLink(readForm());
      const text = encodeURIComponent(url);
      const targets = {
        whatsapp: `https://wa.me/?text=${text}`,
        messenger: `https://m.me/?link=${text}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${text}`,
      };
      if (win) win.location = targets[b.dataset.share];
      else copyText(url, t("linkCopied"));
    };
  });
  renderHistory();
  const prof = getProfile();
  writeForm({ ...presetFor(PRESETS[0]), from: prof?.name || "", to: "" });
  // reopen tracking for the most recent mission
  try {
    const list = JSON.parse(localStorage.getItem("stm-history") || "[]");
    if (list.length) startTracking(list[0].id);
  } catch { /* ignore */ }
}

/* share card image */
function saveCard(cv, name) {
  const url = cv.toDataURL("image/png");
  const download = () => {
    const a = document.createElement("a");
    a.download = name;
    a.href = url;
    a.click();
    toast(t("cardDownloaded"));
  };
  // iphone in-app browsers (messenger etc) ignore download links,
  // the share sheet can still save the image
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) && navigator.canShare) {
    try {
      const bin = atob(url.split(",")[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const file = new File([bytes], name, { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).catch((err) => {
          if (err?.name !== "AbortError") download();
        });
        return;
      }
    } catch { /* fall through to download */ }
  }
  download();
}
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
  ctx.fillText(lang === "bn" ? "নতুন মিশন আসছে" : "INCOMING MISSION", 80, 150);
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
  // gold frame + serial, collectable-card feel
  ctx.strokeStyle = "rgba(255,194,75,.85)"; ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 1008, 1278);
  ctx.strokeStyle = "rgba(255,194,75,.3)"; ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, 972, 1242);
  ctx.fillStyle = "rgba(255,194,75,.8)"; ctx.font = "700 26px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  ctx.fillText("SEND THEM A MISSION", 80, 92);
  ctx.fillStyle = "#3dff88"; ctx.font = "800 38px 'Hind Siliguri', 'Noto Sans Bengali', system-ui, sans-serif";
  ctx.fillText(t("acceptDare"), 80, 1290);

  saveCard(cv, "mission-card.png");
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text).split(/\s+/);
  let line = "", lines = 0;
  for (let word of words) {
    while (ctx.measureText(word).width > maxWidth && word.length > 1) {
      let cut = word.length;
      while (cut > 1 && ctx.measureText(word.slice(0, cut)).width > maxWidth) cut--;
      if (line) { ctx.fillText(line, x, y); y += lineHeight; lines++; if (lines >= maxLines) return; line = ""; }
      ctx.fillText(word.slice(0, cut), x, y); y += lineHeight; lines++;
      if (lines >= maxLines) return;
      word = word.slice(cut);
    }
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y); y += lineHeight; lines++;
      if (lines >= maxLines) return;
      line = word;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y);
}

/* encrypted proof: receiver encrypts to the sender public key,
   only the sender device holds the private key */
const b64 = (buf) => {
  const bytes = new Uint8Array(buf); let s = "";
  for (let i = 0; i < bytes.length; i += 32768) {
    s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(s);
};
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function encryptProof(senderPub, payload) {
  const pub = await crypto.subtle.importKey("jwk", JSON.parse(senderPub),
    { name: "ECDH", namedCurve: "P-256" }, false, []);
  const eph = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]);
  const aes = await crypto.subtle.deriveKey(
    { name: "ECDH", public: pub }, eph.privateKey,
    { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes,
    new TextEncoder().encode(JSON.stringify(payload)));
  const epk = await crypto.subtle.exportKey("jwk", eph.publicKey);
  // one base64 layer only: wrapping the json in btoa again made a
  // near-limit video proof grow past the 950k rules cap, so the
  // upload was rejected and the receiver waited forever
  return "enc2:" + JSON.stringify({ epk, iv: b64(iv), data: b64(data) });
}
function isEncProof(proof) {
  return typeof proof === "string"
    && (proof.startsWith("enc:") || proof.startsWith("enc2:"));
}
async function decryptProof(senderPriv, packed) {
  // enc: is the old double-base64 wrap, still readable for proofs
  // submitted before enc2:
  const { epk, iv, data } = packed.startsWith("enc2:")
    ? JSON.parse(packed.slice(5)) : JSON.parse(atob(packed.slice(4)));
  const priv = await crypto.subtle.importKey("jwk", JSON.parse(senderPriv),
    { name: "ECDH", namedCurve: "P-256" }, false, ["deriveKey"]);
  const pub = await crypto.subtle.importKey("jwk", epk,
    { name: "ECDH", namedCurve: "P-256" }, false, []);
  const aes = await crypto.subtle.deriveKey(
    { name: "ECDH", public: pub }, priv,
    { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: unb64(iv) }, aes, unb64(data));
  return JSON.parse(new TextDecoder().decode(plain));
}

/* receiver */
function initReceiver(m, liveId = null, liveRecord = null) {
  $("creator").hidden = true;
  $("dailyBanner").hidden = true;
  $("mainTabs").hidden = true;
  $("receiver").hidden = false;
  $("newMissionBtn").hidden = false;
  $("newMissionBtn").onclick = () => { location.href = location.pathname; };
  fillCard("recv", m);
  window.__recvMission = m;
  document.body.classList.add("receiver-mode");

  // live missions key by their own id: the same form sent twice is
  // two runs, and the second link must not open on the first verdict
  const key = liveId ? `mission-live-${liveId}` : `mission-${missionId(m)}`;
  let proofData = "";
  // a receiver move that fails (offline tap) is kept and retried on
  // reopen/poll, instead of wedging the mission in a state the cloud
  // never saw
  const syncLive = (patch) => {
    if (!liveId) return;
    updateLive(liveId, patch).then(() => {
      if (state?.pendingPatch && JSON.stringify(state.pendingPatch) === JSON.stringify(patch)) {
        const { pendingPatch, ...rest } = state;
        save(rest);
      }
    }).catch(() => {
      save({ ...state, pendingPatch: patch });
      toast(t("actionFailed"));
    });
  };
  const retryPending = () => {
    if (liveId && state?.pendingPatch) syncLive(state.pendingPatch);
  };
  if (liveId) {
    // visited is counted once per device at boot, not per mission open
    getLive(liveId).then((record) => {
      if (record && record.status === "sent" && !record.seenAt) {
        updateLive(liveId, { seenAt: Date.now() }).catch(() => {});
      }
    }).catch(() => {});
    let lastStatus = "";
    let lastReactions = -1;
    subscribeLive(liveId, (record) => {
      liveRecord = record;
      retryPending();
      const reactions = strList(record.reactions);
      const count = reactions.length;
      $("recvReactions").textContent = reactions.join(" ");
      if (lastReactions >= 0 && count > lastReactions) {
        ping();
        $("recvReactions").classList.remove("pop");
        void $("recvReactions").offsetWidth;
        $("recvReactions").classList.add("pop");
      }
      lastReactions = count;
      // cloud proof is encrypted (enc:...), never reuse it as the photo:
      // resubmitting it would encrypt the ciphertext and the sender
      // would decrypt to gibberish. own plain copy wins, plain legacy ok
      if (!proofData && state?.proof) proofData = state.proof;
      if (!proofData && typeof record.proof === "string"
          && record.proof.startsWith("data:")) proofData = record.proof;
      if (record.status === lastStatus) return;
      const prev = lastStatus;
      lastStatus = record.status;
      // prev is "" on first load, so a verdict that landed while this
      // tab was closed still has to show instead of a fresh accept button
      if (record.status === "complete" && state?.status !== "complete"
          && !["failed", "declined", "cancelled"].includes(state?.status)) {
        if (prev === "pending") ping();
        finish(true, t("approvedText", m), prev === "pending", "complete", true, prev === "pending");
      } else if (record.status === "accepted" && (prev === "pending" || (prev === "" && state?.status === "pending"))) {
        ping();
        save({ status: "running", deadline: record.deadline, startedAt: state?.startedAt });
        $("rejectNoteText").textContent = t("rejectedText", record.note);
        runTimer();
      } else if (record.status === "accepted" && prev === "" && !state && record.deadline) {
        // accepted on another device/browser, resume the same clock here
        save({ status: "running", deadline: record.deadline, startedAt: Date.now() });
        runTimer();
      } else if (record.status === "pending" && ["", "accepted", "running"].includes(prev)
          && !["pending", "complete", "failed", "declined", "cancelled"].includes(state?.status)) {
        showWaiting();
      } else if (record.status === "sent" && Date.now() - record.createdAt > 24 * 3600 * 1000
          && !["running", "pending", "complete", "failed", "declined", "cancelled"].includes(state?.status)) {
        showExpired();
      } else if (["declined", "failed"].includes(record.status)
          && !["failed", "declined", "complete"].includes(state?.status)) {
        finish(false, t("endedText", m), false, record.status, true);
      } else if (record.status === "cancelled"
          && !["failed", "complete", "cancelled"].includes(state?.status)) {
        finish(false, t("statusCancelled"), false, "cancelled", true);
      }
    });
  }
  if (m.lat != null && m.lng != null) {
    const mapUrl = `https://www.openstreetmap.org/?mlat=${m.lat}&mlon=${m.lng}#map=16/${m.lat}/${m.lng}`;
    $("recvDistance").innerHTML = `<a href="${mapUrl}" target="_blank" rel="noopener" style="color:inherit">📍 ${t("openMap")}</a>`;
    // distance only after a tap, no surprise location prompt on open
    $("recvDistance").onclick = () => { if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const km = distanceKm(pos.coords.latitude, pos.coords.longitude, m.lat, m.lng);
        const label = lang === "bn"
          ? (km < 1 ? `${bnDigits(Math.round(km * 1000))} মিটার` : `${bnDigits(km.toFixed(1))} কিমি`)
          : (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`);
        $("recvDistance").innerHTML =
          `<a href="${mapUrl}" target="_blank" rel="noopener" style="color:inherit">${t("distanceAway", label)} · ${t("openMap")}</a>`;
      }, () => {}, { timeout: 5000 });
    } };
  }
  const pt = m.proofType || "either";
  document.querySelector(".proof-label").hidden = pt === "none" || pt === "text";
  $("proofTextLabel").hidden = pt === "none" || pt === "photo";
  $("camPhotoBtn").onclick = () => $("camPhotoInput").click();
  $("camVideoBtn").onclick = () => $("camVideoInput").click();
  $("galleryBtn").onclick = () => $("proofInput").click();
  const onProofFiles = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = ""; // same file can be picked again after a reject
    if (!files.length) return;
    const video = files.find((f) => f.type.startsWith("video/"));
    if (video) {
      if (video.size > 450 * 1024) { toast(t("videoTooBig")); return; }
      const data = await new Promise((res) => {
        const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => res("");
        r.readAsDataURL(video);
      });
      if (!data) { toast(t("needProof")); return; }
      proofData = data;
      $("proofPreviewVideo").src = proofData;
      $("proofPreviewVideo").hidden = false;
      $("proofPreview").hidden = true;
      return;
    }
    const photos = files.filter((f) => f.type.startsWith("image/")).slice(0, 4);
    // heic and friends pass the picker but cannot decode in most browsers
    const data = !photos.length ? ""
      : photos.length > 1 ? await collagePhotos(photos) : await compressPhoto(photos[0]);
    if (!data) { toast(t("needProof")); return; }
    proofData = data;
    $("proofPreview").src = proofData;
    $("proofPreview").hidden = false;
    $("proofPreviewVideo").hidden = true;
  };
  for (const id of ["proofInput", "camPhotoInput", "camVideoInput"]) {
    if (!$(id).dataset.bound) { $(id).dataset.bound = "1"; $(id).addEventListener("change", onProofFiles); }
  }
  let state = null;
  try { state = JSON.parse(localStorage.getItem(key) || "null"); } catch { state = null; }
  if (state && typeof state !== "object") state = null;
  if (state?.proofText) $("proofTextInput").value = state.proofText;
  // reopened while waiting: own plain proof is still here, show it again
  // so resubmit does not look like the photo vanished
  if (state?.proof?.startsWith("data:")) {
    proofData = state.proof;
    if (proofData.startsWith("data:video")) {
      $("proofPreviewVideo").src = proofData;
      $("proofPreviewVideo").hidden = false;
    } else {
      $("proofPreview").src = proofData;
      $("proofPreview").hidden = false;
    }
  }

  let tick = null;
  function save(s) {
    state = s;
    try { localStorage.setItem(key, JSON.stringify(s)); }
    catch {
      // storage full: keep the state, drop the saved photo copy
      try { localStorage.setItem(key, JSON.stringify({ ...s, proof: "" })); } catch { /* private mode */ }
    }
  }
  function show(id) {
    for (const x of ["recvActions", "recvRunning", "recvDone"]) $(x).hidden = x !== id;
  }
  function finish(done, text, celebrate = true, liveStatus = null, replay = false, wonNow = false) {
    clearInterval(tick);
    // declined/cancelled is not giving up: no XP loss, no gave-up trophy
    const logStatus = done ? "complete"
      : ["declined", "cancelled"].includes(liveStatus) ? liveStatus : "failed";
    // reopened a finished link, just show the stamp. keep an offline
    // move that never reached the cloud (decline/give-up tapped with
    // no net): dropping it here on reopen meant the sender never saw
    // it. keep the proof copy too, or the result card loses its photo
    // on reopen, and keep the first finish time so the card elapsed
    // time does not grow every time the link is opened again
    const patch = state?.pendingPatch;
    const keepPatch = patch && (!patch.status || patch.status === logStatus)
      ? { pendingPatch: patch } : {};
    const at = replay && state?.status === logStatus && state?.at ? state.at : Date.now();
    save({ status: logStatus, at, startedAt: state?.startedAt,
      proof: proofData.startsWith("data:") ? proofData : "", ...keepPatch });
    logReceived({ id: liveId || key, title: m.title, from: m.from,
      status: logStatus, difficulty: m.difficulty,
      hearts: m.hearts, proof: proofData.startsWith("data:") ? proofData : "", at });
    // never send the plain proof here: give-up/timeout/decline would
    // overwrite the encrypted proof with a readable photo in the cloud
    if (!replay) syncLive({ status: liveStatus || (done ? "complete" : "failed"), proof: "" });
    if (!replay && done && liveId) bumpCounter("completed");
    if (done && m.daily && (!replay || wonNow)) {
      try {
        const last = localStorage.getItem("stm-streak-day");
        let streak = Number(localStorage.getItem("stm-streak") || 0);
        if (last !== m.daily) {
          const y = new Date(Date.now() - 86400000);
          const pad = (n) => String(n).padStart(2, "0");
          const yesterday = `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`;
          streak = last === yesterday ? streak + 1 : 1;
          localStorage.setItem("stm-streak", String(streak));
          localStorage.setItem("stm-streak-day", m.daily);
        }
      } catch { /* ignore */ }
    }
    if (done && m.group && liveId && (!replay || wonNow)) {
      getLive(liveId).then((record) => {
        if (!record) return;
        const parts = partList(record.participants).map((p) =>
          p.name === m.to ? { ...p, doneAt: Date.now() } : p);
        if (!parts.some((p) => p.name === m.to)) parts.push({ name: m.to, doneAt: Date.now() });
        updateLive(liveId, { participants: parts }).catch(() => {});
      }).catch(() => {});
    }
    show("recvDone");
    $("resubmitBtn").hidden = true;
    // punishment is for giving up / failing, not decline or cancel
    const punishable = !done && m.punish && !["declined", "cancelled"].includes(liveStatus);
    $("punishBox").hidden = !punishable;
    if (punishable) $("punishText").textContent = t("punishOffer", m.punish);
    const stamp = $("doneStamp");
    stamp.textContent = done ? t("stampDone") : t("stampFail");
    stamp.classList.toggle("failed", !done);
    $("doneText").textContent = text;
    if (done && celebrate) { confetti(); ping("win"); }
    else if (!done && !replay && !["declined", "cancelled"].includes(liveStatus)) ping("fail");
  }
  function showWaiting(canResubmit = true) {
    clearInterval(tick);
    show("recvDone");
    $("resubmitBtn").hidden = !canResubmit;
    $("doneStamp").textContent = "⏳";
    $("doneStamp").classList.remove("failed");
    $("doneText").textContent = t("statusWaiting");
  }
  function showExpired() {
    clearInterval(tick);
    // never accepted, so not a loss either; "failed" here made the
    // next reopen log a gave-up entry with an XP penalty
    save({ status: "expired", at: Date.now(), startedAt: state?.startedAt });
    show("recvDone");
    $("resubmitBtn").hidden = true;
    $("punishBox").hidden = true;
    const stamp = $("doneStamp");
    stamp.textContent = t("stampFail");
    stamp.classList.add("failed");
    $("doneText").textContent = t("statusExpired");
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

  let acted = false;
  $("acceptBtn").onclick = () => {
    // already accepted/finished elsewhere: tapping accept here would
    // reset the clock, bump the played counter and wedge the screen
    if (liveId && liveRecord && liveRecord.status !== "sent") return;
    if (acted) return; acted = true;
    $("acceptBtn").disabled = true; $("declineBtn").disabled = true;
    if (liveRecord?.status === "sent" && Date.now() - liveRecord.createdAt > 24 * 3600 * 1000) {
      showExpired();
      return;
    }
    const deadline = Date.now() + m.minutes * 60 * 1000;
    save({ status: "running", deadline, startedAt: Date.now() });
    syncLive({ status: "accepted", deadline });
    if (liveId) bumpCounter("accepted");
    if (!getProfile()) saveProfile({ name: m.to, avatar: "🦊", photo: "" });
    logReceived({ id: liveId || key, title: m.title, from: m.from, status: "running",
      difficulty: m.difficulty, hearts: m.hearts, at: Date.now() });
    if (m.group && liveId) {
      getLive(liveId).then((record) => {
        if (!record) return;
        const parts = partList(record.participants);
        if (!parts.some((p) => p.name === m.to)) {
          updateLive(liveId, { participants: [...parts, { name: m.to, at: Date.now() }] }).catch(() => {});
        }
      }).catch(() => {});
    }
    toast(t("accepted"));
    runTimer();
    $("recvRunning").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $("declineBtn").onclick = () => {
    if (liveId && liveRecord && liveRecord.status !== "sent") return;
    if (acted) return; acted = true;
    finish(false, t("declineText", m), true, "declined");
  };
  let submitting = false;
  $("completeBtn").onclick = async () => {
    if (submitting) return;
    // timer pauses in background / camera on phones, so the deadline
    // has to be checked here too, not only by the ticking interval
    if (state?.deadline && state.deadline <= Date.now()) {
      finish(false, t("timeoutText", m));
      return;
    }
    const proofText = $("proofTextInput").value.trim();
    const pt = m.proofType || "either";
    if ((pt === "photo" && !proofData) ||
        (pt === "text" && !proofText) ||
        (pt === "either" && !proofData && !proofText)) {
      toast(t("needProof"));
      return;
    }
    if (liveId && pt !== "none") {
      submitting = true; // encrypting takes a moment, block double taps
      clearInterval(tick);
      const prev = state;
      save({ status: "pending", startedAt: state?.startedAt, proof: proofData, proofText });
      try {
        // never fall back to plain proof: sender-only reading is the
        // promise, so a failed encrypt means retry, not a leak. a
        // mission made through the api without a sender public key
        // would otherwise collect proof any link holder can read
        if (!liveRecord?.senderPub) throw new Error("no sender key");
        const outProof = await encryptProof(liveRecord.senderPub,
          { proof: proofData, proofText });
        const outText = "";
        if (outProof.length > 940000) { // rules cap proof at 950000
          toast(t("proofTooBig"));
          throw new Error("proof too big");
        }
        await updateLive(liveId,
          { status: "pending", proof: outProof, proofText: outText });
      } catch (err) {
        // upload did not land: back to the running form with the proof
        // kept, instead of a waiting screen the sender never sees
        submitting = false;
        save({ status: "running", deadline: prev?.deadline,
          startedAt: prev?.startedAt, proof: proofData, proofText });
        if (err?.message !== "proof too big") toast(t("actionFailed"));
        runTimer();
        return;
      }
      submitting = false;
      showWaiting();
      ping();
    } else {
      finish(true, t("doneText", m));
    }
  };
  $("giveUpBtn").onclick = () => {
    if (submitting) return;
    try { localStorage.setItem("stm-streak", "0"); } catch { /* ignore */ }
    finish(false, t("giveUpText", m));
  };
  $("punishAccept").onclick = () => {
    $("punishBox").hidden = true;
    toast(t("punishDone"));
    syncLive({ note: "punishment accepted" });
  };
  $("punishSkip").onclick = () => { $("punishBox").hidden = true; };
  $("resubmitBtn").onclick = () => {
    // back to the proof form, new submit overwrites the pending proof
    save({ status: "running", deadline: Date.now() + m.minutes * 60 * 1000, startedAt: state?.startedAt, proof: proofData, proofText: $("proofTextInput").value.trim() });
    runTimer();
  };
  $("counterBtn").onclick = () => {
    const back = { ...m, from: m.to, to: m.from, title: "", details: "", reward: "", daily: "", lat: null, lng: null, punish: "" };
    location.href = `${location.pathname}?back=${encodeMission(back)}`;
  };
  $("resultCardBtn").onclick = () => {
    const done = state?.status === "complete";
    const mins = state?.startedAt && state?.at
      ? Math.max(1, Math.round((state.at - state.startedAt) / 60000)) : 0;
    const elapsed = mins ? (lang === "bn" ? `⏱ ${bnDigits(mins)} মিনিট` : `⏱ ${mins} min`) : "";
    downloadResultCard(m, done, proofData, elapsed);
  };
  $("rematchBtn").onclick = () => {
    const back = { ...m, from: m.to, to: m.from, daily: "", lat: null, lng: null, punish: "", level: Math.min(9, (m.level || 1) + 1),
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
  else if (state?.status === "declined") finish(false, t("declineText", m), false, "declined", true);
  else if (state?.status === "cancelled") finish(false, t("statusCancelled"), false, "cancelled", true);
  else if (state?.status === "expired") showExpired();
  else if (state?.status === "pending") showWaiting();
  else if (liveRecord?.status === "sent"
      && Date.now() - liveRecord.createdAt > 24 * 3600 * 1000) showExpired();
  // no local state but the mission already moved on (accepted on
  // another phone, waiting, finished): hold on a waiting stamp until
  // the first poll puts the right screen up, no accept flash
  else if (liveId && ["accepted", "pending", "complete", "failed", "declined", "cancelled"].includes(liveRecord?.status)) showWaiting(false);
  else show("recvActions");
}

/* result card */
function downloadResultCard(m, done, proof, elapsedText = "") {
  const cv = document.createElement("canvas");
  cv.width = 1080; cv.height = 1350;
  const ctx = cv.getContext("2d");
  const font = (w, s) => `${w} ${s}px 'Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif`;
  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, "#0a1424"); bg.addColorStop(1, "#070b14");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
  const glow = ctx.createRadialGradient(920, 90, 40, 920, 90, 640);
  glow.addColorStop(0, done ? "rgba(61,255,136,.30)" : "rgba(255,93,93,.25)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 1080, 1350);
  // gold double frame
  ctx.strokeStyle = "rgba(255,194,75,.9)"; ctx.lineWidth = 5;
  ctx.strokeRect(34, 34, 1012, 1282);
  ctx.strokeStyle = "rgba(255,194,75,.35)"; ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, 976, 1246);
  const finish = () => {
    ctx.fillStyle = "rgba(255,194,75,.85)"; ctx.font = font(700, 27);
    ctx.fillText("SEND THEM A MISSION", 80, 104);
    ctx.fillStyle = "#ffc24b"; ctx.font = font(700, 36);
    ctx.fillText(lang === "bn" ? "মিশন রেজাল্ট" : "MISSION RESULT", 80, 160);
    const titleGrad = ctx.createLinearGradient(80, 0, 1000, 0);
    titleGrad.addColorStop(0, "#ffffff"); titleGrad.addColorStop(.6, "#b8ffd6");
    titleGrad.addColorStop(1, "#ffc24b");
    ctx.fillStyle = titleGrad; ctx.font = font(800, 78);
    wrapText(ctx, m.title, 80, 252, 920, 90, 2);
    ctx.fillStyle = "#39d5ff"; ctx.font = font(600, 42);
    ctx.fillText(STR[lang].forFrom(m.to, m.from), 80, 452);
    // stamp under the proof, never covering it
    ctx.save();
    ctx.translate(540, 1128); ctx.rotate(-0.045);
    ctx.strokeStyle = done ? "#3dff88" : "#ff5d5d"; ctx.lineWidth = 7;
    ctx.strokeRect(-360, -62, 720, 124);
    ctx.fillStyle = done ? "#3dff88" : "#ff5d5d";
    ctx.font = font(900, 62); ctx.textAlign = "center";
    ctx.fillText(done ? t("stampDone") : t("stampFail"), 0, 22);
    ctx.restore(); ctx.textAlign = "left";
    const xp = done ? (m.difficulty || 2) * 10 + (m.hearts || 2) * 5
      : -(m.difficulty || 2) * 5;
    ctx.fillStyle = "#ff5d8f"; ctx.font = font(700, 52);
    ctx.fillText("♥".repeat(m.hearts || 2), 80, 1272);
    ctx.fillStyle = done ? "#3dff88" : "#ff5d5d"; ctx.font = font(800, 44);
    ctx.fillText(`${xp > 0 ? "+" : ""}${lang === "bn" ? bnDigits(xp) : xp} XP`, 330, 1272);
    if (elapsedText) {
      ctx.fillStyle = "#c9d9f2"; ctx.font = font(700, 40);
      ctx.fillText(elapsedText, 620, 1272);
    }
    saveCard(cv, "mission-result.png");
  };
  if (proof && proof.startsWith("data:image")) {
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "rgba(255,194,75,.85)"; ctx.font = font(700, 27);
      ctx.fillText(lang === "bn" ? "প্রুফ" : "PROOF", 80, 516);
      ctx.fillStyle = "#0a1220";
      ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(80, 540, 920, 470, 26) : ctx.rect(80, 540, 920, 470)); ctx.fill();
      const scale = Math.min(920 / img.width, 470 / img.height);
      const w = img.width * scale, h = img.height * scale;
      ctx.save();
      ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(80, 540, 920, 470, 26) : ctx.rect(80, 540, 920, 470)); ctx.clip();
      ctx.drawImage(img, 80 + (920 - w) / 2, 540 + (470 - h) / 2, w, h);
      ctx.restore();
      ctx.strokeStyle = "rgba(255,194,75,.55)"; ctx.lineWidth = 3;
      ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(80, 540, 920, 470, 26) : ctx.rect(80, 540, 920, 470)); ctx.stroke();
      finish();
    };
    img.onerror = finish;
    img.src = proof;
  } else finish();
}

/* up to 4 photos into one proof image, nothing cropped */
async function collagePhotos(files) {
  const imgs = await Promise.all(files.map((f) => new Promise((res) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = URL.createObjectURL(f);
  })));
  const list = imgs.filter(Boolean);
  if (!list.length) return "";
  const cols = list.length === 1 ? 1 : 2;
  const rows = Math.ceil(list.length / cols);
  const cell = 540;
  const cv = document.createElement("canvas");
  cv.width = cols * cell; cv.height = rows * cell;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#0a1220"; ctx.fillRect(0, 0, cv.width, cv.height);
  list.forEach((img, i) => {
    const x = (i % cols) * cell, y = Math.floor(i / cols) * cell;
    const scale = Math.min(cell / img.width, cell / img.height);
    const w = img.width * scale, h = img.height * scale;
    ctx.drawImage(img, x + (cell - w) / 2, y + (cell - h) / 2, w, h);
  });
  return cv.toDataURL("image/jpeg", 0.72);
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
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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


/* profile, stored on device */
const AVATARS = ["🦊","🐯","🚀","🔥","🐼","🦁","🐸","👾","🎮","⚡","🌙","🍵"];
function getProfile() {
  try { return JSON.parse(localStorage.getItem("stm-profile") || "null"); } catch { return null; }
}
function saveProfile(p) {
  try { localStorage.setItem("stm-profile", JSON.stringify(p)); } catch { /* ignore */ }
  renderProfileBtn();
}
function renderProfileBtn() {
  const p = getProfile();
  $("profileBtn").innerHTML = p
    ? `${p.photo && p.photo.startsWith("data:") ? `<img src="${esc(p.photo)}" alt="" style="width:22px;height:22px;border-radius:50%;vertical-align:-6px">` : esc(p.avatar || "👤")} ${esc(p.name)}`
    : `👤 ${t("profile")}`;
}
let pickedAvatar = "🦊";
let pickedPhoto = "";
function initProfile() {
  renderProfileBtn();
  const grid = $("avatarGrid");
  grid.innerHTML = "";
  for (const av of AVATARS) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = av;
    b.setAttribute("aria-label", av);
    b.onclick = () => {
      pickedAvatar = av; pickedPhoto = "";
      grid.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    };
    grid.appendChild(b);
  }
  $("profileBtn").onclick = () => {
    const p = getProfile();
    $("profileName").value = p?.name || "";
    pickedAvatar = p?.avatar || "🦊";
    pickedPhoto = p?.photo || "";
    grid.querySelectorAll("button").forEach((x) =>
      x.classList.toggle("active", x.textContent === pickedAvatar && !pickedPhoto));
    $("profileModal").hidden = false;
    $("profileName").focus();
  };
  $("profileClose").onclick = () => { $("profileModal").hidden = true; };
  $("avatarPhoto").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (f) pickedPhoto = await compressPhoto(f);
  });
  const snapshot = () => {
    const grab = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
    // proof photos stay on device, trophies/xp/badges only need the rest
    const received = (Array.isArray(grab("stm-received")) ? grab("stm-received") : [])
      .map(({ proof, ...rest }) => rest);
    // history proofs stay on device too: they blew the cloud size cap
    // and a recovery code should not hand out saved proof photos
    const history = (Array.isArray(grab("stm-history")) ? grab("stm-history") : [])
      .map(({ proof, proofText, ...rest }) => rest);
    return {
      profile: getProfile(), history, received,
      recent: grab("stm-recent"), saved: grab("stm-saved-dares"),
      streak: grab("stm-streak"), streakDay: localStorage.getItem("stm-streak-day"),
    };
  };
  $("cloudSave").onclick = async () => {
    let code = localStorage.getItem("stm-cloud-code");
    if (!code) {
      const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
      const part = () => [...crypto.getRandomValues(new Uint8Array(4))]
        .map((b) => chars[b % chars.length]).join("");
      code = `${part()}-${part()}-${part()}`;
      localStorage.setItem("stm-cloud-code", code);
    }
    try {
      await saveCloudProfile(code.replaceAll("-", ""), snapshot());
      $("cloudCode").hidden = false;
      $("cloudCode").textContent = t("cloudSaved", code);
    } catch { toast(t("cloudSaveFailed")); }
  };
  $("cloudRestore").onclick = async () => {
    const code = $("restoreInput").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 6) return;
    const data = await loadCloudProfile(code);
    if (!data) { toast(t("cloudNotFound")); return; }
    const put = (k, v) => { if (v != null) localStorage.setItem(k, JSON.stringify(v)); };
    // never restore a shape the app cannot read back
    for (const k of ["history", "received", "recent", "saved"]) {
      if (data[k] != null && !Array.isArray(data[k])) data[k] = [];
    }
    if (data.profile != null && typeof data.profile !== "object") data.profile = null;
    put("stm-profile", data.profile);
    put("stm-history", data.history);
    put("stm-received", data.received);
    put("stm-recent", data.recent);
    put("stm-saved-dares", data.saved);
    put("stm-streak", data.streak);
    if (data.streakDay) localStorage.setItem("stm-streak-day", data.streakDay);
    localStorage.setItem("stm-cloud-code",
      code.replace(/(.{4})(?=.)/g, "$1-"));
    renderProfileBtn();
    toast(t("cloudRestored"));
    setTimeout(() => location.reload(), 700);
  };
  $("profileSave").onclick = () => {
    const name = $("profileName").value.trim();
    if (!name) return;
    saveProfile({ name, avatar: pickedAvatar, photo: pickedPhoto });
    $("profileModal").hidden = true;
    if (!$("creator").hidden && !$("fromInput").value) { $("fromInput").value = name; refresh(); }
  };
}

/* sound + buzz */
let lastPingAt = 0;
function pingCtx() {
  return ping.ctx || (ping.ctx = new (window.AudioContext || window.webkitAudioContext)());
}
// iphone only lets sound start inside a tap, but win/reaction pings
// arrive from polling, so unlock silently on the first tap
const unlockPing = () => {
  try { const ctx = pingCtx(); if (ctx.state !== "running") ctx.resume(); } catch { /* ignore */ }
};
document.addEventListener("pointerdown", unlockPing, { passive: true });
document.addEventListener("touchend", unlockPing, { passive: true });
function ping(kind = "pop") {
  // reaction spam should not become buzz spam
  if (kind === "pop" && Date.now() - lastPingAt < 1500) return;
  lastPingAt = Date.now();
  try { navigator.vibrate?.(kind === "fail" ? [80, 60, 80] : 60); } catch { /* ignore */ }
  try {
    const ctx = pingCtx();
    const notes = kind === "win" ? [523.25, 659.25, 783.99, 1046.5]
      : kind === "fail" ? [392, 311.13]
      : [880, 1174.66];
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      notes.forEach((freq, i) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        const start = ctx.currentTime + i * (kind === "win" ? 0.13 : 0.09);
        o.type = "sine"; o.frequency.value = freq;
        g.gain.setValueAtTime(0, start);
        g.gain.linearRampToValueAtTime(kind === "win" ? 0.09 : 0.07, start + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        o.connect(g); g.connect(ctx.destination);
        o.start(start); o.stop(start + 0.5);
      });
    };
    if (ctx.state === "running") play();
    else {
      // still locked (no tap yet): try, but never burst out late
      ctx.resume().then(play).catch(() => { /* ignore */ });
      setTimeout(() => { played = true; }, 400);
    }
  } catch { /* ignore */ }
}

/* hall of fame */
function receivedLog() { return safeList("stm-received"); }
function logReceived(entry) {
  const old = receivedLog().find((x) => x.id === entry.id);
  if (!entry.proof && old?.proof) entry = { ...entry, proof: old.proof };
  const list = receivedLog().filter((x) => x.id !== entry.id);
  list.unshift(entry);
  saveList("stm-received", list.slice(0, 50));
}
let hofTab = "trophies";
function initHof() {
  $("tabCreate").onclick = () => switchTab("create");
  $("tabTrack").onclick = () => switchTab("track");
  $("tabHof").onclick = () => switchTab("hof");
  $("viewTrackBtn").onclick = () => switchTab("track");
  $("trackCreateBtn").onclick = () => switchTab("create");
  $("trackLinkBtn").onclick = () => {
    const v = $("trackLinkInput").value.trim();
    const id = v.match(/[?&]m=([A-Za-z0-9]+)/)?.[1] || v;
    if (/^[A-Za-z0-9]{8,24}$/.test(id)) startTracking(id);
    else toast(t("linkFailed"));
  };
  document.querySelectorAll("#hofFilters button").forEach((b) => {
    b.onclick = () => {
      hofTab = b.dataset.hof;
      document.querySelectorAll("#hofFilters button").forEach((x) => x.classList.toggle("active", x === b));
      renderHof();
    };
  });
}
function switchTab(tab) {
  $("hof").hidden = tab !== "hof";
  $("trackView").hidden = tab !== "track";
  $("creator").hidden = tab !== "create";
  $("dailyBanner").hidden = tab !== "create";
  $("tabCreate").classList.toggle("active", tab === "create");
  $("tabTrack").classList.toggle("active", tab === "track");
  $("tabHof").classList.toggle("active", tab === "hof");
  if (tab === "hof") renderHof();
  if (tab === "track") {
    renderHistory();
    if (!currentLive) {
      try {
        const hist = JSON.parse(localStorage.getItem("stm-history") || "[]");
        if (hist[0]) startTracking(hist[0].id);
      } catch { /* ignore */ }
    }
  }
}
function renderHof() {
  const p = getProfile();
  const sent = safeList("stm-history");
  const received = receivedLog();
  const wins = received.filter((x) => x.status === "complete");
  const losses = received.filter((x) => x.status === "failed");
  const clampN = (v, lo, hi, d) => Math.min(hi, Math.max(lo, Math.round(Number(v) || d)));
  const xp = Math.max(0,
    wins.reduce((sum, x) => sum + clampN(x.difficulty, 1, 5, 2) * 10 + clampN(x.hearts, 1, 3, 2) * 5, 0)
    - losses.reduce((sum, x) => sum + clampN(x.difficulty, 1, 5, 2) * 5, 0));
  const level = Math.floor(xp / 100) + 1;
  let streak = 0;
  try { streak = Number(localStorage.getItem("stm-streak") || 0); } catch { /* ignore */ }
  $("hofName").textContent = p?.name || t("setName");
  $("hofAvatar").innerHTML = p?.photo?.startsWith("data:") ? `<img src="${esc(p.photo)}" alt="">` : esc(p?.avatar || "👤");
  $("hofStats").textContent = lang === "bn"
    ? `লেভেল ${bnDigits(level)} · ${bnDigits(xp)} XP · স্ট্রিক ${bnDigits(streak)} দিন · পাঠানো ${bnDigits(sent.length)} · পাওয়া ${bnDigits(received.length)} · ডান ${bnDigits(wins.length)} · ছেড়ে দিছে ${bnDigits(losses.length)}`
    : `Level ${level} · ${xp} XP · ${streak}-day streak · Sent ${sent.length} · Received ${received.length} · Done ${wins.length} · Gave up ${losses.length}`;
  $("levelFill").style.width = `${xp % 100}%`;
  $("levelText").textContent = t("levelNext", 100 - (xp % 100));
  const finished = received.filter((x) => ["complete", "failed"].includes(x.status));
  const rate = finished.length ? Math.round(wins.length / finished.length * 100) : 0;
  $("winFill").style.width = `${rate}%`;
  $("winText").textContent = t("winRate", rate, wins.length, losses.length);
  const dots = received.slice(0, 10);
  $("formDots").innerHTML = dots.map((x) =>
    `<span class="dot ${x.status === "complete" ? "win" : x.status === "failed" ? "lose" : ""}" title="${esc(x.title)}"></span>`).join("")
    + `<span class="dot"></span>`.repeat(Math.max(0, 10 - dots.length));
  const list = $("hofList");
  if (hofTab === "trophies") {
    const cards = received.filter((x) => ["complete", "failed"].includes(x.status));
    list.innerHTML = cards.length
      ? `<div class="trophy-grid">${cards.map((x) => x.status === "complete" ? `
        <div class="trophy">${x.proof && x.proof.startsWith("data:image") ? `<img src="${esc(x.proof)}" alt="${esc(t("proofLabel"))}">` : `<div style="font-size:44px">🏆</div>`}
        <strong>${esc(x.title)}</strong><br><span>${"♥".repeat(clampN(x.hearts, 1, 3, 2))}</span>
        <p class="stamp-mini">${t("stampDone")}</p><span>${esc(x.from || "")}</span></div>` : `
        <div class="trophy gave-up"><div style="font-size:44px">🏳️</div>
        <strong>${esc(x.title)}</strong><br><span>-${lang === "bn" ? bnDigits(clampN(x.difficulty, 1, 5, 2) * 5) : clampN(x.difficulty, 1, 5, 2) * 5} XP</span>
        <p class="stamp-mini failed">${t("gaveUpCard")}</p><span>${esc(x.from || "")}</span></div>`).join("")}</div>`
      : `<div class="hof-empty"><div style="font-size:52px">🏆</div><p>${t("hofEmpty")}</p><button class="primary" id="hofCreateBtn" type="button">${lang === "bn" ? "মিশন পাঠা 🎯" : "Send a mission 🎯"}</button></div>`;
    $("hofCreateBtn")?.addEventListener("click", () => switchTab("create"));
  } else if (hofTab === "sent") {
    list.innerHTML = sent.length
      ? sent.map((x) => `<button type="button" class="hof-item hof-btn" data-track="${esc(x.id)}"><strong>${esc(x.title)}</strong><span>→ ${esc(x.to)}</span></button>`).join("")
      : `<p class="hint">${t("hofEmpty")}</p>`;
    list.querySelectorAll("[data-track]").forEach((el) => {
      el.onclick = () => { switchTab("track"); startTracking(el.dataset.track); };
    });
  } else if (hofTab === "received") {
    list.innerHTML = received.length
      ? received.map((x) => `<div class="hof-item"><strong>${esc(x.title)}</strong><span>${esc(x.from)} · ${esc(statusText(x.status))}</span></div>`).join("")
      : `<p class="hint">${t("hofEmpty")}</p>`;
  } else {
    const badges = [
      ["🩸", "First Blood", "প্রথম জয়", wins.length >= 1],
      ["🍵", "Cha Runner", "চা রানার", wins.filter((x) => /cha|চা/i.test(x.title)).length >= 3],
      ["👑", "Unbeatable", "অপরাজেয়", wins.length >= 10],
      ["💀", "Daredevil", "সাহসী", wins.some((x) => x.difficulty >= 5)],
      ["📣", "Social", "সোশ্যাল", sent.length >= 5],
      ["🔥", "On Fire", "আগুন ফর্মে", streak >= 3],
      ["🏆", "Champion", "চ্যাম্পিয়ন", wins.length >= 25],
      ["⚔️", "Rival", "রাইভাল", received.length >= 5],
    ];
    list.innerHTML = `<div class="badge-grid">${badges.map(([icon, name, nameBn, got]) =>
      `<div class="badge ${got ? "" : "locked"}"><div class="b-icon">${icon}</div><strong>${lang === "bn" ? nameBn : name}</strong></div>`).join("")}</div>`;
  }
  // rival record
  const byPerson = {};
  for (const x of received) {
    byPerson[x.from] = byPerson[x.from] || { w: 0, l: 0 };
    if (x.status === "complete") byPerson[x.from].w++;
    else if (x.status === "failed") byPerson[x.from].l++;
  }
  const rivals = Object.entries(byPerson).filter(([, v]) => v.w + v.l >= 2);
  $("rivalBox").innerHTML = rivals.length
    ? rivals.map(([name, v]) => `<p class="participant">⚔️ ${esc(t("rival", name, v.w, v.l))}</p>`).join("")
    : "";
}

/* boot */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => { /* offline is a bonus */ });
}
const params = new URLSearchParams(location.search);
const mParam = params.get("m") || "";
const shortId = /^[A-Za-z0-9]{8,24}$/.test(mParam) ? mParam : null;
const incoming = shortId ? null : decodeMission(mParam);
const back = decodeMission(params.get("back"));
let savedLang = null;
try { savedLang = localStorage.getItem("mission-lang"); } catch { /* private mode */ }
const startLang = incoming?.lang || back?.lang || savedLang || (navigator.language?.startsWith("bn") ? "bn" : "en");
$("langEn").onclick = () => { setLang("en"); if (incoming) fillCard("recv", incoming); };
$("langBn").onclick = () => { setLang("bn"); if (incoming) fillCard("recv", incoming); };
// visited = unique devices that reached the site, homepage or mission link,
// counted once per device so refreshes don't inflate it
try {
  if (!localStorage.getItem("stm-site-visited")) {
    localStorage.setItem("stm-site-visited", "1");
    bumpCounter("opened");
  }
} catch { /* private mode: skip rather than count every reload */ }
subscribeCounters((c) => {
  $("statsBar").style.display = ""; // troy wants the visited count visible
  lastCounters = c;
  renderCounters(c);
});
setLang(startLang, false);
initProfile();
initHof();
if (shortId || params.get("live")) {
  const liveId = shortId || params.get("live");
  const loadMission = async (attempt = 0) => {
    $("linkBox").hidden = false;
    $("creator").hidden = true;
    $("mainTabs").hidden = true;
    $("linkMsg").textContent = t("linkLoading");
    $("linkRetry").hidden = true;
    const record = await getLive(liveId).catch(() => null);
    if (record?.mission) {
      $("linkBox").hidden = true;
      if (record.mission.lang) setLang(record.mission.lang, false);
      initReceiver(cleanMission(record.mission), liveId, record);
    } else if (attempt < 2) {
      setTimeout(() => loadMission(attempt + 1), 1200);
    } else {
      $("linkMsg").textContent = t("linkFailed");
      $("linkRetry").hidden = false;
    }
  };
  $("linkRetry").onclick = () => loadMission();
  loadMission();
} else if (incoming) {
  initReceiver(incoming, null);
} else {
  initCreator();
  if (back) {
    writeForm({ ...back, title: t("revenge"), details: "", reward: "" });
    toast(t("yourTurn", back));
  }
}

// help modal: steps match the side you are on
$("helpBtn")?.addEventListener("click", () => {
  const recv = !$("receiver").hidden;
  const icons = recv ? ["👀", "✅", "📸", "🏆"] : ["🎯", "🔗", "📸", "✅"];
  document.querySelectorAll(".help-steps li").forEach((li, i) => {
    li.querySelector("span").textContent = icons[i];
    li.querySelector("p").textContent = t((recv ? "recvHelp" : "helpStep") + (i + 1));
  });
  document.querySelector(".help-card .hint").textContent = t(recv ? "recvHelpNote" : "helpNote");
  $("helpModal").hidden = false;
});
$("helpClose")?.addEventListener("click", () => { $("helpModal").hidden = true; });
$("profileModal")?.addEventListener("click", (e) => { if (e.target === $("profileModal")) $("profileModal").hidden = true; });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  $("helpModal").hidden = true;
  $("profileModal").hidden = true;
});
$("helpModal")?.addEventListener("click", (e) => { if (e.target === $("helpModal")) $("helpModal").hidden = true; });

// receiver done close -> homepage
$("recvClose")?.addEventListener("click", () => { location.href = location.pathname; });
$("recvHomeBtn")?.addEventListener("click", () => { location.href = location.pathname; });
if ($("recvHomeBtn")) $("recvHomeBtn").textContent = t("homeBtn");


// clear x inside text fields
for (const id of ["titleInput", "detailsInput", "placeInput", "rewardInput", "punishInput"]) {
  const input = $(id);
  if (!input) continue;
  const wrap = document.createElement("span");
  wrap.className = "clear-wrap";
  input.parentNode.insertBefore(wrap, input);
  wrap.appendChild(input);
  const x = document.createElement("button");
  x.type = "button"; x.className = "clear-x"; x.textContent = "✕"; x.hidden = !input.value;
  x.setAttribute("aria-label", t("clearLabel"));
  x.onclick = () => { input.value = ""; x.hidden = true; refresh(); input.focus(); };
  wrap.appendChild(x);
  input.addEventListener("input", () => { x.hidden = !input.value; });
  input.addEventListener("focus", () => { x.hidden = !input.value; });
}
