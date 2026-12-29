/* Things to touch in a story scene.
   1. Butterfly flies to where she taps the picture (sky, ground, a shelf). It changes nothing in the story. She stays there until the next
      scene, or until the picture needs her back.
   2. A line can have something to do in the picture:  { hot: [x, y], snd: 'knock' }   x, y as in scene-art.js (1200 × 700)
                                                       { hot: 'baron', how: 'shake' }  somebody. how: 'poke' 'shake' 'spin' 'unmask' (game.css: .did-…)
      It glows when she has read the line. Tapping it and ▸ do the same: Butterfly goes there, it happens, and the story goes on.
      by: who goes there (else Butterfly; '' = nobody). dim: true = the light goes out.
   3. Food:  { feed: ['dusty', '🥪🥪', bites] }. She drags it to the mouth, or taps it. bites: how many it takes to eat one thing (1).
      She can eat it all, or not: ▸ always works, and what is left goes down first.
   4. In a car (ride.js) she drives: she drags the car about on the road. A tap on it: beep beep, and a hop.
   5. A phone call rings until she taps the phone or ▸. Nothing to write: { call: 'ama' } does it. dial: true if Butterfly is the one who rings. */
const HOT_SOUND = {
  knock: [[150, 0], [150, 170], [150, 340]], door: [[95, 0], [130, 120], [80, 300]], pop: [[420, 0]], ding: [[1050, 0], [1050, 260]], duck: [[330, 0], [300, 150]],
  beep: [[620, 0], [620, 170]], boing: [[240, 0], [480, 110]], swish: [[900, 0], [1100, 90], [1300, 180]], bang: [[60, 0], [50, 60]], sniff: [[700, 0], [760, 200], [820, 400]],
  clang: [[1400, 0], [900, 60], [1250, 160]], splash: [[300, 0], [520, 60], [240, 130], [420, 210]], whoosh: [[200, 0], [320, 90], [220, 200]]
};
const hotSound = k => (HOT_SOUND[k] || HOT_SOUND.pop).forEach(([f, t]) => setTimeout(() => pop(f), t));
const castAv = id => document.querySelector('#stage.story .castrow .av[data-id="' + id + '"]');
// Not when she is asleep, squashed, in a car or not there.
function canFlit(a) { return !!a && !a.classList.contains('away') && !a.closest('.car') && !/sleep|squash|faint|sack|claw|stick\b/.test(a.dataset.look || ''); }
// Send somebody to a place on the screen (the middle of the body goes there). Never out of the picture, never under the ground.
function flit(a, x, y) {
  if (!canFlit(a)) return false;
  const st = $('stage'), s = st.getBoundingClientRect(), zoom = s.width / st.offsetWidth || 1, cs = getComputedStyle(a), f = a.querySelector('.fig, .ae').getBoundingClientRect();
  const ox = (parseFloat(cs.left) || 0) * zoom, oy = (parseFloat(cs.top) || 0) * zoom, hx = f.left + f.width / 2 - ox, hy = f.top + f.height / 2 - oy;   // home: where she stands
  const cx = Math.max(s.left + f.width / 2, Math.min(s.right - f.width / 2, x)); let cy = Math.max(s.top + f.height / 2 + 4, Math.min(hy, y));
  if (hy - cy < f.height * .15 || a.dataset.id !== 'bf') cy = hy;   // only Butterfly can fly
  a.style.setProperty('--lean', (cx > hx + ox ? 14 : -14) + 'deg');
  a.style.left = ((cx - hx) / s.width * 100).toFixed(2) + 'cqw'; a.style.top = ((cy - hy) / s.height * 100).toFixed(2) + 'cqh';
  a.classList.toggle('aloft', cy < hy); a.classList.remove('flit'); void a.offsetWidth; a.classList.add('flit');
  setTimeout(() => { a.classList.remove('flit'); if (a.classList.contains('talking')) placeTail(a.dataset.id); }, 680);
  return true;
}
function flitHome(a) { if (a && !a.closest('.car') && (a.style.left || a.style.top)) { a.style.left = a.style.top = ''; a.classList.remove('aloft', 'flit'); } }

// A point in the picture (1200 × 700, as in scene-art.js) → % of the stage. The picture is cut off at the sides on a tall screen.
function artPoint(q) { const st = $('stage'), w = st.querySelector('.world svg'), r = w && w.getBoundingClientRect(), s = st.getBoundingClientRect(); return r && r.width ? [(r.left + q[0] / 1200 * r.width - s.left) / s.width * 100, (r.top + q[1] / 700 * r.height - s.top) / s.height * 100] : null; }
function pinTo(el, q) { const p = artPoint(q); el._at = q; if (p) { el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; } }
addEventListener('resize', () => requestAnimationFrame(() => document.querySelectorAll('#stage .hotspot, #stage .sticker').forEach(e => e._at && pinTo(e, e._at))));

/* ---------- Something to do on this line ---------- */
function hotOf(l, sc) {
  const f = Array.isArray(l) && l[2] || {}, st = $('stage');
  if (f.call) { const el = st.querySelector('.phonecall'); return el && { el, phone: true, f }; }
  if (f.feed) return feedOf(f, st);
  if (!f.hot) return null;
  if (typeof f.hot === 'string') { const el = castAv(f.hot); return el && !el.classList.contains('away') ? { el, who: f.hot, f } : null; }
  const q = artPoint(f.hot); if (!q) return null;
  const [x, y] = q, spot = () => { const s = st.getBoundingClientRect(), n = artPoint(f.hot) || q; return [s.left + n[0] / 100 * s.width, s.top + n[1] / 100 * s.height]; }, H = { spot, f };
  // On a tall screen the sides of the picture are cut off. Then there is only ▸.
  if (x > 4 && x < 96 && y > 4 && y < 96) { st.append(H.el = H.mark = h('button', { class: 'hotspot', 'aria-label': 'Tap here' })); pinTo(H.el, f.hot); }
  return H;
}
function doHot(H, then) {
  const { f, el } = H; if (el) el.classList.remove('ready');
  const end = () => { if (H.mark) H.mark.remove(); then(); };
  if (H.food) return H.finish(end);
  if (H.phone) { answered(el); if (window.__fast) return end(); pop(520); setTimeout(() => pop(700), 110); return setTimeout(end, 450); }
  if (f.dim) setTimeout(() => $('stage').classList.add('dim'), window.__fast ? 0 : 500);
  if (window.__fast) return end();
  const a = f.by === '' || H.who === (f.by || 'bf') ? null : castAv(f.by || 'bf'), r = H.who ? el.getBoundingClientRect() : null, p = r ? [r.left + r.width / 2, r.top + r.height * .12] : H.spot();
  let wait = 0;
  if (canFlit(a)) { const b = a.getBoundingClientRect(), side = b.left + b.width / 2 < p[0] ? -1 : 1; if (flit(a, p[0] + side * (b.width * .5 + (r ? r.width * .3 : 14)), p[1])) wait = 620; }
  setTimeout(() => {
    hotSound(f.snd);
    if (H.who) { el.classList.add('did-' + (f.how || 'poke')); setTimeout(() => el.classList.remove('did-' + (f.how || 'poke')), 1300); }
    else { const s = $('stage').getBoundingClientRect(), z = s.width / $('stage').offsetWidth || 1; burst($('stage'), (p[0] - s.left) / z, (p[1] - s.top) / z, '✨', 7); if (H.mark) H.mark.classList.add('hit'); }
    setTimeout(end, H.who ? 1000 : 650);
  }, f.dim ? 0 : wait);
}
/* Ties it to ▸. It glows when ▸ is ready. A tap too soon is kept until she has had time to read; a tap before the pictures are matched wiggles the pictures. */
function armHot(H, next) {
  if (!H || !H.el) return;
  const el = H.el; let early = false;
  const ready = () => next.isConnected && !next.disabled && !next.classList.contains('hidden');
  const sync = () => { el.classList.toggle('ready', ready()); if (early && ready()) { early = false; next.click(); } };
  const tap = e => {
    if (!next.isConnected) return el.removeEventListener('click', tap, true);
    if (next.classList.contains('hidden')) { if (H.who) return; const row = document.querySelector('#talk .wigrow'); if (row) { row.classList.remove('shake'); void row.offsetWidth; row.classList.add('shake'); } return; }
    e.stopImmediatePropagation(); e.preventDefault(); if (ready()) next.click(); else { early = true; pop(520); }
  };
  el.addEventListener('click', tap, true);
  const mo = new MutationObserver(() => next.isConnected ? sync() : mo.disconnect()); mo.observe(next, { attributes: true, attributeFilter: ['class', 'disabled'] });
  sync();
}
function clearHot() { document.querySelectorAll('#stage .hotspot, #stage .foods').forEach(x => x.remove()); document.querySelectorAll('#stage .av.ready, #stage .phonecall.ready').forEach(x => x.classList.remove('ready')); }

/* ---------- The phone ---------- */
function ringing(el, dial) { el.classList.add('ringing'); el.querySelector('.phonetop').textContent = dial ? '📞 Calling...' : '📞 Ring, ring!'; if (!el.querySelector('.phonego')) el.append(h('span', { class: 'phonego', 'aria-hidden': 'true' }, '📞')); }
function answered(el) { el.classList.remove('ringing'); el.querySelector('.phonetop').textContent = '📞 On the phone'; const g = el.querySelector('.phonego'); if (g) g.remove(); }

/* ---------- Food ---------- */
function mouthOf(a) {
  const m = [...a.querySelectorAll('.mc, .mo')].map(x => x.getBoundingClientRect()).find(r => r.width > 1); if (m) return [m.left + m.width / 2, m.top + m.height / 2];
  const f = a.querySelector('.fig, .ae').getBoundingClientRect(); return [f.left + f.width / 2, f.top + f.height * .46];
}
function feedOf(f, st) {
  const [id, foods, bites = 1] = f.feed, a = castAv(id); if (!a || a.classList.contains('away') || window.__fast) return null;
  if (st.querySelector('.foods')) st.querySelector('.foods').remove();
  const s = st.getBoundingClientRect(), z = s.width / st.offsetWidth || 1, f0 = a.querySelector('.fig, .ae').getBoundingClientRect(), slide = new DOMMatrix(getComputedStyle(a).transform).m41 * z, fr = new DOMRect(f0.left - slide, f0.top, f0.width, f0.height), list = [...foods], n = list.length;
  // On a plate in front of them. A cone, a cup or a fruit is in the hand. Never in mid-air.
  const hand = n === 1 && /🍦|🧋/u.test(foods) || /🥭/u.test(foods), gap = fr.width * (hand ? .3 : Math.min(.4, 1.5 / n)), x0 = fr.left + fr.width * (hand ? .86 : .5), y0 = fr.top + fr.height * (hand ? .62 : .78);
  const box = h('div', { class: 'foods', style: `--f:${(fr.width / z * (hand ? .42 : .4)).toFixed(1)}px` }), left = new Set();
  if (!hand) box.append(h('i', { class: 'plate', style: `left:${(x0 - s.left) / z}px;top:${(y0 - s.top) / z}px;width:${(gap * (n - 1) + fr.width * .78) / z}px` }));
  const chomp = it => {
    if (!left.has(it) || it.busy) return; it.n--; if (it.n <= 0) left.delete(it);
    const m = mouthOf(a), q = st.getBoundingClientRect(), mx = (m[0] - q.left) / z, my = (m[1] - q.top) / z; it.busy = true;
    it.el.style.transition = 'left .22s, top .22s, scale .22s'; it.el.style.left = mx + 'px'; it.el.style.top = my + 'px'; if (it.n <= 0) it.el.style.scale = .35;
    setTimeout(() => {
      it.busy = false; pop(190); setTimeout(() => pop(150), 90); burst(st, mx, my, '·', 6);
      a.classList.remove('did-chomp'); void a.offsetWidth; a.classList.add('did-chomp'); setTimeout(() => a.classList.remove('did-chomp'), 420);
      if (it.n <= 0) return it.el.remove();
      it.el.style.left = it.x + 'px'; it.el.style.top = it.y + 'px'; it.el.style.scale = (.5 + .5 * it.n / bites).toFixed(2);
    }, 230);
  };
  list.forEach((e, i) => {
    const it = { n: bites, x: (x0 + (i - (n - 1) / 2) * gap - s.left) / z, y: (y0 - s.top) / z };
    it.el = h('button', { class: 'food', 'aria-label': 'Eat', style: `left:${it.x}px;top:${it.y}px` }, e); left.add(it); box.append(it.el);
    it.el.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); chomp(it); } };
    it.el.onpointerdown = ev => {
      if (it.busy) return; ev.preventDefault(); it.el.style.transition = 'none'; const sx = ev.clientX, sy = ev.clientY; let moved = false; it.el.classList.add('held');
      const move = v => { if (Math.hypot(v.clientX - sx, v.clientY - sy) > 8) moved = true; if (moved) { it.el.style.left = it.x + (v.clientX - sx) / z + 'px'; it.el.style.top = it.y + (v.clientY - sy) / z + 'px'; } };
      const up = v => {
        ['pointermove', 'pointerup', 'pointercancel'].forEach((k, j) => removeEventListener(k, j ? up : move)); it.el.classList.remove('held'); if (!it.el.isConnected || it.busy) return;
        const r = a.getBoundingClientRect(), near = v.clientX > r.left - 20 && v.clientX < r.right + 20 && v.clientY > r.top - 20 && v.clientY < r.bottom + 10;
        if (v.type === 'pointerup' && (!moved || near)) return chomp(it);
        it.el.style.transition = 'left .25s, top .25s'; it.el.style.left = it.x + 'px'; it.el.style.top = it.y + 'px';
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    };
  });
  st.append(box);
  const finish = end => { const rest = [...left]; rest.forEach((it, i) => { it.n = 1; setTimeout(() => chomp(it), i * 130); }); setTimeout(() => { box.remove(); end(); }, rest.length ? 420 + rest.length * 130 : 0); };
  return { food: true, f, finish };
}

/* ---------- She drives ---------- */
$('stage').addEventListener('pointerdown', e => {
  const st = $('stage'), car = st.querySelector('.car'); if (!car || st.querySelector('.food') || e.target.closest('.biocard, .phonecall, .sticker, .hide')) return;
  const s = st.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, x0 = car._x || 0, y0 = car._y || 0, on = car.classList.contains('moving'), mine = e.target.closest('.av'); let moved = false, last = sx;
  const move = v => {
    if (Math.hypot(v.clientX - sx, v.clientY - sy) > 8 && on) moved = true; if (!moved) return;
    car._x = Math.max(-11, Math.min(11, x0 + (v.clientX - sx) / s.width * 100)); car._y = Math.max(-7, Math.min(2, y0 + (v.clientY - sy) / s.height * 100));
    car.style.translate = `${car._x}cqw ${car._y}cqh`; car.style.rotate = Math.max(-3, Math.min(3, (v.clientX - last) * -.25)) + 'deg'; last = v.clientX;
  };
  const up = v => {
    ['pointermove', 'pointerup', 'pointercancel'].forEach((k, j) => removeEventListener(k, j ? up : move)); car.style.rotate = '';
    if (moved) { const stop = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 60); const t = st.querySelector('.av.talking'); if (t) setTimeout(() => t.isConnected && placeTail(t.dataset.id), 260); return; }
    if (mine || v.type !== 'pointerup') return;
    const r = car.getBoundingClientRect(); if (v.clientX < r.left || v.clientX > r.right || v.clientY < r.top + r.height * .3) return;
    if (!window.__fast) { [196, 196].forEach((f, i) => setTimeout(() => { pop(f); pop(f * 1.26); }, i * 170)); }
    car.animate([{ translate: `${x0}cqw ${y0}cqh` }, { translate: `${x0}cqw ${y0 - 6}cqh`, offset: .4 }, { translate: `${x0}cqw ${y0}cqh` }], { duration: 420, easing: 'ease-out' });
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});

/* ---------- Butterfly goes where she taps ---------- */
$('stage').addEventListener('pointerdown', e => {
  const st = $('stage'); if (e.target !== st && !e.target.closest('.scenery')) return;
  flit(castAv('bf'), e.clientX, e.clientY);
  // A thing in the picture (toy() in scene-art.js) jumps when she taps it. The smallest one, if there are two.
  const t = [...st.querySelectorAll('.world .toy')].map(g => [g, g.getBoundingClientRect()]).filter(([, r]) => r.width && e.clientX > r.left - 6 && e.clientX < r.right + 6 && e.clientY > r.top - 6 && e.clientY < r.bottom + 6).sort((a, b) => a[1].width * a[1].height - b[1].width * b[1].height)[0];
  if (t) { t[0].classList.remove('boing'); void t[0].getBoundingClientRect(); t[0].classList.add('boing'); hotSound(t[0].dataset.snd); setTimeout(() => t[0].classList.remove('boing'), 600); }
});
