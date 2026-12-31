/* Remembering: the back button (an arrow). Butterfly thinks back, and what happened is inside her thought bubble.
   The story itself never goes back: this only shows lines she has already had. The last MEM_MAX lines are kept in the save,
   so it also works the next day, or in a new chapter. One line is one page, with the picture just as it was: who was there, what they had on,
   their faces, the dark, a phone call (m.p). */
const MEM_MAX = 60;
const MEM_ART = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M29 11 L8 32 L29 53 V41 H54 V23 H29 Z" fill="#8f6ad8" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/></svg>';   // a plain back arrow
// The picture now, small enough to keep for every line. c: who is there and how they look.
function memShot(sc) {
  const n = stageAt(sc), p = { c: [...new Set([...(sc.cast || []), ...comers(sc)])].filter(id => !n.away.has(id)).map(id => n.look[id] ? [id, n.look[id]] : [id]) };
  if (n.call) p.k = n.call; if (n.dark) p.d = n.dark; if (n.bare) p.b = 1; if (n.act) p.a = n.act; if (n.go) p.g = n.go; return p;
}
// A line from before pictures were kept: find it in its chapter and work out the picture.
function oldShot(ep, sc, m) {
  const was = [EP, cur], same = l => Array.isArray(l) && l[0] === m.w && l[1] && (typeof l[1] === 'string' ? fillNames(l[1]) === m.t : (m.z && fillNames(l[1].zh) === m.z) || (m.h && l[1].hok === m.h) || (m.es && l[1].es === m.es));
  try { EP = ep; const at = (sc.lines || []).findIndex(same); cur = Object.assign({ flags: {}, count: {}, leads: {} }, was[1], { ep: ep.id, scene: m.s, line: at < 0 ? (m.w === 'did' ? (sc.lines || []).length : 1) : at + 1 }); return memShot(sc); }
  catch (e) { return { c: (sc.cast || []).map(id => [id]) }; } finally { [EP, cur] = was; }
}
// Draw it. It is as big as the real picture and then made smaller, so everybody stands where they stood.
function memPicture(st, m) {
  const ep = window.EPISODES.find(x => x.id === m.e), real = ep && !m.b && ep.scenes[m.s], p = m.p || (real ? oldShot(ep, real, m) : { c: [] }), sc = Object.assign({ bg: m.b || 'street' }, real, { cast: p.c.map(c => c[0]), lines: [] });
  if (sc.ride) sc.ride = Object.assign({}, sc.ride, { seats: sc.ride.seats.map(id => sc.cast.includes(id) ? id : null) });
  paintBackdrop(sc, st);
  p.c.forEach(([id, look]) => { const a = st.querySelector('.castrow .av[data-id="' + id + '"]'); if (!a) return; wear(a, look); a.classList.toggle('talking', id === m.w); if (/^sack\b/.test(look || '')) a.querySelector('.an').textContent = '???'; });
  st.classList.toggle('dim', !!p.d); st.classList.toggle('dusk', p.d === 'dusk'); st.classList.toggle('bare', !!p.b); st.dataset.act = p.a || '';
  const act = p.a && ACTS[p.a] && ACTS[p.a](st); if (act) { act.classList.add('actnow'); act.dataset.act = p.a; st.append(act); }
  if (p.k && CAST[p.k]) st.append(h('div', { class: 'phonecall noruby' }, h('div', { class: 'phonetop' }, '📞 On the phone'), faceOf(p.k), h('b', { class: 'cjk', html: rubyHTML(CAST[p.k].n) })));
}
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
  m.p = memShot(sceneOf(m.s));
  const last = past[past.length - 1]; if (last && JSON.stringify(last) === JSON.stringify(m)) return;   // the same line again after a reload
  past.push(m); if (past.length > MEM_MAX) past.splice(0, past.length - MEM_MAX);
  save(); paintTop();
}
function memPages() {
  // One line, and what she chose after it. The line that is on the screen now is left out.
  const pages = [], past = (S.story.past || []).slice(), up = $('talk').querySelector('.nextb') && !/^Your turn/.test(($('talk').querySelector('.line') || {}).textContent || '');
  if (up && past.length > 1 && !document.querySelector('.tellcloud')) past.pop();   // telling a story again (retell.js) is not a memory: nothing to leave out
  past.forEach(m => { const p = pages[pages.length - 1]; if (m.w === 'did' && p && p[0].e === m.e && p[0].s === m.s && p[0].b === m.b) p.push(m); else pages.push([m]); });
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
  const face = m.w === '_' ? null : faceOf(m.w), look = m.p && (m.p.c.find(c => c[0] === m.w) || [])[1]; if (face && look) wear(face, look);
  return h('div', { class: 'memline' + (m.w === '_' ? ' told' : '') }, face, box);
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
  const inner = h('div', { class: 'memin' }), text = h('div', { class: 'memtext' }, inner), shot = h('div', { class: 'memstage' }), pic = h('div', { class: 'mempic' }, shot);
  const back = h('button', { onclick: () => turn(-1) }, '◂ Before that'), on = h('button', { onclick: () => turn(1) }, 'After that ▸'), ok = h('button', { class: 'go', onclick: () => memOff() }, 'I remember!');
  const edge = h('div', { class: 'memedge' });
  const cloud = h('div', { class: 'memcloud' }, edge, h('div', { class: 'membody' }, pic, text, h('div', { class: 'membtns' }, back, on, ok)));
  const box = h('div', { id: 'memory', role: 'dialog', 'aria-label': 'What happened before' }, cloud, h('i', { class: 'dot one' }), h('i', { class: 'dot two' }), h('div', { class: 'memface' }, faceOf('bf')));
  const fit = () => { box.style.top = $('top').getBoundingClientRect().bottom + 'px'; const w = cloud.clientWidth, d = cloud.clientHeight; edge.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + d + '"><path d="' + cloudPath(w, d, 46) + '"/></svg>'; fitTo(text, [inner], .4);
    const st = $('stage'), sw = st.offsetWidth, sh = st.offsetHeight; shot.style.width = sw + 'px'; shot.style.height = sh + 'px'; shot.style.transform = 'translate(-50%, -50%) scale(' + Math.min(pic.clientWidth / sw, pic.clientHeight / sh, 1).toFixed(3) + ')'; };
  const turn = d => {
    at = Math.max(0, Math.min(pages.length - 1, at + d)); const pg = pages[at];
    memPicture(shot, pg[0]);
    inner.innerHTML = ''; inner.append(...pg.map(memLine)); back.disabled = at === 0; on.disabled = at === pages.length - 1;
    fit(); setTimeout(() => { if (box.isConnected) fit(); }, 60);   // again when the names have their ㄅㄆㄇ
    if (d) { inner.animate([{ opacity: 0, transform: 'translateX(' + d * 24 + 'px)' }, { opacity: 1, transform: 'none' }], 220); }
  };
  const key = e => { if (e.key === 'Escape' && !penOn && !transOn) memOff(); };
  memOff = () => { memOff = null; box.remove(); $('memBtn').classList.remove('on'); removeEventListener('resize', fit); document.removeEventListener('keydown', key); if (penStop) penStop(); if (cardOff) cardOff(); if (window.speechSynthesis) speechSynthesis.cancel(); stopVox(); };
  document.body.append(box); $('memBtn').classList.add('on'); turn(0); addEventListener('resize', fit); document.addEventListener('keydown', key);
}
$('memBtn').innerHTML = MEM_ART + '<b>Back</b>';
$('memBtn').onclick = rememberNow;
