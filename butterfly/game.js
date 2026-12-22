/* ============================================================================
   Butterfly's Town — the engine.
   Content lives in ch1.js (and later chapter files). This file only knows
   how to show places, run jobs and tasks, and keep the wallet.

   Uses from ../app.js: Strokes, TracePad, gridLines, shuffle.
   Uses from ../data:   CHARACTERS, HAN_STROKES, ZHUYIN (+ ZHUYIN_AUDIO, lazy).
   ========================================================================== */

/* ─────────── Settings a grown-up might change ─────────── */
const CFG = {
  coinsPerCent: 10,     // 10 coins = 1 real cent, so ~150 coins ≈ 15c for a half hour
  dayGoal: 30,          // minutes; the sun sets after this
  lateAfter: 45,        // minutes; after this, rewards are halved
  readCost: 3,          // coins to have Butterfly read a note aloud
  hintCost: 2,          // coins for a bopomofo hint
  newHanziPerDay: 2,
  ownAfter: 3,          // correct typings before a word goes in the notebook
  pwHash: 'e3cd7b20'    // grown-up password (hashed; see README)
};

/* ─────────── Merge all chapters into one town ─────────── */
const C = { places: {}, people: {}, wanderers: [], jobs: [], apples: [], readAloud: [], diary: [],
            hanzi: [], japanese: [], hokkien: [], seeds: [], chatter: {}, butterfly: {} };
(window.CHAPTERS || []).forEach(ch => {
  Object.assign(C.places, ch.places); Object.assign(C.people, ch.people);
  Object.assign(C.chatter, ch.chatter); Object.assign(C.butterfly, ch.butterfly);
  ['wanderers', 'jobs', 'apples', 'readAloud', 'diary', 'hanzi', 'japanese', 'hokkien', 'seeds']
    .forEach(k => { if (ch[k]) C[k] = C[k].concat(ch[k]); });
});
const CHAR = {}; CHARACTERS.forEach(c => { CHAR[c.c] = c; });

/* ─────────── Saved state ─────────── */
const KEY = 'butterfly-town-v1' + (sessionStorage.getItem('butterfly-dev') ? '-test' : '');   // test mode (dev.js) plays on a copy
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

function freshState() {
  return { coins: 0, earned: 0, paidOut: 0, flags: {}, jobsDone: {}, job: null, jobMiss: 0, jobStep: 0,
           diaryDone: {}, appleN: 0, en: {}, owned: [], hz: {}, newOn: {}, days: {},
           plots: [null, null, null, null], inv: {}, heard: {}, log: [], place: null, metButterfly: false };
}
let S;
try { S = Object.assign(freshState(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = freshState(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function day() { const t = today(); if (!S.days[t]) S.days[t] = { min: 0, coins: 0 }; return S.days[t]; }
function log(what, coins, ok) {
  S.log.push({ t: new Date().toISOString().slice(0, 16).replace('T', ' '), what, coins: coins || 0, ok: ok !== false });
  if (S.log.length > 400) S.log.splice(0, S.log.length - 400);
}

/* ─────────── Money ─────────── */
function earn(n, what) {
  if (day().min >= CFG.lateAfter) n = Math.ceil(n / 2);
  S.coins += n; S.earned += n; day().coins += n;
  log(what, n, true); save(); paintTop(); bump('+' + n);
  return n;
}
function spend(n, what) {
  if (S.coins < n) { say(null, 'You need ' + n + ' coins for that. You have ' + S.coins + '.'); return false; }
  S.coins -= n; log(what, -n, true); save(); paintTop(); bump('−' + n);
  return true;
}
const cents = c => '$' + (c / CFG.coinsPerCent / 100).toFixed(2);

/* ─────────── Time on task (only counts when the tab is visible and used) ─────────── */
let lastInput = Date.now();
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, true));
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - lastInput > 120000) return;
  const d = day(), before = d.min;
  d.min += 0.25; save(); paintSun();
  if (before < CFG.dayGoal && d.min >= CFG.dayGoal) bf('sunset');
  if (before < CFG.lateAfter && d.min >= CFG.lateAfter) bf('late');
}, 15000);

/* ─────────── Voices ─────────── */
// Names keep their own language: 外婆 in an English line is read by the Chinese
// voice, and Butterfly in a Chinese line by the English one. So a mixed line is
// split into runs, each spoken in its own voice, one after another.
// onAt(i): the voice is at letter i of text. onEnd: it has stopped. The pen follows it.
function speak(text, lang, rate, onAt, onEnd) {
  if (!window.speechSynthesis) return false;
  speechSynthesis.cancel();
  const vs = speechSynthesis.getVoices();
  const say1 = (t, lg, r, at = 0, last = true) => {
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lg; u.rate = r;
    const v = vs.find(v => v.lang.replace('_', '-') === lg) || vs.find(v => v.lang.startsWith(lg.slice(0, 2)));
    if (v) u.voice = v;
    if (onAt) { u.onstart = () => onAt(at); u.onboundary = e => { if (e.name !== 'sentence') onAt(at + e.charIndex); }; }
    if (onEnd && last) u.onend = u.onerror = onEnd;
    speechSynthesis.speak(u);
  };
  const r = rate || 0.9, isZh = lang.startsWith('zh');
  if (lang.startsWith('en') || isZh) {
    const parts = String(text).split(isZh ? /([A-Za-z][A-Za-z' ]*[A-Za-z]|[A-Za-z])/ : /([\u3400-\u9fff]+)/);
    if (parts.length > 1) {
      const can = t => /[A-Za-z\u3400-\u9fff]/.test(t), end = parts.reduce((n, t, i) => can(t) ? i : n, 0);
      let from = 0;
      parts.forEach((t, i) => {
        const at = from; from += t.length;
        if (!can(t)) return;
        const other = i % 2 === 1;
        say1(t, other ? (isZh ? 'en-AU' : 'zh-TW') : lang, other ? (isZh ? 0.85 : 0.8) : r, at, i === end);
      });
      return true;
    }
  }
  say1(text, lang, r);
  return true;
}
if (window.speechSynthesis) speechSynthesis.getVoices();
const zh = t => speak(t, 'zh-TW', 0.8), en = t => speak(t, 'en-AU', 0.85), ja = t => speak(t, 'ja-JP', 0.85), es = t => speak(t, 'es-ES', 0.85);

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(lang, done) {
  const r = new Rec(); r.lang = lang; r.interimResults = false; r.maxAlternatives = 3;
  let got = false;
  r.onresult = e => { got = true; done(Array.from(e.results[0]).map(a => a.transcript)); };
  r.onerror = () => { if (!got) { got = true; done(null); } };
  r.onend = () => { if (!got) done([]); };
  r.start();
  return r;
}

let zyAudioState = 0;
function loadZyAudio() {
  if (zyAudioState) return; zyAudioState = 1;
  const s = document.createElement('script'); s.src = '../data/zhuyin-audio.js';
  s.onload = () => { zyAudioState = 2; }; document.head.appendChild(s);
}
function playSym(sym) {
  if (zyAudioState === 2 && typeof ZHUYIN_AUDIO !== 'undefined' && ZHUYIN_AUDIO[sym]) { new Audio(ZHUYIN_AUDIO[sym]).play().catch(() => {}); }
}
/* Tone keys: say the last vowel again, bent into that tone.
   The recordings are flat (tone 1), so the pitch is moved over the clip:
   1 flat, 2 up, 3 down then up, 4 down, ˙ short and light. */
const ZY_VOWELS = 'ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ';
const TONE_SHAPE = { 'ˉ': [1, 1, 1], 'ˊ': [0.86, 0.95, 1.16], 'ˇ': [0.9, 0.74, 0.96], 'ˋ': [1.2, 1.0, 0.76], '˙': [0.95, 0.9, 0.88] };
let TAC = null; const toneBufs = {};
async function playTone(vowel, tone) {
  if (zyAudioState !== 2 || typeof ZHUYIN_AUDIO === 'undefined' || !ZHUYIN_AUDIO[vowel]) return;
  try {
    TAC = TAC || new (window.AudioContext || window.webkitAudioContext)();
    if (TAC.state === 'suspended') TAC.resume();
    if (!toneBufs[vowel]) { const bin = atob(ZHUYIN_AUDIO[vowel].split(',')[1]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); toneBufs[vowel] = await TAC.decodeAudioData(u.buffer); }
    const buf = toneBufs[vowel], src = TAC.createBufferSource(); src.buffer = buf;
    const sh = TONE_SHAPE[tone] || TONE_SHAPE['ˉ'], t0 = TAC.currentTime + 0.02;
    const len = tone === '˙' ? Math.min(buf.duration, 0.35) : buf.duration, r = src.playbackRate;
    r.setValueAtTime(sh[0], t0); r.linearRampToValueAtTime(sh[1], t0 + len * 0.5); r.linearRampToValueAtTime(sh[2], t0 + len);
    const g = TAC.createGain(); g.gain.setValueAtTime(tone === '˙' ? 0.7 : 1, t0); g.gain.setValueAtTime(tone === '˙' ? 0.7 : 1, t0 + len * 0.85); g.gain.linearRampToValueAtTime(0, t0 + len);
    src.connect(g).connect(TAC.destination); src.start(t0); src.stop(t0 + len + 0.05);
  } catch (e) { console.warn(e); }
}
/* A wrong ㄅㄆㄇ answer: show what she wrote (wrong parts in red) and sound it out,
   symbol by symbol, then the whole syllable if some character says it.
   Then sound out the right one and say the character. No English telling-off. */
const TONE_MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ', '˙'];
function zySyms(zy) { const p = zyParts(zy); return [p.ini, p.med, p.fin].filter(Boolean).concat(p.tone > 1 ? [TONE_MARK[p.tone]] : []); }
function charFor(zy) {
  const k = zyKey(zy), c = CHARACTERS.find(x => zyKey(x.zy) === k);
  if (c) return c.c;
  if (typeof ZY_READ !== 'undefined') { const e = Object.entries(ZY_READ).find(([, v]) => zyKey(v) === k); if (e) return e[0]; }
  return null;
}
let soundT = [];
function soundOut(zy, then) {
  const syms = zySyms(zy); let at = 0;
  syms.forEach((s, i) => { soundT.push(setTimeout(() => TONES[s] ? playTone(lastVowel(syms.slice(0, i)), s) : playSym(s), at)); at += 700; });
  const c = charFor(zy);
  if (c) { soundT.push(setTimeout(() => zh(c), at + 150)); at += 1100; }
  if (then) soundT.push(setTimeout(then, at + 500));
}
function stopSound() { soundT.forEach(clearTimeout); soundT = []; }
function zyCompare(got, want, ch) {
  const g = zyParts(got), w = zyParts(want);
  const box = (s, bad) => h('b', { class: 'zb' + (bad ? ' bad' : '') }, s);
  const mine = h('span', { class: 'zbs cjk' });
  ['ini', 'med', 'fin'].forEach(k => { if (g[k]) mine.append(box(g[k], g[k] !== w[k])); else if (w[k]) mine.append(box('＿', true)); });
  mine.append(box(TONE_MARK[g.tone] || 'ˉ', g.tone !== w.tone));
  const right = () => { stopSound(); soundOut(want, () => zh(ch)); };
  const yours = () => { stopSound(); soundOut(got); };
  stopSound(); soundOut(got, right);
  return h('div', { class: 'cmp' },
    h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: yours }, '🔊'), h('span', { class: 'small' }, 'You wrote'), mine),
    h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: right }, '🔊'), h('span', { class: 'small' }, 'Listen to the right one, then fix the red parts.')));
}
function lastVowel(arr) { for (let i = arr.length - 1; i >= 0; i--) if (ZY_VOWELS.includes(arr[i])) return arr[i]; return 'ㄚ'; }

/* ─────────── Little DOM helper ─────────── */
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in (attrs || {})) {
    const v = attrs[k];
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'style') e.style.cssText = v;
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); });
  return e;
}
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ─────────── Phonics: split a word into its spelling units ─────────── */
const PH_UNITS = ['tch', 'igh', 'air', 'ear', 'sh', 'ch', 'th', 'ck', 'ng', 'wh', 'ph', 'qu', 'ee', 'ea', 'oo', 'ai', 'ay',
               'oa', 'ow', 'ou', 'oi', 'oy', 'ar', 'or', 'er', 'ir', 'ur', 'aw', 'ew', 'ie', 'll', 'ss', 'ff', 'zz'];
function units(w) {
  const out = []; w = w.toLowerCase(); let i = 0;
  while (i < w.length) {
    const u = PH_UNITS.find(u => w.startsWith(u, i)) || w[i];
    out.push(u); i += u.length;
  }
  return out;
}
/* Show the word in sound units; units in `mark` are highlighted. */
function unitHTML(w, other) {
  const a = units(w), b = other ? units(other) : [];
  return a.map((u, i) => '<span class="u' + (u.length > 1 ? ' di' : '') + (other && b[i] !== u ? ' diff' : '') + '">' + esc(u) + '</span>').join('');
}

/* ─────────── Bopomofo parsing ─────────── */
const TONES = { 'ˉ': 1, 'ˊ': 2, 'ˇ': 3, 'ˋ': 4, '˙': 5 };
const INITIALS = 'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ', MEDIALS = 'ㄧㄨㄩ';
function zyParts(s) {
  const syms = [...s.replace(/\s/g, '')];
  let tone = 1; const body = [];
  syms.forEach(c => { if (TONES[c]) tone = TONES[c]; else body.push(c); });
  const p = { ini: '', med: '', fin: '', tone };
  body.forEach(c => { if (INITIALS.includes(c) && !p.ini && !p.med) p.ini = c; else if (MEDIALS.includes(c) && !p.med && !p.fin) p.med = c; else p.fin += c; });
  return p;
}
const zyKey = s => { const p = zyParts(s); return p.ini + p.med + p.fin + p.tone; };
const TONE_NAME = ['', 'first tone (no mark)', 'second tone ˊ', 'third tone ˇ', 'fourth tone ˋ', 'light tone ˙'];
const LOOKALIKE = {
  'ㄕㄙ': 'ㄕ is the curled-tongue "sh"; ㄙ is the flat "s".',
  'ㄓㄗ': 'ㄓ is the curled-tongue "zh"; ㄗ is the flat "z".',
  'ㄔㄘ': 'ㄔ is the curled-tongue "ch"; ㄘ is the flat "ts".',
  'ㄣㄥ': 'ㄣ ends at the front of the mouth (-n); ㄥ ends at the back (-ng).',
  'ㄢㄤ': 'ㄢ ends with -n; ㄤ ends with -ng.',
  'ㄛㄡ': 'ㄛ is "o"; ㄡ is "ou".', 'ㄝㄟ': 'ㄝ is "eh"; ㄟ is "ei".',
  'ㄅㄆ': 'ㄅ has no puff of air; ㄆ has a puff.', 'ㄉㄊ': 'ㄉ has no puff of air; ㄊ has a puff.',
  'ㄍㄎ': 'ㄍ has no puff of air; ㄎ has a puff.'
};
function zyFeedback(got, want) {
  const g = zyParts(got), w = zyParts(want), out = [];
  const name = { ini: 'start sound', med: 'middle sound', fin: 'end sound' };
  ['ini', 'med', 'fin'].forEach(k => {
    if (g[k] === w[k]) return;
    let line = 'The ' + name[k] + ' is ' + (w[k] || 'empty') + ', not ' + (g[k] || 'empty') + '.';
    const pair = Object.keys(LOOKALIKE).find(p => p.includes(g[k]) && p.includes(w[k]) && g[k] && w[k]);
    if (pair) line += ' ' + LOOKALIKE[pair];
    out.push(line);
  });
  if (g.tone !== w.tone) out.push('The tone is the ' + TONE_NAME[w.tone] + ', not the ' + TONE_NAME[g.tone] + '.');
  return out;
}

/* ─────────── Top bar ─────────── */
function paintTop() {
  $('coins').textContent = S.coins;
  const it = S.items || {};
  $('wallet').classList.toggle('hidden', !it.wallet);
  $('bagBtn').classList.toggle('hidden', !it.bag);
  $('penBtn').classList.toggle('hidden', !it.pen);
  $('jobBtn').classList.toggle('hidden', !S.job || S.mode !== 'town');
  // The town map is always there, except on the map itself.
  $('mapBtn').classList.toggle('hidden', S.mode === 'town' && !S.place);
}
function paintSun() {
  if (!$('sun')) return;
  const f = Math.min(1, day().min / CFG.dayGoal);
  $('sunDot').style.left = (f * 100) + '%';
  $('sun').classList.toggle('night', day().min >= CFG.dayGoal);
}
let bumpT;
function bump(t) { const b = $('bump'); b.textContent = t; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); clearTimeout(bumpT); bumpT = setTimeout(() => b.classList.remove('go'), 1400); }

/* ─────────── The talk box ─────────── */
function say(who, text, opts) {
  opts = opts || {};
  const t = $('talk'); t.innerHTML = '';
  const pic = portrait(whoId(who) || '', 'face');
  const body = h('div', { class: 'words' });
  if (who) body.append(h('div', { class: 'who' }, who.n));
  body.append(h('div', { class: 'line', html: opts.html || esc(text) }));
  if (opts.zh) body.append(h('div', { class: 'line zhline cjk' }, opts.zh, ' ', h('button', { class: 'mini', onclick: () => zh(opts.zh) }, '🔊')));
  const btns = h('div', { class: 'btns' }, ...(opts.buttons || []));
  t.append(pic || h('div', { class: 'face emoji', style: who && who.style || '' }, who ? who.e || '' : ''), body, btns);
}
const BF = { n: 'Butterfly', img: 'butterfly.jpg' };
function bf(key, extra) { const l = C.butterfly[key]; if (l) say(BF, l[0], Object.assign({ zh: l[1] }, extra || {})); }

/* ─────────── Panel (for tasks) ─────────── */
let panelClose = null, keyHandler = null;
function openPanel(title, build, onClose) {
  const p = $('panelBody'); p.innerHTML = '';
  p.append(h('h2', {}, title));
  build(p);
  $('panel').classList.remove('hidden');
  panelClose = onClose || null;
}
function closePanel() {
  $('panel').classList.add('hidden'); $('panelBody').innerHTML = '';
  keyHandler = null; if (window.speechSynthesis) speechSynthesis.cancel();
  const f = panelClose; panelClose = null; if (f) f();
}
addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

/* ─────────── Map ─────────── */
let wanderT;
function showMap() {
  S.place = null; save();
  const st = $('stage'); st.innerHTML = ''; st.className = 'map';
  st.append(world('map'));
  Object.entries(C.places).forEach(([id, p]) => {
    st.append(h('button', { class: 'place', style: `left:${p.x}%;top:${p.y}%`, onclick: () => go(id) },
      h('span', { class: 'pe' }, p.e), h('span', { class: 'pn' }, p.n), h('span', { class: 'pz cjk' }, p.zh)));
  });
  C.wanderers.forEach(w => {
    const b = h('button', { class: 'wander ' + (w.breed || '') + ' ' + (w.tint || ''), 'data-id': w.id, onclick: () => meet(w) },
      figure(w.id) || h('span', { class: 'we' }, w.e), (jobFor(w) || (S.job && S.job.from === w.id)) ? h('span', { class: 'bang' }, '!') : null);
    st.append(b); placeWander(b, true);
  });
  if (S.flags.car) st.append(h('div', { id: 'myTaxi', class: 'mytaxi' }, '🚕'));
  clearInterval(wanderT);
  wanderT = setInterval(() => {
    const ws = st.querySelectorAll('.wander'); if (!ws.length) return;
    placeWander(ws[Math.floor(Math.random() * ws.length)]);
  }, 2200);
  $('homeBtn').classList.remove('hidden'); paintWaiting(); S.mode = 'town'; paintTop(); paintHands(st);
  if (!S.metButterfly) { S.metButterfly = true; save(); bf('hello', { buttons: [h('button', { onclick: () => bf('map') }, 'Next ▸')] }); }
  else if (S.job) jobLine();
  else bf('map');
}
function placeWander(b, first) {
  const x = 6 + Math.random() * 86, y = 10 + Math.random() * 78;
  if (first) b.style.transition = 'none';
  b.style.left = x + '%'; b.style.top = y + '%';
  b.classList.toggle('flip', Math.random() < 0.5);
  if (first) { void b.offsetWidth; b.style.transition = ''; }
}

function go(id) {
  const p = C.places[id];
  const taxi = $('myTaxi');
  if (S.flags.car && taxi) {
    taxi.style.left = p.x + '%'; taxi.style.top = p.y + '%';
    setTimeout(() => showPlace(id), 650);
  } else showPlace(id);
}

// A job she already started gets its newest wording and steps.
if (S.job) { const j = C.jobs.find(x => x.id === S.job.id); if (j) { Object.assign(S.job, { note: j.note, steps: j.steps, done: j.done, title: j.title }); S.jobStep = Math.min(S.jobStep, j.steps.length - 1); } }

/* ─────────── A place ─────────── */
function showPlace(id) {
  clearInterval(wanderT);
  S.place = id; save();
  const p = C.places[id];
  const st = $('stage'); st.innerHTML = ''; st.className = 'placeview';
  st.append(world({ orchard: 'garden' }[id] || id), h('div', { class: 'ptitle' }, p.e + ' ', h('b', {}, p.n), ' ', h('span', { class: 'cjk' }, p.zh)));
  const row = h('div', { class: 'things' });
  (p.items || []).forEach(it => { if (!inHands().some(x => x.n === it.n)) row.append(h('button', { class: 'thing', 'data-n': it.n, 'aria-label': it.n, onclick: () => tapItem(id, it) }, h('span', {}, it.e))); });
  row.style.setProperty('--n', Math.max(6, row.children.length)); st.append(row);
  row.querySelectorAll('.thing').forEach(b => dragTo(b, b.textContent, '.me', () => b.click()));
  const ppl = h('div', { class: 'people' });
  Object.entries(C.people).filter(([, x]) => x.place === id).forEach(([pid, x]) =>
    ppl.append(h('button', { class: 'person', onclick: () => talkTo(pid, x) }, figure(TOWN_FIG[pid] || pid) || h('span', { class: 'pe' }, x.e), h('span', { class: 'pn' }, x.n))));
  st.append(ppl); paintHands(st);
  if (p.special === 'orchard') paintOrchard(st);
  $('mapBtn').classList.remove('hidden');
  if (p.special === 'orchard') bf('trees');
  else if (S.job) jobLine();
  else say(BF, id === 'home' ? 'I am home!' : 'This is the ' + p.n + '.');
}

/* Jobs: 'get' steps put the thing in Butterfly's hands (it leaves the place and
   sits over her head, everywhere she goes); a 'put' step takes it out again. */
const NOTE_BTN = () => h('button', { class: 'go', onclick: showNote }, '📜 Read the note');
function thingNamed(n) { for (const p of Object.values(C.places)) { const it = (p.items || []).find(x => x.n === n); if (it) return it; } return null; }
function inHands() {
  let held = [];
  if (S.job) S.job.steps.slice(0, S.jobStep).forEach(s => { if (s.do === 'get') held.push(thingNamed(s.item)); if (s.do === 'put') held = []; });
  return held.filter(Boolean);
}
function paintHands(st) {
  st.querySelectorAll('.me').forEach(e => e.remove());
  const held = inHands();
  st.append(h('div', { class: 'me' + (held.length ? ' holding' : '') }, h('div', { class: 'held-up' }, ...held.map(x => h('span', {}, x.e))), figure('bf'),
    held.length ? h('div', { class: 'an' }, 'I have the ' + held.map(x => x.n).join(' and ')) : null));
  st.querySelectorAll('.held-up span').forEach((s, i) => dragTo(s, held[i].e, '.thing', t => t.click()));
}
function jobLine() {
  const held = inHands();
  say(BF, '', { html: held.length ? 'I have the <b>' + held.map(x => esc(x.n)).join('</b> and the <b>') + '</b>. What do I do now?' : 'I have a job: <b>' + esc(S.job.title) + '</b>. What does the note say?', buttons: [NOTE_BTN()] });
}
// Something flies from one spot on the stage to another.
function flyThing(emoji, from, to, then) {
  const st = $('stage'), s = st.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const f = h('div', { class: 'flying', style: `left:${a.left - s.left + a.width / 2}px;top:${a.top - s.top + a.height / 2}px;--fx:${b.left + b.width / 2 - a.left - a.width / 2}px;--fy:${b.top + b.height / 2 - a.top - a.height / 2}px` }, emoji);
  st.append(f); setTimeout(() => { f.remove(); then && then(); }, window.__fast ? 0 : 700);
}

// Drag a thing to Butterfly, or drag what she holds onto a thing. (Tapping works too.)
function dragTo(el, emoji, sel, drop, tap) {
  el.onpointerdown = e => {
    e.preventDefault(); const sx = e.clientX, sy = e.clientY; let ghost = null;
    const move = ev => {
      if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 10) { ghost = h('div', { class: 'ghost noruby' }, emoji); document.body.append(ghost); el.classList.add('lifted'); }
      if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    };
    const up = ev => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); el.classList.remove('lifted');
      if (!ghost) { if (tap && ev.type === 'pointerup') tap(); return; }
      ghost.remove(); if (ev.type !== 'pointerup') return;
      const hit = [...$('stage').querySelectorAll(sel)].find(t => { const r = t.getBoundingClientRect(); return ev.clientX > r.left - 20 && ev.clientX < r.right + 20 && ev.clientY > r.top - 20 && ev.clientY < r.bottom + 20; });
      if (hit) drop(hit);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };
}
function tapItem(placeId, it) {
  const j = S.job, st = $('stage'), el = st.querySelector('.thing[data-n="' + it.n + '"]');
  if (!j) { say(BF, 'A ' + it.n + '.', { html: 'It is a <b>' + esc(it.n) + '</b>.' }); return; }
  const step = j.steps[S.jobStep];
  if (step.place === placeId && step.item === it.n) {
    const held = inHands(), me = st.querySelector('.me .held-up');
    S.jobStep++; save(); track('en:read', true, step.item);
    const last = S.jobStep >= j.steps.length, next = () => { if (st.contains(me)) paintHands(st); };
    if (el && step.do === 'get') { flyThing(it.e, el, me, next); el.remove(); pop(700); }
    else if (el) {
      el.classList.add('did'); pop(800); next();
      if (step.do === 'put') held.forEach(x => flyThing(x.e, me, el, () => el.append(h('span', { class: 'put-in' }, x.e))));
      const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(); burst(st, r.left - s.left + r.width / 2, r.top - s.top + r.height / 2, '⭐', 10);
    }
    if (last) return finishJob();
    say(BF, '', { html: step.do === 'get' ? '<b>You got the ' + esc(it.n) + '!</b> I will hold it. What does the note say next?'
      : step.do === 'put' ? '<b>In it goes!</b> What does the note say next?' : '<b>Yes! ' + esc(step.did || 'Done.') + '</b> What does the note say next?', buttons: [NOTE_BTN()] });
    return;
  }
  S.jobMiss++; save(); track('en:read', false, step.item);
  let html;
  if (step.place === placeId) {
    html = 'That is the <b class="w">' + unitHTML(it.n, step.item) + '</b>. The note says <b class="w">' + unitHTML(step.item, it.n) + '</b>.<br><span class="from">“' + esc(step.say) + '”</span>';
  } else if (C.places[step.place] && C.places[step.place].items.some(x => x.n === it.n)) {
    html = 'Right thing, wrong place? The note says to go to the <b>' + esc(C.places[step.place].n) + '</b>.<br><span class="from">“' + esc(step.say) + '”</span>';
  } else {
    html = 'The note does not say <b class="w">' + unitHTML(it.n) + '</b> yet. Read the next part again.<br><span class="from">“' + esc(step.say) + '”</span>';
  }
  say(BF, '', { html });
}

/* ─────────── Wanderers and jobs ─────────── */
function jobFor(w) {
  if (S.job) return null;
  return C.jobs.find(j => j.from === w.id && !S.jobsDone[j.id] && (!j.needs || S.flags[j.needs]) &&
    C.jobs.filter(x => x.from === w.id).every(x => x === j || S.jobsDone[x.id] || C.jobs.indexOf(x) > C.jobs.indexOf(j)));
}
function wface(w) { return { id: w.id, e: w.e, n: w.n }; }
function meet(w) {
  const face = wface(w);
  if (S.job && S.job.from === w.id) { showNote(); return; }
  const j = jobFor(w);
  if (j) {
    say(face, w.kind === 'dog' ? 'Woof! I have a job for you.' : 'Psst! I have a job for you.',
      { buttons: [h('button', { class: 'go', onclick: () => takeJob(j) }, '📜 Read the note'), h('button', { onclick: () => say(face, 'Fine. Later.') }, 'Not now')] });
    return;
  }
  const lines = C.chatter[w.kind] || ['Hi.'];
  say(face, lines[Math.floor(Math.random() * lines.length)]);
}
function takeJob(j) {
  S.job = { id: j.id, title: j.title, from: j.from, note: j.note, steps: j.steps, reward: j.reward, done: j.done, gives: j.gives };
  S.jobStep = 0; S.jobMiss = 0; S.jobRead = false; save(); paintTop(); showNote();
  document.querySelectorAll('.wander .bang').forEach(b => b.remove());
}
function showNote() {
  const j = S.job; if (!j) return;
  openPanel('📜 ' + j.title, p => {
    const noteEl = h('div', { class: 'note' }, j.note);
    p.append(noteEl);
    if (S.jobStep > 0) p.append(h('div', { class: 'ticks' }, ...j.steps.slice(0, S.jobStep).map(s => h('span', {}, '✓ ' + s.item))));
    p.append(h('div', { class: 'btns' },
      h('button', { class: 'go', onclick: closePanel }, 'Go!'),
      penButton(() => noteEl, j.note, false, CFG.readCost, 'Butterfly read a note', () => S.jobRead, () => { S.jobRead = true; })));
  });
}
function finishJob() {
  const j = S.job;
  const pay = Math.max(Math.ceil(j.reward * 0.4), j.reward - S.jobMiss * 2);
  S.jobsDone[j.id] = (S.jobsDone[j.id] || 0) + 1;
  if (j.gives) S.flags[j.gives] = true;
  S.job = null; save();
  const got = earn(pay, 'Job: ' + j.title + (S.jobMiss ? ' (' + S.jobMiss + ' wrong taps)' : ''));
  paintTop();
  const d = C.diary.find(d => d.after === j.id);
  say(BF, '', { html: esc(j.done) + '<br><b>+' + got + ' 🪙</b>' + (S.jobMiss ? ' <span class="small">(' + S.jobMiss + (S.jobMiss === 1 ? ' wrong tap)' : ' wrong taps)') + '</span>' : '') +
    (d ? '<br><span class="small">I wrote it in my diary. Look on the bookshelf at home.</span>' : '') });
}

/* ─────────── People in places ─────────── */
function talkTo(pid, x) {
  if (x.kind === 'tree') return treeTask(null);
  if (x.kind === 'tea') return teaTask();
  if (x.kind === 'apples') return appleTask();
  if (x.kind === 'seeds') return seedShop();
  if (x.kind === 'japanese') return japaneseTask(x);
  if (x.kind === 'hokkien') return hokkienTask(x);
}

/* ─────────── Typing a word (apples, diary) ─────────── */
function typeBox(p, accept, onDone) {
  const inp = h('input', { class: 'type', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const fb = h('div', { class: 'fb' });
  let tries = 0;
  const check = () => {
    const v = inp.value.trim().toLowerCase().replace(/[.!?]/g, '');
    if (!v) { fb.innerHTML = 'Type a word first.'; inp.focus(); return; }
    tries++;
    if (accept.includes(v)) { onDone(true, tries, v); return; }
    const want = accept[0];
    if (tries >= 2) {
      fb.innerHTML = 'You wrote <b class="w">' + unitHTML(v, want) + '</b>. It is <b class="w">' + unitHTML(want, v) + '</b>.';
      en(v); setTimeout(() => speak(want, 'en-AU', 0.6), 1700);
      onDone(false, tries, v); return;
    }
    const close = Math.abs(v.length - want.length) <= 2 && [...v].filter((c, i) => want[i] === c).length >= want.length / 2;
    // Hear what she wrote; if it is nearly right, then hear the right word slowly.
    const hers = () => en(v), right = () => speak(want, 'en-AU', 0.6);
    fb.innerHTML = '';
    fb.append(h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: hers }, '🔊'), h('span', { class: 'small' }, 'You wrote'), h('b', { class: 'w', html: unitHTML(v, want) })));
    if (close) fb.append(h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: right }, '🔊'), h('span', { class: 'small' }, 'Listen to the right one. Fix the pink part.')));
    else fb.append(h('div', { class: 'small' }, 'Read the riddle again.'));
    hers(); if (close) setTimeout(right, 1700);
    inp.select();
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  p.append(h('div', { class: 'typerow' }, inp, h('button', { class: 'go', onclick: check }, 'Check')), fb);
  if (S.owned.length) {
    p.append(h('div', { class: 'nbrow' }, h('span', { class: 'small' }, '📒 '),
      ...S.owned.slice(-14).map(w => h('button', { class: 'chip', onclick: () => { inp.value = w; inp.focus(); } }, w))));
  }
  setTimeout(() => inp.focus(), 50);
  return { fb, inp };
}
function countWord(w) {
  if (S.owned.includes(w)) return false;
  S.en[w] = (S.en[w] || 0) + 1;
  if (S.en[w] >= CFG.ownAfter) { S.owned.push(w); save(); return true; }
  save(); return false;
}

/* ─────────── Talking apples ─────────── */
function appleTask() {
  S.appleN++; save();
  if (Rec && S.appleN % 3 === 0) return readAloudTask();
  const pool = C.apples.filter(a => !a.after || S.jobsDone[a.after]);
  const a = pool[(S.appleN * 7) % pool.length];
  let paidRead = false;
  openPanel('🍏 Granny Smith\'s riddle', p => {
    p.append(h('div', { class: 'note' }, a.q));
    p.append(h('div', { class: 'btns' }, penButton(() => p.querySelector('.note'), a.q, false, CFG.readCost, 'Apple read aloud', () => paidRead, () => { paidRead = true; })));
    const tb = typeBox(p, a.a, (ok, tries, v) => {
      const w = a.a[0];
      if (ok) {
        track('en:spell', tries === 1, w); trackUnits(w, tries === 1);
        const got = earn(tries === 1 ? 8 : 4, 'Apple: ' + w + (tries > 1 ? ' (2nd try)' : ''));
        const own = (v === w) && countWord(w);
        tb.fb.innerHTML = 'Yes! <b class="w">' + unitHTML(w) + '</b> +' + got + ' 🪙' + (own ? '<br>📒 <b>' + esc(w) + '</b> is in your notebook now. Tap it next time.' : '');
      } else {
        track('en:spell', false, w); trackUnits(w, false);
        log('Apple: ' + w + ' — wrote "' + v + '"', 0, false);
        tb.fb.innerHTML += '<br>Type <b>' + esc(w) + '</b> to finish.';
        tb.inp.value = ''; tb.inp.onkeydown = null;
        const again = () => { if (tb.inp.value.trim().toLowerCase() === w) { earn(1, 'Apple: copied ' + w); tb.fb.innerHTML = 'Got it. That one will come back another day.'; } };
        tb.inp.addEventListener('keyup', again);
      }
      paintTop();
      p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: appleTask }, 'Next apple 🍎'), h('button', { onclick: closePanel }, 'Done')));
    });
  });
}
function readAloudTask() {
  const s = C.readAloud[(S.appleN * 5) % C.readAloud.length];
  openPanel('🍎 "Read it to me!"', p => {
    const words = s.replace(/[.,!?]/g, '').toLowerCase().split(/\s+/);
    const line = h('div', { class: 'note big' }, ...s.split(/\s+/).map(w => h('span', { class: 'rw' }, w + ' ')));
    const fb = h('div', { class: 'fb' });
    const btn = h('button', { class: 'go' }, '🎤 Tap, then read it out loud');
    btn.onclick = () => {
      btn.disabled = true; btn.textContent = '👂 Listening…'; fb.textContent = '';
      listen('en-AU', alts => {
        btn.disabled = false; btn.textContent = '🎤 Try again';
        if (alts === null) { fb.innerHTML = 'The microphone is not working here. A grown-up can check the browser lets this page use it.'; return; }
        if (!alts.length) { fb.textContent = 'I did not hear anything. Tap and read it out loud.'; return; }
        const heard = alts.join(' ').toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);
        let hit = 0;
        line.querySelectorAll('.rw').forEach((sp, i) => { const ok = heard.includes(words[i]); sp.classList.toggle('ok', ok); sp.classList.toggle('miss', !ok); if (ok) hit++; });
        const ok = hit / words.length >= 0.8;
        fb.innerHTML = 'I heard: <i>“' + esc(alts[0]) + '”</i><br>' + (ok ? 'Yes! +' + earn(6, 'Read aloud: ' + s) + ' 🪙' : 'The pink words I did not hear. Read it again, nice and clear.');
        if (ok) btn.remove();
      });
    };
    p.append(line, h('div', { class: 'btns' }, btn, h('button', { onclick: appleTask }, 'Next apple 🍎')), fb,
      h('p', { class: 'small' }, 'The computer listens, but it can get it wrong. It shows you what it heard.'));
  });
}

/* ─────────── Butterfly's diary (home bookshelf) ─────────── */
function diaryShelf() {
  const pages = C.diary.filter(d => S.jobsDone[d.after]);
  openPanel('📚 Butterfly\'s diary', p => {
    if (!pages.length) { p.append(h('p', {}, 'No pages yet. Do a job for a chocolate or a dog, and Butterfly will write about it.')); return; }
    p.append(h('div', { class: 'pages' }, ...pages.map((d, i) => h('button', { class: 'pagebtn' + (S.diaryDone[d.after] ? ' read' : ''), onclick: () => diaryPage(d) },
      'Page ' + (i + 1), S.diaryDone[d.after] ? ' ✓' : ''))));
  });
}
function diaryPage(d) {
  let paidRead = false;
  openPanel('📖 Diary', p => {
    p.append(h('div', { class: 'note diary' }, d.text));
    p.append(h('div', { class: 'q' }, d.q));
    p.append(h('div', { class: 'btns' }, penButton(() => p.querySelector('.note'), d.text, false, CFG.readCost, 'Diary read aloud', () => paidRead, () => { paidRead = true; })));
    const tb = typeBox(p, d.a, (ok, tries) => {
      const first = !S.diaryDone[d.after];
      if (ok) {
        S.diaryDone[d.after] = true; save();
        tb.fb.innerHTML = 'Yes! ' + (first ? '+' + earn(tries === 1 ? 15 : 8, 'Diary page: ' + d.after) + ' 🪙' : '(You read this page before, so no coins this time.)');
      } else { log('Diary: ' + d.after + ' — missed', 0, false); tb.fb.innerHTML += '<br>Look in the story for the answer.'; }
      p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: diaryShelf }, 'Back to the shelf')));
    });
  });
}

/* ─────────── Bopomofo pad ─────────── */
const ZY_ROWS = ['ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏ', 'ㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ', 'ㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡ', 'ㄢㄣㄤㄥㄦ'];
const DACHEN = { '1': 'ㄅ', q: 'ㄆ', a: 'ㄇ', z: 'ㄈ', '2': 'ㄉ', w: 'ㄊ', s: 'ㄋ', x: 'ㄌ', e: 'ㄍ', d: 'ㄎ', c: 'ㄏ', r: 'ㄐ', f: 'ㄑ', v: 'ㄒ',
  '5': 'ㄓ', t: 'ㄔ', g: 'ㄕ', b: 'ㄖ', y: 'ㄗ', h: 'ㄘ', n: 'ㄙ', u: 'ㄧ', j: 'ㄨ', m: 'ㄩ', '8': 'ㄚ', i: 'ㄛ', k: 'ㄜ', ',': 'ㄝ',
  '9': 'ㄞ', o: 'ㄟ', l: 'ㄠ', '.': 'ㄡ', '0': 'ㄢ', p: 'ㄣ', ';': 'ㄤ', '/': 'ㄥ', '-': 'ㄦ', '6': 'ˊ', '3': 'ˇ', '4': 'ˋ', '7': '˙', ' ': 'ˉ' };
function zyPad(p, onCheck) {
  loadZyAudio();
  let val = [];
  const show = h('div', { class: 'zyshow cjk' });
  const paint = () => { show.textContent = val.join('') || ' '; };
  const add = s => { if (val.length < 5) { val.push(s); paint(); if (!TONES[s]) playSym(s); else playTone(lastVowel(val), s); } };
  const pad = h('div', { class: 'zypad cjk' });
  ZY_ROWS.forEach(r => pad.append(h('div', { class: 'zyrow' }, ...[...r].map(s => h('button', { class: 'zk', onclick: () => add(s) }, s)))));
  pad.lastChild.append(...['ˉ', 'ˊ', 'ˇ', 'ˋ', '˙'].map(t => h('button', { class: 'zk tone', onclick: () => add(t) }, t)),
    h('button', { class: 'zk del', onclick: () => { val.pop(); paint(); } }, '⌫'));
  const checkBtn = h('button', { class: 'go', onclick: () => onCheck(val.join('')) }, 'Check');
  p.append(h('div', { class: 'zyline' }, show, checkBtn), pad);
  keyHandler = e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'Backspace') { val.pop(); paint(); e.preventDefault(); return; }
    if (e.key === 'Enter') { onCheck(val.join('')); e.preventDefault(); return; }
    const s = DACHEN[e.key.toLowerCase()] || ([...ZY_ROWS.join('')].includes(e.key) || TONES[e.key] ? e.key : null);
    if (s) { add(s); e.preventDefault(); }
  };
  paint();
  return { clear() { val = []; paint(); }, get value() { return val.join(''); }, checkBtn };
}

/* ─────────── 林阿姨's tea shop: hear an order, write it in bopomofo ─────────── */
function pickTeaChar() {
  const seen = Object.keys(S.hz).filter(c => CHAR[c]);
  const g1 = CHARACTERS.filter(c => c.g === 1);
  const pool = seen.length && Math.random() < 0.6 ? seen.map(c => CHAR[c]) : g1;
  return pool[Math.floor(Math.random() * pool.length)];
}
function teaTask(onWin, label) {
  const c = pickTeaChar();
  const order = c.c + '，' + c.w + '的' + c.c;
  let tries = 0, hinted = false;
  openPanel(label || '🧋 林阿姨: "Write the order!"', p => {
    p.append(h('div', { class: 'order' }, h('button', { class: 'big go', onclick: () => zh(order) }, '🔊 Hear the order'),
      h('button', { onclick: () => { if (!hinted && spend(CFG.hintCost, 'Bopomofo hint')) { hinted = true; playSym([...c.zy.replace('˙', '')][0]); hintEl.textContent = 'It starts with ' + [...c.zy.replace('˙', '')][0]; } } }, '💡 Hint (' + CFG.hintCost + ' 🪙)')));
    const hintEl = h('div', { class: 'small cjk' });
    const fb = h('div', { class: 'fb' });
    p.append(hintEl);
    const pad = zyPad(p, got => {
      if (!got) { fb.textContent = 'Tap the symbols first.'; return; }
      tries++;
      if (zyKey(got) === zyKey(c.zy)) {
        trackZy(got, c.zy, 'zy:listen');
        const pay = earn(tries === 1 ? 6 : 3, 'Bopomofo: ' + c.c + ' ' + c.zy + (tries > 1 ? ' (try ' + tries + ')' : ''));
        fb.innerHTML = '<span class="cjk bigc">' + c.c + '</span> <span class="cjk">' + c.zy + '</span> — ' + esc(c.m) + '. Right! +' + pay + ' 🪙';
        pad.checkBtn.disabled = true;
        if (onWin) onWin();
        p.append(h('div', { class: 'btns' }, onWin ? h('button', { class: 'go', onclick: closePanel }, 'Done') : h('button', { class: 'go', onclick: () => teaTask() }, 'Next order 🧋'), onWin ? null : h('button', { onclick: closePanel }, 'Done')));
        return;
      }
      const lines = zyFeedback(got, c.zy);
      if (tries < 3) { fb.innerHTML = ''; fb.append(zyCompare(got, c.zy, c.c)); return; }
      trackZy(got, c.zy, 'zy:listen');
      log('Bopomofo: ' + c.c + ' ' + c.zy + ' — wrote ' + got, 0, false);
      fb.innerHTML = 'It is <span class="cjk bigc">' + c.zy + '</span> (' + c.c + ', ' + esc(c.m) + ').<br>' + lines.map(esc).join('<br>');
      pad.checkBtn.disabled = true;
      p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => teaTask(onWin, label) }, 'Another one')));
    });
    p.append(fb);
    setTimeout(() => zh(order), 300);
  });
}

/* ─────────── Fruit trees: Chinese characters ─────────── */
const BOX_DAYS = [0, 1, 2, 4, 7, 14];
function nextHanzi() {
  const t = today();
  const due = Object.entries(S.hz).filter(([, x]) => x.due <= t).map(([c]) => c);
  if (due.length) return { c: shuffle(due)[0], mode: Math.random() < 0.5 ? 'read' : 'write' };
  if ((S.newOn[t] || 0) < CFG.newHanziPerDay) {
    const c = C.hanzi.find(c => !S.hz[c] && CHAR[c]);
    if (c) return { c, mode: 'meet' };
  }
  const known = Object.keys(S.hz);
  if (known.length) return { c: shuffle(known)[0], mode: Math.random() < 0.5 ? 'read' : 'write', extra: true };
  return { c: C.hanzi[0], mode: 'meet' };
}
function hzResult(c, ok) {
  const x = S.hz[c] || { box: 0 };
  x.box = ok ? Math.min(BOX_DAYS.length - 1, x.box + 1) : 1;
  x.due = addDays(today(), ok ? BOX_DAYS[x.box] : 0);
  S.hz[c] = x; save();
}
/* A new character. First: does she know it already? One picture, four signs: drag the
   right one on. If not (or she says so), she is taught it, then asked again. It only
   counts once she has picked it herself. The next day it comes back in ㄅㄆㄇ. */
function meetHanzi(c, tree, plotIndex, water) {
  let taught = false, misses = 0;
  const ask = () => openPanel(tree, p => {
    const pic = typeof ZH_PICS !== 'undefined' && ZH_PICS[c.c], slot = h('div', { class: 'slot asksign' }, pic || '', h('span', { class: 'cap' }, c.m));
    const row = h('div', { class: 'wigrow noruby' }), fb = h('div', { class: 'fb' });
    const same = x => CHAR[x].m === c.m || (pic && ZH_PICS[x] === pic);
    const signs = [c.c, ...shuffle(C.hanzi.filter(x => x !== c.c && CHAR[x] && !same(x))).slice(0, 3)];
    const no = h('button', { onclick: teach }, '🤷 I don\'t know it yet');
    p.append(h('div', { class: 'dragsay' }, 'Which sign says this? Drag it on.'), h('div', { class: 'wigrow slots noruby' }, slot), row, fb, h('div', { class: 'btns' }, taught ? null : no));
    let over = false;
    matchUp([{ el: slot, w: c.c }], signs.map(x => ({ w: x, e: x })), row, { words: true,
      right: () => { slot.innerHTML = ''; slot.append(h('span', { class: 'cjk' }, c.c), h('span', { class: 'cap' }, c.m)); },
      wrong: it => { if (over) return; over = true; misses++; no.remove(); fb.textContent = 'That one says "' + CHAR[it.w].m + '".'; setTimeout(() => { if (p.contains(fb)) teach(); }, window.__fast ? 0 : 2200); },
      done: () => {
        no.remove(); zh(c.c + '，' + c.w);
        S.hz[c.c] = { box: taught ? 1 : 2, due: addDays(today(), taught ? 1 : BOX_DAYS[2]) }; S.newOn[today()] = (S.newOn[today()] || 0) + 1;
        track('hz:meet', !taught, c.c); water();
        fb.textContent = (taught ? 'You got it! +' : 'You knew it already! +') + earn(taught ? (misses > 1 ? 2 : 4) : 6, 'New character: ' + c.c) + ' 🪙' + (plotIndex != null ? ' 💧' : '');
        p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => { closePanel(); if (plotIndex == null) treeTask(null); } }, plotIndex == null ? 'Next' : 'Done'), plotIndex == null ? h('button', { onclick: closePanel }, 'Stop') : null));
      } });
  }, refreshPlace);
  const teach = () => { taught = true; openPanel(tree, p => {
    const anim = h('div', { class: 'square small' });
    p.append(h('div', { class: 'meet' }, h('div', { class: 'answer' }, h('div', { class: 'big cjk' }, c.c), h('div', { class: 'zy cjk' }, c.zy), h('div', {}, c.m), h('div', { class: 'small cjk' }, c.w + ' — ' + c.wm)), anim));
    const art = Strokes(anim, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true });
    setTimeout(() => art.play(), 300); zh(c.c + '，' + c.w);
    p.append(h('div', { class: 'btns' }, h('button', { onclick: () => { art.play(); zh(c.c + '，' + c.w); } }, '🔁 Again'), h('button', { class: 'go', onclick: ask }, 'Now test me ▸')));
  }, refreshPlace); };
  ask();
}
function treeTask(plotIndex) {
  const n = nextHanzi(), c = CHAR[n.c];
  const tree = plotIndex != null ? '🍊 Your tree' : S.mode === 'town' && S.place ? '🌳 Grandpa Tree' : '🥭 The mango seed';
  const water = () => { if (plotIndex != null) { const pl = S.plots[plotIndex]; if (pl && !pl.water.includes(today())) { pl.water.push(today()); save(); } } };
  const pay = v => n.extra ? Math.ceil(v / 2) : v;
  if (n.mode === 'meet') return meetHanzi(c, tree, plotIndex, water);
  if (n.mode === 'read') {
    let tries = 0;
    openPanel(tree + ': "How do you say this? Write it in ㄅㄆㄇ."', p => {
      p.append(h('div', { class: 'answer' }, h('div', { class: 'big cjk' }, c.c)));
      const fb = h('div', { class: 'fb' });
      const pad = zyPad(p, got => {
        if (!got) return;
        tries++;
        const ok = zyKey(got) === zyKey(c.zy);
        if (!ok && tries < 2) { fb.innerHTML = ''; fb.append(zyCompare(got, c.zy, c.c)); return; }
        hzResult(c.c, ok); trackZy(got, c.zy, 'zy:read'); pad.checkBtn.disabled = true; zh(c.c + '，' + c.w);
        if (ok) { water(); fb.innerHTML = 'Yes! <span class="cjk">' + c.zy + '</span> — ' + esc(c.m) + '. +' + earn(pay(tries === 1 ? 6 : 3), 'Read ' + c.c + ' as ' + c.zy) + ' 🪙' + (plotIndex != null ? ' 💧' : ''); }
        else { log('Read ' + c.c + ' — wrote ' + got + ', is ' + c.zy, 0, false); fb.innerHTML = 'It is <span class="cjk bigc">' + c.zy + '</span> — ' + esc(c.m) + ' (' + c.w + ').<br>' + zyFeedback(got, c.zy).map(esc).join('<br>') + '<br>It will come back soon.'; }
        p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => { closePanel(); if (plotIndex == null) treeTask(null); } }, plotIndex == null ? 'Next 🌳' : 'Done')));
      });
      p.append(fb);
    }, refreshPlace);
    return;
  }
  // write
  openPanel(tree + ': "Write this character."', p => {
    const square = h('div', { class: 'square' }), ink = h('div', { class: 'inklayer' });
    square.append(ink); square.insertBefore(gridLines(square), ink);
    const fb = h('div', { class: 'fb' });
    p.append(h('div', { class: 'writewrap' },
      h('div', { class: 'prompt' }, h('div', { class: 'zy cjk' }, c.zy), h('div', {}, c.m), h('div', { class: 'small cjk' }, c.w.replace(c.c, '＿')), h('button', { onclick: () => zh(c.c + '，' + c.w) }, '🔊')),
      square, fb));
    let pad; setTimeout(() => { pad = TracePad(square); }, 0);
    const check = h('button', { class: 'go', onclick: () => {
      if (!pad || !pad.used) { fb.textContent = 'Write it in the box first.'; return; }
      check.remove(); clearBtn.remove();
      const model = h('div', { class: 'square small' });
      fb.innerHTML = ''; fb.append(h('div', {}, 'Here it is. Does yours match?'), model);
      const art = Strokes(model, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true }); art.play();
      fb.append(h('div', { class: 'btns' },
        h('button', { class: 'go', onclick: () => { hzResult(c.c, true); track('hz:write', true, c.c); water(); const g = earn(pay(5), 'Wrote ' + c.c + ' (self-checked)'); closePanel(); say(BF, '', { html: '<span class="cjk bigc">' + c.c + '</span> +' + g + ' 🪙' + (plotIndex != null ? ' 💧' : '') }); } }, '✓ Mine matches'),
        h('button', { onclick: () => { hzResult(c.c, false); track('hz:write', false, c.c); log('Wrote ' + c.c + ' — said it did not match', 0, false); closePanel(); say(BF, 'Good checking. ' + c.c + ' will come back soon.'); } }, '✗ Not yet')));
    } }, 'Check');
    const clearBtn = h('button', { onclick: () => pad && pad.clear() }, 'Clear');
    p.append(h('div', { class: 'btns' }, check, clearBtn));
  }, refreshPlace);
}

/* ─────────── The orchard ─────────── */
function plotStage(pl) {
  const seed = C.seeds.find(s => s.id === pl.seed);
  const n = pl.water.length;
  if (n >= seed.grow) return { e: seed.e, ripe: true, seed };
  return { e: n === 0 ? '🌱' : '🌿', ripe: false, seed, left: seed.grow - n };
}
function paintOrchard(st) {
  const g = h('div', { class: 'plots' });
  S.plots.forEach((pl, i) => {
    if (!pl) { g.append(h('button', { class: 'plot empty', onclick: () => plant(i) }, '🟫', h('span', { class: 'pn' }, 'plant'))); return; }
    const s = plotStage(pl), wet = pl.water.includes(today());
    g.append(h('button', { class: 'plot', onclick: () => tapPlot(i) }, h('span', { class: 'pe' }, s.e), h('span', { class: 'pn' }, wet ? '💧' : (s.ripe ? 'ripe!' : s.left + ' days'))));
  });
  st.append(g);
}
function refreshPlace() { if (S.place) showPlace(S.place); }
function plant(i) {
  const have = C.seeds.filter(s => (S.inv[s.id] || 0) > 0);
  if (!have.length) { say({ e: '🧔🏻', n: 'Mr Mack' }, 'No seeds? I sell them at the shop.'); return; }
  say(BF, 'What will you plant?', { buttons: have.map(s => h('button', { onclick: () => {
    S.inv[s.id]--; S.plots[i] = { seed: s.id, planted: today(), water: [], picked: '' }; log('Planted ' + s.n, 0); save(); refreshPlace();
    say(BF, 'Planted! Fruit trees need Chinese to grow. Tap it every day.'); } }, s.e + ' ' + s.n + ' (' + S.inv[s.id] + ')')) });
}
function tapPlot(i) {
  const pl = S.plots[i], s = plotStage(pl), wet = pl.water.includes(today());
  if (!wet) {
    if (s.seed.id === 'orange') return treeTask(i);
    return teaTask(() => { if (!pl.water.includes(today())) { pl.water.push(today()); save(); } }, '🌼 The flower whispers a word. Write it in ㄅㄆㄇ to water it.');
  }
  if (s.ripe && pl.picked !== today()) {
    pl.picked = today(); save();
    const g = earn(s.seed.pays, 'Picked ' + s.seed.n);
    say(BF, '', { html: 'You picked ' + s.seed.e + s.seed.e + s.seed.e + ' and sold them. +' + g + ' 🪙' }); refreshPlace(); return;
  }
  say(BF, s.ripe ? 'All picked for today. Come back tomorrow.' : 'Watered today. ' + s.left + ' more days of water and it will be ready.');
}
function seedShop() {
  openPanel('🧔🏻 Mr Mack sells seeds', p => {
    C.seeds.forEach(s => p.append(h('div', { class: 'seedrow' }, h('span', { class: 'pe' }, s.e),
      h('div', {}, h('b', {}, s.n), h('div', { class: 'small' }, 'Water it ' + s.grow + ' days with Chinese. Then it pays ' + s.pays + ' 🪙 every day you water it. You have ' + (S.inv[s.id] || 0) + '.')),
      h('button', { class: 'go', onclick: () => { if (spend(s.cost, 'Bought ' + s.n + ' seed')) { S.inv[s.id] = (S.inv[s.id] || 0) + 1; save(); seedShop(); } } }, 'Buy ' + s.cost + ' 🪙'))));
    p.append(h('p', { class: 'small' }, 'Plant seeds in the garden 🍊 on the map.'));
  });
}

/* ─────────── Japanese (spoken only) ─────────── */
function jaOpts(seen, j) { const o = shuffle(seen.filter(x => x !== j)).slice(0, 3); o.push(j); return shuffle(o); }
function japaneseTask(x) {
  const seen = C.japanese.filter(j => S.heard['ja:' + j.ja]);
  const fresh = C.japanese.find(j => !S.heard['ja:' + j.ja]);
  if (fresh && (seen.length < 2 || Math.random() < 0.3)) {
    S.heard['ja:' + fresh.ja] = 1; save(); ja(fresh.ja);
    say({ e: x.e, n: x.n }, '', { html: '<i>(Yuki says something in Japanese)</i> 🔊<br>Butterfly: “That means <b>' + esc(fresh.en) + '</b>”', buttons: [h('button', { onclick: () => ja(fresh.ja) }, '🔊 Again')] });
    return;
  }
  const j = shuffle(seen)[0];
  ja(j.ja);
  say({ e: x.e, n: x.n }, '', { html: '<i>(Yuki says something in Japanese)</i> What did she say?',
    buttons: [h('button', { onclick: () => ja(j.ja) }, '🔊'), ...jaOpts(seen, j).map(o =>
      h('button', { class: 'pick', onclick: () => {
        if (o === j) { say({ e: x.e, n: x.n }, '', { html: 'Yes! <b>' + esc(j.en) + '</b> +' + earn(3, 'Japanese: ' + j.en) + ' 🪙' }); }
        else say({ e: x.e, n: x.n }, '', { html: 'No, she said <b>' + esc(j.en) + '</b>. Listen again next time.', buttons: [h('button', { onclick: () => ja(j.ja) }, '🔊')] });
      } }, o.pick))] });
}

/* ─────────── Hokkien (spoken only, recorded by a grown-up) ─────────── */
const DB = { open() { return new Promise((res, rej) => { const r = indexedDB.open('butterfly-audio', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = rej; }); },
  async get(k) { const d = await this.open(); return new Promise(res => { const q = d.transaction('clips').objectStore('clips').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); },
  async put(k, v) { const d = await this.open(); return new Promise(res => { const t = d.transaction('clips', 'readwrite'); t.objectStore('clips').put(v, k); t.oncomplete = res; }); } };
let clipNow = null;   // the recording playing now: only one at a time
async function playClip(id, onEnd) {
  try {
    const b = await DB.get('hok:' + id).catch(() => null), url = b ? URL.createObjectURL(b) : VOICES[id]; if (!url) return false;
    if (clipNow) clipNow.pause();
    const a = clipNow = new Audio(url);
    if (onEnd) a.onended = onEnd;
    a.play().catch(() => { if (onEnd) onEnd(); });
    return true;
  } catch (e) {} return false;
}
// 外婆's Taiwanese: the grown-up's recording if there is one, else she says it in Mandarin.
/* One long voice message → one clip per phrase.
   Finds the quiet gaps and cuts at the longest (n − 1) of them, so the
   grandparents can say all their phrases in one recording with a pause between. */
async function splitRecording(file, n) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = await ctx.decodeAudioData(await file.arrayBuffer());
  const data = buf.getChannelData(0), sr = buf.sampleRate, win = Math.round(sr * 0.02);
  const rms = [];
  for (let i = 0; i < data.length; i += win) { let s = 0; const e = Math.min(i + win, data.length); for (let j = i; j < e; j++) s += data[j] * data[j]; rms.push(Math.sqrt(s / (e - i))); }
  const sorted = rms.slice().sort((a, b) => a - b), floor = sorted[Math.floor(sorted.length * 0.1)], peak = sorted[Math.floor(sorted.length * 0.98)];
  const thr = floor + (peak - floor) * 0.08;
  const loud = rms.map(r => r > thr);
  const first = loud.indexOf(true), last = loud.lastIndexOf(true);
  if (first < 0) throw new Error('silent');
  const gaps = [];
  for (let i = first; i <= last; i++) if (!loud[i]) { let j = i; while (j <= last && !loud[j]) j++; if (j - i >= 10) gaps.push({ a: i, b: j }); i = j; }   // ≥ 0.2 s of quiet
  if (gaps.length < n - 1) return { found: gaps.length + 1, clips: null };
  const cuts = gaps.sort((x, y) => (y.b - y.a) - (x.b - x.a)).slice(0, n - 1).sort((x, y) => x.a - y.a);
  const pad = 8, bounds = [];
  let st = first;
  cuts.forEach(g => { bounds.push([st, g.a]); st = g.b; });
  bounds.push([st, last + 1]);
  const clips = bounds.map(([a, b]) => wavBlob(data, sr, Math.max(0, (a - pad) * win), Math.min(data.length, (b + pad) * win)));
  ctx.close && ctx.close();
  return { found: n, clips };
}
function wavBlob(d, sr, a, b) {
  const n = b - a, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[a + i])) * 0x7fff, true);
  return new Blob([buf], { type: 'audio/wav' });
}

// Extra lines to record that are not quiz phrases: the 聽不懂 tease (in Mandarin).
const HOK_EXTRA = [{ id: 'tease', who: 'ama', zh: '你是台灣人，不是中國人！', say: '你是台灣人，不是中國人！ (after Zoe says 聽不懂)', en: 'You are Taiwanese, not Chinese!' }];
async function hokSay(ph) { if (!ph) return false; const had = await playClip(ph.id); if (!had && ph.zh) zh(ph.zh); return had; }
async function hokkienTask(x) {
  const face = { e: x.e, n: x.n };
  const ph = C.hokkien[Math.floor(Math.random() * C.hokkien.length)];
  const has = await playClip(ph.id);
  if (!has) { if (ph.zh) zh(ph.zh); say(face, '', { html: '<i>' + esc(ph.say.replace(/\s*\(.*\)\s*$/, '')) + '</i><br>' + (ph.zh ? '<span class="cjk">' + rubyHTML(ph.zh) + '</span><br>' : '') + 'Butterfly: “She said <b>' + esc(ph.en) + '</b>”<br><span class="small">No Taiwanese recording yet, so 外婆 said it in 國語. A grown-up can record her words in Grown-ups.</span>', buttons: [h('button', { onclick: () => hokSay(ph) }, '🔊 Again')] }); return; }
  if (!S.heard['hok:' + ph.id]) {
    S.heard['hok:' + ph.id] = 1; save();
    say(face, '', { html: '<i>(外婆 says something in Taiwanese)</i><br>Butterfly: “That means <b>' + esc(ph.en) + '</b>”', buttons: [h('button', { onclick: () => playClip(ph.id) }, '🔊 Again')] });
    return;
  }
  const opts = shuffle(C.hokkien).slice(0, 4); if (!opts.includes(ph)) opts[0] = ph;
  say(face, '', { html: '<i>(外婆 says something in Taiwanese)</i> What did she say?', buttons: [h('button', { onclick: () => playClip(ph.id) }, '🔊'),
    ...shuffle(opts).map(o => h('button', { class: 'pick', onclick: () => {
      if (o === ph) say(face, '', { html: 'Yes! <b>' + esc(ph.en) + '</b> +' + earn(3, 'Hokkien: ' + ph.en) + ' 🪙' });
      else say(face, '', { html: '外婆 said <b>' + esc(ph.en) + '</b>.', buttons: [h('button', { onclick: () => playClip(ph.id) }, '🔊')] });
    } }, o.pick))] });
}

/* ─────────── Home: the bookshelf and the piggy bank ─────────── */
const _tapItem = tapItem;
tapItem = function (placeId, it) {
  if (!S.job && placeId === 'home' && it.n === 'books') return diaryShelf();
  if (!S.job && placeId === 'home' && it.n === 'pig') return say(BF, '', { html: '🐷 You have <b>' + S.coins + ' 🪙</b>. That is <b>' + cents(S.coins) + '</b> in real money.' });
  return _tapItem(placeId, it);
};

/* ─────────── Notebook ─────────── */
function notebook() {
  openPanel('📒 My notebook', p => {
    const known = Object.entries(S.hz).filter(([, x]) => x.box >= 3).map(([c]) => c);
    const learning = Object.entries(S.en).filter(([w]) => !S.owned.includes(w));
    p.append(h('h3', {}, 'English words'),
      S.owned.length ? h('div', { class: 'nb' }, ...S.owned.map(w => h('button', { class: 'chip', onclick: () => en(w) }, w))) : h('p', { class: 'small' }, 'Spell a word right ' + CFG.ownAfter + ' times and it goes in here.'),
      learning.length ? h('p', { class: 'small' }, 'Nearly: ' + learning.map(([w, n]) => w + ' ' + '●'.repeat(n) + '○'.repeat(CFG.ownAfter - n)).join('   ')) : null,
      h('h3', {}, '中文'),
      known.length ? h('div', { class: 'nb cjk' }, ...known.map(c => h('button', { class: 'chip big', onclick: () => zh(c + '，' + CHAR[c].w) }, c))) : h('p', { class: 'small' }, 'Characters you know well go in here.'),
      Object.keys(S.hz).length > known.length ? h('p', { class: 'small cjk' }, 'Learning: ' + Object.keys(S.hz).filter(c => !known.includes(c)).join(' ')) : null);
  });
}

/* ─────────── Grown-ups ─────────── */
function hash(s) { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); }
/* Pay out or add any number of coins. */
function coinBox() {
  const inp = h('input', { type: 'number', class: 'type coinnum', min: 1, inputmode: 'numeric', value: S.coins || '', 'aria-label': 'How many coins' });
  const worth = h('span', { class: 'small' }), n = () => Math.floor(Number(inp.value)) || 0;
  const show = () => { worth.textContent = '= ' + cents(Math.max(0, n())); };
  inp.addEventListener('input', show); show();
  const done = (what, d) => { log(what, d); save(); paintTop(); grownPanel(); };
  return h('div', {}, h('div', { class: 'typerow' }, inp, worth), h('div', { class: 'btns' },
    h('button', { class: 'go', onclick: () => {
      const k = n(); if (k < 1) return;
      if (k > S.coins) { worth.textContent = 'There are only ' + S.coins + ' coins.'; return; }
      if (!confirm('Pay out ' + k + ' coins = ' + cents(k) + '? ' + (S.coins - k) + ' coins stay in the wallet.')) return;
      S.coins -= k; S.paidOut += k; done('Paid out ' + cents(k) + ' in real money', -k);
    } }, 'Cash out'),
    h('button', { onclick: () => { const k = n(); if (k < 1 || !confirm('Add ' + k + ' coins (' + cents(k) + ') to the wallet?')) return; S.coins += k; S.earned += k; done('Bonus from a grown-up', k); } }, 'Add coins')));
}
/* Start things again. The save from just before is kept, so one reset can be undone. */
function resetBox() {
  const BK = KEY + '-backup';
  const go = (ask, change) => () => {
    if (!confirm(ask)) return;
    localStorage.setItem(BK, JSON.stringify(S)); change(); save(); location.reload();
  };
  const put = fields => { const f = freshState(); fields.forEach(k => { if (k in f) S[k] = f[k]; else delete S[k]; }); };
  const story = () => put(['story', 'items', 'itemSeen', 'names', 'stickers', 'mode', 'place', 'flags', 'job', 'jobMiss', 'jobStep']);
  const eps = window.EPISODES;
  return h('div', { class: 'resets' }, h('h3', {}, 'Start again'),
    h('div', { class: 'btns' },
      ...eps.slice(1).map((e, i) => epState(eps[i].id).done ? h('button', { onclick: go('Go back to the start of chapter ' + (i + 2) + '? Coins stay.', () => {
        eps.forEach((x, k) => { if (k > i) delete S.story.eps[x.id]; }); S.story.cur = null; S.mode = 'story'; S.place = null; }) }, 'Chapter ' + (i + 2)) : null),
      h('button', { onclick: go('Start the story again from chapter 1? The bag is emptied. Coins and practice records stay.', story) }, 'Whole story'),
      h('button', { onclick: go('Clear the practice records (skills, words, characters, log)? Coins and the story stay.', () => put(['skills', 'trouble', 'en', 'owned', 'hz', 'newOn', 'log', 'days'])) }, 'Practice records'),
      h('button', { onclick: go('Reset EVERYTHING, coins too (' + cents(S.coins) + ' in the wallet)?', () => { S = freshState(); }) }, 'Everything, coins too'),
      localStorage.getItem(BK) ? h('button', { onclick: () => { if (!confirm('Put the game back to just before the last reset? Anything since then is lost.')) return; S = Object.assign(freshState(), JSON.parse(localStorage.getItem(BK))); save(); localStorage.removeItem(BK); location.reload(); } }, '↩ Undo the last reset') : null));
}
function grownUps() {
  if (DEV.parent) return grownPanel();
  openPanel('Grown-ups', p => {
    const inp = h('input', { type: 'password', class: 'type', placeholder: 'password' });
    const go = () => { if (hash('butterfly-salt:' + inp.value.trim().toLowerCase()) === CFG.pwHash) DEV.parentOn(); else { inp.value = ''; inp.placeholder = 'not that one'; } };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    p.append(h('div', { class: 'typerow' }, inp, h('button', { class: 'go', onclick: go }, 'Open')));
    setTimeout(() => inp.focus(), 50);
  });
}
function grownPanel() {
  openPanel('Grown-ups', p => {
    const days = Object.entries(S.days).slice(-7).reverse();
    p.append(h('div', { class: 'btns' }, h('button', { onclick: () => DEV.open() }, '🛠 Developer'), h('button', { onclick: DEV.parentOff }, 'Turn parent mode off')));
    p.append(h('div', { class: 'gu' },
      h('div', {}, h('h3', {}, 'Wallet'),
        h('p', {}, h('b', {}, S.coins + ' coins = ' + cents(S.coins)), ' (' + CFG.coinsPerCent + ' coins = 1c)'),
        h('p', { class: 'small' }, 'Earned all time: ' + S.earned + ' coins. Paid out: ' + cents(S.paidOut * 1) ),
        coinBox(),
        h('h3', {}, 'Last 7 days'),
        h('table', { class: 'days' }, ...days.map(([d, x]) => h('tr', {}, h('td', {}, d), h('td', {}, Math.round(x.min) + ' min'), h('td', {}, x.coins + ' coins'))))),
      h('div', { class: 'logwrap' }, h('h3', {}, 'What she did (✗ = missed)'),
        h('div', { class: 'log' }, ...S.log.slice(-120).reverse().map(l => h('div', { class: l.ok ? '' : 'miss' }, l.t.slice(5) + '  ' + (l.ok ? '' : '✗ ') + l.what + (l.coins ? '  (' + (l.coins > 0 ? '+' : '') + l.coins + ')' : '')))))));
    p.append(resetBox());
    const rec = h('div', { class: 'rec' }, h('h3', {}, '外婆 & 外公\'s Taiwanese (record each phrase)'));
    let lastWho = null;
    const RECS = [...C.hokkien.filter(p => p.who === 'ama'), ...HOK_EXTRA, ...C.hokkien.filter(p => p.who !== 'ama')];
    RECS.forEach(ph => {
      const st = h('span', { class: 'small recst-' + ph.who }, '');
      DB.get('hok:' + ph.id).then(b => { st.textContent = b ? '✓ recorded' : VOICES[ph.id] ? '✓ built in' : 'not yet'; });
      let mr = null, chunks = [];
      const btn = h('button', { onclick: async () => {
        if (mr) { mr.stop(); return; }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mr = new MediaRecorder(stream); chunks = [];
          mr.ondataavailable = e => chunks.push(e.data);
          mr.onstop = async () => { stream.getTracks().forEach(t => t.stop()); await DB.put('hok:' + ph.id, new Blob(chunks, { type: mr.mimeType })); mr = null; btn.textContent = '🎙 Record'; st.textContent = '✓ recorded'; };
          mr.start(); btn.textContent = '■ Stop';
        } catch (e) { st.textContent = 'microphone blocked'; }
      } }, '🎙 Record');
      // or load a voice message someone sent (m4a / mp3 / wav / ogg)
      const file = h('input', { type: 'file', accept: 'audio/*', class: 'hidden', onchange: async () => { const f = file.files[0]; if (!f) return; await DB.put('hok:' + ph.id, f); st.textContent = '✓ loaded'; playClip(ph.id); } });
      if (ph.who !== lastWho) {
        lastWho = ph.who;
        const group = RECS.filter(x => x.who === ph.who);
        rec.append(h('h4', {}, ph.who === 'agong' ? '外公 (grandpa) — Baba' : '外婆 (grandma) — Ma'));
        if (group.length > 1) {
          const msg = h('span', { class: 'small' }, '');
          const long = h('input', { type: 'file', accept: 'audio/*', class: 'hidden', onchange: async () => {
            const f = long.files[0]; if (!f) return; msg.textContent = 'Cutting…';
            try {
              const r = await splitRecording(f, group.length);
              if (!r.clips) { msg.textContent = 'Found only ' + r.found + ' of ' + group.length + ' phrases. Ask for a longer pause between each one, or load them one by one.'; return; }
              for (let i = 0; i < group.length; i++) await DB.put('hok:' + group[i].id, r.clips[i]);
              msg.textContent = '✓ Cut into ' + group.length + '. Press ▶ on each to check.';
              rec.querySelectorAll('.recst-' + ph.who).forEach(x => { x.textContent = '✓ loaded'; });
            } catch (e) { msg.textContent = 'That file did not play. Try another.'; }
          } });
          rec.append(h('div', { class: 'recrow noruby' }, h('button', { onclick: () => long.click() }, '📁 Load ONE long recording of all ' + group.length + ' (in order, pause between)'), long, msg));
        }
      }
      rec.append(h('div', { class: 'recrow noruby' }, h('span', {}, ph.say + ' — ' + ph.en), btn, h('button', { onclick: () => file.click() }, '📁 Load'), file, h('button', { onclick: () => playClip(ph.id) }, '▶'), st));
    });
    p.append(rec);
    if (window.skillReport) p.append(skillReport());
    const box = h('textarea', { class: 'savebox', placeholder: 'Paste a save here to load it' });
    p.append(h('div', { class: 'btns' },
      h('button', { onclick: () => { box.value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); box.select(); } }, 'Copy save (to move to another device)'),
      h('button', { onclick: () => { try { S = Object.assign(freshState(), JSON.parse(decodeURIComponent(escape(atob(box.value.trim()))))); save(); location.reload(); } catch (e) { box.value = 'That did not load.'; } } }, 'Load save')), box);
  });
}

/* ─────────── Start: see main.js ─────────── */
