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

# 🌱 is our own picture: three seeds, and one of them has just started to grow. (Noto's is a plant, and the story says "seeds".)
# Drawn in a 100 x 100 box, y down. The font holds each picture twice: COLR (Chrome, Firefox) and SVG (Safari).
import math
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib.tables import otTables as ot
from fontTools.ttLib.tables.C_P_A_L_ import Color
BODY = 'M0 -27 C13 -15 20 2 15 14 C10 26 -10 26 -15 14 C-20 2 -13 -15 0 -27Z'
SHADE = 'M0 -27 C13 -15 20 2 15 14 C10 26 -10 26 -15 14 C-4 20 6 14 8 2 C9 -8 5 -18 0 -27Z'
SHINE = 'M-6 -9 C-11 -2 -12 5 -10 10 C-8 12 -6 11 -6 8 C-7 3 -6 -2 -3 -7 C-3 -10 -5 -10 -6 -9Z'
def seed(x, y, s, turn, a, b, c): return [(d, k, x, y, s, turn) for d, k in ((BODY, a), (SHADE, b), (SHINE, c))]
SEEDS = seed(27, 70, 1.0, -28, '#b9793d', '#935a29', '#e6b67e') + seed(78, 74, .86, 34, '#a96a33', '#824d22', '#dca770') \
    + [('M-2 0 C-3 -8 -1 -13 0 -19 L4 -18 C3 -12 2 -7 3 0Z', '#6fae3c', 52, 35, 1, 0), ('M1 -17 C-3 -29 -15 -30 -21 -26 C-18 -16 -8 -12 1 -17Z', '#8ccb4d', 52, 35, 1, 0), ('M2 -17 C5 -28 16 -31 23 -27 C20 -17 11 -12 2 -17Z', '#7bbd42', 52, 35, 1, 0)] \
    + seed(52, 63, 1.36, 0, '#c98a4b', '#a2652f', '#f0c794')
def draw_seeds(font):
    name = font.getBestCmap()[0x1f331]; colr = font['COLR'].table; layers = colr.LayerList.Paint; first = len(layers); pal = font['CPAL']; order = font.getGlyphOrder(); svg = []
    for i, (d, colour, x, y, s, turn) in enumerate(SEEDS):
        a = math.radians(turn); m = (s * math.cos(a), s * math.sin(a), -s * math.sin(a), s * math.cos(a), x, y); g = 'seed%d' % i
        pen = TTGlyphPen(None); parse_path(d, TransformPen(TransformPen(Cu2QuPen(pen, 1, reverse_direction=False), (11.2, 0, 0, -11.2, 78, 896)), m))
        font['glyf'][g] = pen.glyph(); font['glyf'][g].recalcBounds(font['glyf']); font['hmtx'][g] = (1275, font['glyf'][g].xMin); font['vmtx'][g] = font['vmtx'][name]
        for p in pal.palettes: p.append(Color(int(colour[5:7], 16), int(colour[3:5], 16), int(colour[1:3], 16), 255))
        fill = ot.Paint(); fill.Format = ot.PaintFormat.PaintSolid; fill.PaletteIndex = len(pal.palettes[0]) - 1; fill.Alpha = 1.0
        paint = ot.Paint(); paint.Format = ot.PaintFormat.PaintGlyph; paint.Glyph = g; paint.Paint = fill; layers.append(paint)
        svg.append('<path transform="translate(78 -896) scale(11.2) matrix(%s)" d="%s" fill="%s"/>' % (' '.join('%.3f' % v for v in m), d, colour))
    pal.numPaletteEntries = len(pal.palettes[0]); colr.LayerList.LayerCount = len(layers)
    top = next(r for r in colr.BaseGlyphList.BaseGlyphPaintRecord if r.BaseGlyph == name).Paint; top.FirstLayerIndex = first; top.NumLayers = len(SEEDS)
    gid = font.getGlyphID(name)
    for doc in font['SVG '].docList:
        if doc.startGlyphID <= gid <= doc.endGlyphID:
            new = re.sub(r'(<g id="glyph%d"[^>]*?)(/>|>.*?</g>(?=<g id="glyph|</svg>|\s*<g id="glyph|\s*</svg>))' % gid, lambda m: '<g id="glyph%d">' % gid + ''.join(svg) + '</g>', doc.data, count=1, flags=re.S)
            assert new != doc.data, 'SVG seeds'; doc.data = new
if 0x1f331 in want:
    font = TTFont('fonts/story-emoji.woff2'); draw_seeds(font); font.flavor = 'woff2'; font.save('fonts/story-emoji.woff2')
got = sorted(want & have - {0x200d, 0xfe0f}); rs = []
for c in got:
    if rs and rs[-1][1] == c - 1: rs[-1][1] = c
    else: rs.append([c, c])
rng = ', '.join('U+%X' % a if a == b else 'U+%X-%X' % (a, b) for a, b in rs) + ', U+200D, U+FE0F, U+2640, U+2642'
face = "@font-face { font-family: 'Story Emoji'; src: url(fonts/story-emoji.woff2) format('woff2'); font-display: block; unicode-range: " + rng + '; }'
css = open('game.css', encoding='utf8').read(); css = re.sub(r"@font-face \{ font-family: 'Story Emoji'.*\n", '', css)
open('game.css', 'w', encoding='utf8').write(css.replace("@font-face { font-family: 'Andika'", face + "\n@font-face { font-family: 'Andika'", 1))
print(len(got), 'pictures. Not in the font:', ''.join(sorted(chr(c) for c in want - have if c > 0x2600)))
