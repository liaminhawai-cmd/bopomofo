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
The CC BY-SA photos stay under that licence.

| File | Photo | By | Licence |
|---|---|---|---|
| `lookout.jpg` | [Entrance (3114224949)](https://commons.wikimedia.org/wiki/File:Entrance_(3114224949).jpg) | Phil Whitehouse | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `lakes.jpg` | [Ninety-Mile Beach at Lakes Entrance](https://commons.wikimedia.org/wiki/File:Ninety-Mile_Beach_at_Lakes_Entrance.JPG) | Roni | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `wall.jpg` | [The Great Wall of China at Jinshanling](https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg) | Severin.stalder | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `soldiers.jpg` | [51714-Terracota-Army](https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg) | xiquinhosilva | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `taoyuan.jpg` | [Tongde 5th. Street, Taoyuan (at Zhongzhen Road W)](https://commons.wikimedia.org/wiki/File:Tongde_5th._Street%2C_Taoyuan_%28at_Zhongzhen_Road_W%29.jpg) (cropped) | Kiyoteru Awaji | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `temple.jpg` | [2021 桃園景福宮](https://commons.wikimedia.org/wiki/File:2021_%E6%A1%83%E5%9C%92%E6%99%AF%E7%A6%8F%E5%AE%AE.jpg) (cropped) | Achehsieh | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `raohe-gate.jpg` | [East Entrance of Raohe Street Night Market 20150619 night](https://commons.wikimedia.org/wiki/File:East_Entrance_of_Raohe_Street_Night_Market_20150619_night.jpg) (cropped; the people blurred) | ironypoisoning | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `raohe.jpg` | [Raohe Street Night Market looking toward the gate, Taipei, June 2019](https://commons.wikimedia.org/wiki/File:Raohe_Street_Night_Market_looking_toward_the_gate%2C_Taipei%2C_June_2019.jpg) (cropped; the people blurred) | NevinThompson | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `sanxia.jpg` | [Sanxia Old Street 三峽民權老街 - panoramio](https://commons.wikimedia.org/wiki/File:Sanxia_Old_Street_%E4%B8%89%E5%B3%BD%E6%B0%91%E6%AC%8A%E8%80%81%E8%A1%97_-_panoramio.jpg) (cropped) | lienyuan lee | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `horns.jpg` | [Jinniujiao Croissant Store 金牛角祖師店 - panoramio](https://commons.wikimedia.org/wiki/File:Jinniujiao_Croissant_Store_%E9%87%91%E7%89%9B%E8%A7%92%E7%A5%96%E5%B8%AB%E5%BA%97_-_panoramio.jpg) (cropped) | lienyuan lee | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `zushi.jpg` | [Sanxia Qingshui Zushi Temple](https://commons.wikimedia.org/wiki/File:Sanxia_Qingshui_Zushi_Temple.jpg) (cropped) | Rutger van der Maar | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `avenue.jpg` | [Bacchus Marsh Avenue of Honour](https://commons.wikimedia.org/wiki/File:Bacchus_Marsh_Avenue_of_Honour.jpg) (cropped) | russhaines | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `bigapple.jpg` | [Big Apple](https://commons.wikimedia.org/wiki/File:Big_Apple.jpg) (cropped; brighter) | Bilby | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `boats.jpg` | [Fishing boats Lakes Entrance Victoria. (13277365844)](https://commons.wikimedia.org/wiki/File:Fishing_boats_Lakes_Entrance_Victoria._%2813277365844%29.jpg) (cropped) | Bernard Spragg | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `pelicans.jpg` | [Pelicans at the end of Jetty-1 (8531542585)](https://commons.wikimedia.org/wiki/File:Pelicans_at_the_end_of_Jetty-1_%288531542585%29.jpg) (cropped) | Sheba_Also | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `footbridge.jpg` | [Walking Bridge (24407455881)](https://commons.wikimedia.org/wiki/File:Walking_Bridge_%2824407455881%29.jpg) (cropped) | gérard | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `bermeo.jpg` | [Bermeo (1)](https://commons.wikimedia.org/wiki/File:Bermeo_%281%29.jpg) (cropped) | Alberto-g-rovi | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `rock.jpg` | [San Juan de Gaztelugatxe structure](https://commons.wikimedia.org/wiki/File:San_Juan_de_Gaztelugatxe_structure.jpg) (cropped) | Kumarmp82 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `rock-steps.jpg` | [Escaleras de San Juan de Gaztelugatxe](https://commons.wikimedia.org/wiki/File:Escaleras_de_San_Juan_de_Gaztelugatxe.JPG) | Andrés Basurto | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `rock-air.jpg` | [Gaztelugatxe vue du ciel avec ces escaliers](https://commons.wikimedia.org/wiki/File:Gaztelugatxe_vue_du_ciel_avec_ces_escaliers.jpg) | Clementp.fr | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `stkilda.jpg` | [St Kilda Beach, 2019](https://commons.wikimedia.org/wiki/File:Melbourne_(AU),_St_Kilda_Beach_--_2019_--_1590.jpg) | Dietmar Rabich | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `stkilda-pier.jpg` | [St Kilda Pier South](https://commons.wikimedia.org/wiki/File:St_Kilda_Pier_South_Stevage.jpg) (cropped and made flatter) | Stevage | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `lunapark.jpg` | [Looneypark](https://commons.wikimedia.org/wiki/File:Looneypark.jpg) (cropped) | Urgeback | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `mrt.jpg` | [C321 1120 interior on Bannan Line 20191226](https://commons.wikimedia.org/wiki/File:C321_1120_interior_on_Bannan_Line_20191226.jpg) | Mx. Granger | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `tram.webp` | [Yarra Trams No.959 City Circle 35](https://commons.wikimedia.org/wiki/File:(AUS-Victoria)_Yarra_Trams_No.959_City_Circle_35_2025-12-07.jpg) (cut out; the people in it blurred or taken out) | S5A-0043 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |

## Icons

`butterfly/fonts/story-emoji.woff2` is a part of Noto Color Emoji, Copyright 2021 Google Inc., under the SIL Open Font License 1.1
(`butterfly/fonts/LICENSE-Noto-Emoji.txt`). Made with `butterfly/tools/emoji.py`.

## Everything else

The pages, stylesheet, engine, build scripts, the hand-traced zhuyin strokes in
`build/zhuyin-hand.json`, and all the teaching content were written for this
repository.
