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
| 🍏 Riddle book | Granny Smith | Read a riddle, type the answer |
| 📚 Library books | Captain Cocoa | 32 short phonics books (English and 中文), a question after each |
| 🗺️ Mr Mack's map | Mr Mack | Where to go next, all through the story |
| 🥭 Mango seed | Waigong (ch. 2) | Planted at 外婆's, so she rings the tree on the phone: 2 new characters a day plus review |
| 📱 Waipo's phone | Waipo (ch. 2) | Who will I ring? 外婆 and 外公 for Taiwanese (Hokkien) listening, from a grown-up's recording |
| 🧋 Tea card | Auntie Lin (ch. 3) | Hear an order, spell it in ㄅㄆㄇ |

Inside the story:

- **Reading checks** (`checks.js`). Some lines have up to four pictures under
  them. Drag the pictures onto the words, or (when the pictures sit in frames)
  drag the words down onto the pictures. Tap-tap works too. Never on a punchline:
  add those to `PUNCH`. Notes and signs use the same game: `pics: { word: '🍫' }`
  in a `readpick`/`zhstory` task, `pull: true` for words onto pictures.
- **It has to make sense in the story.** She never jumps to a place: she flies on the map, takes the train, or rings somebody. A thing in the bag does what that thing does (a book: you read it). Where did it come from, how did they get there, who is holding it? If there is no answer, change it.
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

### Free time: the open map (`free.js`, `shorts.js`)
Chapters 1-5 are the Baron story, in order, with a free afternoon before the night market (after chapter 2). From chapter 6 on, the map is open.
A chapter with `at: { map, pin, who }` waits on the map with a "!" next to the short adventures. `needs` says what has to be done first.
Chapters with no `at` follow straight on (7 to 8, 9 to 10). She can not get stuck: three stops with no story in them, then only adventures are left; if nobody needs her here, the airport glows.
**Tones (`tone.js`, first used in "Grandad Wants to Play", `#grandadtones`):** Grandad says a word with the wrong tone and it is another word (臭/醜, 象棋/香氣, 眼鏡/眼睛, 水餃/睡覺). She picks the right tone for him. Only real pairs. A wrong tone costs nothing: people just get the wrong thing.
**Codes (`code.js`, first used in "The Mango Code", `#mangocode`):** 外公 writes English in ㄅㄆㄇ, Grandad writes Chinese in English letters ("něe hǒw", with the tone marks she knows from ㄅㄆㄇ, on the vowel; none on the first tone or 嗎). She says it out loud and puts the real words under it. Only sounds that both have, and spellings that sound right read as English: no Pinyin, she has not learned it yet.

A short adventure changes nothing in the big story, takes a few minutes and has at least one real choice.

### Telling the story again (`retell.js`)
Between chapters, 外婆, 外公, Ama, Grandad or Mr Mack may have a 💭 on the map: they want to hear about an adventure they were not in. She flies to them, like everywhere else (people.js).
Butterfly tells it in four or five short bits, and the old picture comes back in a thought cloud. The listener gets stuck on a word (外婆 and 外公 on an English one,
the others on a Chinese one), and she drags the right word onto it. A wrong word costs nothing: the listener says it back with a picture. "The end!" is always there, and next time it goes on from that bit.
Only scenes she played are told. It is never needed for the story. Everything is in `TALES`, `TELL_WORDS` and `LISTENERS`; the picture must match the words (`line` = how many lines of the scene have been said).
A new chapter needs a tale here, and any new Chinese word goes in `trans-words.js` too.

### Tasks that take more than one answer
`build` has `also` (other good sentences the tiles make) and `odd` (what somebody says to a funny one). Think of every sentence that makes sense. She can not fail: the good start stays, then the next word glows.
`morph` has `also` on an item, too. The claw machine (`claw.js`) is worked by reading its sign.

### Adding a chapter

Copy an `ep*.js` file, give it a new id, add its `<script>` line to
`index.html` after the others. Write lines like a phonics reader: whole
sentences, words she can sound out, things happening. `{ give: 'id' }` in a
scene's lines hands over a new item (see `ITEMS` in `story.js`).

## The map, the bag and the coins

There is no separate town and there are no side jobs. Everything is the story.

- **The map (`map.js`) is how the story moves.** A line `{ map: 'mel', to: 'beach', ask: '...' }` waits until she
  flies Butterfly there. Hubs (`leads: { map, list: [{ id, t, go, pin, who }], thenPin }`) are places and people on the map.
  The 🗺️ button shows the same map, just to look. Maps: `mel`, `tw`, `stalls`, `night`, `beach`.
- **Looking around (`visits.js`):** on the two town maps every place with something new lights up. A visit is a few lines, then back to
  the map. Each stop makes the push stronger (a nag, a glow, a trail of dots), and after four the rest of the town is shut. No clues in there.
- **Bag things are used when the story needs them.** `{ use: 'torch', ask: '...', no: { map: '...' } }`. The ask says the
  problem. `goal` says what the thing must do ("Find something that makes light."), never its name. After one wrong thing `hint` is added, after two the right thing glows.
  One tap in the bag uses it. Everything in the bag can be tried: a wrong thing gets its joke from `no` (or a plain one from
  `FLOP` in `story.js`), costs nothing, and she tries again. `now: true` = the right thing just works, with no page of its own.
  After the last chapter they can be used freely.
- **Wrong places on the map** are jokes too: `{ map: 'tw', to: 'hill', ask: clues only, again: 'a hint', wrong: { temple: '...' } }`.
- **Tap steps:** `{ tap: 'agong', how: 'poke' or 'shake', ask }`. One tap, no score.
- **Faces:** `mood: 'shocked' | 'cross' | 'laugh' | 'scared'` on a line (the speaker), or `mood: { bf: 'scared' }`. It lasts for that line.
- **Stage beats on a line:** `act: 'sneeze' | 'clawsock'`, `dark: true | 'dusk' | false`, `bare: true` (the shelf is empty from here on).
  `goods: 'fish' | 'flowers' | 'veg' | 'pine'` on a market scene: what the stalls sell. `stock: true`: Mr Mack's shelf is full of chocs.
- **Nothing floats in the picture.** No emoji pasted over it: draw the thing (scene-art.js), standing on something, inside `toy(...)` so that it
  jumps when she taps it. Hidden animals sit on a `PERCH` (play.js). Food is on a plate or in the hand.
- **Behind means behind.** The people stand at the front. Whatever drives, rides or walks past goes behind them (`behind`, `sendRider` in play.js),
  and is as big as it would be next to them.
- `bag: 'rubbish'` on a scene: the picture for the word "bag" is a tied-up rubbish bag, not the backpack. On a choice: `pic: 'rubbish'`.
- **Things to touch (touch.js):** `hot: [x, y]` or `hot: 'baron'` on a line about something somebody does: tapping it and ▸ do the same.
  `feed: ['dusty', '🥪🥪', bites]`: she puts the food in the mouth. Phones ring until she answers. In a car she drives. Butterfly flies to where she taps.
- **A joke for a wrong answer costs no coins** (`gentle`). Only the wait.
- **Never talk about the game itself:** no "the story", "chapter" or "season" in anything she reads. An empty bag has fluff in it, not a promise from the story.
- **What someone holds or wears** is a `look` (`LOOKS` in cast-art.js). `wear` on an episode lasts the whole episode.
- **Coins:** earned coins fly into the piggy bank's slot. Paid help has a coin slot on its button; the pig's coin drops in, then it works.
  `earn()`, `spend()` and `coinLost()` in game.js do this, so use them and don't change `S.coins` directly.

## Her voice (`myvoice.js`)

She records four short lines and the story plays them back later. `{ record: 'alarm', who, ask }` is where she records;
`['alarm', '...', { play: 'alarm' }]` is where it comes back; `{ ifMine: 'alarm' }` on a line shows it only if she recorded.

| Line | Recorded | Comes back |
|---|---|---|
| Stop! Put the chocs back! | ep1 `pack` | ep4 `shop` |
| 外婆來了！ | ep2 `night` | ep3 `chou` |
| 不要吃我！ | ep4 `shop2` | ep4 `van`, ep5 `ama` |
| This is your plane. Hold on to your hat! | ep4 `depart` | ep5 `plane`, `bumps` |
| Hello! Is anyone there? | visit: the hill | the echo, straight away |
| I ate the last choc! | visit: the beach | next visit: the seagull has the shell |
| 歡迎光臨！ | visit: 7-Eleven | next visit, ep5 `seven` |

**Butterfly's sayings** (`SAYINGS` in the same file) are things Butterfly says a lot: Thank you! Let's go! Oh no! 謝謝！
The first time one comes up in the story, Butterfly asks her to say it (once a scene, three a chapter at most). After that
every Butterfly line with it at the start of a sentence plays her voice. To add one, add a line to `SAYINGS`; the game finds
where Butterfly says it. She can add her own in the bag (🎤 Butterfly's voice), and tapping Butterfly gets an answer that fits the scene (`TAPS`), never just any phrase.

Notes and signs: use `ask` + `options` when the meaning matters (next, NOT, big), `pics` when it is a list of things.
Wrong options get a joke, a short wait and no lost coin. Matching adds one picture that does not belong (`decoyFor`).

Nothing marks how she read it. Recordings stay in the browser (IndexedDB): never sent, never in the repo, not in "Copy save".
Grown-ups can listen, record again and delete.

## Money

10 coins = 1 real cent (change `coinsPerCent` in `game.js`). A half hour
earns roughly 100–200 coins, so 10–20c. Prices are in `CFG` (game.js): sounding a word out is free (she still blends it herself, so asking is never worse than guessing), the whole word 3, translating a word 2, a whole line or note 5, the English of a Chinese line 5.

**Tablet tickets:** 100 coins buy a 15-minute ticket in the piggy bank (`ticketBox` in game.js). The game cannot change the
tablet's time: a grown-up opens the ticket with the password, adds Bonus time in Family Link, and taps Time added (or gives the coins back).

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
turn off the waiting. It is a brand new game every time, in its own save: nothing is seen, recorded or paid yet.
Picking a scene starts new again too (only the chapters before it count as done). **✕ Stop** goes back to Zoe's
real game, which has not changed. **✓ Play from here** shows after picking a scene: it asks, and then moves her real
game to that place, for when she swaps to another tablet. Her coins and practice stay. Undo the last reset undoes a move, too.

The save lives in the browser (localStorage) on each device, so the laptop and
the tablet have separate wallets unless you copy the save across.

## Family

- **Waipo 外婆 and Waigong 外公** live in Taiwan and speak Taiwanese first (see HOKKIEN.md for the
  phrases to record, and the messages to send them). Zoe can tap 🤷 聽不懂 on any Taiwanese line for free.
  外公 just says it in Mandarin. 外婆 teases her first about half the time.
- **One real voice, one part.** A family member's voice is only ever one character. Mum and dad are either one character each or
  only the sounds (dad's are the English letter sounds already), never several people in the story.
- **Ama and Grandad** live in Bacchus Marsh (chapter 4). Ama drops in a little Spanish. Zoe can tap
  "Ama, I don't know Spanish!" and then Ama says it in English. She can also just go on. Grandad gives Butterfly his old torch 🔦 for the typhoon.

## Getting around

- 🗺️ **Map** is in the top bar once Mr Mack gives it to her: a look at where she is, then Back.
- **One way on:** the story never goes back. A task in the story has no ✕; when it is done there is one button, Next, and it stays
  done after a reload. A thing used from the bag needs one go, right or wrong.
- **Choices:** every `choose` has two or more options, and every option works and moves on in its own way. No failed plans that
  come back to the same menu, no one-button choices. On a map, places left out are fine; when only one is left Butterfly just goes.
- **The airport:** `airport.js`. `ticket: { to: 'tw', why: '…', with: ['bao'] }` on a scene: she buys the ticket on the big board first, or flies there on her own wings and meets her friends at the airport. A wrong country is a real trip. A new country = one line each in `COUNTRY`, `FLAG` and `SHAPES`.
- **Flights:** a scene with `travel: 'tw'`, `'au'`, `'cn'` (Taiwan to Beijing) or `'home'` (Beijing to Taiwan) first shows the world map
  (`ROUTES` in travel.js). `noMap: true` on a chapter hides the 🗺️ button when the story is somewhere the maps do not show.
- **Nothing jumps (`trip.js`).** A new picture (`bg`) slides in by itself while the people walk along. A scene can say more: `trip` (a long way, on a map), `drive` (a short drive),
  `later: 'night'` and so on (time goes by), `way` (up, down, back, or `'fade'` for the same place). The words before or after must say where they go and why. Not two long trips in a row.
- **Photos (`photos.js`):** real places from Wikimedia Commons behind a scene, with the drawing underneath in case one does not load. Crop them to 1200 x 700. Nobody's face should be easy to know: pick empty ones, or blur. `spots` = what can be caught in it. `life: true` keeps the drawing's moving things (only if they stand in the right place).
  Only free licences, credit on screen and in ../THIRD-PARTY.md, and the photo must match the words (no summer photo when it snows).
- **China (ep6 note, ep7):** simplified characters and pinyin only show on signs and in matching tasks, never as lines to read. Everything she reads is
  full characters with ㄅㄆㄇ. Jokes there are real mix-ups (土豆, NAN and MEN, a snowy sign with only 滑 showing, 福 upside down,
  外公 reading 牛肉面 as a cow's face, 爱 with no heart in it). In ep8 it goes the other way: 小龍 cannot read 龍. A sign a joke needs is
  `BG[..].sign` (in the corner, or `by:` somebody who holds it up), never part of the drawing: the drawing is cut off on some screens.

## Other parts

- **Talking pen 點讀筆** (pen.js): the one thing that reads aloud. The top pen on a word sounds it out bit by bit, free
  (sh·i·p, or ㄅ·ㄚ·ˋ), lighting up each bit on the page; 3 coins say the whole word. A word the sound list cannot split is said whole, for 3. The small
  pen by a line, note or page reads all of it. Which letters make which sound is in `phonics.js` (run `tools/phonics.py` after adding
  English words); the sounds are in `phonics-audio.js` (dad's own recordings from the Phonics repo, `tools/my-sounds.py`). Check them by ear on sounds.html.
- **Translator 翻譯機** (translate.js, words in trans-words.js): tap it, then a word, and the word flips to the other language for 2 coins;
  tapping it again flips it back for free. Names stay as they are. New words in the story need a line in trans-words.js. The pen and the
  translator both take a whole Chinese word (明天), split by the same list.
- **Icons:** every emoji is drawn by our own font (`fonts/story-emoji.woff2`), so none are missing on older devices. After using a new emoji run `tools/emoji.py`.
- **App:** manifest.json, install.js and sw.js make it installable and playable offline. `tools/stamp.sh` writes the file list in sw.js: always run it before a push.
- **Phones** (screen.js, phone.html, end of game.css): under 560 px on the short side, the game runs in a frame about 1300 × 600 that phone.html turns
  sideways and shrinks, however the phone is held. Never use the outside page's size or taps: inside the frame everything is already right. The picture
  is on the left and the words on the right. `.phone` in game.css is for phones only. Check new screens at 667×375 too. A button needs 66–70 px in the frame to be 44 on the glass (last part of game.css).
- **Recording is not optional**, Chinese too. If the mic fails, or hears nothing twice, a skip button shows. It needs the **skip password** (hash in `CFG.skipHash`; Grown-ups → Her voice changes it on that device), which is not the parent password. It skips that line only and puts it on the "Still to record" list. It never opens parent mode.
- **Phone calls:** `{ call: 'ama' }` on a line puts a ringing phone with her face on the picture; `{ call: '' }` hangs up. Use it whenever someone talks who is not there.
- **Jokes:** never explain one before it happens. If an English hint would give it away, leave `en` off that line.
- **Catching (catch.js):** what she taps goes in the sticker book: animals that go past (gone from the picture), things in the picture (`SPOTS`, boxes in 1200 × 700) and people. The first of each kind is 1 coin. A new background: add its boxes. Nothing gets hurt.
- **Hiding (hide.js):** animals hide under a bucket, box or pot (a bit of the animal shows now and then; she lifts it, then taps the animal), or on a cloth where one shape of the pattern is alive. They stand on the ground behind the people, only where there is room. Hard to see, easy to tap. New backgrounds need a kind in `SCENE_KIND`; put water and trucks in `WET`.
- **Butterfly's Mandarin:** she talks Mandarin to people who speak it (外婆, 外公, everybody in Taiwan), in short lines with `en`. English only when she talks to somebody who speaks English, or when the joke or the clue needs it.
- **Captain Cocoa Is Sold (parcel.js):** he falls asleep on the shelf and Mr Mack sells him by mistake. Two games: `parcel` (Pass the Parcel: stop the music, pull off the paper, read the note and do it) and `share` (twelve chocs, four people, the same for everybody). He minds the price more than being sold.
- **Two red blocks (temple.js, drawn in 3D by blocks3d.js):** 擲筊. One flat, one round: yes. Two round: no. Two flat: the god laughs. 包包 is the joke, never the god, and nobody eats the offerings.
- **Chess (chess.js):** Grandad's (squares) and 外公's (points, 象棋). One piece moves, nothing hits back, dots show where it can go. She only knows the very first bit: one short rule for each piece, never a whole game.
- **No spoilers on cards:** a card (`bio`), a place sign or a sticker must not say what the story says later. Somebody under a cloth (`sack`) is ??? (`hidden` in story.js).
- **Town maps (map.js):** real landmarks between the places (`LANDMARKS`: a tap gives the name). Nothing happens there, so they have no yellow sign.
- **The journal (journal.js):** a book in the bag, from the end of the first chapter. She picks a finished chapter and plays it again inside the book. ✕ shuts it at any time and she is back in her place (`S.book.was`). A job can be left out ("Turn the page"). Nothing is recorded or named again, and nothing pays twice. A job, a way or a sticker she missed the first time still does.
- **Helping (garden.js, help.js):** maths by hand, whenever she likes: Grandad's garden (first a flower bed that grows: how many more each time? Then a fence round a bed, beds to make square, patterns that have to finish, triangle tiles, lengths, rows, her own plot. Grandad asks for a different bed each time. She does the adding, the game does not), Mr Mack's shop (money), a night market stall (money, in Chinese), 外婆's kitchen and Ama's kitchen (recipes: twice as much, half, sharing). She flies there: "Go and see somebody" on the map between chapters and on the last page (people.js). Links: `#garden`, `#garden/grow`, `#shop`, `#stall`, `#wok`, `#pan`, `#help`. Every job is open from the start. In the middle of a story somebody in it asks her to come back (NAGS), but nobody makes her. A wrong number is built just as she said.
- **Telling stories (retell.js):** She flies to somebody on the map (people.js) and asks, they say yes, and she picks any finished chapter. She swaps the words they do not know: Chinese ones for 外婆 and 外公 (always with ㄅㄆㄇ), English ones for the rest. One in three is told by Captain Cocoa or 包包, who get words wrong: she puts them right. After one miss the picture of the right word shows. A new chapter needs a `TALES` entry with wrong words that make it silly, not random.
- **Remembering (remember.js):** the thought-cloud button. The last 60 lines (`S.story.past`) inside Butterfly's thought bubble. One line is one page, and the picture is the page as it was (`memShot`, `memPicture`): the same people, looks, faces, dark and phone calls. The story itself never goes back.
- **外公's Mandarin:** `AGONG_ZH` in voices.js, clips in `audio/waigong/zh/`. Made with Kokoro v1.1-zh (sherpa-onnx, speaker 58, speed 0.82), the stock man closest to
  外公's own pitch (about 115 Hz) and tone. Not a copy of his voice. The engine puts a stray vowel before s, sh, x and h at the start of a line: cut it off. Real recordings can take their place, one file at a time.
- **After a voice, wait for its end** (`sayLine` in story.js), not for a clock: some computers start talking late, or say too soon that they have stopped. Two people in one line: Butterfly gets a speech bubble, then a gap, then the other one talks.
- **The 37 ㄅㄆㄇ sounds:** `audio/zy-voice.js`, one person's recording cut into clips. One at a time, each to its end, then a second of quiet (`SOUND_GAP`), the same as the English sounds. Only for the sounds: no one in the story has this voice.
- **Dusty (chapter 11)** is one real person's voice, American. It is recorded, all but the trolley scenes: those are just for reading (the pen reads them, `lg: 'en-US'` in `TALK`). To add more: clips in `audio/dusty/`, words in `REAL.dusty`. The story never says he or she.
- `audio/bf/`: one line of Butterfly's in a real voice (`REAL.bf`): the postcard.
- **Fuego (chapter 12)** is one real person's voice, from Spain: four lines in `audio/fuego/`, words in `REAL.fuego`.
- **Real voices:** `REAL` in voices.js: lines said by the real person. Never paid for; 🔊 plays them any time. A line plays by itself only if it is hard for her to sound out or fun in that voice (`playsItself`; `auto: true` or `false` on a line decides it). Chinese always does. Else she reads it first, and ▸ plays it. If the file is not there, the computer's voice says it.
- **Voices:** each character has a pitch, a speed and a man's or woman's voice (`TALK` in game.js).
- **Hearing, not reading** (listen.js): `{ catch: '...', who, ask, not: [[wrong, what happens]] }` in a scene's lines says a line she can't see
  and she finds it; `hear: 'bf'` on a `build` task has someone say the sentence and she writes it down.
- **Stroke order** (strokes.js): after Check it numbers her strokes, finds any out of order or started at the wrong end, and shows the real one.
  When her writing is too far from the model to tell, she judges it herself.
- **Bag** (bag.js): always open; items found in the story go in, with a little rummage animation.
- **Something moves for one line:** `{ act: 'goldbonk' }` (`ACTS` in scenery.js): Goldie and the gate, 包包's sneeze.
- **What moves in the picture:** `life.js`. `LIFE[bg]` is there all the time (bags on the belt, a tram, people going by). `life: 'celery'` on a scene adds one thing. For one line: `act: 'band'`, `'redhats'`, `'blowby'`, `'bigwave'`, `'neighbours'`, `'spoons'`, `'tramrun'`, `'scooters'`.
- **No sound and no microphone on the tablet?** Look at the screen time first: when it has run out, Family Link can shut both, even in an app that still opens.
- `life.js`: what moves in the picture (bags on the belt, tram, people going by, boat, plane) and what happens on one line (`act: 'band'`).
- **Rides** (ride.js): `ride: { car, road, seats }` on a scene puts the people in a moving car. The scenery rolls past in strips. `{ go: 'fast' }` at the end of a line changes the speed.
- **No English listening tasks.** Her spoken English is fine for her age: English is for reading and writing. Listening is for Chinese and Taiwanese.
- **Full screen** starts at her first tap (main.js): browsers do not allow it sooner. If she leaves it, it stays off until the next visit.
- **Puzzles** (puzzles.js): `act` (listen and do; with `read: true` she reads what to do), `morph` (word endings), `radicals` (a torn note as a jigsaw: drag each piece of the character into its place; jigsaw.js).
- **Choices that come back:** `{ pick: 'key', ... }` lines save a name (the case, the fish, the snack, Ama's lunch);
  later lines use `{key}`.

## Chinese as they say it in Taiwan

不好意思 for a small sorry, 講 for talking, 跟 for "and", 這支手機, 夾娃娃, 好冰, 掰掰, 不用上課. Readings follow Taiwan's school books
(朋友 ㄆㄥˊ ㄧㄡˇ, 垃圾 ㄌㄜˋ ㄙㄜˋ). Fixed words are in `WORDS` in tools/readings.js.

**The truck that sings:** in Australia it has ice cream (Greensleeves), in Taiwan it has rubbish (The Maiden's Prayer). That mix-up belongs to chapter 10, both ways round. Chapter 8 only has 小龍 clapping for the truck.

**Yuki's Japanese** is two built-in clips (`YUKI_JA` in voices.js). A new Japanese line needs a clip, or the tablet says it.

## Links to one chapter

`…/butterfly/#ep11` opens chapter 11 for anybody, with no password. `…/butterfly/#ep11/tram` opens one scene in it. It works for every `id` in `EPISODES`. `…/butterfly/#tell` opens Butterfly telling her stories.
It is a game of its own (`LINK`, `GUEST` in game.js, `openLink` in main.js), kept in sessionStorage, so it is gone when the tab closes. The real save on that device is not touched.
Lines to record can be left out there.

## What people call each other

- Butterfly and the narrator: 外婆, 外公, Ama, Grandad.
- The Australians (Grandad, Ama, Captain Cocoa ...) say **Anne** (外婆) and **Warren** (外公), to them and about them.
- The Taiwanese say 奶奶 (Ama) and 爺爺 (Grandad) about them. To their faces they try the real names, written in ㄅㄆㄇ: ㄚ ㄇㄚ and ㄍㄜˊ ㄖㄢˊ ㄉㄞˋ ㄉㄜˊ. `ZY_NAMES` in game.js tells the robot voice how to say them.

**Chapter 12 (the dragon).** `ep12.js` is the story, `dragon.js` its light (`fx: 'storm'`, `'gloom'`, `'stars'` on a scene or a line) and four small games (`dress`, `eyes`, `sameone`, `drum`), `walk.js` the town of Bermeo (`TOWN` = the map, `TOWN_TALK` = the long talks in Spanish, `OFF_SAY` and `BACK_SAY` = what Ama and Great Auntie Bernie say). Where everybody is in the town is kept in `S.walk`. The trips to Spain and back are `farTrip` in `travel.js`.
