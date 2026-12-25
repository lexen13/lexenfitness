// ═══════════════════════════════════════════
//  LEXENFITNESS — DATA v4 (Solo Leveling)
// ═══════════════════════════════════════════
const APP_VERSION='1.33.1';
const WELCOME_MESSAGE=`Welcome to Lexen Fitness! A Solo-Leveling inspired, gamified Fitness App to help friends and family stay motivated by giving fitness a game-like experience.\n\nThis app is developed by one person, and is very much still in the testing phase. Not everything will be perfect, but please bear with me. If you have any suggestions, feel free to pass them along as I continue to make this the best app that I can, before I actually have to start buying dev rights with Apple and Google.\n\nFeel free to share this with your own family and friends as we build a community that becomes healthier together!\n\n— Gavin (founder)`;
const CHANGELOG=[
  {version:'1.33.1',date:'Dec 2026',title:'The vow countdown',blurb:'2027 is almost here. If you haven\'t made your vows, the System will make sure you know.',items:[
    'A countdown to 2027 sits on top of Home until your vows are sealed, then counts down to Jan 7 when they lock',
    'A once-a-day System notice and a gold dot on Profile while your vows are unfinished',
    'Train: tap any exercise to jump straight to its sets and log it, no timer needed']},
  {version:'1.33.0',date:'Dec 2026',title:'Reawakening: make your 2027 vows',blurb:'Vows are open now. Pick up to three goals for 2027 before the year turns. Your 2026 record arrives Dec 26.',items:[
    'Vows: pick up to three goals for 2027 from Profile or the card on Home. Lift targets, bodyweight, sessions, steps or distance, week streaks, on-target calorie days, or your own',
    'Progress starts counting on Jan 1, so set them now and think them over',
    'Most vows track themselves from what you log, with a pace line so you know if you are ahead or behind. Shards at 25, 50, 75 and 100%',
    'Vows are private unless you turn on sharing. You can change them until Jan 7, then they lock for the year',
    'From Dec 26: Your 2026 record plays the first time you open the app. Sessions, pounds moved, steps, your heaviest lifts and longest streak, with a card you can share',
    'Two new event badges: Class of 2026 and First Vow']},
  {version:'1.32.4',date:'Nov 2026',title:'Unlock card fix',blurb:'The unlock card always goes away now, and See all shows everything you earned.',items:['Tap anywhere else, tap the ✕ or swipe up to clear an unlock card. It also leaves on its own after a few seconds','See all lists every badge and title from that card']},
  {version:'1.32.3',date:'Nov 2026',title:'Eight new Red Gates',blurb:'Red Gates now rotate through 15 challenges instead of 7, and your friends list shows when everyone last trained.',items:[
    'New Red Gates: Trinity, Step Storm, Quest Hunter, Centurion, Dawn Raid, Long March, Six-Day Siege and Macro Master. The order shuffles each cycle',
    'Friends list and Needs a push now show when each friend last trained, and update as soon as they log',
    'Train shows the right Last done date after logging an earlier day'
  ]},
  {version:'1.32.2',date:'Oct 2026',title:'Pick any day',blurb:'Logging steps for an earlier day now opens a calendar right in the sheet. Days you\'ve already logged have a dot.',items:['The Earlier button in Log steps opens a calendar that stays put until you pick a day']},
  {version:'1.32.1',date:'Oct 2026',title:'Your colors are back',blurb:'Profile frames and name colors show again everywhere: the Shop, Wardrobe, your profile, the leaderboard and the Hall of Fame.',items:['Frames glow and name colors show again. Nothing you bought or equipped was lost']},
  {version:'1.32.0',date:'Oct 2026',title:'Go the distance',blurb:'Distance joins steps: log it in the same sheet, earn distance badges and a new title, and see who\'s covered the most ground in the Hall of Fame. Unlock notifications are also quicker and easier to clear.',items:[
    'Log steps now takes distance too. Copy "Walking + Running Distance" from your Health app, or leave it blank and it\'s worked out from your steps and height',
    'Pick miles or kilometers in the Log steps sheet or in Settings',
    '9 distance badges and a new title, The Pathfinder, for 1,000 miles',
    'Hall of Fame: farthest this week and lifetime distance',
    'Lots of unlocks at once now show as one card. Tap the ✕ or swipe it up to clear it, and See all keeps the full list'
  ]},
  {version:'1.31.0',date:'Oct 2026',title:'Every step counts',blurb:'Log your daily steps and they count toward badges, titles, Blue Gates and the Hall of Fame. You\'ll also stay signed in properly now, and every unlock tells you exactly what you earned.',items:[
    'Steps: tap the steps tile on Home and type today\'s total from Apple Health, Samsung Health or your watch app. Saving again replaces the number, so update it as often as you like',
    'Hit your daily step goal for +10 XP. Your week, streaks and best day are one tap away',
    '22 new step badges, plus two new titles: The Wanderer and The Strider',
    'Long Walk joins the Blue Gate rotation, and the Hall of Fame tracks most steps this week and lifetime steps',
    'Nutrition suggests a better step range once your logged steps show you walk more, or less, than it assumes. Nothing changes unless you tap it',
    'Keep me signed in on the sign-in screen. A slow connection no longer sends you back to sign in',
    'Unlock notifications now say what you earned and why. Several at once show by name, with See all',
    'Tap outside any menu to close it. If you typed something, it asks first'
  ]},
  {version:'1.30.0',date:'Oct 2026',title:'NEW ERA BEGINS',blurb:'A new mark for the System, and three new things to chase. Every hunter below S-Rank now gets a weekly Blue Gate, you can earn titles to wear under your name, and the Hall of Fame shows the heaviest lifts anyone in LexenFitness has logged.',items:[
    'New app icon and loading screen. Re-add LexenFitness to your home screen if the old icon sticks around',
    'Blue Gates: a new weekly challenge for E through A-Rank, scaled to your own training. Clear it for shards and XP. You\'ll find it on Home',
    'Titles: earn them from trials, gates, streaks and big milestones, then equip one in Profile, Wardrobe. It shows under your name for everyone',
    'Hall of Fame: Guild, Ranks, Hall of Fame. Heaviest bench, squat, deadlift, overhead press and big three total, plus most workouts, longest streak and most Blue Gates',
    'Records come from sets you actually logged and finished. Turn off "Show my records in the Hall of Fame" in Settings, Privacy to stay out of it'
  ]},
  {version:'1.29.0',date:'Oct 2026',title:'A new look, back to the System',blurb:'LexenFitness has a full redesign. Calmer screens, the System\'s glowing windows are back, and purple is home again. Everything you used before is still here, a few things just moved. Google sign-in works now too.',items:[
    'Chat, the leaderboard and Friends now live in the new Guild tab. A dot on Guild means a new message or friend request',
    'Badges, Shop, Rank info and Wardrobe are in Profile, under your Status window',
    'Train shows your workout as a clean list. Tap the three dots on any exercise to swap, edit or remove it',
    'Start session for the rest timer, or tap "Log it without the timer" to log afterwards like before',
    'Your Status window shows STR, VIT, AGI and END. STR is your best logged bench, squat and deadlift added together',
    'Meals can have names now (Nutrition, then the meals button). They stay numbered unless you name them',
    'Fixed: Google sign-in was being blocked and showed an internal error',
    'The app now carries its own fonts, so it looks the same with a weak signal'
  ]},
  {version:'1.28.0',date:'Oct 2026',title:'Friends, Invites & a Locked-Down System',blurb:'Your Home screen now shows what your friends are up to: workouts, PRs, rank-ups and Red Gates. A banner tells you exactly what\'s left for a perfect week. You can equip your frames and name colors from the new Wardrobe on your profile. LexenFitness is now invite-only, and a big security update keeps your chats, stats and progress private and fair.',items:[
    'Friend Activity on Home — friends\' workouts, PRs, rank-ups, perfect weeks and Red Gates, as they happen',
    'Week tracker — shows how many sessions are left for a perfect week, and stays quiet when the week is out of reach',
    'Wardrobe — equip frames and name colors from your Profile. Future cosmetics show up here automatically',
    'Invite-only — new hunters need a friend\'s code to join. Your friend code is your invite code (Friends page → Share invite), and anyone who joins with it is sent to you as a friend request',
    'Privacy — chats are visible only to the two people in them, and your full profile only to friends you\'ve added',
    'Fair play — progress, shards, ranks and the leaderboard are now protected against tampering',
    'New setting: choose whether your activity appears in friends\' feeds (Settings → Privacy)',
    'Awakening\'s all-mission days are now truly permanent (older days were being dropped), and Food History keeps 300 foods'
  ]},
  {version:'1.27.0',date:'Oct 2026',title:'Red Gates & Cosmetics',blurb:'S-Ranks now face a Red Gate every week: one boss challenge shared by every S-Rank, with targets scaled to your own history. Clear it for shards, XP, and a growing gate count. The Shop also sells profile frames and name colors that friends can see on the leaderboard. And your daily mission streak no longer resets to zero every evening.',items:[
    'Red Gates — a weekly boss for S-Ranks, rotating through 7 challenges (volume, flawless sessions, lift PRs, mission discipline, protein, cardio, session time)',
    'Clear a gate for +60 shards and +400 XP. Gate count shows on your profile, plus 4 new achievements',
    'Cosmetics in the Shop: profile frames and name colors, visible on the leaderboard and friend cards',
    'S-Rank-only Monarch frame and gold name. The Crimson Gate frame is earned by clearing 5 gates and cannot be bought',
    'FIXED: the daily mission streak read 0 every evening in US time zones and every morning before you finished your missions. It now counts correctly'
  ]},
  {version:'1.26.0',date:'Oct 2026',title:'Food History & Accurate Scans',blurb:'Scanning a barcode now starts at the serving size printed on the label, so a 60g protein bar logs as 60g instead of 100g. Recent Foods is now a searchable history of everything you have ever logged.',items:[
    'Scans and searches default to 1 recommended serving using the label\'s real size. Previously every "serving" was treated as 100g, which over-counted most packaged foods',
    'Recent Foods is now Food History: search every food you have ever logged, with how often you eat it',
    'Recent list holds 150 foods (was 30), and older foods are still found by search',
    'Editing a default works on any food in your history, not just the last 30'
  ]},
  {version:'1.25.0',date:'Jul 2026',title:'Exercise Swaps & A Real Logging Fix',blurb:'Equipment taken? Tap the swap icon on any exercise and pick a movement that trains the same pattern — just for today, or permanently. Also fixed a genuine bug where deleting an exercise mid-workout shuffled your typed numbers onto the wrong exercises.',items:[
    '⇆ Swap any exercise for a same-pattern alternative — 18 movement groups covering presses, pulls, squats, hinges, arms and cardio',
    '⇆ Swaps last for the session by default, or can be made permanent in your plan. Your history follows the swap',
    'FIXED: deleting an exercise mid-workout used to shift every following exercise onto the previous one\'s typed weights and reps. Values now stay with the right exercise',
    'You can also type your own replacement if nothing in the list fits'
  ]},
  {version:'1.24.0',date:'Jul 2026',title:'The Awakening · Phase II',blurb:'The final trial for S-Rank is live. Once you clear Phase I, you can begin a 14-day exam: hit your weekly goal two weeks running, log food every single day, and beat one of your own lifts. Fall short and you keep everything from Phase I — you just try again.',items:[
    'Phase II is a 14-day exam you start when you are ready — the clock begins when you accept',
    'Live tracker shows all three requirements and days remaining while the exam runs',
    'The PR requirement is measured against a snapshot of your bests taken the moment you begin — you have to beat the old you',
    'Failing costs an attempt, never your Phase I progress. Attempt number is tracked and shown',
    'S-RANK cannot be claimed until Phase II is genuinely passed'
  ]},
  {version:'1.23.0',date:'Jul 2026',title:'Supersets, The New Awakening & Ascension',blurb:'Supersets are now a real feature — paired movements show as a linked block and the rest timer knows to wait until you finish both. The S-Rank trial has been rebuilt into two phases so a single bad day can never undo months of work, and reaching S-Rank now triggers a full ascension sequence. Exercise history also survives renaming, and the log is easier to scan.',items:[
    '⇄ Native superset support — pair any two exercises (2A/2B) in the editor; rest timer holds until the pair is done. Gym packed? Straight through still works',
    'THE AWAKENING rebuilt: Phase I is cumulative (100 sessions · 12 perfect weeks · 20 all-mission days) and can never be lost. Phase II is a retryable 14-day final exam',
    'Weeks bought with shards do NOT count toward S-Rank. The pinnacle can not be purchased',
    'Reaching S-RANK now triggers a full-screen ascension sequence',
    'Exercise history now survives renaming — "DB Bench Press" and "Dumbbell Bench Press" share numbers, while Seated and Standing variations stay correctly separate',
    'Logs are easier to scan — day-of-week chips on every entry and session counts on each week',
    'New plans assigned to a few hunters'
  ]},
  {version:'1.22.0',date:'Jul 2026',title:'Welcome Shards & Assigned Plans',blurb:'Everyone starts with 150 shards on the house. The Perfect Week Buyback now explains exactly what qualifies and tells you week-by-week why anything was turned down. The System can also hand out training plans directly.',items:[
    'One-time +150 shard welcome grant for all existing users',
    'Buyback now shows the full rulebook and a per-week reason when nothing qualifies',
    'The System can now assign a training plan — delivered as a notice you must accept, so it can never be missed by tapping away',
    'Assigned plans replace your workout days but never touch your logged history'
  ]},
  {version:'1.21.0',date:'Jul 2026',title:'System Shards',blurb:'A new earned currency. Bank shards from achievements, all-mission days, perfect weeks, and trials — then spend them to revive a broken streak, claim back a week you missed by exactly one session, or trigger a 24-hour XP surge. Find it under Ranks → Shop.',items:[
    'Shards earned: +5 per achievement, +5 per all-missions day, +25 per perfect week, +100 per trial',
    'Streak Restore (50) — revive your weekly streak, once every 30 days',
    'Perfect Week Buyback (150) — only for weeks missed by exactly ONE session with every logged set checked. Two or more missed days stay on the record',
    'XP Surge (75) — 1.5× XP for 24 hours',
    'New Shop tab under Ranks'
  ]},
  {version:'1.20.0',date:'Jul 2026',title:'Clearer Targets & Deficit Safety',blurb:'Your nutrition card now shows the actual calorie target you\'re eating to, not just maintenance and a deficit you had to subtract yourself. Aggressive cuts also come with a plain-English heads-up and a "Learn more" guide on deficits and their risks.',items:[
    'Target calories now shown directly on the nutrition card',
    'Deficits of 20%+ (or very low daily calories) surface a short, non-judgy heads-up — this fires on custom overrides too, not just presets',
    'New "Deficits & Risks" guide covering sustainable vs aggressive vs severe cuts, why protein matters, and diet breaks',
    'Setting a custom target under 1,200 cal now asks you to confirm first'
  ]},
  {version:'1.19.1',date:'Jun 2026',title:'HOTFIX: Nutrition Goal Not Recalculating',blurb:'Fixed a bug where switching your nutrition plan (e.g. to Aggressive Cut) kept your old maintenance calories instead of applying the new deficit. Changing your goal now instantly updates your calorie and macro targets, and there\'s a new "Reset from my goal" button if your numbers ever look stuck.',items:[
    'Changing the Goal dropdown now recalculates target calories and macros live — even with custom overrides on',
    '↻ New "Reset calories & macros from my goal" button in Adjust Targets → Custom Overrides',
    'Root cause: custom-macro override froze calories at maintenance and ignored the selected plan\'s deficit'
  ]},
  {version:'1.19.0',date:'Jun 2026',title:'Store-Readiness & Hardening',blurb:'Under-the-hood release preparing for the App Store and Google Play: you can now permanently delete your account and data from Settings, and several small reliability fixes landed.',items:[
    'Delete Account — Settings → Danger Zone permanently erases your account, logs, and leaderboard entry (App Store requirement)',
    'Fixed a text-escaping issue that could break note fields containing quotes',
    'Final pre-store audit pass across the codebase'
  ]},
  {version:'1.18.0',date:'Jun 2026',title:'Smart Notes',blurb:'You can now jot a quick note on any exercise while you train ("knee felt off on set 2") and the app will bring it back the next time that exercise comes up — injury notes come back highlighted so you ease in instead of guessing. You can also add notes to past workouts and leave a summary note when finishing a session.',items:[
    'Tap the note icon on any exercise to jot how it went — it resurfaces next session right under your last numbers',
    'Notes mentioning pain or tweaks come back highlighted with a reminder to warm up and ease in',
    'Optional session note when you finish a Session Mode workout',
    'Add or edit notes on already-logged workouts from the Logs tab (button)',
    'All notes now count toward The Bard achievement'
  ]},
  {version:'1.17.0',date:'Jun 2026',title:'Smarter Home & Training Hints',blurb:'Your Home screen now tracks your progress over time, your workouts suggest what weight to try next, and achievements got their own page under Ranks → Badges.',items:[
    'Progress tracker on Home — weekly volume, bodyweight trend, and monthly sessions, always framed around your goal',
    'Progressive overload hints — every exercise shows your last numbers and what to aim for today',
    'Achievements moved to Ranks → Badges (Home stays focused on today)',
    'This Updates page is now a quick summary — tap "What changed" for details'
  ]},
  {version:'1.16.0',date:'Jun 2026',title:'Home Screen, Sign-in Fix & Honest Tips',blurb:'The app now opens to a new Home screen built around your day, Google sign-in got fixed up, and the AI Coach was renamed to Tips.',items:[
    'NEW: Home — the app now opens to a Today screen: greeting, weekly streak, sessions vs goal, missions, calories, and quick-start buttons, with your daily missions right below',
    'Nav reordered: Home is the first tab (your missions live there now)',
    'Google sign-in overhauled — clear error messages instead of "something went wrong", plus automatic redirect fallback for installed apps',
    '"AI Coach" is now "Tips" — same quick answers on training, nutrition & recovery, honest new name. A real AI coach is on the roadmap',
    'All v1.15.0 content (Fable achievements, recaps, celebrations) continues rolling out'
  ]},
  {version:'1.15.0',date:'Jun 2026',title:'The Fable Update — Content, Celebrations & Recaps',blurb:'30 new achievements, new missions and events, unlock celebrations, a weekly recap every Monday, and workout sessions that survive closing the app.',items:[
    '30 NEW ACHIEVEMENTS including the legend-themed Fable Set: Phoenix, Atlas, Sisyphus, Odyssey, Pantheon, and 3 new secrets. 155 total to hunt',
    '8 new daily missions, 2 new missions per class, and 8 new event missions',
    'Achievements now CELEBRATE — animated unlock cards with haptics instead of silent unlocks',
    'Level-ups get a proper burst animation',
    'NEW: Weekly Recap — first open of each week shows your sessions, volume, minutes, and whether the week was perfect. Locked forever, just like your history',
    'Session Mode now SURVIVES closing the app — reopen and your timer + typed sets resume right where you left them',
    'Leaderboard now shows your true rank (trial-gated ranks displayed correctly everywhere)',
    'Profile XP bar now points at your real next step — the trial, not a far-away rank',
    'UI: level merged into the XP pill, calmer trial banner with real mission XP values, labeled nutrition buttons, "Badges" stat card'
  ]},
  {version:'1.14.1',date:'Jun 2026',title:'Tracker Alignment & Delete Fixes',items:[
    'Iron Gate perfect weeks now count cardio & active rest as sessions — same as the weekly streak (at least 3 days must still be lifts)',
    'One-time fix: past weeks wrongly scored as failed (because rest days didn\'t count) are upgraded to PERFECT. Earned weeks are never downgraded',
    'Fixed deleting cardio/rest entries logged in the same session — they were saved without an ID, so deletes silently failed or misbehaved',
    'Deleting an old log entry no longer wipes the values you\'ve typed for today\'s workout',
    'Internal cleanup: removed dead code paths from the XP and streak systems'
  ]},
  {version:'1.14.0',date:'Apr 2026',title:'Personal Training Goals + Locked Past Weeks',items:[
    'NEW: Set your weekly training goal (3-7 lift sessions/week). Iron Gate "perfect weeks" now scales to YOUR commitment',
    'First-time prompt: existing users will be asked their training goal on next app open',
    'Past weeks are LOCKED once scored — changing your goal only affects current and future weeks. Your history is permanent',
    '✓ Stricter "perfect" definition: each session must have at least one filled+done set, every filled set must be checked',
    'Edit your training goal anytime in Profile → Settings → Workouts per week'
  ]},
  {version:'1.13.1',date:'Apr 2026',title:'HOTFIX: Perfect Weeks Calculation',items:[
    'Iron Gate "perfect weeks" was requiring 4 unique workout days per week — now counts 4+ sessions regardless of which day was repeated',
    'Empty unfilled sets no longer break a perfect week — only sets with data must be checked off ✓',
    'NEW: Tap the perfect-weeks task on the trial banner to see your last 8 weeks broken down (perfect, missing sessions, or unchecked sets)',
    'Updated trial description to explain what counts'
  ]},
  {version:'1.13.0',date:'Apr 2026',title:'Reorder Workouts & Edit Logged Foods',items:[
    '↕️ Reorder workouts in your program — Workout Settings → Reorder Workouts → tap arrows to move up/down',
    'Edit any logged food — tap the pencil icon next to a food entry to change name, weight, calories, or macros',
    'Auto-scale macros: change "100g" to "150g" then tap auto-scale to recalculate everything proportionally',
    'Works on past meals too (any day in your nutrition history)'
  ]},
  {version:'1.12.3',date:'Apr 2026',title:'HOTFIX: Hide Start Session Button During Session',items:[
    'Start Session button now hides once a session is in progress (was redundant with the timer overlay)'
  ]},
  {version:'1.12.2',date:'Apr 2026',title:'HOTFIX: Session Save & Bleed-Through',items:[
    'Fixed Session Mode "Finish Workout" failing to save (DOM ID collision — session and day view had duplicate input IDs)',
    'Fixed deleted entry values bleeding into the next workout (savedInputs not cleared on delete)',
    'Session Mode is now an overlay on the workout view, not a separate page — single source of truth for inputs',
    'All Save / Log Day / Cardio / Rest buttons now work correctly during AND after a session'
  ]},
  {version:'1.12.1',date:'Apr 2026',title:'HOTFIX: Missions Blank & Workout Menu',items:[
    'Fixed Missions/Achievements page going completely blank (stale variable ref after v1.12.0)',
    'Workout tab now opens a program picker menu — tap a workout to open it',
    '‹ New "All Workouts" back button appears when viewing a specific day',
    'Fixed Session Mode screen staying blank after Start — now renders correctly on first call',
    'Cardio/Rest/Backdate buttons moved to the workout menu (easier to find)'
  ]},
  {version:'1.12.0',date:'Apr 2026',title:'Internal Levels, Soft Cap & Trial Bonuses',items:[
    'NEW: Internal levels inside each rank. E-Rank has 10 levels, S-Rank has 100. Small wins on the way to rank-ups',
    'Hard XP cap replaced with 25% SOFT cap — you still earn XP toward trials, just slower. No more "frozen" feeling',
    'Trial bonuses: Iron Gate +250 XP · Gauntlet +500 XP · Awakening +1,000 XP',
    'Rank Info screen now shows your current level, a progress bar, and XP to next level',
    'Level-up toasts when you progress inside your rank',
    'Level badge shown next to XP in the top bar'
  ]},
  {version:'1.11.1',date:'Apr 2026',title:'Backdate XP Exploit Closed',items:[
    'Backdated entries now award ZERO XP (was 50%). Anti-exploit measure.',
    'Backdating still saves streaks and fills in the log — just no XP or achievements',
    'Updated all backdate prompts to reflect "no XP" policy'
  ]},
  {version:'1.11.0',date:'Apr 2026',title:'Session Mode, Timer & Backdating',items:[
    'NEW: Session Mode — tap "▶ START SESSION" on any workout day. Session clock tracks duration, auto-rest timer between sets, finish to log it all',
    'Train tab reorganized: Workout / Learn / Logs. New Learn tab now includes training principles, progressive overload, deload, recovery, and the existing exercise library',
    'Backdate logs up to 7 days. Use "Log for Earlier Day" on the Workout tab. No XP awarded. Backdated entries save streaks but don\'t unlock achievements',
    'Workout duration now shown in the Log with the icon',
    'Recent Foods: edit the default serving size — tap to update weight/macros',
    'Poke buttons now appear on the Friends leaderboard too'
  ]},
  {version:'1.10.6',date:'Apr 2026',title:'HOTFIX: App Spinner Fix',items:[
    'Fixed the app hanging on the loading spinner after v1.10.5 deploy',
    'Added a 20-second safety timeout — spinner will never hang forever again',
    'All heavy init tasks (achievement checks, notifications) now run in background — app page renders first',
    'Added guards to prevent crashes on entries with missing exercises array',
    'Every init function wrapped in try/catch — one failure no longer takes down the whole app'
  ]},
  {version:'1.10.5',date:'Apr 2026',title:'Log Display Fix',items:[
    'Exercise Log was silently crashing on activity entries (bowling/cardio) which made whole weeks "disappear"',
    'Activities now render nicely in the Log with duration, calories, steps, and notes',
    'Rest days now show in the Log with notes if provided',
    'Failed-to-render entries show a clear error row instead of killing the whole week',
    'Bumped log history limit from 200 to 500 entries (~70 weeks of heavy use)'
  ]},
  {version:'1.10.4',date:'Apr 2026',title:'Bug Fixes: Mission XP & Poke Streaks',items:[
    'Mission XP toast was lying — showed base XP (+10) instead of multiplied XP (+15 on weekends). Now shows actual gained',
    'Poke streaks now only advance when BOTH users poke same day (true mutual). Miss a day of reciprocation = streak dies',
    'At-risk streak indicator — streak flame pulses orange if the other person hasn\'t poked back yet today',
    'Poke toast now tells you if you\'re waiting for a reply vs streak counted'
  ]},
  {version:'1.10.3',date:'Apr 2026',title:'Real Push Notifications',items:[
    'Real OS notifications for new messages, friend requests, pokes, and event missions',
    'New Notifications settings panel — toggle each type on/off',
    'iPhone users: tap Share → Add to Home Screen in Safari to enable push notifications',
    'Messages list now tracks last-message metadata for instant alerts',
    'Notification clicks deep-link directly to the right page',
    'Daily event mission ping — never miss a 30-50 XP bonus again'
  ]},
  {version:'1.10.2',date:'Apr 2026',title:'Pokes, Better Trainer View & Permission Fixes',items:[
    'Poke your friends! Daily limit, 5 XP per poke, build poke streaks (like Snap streaks). 4 new achievements',
    'Trainer client view now shows XP, rank, PRs, 30-day activity averages, body stats, weight trend, last 10 logs + check-ins',
    'Fixed Trainer Dashboard button (was using switchPage instead of sub-tab navigation)',
    'Firestore rules updated — dev can now repair/create trainer codes for other users, and new poke writes permitted',
    '+4 poke achievements'
  ]},
  {version:'1.10.1',date:'Apr 2026',title:'Progress Photos & Cleaner Train Page',items:[
    'Progress Photos — device-only (IndexedDB), never uploaded, auto-resized to 1200px. Compare First vs Latest at a glance',
    'Workout Settings button — Train page decluttered; Rename/Remove/Notes/Add Day/Change Program all live in one menu now',
    'Trainer promotion bug fixed (was silently failing due to empty arrayUnion)',
    'New dev tool: Repair Trainer Code — regenerates codes for trainers with missing code docs',
    '3 new progress-photo achievements'
  ]},
  {version:'1.10.0',date:'Apr 2026',title:'Rest Days, Check-ins & Trainer Mode',items:[
    'Rest Day logging — Active Rest (counts for streak) vs Full Rest',
    'Weekly Check-in system — track weight, body fat, and progress over time',
    'Trainer Mode — connect with a trainer via 6-char code so they can monitor your progress',
    'Photo privacy disclosure — transparent handling of profile pics and progress photos',
    '35+ new achievements — class-specific PRs, goal-based (5 down/10 down), behavioral (Dawn Patrol, Clockwork), and more secrets',
    '11 new daily missions — cold plunge, meditation, PR hunt, tech detox, gallon challenge, and more',
    '5 new event missions — PR Day (50 XP), Bullseye protein target, Double Move, Early Grind, Check-in day',
    'Fixed activity entries breaking streak/PR calculations',
    'Workout vs activity counts now tracked separately on profile + leaderboard'
  ]},
  {version:'1.9.2',date:'Apr 2026',title:'Activity Logging & Fixes',items:[
    'Cardio / Activity logging — walking, running, bowling, and 13 more activities with auto calorie estimates',
    'XP bar now shows remaining XP to next rank (not total threshold)',
    'Event missions fixed — proper 30% daily distribution',
    'Weekend/Holiday XP banner now properly displays',
    'Edit past food logs — add or remove items from any date',
    'Notification timing improved (fires on app open, wider window)',
    'New cardio achievements'
  ]},
  {version:'1.9.0',date:'Apr 2026',title:'Polish & Community',items:[
    'Full TDEE editor on Nutrition page — height, weight, sex, steps, all in one place',
    'Welcome message for all new users from the founder',
    'Achievement filtering — toggle locked/unlocked, collapsible sections',
    'Secret achievements — hidden until unlocked',
    'Welcome email on signup'
  ]},
  {version:'1.8.0',date:'Apr 2026',title:'Progression System',items:[
    'CoD-style progression tracks — 3 tiers per class',
    'Random event missions — bonus XP with ~30% daily chance',
    'Weekend 1.5x XP + First of Month 2x XP',
    'Weekly streak system (3+ sessions/week = streak continues)',
    '65+ achievements rebalanced with sane XP values',
    'Smart notifications (push if installed, badges if not)',
    'XP milestone achievements (1K, 5K, 10K)',
    'New achievements: bio, profile pic, barcode pro, chatty, and more'
  ]},
  {version:'1.7.0',date:'Apr 2026',title:'Nutrition Overhaul',items:[
    'Meal-based food logging — Meal 1, Meal 2, etc. with per-meal macro tracking',
    'TDEE Setup Wizard — configure everything right on the Nutrition page',
    'Daily steps estimation factored into calorie calculations',
    'Nutrition goals — Cut, Lean Bulk, Recomp, Maintenance & more',
    'Per-meal mini progress bars and remaining macro hints',
    'Improved onboarding tour covering all features',
    'Full Body ABC program template (shared across all classes)'
  ]},
  {version:'1.6.0',date:'Apr 2026',title:'Class Missions & Social',items:[
    'Class-specific daily missions — tailored to your class',
    'Tap leaderboard users to view profile & add friend',
    'Bio / About Me — show off your story',
    'Copy friend code with one tap',
    'XP exploit fix — no more double-logging',
    '"Log All Days" — log multiple workout days at once',
    'Log button now shows which day you\'re logging'
  ]},
  {version:'1.5.0',date:'Apr 2026',title:'Social & QoL Update',items:[
    'Chat unread badge — see new messages at a glance',
    'Onboarding tour — new users get a guided walkthrough',
    'Streak warnings — alerts when your streak is at risk',
    'TDEE fix — added biological sex for accurate calorie calculations',
    '15 new achievements — more dopamine, more grind',
    'Tightened Firestore security rules'
  ]},
  {version:'1.4.0',date:'Mar 2026',title:'Chat & AI Coach',items:[
    'Friend-to-friend messaging',
    'AI Coach with personalized advice',
    'Barcode scanner for food logging',
    'Serving size selector with unit conversion'
  ]},
  {version:'1.3.0',date:'Feb 2026',title:'Nutrition Tracker',items:[
    'Full nutrition tracking with TDEE/macro calculator',
    'Food search via Open Food Facts',
    'Manual food entry',
    'Daily macro progress bars'
  ]},
  {version:'1.2.0',date:'Feb 2026',title:'Social Features',items:[
    'Friends system with 6-character codes',
    'Leaderboard (global + friends)',
    'Daily missions with streak tracking',
    'Rank-up trials (Iron Gate, Gauntlet, Awakening)'
  ]},
  {version:'1.0.0',date:'Jan 2026',title:'Launch',items:[
    'LexenFitness goes live',
    'Class-based workout programs',
    'XP & ranking system (E through S rank)',
    'Workout logging with weekly progression'
  ]}
];
const RANKS=[
  {name:'E-RANK',min:0,color:'#7c7c9a',auto:true,levels:10,xpPerLevel:50,lore:'You have entered the System. The weakest hunters begin here. Prove yourself.',
    title:{Powerlifter:'Novice Lifter',Bodybuilder:'Untested Rookie',Strongman:'Raw Initiate',Athlete:'Unranked Prospect'}},
  {name:'D-RANK',min:500,color:'#34d399',auto:true,levels:15,xpPerLevel:67,lore:'You survived the early gates. Most hunters plateau here. Will you?',
    title:{Powerlifter:'Iron Lifter',Bodybuilder:'Sculptor',Strongman:'Brawler',Athlete:'Contender'}},
  {name:'C-RANK',min:1500,color:'#22d3ee',auto:true,levels:20,xpPerLevel:100,lore:'You have drawn the System\'s attention. Stronger gates await.',
    title:{Powerlifter:'Iron Will',Bodybuilder:'Aesthetic Warrior',Strongman:'Juggernaut',Athlete:'Competitor'}},
  {name:'B-RANK',min:3500,color:'#a78bfa',auto:false,trial:'iron_gate',levels:30,xpPerLevel:117,lore:'The Iron Gate separates the committed from the casual. Only discipline passes through.',
    title:{Powerlifter:'Powerhouse',Bodybuilder:'Phenom',Strongman:'Warlord',Athlete:'Elite Hunter'}},
  {name:'A-RANK',min:7000,color:'#fb923c',auto:false,trial:'gauntlet',levels:50,xpPerLevel:160,lore:'The Gauntlet tests your will beyond limits. Few survive. Fewer emerge stronger.',
    title:{Powerlifter:'Monster',Bodybuilder:'Olympian',Strongman:'Colossus',Athlete:'All-Star'}},
  {name:'S-RANK',min:15000,color:'#fbbf24',auto:false,trial:'awakening',levels:100,xpPerLevel:400,lore:'The Awakening. You stand at the pinnacle. The System recognizes you as the strongest.',
    title:{Powerlifter:'Titan',Bodybuilder:'Mr. Universe',Strongman:'Behemoth',Athlete:'Apex Predator'}}
];
const RANK_TRIALS={
  iron_gate:{name:'THE IRON GATE',rank:'B-RANK',desc:'Only the disciplined pass through.',icon:'🚪',
    tasks:[{id:'perfect_weeks_3',desc:'3 perfect weeks — hit your weekly goal (lifts, cardio & active rest count, min 3 lifts), every filled set checked ✓',target:3}]},
  gauntlet:{name:'THE GAUNTLET',rank:'A-RANK',desc:'The System demands proof of relentless will.',icon:'⚔️',
    tasks:[{id:'streak_14',desc:'14-day consecutive logging streak',target:14},{id:'log_pr',desc:'Log a 225+ lb compound lift',target:225}]},
  awakening:{name:'THE AWAKENING',rank:'S-RANK',desc:'Two phases. The long road, then the final exam.',icon:'👁️',twoPhase:true,
    tasks:[
      {id:'sessions_100',desc:'PHASE I · 100 training sessions logged',target:100},
      {id:'perfect_weeks_12',desc:'PHASE I · 12 perfect weeks (bought weeks don\'t count)',target:12},
      {id:'mission_days_20',desc:'PHASE I · 20 all-mission days (cumulative, not in a row)',target:20},
      {id:'awaken_final',desc:'PHASE II · The Awakening — a 14-day final exam, retryable',target:1}
    ]}
};
const CLASSES=[
  {id:'Powerlifter',icon:'🏋️',desc:'Squat, bench, deadlift — chase numbers',bonus:'+2x XP on PRs',color:'#f87171'},
  {id:'Bodybuilder',icon:'💪',desc:'Hypertrophy & volume — sculpt the physique',bonus:'+2x XP full sessions',color:'#a78bfa'},
  {id:'Strongman',icon:'🪨',desc:'Odd lifts, carries, brutal conditioning',bonus:'+2x XP endurance',color:'#fb923c'},
  {id:'Athlete',icon:'⚡',desc:'Sport-specific power & performance',bonus:'+2x XP streaks',color:'#22d3ee',
    subclasses:['Basketball','Football','Soccer','MMA','Track & Field','Swimming','General']}
];
const CLASS_PROGRAMS={
  Powerlifter:[
    {key:'pl_classic',name:'Classic Powerlifting',desc:'SBD focused, low rep, peak strength',icon:'🏋️',days:[
      {id:'day1',title:'SQUAT DAY',subtitle:'Monday',exercises:[{name:'Back Squat',sets:5,reps:'3-5'},{name:'Pause Squat',sets:3,reps:'3-5'},{name:'Leg Press',sets:3,reps:'8-10'},{name:'Barbell Lunges',sets:3,reps:'8/leg'},{name:'Plank',sets:3,reps:'60s',isTime:true}]},
      {id:'day2',title:'BENCH DAY',subtitle:'Tuesday',exercises:[{name:'Barbell Bench Press',sets:5,reps:'3-5'},{name:'Close-Grip Bench',sets:3,reps:'6-8'},{name:'Overhead Press',sets:3,reps:'6-8'},{name:'Dumbbell Rows',sets:3,reps:'8-10'},{name:'Tricep Dips',sets:3,reps:'8-12'}]},
      {id:'day3',title:'DEADLIFT DAY',subtitle:'Thursday',exercises:[{name:'Conventional Deadlift',sets:5,reps:'3-5'},{name:'Deficit Deadlift',sets:3,reps:'3-5'},{name:'Barbell Row',sets:3,reps:'6-8'},{name:'Pull-Ups',sets:3,reps:'6-10'},{name:'Hanging Leg Raise',sets:3,reps:'10-15'}]},
      {id:'day4',title:'ACCESSORY',subtitle:'Friday',exercises:[{name:'Front Squat',sets:3,reps:'6-8'},{name:'Incline Bench',sets:3,reps:'8-10'},{name:'Romanian Deadlift',sets:3,reps:'8-10'},{name:'Face Pulls',sets:3,reps:'12-15'},{name:'Bicep Curls',sets:3,reps:'12-15'}]}]},
    {key:'pl_powerbuild',name:'Powerbuild',desc:'Strength + hypertrophy hybrid',icon:'🔥',days:[
      {id:'day1',title:'HEAVY UPPER',subtitle:'Monday',exercises:[{name:'Barbell Bench Press',sets:5,reps:'3-5'},{name:'Barbell Row',sets:4,reps:'5-8'},{name:'Overhead Press',sets:3,reps:'6-8'},{name:'Lat Pulldown',sets:3,reps:'10-12'},{name:'Lateral Raises',sets:3,reps:'12-15'},{name:'Tricep Pushdowns',sets:3,reps:'10-12'}]},
      {id:'day2',title:'HEAVY LOWER',subtitle:'Tuesday',exercises:[{name:'Back Squat',sets:5,reps:'3-5'},{name:'Romanian Deadlift',sets:4,reps:'6-8'},{name:'Leg Press',sets:3,reps:'10-12'},{name:'Leg Curl',sets:3,reps:'10-12'},{name:'Calf Raises',sets:4,reps:'12-15'},{name:'Plank',sets:3,reps:'60s',isTime:true}]},
      {id:'day3',title:'VOLUME UPPER',subtitle:'Thursday',exercises:[{name:'Incline DB Press',sets:4,reps:'8-12'},{name:'Cable Row',sets:4,reps:'10-12'},{name:'DB Shoulder Press',sets:3,reps:'10-12'},{name:'Face Pulls',sets:3,reps:'12-15'},{name:'EZ Bar Curl',sets:3,reps:'10-12'},{name:'Overhead Tricep Ext',sets:3,reps:'10-12'}]},
      {id:'day4',title:'VOLUME LOWER',subtitle:'Friday',exercises:[{name:'Conventional Deadlift',sets:4,reps:'3-5'},{name:'Front Squat',sets:3,reps:'8-10'},{name:'Bulgarian Split Squat',sets:3,reps:'10/leg'},{name:'Leg Extension',sets:3,reps:'12-15'},{name:'Seated Calf Raises',sets:4,reps:'12-15'},{name:'Hanging Leg Raise',sets:3,reps:'10-15'}]}]},
    {key:'pl_powerbuild2',name:'Powerbuild 2.0',desc:'DUP periodization — advanced',icon:'⚡',days:[
      {id:'day1',title:'STRENGTH A',subtitle:'Monday',exercises:[{name:'Back Squat',sets:4,reps:'2-4'},{name:'Bench Press',sets:4,reps:'2-4'},{name:'Pendlay Row',sets:4,reps:'5-8'},{name:'Dips (weighted)',sets:3,reps:'6-8'},{name:'Ab Wheel',sets:3,reps:'10-15'}]},
      {id:'day2',title:'HYPERTROPHY A',subtitle:'Tuesday',exercises:[{name:'Incline DB Press',sets:4,reps:'10-12'},{name:'Cable Row',sets:4,reps:'10-12'},{name:'Arnold Press',sets:3,reps:'10-12'},{name:'Lateral Raises',sets:4,reps:'15-20'},{name:'Hammer Curls',sets:3,reps:'12-15'},{name:'Rope Pushdowns',sets:3,reps:'12-15'}]},
      {id:'day3',title:'STRENGTH B',subtitle:'Thursday',exercises:[{name:'Conventional Deadlift',sets:4,reps:'2-4'},{name:'Overhead Press',sets:4,reps:'4-6'},{name:'Weighted Pull-Ups',sets:4,reps:'5-8'},{name:'Close-Grip Bench',sets:3,reps:'6-8'},{name:'Hanging Leg Raise',sets:3,reps:'10-15'}]},
      {id:'day4',title:'HYPERTROPHY B',subtitle:'Friday',exercises:[{name:'Leg Press',sets:4,reps:'10-15'},{name:'Romanian Deadlift',sets:4,reps:'10-12'},{name:'Walking Lunges',sets:3,reps:'12/leg'},{name:'Leg Curl',sets:3,reps:'12-15'},{name:'Leg Extension',sets:3,reps:'12-15'},{name:'Calf Raises',sets:4,reps:'15-20'}]}]}
  ],
  Bodybuilder:[
    {key:'bb_ppl',name:'Push / Pull / Legs',desc:'Classic split — balanced growth',icon:'💪',days:[
      {id:'day1',title:'PUSH',subtitle:'Chest, Shoulders, Tris',exercises:[{name:'Barbell Bench Press',sets:4,reps:'8-10'},{name:'Incline DB Press',sets:4,reps:'10-12'},{name:'Cable Flyes',sets:3,reps:'12-15'},{name:'DB Shoulder Press',sets:3,reps:'10-12'},{name:'Lateral Raises',sets:4,reps:'12-15'},{name:'Overhead Tricep Ext',sets:3,reps:'10-12'},{name:'Tricep Pushdowns',sets:3,reps:'12-15'}]},
      {id:'day2',title:'PULL',subtitle:'Back & Biceps',exercises:[{name:'Barbell Row',sets:4,reps:'8-10'},{name:'Lat Pulldown',sets:4,reps:'10-12'},{name:'Cable Row',sets:3,reps:'10-12'},{name:'Face Pulls',sets:3,reps:'12-15'},{name:'Barbell Curl',sets:3,reps:'10-12'},{name:'Hammer Curls',sets:3,reps:'12-15'}]},
      {id:'day3',title:'LEGS',subtitle:'Full Lower',exercises:[{name:'Back Squat',sets:4,reps:'8-10'},{name:'Romanian Deadlift',sets:4,reps:'10-12'},{name:'Leg Press',sets:3,reps:'10-12'},{name:'Leg Curl',sets:3,reps:'10-12'},{name:'Leg Extension',sets:3,reps:'12-15'},{name:'Calf Raises',sets:4,reps:'12-15'}]},
      {id:'day4',title:'UPPER',subtitle:'Detail & Arms',exercises:[{name:'Arnold Press',sets:4,reps:'10-12'},{name:'Chest-Supported Row',sets:4,reps:'10-12'},{name:'Cable Lateral Raise',sets:3,reps:'12-15'},{name:'Rear Delt Fly',sets:3,reps:'12-15'},{name:'EZ Bar Curl',sets:3,reps:'10-12'},{name:'Skull Crushers',sets:3,reps:'10-12'}]}]},
    {key:'bb_brosplit',name:'Bro Split',desc:'One muscle group per day',icon:'🎯',days:[
      {id:'day1',title:'CHEST & TRIS',subtitle:'Monday',exercises:[{name:'Flat Bench',sets:4,reps:'8-10'},{name:'Incline DB Press',sets:4,reps:'10-12'},{name:'Cable Flyes',sets:3,reps:'12-15'},{name:'Dips',sets:3,reps:'8-12'},{name:'Tricep Pushdowns',sets:3,reps:'10-12'},{name:'Overhead Tricep Ext',sets:3,reps:'10-12'}]},
      {id:'day2',title:'BACK & BIS',subtitle:'Tuesday',exercises:[{name:'Deadlift',sets:4,reps:'6-8'},{name:'Barbell Row',sets:4,reps:'8-10'},{name:'Lat Pulldown',sets:3,reps:'10-12'},{name:'Cable Row',sets:3,reps:'10-12'},{name:'Barbell Curl',sets:3,reps:'10-12'},{name:'Incline DB Curl',sets:3,reps:'12-15'}]},
      {id:'day3',title:'SHOULDERS',subtitle:'Thursday',exercises:[{name:'Overhead Press',sets:4,reps:'6-8'},{name:'Lateral Raise',sets:4,reps:'12-15'},{name:'Rear Delt Fly',sets:4,reps:'12-15'},{name:'Face Pulls',sets:3,reps:'12-15'},{name:'Shrugs',sets:3,reps:'10-12'}]},
      {id:'day4',title:'LEGS',subtitle:'Friday',exercises:[{name:'Back Squat',sets:4,reps:'8-10'},{name:'Romanian Deadlift',sets:4,reps:'10-12'},{name:'Leg Press',sets:3,reps:'10-12'},{name:'Leg Curl',sets:3,reps:'10-12'},{name:'Walking Lunges',sets:3,reps:'10/leg'},{name:'Calf Raises',sets:4,reps:'15-20'}]}]},
    {key:'bb_volume',name:'High Volume (GVT)',desc:'10x10 on compounds — serious growth',icon:'📈',days:[
      {id:'day1',title:'CHEST & BACK',subtitle:'Monday',exercises:[{name:'Bench Press (10x10)',sets:10,reps:'10'},{name:'Barbell Row (10x10)',sets:10,reps:'10'},{name:'DB Flyes',sets:3,reps:'12-15'},{name:'Face Pulls',sets:3,reps:'12-15'}]},
      {id:'day2',title:'LEGS',subtitle:'Tuesday',exercises:[{name:'Back Squat (10x10)',sets:10,reps:'10'},{name:'Leg Curl',sets:3,reps:'12-15'},{name:'Calf Raises',sets:3,reps:'15-20'},{name:'Plank',sets:3,reps:'60s',isTime:true}]},
      {id:'day3',title:'SHOULDERS & ARMS',subtitle:'Thursday',exercises:[{name:'OHP (10x10)',sets:10,reps:'10'},{name:'EZ Bar Curl',sets:3,reps:'10-12'},{name:'Skull Crushers',sets:3,reps:'10-12'},{name:'Lateral Raises',sets:3,reps:'15-20'}]},
      {id:'day4',title:'POSTERIOR',subtitle:'Friday',exercises:[{name:'RDL (10x10)',sets:10,reps:'10'},{name:'Pull-Ups',sets:3,reps:'8-12'},{name:'Cable Row',sets:3,reps:'10-12'},{name:'Hanging Leg Raise',sets:3,reps:'10-15'}]}]}
  ],
  Strongman:[
    {key:'sm_classic',name:'Classic Strongman',desc:'Events + raw strength',icon:'🪨',days:[
      {id:'day1',title:'PRESS DAY',subtitle:'Monday',exercises:[{name:'Overhead Press',sets:5,reps:'3-5'},{name:'Push Press',sets:3,reps:'5-8'},{name:'Incline Bench',sets:3,reps:'8-10'},{name:'DB Press',sets:3,reps:'10-12'},{name:'Tricep Dips',sets:3,reps:'8-12'}]},
      {id:'day2',title:'DEADLIFT & CARRY',subtitle:'Tuesday',exercises:[{name:'Deadlift',sets:5,reps:'3-5'},{name:'Farmers Walk',sets:4,reps:'40m'},{name:'Barbell Row',sets:4,reps:'6-8'},{name:'Good Mornings',sets:3,reps:'8-10'},{name:'Plank',sets:3,reps:'60s',isTime:true}]},
      {id:'day3',title:'SQUAT & LOAD',subtitle:'Thursday',exercises:[{name:'Back Squat',sets:5,reps:'3-5'},{name:'Front Squat',sets:3,reps:'6-8'},{name:'Walking Lunges',sets:3,reps:'10/leg'},{name:'Sandbag Load',sets:4,reps:'5'},{name:'Calf Raises',sets:4,reps:'12-15'}]},
      {id:'day4',title:'EVENT DAY',subtitle:'Friday',exercises:[{name:'Tire Flips / Box Jumps',sets:5,reps:'5'},{name:'Sled Push/Pull',sets:4,reps:'30m'},{name:'Keg Carry',sets:3,reps:'40m'},{name:'Pull-Ups',sets:3,reps:'5-8'},{name:'Ab Wheel',sets:3,reps:'10-15'}]}]},
    {key:'sm_conditioning',name:'Strongman Conditioning',desc:'Events + endurance',icon:'🫁',days:[
      {id:'day1',title:'PUSH & CARRY',subtitle:'Monday',exercises:[{name:'Overhead Press',sets:4,reps:'5-8'},{name:'Push Press',sets:3,reps:'5-8'},{name:'Farmers Walk',sets:5,reps:'50m'},{name:'Sled Push',sets:4,reps:'40m'},{name:'Plank',sets:3,reps:'60s',isTime:true}]},
      {id:'day2',title:'PULL & DRAG',subtitle:'Tuesday',exercises:[{name:'Deadlift',sets:4,reps:'3-5'},{name:'Barbell Row',sets:4,reps:'6-8'},{name:'Sled Drag',sets:4,reps:'40m'},{name:'Pull-Ups',sets:3,reps:'5-8'},{name:'Battle Ropes',sets:4,reps:'30s',isTime:true}]},
      {id:'day3',title:'SQUAT & LOAD',subtitle:'Thursday',exercises:[{name:'Back Squat',sets:4,reps:'5-8'},{name:'Sandbag Load',sets:5,reps:'3'},{name:'Walking Lunges',sets:3,reps:'10/leg'},{name:'Box Jumps',sets:3,reps:'8'},{name:'Prowler Sprint',sets:4,reps:'30m'}]},
      {id:'day4',title:'MEDLEY',subtitle:'Friday',exercises:[{name:'Tire Flips',sets:3,reps:'8'},{name:'Keg Carry',sets:3,reps:'40m'},{name:'Farmers Walk',sets:3,reps:'50m'},{name:'Burpees',sets:3,reps:'15'},{name:'KB Swings',sets:3,reps:'20'}]}]}
  ],
  Athlete:[
    {key:'ath_performance',name:'Athletic Performance',desc:'Power, speed, agility',icon:'⚡',days:[
      {id:'day1',title:'POWER',subtitle:'Monday',exercises:[{name:'Power Clean',sets:4,reps:'3-5'},{name:'Box Jumps',sets:4,reps:'5'},{name:'Back Squat',sets:4,reps:'5-8'},{name:'Broad Jumps',sets:3,reps:'5'},{name:'Plank',sets:3,reps:'45s',isTime:true}]},
      {id:'day2',title:'UPPER STRENGTH',subtitle:'Tuesday',exercises:[{name:'Bench Press',sets:4,reps:'6-8'},{name:'Pull-Ups',sets:4,reps:'6-10'},{name:'DB Shoulder Press',sets:3,reps:'8-10'},{name:'Barbell Row',sets:3,reps:'8-10'},{name:'Med Ball Slam',sets:3,reps:'10'}]},
      {id:'day3',title:'SPEED & AGILITY',subtitle:'Thursday',exercises:[{name:'Front Squat',sets:4,reps:'5-8'},{name:'Romanian Deadlift',sets:3,reps:'8-10'},{name:'Bulgarian Split Squat',sets:3,reps:'8/leg'},{name:'Lateral Lunges',sets:3,reps:'8/side'},{name:'Sprint Intervals',sets:6,reps:'30s',isTime:true}]},
      {id:'day4',title:'CONDITIONING',subtitle:'Friday',exercises:[{name:'Hang Clean',sets:3,reps:'5'},{name:'KB Swings',sets:4,reps:'15'},{name:'Battle Ropes',sets:4,reps:'30s',isTime:true},{name:'Farmer Walks',sets:3,reps:'40m'},{name:'Russian Twists',sets:3,reps:'20'},{name:'Hanging Leg Raise',sets:3,reps:'10-15'}]}]},
    {key:'ath_sport',name:'Sport-Specific',desc:'Tailored to your sport',icon:'🏆',days:[
      {id:'day1',title:'STRENGTH',subtitle:'Monday',exercises:[{name:'Back Squat',sets:4,reps:'5-8'},{name:'Bench Press',sets:4,reps:'6-8'},{name:'Barbell Row',sets:3,reps:'8-10'},{name:'Overhead Press',sets:3,reps:'8-10'},{name:'Core Circuit',sets:3,reps:'45s',isTime:true}]},
      {id:'day2',title:'EXPLOSIVE',subtitle:'Tuesday',exercises:[{name:'Power Clean',sets:4,reps:'3-5'},{name:'Box Jumps',sets:4,reps:'5'},{name:'Trap Bar Deadlift',sets:4,reps:'5'},{name:'Plyo Push-Ups',sets:3,reps:'8'},{name:'Broad Jumps',sets:3,reps:'5'}]},
      {id:'day3',title:'MOVEMENT',subtitle:'Thursday',exercises:[{name:'Front Squat',sets:3,reps:'6-8'},{name:'Single-Leg RDL',sets:3,reps:'8/leg'},{name:'Lateral Bounds',sets:4,reps:'6/side'},{name:'Shuttle Runs',sets:6,reps:'20m'},{name:'Copenhagen Plank',sets:3,reps:'20s/side',isTime:true}]},
      {id:'day4',title:'ENDURANCE',subtitle:'Friday',exercises:[{name:'Sled Push',sets:4,reps:'30m'},{name:'KB Swings',sets:4,reps:'20'},{name:'Rowing',sets:4,reps:'500m'},{name:'Burpees',sets:3,reps:'12'},{name:'Farmer Walks',sets:3,reps:'40m'}]}]}
  ]
};
const SHARED_PROGRAMS=[
  {key:'fb_abc',name:'Full Body ABC',desc:'3-day full body — strength & hypertrophy',icon:'🅰️',days:[
    {id:'day1',title:'WORKOUT A',subtitle:'Full Body — Compound Focus',notes:'Rest: 2-3 min for compounds, 60-90 sec for accessories. Warm up with 5-10 min cardio + dynamic stretching.',exercises:[
      {name:'Squats (Barbell or Goblet)',sets:4,reps:'4-8',notes:'Push to near failure; 2-3 min rest'},
      {name:'Bench Press (Barbell/Dumbbell)',sets:4,reps:'4-8',notes:'Warm-up sets first'},
      {name:'Bent-Over Rows (Barbell/Dumbbell)',sets:3,reps:'4-8',notes:'Focus on form'},
      {name:'Overhead Press (Dumbbell/Machine)',sets:3,reps:'4-8',notes:'Seated if possible'},
      {name:'Romanian Deadlifts',sets:3,reps:'4-8',notes:'Controlled descent'},
      {name:'Plank',sets:3,reps:'20-30s',isTime:true,notes:'If time allows'}
    ]},
    {id:'day2',title:'WORKOUT B',subtitle:'Full Body — Posterior Chain',notes:'Rest: 60-90 sec between sets for hypertrophy, 2-3 min for main compound lifts.',exercises:[
      {name:'Romanian Deadlifts',sets:4,reps:'4-8',notes:'Replacement for deadlifts'},
      {name:'Incline Press (Dumbbell)',sets:4,reps:'4-8',notes:'Slight incline'},
      {name:'Pull-Ups or Lat Pulldowns',sets:3,reps:'4-8',notes:'Assisted if needed'},
      {name:'Leg Extensions',sets:3,reps:'4-8',notes:'Alternate legs if lunges'},
      {name:'Tricep Extensions',sets:3,reps:'4-8',notes:'Assisted dips alternative'},
      {name:'Leg Raises (Optional Core)',sets:3,reps:'8-12',notes:'Hanging or lying'}
    ]},
    {id:'day3',title:'WORKOUT C',subtitle:'Full Body — Compound + Core',notes:'Rest: 60-90 sec between sets for hypertrophy, 2-3 min for main compound lifts. Always warm up with 5-10 min cardio + dynamic stretching.',exercises:[
      {name:'Front Squats (Barbell or Dumbbell)',sets:4,reps:'4-8',notes:'Variation for emphasis'},
      {name:'Dumbbell Bench Press',sets:4,reps:'4-8',notes:'Flat or slight incline'},
      {name:'Seated Rows (Cable or Machine)',sets:3,reps:'4-8',notes:'Squeeze at top'},
      {name:'Arnold Press (Dumbbell)',sets:3,reps:'4-8',notes:'Rotational movement'},
      {name:'Good Mornings or Hamstring Curls',sets:3,reps:'4-8',notes:'Light weight for form'},
      {name:'Bicycle Crunches (Optional Core)',sets:3,reps:'10-15/side',notes:'Alternate sides'}
    ]}
  ]}
];
// Append shared programs to all classes
Object.keys(CLASS_PROGRAMS).forEach(k=>CLASS_PROGRAMS[k]=[...CLASS_PROGRAMS[k],...SHARED_PROGRAMS]);
const UNIVERSAL_MISSIONS=[
  {id:'water_8',icon:'💧',name:'Hydrate',desc:'Drink 8 glasses of water',xp:15},
  {id:'protein',icon:'🥩',name:'Protein Goal',desc:'Hit your protein target',xp:15},
  {id:'sleep_7',icon:'😴',name:'Recovery',desc:'Get 7+ hours of sleep',xp:15},
  {id:'stretch',icon:'🧘',name:'Limber Up',desc:'5 min of stretching',xp:10},
  {id:'veggies',icon:'🥗',name:'Eat Your Greens',desc:'3+ servings of vegetables',xp:10},
  {id:'no_junk',icon:'🚫',name:'Clean Eater',desc:'No junk food today',xp:15},
  {id:'read_15',icon:'📖',name:'Brain Gains',desc:'Read for 15 minutes',xp:10},
  {id:'stairs',icon:'🪜',name:'Elevate',desc:'Take the stairs all day',xp:10},
  {id:'cook',icon:'🍳',name:'Chef Mode',desc:'Cook a meal from scratch',xp:10},
  {id:'no_sugar',icon:'💦',name:'Sugar Free',desc:'No sugary drinks today',xp:10},
  {id:'gratitude',icon:'🙏',name:'Mindset',desc:'Write 3 things you\'re grateful for',xp:10},
  {id:'walk_15',icon:'🌳',name:'Fresh Air',desc:'15-min outdoor walk',xp:10},
  {id:'posture',icon:'🧍',name:'Stand Tall',desc:'Focus on posture all day',xp:10},
  {id:'meal_prep',icon:'🥡',name:'Prep Master',desc:'Meal prep for tomorrow',xp:15},
  {id:'no_phone',icon:'📵',name:'Unplug',desc:'No phone 30 min before bed',xp:10},
  {id:'steps_10k',icon:'🚶',name:'Step It Up',desc:'Walk 10,000 steps',xp:20},
  {id:'abs_5min',icon:'🔥',name:'Core Blast',desc:'5-min ab routine',xp:10},
  // New universal missions
  {id:'cold_shower',icon:'🥶',name:'Cold Plunge',desc:'2-min cold shower or ice bath',xp:15},
  {id:'meditate',icon:'🧠',name:'Meditate',desc:'5 min of meditation or breathwork',xp:10},
  {id:'pr_hunt',icon:'🎯',name:'PR Hunt',desc:'Add weight or reps over last session on any lift',xp:20},
  {id:'call_friend',icon:'📞',name:'Connect',desc:'Call or message a friend/family member',xp:10},
  {id:'tech_detox',icon:'🚫',name:'Tech Detox',desc:'1 hour with phone off',xp:15},
  {id:'journal',icon:'📓',name:'Journal',desc:'Write for 5 minutes',xp:10},
  {id:'cook_social',icon:'👨‍🍳',name:'Break Bread',desc:'Cook and eat a meal with family/friends',xp:15},
  {id:'no_alcohol',icon:'🚱',name:'Dry Day',desc:'No alcohol today',xp:15},
  {id:'nap',icon:'💤',name:'Power Nap',desc:'20-30 min nap',xp:10},
  {id:'gallon',icon:'🚰',name:'Gallon Challenge',desc:'Drink a full gallon of water',xp:20},
  {id:'sunlight',icon:'☀️',name:'Sunshine',desc:'10+ min of direct sunlight',xp:10},
  {id:'stretch_long',icon:'🤸',name:'Deep Stretch',desc:'15+ min mobility/yoga session',xp:15}
];
const CLASS_MISSIONS={
  Powerlifter:[
    {id:'pl_heavy_single',icon:'🏋️',name:'Heavy Single',desc:'Work up to a heavy single on any compound',xp:25},
    {id:'pl_pause_reps',icon:'⏸️',name:'Pause Reps',desc:'3 sets of paused reps on squat, bench, or deadlift',xp:20},
    {id:'pl_pr_attempt',icon:'📈',name:'PR Attempt',desc:'Attempt a new PR on any lift',xp:30},
    {id:'pl_mobility',icon:'🧘',name:'Squat Mobility',desc:'10 min hip & ankle mobility work',xp:15},
    {id:'pl_accessories',icon:'🔧',name:'Weak Point Work',desc:'Extra accessory work on your weakest lift',xp:15},
    {id:'pl_tempo',icon:'⏱️',name:'Tempo Work',desc:'3 sets with 3-sec eccentrics on a compound',xp:20},
    {id:'pl_belt_squat',icon:'🦵',name:'Volume Legs',desc:'100 total reps of leg work (any exercise)',xp:20},
    {id:'pl_grip',icon:'✊',name:'Grip Training',desc:'5 min of grip/forearm work',xp:10},
    {id:'pl_walkout',icon:'🚶',name:'Heavy Walkout',desc:'Unrack and hold 100%+ of your squat max',xp:15},
    {id:'pl_cardio',icon:'🏃',name:'Active Recovery',desc:'20 min light cardio (walk, bike, swim)',xp:15}
  ],
  Bodybuilder:[
    {id:'bb_pump',icon:'💪',name:'Pump Finisher',desc:'100-rep burnout set on any muscle group',xp:20},
    {id:'bb_posing',icon:'🪞',name:'Posing Practice',desc:'10 min practicing poses',xp:15},
    {id:'bb_slow_ecc',icon:'⏬',name:'Slow Eccentrics',desc:'4-sec negatives on every set this session',xp:25},
    {id:'bb_dropsets',icon:'📉',name:'Drop Set City',desc:'3 exercises with drop sets today',xp:20},
    {id:'bb_mmc',icon:'🧠',name:'Mind-Muscle',desc:'One exercise with eyes closed, pure feel',xp:15},
    {id:'bb_supersets',icon:'⚡',name:'Superset Session',desc:'Pair 3+ exercises as supersets',xp:20},
    {id:'bb_calves',icon:'🦵',name:'Calf Priority',desc:'4 sets of calves (they need it)',xp:10},
    {id:'bb_rear_delts',icon:'🎯',name:'Rear Delt Work',desc:'3 sets of rear delt isolation',xp:10},
    {id:'bb_cardio',icon:'🚶',name:'Incline Walk',desc:'20 min incline treadmill walk',xp:15},
    {id:'bb_flex',icon:'💪',name:'Progress Photo',desc:'Take a progress photo for comparison',xp:10}
  ],
  Strongman:[
    {id:'sm_carry',icon:'🧱',name:'Loaded Carry',desc:'Farmer walks or sandbag carry — 4 sets',xp:25},
    {id:'sm_conditioning',icon:'🫁',name:'Conditioning',desc:'10-min EMOM or Tabata circuit',xp:25},
    {id:'sm_grip',icon:'✊',name:'Grip Work',desc:'Dead hangs, plate pinches, or fat grips',xp:15},
    {id:'sm_events',icon:'🏟️',name:'Event Practice',desc:'Practice a strongman event (tire, stone, sled)',xp:25},
    {id:'sm_sled',icon:'🛷',name:'Sled Work',desc:'Sled push or drag — 6 rounds',xp:20},
    {id:'sm_overhead',icon:'🏋️',name:'Overhead Volume',desc:'50 total overhead press reps',xp:20},
    {id:'sm_core',icon:'🔥',name:'Braced Core',desc:'Heavy carries + planks — brace like competition',xp:15},
    {id:'sm_cardio',icon:'🚣',name:'Row or Bike',desc:'15 min on rower or assault bike',xp:15},
    {id:'sm_stones',icon:'🪨',name:'Atlas Stone Work',desc:'Stone loads or heavy ball slams',xp:20},
    {id:'sm_yoke',icon:'🏗️',name:'Yoke Walk',desc:'Yoke or heavy barbell walk — 4 sets',xp:20}
  ],
  Athlete:[
    {id:'ath_sprints',icon:'🏃',name:'Sprint Intervals',desc:'6-8 sprints, 30 sec on / 60 sec off',xp:25},
    {id:'ath_agility',icon:'🔀',name:'Agility Drill',desc:'Ladder, cone, or shuttle drill — 10 min',xp:20},
    {id:'ath_sport',icon:'🏆',name:'Sport Practice',desc:'30+ min of sport-specific practice',xp:25},
    {id:'ath_plyo',icon:'💥',name:'Plyometrics',desc:'Box jumps, bounds, or depth jumps — 4 sets',xp:20},
    {id:'ath_footwork',icon:'👟',name:'Footwork Drill',desc:'10 min footwork or coordination drill',xp:15},
    {id:'ath_conditioning',icon:'🫁',name:'Game Conditioning',desc:'Sport-simulated conditioning (intervals at game pace)',xp:25},
    {id:'ath_flexibility',icon:'🧘',name:'Dynamic Stretch',desc:'15 min dynamic stretching routine',xp:15},
    {id:'ath_jump',icon:'🦘',name:'Vertical Jump',desc:'Test or train your vertical — 20 max jumps',xp:15},
    {id:'ath_reaction',icon:'⚡',name:'Reaction Drill',desc:'Reaction ball, partner drill, or visual cue work',xp:15},
    {id:'ath_cardio',icon:'🏃',name:'Tempo Run',desc:'20-min steady-state run at moderate pace',xp:20}
  ]
};
// Backwards compat — flat pool for any edge cases
const DAILY_MISSION_POOL=UNIVERSAL_MISSIONS;
const ACHIEVEMENTS=[
  // ── Getting Started (10-25 XP) ──
  {id:'first_workout',icon:'🎯',name:'First Blood',desc:'Complete first workout',xp:25},
  {id:'tour_done',icon:'🗺️',name:'System Initiated',desc:'Complete the onboarding tour',xp:10},
  {id:'customize',icon:'🔧',name:'My Way',desc:'Customize an exercise',xp:10},
  {id:'set_bio',icon:'📝',name:'Identity',desc:'Set your bio',xp:10},
  {id:'set_pic',icon:'📸',name:'Face Reveal',desc:'Upload a profile picture',xp:10},
  {id:'set_prs',icon:'📊',name:'Know Your Numbers',desc:'Record all 4 PR lifts',xp:15},
  // ── Workout Milestones (15-100 XP) ──
  {id:'workouts_10',icon:'💪',name:'Dedicated',desc:'Log 10 workouts',xp:25},
  {id:'workouts_25',icon:'🔥',name:'On Fire',desc:'Log 25 workouts',xp:40},
  {id:'workouts_50',icon:'⚡',name:'Unstoppable',desc:'Log 50 workouts',xp:50},
  {id:'workouts_100',icon:'👑',name:'Centurion',desc:'Log 100 workouts',xp:75},
  {id:'workouts_200',icon:'💎',name:'Diamond Grind',desc:'Log 200 workouts',xp:75},
  {id:'workouts_300',icon:'🏛️',name:'Legendary',desc:'Log 300 workouts',xp:100},
  {id:'workouts_500',icon:'🌌',name:'Mythic',desc:'Log 500 workouts',xp:100},
  // ── Weekly Streaks (15-100 XP) ──
  {id:'wk_streak_2',icon:'📅',name:'Two Weeks',desc:'2-week training streak',xp:15},
  {id:'wk_streak_4',icon:'🔥',name:'Month Strong',desc:'4-week streak',xp:25},
  {id:'wk_streak_8',icon:'💪',name:'Two Months',desc:'8-week streak',xp:40},
  {id:'wk_streak_12',icon:'🗓️',name:'Iron Discipline',desc:'12-week streak',xp:50},
  {id:'wk_streak_26',icon:'🏆',name:'Half Year',desc:'26-week streak',xp:75},
  {id:'wk_streak_52',icon:'👑',name:'Unbreakable',desc:'52-week streak',xp:100},
  // ── Perfect Weeks ──
  {id:'full_week',icon:'✅',name:'Perfect Week',desc:'All sessions in one week',xp:25},
  {id:'full_week_5',icon:'🏅',name:'Consistency King',desc:'5 perfect weeks',xp:40},
  {id:'full_week_10',icon:'💪',name:'Perfect Ten',desc:'10 perfect weeks',xp:50},
  {id:'full_week_20',icon:'🗡️',name:'Relentless',desc:'20 perfect weeks',xp:75},
  // ── Lifting ──
  {id:'early_bird',icon:'🌅',name:'Early Bird',desc:'Log before 7 AM',xp:15},
  {id:'night_owl',icon:'🌙',name:'Night Owl',desc:'Log after 9 PM',xp:15},
  {id:'midnight',icon:'🕛',name:'Midnight Grind',desc:'Log between 12-4 AM',xp:15},
  {id:'all_sets_done',icon:'💯',name:'No Excuses',desc:'Every set checked',xp:20},
  {id:'heavy_day',icon:'🦾',name:'Heavy Hitter',desc:'200+ lbs logged',xp:20},
  {id:'monster_lift',icon:'🏔️',name:'Mountain Mover',desc:'315+ lbs logged',xp:30},
  {id:'titan_lift',icon:'⚔️',name:'Titan Strength',desc:'405+ lbs logged',xp:50},
  {id:'heavy_500',icon:'🌋',name:'Volcanic Force',desc:'500+ lbs logged',xp:75},
  {id:'variety',icon:'🎨',name:'Well Rounded',desc:'All workout days logged',xp:20},
  {id:'weekend_warrior',icon:'🌅',name:'Weekend Warrior',desc:'Log on Sat & Sun same week',xp:15},
  {id:'pr_breaker',icon:'📈',name:'PR Breaker',desc:'Beat a logged weight',xp:25},
  // ── Social ──
  {id:'add_friend',icon:'🤝',name:'Stronger Together',desc:'Add a friend',xp:15},
  {id:'friends_5',icon:'👥',name:'Squad Goals',desc:'Add 5 friends',xp:25},
  {id:'friends_10',icon:'🎯',name:'Inner Circle',desc:'Add 10 friends',xp:40},
  {id:'chat_first',icon:'💬',name:'Connected',desc:'Send first message',xp:10},
  {id:'chat_10',icon:'💬',name:'Chatty',desc:'Send 10 messages',xp:15},
  // ── Missions ──
  {id:'missions_3',icon:'📋',name:'Mission Ready',desc:'3 missions in one day',xp:10},
  {id:'missions_all',icon:'🌟',name:'Mission Complete',desc:'All missions in one day',xp:20},
  {id:'missions_total_25',icon:'🎖️',name:'Mission Grinder',desc:'Complete 25 total missions',xp:25},
  {id:'missions_total_100',icon:'🎖️',name:'Mission Veteran',desc:'Complete 100 total missions',xp:50},
  {id:'mission_streak_7',icon:'🎖️',name:'Mission Master',desc:'All missions 7 days straight',xp:40},
  {id:'missions_streak_14',icon:'⚡',name:'Mission Legend',desc:'All missions 14 days straight',xp:50},
  {id:'event_first',icon:'🎪',name:'Lucky Day',desc:'Complete a random event mission',xp:15},
  {id:'event_5',icon:'🎪',name:'Fortune Hunter',desc:'Complete 5 event missions',xp:25},
  // ── Nutrition ──
  {id:'food_log_1',icon:'🍽️',name:'Fuel Up',desc:'Log your first meal',xp:10},
  {id:'food_log_7',icon:'📝',name:'Nutrition Tracker',desc:'Log food 7 days',xp:20},
  {id:'food_log_14',icon:'📝',name:'Two Weeks Tracking',desc:'Log food 14 days',xp:30},
  {id:'food_log_30',icon:'📊',name:'Nutrition Master',desc:'Log food 30 days',xp:50},
  {id:'food_log_60',icon:'🥇',name:'Nutrition Elite',desc:'Log food 60 days',xp:75},
  {id:'scan_1',icon:'📸',name:'Scanner',desc:'Scan your first barcode',xp:10},
  {id:'scan_5',icon:'📸',name:'Barcode Pro',desc:'Scan 5 barcodes',xp:15},
  {id:'all_meals',icon:'🍽️',name:'Full Day',desc:'Log food in every meal slot',xp:15},
  {id:'protein_hit',icon:'🥩',name:'Protein Target',desc:'Hit daily protein target',xp:15},
  // ── Rank (0 XP) ──
  {id:'rank_d',icon:'🟢',name:'D-Rank Hunter',desc:'Reach D-Rank',xp:0},
  {id:'rank_c',icon:'🔵',name:'C-Rank Hunter',desc:'Reach C-Rank',xp:0},
  {id:'rank_b',icon:'🟣',name:'Passed the Iron Gate',desc:'B-Rank achieved',xp:0},
  {id:'rank_a',icon:'🟠',name:'Survived the Gauntlet',desc:'A-Rank achieved',xp:0},
  {id:'rank_s',icon:'🌟',name:'Awakened',desc:'S-Rank',xp:0},
  // ── XP Milestones (0 XP) ──
  {id:'xp_1k',icon:'⭐',name:'1K Club',desc:'Reach 1,000 XP',xp:0},
  {id:'xp_5k',icon:'⭐',name:'5K Club',desc:'Reach 5,000 XP',xp:0},
  {id:'xp_10k',icon:'🌟',name:'10K Club',desc:'Reach 10,000 XP',xp:0},
  // ── Cardio / Activity ──
  {id:'cardio_first',icon:'🏃',name:'Active Life',desc:'Log your first cardio/activity',xp:10},
  {id:'cardio_5',icon:'🏃',name:'Cardio Regular',desc:'Log 5 activities',xp:20},
  {id:'cardio_20',icon:'🏃',name:'Cardio Machine',desc:'Log 20 activities',xp:40},
  // ── Secret Achievements ──
  {id:'secret_founder',icon:'🔑',name:'Founder\'s Circle',desc:'Found by those who look closely...',xp:50,secret:true},
  {id:'secret_5am',icon:'🌑',name:'5AM Club',desc:'Log a workout at exactly 5 AM',xp:25,secret:true},
  {id:'secret_404',icon:'👻',name:'404 Not Found',desc:'Reach exactly 404 XP',xp:25,secret:true},
  {id:'secret_palindrome',icon:'🪞',name:'Mirror',desc:'Log on a palindrome date',xp:25,secret:true},
  {id:'secret_lucky7',icon:'🎰',name:'Lucky 7s',desc:'7 workouts, 7-week streak, 7 friends',xp:50,secret:true},
  {id:'secret_100pct',icon:'💯',name:'Completionist',desc:'Unlock 50 achievements',xp:75,secret:true},
  {id:'secret_night_shift',icon:'🦇',name:'Night Shift',desc:'Log 5 workouts between midnight and 5 AM',xp:40,secret:true},
  {id:'secret_og',icon:'👑',name:'OG Hunter',desc:'Account created before May 2026',xp:50,secret:true},
  // ── Rest & Recovery ──
  {id:'rest_first',icon:'😴',name:'Self-Aware',desc:'Log your first rest day',xp:10},
  {id:'rest_5',icon:'🛏️',name:'Recovery Mindset',desc:'Log 5 rest days',xp:20},
  {id:'recovery_pro',icon:'🧘',name:'Recovery Pro',desc:'Log 20 rest days',xp:40},
  {id:'active_rest_10',icon:'🚶',name:'Never Stops Moving',desc:'Log 10 active rest days',xp:25},
  // ── Weekly Check-ins ──
  {id:'first_weighin',icon:'📏',name:'Baseline',desc:'Log your first weekly check-in',xp:15},
  {id:'weighin_4',icon:'📊',name:'One Month In',desc:'4 weekly check-ins',xp:30},
  {id:'weighin_12',icon:'📈',name:'Quarter Tracker',desc:'12 weekly check-ins',xp:50},
  {id:'weighin_26',icon:'🏆',name:'Half-Year Disciplined',desc:'26 weekly check-ins',xp:75},
  // ── Trainer ──
  {id:'trainer_connected',icon:'👨‍🏫',name:'Coached Up',desc:'Connect with a trainer',xp:25},
  {id:'trainer_first_client',icon:'🧑‍🏫',name:'Mentor',desc:'Onboard your first client (trainers)',xp:50},
  // ── Class-Specific: Powerlifter ──
  {id:'pl_1000_club',icon:'🏛️',name:'1000 Club',desc:'Bench + Squat + Deadlift PRs ≥ 1000 lbs',xp:100},
  {id:'pl_pr_month',icon:'📈',name:'PR Machine',desc:'Beat a PR 5 times in one month',xp:50},
  {id:'pl_bench_100',icon:'💪',name:'Bench Veteran',desc:'Log bench press 100 times',xp:40},
  {id:'pl_squat_100',icon:'🦵',name:'Squat Veteran',desc:'Log squats 100 times',xp:40},
  {id:'pl_dl_100',icon:'⚡',name:'Deadlift Veteran',desc:'Log deadlifts 100 times',xp:40},
  // ── Class-Specific: Bodybuilder ──
  {id:'bb_volume_king',icon:'📊',name:'Volume King',desc:'Log 1000+ total reps in one session',xp:50},
  {id:'bb_pump_week',icon:'🔥',name:'Pump Week',desc:'Train 6 sessions in 7 days',xp:40},
  {id:'bb_symmetry',icon:'⚖️',name:'Symmetry',desc:'Hit all major muscle groups in one week',xp:30},
  {id:'bb_100_session',icon:'💎',name:'100 Sessions',desc:'Log 100 bodybuilder sessions',xp:50},
  // ── Class-Specific: Strongman ──
  {id:'sm_odd_object',icon:'🪨',name:'Odd Object',desc:'Log 5 different carry exercises',xp:30},
  {id:'sm_event_ready',icon:'🏟️',name:'Event Ready',desc:'Hit all 4 Strongman day types in one week',xp:50},
  {id:'sm_grip_master',icon:'✊',name:'Grip Master',desc:'Complete grip mission 20 times',xp:40},
  // ── Class-Specific: Athlete ──
  {id:'ath_sprint_king',icon:'💨',name:'Sprint King',desc:'30 sprint training sessions',xp:40},
  {id:'ath_court_time',icon:'🏆',name:'Court Time',desc:'30 sport-specific sessions',xp:40},
  {id:'ath_jumper',icon:'🦘',name:'Aerial',desc:'20 plyometric sessions',xp:30},
  // ── Goal-Based ──
  {id:'goal_5down',icon:'📉',name:'5 Down',desc:'Lose 5 lbs (via check-ins)',xp:50},
  {id:'goal_10down',icon:'⬇️',name:'10 Down',desc:'Lose 10 lbs',xp:75},
  {id:'goal_5up',icon:'📈',name:'5 Up',desc:'Gain 5 lbs with a PR improvement',xp:50},
  {id:'goal_consistent_cut',icon:'🎯',name:'Consistent Cut',desc:'4 weeks of consecutive check-ins during cut',xp:40},
  {id:'goal_body_recomp',icon:'🔄',name:'Recomp Real',desc:'8 weeks of recomp tracking',xp:60},
  // ── Behavioral / Hard ──
  {id:'dawn_patrol',icon:'🌅',name:'Dawn Patrol',desc:'10 workouts before 6 AM',xp:40},
  {id:'twice_day',icon:'⚡',name:'Twice the Grind',desc:'Log 2 workouts in one day, 3 times',xp:30},
  {id:'perfectionist',icon:'💎',name:'Perfectionist',desc:'10 consecutive perfect weeks',xp:75},
  {id:'same_time',icon:'⏰',name:'Clockwork',desc:'Log at same time of day 14 days straight',xp:40},
  {id:'travel_grind',icon:'✈️',name:'No Excuses',desc:'Log while tagged as traveling',xp:30},
  // ── More Nutrition ──
  {id:'protein_streak_7',icon:'🥩',name:'Protein Week',desc:'Hit protein target 7 days in a row',xp:30},
  {id:'protein_streak_30',icon:'🥩',name:'Protein Month',desc:'Hit protein target 30 days in a row',xp:60,secret:true},
  {id:'macro_master',icon:'🎯',name:'Macro Master',desc:'Hit all 3 macros (±10%) for 7 days',xp:40},
  // ── More Social ──
  {id:'message_100',icon:'💬',name:'Always Chatting',desc:'Send 100 messages',xp:30},
  {id:'help_friend',icon:'🤝',name:'Accountability Partner',desc:'Both you + a friend log same day, 10 times',xp:30},
  // ── More Secrets ──
  {id:'secret_3am',icon:'🕒',name:'Gym Ghost',desc:'Log at 3:33 AM',xp:40,secret:true},
  {id:'secret_7days',icon:'📆',name:'Perfect Attendance',desc:'Log every day of a full calendar week (Sun-Sat)',xp:50,secret:true},
  {id:'secret_no_miss',icon:'🔒',name:'Never Missed',desc:'100 days without a missed week',xp:100,secret:true},
  {id:'secret_bowler',icon:'🎳',name:'Strike',desc:'Log bowling as an activity',xp:20,secret:true},
  // ── Progress Photos ──
  {id:'progress_photo_1',icon:'📸',name:'Before Shot',desc:'Take your first progress photo',xp:10},
  {id:'progress_photo_4',icon:'📸',name:'Visible Progress',desc:'4 progress photos taken',xp:20},
  {id:'progress_photo_12',icon:'📸',name:'Year in Review',desc:'12 progress photos taken',xp:40},
  // ── Pokes ──
  {id:'poke_first',icon:'👋',name:'Poke Buddy',desc:'Send your first poke to a friend',xp:10},
  {id:'poke_streak_3',icon:'🔥',name:'Back and Forth',desc:'3-day poke streak with a friend',xp:15},
  {id:'poke_streak_7',icon:'🔥',name:'Dedicated Poker',desc:'7-day poke streak with a friend',xp:30},
  {id:'poke_streak_30',icon:'🔥',name:'Poke Legend',desc:'30-day poke streak with a friend',xp:75},
];
// ═══════════ COD-STYLE PROGRESSION TRACKS ═══════════
const PROGRESSION_TRACKS={
  Powerlifter:[
    {id:'pl_t1',name:'Iron Foundation',icon:'🔩',desc:'Establish your base',tasks:[
      {id:'pl_t1_1',desc:'Log 5 compound lift sessions',check:'workouts',target:5,xp:15},
      {id:'pl_t1_2',desc:'Hit 135 lbs on any lift',check:'maxlift',target:135,xp:15},
      {id:'pl_t1_3',desc:'Complete all program days in one week',check:'full_weeks',target:1,xp:20}]},
    {id:'pl_t2',name:'Strength Protocol',icon:'🔗',desc:'Build real strength',requires:'pl_t1',tasks:[
      {id:'pl_t2_1',desc:'Log 20 sessions',check:'workouts',target:20,xp:20},
      {id:'pl_t2_2',desc:'Hit 225 lbs on any lift',check:'maxlift',target:225,xp:25},
      {id:'pl_t2_3',desc:'4-week training streak',check:'wk_streak',target:4,xp:25}]},
    {id:'pl_t3',name:'Iron Mastery',icon:'⚔️',desc:'Enter the elite',requires:'pl_t2',tasks:[
      {id:'pl_t3_1',desc:'Log 50 sessions',check:'workouts',target:50,xp:30},
      {id:'pl_t3_2',desc:'Hit 315 lbs on any lift',check:'maxlift',target:315,xp:40},
      {id:'pl_t3_3',desc:'10 perfect weeks',check:'full_weeks',target:10,xp:50}]}
  ],
  Bodybuilder:[
    {id:'bb_t1',name:'Volume I',icon:'💪',desc:'Learn the pump',tasks:[
      {id:'bb_t1_1',desc:'Log 5 sessions',check:'workouts',target:5,xp:15},
      {id:'bb_t1_2',desc:'Complete all program days in one week',check:'full_weeks',target:1,xp:15},
      {id:'bb_t1_3',desc:'Complete 5 class missions',check:'class_missions',target:5,xp:20}]},
    {id:'bb_t2',name:'Volume II',icon:'🔥',desc:'Chase the pump',requires:'bb_t1',tasks:[
      {id:'bb_t2_1',desc:'Log 25 sessions',check:'workouts',target:25,xp:20},
      {id:'bb_t2_2',desc:'4-week training streak',check:'wk_streak',target:4,xp:25},
      {id:'bb_t2_3',desc:'Complete 15 class missions',check:'class_missions',target:15,xp:25}]},
    {id:'bb_t3',name:'Aesthetic Elite',icon:'🏆',desc:'Sculpted physique',requires:'bb_t2',tasks:[
      {id:'bb_t3_1',desc:'Log 75 sessions',check:'workouts',target:75,xp:30},
      {id:'bb_t3_2',desc:'12-week training streak',check:'wk_streak',target:12,xp:40},
      {id:'bb_t3_3',desc:'Complete 40 class missions',check:'class_missions',target:40,xp:50}]}
  ],
  Strongman:[
    {id:'sm_t1',name:'Raw Power',icon:'🪨',desc:'Build the foundation',tasks:[
      {id:'sm_t1_1',desc:'Log 5 sessions',check:'workouts',target:5,xp:15},
      {id:'sm_t1_2',desc:'Hit 200 lbs on any lift',check:'maxlift',target:200,xp:15},
      {id:'sm_t1_3',desc:'Complete 5 class missions',check:'class_missions',target:5,xp:20}]},
    {id:'sm_t2',name:'Brute Force',icon:'⚡',desc:'Unleash the beast',requires:'sm_t1',tasks:[
      {id:'sm_t2_1',desc:'Log 25 sessions',check:'workouts',target:25,xp:20},
      {id:'sm_t2_2',desc:'Hit 315 lbs on any lift',check:'maxlift',target:315,xp:25},
      {id:'sm_t2_3',desc:'4-week training streak',check:'wk_streak',target:4,xp:25}]},
    {id:'sm_t3',name:'Colossus',icon:'🏗️',desc:'Unbreakable',requires:'sm_t2',tasks:[
      {id:'sm_t3_1',desc:'Log 75 sessions',check:'workouts',target:75,xp:30},
      {id:'sm_t3_2',desc:'Hit 405 lbs on any lift',check:'maxlift',target:405,xp:40},
      {id:'sm_t3_3',desc:'12-week training streak',check:'wk_streak',target:12,xp:50}]}
  ],
  Athlete:[
    {id:'ath_t1',name:'Prospect',icon:'🏃',desc:'Enter the arena',tasks:[
      {id:'ath_t1_1',desc:'Log 5 sessions',check:'workouts',target:5,xp:15},
      {id:'ath_t1_2',desc:'Complete 5 class missions',check:'class_missions',target:5,xp:15},
      {id:'ath_t1_3',desc:'Complete all program days in one week',check:'full_weeks',target:1,xp:20}]},
    {id:'ath_t2',name:'Competitor',icon:'🏅',desc:'Sharpen your edge',requires:'ath_t1',tasks:[
      {id:'ath_t2_1',desc:'Log 25 sessions',check:'workouts',target:25,xp:20},
      {id:'ath_t2_2',desc:'4-week training streak',check:'wk_streak',target:4,xp:25},
      {id:'ath_t2_3',desc:'Complete 15 class missions',check:'class_missions',target:15,xp:25}]},
    {id:'ath_t3',name:'Apex Predator',icon:'👑',desc:'Top of the food chain',requires:'ath_t2',tasks:[
      {id:'ath_t3_1',desc:'Log 75 sessions',check:'workouts',target:75,xp:30},
      {id:'ath_t3_2',desc:'12-week training streak',check:'wk_streak',target:12,xp:40},
      {id:'ath_t3_3',desc:'Complete 40 class missions',check:'class_missions',target:40,xp:50}]}
  ]
};
// ═══════════ RANDOM EVENT MISSIONS ═══════════
const EVENT_MISSION_POOL=[
  {id:'evt_double',icon:'⚡',name:'DOUBLE DOWN',desc:'Log 2 separate workouts today',xp:40},
  {id:'evt_protein',icon:'🥩',name:'PROTEIN OVERLOAD',desc:'Hit 150% of your protein target',xp:35},
  {id:'evt_social',icon:'💬',name:'SOCIAL BUTTERFLY',desc:'Send 3 messages to friends',xp:25},
  {id:'evt_allmeals',icon:'🍽️',name:'EVERY BITE COUNTS',desc:'Log food in all meal slots',xp:30},
  {id:'evt_speedrun',icon:'⏱️',name:'SPEED RUN',desc:'Log a workout before 8 AM',xp:35},
  {id:'evt_heavy',icon:'🏋️',name:'HEAVY DAY',desc:'Log a set with 200+ lbs',xp:30},
  {id:'evt_volume',icon:'📊',name:'VOLUME CHECK',desc:'Log 20+ total sets in one workout',xp:35},
  {id:'evt_clean',icon:'🥗',name:'CLEAN SWEEP',desc:'No food over 500 cal in a single entry',xp:25},
  {id:'evt_streak_saver',icon:'🔥',name:'STREAK SAVER',desc:'Train today (any workout)',xp:20},
  {id:'evt_mission_rush',icon:'🎯',name:'MISSION RUSH',desc:'Complete all daily missions',xp:30},
  {id:'evt_midnight',icon:'🌙',name:'MIDNIGHT OIL',desc:'Log a workout after 10 PM',xp:30},
  {id:'evt_explore',icon:'🔍',name:'FOOD EXPLORER',desc:'Scan a new barcode today',xp:25},
  // New event missions
  {id:'evt_pr_day',icon:'🌟',name:'PR DAY',desc:'Beat a previous weight on any lift',xp:50},
  {id:'evt_bullseye',icon:'🎯',name:'BULLSEYE',desc:'Hit exact protein target (±5g)',xp:30},
  {id:'evt_double_move',icon:'🏃',name:'DOUBLE MOVE',desc:'Log a workout AND an activity today',xp:40},
  {id:'evt_early_grind',icon:'🕐',name:'EARLY GRIND',desc:'Train AND log breakfast before 10 AM',xp:35},
  {id:'evt_checkin',icon:'📏',name:'CHECK-IN',desc:'Log a weekly weight check-in',xp:25}
];
function getEventMission(dateStr){
  // Better hash for even distribution
  let h=0;for(let i=0;i<dateStr.length;i++){h=((h<<5)-h)+dateStr.charCodeAt(i);h=Math.imul(h,2654435761);h=h>>>0}
  if(h%100>=30)return null; // ~30% chance
  return EVENT_MISSION_POOL[(h>>>8)%EVENT_MISSION_POOL.length];
}
// ═══════════ XP MULTIPLIERS ═══════════
function getXpMultiplier(){
  const now=new Date(),dow=now.getDay(),dom=now.getDate();
  const surgeActive=(typeof userData!=='undefined'&&userData&&(userData.xpSurgeUntil||0)>Date.now());
  let base={mult:1,label:null};
  if(dom===1)base={mult:2,label:'🎉 FIRST OF THE MONTH — 2x XP'};
  else if(dow===0||dow===6)base={mult:1.5,label:'🔥 WEEKEND — 1.5x XP'};
  if(surgeActive){
    // Surge doesn't stack multiplicatively — take the better of the two, label both
    if(base.mult>=1.5)return{mult:base.mult,label:base.label+' · ⚡ SURGE'};
    return{mult:1.5,label:'⚡ XP SURGE — 1.5x XP'};
  }
  return base;
}

const GOALS=['Fat Loss','Muscle Gain','Build Strength','General Fitness','Athletic Performance','Body Recomp'];
const EXPERIENCE=['Beginner (< 1 year)','Intermediate (1-3 years)','Advanced (3+ years)','Elite (5+ years)'];
const ACTIVITY_LEVELS=[
  {id:'sedentary',name:'Sedentary',desc:'Desk job, little exercise',mult:1.2},
  {id:'light',name:'Lightly Active',desc:'Light exercise 1-3 days/wk',mult:1.375},
  {id:'moderate',name:'Moderately Active',desc:'Exercise 3-5 days/wk',mult:1.55},
  {id:'active',name:'Very Active',desc:'Hard exercise 6-7 days/wk',mult:1.725},
  {id:'extreme',name:'Extremely Active',desc:'Athlete / physical job + training',mult:1.9}
];
function getRank(xp){for(let i=RANKS.length-1;i>=0;i--)if(xp>=RANKS[i].min)return RANKS[i];return RANKS[0]}
function getNextRank(xp){for(let i=0;i<RANKS.length;i++)if(xp<RANKS[i].min)return RANKS[i];return null}
function genFriendCode(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let r='';for(let i=0;i<6;i++)r+=c[Math.floor(Math.random()*c.length)];return r}
function getDailyMissions(dateStr,cls){
  let seed=0;for(let i=0;i<dateStr.length;i++)seed=((seed<<5)-seed)+dateStr.charCodeAt(i);seed=Math.abs(seed);
  // Pick 3 universal + 2 class-specific (or 5 universal if no class)
  const uPool=[...UNIVERSAL_MISSIONS];const picked=[];
  const cPool=cls&&CLASS_MISSIONS[cls]?[...CLASS_MISSIONS[cls]]:[];
  const uCount=cPool.length?3:5;const cCount=cPool.length?2:0;
  for(let i=0;i<uCount&&uPool.length;i++){const idx=seed%uPool.length;picked.push(uPool.splice(idx,1)[0]);seed=Math.abs((seed*16807)%2147483647)}
  for(let i=0;i<cCount&&cPool.length;i++){const idx=seed%cPool.length;picked.push(cPool.splice(idx,1)[0]);seed=Math.abs((seed*16807)%2147483647)}
  return picked;
}
function getTodayStr(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

// ═══════════ EXERCISE LIBRARY ═══════════
const EXERCISE_LIBRARY=[
  // ── CHEST ──
  {name:'Barbell Bench Press',group:'Chest',tags:['compound','push'],reps:'6-10',cues:['Retract shoulder blades, arch slightly','Drive feet into floor, lower to mid-chest','Control the descent — 2 sec down, explosive up'],yt:'barbell+bench+press+form'},
  {name:'Incline Dumbbell Press',group:'Chest',tags:['compound','push'],reps:'8-12',cues:['30-45° incline — not too steep','Squeeze at the top, slow lowering phase','Dumbbells in line with upper chest'],yt:'incline+dumbbell+press+form+eugene+teo'},
  {name:'Dumbbell Floor Press',group:'Chest',tags:['compound','push'],reps:'8-12',cues:['Elbows touch floor for a brief pause','Joint-friendly chest builder','Great for lockout strength'],yt:'dumbbell+floor+press+form'},
  {name:'Cable Flyes',group:'Chest',tags:['isolation','push'],reps:'12-15',cues:['Slight bend in elbows throughout','Think "hugging a tree"','Squeeze hard at peak contraction'],yt:'cable+flyes+form+eugene+teo'},
  {name:'Push-Ups',group:'Chest',tags:['compound','bodyweight','push'],reps:'10-20',cues:['Hands shoulder-width, body in a straight line','Full range of motion — chest to floor','Squeeze chest at the top'],yt:'push+ups+proper+form'},
  {name:'Dips (Chest)',group:'Chest',tags:['compound','bodyweight','push'],reps:'8-12',cues:['Lean forward for chest emphasis','Lower until shoulders are below elbows','Add weight once bodyweight is easy'],yt:'chest+dips+form+eugene+teo'},
  // ── BACK ──
  {name:'Barbell Row',group:'Back',tags:['compound','pull'],reps:'6-10',cues:['Hinge at hips, flat back, ~45° torso angle','Pull to lower chest/upper abs','Squeeze shoulder blades at the top'],yt:'barbell+row+form+eugene+teo'},
  {name:'Pull-Ups',group:'Back',tags:['compound','bodyweight','pull'],reps:'5-12',cues:['Full dead hang at bottom, chin over bar at top','Initiate by depressing shoulder blades','Use bands for assistance if needed'],yt:'pull+ups+form+tutorial'},
  {name:'Lat Pulldown',group:'Back',tags:['compound','pull'],reps:'8-12',cues:['Slight lean back, pull to upper chest','Squeeze lats — think "elbows to pockets"','Full stretch at the top, control the return'],yt:'lat+pulldown+form+eugene+teo'},
  {name:'Seated Cable Row',group:'Back',tags:['compound','pull'],reps:'8-12',cues:['Chest up, pull to lower ribcage','Squeeze at peak for 1 sec','Don\'t lean too far forward or back'],yt:'seated+cable+row+form+eugene+teo'},
  {name:'Dumbbell Row',group:'Back',tags:['compound','pull'],reps:'8-12',cues:['Knee and hand on bench for support','Row to hip, not to chest','Control the negative — no swinging'],yt:'dumbbell+row+form'},
  {name:'Face Pulls',group:'Back',tags:['isolation','pull'],reps:'15-20',cues:['High cable, rope attachment','Pull to forehead, externally rotate','Great for posture and shoulder health'],yt:'face+pulls+form+jeff+nippard'},
  {name:'Chest-Supported Row',group:'Back',tags:['compound','pull'],reps:'8-12',cues:['Incline bench support removes low back stress','Great for strict pulling form','Squeeze at top, full stretch at bottom'],yt:'chest+supported+row+form+eugene+teo'},
  // ── SHOULDERS ──
  {name:'Overhead Press',group:'Shoulders',tags:['compound','push'],reps:'5-8',cues:['Bar starts at front rack position','Brace core hard, press straight up','Lockout overhead, head through the window'],yt:'overhead+press+form+eugene+teo'},
  {name:'Dumbbell Shoulder Press',group:'Shoulders',tags:['compound','push'],reps:'8-12',cues:['Seated or standing, dumbbells at shoulder height','Press up and slightly inward','Control the descent'],yt:'dumbbell+shoulder+press+form'},
  {name:'Arnold Press',group:'Shoulders',tags:['compound','push'],reps:'8-12',cues:['Start palms facing you, rotate as you press','Full rotational range of motion','Great for all three delt heads'],yt:'arnold+press+form+tutorial'},
  {name:'Lateral Raises',group:'Shoulders',tags:['isolation'],reps:'12-20',cues:['Slight bend in elbows, raise to shoulder height','Lead with elbows, not hands','Light weight — ego check this one'],yt:'lateral+raises+form+eugene+teo'},
  {name:'Rear Delt Fly',group:'Shoulders',tags:['isolation','pull'],reps:'12-15',cues:['Bent over or chest-supported','Think "pouring water" with pinkies up','Most neglected muscle — prioritize it'],yt:'rear+delt+fly+form'},
  // ── ARMS ──
  {name:'Barbell Curl',group:'Biceps',tags:['isolation'],reps:'8-12',cues:['Elbows pinned to sides','Full stretch at bottom, squeeze at top','Don\'t swing — reduce weight if needed'],yt:'barbell+curl+form'},
  {name:'Hammer Curls',group:'Biceps',tags:['isolation'],reps:'10-15',cues:['Neutral grip — thumbs up','Works brachialis for arm thickness','Alternate or simultaneous'],yt:'hammer+curls+form'},
  {name:'Incline Dumbbell Curl',group:'Biceps',tags:['isolation'],reps:'10-12',cues:['Incline bench puts bicep on stretch','Full range of motion is key','Lighter weight than standing curls'],yt:'incline+dumbbell+curl+form+eugene+teo'},
  {name:'Tricep Pushdowns',group:'Triceps',tags:['isolation','push'],reps:'10-15',cues:['Elbows locked at sides','Full extension at bottom, squeeze','Rope or bar attachment both work'],yt:'tricep+pushdowns+form'},
  {name:'Skull Crushers',group:'Triceps',tags:['isolation','push'],reps:'8-12',cues:['Lower to forehead or behind head','Elbows stay pointed at ceiling','EZ bar is easier on wrists'],yt:'skull+crushers+form'},
  {name:'Overhead Tricep Extension',group:'Triceps',tags:['isolation','push'],reps:'10-15',cues:['Cable or dumbbell behind head','Full stretch at bottom','Elbows close to ears'],yt:'overhead+tricep+extension+form'},
  // ── QUADS ──
  {name:'Barbell Back Squat',group:'Quads',tags:['compound'],reps:'4-8',cues:['Bar on upper traps, brace core hard','Break at hips and knees simultaneously','Drive through full foot, knees track toes'],yt:'barbell+squat+form+eugene+teo'},
  {name:'Front Squat',group:'Quads',tags:['compound'],reps:'6-10',cues:['Bar in front rack or cross-arm grip','Upright torso — more quad dominant','Elbows high throughout'],yt:'front+squat+form+eugene+teo'},
  {name:'Goblet Squat',group:'Quads',tags:['compound'],reps:'8-12',cues:['Hold dumbbell at chest level','Great for learning squat mechanics','Elbows between knees at bottom'],yt:'goblet+squat+form'},
  {name:'Leg Press',group:'Quads',tags:['compound'],reps:'8-15',cues:['Feet shoulder-width on platform','Full range — don\'t cut it short','Never lock knees at the top'],yt:'leg+press+form'},
  {name:'Bulgarian Split Squat',group:'Quads',tags:['compound','unilateral'],reps:'8-12/leg',cues:['Rear foot elevated on bench','Most of the weight on front leg','Great for fixing imbalances'],yt:'bulgarian+split+squat+form+eugene+teo'},
  {name:'Leg Extension',group:'Quads',tags:['isolation'],reps:'10-15',cues:['Full extension at top, squeeze quad','Control the negative','Good finisher for quad pump'],yt:'leg+extension+form'},
  // ── HAMSTRINGS & GLUTES ──
  {name:'Romanian Deadlift',group:'Hamstrings',tags:['compound','pull'],reps:'6-10',cues:['Hinge at hips, slight knee bend','Bar stays close to legs','Feel the stretch in hamstrings, squeeze glutes at top'],yt:'romanian+deadlift+form+eugene+teo'},
  {name:'Conventional Deadlift',group:'Hamstrings',tags:['compound','pull'],reps:'3-6',cues:['Bar over mid-foot, grip just outside knees','Brace core, push floor away','Lockout with glutes — don\'t hyperextend'],yt:'deadlift+form+eugene+teo'},
  {name:'Hip Thrust',group:'Glutes',tags:['compound'],reps:'8-12',cues:['Upper back on bench, bar across hips','Drive through heels, squeeze glutes hard at top','Chin tucked, ribs down'],yt:'hip+thrust+form+eugene+teo'},
  {name:'Leg Curl',group:'Hamstrings',tags:['isolation'],reps:'10-15',cues:['Lying or seated — both effective','Full stretch at bottom, curl all the way','Control the eccentric'],yt:'leg+curl+form'},
  {name:'Good Mornings',group:'Hamstrings',tags:['compound'],reps:'8-12',cues:['Bar on upper back, hinge at hips','Light weight — this is a stretch movement','Keep slight knee bend'],yt:'good+mornings+form'},
  // ── CORE ──
  {name:'Plank',group:'Core',tags:['isometric','bodyweight'],reps:'30-60s',cues:['Straight line from head to heels','Brace like someone\'s about to punch your gut','Don\'t let hips sag or pike up'],yt:'plank+proper+form'},
  {name:'Hanging Leg Raise',group:'Core',tags:['bodyweight'],reps:'10-15',cues:['Dead hang, raise legs to parallel','Posterior pelvic tilt at the top','Slow descent — no swinging'],yt:'hanging+leg+raise+form'},
  {name:'Cable Crunch',group:'Core',tags:['isolation'],reps:'12-15',cues:['Kneel facing cable, rope behind head','Crunch ribs toward hips','Exhale hard at peak contraction'],yt:'cable+crunch+form'},
  {name:'Ab Wheel Rollout',group:'Core',tags:['bodyweight'],reps:'8-12',cues:['Start on knees, extend as far as you can control','Brace hard — don\'t let low back sag','Build up to standing rollouts'],yt:'ab+wheel+rollout+form'},
  {name:'Russian Twist',group:'Core',tags:['bodyweight'],reps:'15-20/side',cues:['Lean back slightly, feet off ground','Rotate torso — not just arms','Add weight for more challenge'],yt:'russian+twist+form'},
  {name:'Bicycle Crunch',group:'Core',tags:['bodyweight'],reps:'15-20/side',cues:['Opposite elbow to knee','Fully extend the non-working leg','Slow and controlled — not a speed race'],yt:'bicycle+crunch+form'},
  // ── FULL BODY / COMPOUND ──
  {name:'Power Clean',group:'Full Body',tags:['compound','olympic'],reps:'3-5',cues:['Triple extension — hips, knees, ankles','Catch in front rack position','Learn with a coach if possible'],yt:'power+clean+form+tutorial'},
  {name:'Trap Bar Deadlift',group:'Full Body',tags:['compound'],reps:'5-8',cues:['Neutral grip, stand in center of trap bar','More quad-friendly than conventional','Great for athletes and beginners'],yt:'trap+bar+deadlift+form+eugene+teo'},
  {name:'Farmers Walk',group:'Full Body',tags:['compound','carry'],reps:'30-40m',cues:['Heavy dumbbells or farmer handles','Tall posture, engaged core, steady steps','Builds grip, core, traps, everything'],yt:'farmers+walk+form'},
  {name:'Kettlebell Swing',group:'Full Body',tags:['compound','conditioning'],reps:'15-20',cues:['Hinge — not a squat','Explosive hip snap drives the bell up','Arms are just along for the ride'],yt:'kettlebell+swing+form+eugene+teo'},
  {name:'Burpees',group:'Full Body',tags:['bodyweight','conditioning'],reps:'10-15',cues:['Chest to floor, explosive jump at top','Scale by removing the push-up or jump','Great for conditioning, terrible for fun'],yt:'burpees+proper+form'},
  // ── CALVES ──
  {name:'Standing Calf Raise',group:'Calves',tags:['isolation'],reps:'12-20',cues:['Full stretch at bottom, pause at top','Straight legs for gastrocnemius','Train calves more than you think'],yt:'standing+calf+raise+form'},
  {name:'Seated Calf Raise',group:'Calves',tags:['isolation'],reps:'12-20',cues:['Bent knee targets soleus muscle','Full range of motion — both directions','Slow eccentrics for growth'],yt:'seated+calf+raise+form'},
  // ── CONDITIONING ──
  {name:'Battle Ropes',group:'Conditioning',tags:['cardio'],reps:'30s',cues:['Alternating waves or slams','Keep core braced, slight squat stance','Full arm extension on each wave'],yt:'battle+ropes+workout'},
  {name:'Sled Push',group:'Conditioning',tags:['cardio','compound'],reps:'30-40m',cues:['Low body position, drive through legs','Arms locked out on handles','Scale weight for speed vs. strength'],yt:'sled+push+form'},
  {name:'Box Jumps',group:'Conditioning',tags:['plyometric'],reps:'5-8',cues:['Land softly with bent knees','Step down — don\'t jump down','Focus on explosive hip extension'],yt:'box+jumps+form+tutorial'},
  {name:'Sprint Intervals',group:'Conditioning',tags:['cardio'],reps:'30s on/60s off',cues:['6-8 rounds, full effort on sprints','Walk or light jog during rest','Warm up properly first'],yt:'sprint+interval+training'}
];
const LIBRARY_GROUPS=[...new Set(EXERCISE_LIBRARY.map(e=>e.group))];

// ═══════════ v1.15.0 CONTENT PACK ═══════════
// The Fable Set — legend-themed achievements
ACHIEVEMENTS.push(
  {id:'phoenix',icon:'🔥',name:'Phoenix',desc:'Rise from the ashes — return and train after 14+ days away',xp:30},
  {id:'twelve_labors',icon:'🏛️',name:'The Twelve Labors',desc:'Complete 12 event missions',xp:40},
  {id:'atlas_1m',icon:'🌍',name:'Atlas',desc:'Carry the world — 1,000,000 lbs lifetime volume',xp:75},
  {id:'sisyphus',icon:'⛰️',name:'Sisyphus',desc:'Log the same workout 25 times. The boulder awaits.',xp:30},
  {id:'david_goliath',icon:'🗿',name:'David & Goliath',desc:'Lift 2× your bodyweight on any set',xp:50},
  {id:'odyssey_10k',icon:'⛵',name:'Odyssey',desc:'10,000 total minutes in Session Mode',xp:60},
  {id:'the_bard',icon:'📜',name:'The Bard',desc:'Tell your story — add notes to 10 logged entries',xp:15},
  {id:'trial_legends',icon:'⚔️',name:'Trial of Legends',desc:'Conquer all three rank trials',xp:100},
  {id:'pantheon',icon:'👑',name:'Pantheon',desc:'Reach Level 100 in S-Rank. Ascend.',xp:150},
  {id:'achilles_heel',icon:'🦶',name:'Achilles',desc:'Train your one weakness — log a calf exercise',xp:20,secret:true},
  {id:'here_dragons',icon:'🐉',name:'Here Be Dragons',desc:'Log a workout in uncharted hours (3–4 AM)',xp:20,secret:true},
  {id:'fable_legend',icon:'✨',name:'Fable',desc:'Unlock 100 achievements. Your legend will be told.',xp:200,secret:true},
  // Volume Road
  {id:'vol_100k',icon:'🏋️',name:'Ton Up',desc:'100,000 lbs lifetime volume',xp:25},
  {id:'vol_500k',icon:'💪',name:'Half a Million',desc:'500,000 lbs lifetime volume',xp:50},
  // Session Mode
  {id:'timed_10',icon:'⏱️',name:'Clocked In',desc:'Finish 10 timed sessions',xp:15},
  {id:'timed_100',icon:'🕰️',name:'Century of Steel',desc:'Finish 100 timed sessions',xp:50},
  {id:'marathon_session',icon:'🏃',name:'Marathon Session',desc:'A single session of 90+ minutes',xp:20},
  {id:'efficient_killer',icon:'⚡',name:'Efficient Killer',desc:'Perfect day (all sets ✓) in under 45 minutes',xp:25},
  // Levels
  {id:'level_10_any',icon:'🪜',name:'Climbing',desc:'Reach Lv 10 in any rank',xp:10},
  {id:'s_rank_50',icon:'🏔️',name:'Halfway Peak',desc:'Reach Lv 50 in S-Rank',xp:60},
  // Cardio & Social
  {id:'explorer_acts',icon:'🗺️',name:'Explorer',desc:'Log 5 different activity types',xp:15},
  {id:'cardio_1000',icon:'🫁',name:'Iron Lungs',desc:'1,000 total cardio minutes',xp:30},
  {id:'social_butterfly',icon:'🦋',name:'Social Butterfly',desc:'Poke 5 different friends in one day',xp:15},
  {id:'pokes_100',icon:'📣',name:'Hype Squad',desc:'Send 100 total pokes',xp:30},
  // Nutrition & Discovery
  {id:'food_week_7',icon:'📒',name:'Full Week Fed',desc:'Log food 7 days in a row',xp:20},
  {id:'scan_25',icon:'🔍',name:'Label Reader',desc:'Scan 25 barcodes',xp:20},
  {id:'the_historian',icon:'📅',name:'The Historian',desc:'Backdate your first entry',xp:10},
  // Fun / Secret
  {id:'new_year_log',icon:'🎆',name:'New Year New Me',desc:'Log a workout on January 1st',xp:15},
  {id:'leap_of_faith',icon:'🐸',name:'Leap of Faith',desc:'Log a workout on February 29th',xp:50,secret:true},
  {id:'friday_lights',icon:'🌃',name:'Friday Night Lights',desc:'Log a lift on Friday after 8 PM',xp:15,secret:true}
);
// New universal daily missions
UNIVERSAL_MISSIONS.push(
  {id:'protein_breakfast',icon:'🍳',name:'Protein Breakfast',desc:'30g+ protein at your first meal',xp:10},
  {id:'track_all',icon:'📋',name:'Track It All',desc:'Log every meal today',xp:15},
  {id:'early_bed',icon:'🌙',name:'Early to Bed',desc:'In bed before 10:30 PM',xp:15},
  {id:'tempo_set',icon:'🐢',name:'Tempo Set',desc:'One set with a slow 3-second negative',xp:10},
  {id:'farmer_mode',icon:'🧱',name:'Farmer Mode',desc:'Carry something heavy today (farmer walk, groceries, all of it)',xp:10},
  {id:'new_exercise',icon:'🆕',name:'Uncharted',desc:'Try an exercise you\'ve never done',xp:15},
  {id:'water_first',icon:'🥤',name:'Water First',desc:'Drink water before your morning coffee',xp:10},
  {id:'slow_meal',icon:'🍽️',name:'Mindful Meal',desc:'Eat one meal with zero screens',xp:10}
);
// New class missions (2 per class)
CLASS_MISSIONS.Powerlifter.push(
  {id:'pl_pause',icon:'⏸️',name:'Pause Reps',desc:'One paused set on squat or bench',xp:15},
  {id:'pl_brace',icon:'🫁',name:'Brace Drill',desc:'5 min of breathing & bracing work',xp:10}
);
CLASS_MISSIONS.Bodybuilder.push(
  {id:'bb_mindmuscle',icon:'🧠',name:'Mind-Muscle',desc:'One isolation set with a 2-sec squeeze every rep',xp:10},
  {id:'bb_pump50',icon:'🎈',name:'Pump Finisher',desc:'End a muscle group with a 50-rep finisher',xp:15}
);
CLASS_MISSIONS.Strongman.push(
  {id:'sm_grip',icon:'🤝',name:'Grip Work',desc:'Dedicated grip training today',xp:10},
  {id:'sm_oddobject',icon:'🪨',name:'Odd Object',desc:'Carry or load something awkward',xp:15}
);
CLASS_MISSIONS.Athlete.push(
  {id:'ath_sprints',icon:'💨',name:'Sprint Intervals',desc:'5+ sprint intervals',xp:15},
  {id:'ath_reaction',icon:'🎯',name:'Reaction Drill',desc:'Agility or reaction work today',xp:10}
);
// New event missions
EVENT_MISSION_POOL.push(
  {id:'evt_dawn_raid',icon:'🌅',name:'DAWN RAID',desc:'Train before 7 AM',xp:45},
  {id:'evt_iron_marathon',icon:'⏳',name:'IRON MARATHON',desc:'A 90+ minute session today',xp:35},
  {id:'evt_collector',icon:'🧺',name:'THE COLLECTOR',desc:'Log a lift, a cardio session, and a meal — all today',xp:40},
  {id:'evt_volume_day',icon:'📦',name:'VOLUME DAY',desc:'20+ working sets in one session',xp:40},
  {id:'evt_pr_window',icon:'🎯',name:'PR WINDOW',desc:'Attempt a PR on any lift today',xp:35},
  {id:'evt_double_dash',icon:'🌞',name:'DOUBLE DASH',desc:'Complete all 5 daily missions before noon',xp:40},
  {id:'evt_buddy',icon:'👋',name:'BUDDY SYSTEM',desc:'Poke 3 friends today',xp:25},
  {id:'evt_silent_grind',icon:'🤫',name:'SILENT GRIND',desc:'Full workout, zero phone breaks',xp:30}
);

// ═══════════ SYSTEM SHARDS ECONOMY (v1.21.0) ═══════════
const SHARD_REWARDS={
  achievement:5,        // per achievement unlocked
  allMissionsDay:5,     // completing every daily mission in a day
  perfectWeek:25,       // per perfect week locked in
  trial:100             // per rank trial passed
};
const SHOP_ITEMS=[
  {id:'streak_restore',icon:'🔥',name:'Streak Restore',cost:50,
   desc:'Revive your weekly training streak after a miss. Life happens.',
   detail:'Restores your weekly streak to what it was before the break. Once every 30 days.'},
  {id:'week_buyback',icon:'🗓️',name:'Perfect Week Buyback',cost:150,
   desc:'Claim a week you missed by exactly ONE session.',
   detail:'Only works if the week was one session short AND every set you logged was checked off. Missed two or more days? That one stays on the record.'},
  {id:'xp_boost',icon:'⚡',name:'XP Surge (24h)',cost:75,
   desc:'1.5× XP on everything for the next 24 hours.',
   detail:'Stacks after the soft cap. Best spent on a heavy training day.'}
];

// ═══════════ SYSTEM PLAN ASSIGNMENTS (v1.22.0) ═══════════
// Assigned plans are pushed to specific users and must be explicitly accepted.
// Bump the plan `id` to re-issue a plan to the same user later.
const ASSIGNED_PLANS={
  gyabinlee11:'hypertrophy_abc_v1',
  yulri:'hypertrophy_abc_v1',
  bhengbheng93:'upper_lower_v1'
};
const PLAN_LIBRARY={
  upper_lower_v1:{
    name:'Upper / Lower Split',
    desc:'Four days: two lower, two upper. Paired movements (marked 2A/2B) are supersets — do them back to back if the equipment is free, or straight through if the gym is packed. Either way works.',
    days:[
      {id:'ul_lowa',title:'LOWER A',subtitle:'Quads + sweat',notes:'Swap: no squat bar → goblet or machine squat. Knees hate depth → shorter-range leg press and stay pain-free.',exercises:[
        {name:'Goblet / Back / Hack Squat',sets:3,reps:'10-15'},
        {name:'Leg Press (both feet)',sets:3,reps:'12-18',group:'2A'},
        {name:'Leg Curl',sets:3,reps:'12-18',group:'2B'},
        {name:'Leg Extension',sets:3,reps:'15-20'},
        {name:'Standing or Seated Calf Raise',sets:3,reps:'12-20'},
        {name:'Finisher: Bike or Incline Walk',sets:1,reps:'8-10 min',isTime:true,notes:'Hard-steady pace.'}
      ]},
      {id:'ul_uppa',title:'UPPER A',subtitle:'Press focus',notes:'Push and pull in the same hour so chest and back both get trained twice without a fifth gym day.',exercises:[
        {name:'Flat Dumbbell or Machine Chest Press',sets:3,reps:'10-15'},
        {name:'Incline Press',sets:3,reps:'10-15',group:'2A'},
        {name:'Chest-Supported or Cable Row',sets:3,reps:'10-15',group:'2B'},
        {name:'Cable Fly or Pec Deck',sets:3,reps:'12-20',group:'3A'},
        {name:'Triceps Pushdown',sets:3,reps:'12-20',group:'3B'},
        {name:'Lateral Raise',sets:3,reps:'15-20',group:'4A'},
        {name:'Face Pull',sets:3,reps:'15-20',group:'4B'},
        {name:'Finisher: Bike or Rower',sets:1,reps:'8-10 min',isTime:true}
      ]},
      {id:'ul_lowb',title:'LOWER B',subtitle:'Hinges and glutes',notes:'RDL cue: soft knees, hips back, weight close to the legs. Stop when the hamstrings load — not when the low back rounds.',exercises:[
        {name:'Romanian Deadlift',sets:3,reps:'10-14',notes:'Soft knees, hips back, bar close. Stop when hamstrings load, not when the back rounds.'},
        {name:'Hip Thrust or Glute-Bridge Machine',sets:3,reps:'10-15'},
        {name:'Leg Press',sets:3,reps:'12-18',group:'3A'},
        {name:'Seated Leg Curl',sets:3,reps:'12-18',group:'3B'},
        {name:'Back Extension or Cable Pull-Through',sets:3,reps:'12-20'},
        {name:'Seated Calf Raise',sets:3,reps:'12-20'},
        {name:'Finisher: Incline Walk',sets:1,reps:'8-10 min',isTime:true}
      ]},
      {id:'ul_uppb',title:'UPPER B',subtitle:'Pull focus',notes:'Arms still get plenty of work. They just do not steal an entire training day.',exercises:[
        {name:'Chest-Supported or Seated Cable Row',sets:3,reps:'10-15'},
        {name:'Lat Pulldown or Assisted Pull-Up',sets:3,reps:'10-15',group:'2A'},
        {name:'Shoulder Press',sets:3,reps:'10-15',group:'2B'},
        {name:'Straight-Arm Pulldown',sets:3,reps:'12-18',group:'3A'},
        {name:'EZ-Bar or Dumbbell Curl',sets:3,reps:'12-18',group:'3B'},
        {name:'Hammer Curl',sets:3,reps:'12-18',group:'4A'},
        {name:'Overhead or Rope Triceps',sets:3,reps:'12-18',group:'4B'},
        {name:'Finisher: Bike or Rower',sets:1,reps:'8-10 min',isTime:true}
      ]}
    ]
  },
  hypertrophy_abc_v1:{
    name:'A / B / C Hypertrophy',
    desc:'Three rotating full-body-ish days plus a short option for rushed days. Heavy compounds first, 6-8 reps on the primaries.',
    days:[
      {id:'wa',title:'WORKOUT A',subtitle:'Squat + push emphasis',exercises:[
        {name:'Hack Squat',sets:4,reps:'6-8'},
        {name:'Dumbbell Bench Press',sets:3,reps:'6-8'},
        {name:'Seated Cable Row',sets:3,reps:'6-8'},
        {name:'Romanian Deadlift',sets:3,reps:'6-10'},
        {name:'Triceps Extension',sets:3,reps:'8-12'}
      ]},
      {id:'wb',title:'WORKOUT B',subtitle:'Hinge + pull emphasis',exercises:[
        {name:'Romanian Deadlift',sets:4,reps:'6-8'},
        {name:'Lat Pulldown',sets:3,reps:'6-8'},
        {name:'Chest Press',sets:3,reps:'6-8'},
        {name:'Rear Delt Fly',sets:3,reps:'10-12'},
        {name:'Lying Leg Curl',sets:3,reps:'8-12'},
        {name:'Calf Raise',sets:2,reps:'10-15'}
      ]},
      {id:'wc',title:'WORKOUT C',subtitle:'Mixed volume day',exercises:[
        {name:'Hack Squat',sets:4,reps:'6-8'},
        {name:'Seated Cable Row',sets:3,reps:'6-8'},
        {name:'Chest Press',sets:3,reps:'6-8'},
        {name:'Lat Pulldown',sets:3,reps:'8-12'},
        {name:'Lying Leg Curl',sets:3,reps:'8-12'},
        {name:'Rear Delt Fly',sets:2,reps:'12'}
      ]},
      {id:'wshort',title:'SHORT',subtitle:'When in a rush',notes:'Use this when time is tight. Four movements, in and out.',exercises:[
        {name:'Chest Press',sets:4,reps:'6-8'},
        {name:'Seated Cable Row',sets:3,reps:'6-8'},
        {name:'Hack Squat',sets:3,reps:'6-8'},
        {name:'Lat Pulldown',sets:3,reps:'8-12'}
      ]}
    ]
  }
};
const STARTING_SHARDS=150; // one-time founder grant to existing users

// ═══════════ v1.23.0 — PHASE II FINAL EXAM ═══════════
// Unlocks only after all Phase I requirements are met. Retryable — failing costs
// an attempt, never your Phase I progress.
const AWAKENING_EXAM={
  days:14,
  requirements:[
    {id:'exam_weeks',label:'Hit your weekly training goal both weeks'},
    {id:'exam_food',label:'Log food every single day'},
    {id:'exam_pr',label:'Beat a previously logged number on any lift'}
  ]
};

// ═══════════ EXERCISE SUBSTITUTIONS (v1.25.0) ═══════════
// Grouped by movement pattern. When equipment is taken, swap within the same group.
const EXERCISE_GROUPS={
  horizontal_press:{label:'Horizontal Press',items:['Barbell Bench Press','Dumbbell Bench Press','Machine Chest Press','Smith Machine Bench Press','Push-Up','Weighted Push-Up','Cable Chest Press']},
  incline_press:{label:'Incline Press',items:['Incline Barbell Press','Incline Dumbbell Press','Incline Machine Press','Incline Smith Press','Low-to-High Cable Fly']},
  vertical_press:{label:'Vertical Press',items:['Overhead Press','Dumbbell Shoulder Press','Machine Shoulder Press','Arnold Press','Seated Barbell Press','Landmine Press']},
  horizontal_pull:{label:'Horizontal Pull',items:['Barbell Row','Dumbbell Row','Seated Cable Row','Chest-Supported Row','Machine Row','T-Bar Row','Inverted Row']},
  vertical_pull:{label:'Vertical Pull',items:['Lat Pulldown','Pull-Up','Chin-Up','Assisted Pull-Up','Neutral-Grip Pulldown','Single-Arm Lat Pulldown']},
  squat:{label:'Squat Pattern',items:['Back Squat','Front Squat','Goblet Squat','Hack Squat','Machine Squat','Leg Press','Smith Machine Squat','Bulgarian Split Squat']},
  hinge:{label:'Hip Hinge',items:['Romanian Deadlift','Conventional Deadlift','Stiff Leg Deadlift','Dumbbell RDL','Good Morning','Cable Pull-Through','Back Extension','Trap Bar Deadlift']},
  hip_thrust:{label:'Hip Thrust',items:['Barbell Hip Thrust','Glute-Bridge Machine','Dumbbell Hip Thrust','Single-Leg Hip Thrust','Cable Pull-Through']},
  knee_flex:{label:'Hamstring Curl',items:['Lying Leg Curl','Seated Leg Curl','Standing Leg Curl','Nordic Curl','Stability Ball Curl']},
  knee_ext:{label:'Quad Extension',items:['Leg Extension','Single-Leg Extension','Sissy Squat','Reverse Nordic']},
  calf:{label:'Calf Raise',items:['Standing Calf Raise','Seated Calf Raise','Leg Press Calf Raise','Smith Machine Calf Raise','Single-Leg Calf Raise']},
  lateral_delt:{label:'Lateral Delt',items:['Dumbbell Lateral Raise','Cable Lateral Raise','Machine Lateral Raise','Leaning Lateral Raise']},
  rear_delt:{label:'Rear Delt',items:['Rear Delt Fly','Face Pull','Reverse Pec Deck','Cable Rear Delt Fly','Bent-Over Reverse Fly']},
  chest_iso:{label:'Chest Isolation',items:['Cable Fly','Pec Deck','Dumbbell Fly','Low-to-High Cable Fly','Machine Fly']},
  biceps:{label:'Biceps',items:['EZ-Bar Curl','Dumbbell Curl','Hammer Curl','Cable Curl','Preacher Curl','Incline Dumbbell Curl','Machine Curl']},
  triceps:{label:'Triceps',items:['Triceps Pushdown','Overhead Rope Extension','Skullcrusher','Dumbbell Overhead Extension','Close-Grip Bench Press','Dip','Machine Triceps Extension']},
  lat_iso:{label:'Lat Isolation',items:['Straight-Arm Pulldown','Cable Pullover','Dumbbell Pullover','Machine Pullover']},
  cardio:{label:'Cardio',items:['Incline Walk','Bike','Rower','Stair Climber','Elliptical','Jog','Ski Erg']}
};
// Keyword → group. First match wins, so order matters (specific before generic).
const EXERCISE_GROUP_RULES=[
  [/straight.?arm|pullover/i,'lat_iso'],
  [/incline.*(press|bench)/i,'incline_press'],
  [/face pull|rear delt|reverse (pec|fly)/i,'rear_delt'],
  [/lateral raise|side raise/i,'lateral_delt'],
  [/(cable|pec deck|machine|dumbbell).*fly|pec deck/i,'chest_iso'],
  [/calf/i,'calf'],
  [/leg curl|hamstring curl|nordic/i,'knee_flex'],
  [/leg extension|sissy/i,'knee_ext'],
  [/hip thrust|glute bridge/i,'hip_thrust'],
  [/romanian|rdl|stiff leg|deadlift|good morning|pull.?through|back extension/i,'hinge'],
  [/squat|leg press|hack/i,'squat'],
  [/finisher|bike|rower|row erg|ski erg|incline walk|jog|run\b|elliptical|stair|treadmill/i,'cardio'],
  [/pulldown|pull.?up|chin.?up/i,'vertical_pull'],
  [/row/i,'horizontal_pull'],  // note: cardio rule runs earlier so "rower" isn't caught here
  [/(overhead|shoulder|arnold|military).*press|ohp/i,'vertical_press'],
  [/pushdown|skullcrusher|triceps|tricep|dip/i,'triceps'],
  [/curl/i,'biceps'],
  [/bench press|chest press|push.?up/i,'horizontal_press'],
  [/walk/i,'cardio']
];
function getExerciseGroup(name){
  const n=String(name||'');
  for(const [rx,g] of EXERCISE_GROUP_RULES){if(rx.test(n))return g}
  return null;
}

// ═══════════ RED GATES (v1.27.0) ═══════════
// S-Rank weekly boss. Everyone at S faces the SAME gate each week (so friends can
// compare notes), but the target is scaled to each hunter's own history.
SHARD_REWARDS.redGate=60;
const RED_GATE_XP=400;
const RED_GATE_POOL=[
  {id:'volume_siege',icon:'🏰',name:'VOLUME SIEGE',desc:'Move 110% of your best weekly volume from the last 8 weeks.',unit:'lbs'},
  {id:'iron_discipline',icon:'📜',name:'IRON DISCIPLINE',desc:'Complete every daily mission on 5 of the 7 days.',unit:'days'},
  {id:'double_breach',icon:'💥',name:'DOUBLE BREACH',desc:'Beat your best weight on 2 different lifts.',unit:'lifts'},
  {id:'cardio_raid',icon:'🫀',name:'CARDIO RAID',desc:'Log 150 minutes of cardio this week.',unit:'min'},
  {id:'flawless_five',icon:'⚔️',name:'FLAWLESS FIVE',desc:'5 training sessions this week. Every logged set checked off.',unit:'sessions'},
  {id:'fuel_the_hunt',icon:'🥩',name:'FUEL THE HUNT',desc:'Hit your protein target on 5 of the 7 days.',unit:'days'},
  {id:'endurance_gate',icon:'⏳',name:'ENDURANCE GATE',desc:'Spend 120% of your usual weekly minutes in Session Mode.',unit:'min'},
  // v1.32.3: eight more, interleaved so lifting, cardio and discipline weeks alternate
  {id:'trinity',icon:'🔱',name:'TRINITY',desc:'Bench, squat and deadlift this week, each with a set at 85% or more of your best.',unit:'lifts'},
  {id:'step_storm',icon:'🌪️',name:'STEP STORM',desc:'Log {t} steps this week. 110% of your best recent week.',unit:'steps'},
  {id:'quest_hunter',icon:'🗡️',name:'QUEST HUNTER',desc:'Complete {t} daily quests this week.',unit:'quests'},
  {id:'centurion_sets',icon:'🛡️',name:'CENTURION',desc:'Check off {t} sets this week.',unit:'sets'},
  {id:'dawn_raid',icon:'🌅',name:'DAWN RAID',desc:'Start {t} workouts before 9 AM this week.',unit:'workouts'},
  {id:'long_march',icon:'🥾',name:'LONG MARCH',desc:'Cover {t} this week, walking or running.',unit:'dist'},
  {id:'six_day_siege',icon:'🏹',name:'SIX-DAY SIEGE',desc:'Train on {t} different days this week. Lifting or cardio both count.',unit:'days'},
  {id:'macro_master',icon:'⚖️',name:'MACRO MASTER',desc:'Land within 10% of your calorie target on {t} days this week.',unit:'days'}
];
ACHIEVEMENTS.push(
  {id:'red_gate_1',icon:'⛩️',name:'Through the Red Gate',desc:'Clear your first Red Gate',xp:50},
  {id:'red_gate_5',icon:'🩸',name:'Gate Breaker',desc:'Clear 5 Red Gates',xp:100},
  {id:'red_gate_25',icon:'👹',name:'Monarch of Gates',desc:'Clear 25 Red Gates',xp:300},
  {id:'red_gate_streak_4',icon:'🔥',name:'Unbroken Siege',desc:'Clear 4 Red Gates in a row',xp:150}
);

// ═══════════ COSMETICS (v1.27.0) ═══════════
// Pure flair — shown on your profile and to friends on the leaderboard. No stat effects.
// lock: null = anyone can buy · 'S' = S-Rank only · {gates:N} = earned by clearing N Red Gates (never sold)
const COSMETICS=[
  {id:'frame_shadow',type:'frame',name:'Shadow Frame',desc:'A slow violet pulse around your portrait.',cost:120,lock:null},
  {id:'frame_frost',type:'frame',name:'Frost Frame',desc:'Cold blue edge, faint shimmer.',cost:120,lock:null},
  {id:'frame_crimson',type:'frame',name:'Crimson Gate Frame',desc:'Proof you\'ve walked through 5 Red Gates. Cannot be bought.',cost:0,lock:{gates:5}},
  {id:'frame_monarch',type:'frame',name:'Monarch Frame',desc:'A living gold halo. S-Rank only.',cost:300,lock:'S'},
  {id:'name_violet',type:'name',name:'Violet Name',desc:'Your @name in System violet.',cost:80,lock:null},
  {id:'name_ember',type:'name',name:'Ember Name',desc:'Your @name in burning orange.',cost:80,lock:null},
  {id:'name_monarch',type:'name',name:'Monarch Gold Name',desc:'Shimmering gold @name. S-Rank only.',cost:250,lock:'S'}
];

// ═══════════ v1.28.0 — Feed + cosmetic types ═══════════
// Feed event types friends can see. Anything else is ignored on render.
const FEED_TYPES=['workout','cardio','rank','gate','bgate','perfect','ach'];
// Each cosmetic type gets its own Wardrobe section. Add a type here (plus items in
// COSMETICS and a .cos-<id> CSS class) and it appears automatically.
const COSMETIC_TYPES=[
  {id:'frame',label:'Profile Frames',icon:'🖼️'},
  {id:'name',label:'Name Colors',icon:'🎨'}
];


// ═══════════ v1.30.0 — NEW ERA BEGINS ═══════════
// Blue Gates: the weekly challenge for E to A-Rank (S-Rank keeps the Red Gate).
// Everyone below S gets the same gate each week; the target is scaled to the hunter.
// m = the Red Gate measure it reuses, so progress is counted exactly the same way.
SHARD_REWARDS.blueGate=30;
const BLUE_GATE_XP=200;
const BLUE_GATE_POOL=[
  {id:'iron_tide',m:'volume_siege',name:'Iron Tide',unit:'lb'},
  {id:'clean_sweep',m:'flawless_five',name:'Clean Sweep',unit:'sessions'},
  {id:'heavier_hand',m:'double_breach',name:'Heavier Hand',unit:'lift'},
  {id:'quest_line',m:'iron_discipline',name:'Quest Line',unit:'days'},
  {id:'fuel_run',m:'fuel_the_hunt',name:'Fuel Run',unit:'days'},
  {id:'long_road',m:'cardio_raid',name:'Long Road',unit:'min'},
  {id:'time_under_iron',m:'endurance_gate',name:'Time Under Iron',unit:'min'},
  {id:'long_walk',m:'steps_week',name:'Long Walk',unit:'steps'}
];
ACHIEVEMENTS.push(
  {id:'blue_gate_1',icon:'🔷',name:'First Breach',desc:'Clear your first Blue Gate',xp:30},
  {id:'blue_gate_10',icon:'🌀',name:'Gate Regular',desc:'Clear 10 Blue Gates',xp:120}
);
// Titles: earned, never bought. One can be worn at a time; it shows under your name
// on Home, your Status window, the leaderboard, the Hall of Fame and your profile card.
// The database rules hold the same ID list (firestore-rules.md) — add new IDs there too.
const TITLES=[
  {id:'first_blood',name:'First Blood',how:'Log your first workout'},
  {id:'quest_keeper',name:'Quest Keeper',how:'Hold a 30-day quest streak'},
  {id:'centurion',name:'Centurion',how:'Log 100 workouts'},
  {id:'the_unbroken',name:'The Unbroken',how:'Hold a 12-week streak'},
  {id:'thousand_club',name:'Thousand Club',how:'Log a 1,000 lb big three total'},
  {id:'gatebreaker',name:'Gatebreaker',how:'Clear 5 Blue Gates'},
  {id:'iron_will',name:'Iron Will',how:'Pass the Iron Gate'},
  {id:'gauntlet_survivor',name:'Gauntlet Survivor',how:'Survive the Gauntlet'},
  {id:'crimson_hunter',name:'Crimson Hunter',how:'Clear 5 Red Gates'},
  {id:'record_holder',name:'Record Holder',how:'Hold a first place in the Hall of Fame'},
  {id:'the_wanderer',name:'The Wanderer',how:'Log 1,000,000 lifetime steps'},
  {id:'the_strider',name:'The Strider',how:'Hit your step goal 100 days in a row'},
  {id:'the_pathfinder',name:'The Pathfinder',how:'Cover 1,000 mi (1,609 km) in total'},
  {id:'shadow_monarch',name:'Shadow Monarch',how:'Reach S-Rank',gold:true}
];
// Hall of Fame categories. lift: published from logged sets. Caps match the database
// rules: anything past roughly the raw world records is refused.
const HOF_LIFTS=[
  {k:'deadlift',name:'Deadlift',cap:1100},
  {k:'bench',name:'Bench press',cap:800},
  {k:'squat',name:'Squat',cap:1100},
  {k:'ohp',name:'Overhead press',cap:550}
];

// ═══════════ v1.31.0 — Steps ═══════════
// The daily mission 'Step It Up' (steps_10k) completes itself when you log 10,000+ today.
ACHIEVEMENTS.push(
  {id:'steps_day_10k',icon:'🚶',name:'Ten Thousand',desc:'Walk 10,000 steps in a day',xp:20},
  {id:'steps_15k',icon:'🥾',name:'Long Haul',desc:'Walk 15,000 steps in a day',xp:30},
  {id:'steps_20k',icon:'🌑',name:'Shadow Step',desc:'Walk 20,000 steps in a day',xp:50},
  {id:'steps_25k',icon:'🕳️',name:'Dungeon Crawler',desc:'Walk 25,000 steps in a day',xp:75},
  {id:'steps_30k',icon:'🛣️',name:'Endless Road',desc:'Walk 30,000 steps in a day',xp:100},
  {id:'steps_life_55k',icon:'🏅',name:'Walked a Marathon',desc:'Log 55,000 steps, about 42 km',xp:25},
  {id:'steps_life_100k',icon:'💯',name:'Hundred Thousand',desc:'Log 100,000 lifetime steps',xp:40},
  {id:'steps_life_211k',icon:'🗺️',name:'Hundred-Mile Hunter',desc:'Log 211,000 steps, about 160 km',xp:60},
  {id:'steps_life_500k',icon:'🌄',name:'Half a Million',desc:'Log 500,000 lifetime steps',xp:100},
  {id:'steps_life_1m',icon:'🌍',name:'The Million',desc:'Log 1,000,000 lifetime steps',xp:200},
  {id:'steps_life_2m',icon:'🌌',name:'Two Million',desc:'Log 2,000,000 lifetime steps',xp:250},
  {id:'steps_life_5900k',icon:'🧭',name:'Coast to Coast',desc:'Log 5,900,000 steps, about 4,500 km',xp:400},
  {id:'steps_streak_7',icon:'👣',name:'Week on Foot',desc:'Hit your step goal 7 days in a row',xp:40},
  {id:'steps_streak_30',icon:'⛓️',name:'Iron Soles',desc:'Hit your step goal 30 days in a row',xp:120},
  {id:'steps_streak_100',icon:'🏃',name:'Unbroken Stride',desc:'Hit your step goal 100 days in a row',xp:300},
  {id:'steps_full_week',icon:'📅',name:'Full Week',desc:'Hit your step goal every day, Monday to Sunday',xp:60},
  {id:'steps_weekend',icon:'🌤️',name:'Weekend Wanderer',desc:'Walk 10,000 steps on both Saturday and Sunday',xp:30},
  {id:'steps_month',icon:'🗓️',name:'Month of Miles',desc:'Log 300,000 steps in one calendar month',xp:100},
  {id:'steps_logbook',icon:'📒',name:'Logbook',desc:'Log steps on 30 different days',xp:40},
  {id:'steps_double',icon:'⚔️',name:'Double Duty',desc:'Hit your step goal and finish a workout on the same day',xp:25},
  {id:'steps_comeback',icon:'🔁',name:'Comeback Walk',desc:'Hit your step goal after 3 or more days without logging',xp:25},
  {id:'steps_exact',icon:'🎯',name:'Precision',desc:'Log exactly 10,000 steps',xp:30,secret:true}
);

// ═══════════ v1.32.0 — Distance ═══════════
ACHIEVEMENTS.push(
  {id:'steps_dist_day_5',icon:'🛤️',name:'Long Stroll',desc:'Cover 5 mi (8 km) in a day',xp:30},
  {id:'steps_dist_day_10',icon:'🏞️',name:'Ten-Miler',desc:'Cover 10 mi (16 km) in a day',xp:60},
  {id:'steps_dist_day_half',icon:'🥈',name:'Half Marathon Day',desc:'Cover 13.1 mi (21.1 km) in a day',xp:100},
  {id:'steps_dist_week_25',icon:'🗺️',name:'Road Week',desc:'Cover 25 mi (40 km) in one week',xp:50},
  {id:'steps_dist_week_50',icon:'🧗',name:'Fifty Up',desc:'Cover 50 mi (80 km) in one week',xp:120},
  {id:'steps_dist_life_marathon',icon:'🏁',name:'First Marathon',desc:'Cover 26.2 mi (42.2 km) in total',xp:30},
  {id:'steps_dist_life_100',icon:'💠',name:'Century',desc:'Cover 100 mi (161 km) in total',xp:60},
  {id:'steps_dist_life_500',icon:'⛰️',name:'Long March',desc:'Cover 500 mi (805 km) in total',xp:150},
  {id:'steps_dist_life_1000',icon:'🧭',name:'Thousand-Mile Hunter',desc:'Cover 1,000 mi (1,609 km) in total',xp:300}
);

// ═══════════ v1.33.0 — Reawakening (New Year's event) ═══════════
ACHIEVEMENTS.push(
  {id:'ev_class_2026',icon:'🎓',name:'Class of 2026',desc:'Trained in 2026 and opened your year in review',xp:50},
  {id:'ev_first_vow',icon:'📜',name:'First Vow',desc:'Sealed your vows for 2027',xp:50}
);
