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
  soundCost: 0,         // sounding a word out is always free: she still puts the sounds together herself
  wordCost: 3,          // coins for the pen to say the whole word
  readCost: 5,          // coins to have a line, note or page read aloud
  meaningCost: 5,       // coins to see a Chinese line in English (more than hearing it: it gives the answer away)
  transCost: 2,         // coins to flip one word into the other language
  ticketCost: 100,      // coins for a tablet-time ticket
  ticketMin: 15,        // minutes on one ticket
  hintCost: 2,          // coins for a bopomofo hint
  newHanziPerDay: 2,
  ownAfter: 3,          // correct typings before a word goes in the notebook
  pwHash: 'e3cd7b20',   // grown-up password (hashed; see README)
  skipHash: 'ff96c38a'  // skips one recording (hashed)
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
/* A link to show somebody one chapter:  …/butterfly/#ep11   or one scene in it:  …/butterfly/#ep11/tram
   It starts there, for anybody, with no password. It is a game of its own that lasts until the tab is closed: the real save on this device is not read or
   written. See openLink in main.js. */
const LINK = /^#([a-z]+\d*)(?:\/(\w+))?$/i.exec(location.hash), GUEST = !!LINK, STORE = GUEST ? sessionStorage : localStorage;
const KEY = 'butterfly-town-v1' + (GUEST ? '-link' : sessionStorage.getItem('butterfly-dev') ? '-test' : '');   // test mode (dev.js) plays on a copy
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

function freshState() {
  return { coins: 0, earned: 0, paidOut: 0, tickets: [], flags: {}, jobsDone: {}, job: null, jobMiss: 0, jobStep: 0,
           diaryDone: {}, appleN: 0, en: {}, owned: [], hz: {}, newOn: {}, days: {},
           plots: [null, null, null, null], inv: {}, heard: {}, log: [], place: null, metButterfly: false };
}
let S;
try { S = Object.assign(freshState(), JSON.parse(STORE.getItem(KEY) || '{}')); } catch (e) { S = freshState(); }
function save() { try { STORE.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function day() { const t = today(); if (!S.days[t]) S.days[t] = { min: 0, coins: 0 }; return S.days[t]; }
function log(what, coins, ok) { if (ok === false) misses++;
  S.log.push({ t: new Date().toISOString().slice(0, 16).replace('T', ' '), what, coins: coins || 0, ok: ok !== false });
  if (S.log.length > 400) S.log.splice(0, S.log.length - 400);
}

/* ─────────── Money ─────────── */
const plusCoins = n => n ? ' +' + n + ' 🪙' : '';   // nothing to say when a job in the journal pays nothing
function earn(n, what) {
  S.coins += n; S.earned += n; day().coins += n;
  log(what, n, true); save(); coinsIn(n); paintTop();
  return n;
}
// Messages stay up long enough for her to read them.
{ const was = toast; toast = m => { was(m); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600 + String(m).length * 70); }; }
// Not enough coins: the pig shakes and a sign by her finger shows what she needs. The page she is reading stays as it is.
function tooPoor(n) {
  const old = document.querySelector('.poor'); if (old) old.remove();
  const row = (t, k) => h('div', {}, h('span', {}, t), h('b', {}, k + ' 🪙')), box = h('div', { class: 'poor noruby', role: 'status' }, h('div', { class: 'poorhead' }, 'Not enough coins!'), row('You need', n), row('You have', S.coins));
  document.body.append(box);
  box.style.left = Math.max(8, Math.min(innerWidth - box.offsetWidth - 8, lastXY[0] - box.offsetWidth / 2)) + 'px';
  box.style.top = (lastXY[1] - box.offsetHeight - 26 > 8 ? lastXY[1] - box.offsetHeight - 26 : Math.min(innerHeight - box.offsetHeight - 8, lastXY[1] + 30)) + 'px';
  const pig = $('wallet'); pig.classList.remove('shake'); void pig.offsetWidth; pig.classList.add('shake');
  setTimeout(() => box.remove(), 3500); return false;
}
function spend(n, what) {
  if (S.coins < n) return tooPoor(n);
  S.coins -= n; log(what, -n, true); save(); paintTop(); coinsOut(n);
  return true;
}
const cents = c => '$' + (c / CFG.coinsPerCent / 100).toFixed(2);

/* ─────────── Coins you can see ───────────
   Earned: each coin hops out of what she just did, up to the pig, and drops in its slot. Clink.
   Spent: the pig spits a coin out, and it drops into the slot on the button (or the pen).
   Lost: a coin falls out of the pig and off the page. */
const PIG_ART = '<svg viewBox="0 0 100 84" aria-hidden="true"><g stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M22 66 V78 H34 V68 M64 68 V78 H76 V64" fill="#ef8aa8"/><path d="M92 40 q8 -4 4 -14" fill="none"/><path d="M12 44 Q12 16 50 16 Q90 16 90 44 Q90 70 50 70 Q12 70 12 44Z" fill="#ffa9c2"/><path d="M22 24 L18 6 L38 17Z" fill="#ef8aa8"/><rect x="2" y="38" width="16" height="20" rx="7" fill="#ef8aa8"/></g><rect x="46" y="21" width="26" height="6" rx="3" fill="#3b2a3d"/><circle cx="30" cy="38" r="4" fill="#3b2a3d"/><circle cx="7" cy="48" r="1.8" fill="#3b2a3d"/><circle cx="12.500" cy="48" r="1.800" fill="#3b2a3d"/><path d="M24 54 q8 6 15 0" fill="none" stroke="#3b2a3d" stroke-width="3" stroke-linecap="round"/></svg>';
let coinsOnTheWay = 0, lastTap = null, lastXY = [innerWidth / 2, innerHeight / 2];
addEventListener('pointerdown', e => { lastXY = [e.clientX, e.clientY]; }, true);
addEventListener('pointerup', e => { lastXY = [e.clientX, e.clientY]; }, true);
addEventListener('click', e => { lastTap = e.target.closest && e.target.closest('button'); }, true);
const coinSlot = n => h('span', { class: 'coinslot noruby' }, h('i', {}), n + '🪙');
const midOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const pigSlot = () => { const r = $('pig').getBoundingClientRect(); return r.width ? [r.left + r.width * .6, r.top + r.height * .24] : [140, 30]; };
function clink(f) { if (typeof pop === 'function') { pop(f || 1300); setTimeout(() => pop((f || 1300) * 1.33), 55); } }
function flyCoin(a, b, ms, then) {
  const c = h('div', { class: 'flycoin' }, h('i', {})); document.body.append(c);
  const mid = [(a[0] + b[0]) / 2, Math.max(70, Math.min(a[1], b[1]) - 50)], at = (p, s, r) => `translate(${p[0]}px, ${p[1]}px) translate(-50%, -50%) scale(${s}) rotateY(${r}deg)`;
  // over the slot, turn side-on, then slide in
  c.animate([{ transform: at(a, .6, 0) }, { transform: at(mid, 1.25, 360), offset: .45 }, { transform: at([b[0], b[1] - 20], .75, 700), offset: .72 }, { transform: at([b[0], b[1] - 16], .7, 720), offset: .82, clipPath: 'inset(0 0 0 0)' }, { transform: at([b[0], b[1] + 8], .7, 720), clipPath: 'inset(0 0 100% 0)' }], { duration: ms, easing: 'ease-in-out' }).onfinish = () => { c.remove(); then(); };
}
function pigHop() { const p = $('pig'); p.classList.remove('gulp'); void p.offsetWidth; p.classList.add('gulp'); }
function coinsIn(n) {
  if (window.__fast || $('wallet').classList.contains('hidden') || n < 1) return;
  const from = lastXY.slice(), shown = Math.min(n, 8), each = Math.floor(n / shown); coinsOnTheWay += n;
  for (let i = 0; i < shown; i++) setTimeout(() => flyCoin([from[0] + (i % 3 - 1) * 24, from[1]], pigSlot(), 900, () => {
    coinsOnTheWay -= i === shown - 1 ? n - each * (shown - 1) : each; paintTop(); pigHop(); clink(1000 + i * 90); if (i === shown - 1) bump('+' + n); }), i * 170);
}
function coinsOut(n) {
  if (window.__fast) return;
  const b = lastTap && lastTap.isConnected ? lastTap : null, slot = b && (b.querySelector('.coinslot i, .penslot') || b), to = slot ? midOf(slot) : lastXY; pigHop(); bump('−' + n);
  for (let i = 0; i < Math.min(n, 5); i++) setTimeout(() => flyCoin(pigSlot(), to, 720, () => { clink(800); if (b) { b.classList.remove('fed'); void b.offsetWidth; b.classList.add('fed'); } }), i * 150);
}
function coinLost() {
  if (window.__fast || $('wallet').classList.contains('hidden')) return;
  const c = h('div', { class: 'flycoin' }, h('i', {})), [x, y] = pigSlot(); document.body.append(c); pigHop(); bump('−1');
  c.animate([{ transform: `translate(${x}px, ${y}px) translate(-50%,-50%)` }, { transform: `translate(${x + 50}px, ${y - 26}px) translate(-50%,-50%) rotate(140deg)`, offset: .25 }, { transform: `translate(${x + 120}px, ${innerHeight + 60}px) translate(-50%,-50%) rotate(700deg)` }], { duration: 1200, easing: 'ease-in' }).onfinish = () => c.remove();
}

/* ─────────── Time on task (only counts when the tab is visible and used) ─────────── */
let lastInput = Date.now();
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, true));
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - lastInput > 120000) return;
  const d = day(), before = d.min;
  d.min += 0.25; save(); paintSun();
  if (before < CFG.dayGoal && d.min >= CFG.dayGoal) toast('The sun is going down. That was a big day!');   // never in the talk box: that would wipe out the line and its button
}, 15000);

/* ─────────── Voices ─────────── */
// Names keep their own language: 外婆 in an English line is read by the Chinese
// voice, and Butterfly in a Chinese line by the English one. So a mixed line is
// split into runs, each spoken in its own voice, one after another.
// Butterfly, 外婆 and Ama are all women, and some computers list a man's voice first.
// So: a woman in this accent, then a woman in any accent of the language, then a man pitched up.
const MAN = /pablo|[aá]lvaro|jorge|juan|diego|enrique|ra[uú]l|carlos|zhiwei|yunjhe|david|mark|james|daniel|george|william|gordon|\blee\b|rishi|\bguy\b|ryan|\bmale|ichiro|keita|otoya|hattori|reed|rocko|eddy|grandpa|ralph|fred/i;
/* Each character's voice: p = pitch (1 is normal), r = how fast (times the usual), man = a man's voice if there is one.
   talker: who is speaking now. The pen on its own (one word) is plain. */
const TALK = {
  baron: { p: .45, r: .85, man: 1 }, cocoa: { p: 1.75, r: 1.12 }, pip: { p: .65, r: .85, man: 1 }, goldie: { p: 1.35, r: 1.25 }, granny: { p: .75, r: .82 }, mack: { p: .55, r: .95, man: 1 }, gaz: { p: .8, r: 1.15, man: 1 },
  bf: { p: 1.3, r: 1 }, bao: { p: 1.9, r: 1.05 }, ama: { p: .85, r: .95 }, agong: { p: .6, r: .8, man: 1 }, bmama: { p: .9, r: 1 }, grandad: { p: .6, r: .9, man: 1 }, dusty: { p: 1, r: 1, lg: 'en-US' }, pa: { p: 1.05, r: .85 }, biscuit: { p: .8, r: 1.2, man: 1 },
  ruby: { p: 1.8, r: 1 }, gary: { p: 2, r: 1.2 }, ma: { p: 1.15, r: 1.05 }, long: { p: 1.7, r: 1 }, liu: { p: .85, r: 1.05, man: 1 }, guide: { p: 1.1, r: .95 }, shane: { p: 1, r: 1.1, man: 1 }, nev: { p: .9, r: 1, man: 1 }, trish: { p: 1.2, r: 1.05 }, huang: { p: .8, r: 1, man: 1 }, zhang: { p: 1.25, r: 1.05 }, rosa: { p: 1.1, r: 1.1 }, kev: { p: .5, r: .95, man: 1 }, kylie: { p: 1.15, r: 1.1 }, wang: { p: .7, r: 1.1, man: 1 }, chou: { p: .75, r: .9, man: 1 }, chen: { p: 1.1, r: .8, man: 1 }, keeper: { p: .7, r: .8 }, alarm: { p: 1.5, r: 1.1 }, yuki: { p: 1.25, r: 1 }, kenji: { p: 1.3, r: 1 }
};
let talker = null;
function pickVoice(vs, lg, man) {
  const here = vs.filter(v => v.lang.replace('_', '-') === lg), near = vs.filter(v => v.lang.slice(0, 2) === lg.slice(0, 2) && (lg !== 'zh-TW' || !/CN/.test(v.lang)));
  if (man) { const him = here.find(v => MAN.test(v.name)); if (him) return him; }
  const her = l => l.find(v => !MAN.test(v.name));
  return her(here) || her(near) || here[0] || near[0] || vs.find(v => v.lang.startsWith(lg.slice(0, 2)));
}
// onAt(i): the voice is at letter i of text. onEnd: it has stopped. The pen follows it.
// Is there a real recording of this line, or of its start or end? → { id, from: where it starts, rest: where the computer has to go on }
function realLine(who, text) {
  const say = bareSay(text), hit = Object.entries(REAL[who] || {}).find(([, t]) => say === bareSay(t) || say.startsWith(bareSay(t) + ' '));
  if (!hit) {
    const end = Object.entries(REAL[who] || {}).find(([, t]) => text.endsWith(' ' + t));
    return end ? { id: who + '-' + end[0], from: text.length - end[1].length, rest: text.length } : null;
  }
  let rest = 1; while (rest < text.length && bareSay(text.slice(0, rest)) !== bareSay(hit[1])) rest++;
  while (rest < text.length && /[^A-Za-z0-9]/.test(text[rest])) rest++;
  return { id: who + '-' + hit[0], from: 0, rest };
}
// Where a Chinese recording is up to: each character takes about as long as the next, and a stop in the middle takes a bit.
function followClip(text, onAt) {
  const job = voxJob, w = [...text].map(c => /[\u3400-\u9fff\u3105-\u3129]/.test(c) ? 1 : /[。？！]/.test(c) ? 1.2 : /[，、：]/.test(c) ? .7 : 0), all = w.reduce((a, b) => a + b, 0); let was = -1;
  const look = () => {
    if (job !== voxJob || VOX.ended) return;
    let left = VOX.currentTime / (VOX.duration || 99) * all, i = 0; while (i < w.length - 1 && left >= w[i]) left -= w[i++];
    if (w[i] === 1 && i !== was) onAt(was = i);
    setTimeout(look, 60);
  };
  look();
}
// Names written in ㄅㄆㄇ, and words the robot voice says the same way.
const plainTxt = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');   // Grandad's něe hǒw, without the tone marks
const ZY_NAMES = [['ㄚ ㄇㄚ', '阿媽'], ['ㄍㄜˊ ㄖㄢˊ ㄉㄞˋ ㄉㄜˊ', '格然代德']];
function speak(text, lang, rate, onAt, onEnd, noReal) {
  const who = talker, real = !noReal && who && /^(en|es)/.test(lang) && realLine(who, String(text));
  if (real && real.from) return speak(String(text).slice(0, real.from), lang, rate, onAt, () => { talker = who; speak(String(text).slice(real.from), lang, rate, onAt && (i => onAt(real.from + i)), onEnd); }, true);
  if (real) {
    const rest = String(text).slice(real.rest), end = () => { if (!rest) return onEnd && onEnd(); talker = who; speak(rest, lang, rate, onAt && (i => onAt(real.rest + i)), onEnd, true); };
    voxSlow = !!rate && rate <= .5;
    playClip(real.id, end).then(ok => { if (!ok) { talker = who; speak(text, lang, rate, onAt, onEnd, true); } else if (onAt) onAt(0); });
    return true;
  }
  const hers = !noReal && who === 'bf' && /^(en|zh)/.test(lang) && hersIn(String(text), lang.startsWith('zh'));
  if (hers) {
    const rest = String(text).slice(hers.rest), robot = () => { talker = who; speak(text, lang, rate, onAt, onEnd, true); }, slow = !!rate && rate <= .5;
    myDB.get(hers.id).then(b => { if (!b) return robot(); if (onAt) onAt(0); voxSlow = slow; myPlay(b, 1, () => { if (!/[A-Za-z\u3400-\u9fff]/.test(rest)) return onEnd && onEnd(); talker = who; speak(rest, lang, rate, onAt && (i => onAt(hers.rest + i)), onEnd, true); }); });
    return true;
  }
  const his = !noReal && lang.startsWith('zh') && (who === 'agong' ? agongClip(String(text)) : who === 'bao' && baoClip(String(text)));
  if (his) {
    playClip(his, onEnd).then(ok => { if (!ok) { talker = who; speak(text, lang, rate, onAt, onEnd, true); } else if (onAt) followClip(String(text), onAt); });
    return true;
  }
  if (!window.speechSynthesis) return false;
  const wasLoud = ttsLoud(), first = !ttsJob; if (wasLoud) noTalk(); else ttsJob++;   // only if there is something to stop: in Chrome a needless cancel can swallow the next line
  stopVox(); const job = ttsJob, vox = voxJob, list = []; let est = 0, t0 = 0, begun = false;
  // Some browsers say "finished" long before the sound is. So it only counts once the line could be over.
  const ended = () => {
    if (job !== ttsJob) return; const took = Date.now() - t0, nothing = !begun && took < 250;
    if (!window.__fast && !nothing && (speechSynthesis.speaking || took < est * .55)) return setTimeout(() => { if (job !== ttsJob) return; if (!speechSynthesis.speaking || Date.now() - t0 > est * 2) { ttsTill = 0; onEnd && onEnd(); } else ended(); }, Math.max(100, took < est * .55 ? est - took : 0));
    ttsTill = 0; if (onEnd) onEnd();
  };
  const start = () => { if (job !== ttsJob || vox !== voxJob) return; t0 = Date.now(); ttsTill = t0 + est * 1.2 + 400; ttsKeep = list; list.forEach(u => speechSynthesis.speak(u)); };
  // The last voice needs a moment to stop, or two talk at once.
  const go = () => { const left = ttsCalm - Date.now(); if (first || left <= 0) return start(); const t1 = Date.now(), look = () => job !== ttsJob ? 0 : speechSynthesis.speaking && Date.now() - t1 < 800 ? setTimeout(look, 50) : start(); setTimeout(look, left); return true; };
  const vs = speechSynthesis.getVoices(), me = TALK[talker] || { p: 1, r: 1 };
  const say1 = (t, lg, r, at = 0, last = true) => {
    if (me.lg && lg === 'en-AU') lg = me.lg;   // Dusty is American
    // Ama is a name. The computer's voice reads it as three letters: A, M, A.
    ZY_NAMES.forEach(([zy, s]) => { t = t.replaceAll(zy, s); }); t = t.replace(/\bAma\b/gi, lg.startsWith('en') ? 'Ahma' : 'ama'); if (lg.startsWith('en')) t = plainTxt(t).replace(/\bg['’]day\b/gi, 'Gid day'); const u = new SpeechSynthesisUtterance(t);
    u.lang = lg; u.rate = r * me.r; u.pitch = me.p;
    const v = pickVoice(vs, lg, me.man); if (v) { u.voice = v; if (MAN.test(v.name)) u.pitch = me.man ? Math.min(1, me.p + .3) : 1.7; }
    // Many tablets only have a woman's voice: a man's part has to go well down, or he sounds like a woman.
    if (me.man && !(v && MAN.test(v.name)) && me.p > .6) u.pitch = .6 + (me.p - .6) * .35;
    // A very high or very low computer voice bends the tones, and she has to hear them.
    if (/^(zh|ja|es)/.test(lg)) u.pitch = Math.max(.8, Math.min(1.35, u.pitch));
    est += [...t].reduce((n, c) => n + (/[\u3040-\u9fff]/.test(c) ? 230 : 62), 0) / u.rate;
    u.onstart = () => { if (!begun) { begun = true; t0 = Date.now(); } if (onAt && job === ttsJob) onAt(at); };
    if (onAt) u.onboundary = e => { if (e.name !== 'sentence' && job === ttsJob) onAt(at + e.charIndex); };
    if (last) { u.onend = ended; u.onerror = () => { if (job === ttsJob) { ttsTill = 0; if (onEnd) onEnd(); } }; }
    list.push(u);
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
      go(); return true;
    }
  }
  say1(text, lang, r);
  go(); return true;
}
/* The computer's voice: one line at a time. noTalk() stops it. ttsTill: about when the line is over, whatever the browser says. ttsCalm: when it is quiet again after a stop. */
let ttsJob = 0, ttsTill = 0, ttsCalm = 0, ttsKeep = null;
const ttsLoud = () => !!window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending || Date.now() < ttsTill);
function noTalk() { if (!window.speechSynthesis) return; if (ttsLoud()) ttsCalm = Date.now() + 120; ttsJob++; ttsTill = 0; speechSynthesis.cancel(); }
if (window.speechSynthesis) speechSynthesis.getVoices();
const zh = t => speak(t, 'zh-TW', 0.8), en = t => speak(t, 'en-AU', 0.85), ja = t => { const id = YUKI_JA[t]; if (!id) return speak(t, 'ja-JP', 0.85); playClip('yuki-' + id).then(ok => { if (!ok) speak(t, 'ja-JP', 0.85); }); return true; }, es = t => speak(t, 'es-ES', 0.85);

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
  const s = document.createElement('script'); s.src = 'audio/zy-voice.js';
  s.onload = () => { zyAudioState = 2; }; document.head.appendChild(s);
}
/* One ㄅㄆㄇ sound at a time: a new one stops the last one, so they never pile up. Both give back how long the sound is, in seconds (0: nothing to play). */
const zyBufs = {}; let zySrc = null, zyJob = 0;
async function zyBuf(sym) {
  if (zyBufs[sym]) return zyBufs[sym];
  loadZyAudio(); for (let i = 0; i < 80 && zyAudioState !== 2; i++) await new Promise(r => setTimeout(r, 50));   // the first time, the file may still be on its way
  if (zyAudioState !== 2 || !ZHUYIN_AUDIO[sym]) return null;
  const bin = atob(ZHUYIN_AUDIO[sym].split(',')[1]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return zyBufs[sym] = await TAC.decodeAudioData(u.buffer);
}
function hushZy() { zyJob++; if (zySrc) { try { zySrc.stop(); } catch (e) {} zySrc = null; } }
async function playSym(sym) {
  hushZy(); const me = zyJob; wakeTAC();
  try { const buf = await zyBuf(sym); if (!buf || me !== zyJob) return 0; const src = zySrc = TAC.createBufferSource(); src.buffer = buf; src.connect(TAC.destination); src.start(); return buf.duration; } catch (e) { console.warn(e); return 0; }
}
/* Tone keys: say the last vowel again, bent into that tone.
   The recordings are flat (tone 1), so the pitch is moved over the clip:
   1 flat, 2 up, 3 down then up, 4 down, ˙ short and light. */
const ZY_VOWELS = 'ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ';
const TONE_SHAPE = { 'ˉ': [1, 1, 1], 'ˊ': [0.86, 0.95, 1.16], 'ˇ': [0.9, 0.74, 0.96], 'ˋ': [1.2, 1.0, 0.76], '˙': [0.95, 0.9, 0.88] };
let TAC = null;
async function playTone(vowel, tone) {
  hushZy(); const me = zyJob; wakeTAC();
  try {
    const buf = await zyBuf(vowel); if (!buf || me !== zyJob) return 0;
    const src = zySrc = TAC.createBufferSource(); src.buffer = buf;
    const sh = TONE_SHAPE[tone] || TONE_SHAPE['ˉ'], t0 = TAC.currentTime + 0.02;
    const len = tone === '˙' ? Math.min(buf.duration, 0.35) : buf.duration, r = src.playbackRate;
    r.setValueAtTime(sh[0], t0); r.linearRampToValueAtTime(sh[1], t0 + len * 0.5); r.linearRampToValueAtTime(sh[2], t0 + len);
    const g = TAC.createGain(); g.gain.setValueAtTime(tone === '˙' ? 0.7 : 1, t0); g.gain.setValueAtTime(tone === '˙' ? 0.7 : 1, t0 + len * 0.85); g.gain.linearRampToValueAtTime(0, t0 + len);
    src.connect(g).connect(TAC.destination); src.start(t0); src.stop(t0 + len + 0.05); return len;
  } catch (e) { console.warn(e); return 0; }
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
let soundJob = 0;
// One sound, then a second of quiet (SOUND_GAP, the same as for English), then the next one. host: stop when it has left the page.
async function soundOut(zy, then, host) {
  const me = ++soundJob, syms = zySyms(zy), c = charFor(zy), rest = ms => new Promise(r => setTimeout(r, ms));
  const on = () => me === soundJob && (!host || host.isConnected);
  await rest(30);   // host goes onto the page first
  for (let i = 0; i < syms.length; i++) {
    if (!on()) return;
    const s = syms[i], len = await (TONES[s] ? playTone(lastVowel(syms.slice(0, i)), s) : playSym(s));
    await rest(len * 1000 + SOUND_GAP);
  }
  if (c && on()) { zh(c); await rest(1100); }
  if (then) { await rest(500); if (on()) then(); }
}
function stopSound() { soundJob++; hushZy(); }
function zyCompare(got, want, ch) {
  const g = zyParts(got), w = zyParts(want);
  const box = (s, bad) => h('b', { class: 'zb' + (bad ? ' bad' : '') }, s);
  const mine = h('span', { class: 'zbs cjk' });
  ['ini', 'med', 'fin'].forEach(k => { if (g[k]) mine.append(box(g[k], g[k] !== w[k])); else if (w[k]) mine.append(box('＿', true)); });
  mine.append(box(TONE_MARK[g.tone] || 'ˉ', g.tone !== w.tone));
  const right = () => { stopSound(); soundOut(want, () => zh(ch), out); };
  const yours = () => { stopSound(); soundOut(got, null, out); };
  const out = h('div', { class: 'cmp' },
    h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: yours }, '🔊'), h('span', { class: 'small' }, 'You wrote'), mine),
    h('div', { class: 'cmprow' }, h('button', { class: 'mini', onclick: right }, '🔊'), h('span', { class: 'small' }, 'Listen to the right one, then fix the red parts.')));
  stopSound(); soundOut(got, right, out); return out;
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
  if (!$('pig').firstChild) $('pig').innerHTML = PIG_ART;
  $('coins').textContent = S.coins - coinsOnTheWay;
  const it = S.items || {};
  $('wallet').classList.toggle('hidden', !it.wallet);
  $('bagBtn').classList.toggle('hidden', !it.bag);
  $('penBtn').classList.toggle('hidden', !it.pen); $('transBtn').classList.toggle('hidden', !it.trans);
  $('memBtn').classList.toggle('hidden', S.mode !== 'story' || !((S.story || {}).past || []).length);
  $('mapBtn').classList.toggle('hidden', S.mode !== 'story' || !it.map || !!S.book || !!(typeof EP !== 'undefined' && EP && EP.noMap));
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

/* ─────────── Panel (for tasks) ─────────── */
let panelClose = null, keyHandler = null;
// mustDo: the story is waiting for this one ('task', or 'use' for a thing from the bag). No ✕, one way on.
let mustDo = '', misses = 0;
function openPanel(title, build, onClose) {
  $('panel').classList.toggle('mustdo', !!mustDo); talker = null;
  const p = $('panelBody'); p.innerHTML = ''; p.classList.remove('noruby');
  p.append(h('h2', {}, title));
  build(p);
  $('panel').classList.remove('hidden');
  panelClose = onClose || null;
  if (S.book && mustDo === 'task') p.append(h('div', { class: 'pageon' }, h('button', { onclick: () => { panelClose = null; closePanel(); turnPage(true); } }, 'Turn the page ▸')));
}
function closePanel() {
  $('panel').classList.add('hidden'); $('panelBody').innerHTML = ''; const pk = document.querySelector('#panel .peek'); if (pk) pk.remove();
  keyHandler = null; noTalk();
  const f = panelClose; panelClose = null; if (f) f();
}
addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

/* ─────────── Map ─────────── */



/* ─────────── A place ─────────── */

/* Jobs: 'get' steps put the thing in Butterfly's hands (it leaves the place and
   sits over her head, everywhere she goes); a 'put' step takes it out again. */
// Something flies from one spot on the stage to another.

// Drag a thing to Butterfly, or drag what she holds onto a thing. (Tapping works too.)

/* ─────────── Wanderers and jobs ─────────── */

/* ─────────── People in places ─────────── */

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
    const want = accept.find(a => a[0] === v[0] && Math.abs(a.length - v.length) < 2) || accept[0];   // the answer she was trying to write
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
        tb.fb.innerHTML = 'Yes! <b class="w">' + unitHTML(v) + '</b> +' + got + ' 🪙' + (own ? '<br>📒 <b>' + esc(w) + '</b> is in your notebook now. Tap it next time.' : '');
      } else {
        track('en:spell', false, w); trackUnits(w, false);
        log('Apple: ' + w + ' — wrote "' + v + '"', 0, false);
        tb.fb.innerHTML += '<br>Type <b>' + esc(w) + '</b> to finish.';
        tb.inp.value = ''; tb.inp.onkeydown = null;
        const again = () => { if (tb.inp.value.trim().toLowerCase() === w) { earn(1, 'Apple: copied ' + w); tb.fb.innerHTML = 'That\'s it!'; } };
        tb.inp.addEventListener('keyup', again);
      }
      paintTop();
      p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: appleTask }, 'Next apple 🍎'), h('button', { onclick: closePanel }, 'Done')));
    });
  });
}

/* ─────────── Butterfly's diary (home bookshelf) ─────────── */

/* ─────────── Bopomofo pad ─────────── */
// Like a real keyboard in Taiwan: ㄅㄆㄇㄈ goes DOWN, then the next column. The tones are where they are on a real one too (1 to 0, q to p...).
const ZY_ROWS = ['ㄅㄉˇˋㄓˊ˙ㄚㄞㄢㄦ', 'ㄆㄊㄍㄐㄔㄗㄧㄛㄟㄣˉ', 'ㄇㄋㄎㄑㄕㄘㄨㄜㄠㄤ', 'ㄈㄌㄏㄒㄖㄙㄩㄝㄡㄥ'];
const DACHEN = { '1': 'ㄅ', q: 'ㄆ', a: 'ㄇ', z: 'ㄈ', '2': 'ㄉ', w: 'ㄊ', s: 'ㄋ', x: 'ㄌ', e: 'ㄍ', d: 'ㄎ', c: 'ㄏ', r: 'ㄐ', f: 'ㄑ', v: 'ㄒ',
  '5': 'ㄓ', t: 'ㄔ', g: 'ㄕ', b: 'ㄖ', y: 'ㄗ', h: 'ㄘ', n: 'ㄙ', u: 'ㄧ', j: 'ㄨ', m: 'ㄩ', '8': 'ㄚ', i: 'ㄛ', k: 'ㄜ', ',': 'ㄝ',
  '9': 'ㄞ', o: 'ㄟ', l: 'ㄠ', '.': 'ㄡ', '0': 'ㄢ', p: 'ㄣ', ';': 'ㄤ', '/': 'ㄥ', '-': 'ㄦ', '6': 'ˊ', '3': 'ˇ', '4': 'ˋ', '7': '˙', ' ': 'ˉ' };
function zyPad(p, onCheck) {
  loadZyAudio();
  let val = [];
  const show = h('div', { class: 'zyshow cjk' });
  const paint = () => { show.textContent = val.join('') || ' '; };
  const add = s => { stopSound(); if (val.length < 5) { val.push(s); paint(); if (!TONES[s]) playSym(s); else playTone(lastVowel(val), s); } };
  const pad = h('div', { class: 'zypad cjk' });
  ZY_ROWS.forEach((r, y) => [...r].forEach((s, x) => pad.append(h('button', { class: 'zk' + (TONES[s] ? ' tone' : ''), style: `grid-area: ${y + 1} / ${x + 1}`, onclick: () => add(s) }, s))));
  pad.append(h('button', { class: 'zk del', onclick: () => { val.pop(); paint(); } }, '⌫'));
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
  openPanel(label || '📱 林阿姨: "It is so busy! Write this order down for me!"', p => {
    p.append(h('div', { class: 'order' }, h('button', { class: 'big go', onclick: () => zh(order) }, '🔊 Hear the order'),
      h('button', { onclick: () => { if (!hinted && spend(CFG.hintCost, 'Bopomofo hint')) { hinted = true; playSym([...c.zy.replace('˙', '')][0]); hintEl.textContent = 'It starts with ' + [...c.zy.replace('˙', '')][0]; } } }, '💡 Hint ', coinSlot(CFG.hintCost))));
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
    const row = h('div', { class: 'wigrow noruby nopen' }), fb = h('div', { class: 'fb' });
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
  const tree = planted() && !bagWant ? '🥭 The mango tree, on the phone' : '🥭 The mango seed';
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
    let tries = 0; const btns = h('div', { class: 'btns' });
    const check = h('button', { class: 'go', onclick: () => {
      if (!pad || !pad.used) { fb.textContent = 'Write it in the box first.'; return; }
      tries++; btns.classList.add('hidden');
      strokeResult(fb, c, pad.strokes, ok => {
        hzResult(c.c, ok); track('hz:write', ok && tries === 1, c.c); if (ok) track('hz:order', tries === 1, c.c);
        if (ok) { water(); fb.append(h('div', {}, '+' + earn(pay(tries === 1 ? 6 : 3), 'Wrote ' + c.c) + ' 🪙')); }
        else { log('Wrote ' + c.c + ': not yet', 0, false); fb.append(h('div', {}, c.c + ' will come back soon.')); }
        p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: closePanel }, 'Next ▸')));
      }, () => { fb.innerHTML = ''; pad.clear(); btns.classList.remove('hidden'); }, tries);
    } }, 'Check');
    btns.append(check, h('button', { onclick: () => pad && pad.clear() }, 'Clear')); p.append(btns);
  }, refreshPlace);
}

/* ─────────── The orchard ─────────── */
function refreshPlace() {}

/* ─────────── Japanese (spoken only) ─────────── */

/* ─────────── Hokkien (spoken only, recorded by a grown-up) ─────────── */
const DB = { open() { return new Promise((res, rej) => { const r = indexedDB.open('butterfly-audio', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = rej; }); },
  async get(k) { const d = await this.open(); return new Promise(res => { const q = d.transaction('clips').objectStore('clips').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); },
  async put(k, v) { const d = await this.open(); return new Promise(res => { const t = d.transaction('clips', 'readwrite'); t.objectStore('clips').put(v, k); t.oncomplete = res; }); } };
/* Every recording (外婆, 外公, Zoe) plays through this one player, so only one plays at a time.
   iPads only let a player start by itself, a few seconds after a tap, if that same player has been used in a tap before.
   So the first tap anywhere plays a scrap of silence through it. */
const VOX = new Audio(); let voxJob = 0;
function stopVox() { voxJob++; VOX.pause(); }
// true: it is playing (or something newer took over). false: the browser would not play it.
let voxSlow = false;   // the next recording is for a 🐢 button
async function playVox(url, onEnd) {
  stopVox(); const me = voxJob; VOX.defaultPlaybackRate = voxSlow ? .7 : 1; voxSlow = false; VOX.src = url; VOX.onended = () => { if (me === voxJob && onEnd) onEnd(); };
  // If it will not start (a slow network, or the browser was still busy with the last voice), load it again and try once more.
  for (let n = 0; n < 2; n++) {
    try { await VOX.play(); return true; } catch (e) { if (me !== voxJob) return true; }
    if (!n) { await new Promise(r => setTimeout(r, 250)); if (me !== voxJob) return true; VOX.load(); }
  }
  return false;
}
addEventListener('click', function wake() {
  removeEventListener('click', wake, true);
  if (!VOX.src) playVox(URL.createObjectURL(wavBlob(new Float32Array(400), 8000, 0, 400)));
  if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
}, true);
const hasClip = async id => !!(VOICES[id] || await DB.get('hok:' + id).catch(() => null));
const early = {}; function loadClip(id) { if (VOICES[id] && !early[id]) { early[id] = 1; fetch(VOICES[id]).catch(() => { early[id] = 0; }); } }   // so that it starts at once when it is wanted
async function playClip(id, onEnd) {
  try {
    const job = voxJob, b = await DB.get('hok:' + id).catch(() => null), url = b ? URL.createObjectURL(b) : VOICES[id]; if (!url) return false; if (job !== voxJob) return true;   // a newer voice took over
    const loud = ttsLoud(); noTalk(); if (loud) { await new Promise(r => setTimeout(r, 120)); if (job !== voxJob) return true; }
    return await playVox(url, onEnd);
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

/* ─────────── Home: the bookshelf and the piggy bank ─────────── */

/* ─────────── Notebook ─────────── */
// Pages with pictures. A page shows up when there is something on it.
const CASE_PAGES = [['who', '🕵️', 'Who is he?'], ['what', '🍫', 'What did he take?'], ['where', '🗺️', 'Where did he go?']];
let casePage = '';
function notebook(page) {
  openPanel('📒 Pip\'s case book', p => {
    const cl = clueList(), row = h('div', { class: 'btns casetabs' }), spot = h('div', { class: 'casespot' }), pages = {};
    const pic = e => e[0] === '@' ? portrait(e.slice(1)) : h('span', { class: 'cpic' }, e);
    CASE_PAGES.forEach(([id, e, t]) => { const mine = cl.filter(c => c[4] === id); if (mine.length) pages[id] = [e, t, () => h('div', { class: 'cluegrid' }, ...mine.map(c => h('div', { class: 'cluecard' }, h('div', { class: 'cluepic noruby' }, pic(c[5])), h('div', {}, c[2]))))]; });
    // Her words: three stars and a word is hers. Tap one to hear it.
    const star = (n, of) => h('span', { class: 'cstars' }, '⭐'.repeat(Math.min(n, of)), h('i', {}, '⭐'.repeat(Math.max(0, of - n))));
    const ens = [...new Set([...S.owned, ...Object.keys(S.en)])], hz = Object.entries(S.hz).filter(([c]) => CHAR[c]);
    const all = [...hz.map(([c, x]) => h('button', { class: 'cluecard wordcard', onclick: () => zh(c + '，' + CHAR[c].w) }, h('b', { class: 'cjk' }, c), star(x.box, 3))),
      ...ens.map(w => h('button', { class: 'cluecard wordcard', onclick: () => en(w) }, h('b', {}, w), star(S.owned.includes(w) ? 3 : S.en[w] || 0, 3)))];
    const some = (from, n = 15) => h('div', {}, h('div', { class: 'cluegrid words3' }, ...all.slice(from, from + n)), all.length > n ? h('div', { class: 'btns onward' }, h('button', { onclick: () => spot.replaceChildren(some(from + n < all.length ? from + n : 0)) }, 'More ▸')) : null);
    if (all.length) pages.words = ['⭐', 'My words', () => some(0)];
    const show = id => { casePage = id; [...row.children].forEach(b => b.classList.toggle('go', b.dataset.id === id)); spot.replaceChildren(pages[id][2]()); };
    Object.entries(pages).forEach(([id, [e, t]]) => row.append(h('button', { 'data-id': id, onclick: () => show(id) }, e + ' ' + t)));
    p.append(row, spot);
    const first = pages[page] ? page : pages[casePage] ? casePage : Object.keys(pages)[0];
    if (first) show(first); else spot.append(h('div', { class: 'cluecard' }, h('div', { class: 'cluepic' }, '🔍'), h('div', {}, 'No clues yet!')));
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
    STORE.setItem(BK, JSON.stringify(S)); change(); save(); location.reload();
  };
  const put = fields => { const f = freshState(); fields.forEach(k => { if (k in f) S[k] = f[k]; else delete S[k]; }); };
  const story = () => put(['story', 'free', 'told', 'items', 'itemSeen', 'names', 'stickers', 'caught', 'garden', 'asked', 'jobTold', 'walk', 'micOff', 'mode', 'place', 'flags', 'job', 'jobMiss', 'jobStep']);
  const eps = window.EPISODES.filter(e => !e.short);
  return h('div', { class: 'resets' }, h('h3', {}, 'Start again'),
    h('div', { class: 'btns' },
      ...eps.slice(1).map((e, i) => epState(eps[i].id).done ? h('button', { onclick: go('Go back to the start of chapter ' + (i + 2) + '? Coins stay.', () => {
        eps.forEach((x, k) => { if (k > i) delete S.story.eps[x.id]; }); S.story.cur = null; delete S.free; delete S.walk; S.mode = 'story'; S.place = null; }) }, 'Chapter ' + (i + 2)) : null),
      h('button', { onclick: go('Start the story again from chapter 1? The bag is emptied. Coins and practice records stay.', story) }, 'Whole story'),
      h('button', { onclick: go('Clear the practice records (skills, words, characters, log)? Coins and the story stay.', () => put(['skills', 'trouble', 'en', 'owned', 'hz', 'newOn', 'log', 'days'])) }, 'Practice records'),
      h('button', { onclick: go('Reset EVERYTHING, coins too (' + cents(S.coins) + ' in the wallet)?', () => { S = Object.assign(freshState(), { skipPw: S.skipPw }); }) }, 'Everything, coins too'),
      STORE.getItem(BK) ? h('button', { onclick: () => { if (!confirm('Put the game back to just before the last reset? Anything since then is lost.')) return; S = Object.assign(freshState(), JSON.parse(STORE.getItem(BK))); save(); STORE.removeItem(BK); location.reload(); } }, '↩ Undo the last reset') : null));
}
function askPassword(ok) {
  const inp = h('input', { type: 'password', class: 'type', placeholder: 'password' });
  const go = () => { if (hash('butterfly-salt:' + inp.value.trim().toLowerCase()) === CFG.pwHash) ok(); else { inp.value = ''; inp.placeholder = 'not that one'; } };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  setTimeout(() => inp.focus(), 50);
  return h('div', { class: 'typerow' }, inp, h('button', { class: 'go', onclick: go }, 'Open'));
}
/* ─── Tablet-time tickets ───
   She buys one with coins in the piggy bank. The game cannot change the tablet's time itself:
   a grown-up adds it in Family Link (Screen time, Bonus time), then ticks the ticket off. */
function ticketDone(t, back, then) {
  if (!S.tickets.includes(t)) return then();
  S.tickets = S.tickets.filter(x => x !== t);
  if (back) S.coins += t.cost;
  log(back ? 'Ticket given back' : 'Ticket used: ' + t.min + ' minutes', back ? t.cost : 0); save(); paintTop(); then();
}
const ticketButtons = (t, then) => h('div', { class: 'tickettodo' },
  h('p', { class: 'small' }, 'Add ' + t.min + ' minutes in Family Link (Screen time, Bonus time). Then tap Time added.'),
  h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => ticketDone(t, false, then) }, 'Time added'), h('button', { onclick: () => ticketDone(t, true, then) }, 'Give the coins back')));
function ticketBox() {
  const box = h('div', { class: 'tickets' });
  const paint = () => {
    const short = CFG.ticketCost - S.coins; box.innerHTML = '';
    S.tickets.forEach(t => {
      const row = h('div', { class: 'ticket' }, h('b', {}, '🎟️ ' + t.min + ' minutes'), h('span', {}, 'Show this to a grown-up.'));
      const use = h('button', { onclick: () => { use.remove(); if (DEV.parent) return row.append(ticketButtons(t, paint)); const pw = askPassword(() => pw.replaceWith(ticketButtons(t, paint))); row.append(pw); } }, 'I am a grown-up');
      row.append(use); box.append(row);
    });
    if (short > 0) { box.append(h('p', {}, '🎟️ A ticket for ' + CFG.ticketMin + ' minutes on the tablet costs ' + CFG.ticketCost + ' 🪙. You need ' + short + ' more.')); return; }
    // Two taps, so a stray one does not cost 100 coins.
    const ask = h('button', { class: 'go', onclick: () => {
      const buy = h('button', { class: 'go', onclick: () => {
        if (buy.disabled || !spend(CFG.ticketCost, 'Ticket: ' + CFG.ticketMin + ' minutes')) return;
        buy.disabled = no.disabled = true; S.tickets.push({ min: CFG.ticketMin, cost: CFG.ticketCost, t: today() }); save();
        setTimeout(() => openWalletAgain(box), window.__fast ? 0 : 1500);
      } }, 'Yes, buy it ', coinSlot(CFG.ticketCost)), no = h('button', { onclick: paint }, 'No');
      ask.replaceWith(h('div', { class: 'btns' }, buy, no));
    } }, '🎟️ Buy ' + CFG.ticketMin + ' minutes on the tablet ', coinSlot(CFG.ticketCost));
    box.append(ask);
  };
  paint(); return box;
}
// Show the new number of coins too, if she is still looking at the piggy bank.
function openWalletAgain(box) { if (box.isConnected) openWallet(); }
function grownUps() {
  if (DEV.parent) return grownPanel();
  openPanel('Grown-ups', p => {
    p.append(askPassword(() => DEV.parentOn()));
  });
}
let grownTab = 'Coins and log';   // the tab stays where it was
function grownPanel() {
  openPanel('Grown-ups', p => {
    const days = Object.entries(S.days).slice(-7).reverse();
    p.append(h('div', { class: 'btns' }, h('button', { onclick: () => DEV.open() }, '🛠 Developer'), h('button', { onclick: DEV.parentOff }, 'Turn parent mode off')), installBox());
    // One tab at a time, so nothing hides below the edge of the screen.
    const tabs = {}, spot = h('div', { class: 'gutab' }), row = h('div', { class: 'btns gutabs noruby' }); p.append(row, spot);
    const show = t => { grownTab = tabs[t] ? t : Object.keys(tabs)[0]; row.querySelectorAll('button').forEach(b => b.classList.toggle('go', b.textContent === grownTab)); spot.replaceChildren(...tabs[grownTab]); };
    const tab = (t, ...kids) => { tabs[t] = kids.filter(Boolean); row.append(h('button', { onclick: () => show(t) }, t)); };
    tab('Coins and log', h('div', { class: 'gu' },
      h('div', {}, h('h3', {}, 'Wallet'),
        h('p', {}, h('b', {}, S.coins + ' coins = ' + cents(S.coins)), ' (' + CFG.coinsPerCent + ' coins = 1c)'),
        h('p', { class: 'small' }, 'Earned all time: ' + S.earned + ' coins. Paid out: ' + cents(S.paidOut * 1) ),
        coinBox(),
        S.tickets.length ? h('h3', {}, 'Tablet tickets waiting') : null, ...S.tickets.map(t => h('div', { class: 'ticket' }, h('b', {}, '🎟️ ' + t.min + ' minutes'), h('span', { class: 'small' }, 'bought ' + t.t), ticketButtons(t, grownPanel))),
        h('h3', {}, 'Last 7 days'),
        h('table', { class: 'days' }, ...days.map(([d, x]) => h('tr', {}, h('td', {}, d), h('td', {}, Math.round(x.min) + ' min'), h('td', {}, x.coins + ' coins'))))),
      h('div', { class: 'logwrap' }, h('h3', {}, 'What she did (✗ = missed)'),
        h('div', { class: 'log' }, ...S.log.slice(-120).reverse().map(l => h('div', { class: l.ok ? '' : 'miss' }, l.t.slice(5) + '  ' + (l.ok ? '' : '✗ ') + l.what + (l.coins ? '  (' + (l.coins > 0 ? '+' : '') + l.coins + ')' : '')))))));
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
    tab('Her voice', myVoiceBox()); tab('外婆 and 外公', rec); tab('Skills', skillReport());
    const box = h('textarea', { class: 'savebox', placeholder: 'Paste a save here to load it' });
    tab('Save and start again', resetBox(), h('div', { class: 'btns' },
      h('button', { onclick: () => { box.value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); box.select(); } }, 'Copy save (to move to another device)'),
      h('button', { onclick: () => { try { S = Object.assign(freshState(), JSON.parse(decodeURIComponent(escape(atob(box.value.trim()))))); save(); location.reload(); } catch (e) { box.value = 'That did not load.'; } } }, 'Load save')), box);
    show(grownTab);
  });
}

/* ─────────── Start: see main.js ─────────── */
