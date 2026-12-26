/* Remembering: the back button (an arrow). Butterfly thinks back, and what happened is inside her thought bubble.
   The story itself never goes back: this only shows lines she has already had. The last MEM_MAX lines are kept in the save,
   so it also works the next day, or in a new chapter. Pages: up to MEM_PAGE lines from one scene. */
const MEM_MAX = 60, MEM_PAGE = 3;
const MEM_ART = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M29 11 L8 32 L29 53 V41 H54 V23 H29 Z" fill="#8f6ad8" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/></svg>';   // a plain back arrow
// w: who. t: English, z: Chinese, h: a Taiwanese phrase, es: Spanish (en: what it means). 'did' = something she chose.
function memOf(who, what) {
  if (typeof what === 'string') return { w: who, t: what };
  if (what.zh) return { w: who, z: what.zh, en: what.en };
  if (what.hok) return { w: who, h: what.hok };
  if (what.es) return { w: who, es: what.es, en: what.en };
  return null;
}
function keepMemory(who, what) {
  const m = memOf(who, what), past = S.story.past = S.story.past || []; if (!m || !cur) return;
  m.e = EP.id; m.s = cur.scene; if (m.s[0] === '~') m.b = sceneOf(m.s).bg;   // a visit or a chat is not in a chapter: keep where it was
  const last = past[past.length - 1]; if (last && JSON.stringify(last) === JSON.stringify(m)) return;   // the same line again after a reload
  past.push(m); if (past.length > MEM_MAX) past.splice(0, past.length - MEM_MAX);
  save(); paintTop();
}
function memPages() {
  // Cut from the newest end, so the first page she sees is a full one. The line that is on the screen now is left out.
  const pages = [], past = (S.story.past || []).slice(), up = $('talk').querySelector('.nextb') && !/^Your turn/.test(($('talk').querySelector('.line') || {}).textContent || '');
  if (up && past.length > 1 && !document.querySelector('.tellcloud')) past.pop();   // telling a story again (retell.js) is not a memory: nothing to leave out
  let p = null; past.reverse().forEach(m => { if (!p || p[0].e !== m.e || p[0].s !== m.s || p[0].b !== m.b || p.length === MEM_PAGE) pages.unshift(p = []); p.unshift(m); });
  return pages;
}
function memLine(m) {
  if (m.w === 'did') return h('div', { class: 'memline did' }, h('div', { class: 'line' }, m.t));
  const c = CAST[m.w] || CAST._, box = h('div', {}), hear = f => h('button', { class: 'mini', 'aria-label': 'Hear it', onclick: () => { talker = m.w; f(); } }, '🔊');
  if (m.w !== '_') box.append(h('div', { class: 'who' }, c.n));
  if (m.t) { const real = realLine(m.w, m.t); box.append(h('div', { class: 'line' }, m.t, real ? hear(() => playClip(real.id)) : null)); }
  if (m.z) { box.append(h('div', { class: 'line cjk', html: rubyHTML(m.z) })); if (m.w === 'bao' && baoClip(m.z)) box.append(hear(() => playClip(baoClip(m.z)))); if (m.en && (S.story.heard || {})['en:' + m.e + ':' + m.z]) box.append(h('div', { class: 'small' }, m.en)); }   // the English only if she has paid for it
  const own = m.w === 'bf' && sayingIn(m.z ? { zh: m.z } : m.t); if (own && own.whole && (S.myVoice || {})[own.id]) box.lastChild.append(hear(() => myDB.get(own.id).then(b => b && myPlay(b))));   // she said it herself
  if (m.h) { const ph = C.hokkien.find(p => p.id === m.h) || {}; box.append(h('div', { class: 'line' }, h('i', {}, (ph.say || '').replace(/\s*\(.*\)\s*$/, '') + ' '), hear(() => hokSay(ph))), h('div', { class: 'line cjk small', html: rubyHTML(ph.zh || '') })); }
  if (m.es) box.append(h('div', { class: 'line' }, h('i', {}, m.es + ' '), hear(() => es(m.es))), h('div', { class: 'small' }, m.en || ''));
  return h('div', { class: 'memline' + (m.w === '_' ? ' told' : '') }, m.w === '_' ? null : faceOf(m.w), box);
}
// The edge of a cloud: puffs all the way round a box of w × h.
function cloudPath(w, h, r) {
  const nx = Math.max(3, Math.round((w - 2 * r) / (r * 1.7))), ny = Math.max(2, Math.round((h - 2 * r) / (r * 1.7))), pts = [];
  for (let i = 0; i < nx; i++) pts.push([r + (w - 2 * r) * i / nx, r * .62]);
  for (let i = 0; i < ny; i++) pts.push([w - r * .62, r + (h - 2 * r) * i / ny]);
  for (let i = 0; i < nx; i++) pts.push([w - r - (w - 2 * r) * i / nx, h - r * .62]);
  for (let i = 0; i < ny; i++) pts.push([r * .62, h - r - (h - 2 * r) * i / ny]);
  return 'M' + pts[0].map(Math.round) + pts.map((_, i) => { const q = pts[(i + 1) % pts.length], d = Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); return ' A' + [d * .56, d * .56, 0, 0, 1, q[0], q[1]].map(Math.round); }).join('') + ' Z';
}
let memOff = null;
function rememberNow() {
  if (memOff) return memOff();
  const pages = memPages(); if (!pages.length) return;
  if (penStop) penStop(); if (cardOff) cardOff(); if (window.speechSynthesis) speechSynthesis.cancel(); stopVox(); pop(330);
  let at = pages.length - 1;
  const inner = h('div', { class: 'memin' }), text = h('div', { class: 'memtext' }, inner), pic = h('div', { class: 'mempic' });
  const back = h('button', { onclick: () => turn(-1) }, '◂ Before that'), on = h('button', { onclick: () => turn(1) }, 'After that ▸'), ok = h('button', { class: 'go', onclick: () => memOff() }, 'I remember!');
  const edge = h('div', { class: 'memedge' });
  const cloud = h('div', { class: 'memcloud' }, edge, h('div', { class: 'membody' }, pic, text, h('div', { class: 'membtns' }, back, on, ok)));
  const box = h('div', { id: 'memory', role: 'dialog', 'aria-label': 'What happened before' }, cloud, h('i', { class: 'dot one' }), h('i', { class: 'dot two' }), h('div', { class: 'memface' }, faceOf('bf')));
  const fit = () => { box.style.top = $('top').getBoundingClientRect().bottom + 'px'; const w = cloud.clientWidth, d = cloud.clientHeight; edge.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + d + '"><path d="' + cloudPath(w, d, 46) + '"/></svg>'; fitTo(text, [inner], .4); };
  const turn = d => {
    at = Math.max(0, Math.min(pages.length - 1, at + d)); const pg = pages[at], ep = window.EPISODES.find(x => x.id === pg[0].e), sc = ep && !pg[0].b && ep.scenes[pg[0].s], bg = pg[0].b || (sc ? sc.bg : 'street');
    pic.innerHTML = ''; pic.append(world(bg), h('span', { class: 'memwhere' }, (sc && sc.where) || (BG[bg] || BG.street).where || ''));
    inner.innerHTML = ''; inner.append(...pg.map(memLine)); back.disabled = at === 0; on.disabled = at === pages.length - 1;
    fit(); setTimeout(() => { if (box.isConnected) fit(); }, 60);   // again when the names have their ㄅㄆㄇ
    if (d) { inner.animate([{ opacity: 0, transform: 'translateX(' + d * 24 + 'px)' }, { opacity: 1, transform: 'none' }], 220); }
  };
  const key = e => { if (e.key === 'Escape' && !penOn && !transOn) memOff(); };
  memOff = () => { memOff = null; box.remove(); $('memBtn').classList.remove('on'); removeEventListener('resize', fit); document.removeEventListener('keydown', key); if (penStop) penStop(); if (cardOff) cardOff(); if (window.speechSynthesis) speechSynthesis.cancel(); stopVox(); };
  document.body.append(box); $('memBtn').classList.add('on'); turn(0); addEventListener('resize', fit); document.addEventListener('keydown', key);
}
$('memBtn').innerHTML = MEM_ART;
$('memBtn').onclick = rememberNow;
