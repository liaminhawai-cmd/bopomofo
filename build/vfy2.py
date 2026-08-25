import json,sys
h=json.load(open('zhuyin-hand.json',encoding='utf-8')); h.pop('_comment',None)
grid=''
for i in range(5,100,5):
    maj=i%25==0
    grid+=f'<line x1="{i}" y1="0" x2="{i}" y2="100" stroke="{"#0a0" if maj else "#cde"}" stroke-width="{0.7 if maj else 0.3}"/>'
    grid+=f'<line x1="0" y1="{i}" x2="100" y2="{i}" stroke="{"#0a0" if maj else "#cde"}" stroke-width="{0.7 if maj else 0.3}"/>'
grid+=''.join(f'<text x="{i}" y="4" font-size="3.5" fill="#0a0" text-anchor="middle">{i}</text><text x="1.5" y="{i+1}" font-size="3.5" fill="#0a0">{i}</text>' for i in range(25,100,25))
cells=''
for z in sys.argv[1:]:
    pl=''
    for i,s in enumerate(h[z]):
        pts=" ".join(f"{x},{y}" for x,y in s)
        pl+=f'<polyline points="{pts}" fill="none" stroke="#e00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
        pl+=f'<circle cx="{s[0][0]}" cy="{s[0][1]}" r="3.5" fill="#00c"/><text x="{s[0][0]}" y="{s[0][1]+1.9}" font-size="5" fill="#fff" text-anchor="middle" font-family="monospace">{i+1}</text>'
    cells+=f'<div><div class="c"><div class="glyph">{z}</div><svg viewBox="0 0 100 100">{grid}{pl}</svg></div><div class="lab">{z} ({len(h[z])})</div></div>'
open('verify.html','w').write(f'''<!DOCTYPE html><meta charset="utf-8"><style>
body{{background:#fff;margin:0;padding:6px;font-family:'WenQuanYi Zen Hei'}}
.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}}
.c{{position:relative;width:235px;height:235px;border:1px solid #999}}
.glyph{{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:212px;line-height:1;color:#000}}
svg{{position:absolute;inset:0}} .lab{{font:12px monospace;text-align:center}}
</style><div class="g">{cells}</div>''')
