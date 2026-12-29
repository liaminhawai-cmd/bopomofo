/* Little things to find in the story scenes. Nothing here can be dragged: if she
   can drag it, it belongs on a word, a picture or a thing in a job.
   - Characters: tap one and it hops (and shows who it is).
   - Hidden stickers: a little animal hides in some outdoor scenes. Tap it to
     keep it in the sticker book (+2 coins, once each).
   - Visitors: now and then a bird, cat or mouse wanders across. She can catch it. Things in the picture, too (catch.js).
   - Tap the sky or the ground for sparkles. Move the mouse to look around (parallax). */

const EMOJI_EN = {}, EMOJI_ZH = {};
const bare = e => String(e).replace(/️/g, '');
Object.entries(typeof PICS !== 'undefined' ? PICS : {}).forEach(([w, e]) => { if (!EMOJI_EN[bare(e)] && !w.endsWith('s')) EMOJI_EN[bare(e)] = w; });
Object.entries(typeof ZH_PICS !== 'undefined' ? ZH_PICS : {}).forEach(([w, e]) => { if (!EMOJI_ZH[bare(e)]) EMOJI_ZH[bare(e)] = w; });
Object.assign(EMOJI_EN, { '🍎': 'apple', '🍏': 'apple', '🌳': 'tree', '🦘': 'roo', '☀️': 'sun', '🌊': 'wave', '⛱️': 'shade', '🐦': 'bird', '🏮': 'lamp',
  '🛵': 'scooter', '🏪': 'shop', '🪴': 'plant', '🫖': 'pot', '🍚': 'rice', '🥦': 'broccoli', '🍦': 'ice cream', '🚐': 'van', '🌧️': 'rain', '☂️': 'umbrella',
  '🌀': 'storm', '💨': 'wind', '🐟': 'fish', '🐠': 'fish', '🦐': 'prawn', '🦑': 'squid', '🍫': 'choc', '🧀': 'cheese', '📓': 'book', '🍟': 'chips', '🐚': 'shell', '🦀': 'crab' });
Object.keys(EMOJI_EN).forEach(k => { const b = bare(k); if (b !== k) { EMOJI_EN[b] = EMOJI_EN[b] || EMOJI_EN[k]; } });

function pop(f) {
  try {
    TAC = TAC || new (window.AudioContext || window.webkitAudioContext)();
    const o = TAC.createOscillator(), g = TAC.createGain(), t = TAC.currentTime;
    o.type = 'sine'; o.frequency.setValueAtTime(f || 520, t); o.frequency.exponentialRampToValueAtTime((f || 520) * 1.9, t + 0.09);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g); g.connect(TAC.destination); o.start(t); o.stop(t + 0.2);
  } catch (e) {}
}

function burst(st, x, y, glyph, n) {
  for (let i = 0; i < (n || 8); i++) {
    const a = (i / (n || 8)) * Math.PI * 2 + Math.random() * .5, d = 50 + Math.random() * 50;
    const s = h('span', { class: 'spark', style: `left:${x}px;top:${y}px;--tx:${Math.cos(a) * d}px;--ty:${Math.sin(a) * d}px` }, glyph || '✨');
    st.append(s); setTimeout(() => s.remove(), 750);
  }
}
function wordTag(st, x, y, emoji) {
  const [en, zh] = caughtWords(emoji) || [EMOJI_EN[bare(emoji)], EMOJI_ZH[bare(emoji)]];
  if (!en && !zh) return;
  if (y < 60) y += 130;   // too near the top: show it under the thing instead
  const t = h('div', { class: 'wtag', style: `left:${x}px;top:${y}px` }, en ? h('span', {}, en) : null, zh ? h('span', { class: 'cjk' }, zh) : null);
  st.querySelectorAll('.wtag').forEach(o => o.remove());
  st.append(t); const fit = () => { const w = t.offsetWidth / 2 + 6; t.style.left = Math.max(w, Math.min(st.clientWidth - w, x)) + 'px'; }; fit(); setTimeout(fit, 40); setTimeout(fit, 150);   // again with its ㄅㄆㄇ
  setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700);
}
const localXY = (st, e) => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

/* ---------- Sticker book ---------- */
const STICKERS_AU = ['🐨', '🦘', '🐞', '🦎', '🐛', '🐌', '🦜', '🐝', '🦔', '🐜'];
const STICKERS_TW = ['🐸', '🐢', '🦗', '🐞', '🦎', '🐛', '🐌', '🐿️', '🐦', '🦋'];
/* Where an animal can sit: on a branch, a roof, a bush, a fence. x, y of its feet in the picture (scene-art.js). Never in mid-air. */
const PERCH = { park: [[300, 262], [480, 392], [930, 392]], twpark: [[565, 392], [958, 262], [340, 262]], marsh: [[700, 452], [556, 300], [480, 474]], beach: [[330, 520], [860, 545], [600, 600]], van: [[760, 305], [330, 520], [560, 600]],
  street: [[385, 316], [850, 306], [500, 206]], twstreet: [[500, 256], [700, 256], [300, 256]], temple: [[480, 160], [700, 160], [600, 208]], market: [[500, 200], [690, 200], [1000, 200]], rainy: [[500, 256], [700, 256], [300, 256]] };
// What lives where. A sticker she has already found stays the one she found.
const LIVES = { park: ['🐞', '🦜', '🐛', '🐌', '🐝', '🐜'], marsh: ['🦘', '🐨', '🦜', '🐇', '🐝', '🐛', '🐌'], beach: ['🦀', '🐢', '🦎', '🐜'], van: ['🦀', '🐢', '🦎', '🐜'], street: ['🐈', '🐌', '🐜', '🐞', '🦜', '🐭'],
  twpark: STICKERS_TW, twstreet: ['🐈', '🦎', '🐌', '🐦', '🐭'], market: ['🐈', '🐌', '🐦', '🐭', '🦀'], temple: ['🐈', '🐦', '🦎', '🦋'], rainy: ['🐸', '🐌', '🐢', '🦎'] };
function hashKey(s) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; }
function stickerFor(epId, scId) {
  const ep = (window.EPISODES || []).find(e => e.id === epId); if (!ep) return null;
  const k = hashKey(epId + ':' + scId), bg = ep.scenes[scId] && ep.scenes[scId].bg;
  if (k % 2 || !['park', 'twpark', 'marsh', 'beach', 'van', 'street', 'twstreet', 'temple', 'market', 'rainy'].includes(bg)) return null;
  const old = ep.flag === '🇹🇼' ? STICKERS_TW : STICKERS_AU, got = (S.stickers || {})[epId + ':' + scId], set = got && !got.includes(' ') ? old : LIVES[bg];
  return { key: epId + ':' + scId, e: got && got.split(' ')[1] || set[(k >>> 3) % set.length], at: PERCH[bg], n: k >>> 5 };
}
function allStickers() {
  const out = [];
  (window.EPISODES || []).forEach(ep => Object.keys(ep.scenes).forEach(id => { const s = stickerFor(ep.id, id); if (s) out.push(s); }));
  return out;
}
ITEMS.stickers = { e: '📘', n: 'Sticker book', d: 'When she sees a good thing, she makes a sticker of it. People, too!', look: () => showStickers() };
// She has found it: into the book.
function foundSticker(st, s, e) {
  S.stickers = S.stickers || {}; if (S.stickers[s.key]) return; S.stickers[s.key] = today() + ' ' + s.e;
  const first = !S.items.stickers; if (first) S.items.stickers = today(); save();
  const [x, y] = localXY(st, e); burst(st, x, y, '⭐', 10); chime();
  earn(2, 'Found a hidden ' + s.e);
  toast(first ? 'You found a hiding ' + s.e + '! It goes in your new sticker book 📘 (in your bag).' : 'Sticker! ' + allStickers().filter(s => S.stickers[s.key]).length + ' of ' + allStickers().length);
  paintTop();
}
// What hides in this picture (hide.js). It waits for the people to be in their places. Not in every picture.
function placeHiders(st, sc) {
  const me = ++hideJob, id = cur && cur.scene; st.querySelectorAll('.hide').forEach(e => e.remove()); if (!EP || !cur) return;
  let s = stickerFor(EP.id, id); if (s && (S.stickers || {})[s.key]) s = null; if (!s && Math.random() < .5 && !window.__hideAll) return;
  setTimeout(() => { if (me !== hideJob || !cur || cur.scene !== id || !st.classList.contains('story')) return; if (!hideHere(st, sc, s) && s) placeSticker(st, sc); }, 350);
}
function placeSticker(st, sc) {
  if (!EP || !cur) return;
  const s = stickerFor(EP.id, cur.scene);
  if (!s || (S.stickers || {})[s.key]) return;
  const el = h('button', { class: 'sticker', 'aria-label': 'Something is hiding' }, h('span', {}, s.e), /^(park|twpark|marsh)$/.test(sc.bg) ? h('i', { html: '<svg viewBox="0 0 60 26"><g fill="#5fa05a"><ellipse cx="12" cy="16" rx="12" ry="7" transform="rotate(-24 12 16)"/><ellipse cx="47" cy="15" rx="13" ry="7" transform="rotate(22 47 15)"/></g><g fill="#7bb96b"><ellipse cx="24" cy="18" rx="12" ry="6.5" transform="rotate(16 24 18)"/><ellipse cx="37" cy="19" rx="12" ry="6.5" transform="rotate(-14 37 19)"/></g></svg>' }) : null);
  el.onclick = e => {
    e.stopPropagation(); foundSticker(st, s, e);
    const bag = $('bagBtn').getBoundingClientRect(), r = el.getBoundingClientRect();
    el.style.setProperty('--fx', (bag.left - r.left) + 'px'); el.style.setProperty('--fy', (bag.top - r.top) + 'px');
    el.classList.add('caught'); setTimeout(() => el.remove(), 900);
  };
  st.append(el); const seen = q => { const p = artPoint(q); return p && p[0] > 5 && p[0] < 95 && p[1] > 9; }, i = s.n % s.at.length; pinTo(el, [...s.at.slice(i), ...s.at.slice(0, i)].find(seen) || s.at[i]);
}

/* ---------- Visitors who wander across ---------- */
const VISITORS = { flying: ['🕊️', '🦅', '🎈'], beach: ['🦀', '🐦'], city: ['🐈', '🐕'], hills: ['🦋', '🐦', '🐇'], night: ['🦇', '🐈‍⬛'],
  indoor: ['🐭'], tunnel: ['🐭'], temple: ['🐈', '🕊️'], storm: ['🍃', '☂️', '🦆'], rain: ['🐸', '🐌'] };
let visitT = null, visit1 = 0;
// Where something on the ground goes past: a step behind the people, never in front of them.
function behind(st) {
  const s = st.getBoundingClientRect(), f = [...st.querySelectorAll('.castrow .av:not(.away):not(.aloft) .fig')].map(a => a.getBoundingClientRect()).filter(r => r.height);
  return f.length ? (Math.min(...f.map(r => r.bottom)) - f[0].height * .1 - s.top) / s.height * 100 : 80;
}
// In Taiwan scooters ride past, on the road behind the people. Tap one: beep!
function sendRider(st, ltr = Math.random() < .5) {
  const w = st.querySelector('.world svg'), at = w && artPoint([600, 508]); if (!at) return false;
  const c = [['#e5575d', '#f2d06b'], ['#4f8fe0', '#f7a8b8'], ['#f2b84b', '#7fc6a4'], ['#8a6bc0', '#fff3d6']][Math.floor(Math.random() * 4)], f = st.querySelector('.castrow .av:not(.away) .fig'), k = Math.min(w.getBoundingClientRect().height / 700 * 1.35 * 150, f ? f.getBoundingClientRect().height * 1.12 : 999);
  const v = h('button', { class: 'visitor rider ' + (ltr ? 'ltr' : 'rtl'), 'aria-label': 'scooter', style: `top:${at[1]}%;width:${k}px;height:${k}px;animation-duration:${5 + Math.random() * 2}s`, html: `<svg viewBox="0 0 150 150">${PLACE_KIT.rider(...c)}</svg>` });
  v.catchMe = e => { hotSound('beep'); if (!v.got) { v.got = true; catchIt('🛵', e, true); } v.classList.remove('hit'); void v.offsetWidth; v.classList.add('hit'); const [x, y] = localXY(st, e); wordTag(st, x, y - 40, '🛵'); };
  v.addEventListener('animationend', e => { if (e.target === v) v.remove(); }); st.append(v); return true;
}
function sendVisitor(st, kind) {
  if (!st.isConnected || !st.classList.contains('story') || document.hidden) return;
  if (st.querySelector('.car')) return;   // nobody can keep up with a car
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // it could not walk, so it would sit at the edge
  if (/^(twstreet|rainy)$/.test(cur && EP && (EP.scenes[cur.scene] || {}).bg) && Math.random() < .65 && sendRider(st)) return;
  const list = (VISITORS[kind] || VISITORS.city).filter(q => !(HIDERS[kind] || []).includes(q)); if (!list.length) return;   // those hide (hide.js)
  const e = list[Math.floor(Math.random() * list.length)];
  const sky = ['🕊️', '🦅', '🎈', '🦋', '🐦', '🦇', '🍃', '☂️', '🦆', '🪰'].includes(e);
  const ltr = Math.random() < .5;
  const v = h('button', { class: 'visitor' + (sky ? ' sky' : ' walk') + (ltr ? ' ltr' : ' rtl'), style: `${sky ? 'top:' + (10 + Math.random() * 30) + '%' : 'top:' + behind(st) + '%'};animation-duration:${9 + Math.random() * 5}s` }, h('span', {}, e));
  v.catchMe = ev => {   // not click: it does not stand still
    if (v.classList.contains('hit')) return;
    const [x, y] = localXY(st, ev); burst(st, x, y, '💫', 6); wordTag(st, x, y - 40, e);
    v.classList.add('hit'); catchIt(e, ev, true); v.remove();   // caught: it is in the book now
  };
  v.addEventListener('animationend', ev => { if (ev.target === v) v.remove(); });
  st.append(v);
}

/* ---------- Put it all together after each backdrop ---------- */
const _paintBackdrop = paintBackdrop;
paintBackdrop = function (sc, other) {
  if (other) return _paintBackdrop(sc, other);   // the flashback picture (remember.js): only a picture
  _paintBackdrop(sc);
  const st = $('stage');
  st.querySelectorAll('.castrow .av').forEach(a => {
    a.addEventListener('pointerup', e => { if (!hidden(a)) catchIt('@' + a.dataset.id, e); a.classList.remove('hop'); void a.offsetWidth; a.classList.add('hop'); pop(600); });
  });
  placeHiders(st, sc); gotHere = new Set();
  if (st._wired) { wireDone(); return; }
  st._wired = true;
  // What goes past: it walks behind the people, so she can not tap the thing itself. The nearest one under her finger (and a bit round it) is caught.
  // Not when the story waits for a tap right there.
  st.addEventListener('pointerdown', e => {
    if (e.target.closest('.hotspot, .ready, .tapme, .food, .phonecall, .biocard, .sticker, .hide, .saybub')) return;
    const near = [...st.querySelectorAll('.visitor')].filter(v => v.catchMe && v.isConnected).map(v => { const r = v.getBoundingClientRect(), pad = v.classList.contains('rider') ? 4 : Math.max(16, 26 - r.width / 4); return { v, in: e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad, d: Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) }; }).filter(q => q.in).sort((a, b) => a.d - b.d)[0];
    if (!near) return; e.stopPropagation(); e.preventDefault(); near.v.catchMe(e);
    const stop = c => { c.stopPropagation(); c.preventDefault(); }, off = () => ['pointerup', 'click'].forEach(k => st.removeEventListener(k, stop, true)); ['pointerup', 'click'].forEach(k => st.addEventListener(k, stop, true)); addEventListener('pointerup', () => setTimeout(off, 60), { once: true, capture: true }); addEventListener('pointercancel', off, { once: true });   // the person in front of it does not think she tapped them
  }, true);
  // sparkles when she taps the sky or the ground
  st.addEventListener('pointerdown', e => {
    if (e.target !== st && !e.target.closest('.scenery')) return;
    const [x, y] = localXY(st, e), sc = cur && EP && sceneOf(cur.scene), got = sc && !sc.ride && spotAt(e, sc.bg); burst(st, x, y, '✨', 6);
    if (got) wordTag(st, x, y - 40, got); if (!got || !catchIt(got, e)) pop(900);
  });
  // look around: the far things move a little, the near things a bit more
  st.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = st.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width - .5, fy = (e.clientY - r.top) / r.height - .5;
    st.style.setProperty('--px', fx.toFixed(3)); st.style.setProperty('--py', fy.toFixed(3));
  });
  wireDone();
  function wireDone() {
  clearInterval(visitT); clearTimeout(visit1);
  if (!window.__fast && !/^cabin/.test(sc.bg)) {
    const kind = SCENE_KIND[sc.bg] || 'city';
    clearTimeout(visit1); visit1 = setTimeout(() => sendVisitor(st, kind), 2500 + Math.random() * 3000);
    visitT = setInterval(() => sendVisitor(st, kind), 11000 + Math.random() * 5000);
  }
  }
};

/* ---------- Nothing scrolls: what is too tall gets smaller ---------- */
function fitTo(box, inner, min) {
  inner.forEach(e => { e.style.zoom = ''; }); box.classList.remove('toolong');
  for (let z = 1; z >= min; z -= .06) {
    inner.forEach(e => { e.style.zoom = z === 1 ? '' : z.toFixed(2); });
    if (box.scrollHeight <= box.clientHeight + 1) return;
  }
  inner.forEach(e => { e.style.zoom = ''; }); box.classList.add('toolong');   // a real list, like the library
}
let fitT = 0;
function fitAll() {
  fitT = 0;
  const t = $('talk'), card = document.querySelector('#panel .card');
  fitTo(t, [...t.children], .4);
  if (!$('panel').classList.contains('hidden')) fitTo(card, [$('panelBody')], .55);
}
const fitSoon = () => { if (!fitT) fitT = requestAnimationFrame(fitAll); };
new MutationObserver(ms => { if (ms.some(m => m.attributeName !== 'style')) fitSoon(); }).observe($('talk'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
new MutationObserver(ms => { if (ms.some(m => m.type === 'childList' || m.target.classList.contains('hidden') || m.oldValue && m.oldValue.includes('hidden'))) fitSoon(); }).observe($('panel'), { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class'] });
addEventListener('resize', fitSoon); document.fonts && document.fonts.ready.then(fitSoon);
