// mission data helpers, no dom here so tests can use them

export const CATEGORIES = {
  friend: { label: "Friend", labelBn: "বন্ধু", icon: "◆" },
  partner: { label: "Partner", labelBn: "পার্টনার", icon: "♥" },
  family: { label: "Family", labelBn: "পরিবার", icon: "⌂" },
  team: { label: "Team", labelBn: "দল", icon: "▲" },
};

export const PRESETS = [
  { title: "Operation Cha Run", details: "Bring hot cha and singara. No excuses, traffic is not a boss fight.", place: "Nearest cha stall", reward: "50 hearts + full respect", difficulty: 2, category: "friend", minutes: 60, titleBn: "অপারেশন চা রান", detailsBn: "গরম চা আর সিঙ্গারা নিয়ে আয়। অজুহাত চলবে না, জ্যাম কোনো বস ফাইট না।", placeBn: "কাছের চায়ের দোকান", rewardBn: "৫০ হার্ট + ফুল রেসপেক্ট" },
  { title: "Apologize Properly", details: "Say sorry like you mean it. Eye contact. No laughing. Bonus if you bring snacks.", place: "Face to face", reward: "Forgiveness unlocked", difficulty: 4, category: "partner", minutes: 180, titleBn: "ঠিকমতো সরি বল", detailsBn: "মন থেকে সরি বল। চোখে চোখ রাখ, হাসবি না। নাস্তা আনলে বোনাস।", placeBn: "সামনাসামনি", rewardBn: "মাফ পেয়ে যাবি" },
  { title: "Survive The Bazar", details: "Buy everything on the list, bargain at least once, return with change and your dignity.", place: "Local bazar", reward: "Family hero title", difficulty: 3, category: "family", minutes: 120, titleBn: "বাজারে টিকে থাক", detailsBn: "লিস্টের সব কিনবি, একবার হলেও দরদাম করবি, খুচরা টাকা আর ইজ্জত নিয়ে ফিরবি।", placeBn: "এলাকার বাজার", rewardBn: "বাসার হিরো" },
  { title: "No Phone For 1 Hour", details: "Phone face down. Talk like it's 2005. First one to check loses.", place: "Anywhere together", reward: "100 respect points", difficulty: 5, category: "partner", minutes: 60, titleBn: "১ ঘণ্টা ফোন ছাড়া", detailsBn: "ফোন উল্টে রাখ। ২০০৫ সালের মতো আড্ডা দে। আগে চেক করলেই হার।", placeBn: "একসাথে যেখানে খুশি", rewardBn: "১০০ রেসপেক্ট" },
  { title: "Finish The Assignment", details: "No 'starting tomorrow'. Screenshot the finished work as proof.", place: "Your desk", reward: "Treat from me", difficulty: 3, category: "team", minutes: 240, titleBn: "অ্যাসাইনমেন্ট শেষ কর", detailsBn: "'কাল থেকে শুরু' চলবে না। শেষ করে স্ক্রিনশট পাঠা।", placeBn: "তোর ডেস্ক", rewardBn: "আমার ট্রিট" },
  { title: "Morning Walk Mission", details: "Wake up, walk 20 minutes, send a sunrise photo as proof.", place: "Outside, yes really", reward: "Breakfast on me", difficulty: 2, category: "friend", minutes: 720, titleBn: "সকালে হাঁটতে যা", detailsBn: "উঠে ২০ মিনিট হাঁট, সূর্য ওঠার ছবি পাঠা।", placeBn: "বাইরে, সত্যি সত্যি", rewardBn: "নাস্তা আমার" },
  { title: "Eye Trend Test", details: "Film the 3-look eye trend: help me, they're cute, they're annoying. Eyes only, no talking.", place: "Front camera", reward: "Trendsetter badge", difficulty: 3, category: "partner", minutes: 30, titleBn: "আই ট্রেন্ড টেস্ট", detailsBn: "৩টা চাহনির ভিডিও বানা: বাঁচাও, ও কিউট, ও বিরক্তিকর। শুধু চোখ, কথা না।", placeBn: "ফ্রন্ট ক্যামেরা", rewardBn: "ট্রেন্ডসেটার ব্যাজ" },
  { title: "If You Laugh, You Lose", details: "Keep a straight face for 60 seconds while I try everything to break you.", place: "Face to face", reward: "Stone Face title", difficulty: 3, category: "friend", minutes: 15, titleBn: "হাসলেই হার", detailsBn: "৬০ সেকেন্ড গম্ভীর থাক, আমি হাসানোর সব চেষ্টা করবো।", placeBn: "সামনাসামনি", rewardBn: "পাথর-মুখ টাইটেল" },
  { title: "Blindfold Task", details: "Blindfold on. Make a sandwich / pour a drink following only my voice instructions.", place: "Kitchen", reward: "Trust level +100", difficulty: 4, category: "partner", minutes: 30, titleBn: "চোখ বেঁধে কাজ", detailsBn: "চোখ বেঁধে আমার কথা শুনে স্যান্ডউইচ বানা / ড্রিংক ঢাল।", placeBn: "রান্নাঘর", rewardBn: "ট্রাস্ট +১০০" },
  { title: "Plank-Off", details: "Both plank at the same time. First to drop does a dare chosen by the winner.", place: "Living room floor", reward: "Winner picks dinner", difficulty: 4, category: "friend", minutes: 15, titleBn: "প্ল্যাংক যুদ্ধ", detailsBn: "দুজনে একসাথে প্ল্যাংক। আগে পড়লেই জয়ীর পছন্দের ডেয়ার।", placeBn: "মেঝেতে", rewardBn: "জিতলে ডিনার তোর পছন্দে" },
  { title: "Grocery Race", details: "Split the list in half, race the bazar. Loser cooks dinner.", place: "Bazar / supershop", reward: "Dinner cooked for you", difficulty: 3, category: "family", minutes: 60, titleBn: "বাজার রেস", detailsBn: "লিস্ট ভাগ করে রেস দে। হারলে ডিনার রাঁধবি।", placeBn: "বাজার / সুপারশপ", rewardBn: "ডিনার রেঁধে দেবো" },
  { title: "54321 Challenge", details: "5 compliments, 4 things you love, 3 plans together, 2 minutes eye contact, 1 hug.", place: "Somewhere quiet", reward: "Heart explosion", difficulty: 2, category: "partner", minutes: 30, titleBn: "৫৪৩২১ চ্যালেঞ্জ", detailsBn: "৫টা প্রশংসা, ৪টা ভালো লাগা, ৩টা প্ল্যান, ২ মিনিট চোখে চোখ, ১টা হাগ।", placeBn: "নিরিবিলি জায়গা", rewardBn: "হার্ট ব্লাস্ট" },
  { title: "Impression Round", details: "Do my impression for 30 seconds — walk, laugh, phone voice. I rate it.", place: "Anywhere", reward: "Comedy crown", difficulty: 2, category: "friend", minutes: 15, titleBn: "আমার নকল কর", detailsBn: "৩০ সেকেন্ড আমার মতো হাঁট, হাস, কথা বল। আমি নাম্বার দেবো।", placeBn: "যেখানে খুশি", rewardBn: "কমেডি কিং/কুইন" },
  { title: "Oldest Selfie Drop", details: "Post the oldest selfie on your phone to your story. No deleting for 1 hour.", place: "Your story", reward: "Bravery badge", difficulty: 4, category: "friend", minutes: 60, titleBn: "পুরনো সেলফি ছাড়", detailsBn: "ফোনের সবচেয়ে পুরনো সেলফি স্টোরিতে দে। ১ ঘণ্টা ডিলিট না।", placeBn: "তোর স্টোরি", rewardBn: "সাহসের ব্যাজ" },
  { title: "Sing The Chorus", details: "Sing the chorus of your favourite song, full concert energy, no music.", place: "Anywhere brave", reward: "Stage star title", difficulty: 3, category: "friend", minutes: 15, titleBn: "কোরাসটা গা", detailsBn: "প্রিয় গানের কোরাস, ফুল এনার্জি, মিউজিক ছাড়া।", placeBn: "যেখানে সাহস হয়", rewardBn: "স্টেজ স্টার" },
  { title: "Profile Pic Takeover", details: "I pick your profile picture for the next 24 hours. No negotiation.", place: "Your profile", reward: "Chaos points x2", difficulty: 5, category: "friend", minutes: 1440, titleBn: "প্রোফাইল পিক দখল", detailsBn: "২৪ ঘণ্টা তোর প্রোফাইল পিক আমি বাছবো। কথা শেষ।", placeBn: "তোর প্রোফাইল", rewardBn: "ডাবল ক্যাওস পয়েন্ট" },
  { title: "Cook For The Family", details: "Cook one full dish for everyone. Photo proof before serving.", place: "Home kitchen", reward: "Family chef title", difficulty: 3, category: "family", minutes: 180, titleBn: "বাসার জন্য রাঁধ", detailsBn: "সবার জন্য একটা পদ রাঁধ। খাওয়ানোর আগে ছবি পাঠা।", placeBn: "বাসার রান্নাঘর", rewardBn: "বাসার শেফ" },
  { title: "Ship It Today", details: "Finish the one task you've been avoiding. Send proof before the timer ends.", place: "Your workspace", reward: "Team MVP badge", difficulty: 4, category: "team", minutes: 240, titleBn: "আজই শেষ কর", detailsBn: "যে কাজটা ফেলে রাখছিস, আজই শেষ কর। প্রমাণ পাঠা।", placeBn: "তোর ডেস্ক", rewardBn: "টিমের সেরা" },
  { title: "Group Chat Spam Dare", details: "Write 'I am married' 20 times in the friend group chat. Screenshot proof, no deleting.", place: "Friend group chat", reward: "Dare done badge", difficulty: 4, category: "friend", minutes: 15, titleBn: "গ্রুপ চ্যাটে স্প্যাম ডেয়ার", detailsBn: "বন্ধুদের গ্রুপ চ্যাটে 'আমি বিবাহিত' ২০ বার লিখ। স্ক্রিনশট প্রুফ, ডিলিট করবি না।", placeBn: "বন্ধুদের গ্রুপ চ্যাট", rewardBn: "ডেয়ার ডান ব্যাজ" },
  { title: "Tag List Risk", details: "Open your tag list, message the 2nd person one honest compliment. Screenshot the reply.", place: "Messenger", reward: "Brave heart title", difficulty: 4, category: "friend", minutes: 30, titleBn: "ট্যাগ লিস্ট রিস্ক", detailsBn: "ট্যাগ লিস্টে ২ নম্বরে যে আছে, তারে একটা সত্যি প্রশংসা পাঠা। রিপ্লাইয়ের স্ক্রিনশট দে।", placeBn: "মেসেঞ্জার", rewardBn: "সাহসী হার্ট" },
  { title: "Rickshaw Bhara Boss", details: "Negotiate a rickshaw ride at least 20 taka below the first price. Photo at the destination.", place: "Your elaka", reward: "Bargain king/queen", difficulty: 3, category: "friend", minutes: 60, titleBn: "রিকশা ভাড়ার বস", detailsBn: "প্রথম দামের চেয়ে অন্তত ২০ টাকা কমে রিকশা ঠিক কর। পৌঁছে ছবি পাঠা।", placeBn: "তোর এলাকা", rewardBn: "দরদাম কিং/কুইন" },
  { title: "Fuchka Speed Round", details: "Finish one plate of fuchka, extra jhal, no water until the last one. Photo of the empty plate.", place: "Fuchka stall", reward: "Jhal survivor", difficulty: 3, category: "friend", minutes: 30, titleBn: "ফুচকা স্পিড রাউন্ড", detailsBn: "এক প্লেট ফুচকা শেষ কর, এক্সট্রা ঝাল, শেষটার আগে পানি না। খালি প্লেটের ছবি দে।", placeBn: "ফুচকার দোকান", rewardBn: "ঝাল সারভাইভার" },
  { title: "Mess Bazar Hisab", details: "Do today's mess bazar and send the full hisab: every item, every taka. No rounding.", place: "Mess / hostel", reward: "Manager of the month", difficulty: 3, category: "team", minutes: 120, titleBn: "মেসের বাজার হিসাব", detailsBn: "আজকের মেস বাজার করে পুরা হিসাব পাঠা: প্রতিটা জিনিস, প্রতিটা টাকা। এক টাকাও বাদ দেওয়া যাবে না।", placeBn: "মেস / হোস্টেল", rewardBn: "মাসের সেরা ম্যানেজার" },
  { title: "Load Shedding Survival", details: "Next load shedding: no phone torch, no data. Sit with family and talk till power returns.", place: "Home", reward: "Old school respect", difficulty: 5, category: "family", minutes: 180, titleBn: "লোডশেডিং সারভাইভাল", detailsBn: "পরের লোডশেডিংয়ে ফোনের টর্চ না, ডাটা না। কারেন্ট আসা পর্যন্ত বাসার সবার সাথে আড্ডা দে।", placeBn: "বাসা", rewardBn: "ওল্ড স্কুল রেসপেক্ট" },
  { title: "Call Ammu First", details: "Call your mother before she calls you. Ask if she ate. Screenshot the call log.", place: "Phone call", reward: "Best child award", difficulty: 2, category: "family", minutes: 60, titleBn: "আম্মুরে আগে কল দে", detailsBn: "আম্মু কল দেওয়ার আগেই তুই কল দে। খাইছে কিনা জিজ্ঞেস কর। কল লগের স্ক্রিনশট দে।", placeBn: "ফোন কল", rewardBn: "সেরা সন্তান অ্যাওয়ার্ড" },
  { title: "Cha Bill On You", details: "Take the whole adda to cha and pay everyone's bill. Photo of the empty cups.", place: "Cha stall", reward: "Adda legend", difficulty: 2, category: "friend", minutes: 120, titleBn: "চায়ের বিল তোর", detailsBn: "পুরা আড্ডারে চা খাওয়া, সবার বিল তুই দে। খালি কাপগুলার ছবি পাঠা।", placeBn: "চায়ের দোকান", rewardBn: "আড্ডার লিজেন্ড" },

  { title: "Bus Seat Hero", details: "Give your bus seat to an elder and stand the whole ride. Selfie from standing proof.", place: "Bus", reward: "Real hero badge", difficulty: 3, category: "friend", minutes: 60, titleBn: "বাসের সিট হিরো", detailsBn: "বাসে বয়স্ক কাউরে সিট ছেড়ে দে, পুরা রাস্তা দাঁড়িয়ে যা। দাঁড়িয়ে সেলফি প্রুফ।", placeBn: "বাস", rewardBn: "আসল হিরো ব্যাজ" },
  { title: "Exam Night Plan", details: "Write tomorrow's full study plan on paper, photo proof. Then actually start page one.", place: "Your desk", reward: "Topper energy", difficulty: 3, category: "team", minutes: 30, titleBn: "পরীক্ষার আগের রাতের প্ল্যান", detailsBn: "কালকের পুরা পড়ার প্ল্যান কাগজে লিখ, ছবি পাঠা। তারপর সত্যি প্রথম পেজ শুরু কর।", placeBn: "তোর ডেস্ক", rewardBn: "টপার এনার্জি" },
  { title: "bKash Treat", details: "Send a 50 taka bKash treat to a friend who is down. Screenshot, hide the number.", place: "bKash app", reward: "Kindness points", difficulty: 2, category: "friend", minutes: 15, titleBn: "বিকাশ ট্রিট", detailsBn: "মন খারাপ থাকা এক বন্ধুরে ৫০ টাকা বিকাশ ট্রিট পাঠা। স্ক্রিনশট দে, নাম্বার ঢেকে।", placeBn: "বিকাশ অ্যাপ", rewardBn: "ভালোবাসা পয়েন্ট" },
  { title: "Rickshaw Race Walk", details: "Walk the route you always take rickshaw for. Photo at both ends.", place: "Your elaka", reward: "Fitness + savings", difficulty: 4, category: "friend", minutes: 60, titleBn: "রিকশার রাস্তা হেঁটে যা", detailsBn: "যে রাস্তায় সবসময় রিকশা নিস, আজ হেঁটে যা। দুই মাথার ছবি পাঠা।", placeBn: "তোর এলাকা", rewardBn: "ফিটনেস + সাশ্রয়" },
  { title: "Ammu's Recipe", details: "Cook one dish exactly like your mother makes it. She rates it out of 10.", place: "Home kitchen", reward: "Family chef title", difficulty: 4, category: "family", minutes: 180, titleBn: "আম্মুর রেসিপি", detailsBn: "আম্মুর মতো করে একটা পদ রাঁধ। আম্মু ১০-এ নাম্বার দিবে।", placeBn: "বাসার রান্নাঘর", rewardBn: "বাসার শেফ" },
  { title: "Old Photo Recreation", details: "Recreate a childhood photo in the same pose and place. Side by side proof.", place: "Same spot", reward: "Nostalgia king/queen", difficulty: 3, category: "family", minutes: 240, titleBn: "ছোটবেলার ছবি আবার", detailsBn: "ছোটবেলার একটা ছবি একই পোজে একই জায়গায় আবার তোল। পাশাপাশি প্রুফ দে।", placeBn: "একই জায়গা", rewardBn: "নস্টালজিয়া কিং/কুইন" },
  { title: "No Scroll Morning", details: "No Facebook or TikTok till noon. Screenshot screen time as proof.", place: "Your phone", reward: "Focus badge", difficulty: 5, category: "friend", minutes: 720, titleBn: "সকালে স্ক্রল না", detailsBn: "দুপুর পর্যন্ত ফেসবুক/টিকটক না। স্ক্রিন টাইমের স্ক্রিনশট প্রুফ।", placeBn: "তোর ফোন", rewardBn: "ফোকাস ব্যাজ" },
  { title: "Compliment A Stranger", details: "Give one genuine compliment to a cha stall mama or rickshaw puller. Tell me what you said.", place: "Outside", reward: "Good heart title", difficulty: 3, category: "friend", minutes: 60, titleBn: "অচেনা কাউরে প্রশংসা", detailsBn: "চা দোকানের মামা বা রিকশাওয়ালারে একটা সত্যি প্রশংসা কর। কী বললি আমারে জানা।", placeBn: "বাইরে", rewardBn: "ভালো মন টাইটেল" },
  { title: "Cricket Commentary", details: "Do live commentary of anything for 60 seconds like a BPL final. Voice proof.", place: "Anywhere", reward: "Commentary crown", difficulty: 2, category: "friend", minutes: 15, titleBn: "ক্রিকেট কমেন্ট্রি", detailsBn: "যেকোনো কিছু নিয়ে ৬০ সেকেন্ড বিপিএল ফাইনালের মতো কমেন্ট্রি দে। ভয়েস প্রুফ।", placeBn: "যেখানে খুশি", rewardBn: "কমেন্ট্রি ক্রাউন" },
  { title: "Sing In The Staircase", details: "Sing one full song in the building staircase. Echo is your concert hall.", place: "Staircase", reward: "Staircase star", difficulty: 4, category: "friend", minutes: 30, titleBn: "সিঁড়িতে গান", detailsBn: "বিল্ডিংয়ের সিঁড়িতে একটা পুরা গান গা। ইকোই তোর কনসার্ট হল।", placeBn: "সিঁড়ি", rewardBn: "সিঁড়ির স্টার" },
  { title: "Study With Timer", details: "25 minutes phone-free study, timer screenshot at start and end.", place: "Your desk", reward: "Deep focus badge", difficulty: 3, category: "team", minutes: 30, titleBn: "টাইমার দিয়ে পড়া", detailsBn: "২৫ মিনিট ফোন ছাড়া পড়, শুরু আর শেষে টাইমারের স্ক্রিনশট।", placeBn: "তোর ডেস্ক", rewardBn: "ডিপ ফোকাস ব্যাজ" },
  { title: "Clean Your Gallery", details: "Delete 100 useless screenshots. Before/after count proof.", place: "Your phone", reward: "Clean phone badge", difficulty: 2, category: "friend", minutes: 30, titleBn: "গ্যালারি পরিষ্কার", detailsBn: "১০০টা অকাজের স্ক্রিনশট ডিলিট কর। আগে কয়টা ছিল, পরে কয়টা — প্রুফ দে।", placeBn: "তোর ফোন", rewardBn: "ক্লিন ফোন ব্যাজ" },
  { title: "Eid Salami Reverse", details: "Give salami to someone younger instead of taking. Photo proof, amount your choice.", place: "Home", reward: "Big heart title", difficulty: 3, category: "family", minutes: 120, titleBn: "উল্টা ঈদ সালামি", detailsBn: "সালামি নেওয়ার বদলে ছোট কাউরে সালামি দে। ছবি প্রুফ, টাকা তোর ইচ্ছা।", placeBn: "বাসা", rewardBn: "বড় মন টাইটেল" },
  { title: "Rain Walk", details: "Next rain: walk 10 minutes without umbrella. Wet selfie proof.", place: "Outside", reward: "Monsoon hero", difficulty: 4, category: "friend", minutes: 180, titleBn: "বৃষ্টিতে হাঁটা", detailsBn: "পরের বৃষ্টিতে ছাতা ছাড়া ১০ মিনিট হাঁট। ভেজা সেলফি প্রুফ।", placeBn: "বাইরে", rewardBn: "বর্ষার হিরো" },
  { title: "Teach Someone", details: "Teach a younger sibling or cousin one thing properly. Their photo with the result.", place: "Home", reward: "Best teacher badge", difficulty: 3, category: "family", minutes: 60, titleBn: "কাউরে শেখা", detailsBn: "ছোট ভাইবোন বা কাজিনরে একটা জিনিস ঠিকমতো শেখা। রেজাল্টসহ ওর ছবি দে।", placeBn: "বাসা", rewardBn: "সেরা শিক্ষক ব্যাজ" },
  { title: "Zero Taka Day", details: "Spend zero taka for one full day. Screenshot your wallet/bKash balance at night.", place: "Everywhere", reward: "Savings boss", difficulty: 5, category: "friend", minutes: 1440, titleBn: "শূন্য টাকার দিন", detailsBn: "পুরা একদিন এক টাকাও খরচ করবি না। রাতে ওয়ালেট/বিকাশ ব্যালান্সের স্ক্রিনশট দে।", placeBn: "সব জায়গায়", rewardBn: "সাশ্রয়ের বস" },
  { title: "Wake Up Before Fajr Alarm", details: "Wake up at 5am, photo of the sky. No going back to sleep for 1 hour.", place: "Your window", reward: "Early bird badge", difficulty: 5, category: "friend", minutes: 720, titleBn: "ভোর ৫টায় ওঠা", detailsBn: "ভোর ৫টায় উঠে আকাশের ছবি পাঠা। ১ ঘণ্টা আবার ঘুম না।", placeBn: "তোর জানালা", rewardBn: "ভোরের পাখি ব্যাজ" },
  { title: "Draw Me In 2 Minutes", details: "Draw my portrait in 2 minutes, no eraser. Photo proof, I rate it.", place: "Paper", reward: "Artist badge", difficulty: 2, category: "partner", minutes: 15, titleBn: "২ মিনিটে আমার ছবি আঁক", detailsBn: "২ মিনিটে আমার পোর্ট্রেট আঁক, ইরেজার ছাড়া। ছবি পাঠা, আমি নাম্বার দেবো।", placeBn: "কাগজ", rewardBn: "আর্টিস্ট ব্যাজ" },
  { title: "Voice Note Song", details: "Send a 30 second voice note singing our song. No re-takes.", place: "Messenger", reward: "Singer title", difficulty: 3, category: "partner", minutes: 15, titleBn: "ভয়েস নোটে গান", detailsBn: "আমাদের গানটা ৩০ সেকেন্ড গেয়ে ভয়েস নোট পাঠা। রি-টেক নাই।", placeBn: "মেসেঞ্জার", rewardBn: "গায়ক টাইটেল" },
  { title: "Fix One Thing At Home", details: "Fix one broken thing at home today: bulb, tap, anything. Before/after photo.", place: "Home", reward: "Home hero", difficulty: 3, category: "family", minutes: 120, titleBn: "বাসার একটা জিনিস ঠিক কর", detailsBn: "আজ বাসার একটা নষ্ট জিনিস ঠিক কর: বাল্ব, কল, যেকোনো। আগে/পরে ছবি দে।", placeBn: "বাসা", rewardBn: "বাসার হিরো" },
  { title: "Group Photo Mission", details: "Get the whole group in one photo today, everyone must smile. Post it in the group.", place: "Adda spot", reward: "Group legend", difficulty: 3, category: "team", minutes: 240, titleBn: "গ্রুপ ফটো মিশন", detailsBn: "আজ পুরা গ্রুপ এক ছবিতে, সবাই হাসবে। গ্রুপে পোস্ট কর।", placeBn: "আড্ডার জায়গা", rewardBn: "গ্রুপ লিজেন্ড" },
  { title: "100 Pushup Day", details: "100 pushups before midnight, any sets. Final set video or photo proof.", place: "Home", reward: "Beast badge", difficulty: 5, category: "friend", minutes: 720, titleBn: "১০০ পুশআপের দিন", detailsBn: "রাত ১২টার আগে ১০০ পুশআপ, যত সেটেই হোক। শেষ সেটের প্রুফ দে।", placeBn: "বাসা", rewardBn: "বিস্ট ব্যাজ" },
  { title: "No Complaining Day", details: "Zero complaints for 6 hours. Every complaint adds 10 pushups, I count.", place: "Everywhere", reward: "Positive badge", difficulty: 4, category: "partner", minutes: 240, titleBn: "ঘ্যানঘ্যান ছাড়া ৬ ঘণ্টা", detailsBn: "৬ ঘণ্টা একটাও ঘ্যানঘ্যান না। প্রতিবার ঘ্যানঘ্যানে ১০ পুশআপ, আমি গুনবো।", placeBn: "সব জায়গায়", rewardBn: "পজিটিভ ব্যাজ" },
  { title: "Surprise Note", details: "Hide a handwritten note where I will find it today. Photo of the hiding spot after I find it.", place: "Secret spot", reward: "Romance points", difficulty: 2, category: "partner", minutes: 240, titleBn: "সারপ্রাইজ চিরকুট", detailsBn: "এমন জায়গায় চিরকুট লুকা যেখানে আজই আমার চোখে পড়বে। পাওয়ার পর জায়গাটার ছবি দে।", placeBn: "গোপন জায়গা", rewardBn: "রোমান্স পয়েন্ট" },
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
    hearts: Math.min(3, Math.max(1, Math.round(Number(raw.hearts) || 2))),
    group: Boolean(raw.group),
    lat: Number.isFinite(Number(raw.lat)) && raw.lat !== null && raw.lat !== ""
      && Math.abs(Number(raw.lat)) <= 90 ? Number(raw.lat) : null,
    lng: Number.isFinite(Number(raw.lng)) && raw.lng !== null && raw.lng !== ""
      && Math.abs(Number(raw.lng)) <= 180 ? Number(raw.lng) : null,
    daily: /^\d{4}-\d{2}-\d{2}$/.test(String(raw.daily ?? "")) ? String(raw.daily) : "",
    level: Math.min(9, Math.max(1, Math.round(Number(raw.level) || 1))),
    proofType: ["none", "photo", "text", "either"].includes(raw.proofType) ? raw.proofType : "either",
    punish: text(raw.punish, 80),
    avatar: [...String(raw.avatar ?? "")].slice(0, 4).join(""),
    avatarColor: /^#[0-9a-f]{6}$/i.test(raw.avatarColor || "") ? raw.avatarColor : "#3dff88",
  };
}

// firestore rules cap list sizes but cannot type-check elements, and
// anyone with a link can write junk types through the api, so cloud
// lists are never trusted as-is
export const strList = (v) =>
  Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
export const partList = (v) =>
  Array.isArray(v) ? v.filter((p) => p && typeof p === "object") : [];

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
  const pad = (n) => String(n).padStart(2, "0");
  const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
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
