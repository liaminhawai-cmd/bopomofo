# 注音練習 — Bopomofo Practice

A small practice app for children of about 5 to 8 who are learning to read and
write Traditional Chinese (Taiwan) with 注音符號 (bopomofo/zhuyin).

Five activities:

| Page | 中文 | What it does |
|---|---|---|
| `sounds.html` | 聽寫注音 | Plays a recorded symbol. The child writes it, then checks and marks it. |
| `zhuyin.html` | 寫注音 | Shows each symbol being written stroke by stroke, then the child copies it and writes it from memory. |
| `radicals.html` | 部首 | Build a character by putting its parts in their real places — side by side, stacked, enclosed. Each part lights up with the job it does: red for the part that carries the meaning, blue for the part that carries the sound. A parts table sits alongside it. |
| `read.html` | 認字 | Flashcards for the first Grade 1–2 characters: see it, say it, check the zhuyin and the meaning. |
| `write.html` | 寫字 | The characters children are expected to write, with the real stroke order animated. |

## Running it

There is no build step and nothing to install. Open `index.html`, or serve the
folder:

```sh
python3 -m http.server 8000
```

It works offline, from a USB stick, and on a phone. It makes no network
requests. Nothing is stored — no `localStorage`, no accounts, no analytics —
so closing the tab resets everything.

## Publishing it

Turn on GitHub Pages once, under
*Settings → Pages → Build and deployment*:

- **Source:** Deploy from a branch
- **Branch:** `claude/bopomofo-learning-app-5fmc1h` (the repository's default
  branch), folder `/ (root)`

The site then appears at <https://liaminhawai-cmd.github.io/bopomofo/> and
updates on every push. `.nojekyll` is there so Pages copies the files across as
they are instead of running them through Jekyll.

Enabling Pages cannot be scripted here — the Actions token is refused
(`Resource not accessible by integration`) when it tries to create the Pages
site, so that first switch has to be flicked by a repository admin.

## How the marking works

The app never judges handwriting. It shows the answer and the child (or the
adult with them) taps ✓ or ✗. A ✗ leaves the item in the pool so it comes round
again; a ✓ takes it out. That is the whole progression model — there are no
points, badges or streaks.

## The content

- **137 characters**, Traditional (`zh-TW`), grouped into eleven everyday
  topics and tagged Grade 1 or Grade 2. Each has zhuyin, a plain-English
  meaning, an example word, its radical and its stroke count. Characters marked
  `wr` are the ones children are expected to *write*, not only read — those are
  the set `write.html` uses.
- **22 radicals**, each with a meaning, a line explaining what it tells you,
  and examples that visibly contain it.
- **33 characters that can be built from two parts**, with the frame layout
  (side-by-side, stacked, enclosed, corner), the parts in that same order, and
  the job each part is doing. 23 of them have a genuine sound part, so the
  child can see that 馬 `ㄇㄚˇ` is what makes 媽 `ㄇㄚ` sound the way it does.
- **The 37 zhuyin symbols**, each with the centre line of every stroke in
  writing order.

All of it lives in `data/*.js` as plain lists with comments, so a single entry
can be corrected by hand without touching any code.

## Rebuilding the data

`build/` holds the authoring sources and the scripts that produce `data/`.
You only need this if you are adding characters, not to run the app.

```sh
cd build
python3 mkchars.py      # characters.py  -> chars-built.json
python3 mkradicals.py   # radicals.py    -> radicals-built.json  (checks every example)
python3 mkbuild.py      # the buildable characters, with layouts and part roles
python3 mkstrokes.py    # pulls stroke data for those characters
python3 emit.py         # writes ../data/*.js
```

The build needs `graphics.txt` and `dictionary.txt` from
[Make Me a Hanzi](https://github.com/skishore/makemeahanzi); they are not
committed because of their size. `mkradicals.py` drops any example whose
radical does not match the dictionary, or where the radical is not actually one
of the character's visible parts, and prints what it dropped.

`build/test.mjs` and `build/flow.mjs` load every page in a headless browser and
click through each activity.

## Where the stroke data comes from

Character stroke outlines and centre lines are from Make Me a Hanzi. The zhuyin
symbols are not in that dataset, so:

- 26 of the 37 reuse the stroke data of a Han character whose shape matches
  (ㄅ from 勹, ㄇ from 冂, and so on). Each was checked by drawing the data over
  the real glyph.
- 11 (ㄊ ㄍ ㄑ ㄘ ㄛ ㄜ ㄝ ㄟ ㄢ ㄣ ㄥ) had no match and were traced by hand
  against the printed glyph. They live in `build/zhuyin-hand.json`.

The `from` field in `data/zhuyin.js` records which character's data was reused.
It is a note about the build, **not** a claim about where the symbol
historically came from — those are not always the same character.

See [THIRD-PARTY.md](THIRD-PARTY.md) for licences and attribution.
