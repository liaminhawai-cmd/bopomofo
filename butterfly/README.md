# Butterfly · 蝴蝶

A daily reading and writing game for one child (Zoe, start of Grade 2), in
English and Chinese (Traditional, bopomofo). About 30 minutes a day over the
holidays.

Open `index.html` (it needs the rest of this repo next to it: it reuses
`../data/*.js` and `../app.js` from the bopomofo app).

## How it plays

One long story. Butterfly flies between Melbourne and Taiwan chasing Baron von
Broccoli. The chapter files (`ep1.js` … `ep5.js`) play in order, with a
"Keep going" break between them. There is no menu up front: the top bar only
shows what the story has handed her.

| Thing | Given by | Opens |
|---|---|---|
| 👛 Wallet | Mr Mack (ch. 1) | Detective ID card, coins and their real-money value |
| 🎒 Bag | Mr Mack (ch. 1) | Today's English / 中文 goal and everything below |
| 📒 Case book | Detective Pip | Word notebook |
| 🍏 Riddle card | Granny Smith | Read a riddle, type the answer |
| 📖 Library card | Captain Cocoa | 32 short phonics books (English and 中文), a question after each |
| 🗺️ Town map | Captain Cocoa | The town and its jobs (the original Chapter 1 game) |
| 🥭 Mango seed | Waigong (ch. 2) | Grandpa Tree: 2 new characters a day plus review |
| 📱 Waipo's phone | Waipo (ch. 2) | Taiwanese (Hokkien) listening, from a grown-up's recording |
| 🧋 Tea card | Auntie Lin (ch. 3) | Hear an order, spell it in ㄅㄆㄇ |

Inside the story:

- **Reading checks** (`checks.js`). Some lines have up to four pictures under
  them. Drag the pictures onto the words, or (when the pictures sit in frames)
  drag the words down onto the pictures. Tap-tap works too. Never on a punchline:
  add those to `PUNCH`. Notes and signs use the same game: `pics: { word: '🍫' }`
  in a `readpick`/`zhstory` task, `pull: true` for words onto pictures.
- **Only drag things that go somewhere.** No loose icons in scenes.
- **Nothing scrolls.** `fitTo()` in `play.js` shrinks what is too tall.
- **Reading a sign out** (`fixread`): she reads the sign, it goes away, a
  character reads it wrong, she fixes his words from memory. Never both at once.
- **Taiwanese lines** (`hok`): no skip button. She says 聽不懂 or she answers
  (`re:` on the line, else `HOK_REPLY` in `story.js`).
- **The picture keeps up with the words.** A line can end with `{ in, out, look }`
  (see `stageNow()` in `story.js`, looks in `cast-art.js`). If the words say he is
  gone or has a fish ball on his monocle, the picture must show it.
- **New characters** (`meetHanzi`): she must pick it herself before it counts.
- **Bios** show, they do not explain. No good one? Leave it out.
- **Pictures.** `cast-art.js` draws every character, `scene-art.js` every place
  (SVG, 1200x700, floor at y 430). Fonts are in `fonts/` (Andika, Fredoka; OFL).
- **Jokes.** One trait pushed too far, or one sharp turn on something Zoe already
  knows (then stop). A turn from nowhere is not a joke. Every setup pays off, even
  chapters later, and a payoff's setup must be in a scene she cannot skip.
  Gross bits have a cause. The model: 外婆's "too thin" beats the Baron.
- **Replies:** the character answers in their own words (`back`); what a Chinese
  line means goes in `why`, which shows as a separate note, never as their speech.
- **Tasks** between scenes: read a note and match it, build a
  sentence, type a word, ㄅㄆㄇ, write a character, reply to someone, listen.
- **Bopomofo** sits beside every Chinese character on screen, except where the
  character is the question. Readings come from `../data/characters.js`, then
  `readings.js`. After adding new Chinese lines, rebuild that file with
  `tools/readings.js` (see the top of that file) and check new words by eye.
- On the ㄅㄆㄇ pad, a tone key says the last vowel in that tone.

### Before each push

`sh tools/stamp.sh`, so nobody's browser keeps an old copy.

### Adding a chapter

Copy an `ep*.js` file, give it a new id, add its `<script>` line to
`index.html` after the others. Write lines like a phonics reader: whole
sentences, words she can sound out, things happening. `{ give: 'id' }` in a
scene's lines hands over a new item (see `ITEMS` in `story.js`).

## The town (the 🗺️ map)

| Where | What she does | Skill |
|---|---|---|
| Chocolates 🍫 and dogs 🐕 walking about | Read a note, then go and tap the right things in the right places. Items in each place look alike on paper (sock / lock / box / chick), so she has to read the word. Wrong taps cost 2 coins off the reward and Butterfly points at the word and the sentence. | English reading, digraphs |
| Talking apples 🍎 (garden) | Read a riddle, type the answer. Every third apple asks her to read a sentence out loud (Chrome / Edge only; it shows what it heard). | Reading, spelling, reading aloud |
| Bookshelf 📚 (home) | Butterfly's diary: one page per finished job, then one question. | Longer reading |
| Auntie Lin's tea shop 🧋 | Hear an order in Mandarin, write it in ㄅㄆㄇ (on-screen pad, or the keyboard's bopomofo keys). | Bopomofo spelling |
| Grandpa Tree 🌳 (park) and orange trees 🍊 (garden) | Two new characters a day, then review: read a character → write its ㄅㄆㄇ; or hear it → write it with a finger, then check against the stroke animation. | Characters |
| Yuki 👩🏻 (park) | Says a few Japanese phrases. Listening only. | — |
| Waipo 👵🏻 (street) | Says a few Hokkien phrases, from a grown-up's recording. Listening only. | — |

Orange trees are bought as seeds from Mr Mack at the shop. They grow only on
days she waters them, and watering means doing a Chinese task at the tree.
Once grown, a watered tree pays 15 coins a day.

## Money

10 coins = 1 real cent (change `coinsPerCent` in `game.js`). A half hour
earns roughly 100–200 coins, so 10–20c. After 45 minutes in a day, rewards
are halved. Having Butterfly read a note out loud costs 3 coins.

The **Grown-ups** link (bottom right) opens the wallet, a log of everything
she did and missed, the Hokkien recorder, and a way to copy the save to another
device. The password is not in this repo; only its hash is (`pwHash` in
`game.js`). To change it, run in a browser console on the game page:
`hash('butterfly-salt:' + 'new password')` and paste the result into `pwHash`.

**Parent mode:** on a PC, type the password anywhere on the page, with its capital
letter. On a tablet, press **Grown-ups** and type it in the box. Cash out some or all
coins, add coins, or go back to an earlier chapter (the last reset can be undone).
It stays on until you press ✕ or close the tab.

**🛠 Developer** (inside parent mode): jump to any scene, skip a scene, fill the bag,
turn off the waiting. It plays on a copy of the save, so the real game is not changed.

The save lives in the browser (localStorage) on each device, so the laptop and
the tablet have separate wallets unless you copy the save across.

## Adding a chapter

Copy `ch1.js` to `ch2.js`, change the content, and add
`<script src="ch2.js"></script>` after `ch1.js` in `index.html`. Places,
people, jobs, apples, diary pages, characters and phrases from every chapter
are merged into one town. A job with `needs: 'car'` only appears once the
taxi job is done; `gives: 'something'` sets a flag later jobs can need.

## Family

- **Waipo 外婆 and Waigong 外公** live in Taiwan and speak Taiwanese first (see HOKKIEN.md for the
  phrases to record, and the messages to send them). Zoe can tap 🤷 聽不懂 on any Taiwanese line for free.
  They tease her, then say it in Mandarin.
- **Ama and Grandad** live in Bacchus Marsh (chapter 4). Ama drops in a little Spanish (spoken, with the
  meaning shown). Grandad gives Butterfly his old torch 🔦 for the typhoon.

## Getting around

- 🗺️ **Map** is always in the top bar (except on the map itself). It opens the town; "Back to the story" returns.
- **Flights:** a scene with `travel: 'tw'` or `travel: 'au'` first shows the world map (travel.js): the plane
  flies Melbourne ⇄ Taiwan, then zooms into Taoyuan airport or Melbourne airport.

## Other parts

- **Talking pen 點讀筆** (pen.js): the one thing that reads aloud. The top pen reads a tapped word (1 coin); the small
  pen by a line, note or page reads all of it. Same animation: it flies out and slides under the words as they are said.
- **Bag** (bag.js): always open; items found in the story go in, with a little rummage animation.
- **Puzzles** (puzzles.js): `act` (listen and do), `morph` (word endings), `radicals` (put torn characters back together).
- **Choices that come back:** `{ pick: 'key', ... }` lines save a name (the case, the fish, the snack, Ama's lunch);
  later lines use `{key}`.
