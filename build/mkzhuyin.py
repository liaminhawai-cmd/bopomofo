import json
SRC={'ㄅ':'勹','ㄆ':'夂','ㄇ':'冂','ㄈ':'匚','ㄉ':'刀','ㄋ':'乃','ㄌ':'力','ㄎ':'丂','ㄏ':'厂',
     'ㄐ':'丩','ㄒ':'丁','ㄓ':'屮','ㄔ':'彳','ㄕ':'尸','ㄖ':'日','ㄗ':'卩','ㄙ':'厶','ㄚ':'丫',
     'ㄞ':'万','ㄠ':'幺','ㄡ':'又','ㄤ':'尢','ㄦ':'儿','ㄧ':'一','ㄨ':'乂','ㄩ':'凵'}
ORDER="ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ"
g={}
for line in open('graphics.txt',encoding='utf-8'):
    d=json.loads(line); g[d['character']]=d
hand=json.load(open('zhuyin-hand.json',encoding='utf-8')); hand.pop('_comment',None)

def from_han(ch):
    med=[[[x/10.24,(900-y)/10.24] for x,y in s] for s in g[ch]['medians']]
    return med

def norm(strokes, pad=10):
    xs=[p[0] for s in strokes for p in s]; ys=[p[1] for s in strokes for p in s]
    x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
    w,hgt=x1-x0,y1-y0; sc=(100-2*pad)/max(w,hgt,1e-6)
    ox=(100-w*sc)/2-x0*sc; oy=(100-hgt*sc)/2-y0*sc
    return [[[round(x*sc+ox,1),round(y*sc+oy,1)] for x,y in s] for s in strokes]

out={}
for z in ORDER:
    raw = from_han(SRC[z]) if z in SRC else hand[z]
    out[z]={'strokes':norm(raw),'source':SRC.get(z,'')}
json.dump(out,open('zhuyin-strokes.json','w',encoding='utf-8'),ensure_ascii=False)
print('built',len(out),'symbols; stroke counts:',{z:len(v['strokes']) for z,v in out.items()})
