# -*- coding: utf-8 -*-
import json
from radicals import RADICALS
SIMP_ONLY=set('开来')   # 儿 is a real traditional radical, not a simplification
d={}
for line in open('dictionary.txt',encoding='utf-8'):
    o=json.loads(line); d[o['character']]=o
chars={x['c']:x for x in json.load(open('chars-built.json',encoding='utf-8'))}
out=[];warn=[]
for rad,variant,mean,teach,exs in RADICALS:
    keep=[]
    for e in exs:
        actual=d.get(e,{}).get('radical','')
        ok = actual in (rad,variant) or (variant and actual==variant)
        if not ok:
            warn.append((rad,e,actual,'dictionary says '+actual)); continue
        # The point of an example is that the child can SEE the part in it.
        # Keep it only if the radical really is one of the character's pieces,
        # or the character simply is the radical standing on its own.
        dec=d.get(e,{}).get('decomposition','')
        # The dictionary spells some traditional components with the nearest
        # Unicode point, which is sometimes the Mainland simplification.
        # This app is Traditional only, so drop the breakdown rather than show
        # one: the character stays as an example, just without "= x + y".
        if any(c in SIMP_ONLY for c in dec): dec=''
        if '？' in dec or '?' in dec: dec=''   # dictionary could not name a piece
        pieces=set(''.join(c for c in dec if not ('\u2ff0'<=c<='\u2fff')))
        if dec=='' and e!=rad and actual in (rad,variant):
            keep.append({'c':e,'zy':chars[e]['zy'] if e in chars else '',
                         'm':chars[e]['m'] if e in chars else '','dec':''})
            continue
        if e!=rad and not (rad in pieces or (variant and variant in pieces)):
            warn.append((rad,e,actual,'part not visible in '+dec)); continue
        keep.append({'c':e,'zy':chars[e]['zy'] if e in chars else '',
                     'm':chars[e]['m'] if e in chars else '','dec':dec})
    out.append({'r':rad,'v':variant,'m':mean,'t':teach,'ex':keep})
json.dump(out,open('radicals-built.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print('radicals:',len(out),'examples kept:',sum(len(r['ex']) for r in out))
if warn:
    print('\nDROPPED:')
    for r,e,a,why in warn: print(f'  {r}: {e} — {why}')
