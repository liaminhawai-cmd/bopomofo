#!/usr/bin/env python3
"""Every picture character (emoji) the game uses → ../fonts/story-emoji.woff2, so they look the same on every device
   and new ones are not missing on older ones. Run again after using a new emoji.
   Needs fonttools and brotli, and the font from npm: @fontsource/noto-color-emoji (files/noto-color-emoji-emoji-400-normal.woff2).
   Run from butterfly/:  python3 tools/emoji.py path/to/noto-color-emoji-emoji-400-normal.woff2"""
import glob, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('*.js') + glob.glob('../data/*.js') + ['index.html', '../app.js'] if 'phonics-audio' not in f)
TEXT_STYLE = set(map(ord, '▶◀■▸◂←→↔♀♂✓✕✗#*0123456789©®™'))
want = {ord(c) for c in text if ord(c) > 0x2000 and not 0x2e80 <= ord(c) <= 0xffef} - TEXT_STYLE | {0x200d, 0xfe0f}
font = TTFont(sys.argv[1]); have = set(font.getBestCmap())
o = subset.Options(); o.layout_features = ['*']; o.flavor = 'woff2'
s = subset.Subsetter(o); s.populate(unicodes=want & have | {0x2640, 0x2642} & have); s.subset(font); font.flavor = 'woff2'; font.save('fonts/story-emoji.woff2')
got = sorted(want & have - {0x200d, 0xfe0f}); rs = []
for c in got:
    if rs and rs[-1][1] == c - 1: rs[-1][1] = c
    else: rs.append([c, c])
rng = ', '.join('U+%X' % a if a == b else 'U+%X-%X' % (a, b) for a, b in rs) + ', U+200D, U+FE0F, U+2640, U+2642'
face = "@font-face { font-family: 'Story Emoji'; src: url(fonts/story-emoji.woff2) format('woff2'); font-display: block; unicode-range: " + rng + '; }'
css = open('game.css', encoding='utf8').read(); css = re.sub(r"@font-face \{ font-family: 'Story Emoji'.*\n", '', css)
open('game.css', 'w', encoding='utf8').write(css.replace("@font-face { font-family: 'Andika'", face + "\n@font-face { font-family: 'Andika'", 1))
print(len(got), 'pictures. Not in the font:', ''.join(sorted(chr(c) for c in want - have if c > 0x2600)))
