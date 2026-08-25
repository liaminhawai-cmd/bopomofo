# -*- coding: utf-8 -*-
import json,re
chars=[x['c'] for x in json.load(open('chars-built.json',encoding='utf-8'))]
g={}
for line in open('graphics.txt',encoding='utf-8'):
    o=json.loads(line)
    if o['character'] in chars: g[o['character']]=o
def rnum(m):
    v=float(m.group(0));  return str(int(round(v)))
out={}
for c in chars:
    o=g[c]
    strokes=[re.sub(r'-?\d+(?:\.\d+)?', rnum, p).replace('  ',' ') for p in o['strokes']]
    med=[[[int(round(x)),int(round(y))] for x,y in s] for s in o['medians']]
    out[c]={'s':strokes,'m':med}
json.dump(out,open('han-strokes.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('chars:',len(out))
