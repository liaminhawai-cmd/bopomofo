# -*- coding: utf-8 -*-
"""Pinyin -> Zhuyin. Used to derive readings from the dictionary rather than typing them by hand."""
INIT=[('zh','ㄓ'),('ch','ㄔ'),('sh','ㄕ'),('b','ㄅ'),('p','ㄆ'),('m','ㄇ'),('f','ㄈ'),('d','ㄉ'),
 ('t','ㄊ'),('n','ㄋ'),('l','ㄌ'),('g','ㄍ'),('k','ㄎ'),('h','ㄏ'),('j','ㄐ'),('q','ㄑ'),('x','ㄒ'),
 ('r','ㄖ'),('z','ㄗ'),('c','ㄘ'),('s','ㄙ')]
FIN={'iang':'ㄧㄤ','iong':'ㄩㄥ','uang':'ㄨㄤ','ueng':'ㄨㄥ','uai':'ㄨㄞ','uan':'ㄨㄢ','ian':'ㄧㄢ',
 'iao':'ㄧㄠ','ing':'ㄧㄥ','ong':'ㄨㄥ','eng':'ㄥ','ang':'ㄤ','van':'ㄩㄢ','iou':'ㄧㄡ','uei':'ㄨㄟ',
 'uen':'ㄨㄣ','ai':'ㄞ','ei':'ㄟ','ao':'ㄠ','ou':'ㄡ','an':'ㄢ','en':'ㄣ','er':'ㄦ','ia':'ㄧㄚ',
 'ie':'ㄧㄝ','iu':'ㄧㄡ','in':'ㄧㄣ','ua':'ㄨㄚ','uo':'ㄨㄛ','ui':'ㄨㄟ','un':'ㄨㄣ','ve':'ㄩㄝ',
 'vn':'ㄩㄣ','a':'ㄚ','o':'ㄛ','e':'ㄜ','i':'ㄧ','u':'ㄨ','v':'ㄩ'}
TONE={1:'',2:'ˊ',3:'ˇ',4:'ˋ',5:'˙'}
VOW={'ā':('a',1),'á':('a',2),'ǎ':('a',3),'à':('a',4),'ē':('e',1),'é':('e',2),'ě':('e',3),'è':('e',4),
 'ī':('i',1),'í':('i',2),'ǐ':('i',3),'ì':('i',4),'ō':('o',1),'ó':('o',2),'ǒ':('o',3),'ò':('o',4),
 'ū':('u',1),'ú':('u',2),'ǔ':('u',3),'ù':('u',4),'ǖ':('v',1),'ǘ':('v',2),'ǚ':('v',3),'ǜ':('v',4),
 'ü':('v',5),'ê':('e',5),'n':('n',5),'g':('g',5),'r':('r',5)}
def strip_tone(p):
    out=''; tone=5
    for ch in p:
        if ch in VOW and VOW[ch][1]!=5: out+=VOW[ch][0]; tone=VOW[ch][1]
        elif ch in ('ü',): out+='v'
        else: out+=ch
    return out,tone
def convert(pinyin):
    p,tone=strip_tone(pinyin.strip().lower())
    if not p: return ''
    # syllables written with y/w
    if p.startswith('yu'): p='v'+p[2:]
    elif p.startswith('yi'): p='i'+p[2:]
    elif p.startswith('y'): p='i'+p[1:]
    elif p.startswith('wu'): p='u'+p[2:]
    elif p.startswith('w'): p='u'+p[1:]
    init=''; rest=p
    for k,v in INIT:
        if p.startswith(k): init=v; rest=p[len(k):]; break
    # ju/qu/xu/yu -> ü
    if init in ('ㄐ','ㄑ','ㄒ') and rest.startswith('u'): rest='v'+rest[1:]
    # zhi chi shi ri zi ci si -> bare initial
    if rest=='i' and init in ('ㄓ','ㄔ','ㄕ','ㄖ','ㄗ','ㄘ','ㄙ'): fin=''
    else:
        fin=FIN.get(rest)
        if fin is None: return None
    mark=TONE[tone]
    return (mark+init+fin) if tone==5 else (init+fin+mark)
if __name__=='__main__':
    tests={'yī':'ㄧ','èr':'ㄦˋ','sān':'ㄙㄢ','sì':'ㄙˋ','wǔ':'ㄨˇ','liù':'ㄌㄧㄡˋ','qī':'ㄑㄧ',
     'bā':'ㄅㄚ','jiǔ':'ㄐㄧㄡˇ','shí':'ㄕˊ','rén':'ㄖㄣˊ','dà':'ㄉㄚˋ','xiǎo':'ㄒㄧㄠˇ',
     'shuǐ':'ㄕㄨㄟˇ','huǒ':'ㄏㄨㄛˇ','mù':'ㄇㄨˋ','yuè':'ㄩㄝˋ','shān':'ㄕㄢ','kǒu':'ㄎㄡˇ',
     'ěr':'ㄦˇ','xīn':'ㄒㄧㄣ','tiān':'ㄊㄧㄢ','bái':'ㄅㄞˊ','niú':'ㄋㄧㄡˊ','yáng':'ㄧㄤˊ',
     'mǎ':'ㄇㄚˇ','niǎo':'ㄋㄧㄠˇ','yú':'ㄩˊ','kàn':'ㄎㄢˋ','zǒu':'ㄗㄡˇ','chī':'ㄔ',
     'mén':'ㄇㄣˊ','xué':'ㄒㄩㄝˊ','lǎo':'ㄌㄠˇ','péng':'ㄆㄥˊ','yǒu':'ㄧㄡˇ','huáng':'ㄏㄨㄤˊ',
     'qīng':'ㄑㄧㄥ','yǔ':'ㄩˇ','fēng':'ㄈㄥ','yún':'ㄩㄣˊ','huā':'ㄏㄨㄚ','shù':'ㄕㄨˋ',
     'zhōng':'ㄓㄨㄥ','guó':'ㄍㄨㄛˊ','wǒ':'ㄨㄛˇ','nǐ':'ㄋㄧˇ','tā':'ㄊㄚ','de':'˙ㄉㄜ'}
    bad=[(k,v,convert(k)) for k,v in tests.items() if convert(k)!=v]
    print(f"{len(tests)-len(bad)}/{len(tests)} correct")
    for k,exp,got in bad: print(" MISMATCH",k,"expected",exp,"got",got)
