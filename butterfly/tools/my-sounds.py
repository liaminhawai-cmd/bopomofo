#!/usr/bin/env python3
"""The English sounds (sh, ee, a...) → ../phonics-audio.js
   Zoe's dad's own recordings, from github.com/liaminhawai-cmd/Phonics (recordings/au/phonemes).
   Run from butterfly/:  python3 tools/my-sounds.py PATH/TO/Phonics/recordings/au/phonemes
   Each clip is trimmed, made the same loudness, and long ones are shortened."""
import base64, json, os, subprocess, sys, tempfile, wave
import numpy as np
SR = 44100; SRC = sys.argv[1]
FILES = {'a':'a','E':'e','I':'i','O':'o','V':'u','U':'oo_short','@':'schwa','i:':'ee','u:':'oo_long','A:':'ar','O:':'or','3:':'er','eI':'ay','aI':'igh','OI':'oy','aU':'ow','@U':'oa','I@':'ear','e@':'air',
  's':'s','z':'z','S':'sh','Z':'zh','f':'f','v':'v','T':'th','D':'dh','m':'m','n':'n','N':'ng','l':'l','r':'r','p':'p','b':'b','t':'t','d':'d','k':'k','g':'g','tS':'ch','dZ':'j','h':'h','w':'w','j':'y','ju:':'yoo'}
JOIN = {'aI@': ('aI', '@'), 'aU@': ('aU', '@'), '@l': ('@', 'l')}   # no recording of these: made from two sounds
LONG = {'@': .28, 'j': .42}                      # longest each may be, in seconds (others .62)
def load(n):
    r = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', os.path.join(SRC, n + '.mp3'), '-af', 'highpass=f=60', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, '<f4').astype(float)
def trim(x, th=.08):
    w = SR // 100; e = np.array([np.sqrt(np.mean(x[i:i+w] ** 2)) for i in range(0, len(x) - w, w)]); on = e > th * e.max(); best = (0, 0); s = None; last = 0
    for i, v in enumerate([*on, *[False] * 14]):     # the longest stretch of sound: leaves out clicks
        if v: s = i if s is None else s; last = i
        elif s is not None and i - last > 12: best = max(best, (last + 1 - s, s)); s = None
    n, s = best; return x[max(0, s * w - w):(s + n) * w + w]
def level(x):
    w = SR // 50; r = max(np.sqrt(np.mean(x[i:i+w] ** 2)) for i in range(0, max(1, len(x) - w), w)); x = x * (.2 / r); return x / max(1, np.abs(x).max() / .95)
def ends(x, a=.006, b=.04):
    x = x.copy(); j, k = int(SR * a), min(len(x) // 3, int(SR * b)); x[:j] *= np.linspace(0, 1, j); x[-k:] *= np.linspace(1, 0, k) ** 1.5; return x
out = {c: ends(level(trim(load(f), .02 if c in ('aI', 'aU', '@U', 'eI', 'OI') else .08)[:int(SR * LONG.get(c, .75 if len(c) == 2 and c[0] in 'aeO@' and c[1] != ':' else .62))])) for c, f in FILES.items()}
for c, (a, b) in JOIN.items():
    p, q, k = out[a][:int(SR * .5)], out[b][:int(SR * .4)], int(SR * .07); m = np.linspace(0, 1, k)
    out[c] = ends(np.concatenate([p[:-k], p[-k:] * (1 - m) + q[:k] * m, q[k:]]))
js = {}
for c, x in out.items():
    with tempfile.TemporaryDirectory() as t:
        f = os.path.join(t, 'a.wav')
        with wave.open(f, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', f, '-ac', '1', '-b:a', '64k', '-write_xing', '0', '-map_metadata', '-1', os.path.join(t, 'a.mp3')], check=True)
        js[c] = base64.b64encode(open(os.path.join(t, 'a.mp3'), 'rb').read()).decode()
open('phonics-audio.js', 'w').write("/* The English sounds, one clip each: dad's own recordings. Made by tools/my-sounds.py. */\nconst SOUND_AUDIO = " + json.dumps(js, indent=0) + ';\n')
print(len(js), 'sounds', os.path.getsize('phonics-audio.js') // 1024, 'KB', ' '.join('%s %.2f' % (c, len(x) / SR) for c, x in out.items()))
