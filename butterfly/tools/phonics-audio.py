#!/usr/bin/env python3
"""One short clip for each English sound (sh, ee, a...) → ../phonics-audio.js
   The voice is Piper's en_GB-cori-medium, made from LibriVox recordings (public domain).
   The model must first be patched so it says where each sound starts and ends:
     python3 -m piper_tts.patch_voice_with_alignment en_GB-cori-medium.onnx --output cori-al.onnx
   Run from butterfly/:  PYTHONPATH=DIR python3 tools/phonics-audio.py cori-al.onnx
   Each clip is compared with the same sound cut out of real words. The nearest
   real sound should be itself; anything else is printed with a '!'."""
import base64, json, os, subprocess, sys, tempfile, wave
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
V = PiperVoice.load(sys.argv[1]); SR = V.config.sample_rate; ID = V.config.phoneme_id_map
np.random.seed(1)
# Each sound is cut out of real words, said slowly. (Asked for a bare sound, the voice makes a different one.)
VOW = {'a':'a','E':'ɛ','I':'ɪ','O':'ɒ','V':'ʌ','U':'ʊ','@':'ə','i:':'iː','u:':'uː','A:':'ɑː','O:':'ɔː','3:':'ɜː','eI':'eɪ','aI':'aɪ','OI':'ɔɪ','aU':'aʊ','@U':'əʊ','I@':'iə','e@':'eə','aU@':'aʊə','@l':'əl'}
FRIC = {'s':'s','z':'z','S':'ʃ','Z':'ʒ','f':'f','v':'v','T':'θ','D':'ð','m':'m','n':'n','N':'ŋ','l':'l','r':'ɹ'}
STOP = {'p':'p','b':'b','t':'t','d':'d','k':'k','g':'ɡ','tS':'tʃ','dZ':'dʒ','h':'h','w':'w','j':'j'}
def say(ph, slow=1.0, noise=.4):
    ids, where = [*ID['^'], *ID['_']], []
    for c in ph:
        where.append(len(ids)); ids += [*ID[c], *ID['_']]
    ids += ID['$']
    a, al = V.phoneme_ids_to_audio(ids, SynthesisConfig(length_scale=slow, noise_scale=noise, noise_w_scale=.3), include_alignments=True)
    edge = np.concatenate([[0], np.cumsum(al)]).astype(int)
    return np.asarray(a, float), [(edge[w], edge[w + 2]) for w in where]
def mfcc(x):
    n, hop = 512, 128
    if len(x) < n: x = np.pad(x, (0, n - len(x)))
    f = np.abs(np.fft.rfft(np.stack([x[i:i+n] for i in range(0, len(x) - n + 1, hop)]) * np.hanning(n))) ** 2
    mel = lambda h: 2595 * np.log10(1 + h / 700); pts = 700 * (10 ** (np.linspace(mel(60), mel(10000), 34) / 2595) - 1)
    fr = np.fft.rfftfreq(n, 1 / SR); B = np.stack([np.clip(np.minimum((fr - a) / (b - a), (c - fr) / (c - b)), 0, None) for a, b, c in zip(pts, pts[1:], pts[2:])])
    e = np.log(f @ B.T + 1e-7); k = np.arange(32)
    return e @ np.cos(np.pi * np.outer(k + .5, np.arange(1, 14)) / 32)
def shape(x): m = mfcc(x); t = np.array_split(m, 3) if len(m) >= 3 else [m] * 3; return np.concatenate([q.mean(0) for q in t])
def tidy(x, ms, fade):
    x = x[:int(SR * ms / 1000)].copy(); k = min(len(x), int(SR * fade / 1000)); x[-k:] *= np.linspace(1, 0, k) ** 1.5; j = int(SR * .004); x[:j] *= np.linspace(0, 1, j)
    r = np.sqrt(np.mean(x ** 2)); x *= .13 / max(r, 1e-6); return x / max(1, np.abs(x).max() / .95)
def trim(x):
    w = 220; e = np.array([np.sqrt(np.mean(x[i:i+w] ** 2)) for i in range(0, max(1, len(x) - w), w)]); on = np.where(e > .06 * e.max())[0]
    return x[on[0] * w:(on[-1] + 1) * w] if len(on) else x
FRAME = {'v': [('b', 't'), ('h', 'd'), ('s', 'p'), ('f', 'k'), ('p', 't'), ('t', 'p'), ('k', 'd'), ('m', 'd')],
         'c': [('', 'ˈiːp'), ('', 'ˈɑːt'), ('', 'ˈɛt'), ('', 'ˈɪk'), ('', 'ˈʌp'), ('', 'ˈɜːt'), ('', 'ˈat'), ('', 'ˈɒp')]}
def words(c):   # words with this sound in: (what to say, where the sound is, how many letters)
    p = {**VOW, **FRIC, **STOP}[c]
    if c in ('N', 'Z', 'D'): return [('ˈ' + v + p + e + '.', 1 + len(v), 1) for v in ('a', 'ɪ', 'ɒ', 'ɛ') for e in ('ɪt', 'ə')]
    if c == '@': return [('sˈ' + v + k + 'ə.', 2 + len(v) + len(k), 1) for v in ('uː', 'ɪ', 'a', 'ɒ') for k in ('p', 't')]
    if c == '@l': return [('ˈ' + v + k + 'əl.', 1 + len(v) + len(k), 2) for v in ('a', 'ɪ', 'ɒ', 'ʌ') for k in ('p', 't')]
    if c in VOW: return [(a + 'ˈ' + p + b + '.', len(a) + 1, len(p)) for a, b in FRAME['v']]
    return [(p + b + '.', 0, len(p)) for _, b in FRAME['c']]
def cut(c, w, slow, whole):
    t, k, n = w; x, at = say(t, slow); s, e = at[k][0], at[k + n - 1][1]
    if whole: return x[s:e]
    d = e - s
    if c in STOP: return x[s:e + int(SR * (.055 if c in 'b d g w j dZ'.split() else .012))]   # b, d, g need a scrap of "uh" to be heard
    return x[s + int(d * (.18 if c not in ('eI','aI','OI','aU','@U','I@','e@','aU@','@l') else .08)):e - int(d * .1)]
def longer(x, want=.32):   # hold a short sound a bit longer, at the same pitch
    k = max(.5, len(x) / SR / want)
    if k >= .95: return x
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={k:.3f}', '-f', 'f32le', '-'], input=np.pad(x, (0, 200)).astype('<f4').tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, '<f4').astype(float)
if __name__ == '__main__':
    out = {}; ALL = {**VOW, **FRIC, **STOP}
    real = {c: [shape(cut(c, w, 1.1, True)) for w in words(c)] for c in ALL}
    sd = np.concatenate([np.stack(v) for v in real.values()]).std(0)
    near = lambda f, v: np.sort([np.sqrt((((f - r) / sd) ** 2).mean()) for r in v])[:3].mean()
    for c in ALL:
        best = None
        for w in words(c) * 2:
            x = trim(cut(c, w, 2.3 if c not in STOP else 1.4, False))
            if len(x) < SR * (.08 if c not in STOP else .03): continue
            f = shape(x); d = {k: near(f, v) for k, v in real.items() if (k in VOW) == (c in VOW)}
            rank = sorted(d, key=d.get); score = d[c] - min(v for k, v in d.items() if k != c) + .3 * d[c]
            if best is None or score < best[0]: best = (score, x, rank, w[0])
        if c not in STOP: best = (best[0], longer(best[1]), *best[2:])
        x = tidy(best[1], 260 if c in STOP else 560, 25 if c in STOP else 60); out[c] = x
        print(('  ' if best[2][0] == c else '! ') + f'{c:4} {len(x) / SR * 1000:4.0f}ms  nearest {" ".join(best[2][:3])}  {best[0]:+.2f}  from {best[3]}')
    js = {}; keep = sys.argv[2] if len(sys.argv) > 2 else None
    for c, x in out.items():
        with tempfile.TemporaryDirectory() as t:
            f = os.path.join(t, 'a.wav'); w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
            if keep: os.makedirs(keep, exist_ok=True); open(os.path.join(keep, c.replace(':', '_').replace('@', 'uh') + '.wav'), 'wb').write(open(f, 'rb').read())
            subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f, '-ac', '1', '-b:a', '48k', '-write_xing', '0', os.path.join(t, 'a.mp3')], check=True)
            js[c] = base64.b64encode(open(os.path.join(t, 'a.mp3'), 'rb').read()).decode()
    open('phonics-audio.js', 'w').write('/* The English sounds, one clip each. Made by tools/phonics-audio.py (public domain voice). */\nconst SOUND_AUDIO = ' + json.dumps(js, indent=0) + ';\n')
    print(len(js), 'sounds', os.path.getsize('phonics-audio.js') // 1024, 'KB')
