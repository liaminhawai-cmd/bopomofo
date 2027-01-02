#!/usr/bin/env python3
"""Which letters make which sound, for every English word in the game → ../phonics.js
   Needs piper-tts (for its English pronunciations):  pip install --target DIR piper-tts
   Run from butterfly/:  PYTHONPATH=DIR python3 tools/phonics.py
   Words it cannot split are listed at the end; add them to FIX."""
import unicodedata
import glob, json, re, sys
from piper_tts.phonemize_espeak import EspeakPhonemizer

# spelling → sounds it can make. The first is the usual one.
G = {
 'a':'a A: O eI O: @ E I i:', 'b':'b', 'c':'k s', 'd':'d', 'e':'E i: @ I i', 'f':'f v', 'g':'g dZ', 'h':'h', 'i':'I aI @ i: i j', 'j':'dZ', 'k':'k', 'l':'l',
 'm':'m', 'n':'n N', 'o':'O @U V u: @ U I w+V', 'p':'p', 'q':'k', 'r':'r @', 's':'s z S Z', 't':'t S tS', 'u':'V U u: j+u: @ w I j+@', 'v':'v', 'w':'w', 'x':'k+s g+z z', 'y':'j I i: i aI', 'z':'z s',
 'sh':'S', 'ch':'tS k S', 'tch':'tS', 'th':'T D t', 'ck':'k', 'ng':'N N+g', 'nk':'N+k', 'wh':'w h', 'ph':'f', 'qu':'k+w k', 'dge':'dZ', 'ge':'dZ Z', 'ce':'s', 'se':'s z', 've':'v', 'ze':'z', 'che':'S', 'gh':'f g', 'gu':'g', 'kn':'n', 'wr':'r', 'mb':'m', 'gn':'n',
 'bb':'b', 'cc':'k k+s', 'dd':'d', 'ff':'f', 'gg':'g', 'll':'l', 'mm':'m', 'nn':'n', 'pp':'p', 'rr':'r', 'ss':'s S', 'tt':'t', 'zz':'z', 'sc':'s', 'st':'s',
 'ee':'i: I', 'ea':'i: E eI i:+@', 'oo':'u: U V O:', 'ai':'eI E @', 'ay':'eI E', 'oa':'@U O:', 'ow':'aU @U', 'ou':'aU u: V @U U @ O: O', 'oi':'OI', 'oy':'OI', 'ie':'aI i: i E I', 'igh':'aI', 'eigh':'eI', 'ei':'i: eI aI E', 'ey':'i: i eI', 'ue':'u: j+u:', 'ew':'u: j+u:', 'ui':'u: I', 'oe':'@U u: V', 'au':'O: O A:', 'aw':'O:', 'ough':'O: u: @U aU V+f O+f', 'augh':'O: A:+f', 'uy':'aI', 'ye':'aI', 'eye':'aI', 'eau':'j+u: @U',
 'ar':'A: O: @', 'or':'O: @ 3:', 'er':'@ 3:', 'ir':'3:', 'ur':'3: @', 'ear':'I@ 3: e@ A:', 'eer':'I@', 'ere':'e@ I@ 3:', 'air':'e@', 'are':'e@ A:', 'eir':'e@', 'ore':'O:', 'oor':'O:', 'our':'aU@ O: @', 'ire':'aI@ @', 'ier':'I@', 'ure':'j+U@ U@ @ O:', 'ey\'re':'e@', 'eyr':'e@', 're':'@', 'al':'O: A: @l', 'le':'@l', 'el':'@l', 'il':'@l', 'ol':'@U', 'oul':'U', 'ed':'d t', 'es':'z', 'ti':'S', 'ci':'S', 'si':'Z', 'our':'aU@ O: @', 'ower':'aU@', 'wor':'w+3:', 'ar':'A: O: @',
}
SILENT = 'e h b k w t l u g d n i c o p s'.split()
IPA = [('tʃ','tS'),('dʒ','dZ'),('aɪə','aI@'),('aʊə','aU@'),('eɪ','eI'),('aɪ','aI'),('ɔɪ','OI'),('aʊ','aU'),('əʊ','@U'),('oʊ','@U'),('ɪə','I@'),('iə','I@'),('eə','e@'),('ɛə','e@'),('ʊə','U@'),('əl','@l'),('iː','i:'),('uː','u:'),('ɑː','A:'),('ɔː','O:'),('ɜː','3:'),('ʃ','S'),('ʒ','Z'),('θ','T'),('ð','D'),('ŋ','N'),('ɡ','g'),('ɹ','r'),('ɾ','t'),('a','a'),('æ','a'),('ɛ','E'),('e','E'),('ɪ','I'),('i','i'),('ɒ','O'),('ʌ','V'),('ʊ','U'),('u','u:'),('ə','@'),('ɐ','@'),('ᵻ','I'),('ɚ','@'),('o','O:'),('ɔ','O:'),('ɜ','3:'),('x','k')] + [(c,c) for c in 'pbtdkgfvszmnlrwjh']
FIX = {   # word: letters/sound ...   '-' says nothing, '~' works with the vowel before it (cake)
    'miren': 'm/m i/I r/r e/E n/n',
 'the':'th/D e/@', 'a':'a/@', 'to':'t/t o/u:', 'of':'o/O f/v', 'i':'i/aI', 'one':'one/w+V+n', 'once':'on/w+V+n ce/s', 'two':'tw/t o/u:', 'who':'wh/h o/u:', 'said':'s/s ai/E d/d', 'was':'w/w a/O s/z', 'you':'y/j ou/u:', 'your':'y/j our/O:', 'are':'are/A:', 'and':'a/a n/n d/d', 'for':'f/f or/O:', 'my':'m/m y/aI', 'he':'h/h e/i:', 'she':'sh/S e/i:', 'we':'w/w e/i:', 'me':'m/m e/i:', 'be':'b/b e/i:', 'his':'h/h i/I s/z', 'has':'h/h a/a s/z', 'can':'c/k a/a n/n', 'that':'th/D a/a t/t', 'at':'a/a t/t', 'from':'f/f r/r o/O m/m', 'mr':'mr/m+I+s+t+@', 'mrs':'mrs/m+I+s+I+z', 'ow':'ow/aU', 'live':'l/l i/I ve/v', 'lives':'l/l i/I v/v es/z', 'our':'our/aU@', 'hello':'h/h e/E ll/l o/@U', 'than':'th/D a/a n/n', 'into':'i/I n/n t/t o/u:', 'onto':'o/O n/n t/t o/u:', 'tongue':'t/t o/V ngue/N',
 'straight':'s/s t/t r/r aigh/eI t/t', 'vegetable':'v/v e/E g/dZ e/- t/t a/@ b/b le/@l', 'vegetables':'v/v e/E g/dZ e/- t/t a/@ b/b le/@l s/z', 'captain':'c/k a/a p/p t/t ai/@ n/n', 'mountain':'m/m ou/aU n/n t/t ai/@ n/n', 'question':'qu/k+w e/E s/s ti/tS o/@ n/n', 'questions':'qu/k+w e/E s/s ti/tS o/@ n/n s/z',
 'everyone':'e/E ve/v r/r y/i: one/w+V+n', 'someone':'s/s o/V m/m e/- one/w+V+n', 'anyone':'a/E n/n y/i: one/w+V+n', 'careful':'c/k are/e@ f/f u/@ l/l', 'carefully':'c/k are/e@ f/f u/@ ll/l y/i:', 'story':'s/s t/t or/O: y/i:', 'stories':'s/s t/t or/O: ie/i: s/z', 'giant':'g/dZ i/aI a/@ n/n t/t', 'hero':'h/h er/I@ o/@U', 'heroes':'h/h er/I@ oe/@U s/z', 'diary':'d/d i/aI a/@ r/r y/i:', 'quiet':'qu/k+w i/aI e/@ t/t', 'real':'r/r ea/I@ l/l', 'weird':'w/w eir/I@ d/d', 'nearest':'n/n ear/I@ e/E s/s t/t', 'broccoli':'b/b r/r o/O cc/k o/@ l/l i/i:', 'ideas':'i/aI d/d ea/I@ s/z', 'idea':'i/aI d/d ea/I@', 'parent':'p/p are/e@ n/n t/t', 'ones':'one/w+V+n s/z', 'ok':'o/@U k/k+eI', 'st':'s/s t/eI+n+t', 'kilda':'k/k i/I l/l d/d a/@', 'luna':'l/l u/u: n/n a/@', "g'day":"g/g '/I d/d ay/eI", 'taiwan':'t/t ai/aI w/w a/A: n/n', 'taipei':'t/t ai/aI p/p ei/eI', 'australia':'au/O s/s t/t r/r a/eI l/l ia/i:+@', 'symbols':'s/s y/I m/m b/b ol/@l s/z', 'happiest':'h/h a/a pp/p i/i: e/E s/s t/t', 'silliest':'s/s i/I ll/l i/i: e/E s/s t/t', 'stinkiest':'s/s t/t i/I nk/N+k i/i: e/E s/s t/t', 'triangle':'t/t r/r i/aI a/a ng/N+g le/@l', 'grandad':'g/g r/r a/a n/n d/d a/a d/d', 'alarm':'a/@ l/l ar/A: m/m', 'aloud':'a/@ l/l ou/aU d/d',
 'people':'p/p eo/i: p/p le/@l',
 # Melbourne says these with a short a
 'pants':'p/p a/a n/n t/t s/s', 'lantern':'l/l a/a n/n t/t er/@ n/n', 'lanterns':'l/l a/a n/n t/t er/@ n/n s/z',
 'dance':'d/d a/a n/n ce/s', 'dances':'d/d a/a n/n c/s es/I+z', 'danced':'d/d a/a n/n c/s ed/t', 'dancing':'d/d a/a n/n c/s i/I ng/N', 'chance':'ch/tS a/a n/n ce/s', 'plant':'p/p l/l a/a n/n t/t', 'plants':'p/p l/l a/a n/n t/t s/s', 'planted':'p/p l/l a/a n/n t/t e/I d/d',
}
P = EspeakPhonemizer()
def sounds(w):
    s = ''.join(c for snt in P.phonemize('en-gb-x-rp', w) for c in snt)
    s = re.sub('[ˈˌ.,!? \u0329‿]', '', s); out = []
    while s:
        for k, v in IPA:
            if s.startswith(k): out.append(v); s = s[len(k):]; break
        else: return None
    return out
SAME = {('i','i:'),('i:','i'),('I','i'),('i','I'),('@','V'),('@','a'),('@','O'),('@','E'),('I','E'),('@','@U'),('@','A:'),('I','@')}
def split(w, ph):
    best = {(0, 0): (0, [])}
    full = ''.join(ph)
    for i in range(len(w)):
        for (a, b), (cost, path) in [(k, v) for k, v in best.items() if k[0] == i]:
            def put(n, m, c, step):
                k = (i + n, m)
                if k not in best or best[k][0] > cost + c: best[k] = (cost + c, path + [step])
            if w[i] == "'": put(1, b, 0, ("'", '-')); 
            for n in range(1, 5):
                g = w[i:i+n]
                if len(g) < n or g not in G: continue
                for r, opt in enumerate(G[g].split()):
                    want = opt.split('+')
                    if ph[b:b+len(want)] == want: put(n, b + len(want), 1 + .12 * r - .25 * (n - 1) + (.3 if g == 'es' else 0), (g, opt))
                    elif opt == '@l' and ph[b:b+2] == ['@', 'l']: put(n, b + 2, 1, (g, opt))
            if w[i] in SILENT: put(1, b, 1.6 if w[i] != 'e' else 1.1, (w[i], '-'))
    r = best.get((len(w), len(ph)))
    if not r: return None
    p = r[1]
    for k in range(2, len(p)):   # cake: the e works with the a
        if p[k] == ('e', '-') and len(p[k-2][0]) == 1 and p[k-2][0] in 'aeiouy' and p[k-2][1] in ('eI','i:','aI','@U','u:','j+u:'): p[k] = ('e', '~')
    if len(p) > 2 and p[-1] == ('es', 'z') and p[-2] == ('i', 'I'): p[-2:] = [('ie', 'i:'), ('s', 'z')]   # worries
    # happy, happily, goldie: the end says ee
    for k in (len(p) - 1, len(p) - 2):
        if k > 0 and p[k][0] in ('y', 'ie') and p[k][1] == 'I' and all(x[0] in ('s', 'd') for x in p[k+1:]): p[k] = (p[k][0], 'i:')
    return p
def words():
    out = set()
    for f in glob.glob('*.js'):
        if f in ('phonics.js', 'phonics-audio.js', 'readings.js', 'scene-art.js', 'cast-art.js'): continue
        for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`([^`]*)`", open(f, encoding='utf8').read()):
            t = (m.group(1) or m.group(2) or m.group(3) or '').replace("\\'", "'")
            t = ''.join(c for c in unicodedata.normalize('NFD', t) if not 0x300 <= ord(c) <= 0x36f)
            if '<' in t or 'px' in t or '{ ' in t: continue
            out |= {x.strip("'").lower() for x in re.findall(r"[A-Za-z']+", t)}
    return sorted(x for x in out if x)
if __name__ == '__main__':
    done, bad = {}, []
    for w in words():
        if w in FIX: done[w] = FIX[w]; continue
        ph = sounds(w); r = ph and split(w, ph)
        if r: done[w] = ' '.join(a + '/' + b for a, b in r)
        else: bad.append((w, ph))
    if len(sys.argv) > 1: json.dump([done, bad], open(sys.argv[1], 'w'))
    else:
        open('phonics.js', 'w').write("/* Made by tools/phonics.py: the sound each bit of a word makes. '-' is silent, '~' works with the vowel before it. */\nconst SOUND_IT = " + json.dumps(done, ensure_ascii=False, separators=(',', ':')).replace('","', '",\n"') + ";\n")
    print(len(done), 'words,', len(bad), 'not split:', ' '.join(w + '[' + ' '.join(p or ['?']) + ']' for w, p in bad))
