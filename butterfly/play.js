/* Things to poke in every story scene.
   - Props: tap one and it pops and shows its word. Drag it anywhere.
   - Characters: drag them around the stage. Tap one and it hops (and shows who it is).
   - Hidden stickers: a little animal hides in about half the scenes. Tap it to
     keep it in the sticker book (+2 coins, once each).
   - Visitors: now and then a bird, cat or crab wanders across. Tap it!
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
  const en = EMOJI_EN[bare(emoji)], zh = EMOJI_ZH[bare(emoji)];
  if (!en && !zh) return;
  if (y < 60) y += 130;   // too near the top: show it under the thing instead
  const t = h('div', { class: 'wtag', style: `left:${x}px;top:${y}px` }, en ? h('span', {}, en) : null, zh ? h('span', { class: 'cjk' }, zh) : null);
  st.querySelectorAll('.wtag').forEach(o => o.remove());
  st.append(t); setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700);
}
const localXY = (st, e) => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

// Drag with the finger or mouse. A small move is still a tap.
function draggable(el, st, onTap) {
  el.style.touchAction = 'none';
  let sx, sy, bx = 0, by = 0, moved = false, down = false;
  el.addEventListener('pointerdown', e => {
    down = true; moved = false; sx = e.clientX; sy = e.clientY;
    bx = parseFloat(el.style.getPropertyValue('--dx')) || 0; by = parseFloat(el.style.getPropertyValue('--dy')) || 0;
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    e.stopPropagation();
  });
  el.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 8) return;
    if (!moved) { moved = true; el.classList.add('held'); pop(300); }
    const r = el.getBoundingClientRect(), S0 = st.getBoundingClientRect();
    // keep it on the stage
    let nx = bx + dx, ny = by + dy;
    const cx = r.left - (parseFloat(el.style.getPropertyValue('--dx')) || 0), cy = r.top - (parseFloat(el.style.getPropertyValue('--dy')) || 0);
    nx = Math.max(S0.left - cx, Math.min(S0.right - cx - r.width, nx));
    ny = Math.max(S0.top - cy, Math.min(S0.bottom - cy - r.height, ny));
    el.style.setProperty('--dx', nx + 'px'); el.style.setProperty('--dy', ny + 'px');
  });
  const up = e => {
    if (!down) return; down = false;
    if (moved) { el.classList.remove('held'); el.classList.remove('drop'); void el.offsetWidth; el.classList.add('drop'); el._dragged = true; pop(220); }
    else if (onTap) onTap(e);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', ev => { if (el._dragged) { el._dragged = false; ev.stopImmediatePropagation(); ev.preventDefault(); } }, true);
}

/* ---------- Sticker book ---------- */
const STICKERS_AU = ['🐨', '🦘', '🐞', '🦎', '🐛', '🐌', '🦜', '🐝', '🦔', '🐜'];
const STICKERS_TW = ['🐸', '🐢', '🦗', '🐞', '🦎', '🐠', '🐌', '🐿️', '🐦', '🦋'];
function hashKey(s) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; }
function stickerFor(epId, scId) {
  const ep = (window.EPISODES || []).find(e => e.id === epId); if (!ep) return null;
  const k = hashKey(epId + ':' + scId);
  if (k % 2) return null;
  const set = ep.flag === '🇹🇼' ? STICKERS_TW : STICKERS_AU;
  return { key: epId + ':' + scId, e: set[(k >>> 3) % set.length], x: 8 + (k >>> 5) % 80, y: 16 + (k >>> 9) % 50 };
}
function allStickers() {
  const out = [];
  (window.EPISODES || []).forEach(ep => Object.keys(ep.scenes).forEach(id => { const s = stickerFor(ep.id, id); if (s) out.push(s); }));
  return out;
}
ITEMS.stickers = { e: '📒', n: 'Sticker book', d: 'Little animals hide in the story. Tap them to stick them in here!', open: () => { closeBag(); showStickers(); } };
function showStickers() {
  const got = S.stickers || {}, all = allStickers();
  openPanel('📒 Sticker book', p => {
    p.append(h('p', {}, 'You found ' + Object.keys(got).length + ' of ' + all.length + '. Look carefully in every place!'),
      h('div', { class: 'stickergrid' }, ...all.map(s => h('div', { class: 'stk' + (got[s.key] ? ' got' : '') }, got[s.key] ? s.e : '?'))));
  });
}
function placeSticker(st, sc) {
  if (!EP || !cur) return;
  const s = stickerFor(EP.id, cur.scene);
  if (!s || (S.stickers || {})[s.key]) return;
  const el = h('button', { class: 'sticker', style: `left:${s.x}%;top:${s.y}%`, 'aria-label': 'Something is hiding' }, s.e);
  el.onclick = e => {
    e.stopPropagation();
    S.stickers = S.stickers || {}; S.stickers[s.key] = today();
    const first = !S.items.stickers;
    if (first) S.items.stickers = today();
    save();
    const [x, y] = localXY(st, e); burst(st, x, y, '⭐', 10); chime && chime();
    el.classList.add('caught');
    const bag = $('bagBtn').getBoundingClientRect(), r = el.getBoundingClientRect();
    el.style.setProperty('--fx', (bag.left - r.left) + 'px'); el.style.setProperty('--fy', (bag.top - r.top) + 'px');
    setTimeout(() => el.remove(), 900);
    earn(2, 'Found a hidden ' + s.e);
    toast(first ? 'You found a hiding ' + s.e + '! It goes in your new sticker book 📒 (in your bag).' : 'Sticker! ' + Object.keys(S.stickers).length + ' of ' + allStickers().length);
    paintTop();
  };
  st.append(el);
}

/* ---------- Visitors who wander across ---------- */
const VISITORS = { flying: ['🕊️', '🦅', '🎈'], beach: ['🦀', '🐦'], city: ['🐈', '🐕', '🛵'], hills: ['🦋', '🐦', '🐇'], night: ['🦇', '🐈‍⬛'],
  indoor: ['🐭', '🪰'], tunnel: ['🐭'], temple: ['🐈', '🕊️'], storm: ['🍃', '☂️', '🦆'], rain: ['🐸', '🐌'] };
let visitT = null;
function sendVisitor(st, kind) {
  if (!st.isConnected || !st.classList.contains('story') || document.hidden) return;
  const list = VISITORS[kind] || VISITORS.city, e = list[Math.floor(Math.random() * list.length)];
  const sky = ['🕊️', '🦅', '🎈', '🦋', '🐦', '🦇', '🍃', '☂️', '🦆', '🪰'].includes(e);
  const ltr = Math.random() < .5;
  const v = h('button', { class: 'visitor' + (sky ? ' sky' : ' walk') + (ltr ? ' ltr' : ' rtl'), style: `top:${sky ? 10 + Math.random() * 30 : 66 + Math.random() * 14}%;animation-duration:${9 + Math.random() * 5}s` }, h('span', {}, e));
  v.onclick = ev => {
    ev.stopPropagation(); if (v.classList.contains('hit')) return;
    const [x, y] = localXY(st, ev); pop(700 + Math.random() * 300); burst(st, x, y, '💫', 6); wordTag(st, x, y - 40, e);
    v.classList.add('hit');
  };
  v.addEventListener('animationend', ev => { if (ev.target === v) v.remove(); });
  st.append(v);
}

/* ---------- Put it all together after each backdrop ---------- */
const _paintBackdrop = paintBackdrop;
paintBackdrop = function (sc) {
  _paintBackdrop(sc);
  const st = $('stage');
  st.querySelectorAll('.props span').forEach((p, i) => {
    p.classList.add('toy');
    draggable(p, st, e => {
      const [x, y] = localXY(st, e);
      p.classList.remove('boing'); void p.offsetWidth; p.classList.add('boing');
      pop(380 + i * 60); burst(st, x, y, Math.random() < .5 ? '✨' : p.textContent, 7); wordTag(st, x, y - 60, p.textContent);
    });
  });
  st.querySelectorAll('.castrow .av').forEach(a => {
    draggable(a, st);
    a.addEventListener('pointerup', () => { if (a._dragged) return; a.classList.remove('hop'); void a.offsetWidth; a.classList.add('hop'); pop(600); });
  });
  placeSticker(st, sc);
  if (st._wired) { wireDone(); return; }
  st._wired = true;
  // sparkles when she taps the sky or the ground
  st.addEventListener('pointerdown', e => {
    if (e.target !== st && !e.target.closest('.scenery')) return;
    const [x, y] = localXY(st, e); burst(st, x, y, '✨', 6); pop(900);
  });
  // look around: the far things move a little, the near things a bit more
  st.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = st.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width - .5, fy = (e.clientY - r.top) / r.height - .5;
    st.style.setProperty('--px', fx.toFixed(3)); st.style.setProperty('--py', fy.toFixed(3));
  });
  wireDone();
  function wireDone() {
  clearInterval(visitT);
  if (!window.__fast) {
    const kind = SCENE_KIND[sc.bg] || 'city';
    setTimeout(() => sendVisitor(st, kind), 2500 + Math.random() * 3000);
    visitT = setInterval(() => sendVisitor(st, kind), 14000 + Math.random() * 6000);
  }
  }
};
