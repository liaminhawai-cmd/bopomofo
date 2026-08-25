import json,sys
h=json.load(open('zhuyin-hand.json',encoding='utf-8')); h.pop('_comment',None)
sel=sys.argv[1:] if len(sys.argv)>1 else list(h)
cells=''
for z in sel:
    strokes=h[z]; pl=''
    for i,s in enumerate(strokes):
        pts=" ".join(f"{x},{y}" for x,y in s)
        pl+=f'<polyline points="{pts}" fill="none" stroke="#e00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
        pl+=f'<circle cx="{s[0][0]}" cy="{s[0][1]}" r="4" fill="#00c"/><text x="{s[0][0]}" y="{s[0][1]+2.2}" font-size="6" fill="#fff" text-anchor="middle" font-family="monospace">{i+1}</text>'
    cells+=f'<div><div class="c"><div class="glyph">{z}</div><svg viewBox="0 0 100 100">{pl}</svg></div><div class="lab">{z} ({len(strokes)})</div></div>'
open('verify.html','w').write(f'''<!DOCTYPE html><meta charset="utf-8"><style>
body{{background:#fff;margin:0;padding:6px;font-family:'WenQuanYi Zen Hei'}}
.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}}
.c{{position:relative;width:230px;height:230px;border:1px solid #999}}
.glyph{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:208px;line-height:1;color:#000}}
svg{{position:absolute;inset:0}} .lab{{font:12px monospace;text-align:center}}
</style><div class="g">{cells}</div>''')
