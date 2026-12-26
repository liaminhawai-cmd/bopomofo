# Third-party data and licences

## Make Me a Hanzi

<https://github.com/skishore/makemeahanzi>

Two of its data files were used at build time. Neither is committed here; what
is committed is an extract covering only the 136 characters this app teaches.

### `data/han-strokes.js` — derived from `graphics.txt`

Per-stroke outlines and centre lines. `graphics.txt` is itself derived from two
free fonts by Arphic Technology Co., Ltd.:

- Arphic PL KaitiM GB
- Arphic PL UKai

It is distributed under the **Arphic Public License**, and so is the extract in
this repository. The licence permits redistribution and modification provided
the licence travels with the data and changes are noted.

Changes made here: only the 136 characters used by this app were kept, and
coordinates were rounded to whole numbers to reduce file size. No stroke was
added, removed or reshaped.

The Arphic Public License text is at
<http://ftp.gnu.org/non-gnu/chinese-fonts-truetype/LICENSE>. It is not vendored
in this repository because that host was not reachable from the machine that
built this; if you want a local copy, drop the file in beside this one.

The outlines of 林 and 森 in `butterfly/jigsaw.js` come from the same source and
licence (through the `hanzi-writer-data` 2.0.1 package), unchanged.

### `data/characters.js` and `data/radicals.js` — partly derived from `dictionary.txt`

The radical, stroke count and pinyin of each character come from
`dictionary.txt`, which is derived from
[Unihan](http://unicode.org/charts/unihan.html) and
[CJKlib](https://github.com/cburgmer/cjklib) and is distributed under the
**GNU Lesser General Public License, version 3 or later**. The full text is in
[`LGPL.txt`](LGPL.txt).

Everything else in those files — the choice of characters, the English
meanings, the example words, the topic groups, the Grade 1/2 split, the
read/write split, the radical meanings and the teaching lines — was written for
this app and is not derived from `dictionary.txt`.

Pinyin from `dictionary.txt` was converted to zhuyin by `build/py2zy.py`.
Readings were then checked, and Taiwan readings were used where they differ
from the Mainland ones in the source.

## Recorded audio

`data/zhuyin-audio.js` holds one recording per symbol, carried over unchanged
from the original single-file version of this app. Provenance beyond that is
not recorded here — if these need to be republished under a specific licence,
check with whoever made the original file before relying on them.

`butterfly/phonics-audio.js` holds one short clip per English sound: the repo
owner's own recordings, from <https://github.com/liaminhawai-cmd/Phonics>
(`recordings/au/phonemes`). Made by `butterfly/tools/my-sounds.py`.

## 外公's Mandarin lines

`butterfly/audio/waigong/zh/` was made with [Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache License 2.0), a stock voice.

## Photos

In `butterfly/photos/`, from [Wikimedia Commons](https://commons.wikimedia.org/). Each was made smaller. The credit also shows in the game.
The two CC BY-SA photos stay under that licence.

| File | Photo | By | Licence |
|---|---|---|---|
| `lookout.jpg` | [Entrance (3114224949)](https://commons.wikimedia.org/wiki/File:Entrance_(3114224949).jpg) | Phil Whitehouse | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `lakes.jpg` | [Ninety-Mile Beach at Lakes Entrance](https://commons.wikimedia.org/wiki/File:Ninety-Mile_Beach_at_Lakes_Entrance.JPG) | Roni | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `wall.jpg` | [The Great Wall of China at Jinshanling](https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg) | Severin.stalder | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `soldiers.jpg` | [51714-Terracota-Army](https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg) | xiquinhosilva | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `tram.webp` | [Yarra Trams No.959 City Circle 35](https://commons.wikimedia.org/wiki/File:(AUS-Victoria)_Yarra_Trams_No.959_City_Circle_35_2025-12-07.jpg) (cut out; the people in it blurred or taken out) | S5A-0043 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |

## Icons

`butterfly/fonts/story-emoji.woff2` is a part of Noto Color Emoji, Copyright 2021 Google Inc., under the SIL Open Font License 1.1
(`butterfly/fonts/LICENSE-Noto-Emoji.txt`). Made with `butterfly/tools/emoji.py`.

## Everything else

The pages, stylesheet, engine, build scripts, the hand-traced zhuyin strokes in
`build/zhuyin-hand.json`, and all the teaching content were written for this
repository.
