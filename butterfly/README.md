# Butterfly's Town · 蝴蝶的小鎮

A reading game for one child (Zoe, start of Grade 2). Butterfly lives in a
strange little town full of talking chocolates, dogs, talking apples and fruit
trees. The reading happens inside the jobs and silly crimes she does there.

Open `index.html` (it needs the rest of this repo next to it: it reuses
`../data/*.js` and `../app.js` from the bopomofo app).

## What is in Chapter 1

| Where | What she does | Skill |
|---|---|---|
| Chocolates 🍫 and dogs 🐕 walking about | Read a note, then go and tap the right things in the right places. Items in each place look alike on paper (sock / lock / box / chick), so she has to read the word. Wrong taps cost 2 coins off the reward and Butterfly points at the word and the sentence. | English reading, digraphs |
| Talking apples 🍎 (garden) | Read a riddle, type the answer. Every third apple asks her to read a sentence out loud (Chrome / Edge only; it shows what it heard). | Reading, spelling, reading aloud |
| Bookshelf 📚 (home) | Butterfly's diary: one page per finished job, then one question. | Longer reading |
| Auntie Lin's tea shop 🧋 | Hear an order in Mandarin, write it in ㄅㄆㄇ (on-screen pad, or the keyboard's bopomofo keys). | Bopomofo spelling |
| Grandpa Tree 🌳 (park) and orange trees 🍊 (garden) | Two new characters a day, then review: read a character → write its ㄅㄆㄇ; or hear it → write it with a finger, then check against the stroke animation. | Characters |
| Yuki 👩🏻 (park) | Says a few Japanese phrases. Listening only. | — |
| Ah-ma 👵🏻 (street) | Says a few Hokkien phrases, from a grown-up's recording. Listening only. | — |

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

The save lives in the browser (localStorage) on each device, so the laptop and
the tablet have separate wallets unless you copy the save across.

## Adding a chapter

Copy `ch1.js` to `ch2.js`, change the content, and add
`<script src="ch2.js"></script>` after `ch1.js` in `index.html`. Places,
people, jobs, apples, diary pages, characters and phrases from every chapter
are merged into one town. A job with `needs: 'car'` only appears once the
taxi job is done; `gives: 'something'` sets a flag later jobs can need.
