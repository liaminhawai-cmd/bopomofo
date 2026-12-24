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

`butterfly/phonics-audio.js` holds one short clip per English sound. The clips
are cut from words spoken by the Piper voice `en_GB-cori-medium`
(<https://github.com/rhasspy/piper>), which was trained on LibriVox recordings
and is in the public domain. Made by `butterfly/tools/phonics-audio.py`.

## Everything else

The pages, stylesheet, engine, build scripts, the hand-traced zhuyin strokes in
`build/zhuyin-hand.json`, and all the teaching content were written for this
repository.
