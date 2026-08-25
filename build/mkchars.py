# -*- coding: utf-8 -*-
import json,sys
from py2zy import convert
from chars import CHARS
# Taiwan (zh-TW) readings that differ from the Mainland pinyin in the source dictionary.
TW_OVERRIDE={'期':'ㄑㄧˊ','誰':'ㄕㄟˊ','髮':'ㄈㄚˇ','液':'ㄧˋ','企':'ㄑㄧˋ'}
# Reading to use in these entries where the character is polyphonic.
FIX={'長':'ㄔㄤˊ','的':'˙ㄉㄜ','了':'˙ㄌㄜ','和':'ㄏㄜˊ','會':'ㄏㄨㄟˋ','少':'ㄕㄠˇ','校':'ㄒㄧㄠˋ',
     'ㄧ':'ㄧ','中':'ㄓㄨㄥ','分':'ㄈㄣ','行':'ㄒㄧㄥˊ','子':'ㄗˇ'}
g={};d={}
for line in open('graphics.txt',encoding='utf-8'):
    o=json.loads(line); g[o['character']]=o
for line in open('dictionary.txt',encoding='utf-8'):
    o=json.loads(line); d[o['character']]=o
out=[];missing=[];multi=[]
for ch,mean,word,wmean,grade,write,unit in CHARS:
    if ch not in g or ch not in d: missing.append(ch); continue
    e=d[ch]; pys=e.get('pinyin') or []
    if ch in FIX: zy=FIX[ch]
    elif ch in TW_OVERRIDE: zy=TW_OVERRIDE[ch]
    elif pys:
        zy=convert(pys[0])
        if len(pys)>1: multi.append((ch,pys,zy))
    else: zy=None
    if zy is None: missing.append(ch+'(no reading)'); continue
    out.append({'c':ch,'zy':zy,'py':pys[0] if pys else '','m':mean,'w':word,'wm':wmean,
                'g':grade,'wr':bool(write),'u':unit,'r':e.get('radical',''),
                's':len(g[ch]['strokes']),
                'dec':e.get('decomposition',''),
                'ety':(e.get('etymology') or {}).get('hint','')})
json.dump(out,open('chars-built.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
print('built',len(out),'missing',missing)
print('\npolyphonic (first reading used) — review:')
for ch,pys,zy in multi: print(f'  {ch}  {pys}  -> {zy}')
