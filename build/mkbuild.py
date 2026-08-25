# -*- coding: utf-8 -*-
"""Characters a child can fuse from their parts, in the parts' real positions.

Each entry gives the frame layout, and the parts in the order the decomposition
lists them (so ⿰AB really is A on the left, B on the right), with the job each
part is doing:  sense = it carries the meaning,  sound = it carries the reading.
"""
import json
from py2zy import convert

LAYOUT={'⿰':'lr','⿱':'tb','⿵':'kamae','⿴':'kamae','⿸':'tare','⿺':'nyou'}
d={}
for line in open('dictionary.txt',encoding='utf-8'):
    o=json.loads(line); d[o['character']]=o
chars={x['c']:x for x in json.load(open('chars-built.json',encoding='utf-8'))}
rads={r['r']:r for r in json.load(open('radicals-built.json',encoding='utf-8'))}
radv={}
for r in json.load(open('radicals-built.json',encoding='utf-8')):
    radv[r['r']]=r['m']
    if r['v']: radv[r['v']]=r['m']

def reading(ch):
    e=d.get(ch,{}); py=(e.get('pinyin') or [None])[0]
    return convert(py) if py else ''

def gloss(ch):
    if ch in radv: return radv[ch]
    e=d.get(ch,{})
    defn=(e.get('definition') or '').split(';')[0].split(',')[0].strip()
    return defn[:22]

out=[];skipped=[]
for c,info in chars.items():
    e=d.get(c,{}); dec=e.get('decomposition') or ''
    if len(dec)<3 or dec[0] not in LAYOUT: skipped.append((c,dec,'layout')); continue
    parts=[p for p in dec[1:]]
    if len(parts)!=2 or any(p in '？?' for p in parts): skipped.append((c,dec,'parts')); continue
    if any(p in '开来' for p in parts): skipped.append((c,dec,'simplified piece')); continue
    ety=e.get('etymology') or {}
    t=ety.get('type')
    if t=='pictophonetic':
        sem,pho=ety.get('semantic'),ety.get('phonetic')
        roles=[('sense' if p==sem else 'sound' if p==pho else None) for p in parts]
        if None in roles or sem is None or pho is None: skipped.append((c,dec,'roles')); continue
    elif t=='ideographic':
        roles=['sense','sense']
    else:
        skipped.append((c,dec,'type '+str(t))); continue
    # A part only teaches something if the child can recognise it. The part
    # carrying the meaning must be a radical they have met; a part carrying the
    # sound only has to have a reading, because the reading is the whole point.
    ok=True
    for p,r in zip(parts,roles):
        if r=='sense' and p not in radv and p not in chars: ok=False
        if r=='sound' and not reading(p): ok=False
    if not ok: skipped.append((c,dec,'part not recognisable')); continue

    # Some hints describe a different breakdown from the one on screen
    # (光's hint talks about 儿 and 火; its parts are ⺌ and 兀). Show the hint
    # only when every character it names is one of the parts.
    hint=ety.get('hint','')
    named={ch for ch in hint if '\u4e00'<=ch<='\u9fff' or '\u2e80'<=ch<='\u2eff'}
    if not named <= (set(parts)|{c}): hint=''
    # Many hints are just a one-word gloss of the meaning part ("woman",
    # "water"). Those explain nothing on their own, and the app writes a
    # better line from the parts themselves, so only keep real sentences.
    if len(hint) < 18 or ' ' not in hint.strip(): hint=''
    if not hint and t=='ideographic':
        skipped.append((c,dec,'no usable explanation')); continue

    out.append({'c':c,'layout':LAYOUT[dec[0]],'zy':info['zy'],'m':info['m'],'hint':hint,
                'parts':[{'p':p,'role':r,'g':gloss(p),'zy':reading(p)}
                         for p,r in zip(parts,roles)]})
json.dump(out,open('build-built.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
import collections
print('buildable characters:',len(out))
print('by layout:',dict(collections.Counter(o['layout'] for o in out)))
print('sense+sound:',sum(1 for o in out if any(p['role']=='sound' for p in o['parts'])),
      '| both-meaning:',sum(1 for o in out if all(p['role']=='sense' for p in o['parts'])))
print('\nskipped:',len(skipped))
print(collections.Counter(s[2] for s in skipped))
