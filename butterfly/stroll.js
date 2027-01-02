/* A place she walks around in, in the middle of a chapter: the night market, the morning market, the beach. (Bermeo, with its errands, is walk.js.)
   It takes the place of the flat map for a hub (map.js: mapHub). Joystick, arrow keys, or tap: on the ground she walks there, on a sign she walks there and goes in.
   STROLL[map] = o => ({ W, H, start: [x, y], sky, floor, props, solids, pins, folk, food, pets, splash, over, with })
     props:  { x, y, w, h, svg, html, cls, z }    x: the middle. y: where it stands on the ground. Things nearer to us are in front.
     solids: [x0, y0, x1, y1]                     she can not walk here
     pins:   { id: { at: [x, y] where she stands, sign: [x, y] over the thing, icon, who: [[art id, x, y, look]] } }
     folk:   { art, path: [[x, y], ...], v, food }   people who walk up and down. If she bumps into one: oops! 包包 gets the snack.
     food:   [x, y, glyph]                         a stall gives 包包 a bite when he goes past. He gets fatter and fatter. Then...
     pets:   { svg, at: [[x, y], ...], fly }       runs to the next place when she comes near. fly: up into the air, and back later
     splash: [x, y, r]                             water on the ground
     with:   [[art id, look], ...]                 who walks behind her (包包 first)
     balls:  [[x, y, svg, r]]                      things that roll when she walks into them
     spots in pins: a place with no sign over it. act(api): what happens there. show(api): what she sees before the story goes on (ms).
   Nobody tells her where to go, and nothing is locked (leads.walk, see walkHub). */
const STROLL = {};
function strollMap(o) {
  const P = STROLL[o.map](o), st = $('stage'), mark = h('i', { class: 'walkmark hidden' }); st.innerHTML = ''; st.className = 'story storymap'; st.append(mark); $('talk').innerHTML = '';
  const world = h('div', { class: 'tworld', style: `width:${P.W}px;height:${P.H}px`, html: `<svg viewBox="0 0 ${P.W} ${P.H}" width="${P.W}" height="${P.H}">${P.floor}</svg>` }), view = h('div', { class: 'tview' }, world), hud = h('div', { class: 'thud' }), chips = h('div', { class: 'tchips noruby' });
  const act = h('button', { class: 'go tact hidden' }), stick = h('div', { class: 'tstick noruby', 'aria-label': 'Joystick' }, h('i')), box = h('div', { class: 'tbox2 hidden' }), flap = h('button', { class: 'tflap noruby', 'aria-label': 'Fly up', html: '<svg viewBox="0 0 100 80"><path d="M50 62 Q16 60 6 20 Q34 12 50 46 Q66 12 94 20 Q84 60 50 62Z" fill="#ffe1ea" stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round"/><path d="M20 28 Q36 36 46 54 M80 28 Q64 36 54 54" fill="none" stroke="#e6a9bd" stroke-width="4" stroke-linecap="round"/></svg>' });
  const el = h('div', { id: 'walk', class: 'stroll ' + (P.cls || ''), style: 'background:' + P.sky }, view, hud, chips, stick, flap, act, box); document.body.append(el);
  const put = (s, x, y) => { s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; s.style.zIndex = Math.round(y); };
  const sprite = (id, x, y, cls = '', size = 1, look = '') => { const s = h('div', { class: 'tman ' + cls, 'data-id': id, 'data-look': '' }, h('span', { class: 'tsh' }), figure(id)); s.style.setProperty('--h', 94 * size + 'px'); if (look) wear(s, look); put(s, x, y); world.append(s); return s; };
  P.props.forEach(q => { const d = h('div', { class: 'sprop ' + (q.cls || ''), style: `left:${q.x - q.w / 2}px;top:${q.y - q.h}px;width:${q.w}px;height:${q.h}px;z-index:${q.z || Math.round(q.y)}` }); if (q.svg) d.innerHTML = `<svg viewBox="${-q.w / 2} ${-q.h} ${q.w} ${q.h}" width="${q.w}" height="${q.h}">${q.svg}</svg>`; if (q.html) d.append(...[].concat(q.html)); if (q.tap) { d.classList.add('taps'); d.addEventListener('click', e => q.tap(d, api, e)); } world.append(d); q.el = d; });
  if (P.over) world.append(h('div', { class: 'sover', html: `<svg viewBox="0 0 ${P.W} ${P.H}" width="${P.W}" height="${P.H}">${P.over}</svg>` }));

  /* ─── Where she is ─── */
  const was = (cur.walkAt || {})[o.map], w = { x: (was || P.start)[0], y: (was || P.start)[1] }, me = sprite('bf', w.x, w.y, 'me', 1, (EP.wear || {}).bf || '');
  const pals = (P.with || [['bao']]).map(([id, look], i) => ({ id, x: w.x - 50 - i * 44, y: w.y + 10 + i * 8, back: 62 + i * 62, el: sprite(id, w.x - 50 - i * 44, w.y + 10 + i * 8, 'pal', id === 'bao' ? .62 : .86, look || '') })), bao = pals.find(p => p.id === 'bao');
  let trail = [[w.x, w.y]], busy = false, keys = {}, joy = null, auto = null, last = 0, near = null, over = false, up = 0, shot = null, ate = 0, full = 0, walked = 0, dusty = 0;
  const block = P.solids, ok = (x, y) => x > 34 && x < P.W - 34 && y > P.top && y < P.H - 20 && !block.some(b => x > b[0] - 17 && x < b[2] + 17 && y > b[1] - 6 && y < b[3] + 8);
  const sees = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14); for (let i = 1; i < n; i++) if (!ok(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
  // The way from here to there, round the stalls.
  function way(tx, ty) {
    const G = 40, nx = Math.floor(P.W / G), ny = Math.floor(P.H / G), id = (a, b) => b * nx + a, mid = i => [(i % nx) * G + G / 2, Math.floor(i / nx) * G + G / 2], free = i => ok(...mid(i));
    const close = (x, y) => { let best = -1, d = 1e9; for (let i = 0; i < nx * ny; i++) { const m = mid(i), k = Math.hypot(m[0] - x, m[1] - y); if (k < d && free(i)) { d = k; best = i; } } return best; };
    const a = close(w.x, w.y), b = close(tx, ty), from = { [a]: -1 }, todo = [a]; if (ok(tx, ty) && sees([w.x, w.y], [tx, ty])) return [[tx, ty]];
    for (let q = 0; q < todo.length && from[b] === undefined; q++) { const i = todo[q], x = i % nx, y = Math.floor(i / nx); [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy, n = id(X, Y); if (X < 0 || Y < 0 || X >= nx || Y >= ny || from[n] !== undefined || !free(n) || dx && dy && (!free(id(X, y)) || !free(id(x, Y)))) return; from[n] = i; todo.push(n); }); }
    if (from[b] === undefined) return null; const out = ok(tx, ty) ? [[tx, ty]] : []; for (let i = b; i !== -1; i = from[i]) out.unshift(mid(i)); return out.slice(1);
  }

  /* ─── Things that happen ─── */
  const bubble = (x, y, zh, ms = 1300) => { const b = h('div', { class: 'sbub', style: `left:${x}px;top:${y}px` }, h('span', { class: CJK.test(zh) ? 'cjk noruby' : '', html: CJK.test(zh) ? rubyHTML(zh) : esc(zh) })); world.append(b); setTimeout(() => b.remove(), ms); };
  const ring = (x, y, cls = '') => { const r = h('i', { class: 'sring ' + cls, style: `left:${x}px;top:${y}px` }); world.append(r); setTimeout(() => r.remove(), 900); };
  // A snack goes through the air into 包包. Seven snacks, and he is as big as a cow. Then he burps, and everybody jumps.
  function snack(x, y, glyph) {
    if (!bao || full) return; const f = h('b', { class: 'sfood noruby' }, glyph); world.append(f); pop(560); const t0 = performance.now(), ms = window.__fast ? 0 : 620;
    const go = () => { if (!f.isConnected) return; const k = ms ? Math.min(1, (performance.now() - t0) / ms) : 1, tx = bao.x, ty = bao.y - 30; f.style.transform = `translate(${x + (tx - x) * k}px, ${y + (ty - y) * k - Math.sin(k * Math.PI) * 90}px) rotate(${k * 360}deg)`; if (k < 1) return requestAnimationFrame(go); f.remove(); munch(); }; go();
  }
  const fat = () => bao.el.style.setProperty('--fat', (1 + ate * .16).toFixed(2));
  function munch() {
    ate++; fat(); [150, 130, 150].forEach((f, i) => setTimeout(() => pop(f), i * 110)); bao.el.classList.remove('chomp'); void bao.el.offsetWidth; bao.el.classList.add('chomp');
    if (ate === 1 || ate === 4) bubble(bao.x, bao.y - 66 - ate * 9, ate === 1 ? '好吃！' : '還要！'); if (ate < 7) return;
    full = 1; setTimeout(() => { if (el.isConnected) bao.el.classList.add('burp'); }, 700);
    setTimeout(() => { if (!el.isConnected) return; bubble(bao.x, bao.y - 130, '嗝！', 1600); [90, 80, 72, 66, 60].forEach((f, i) => setTimeout(() => pop(f), i * 70)); ring(bao.x, bao.y - 20, 'big'); view.classList.add('gshake'); setTimeout(() => view.classList.remove('gshake'), 450); el.classList.add('jolt'); setTimeout(() => el.classList.remove('jolt'), 1500); folk.forEach(f => jump(f.el)); ate = 0; fat(); bao.el.classList.remove('burp'); setTimeout(() => { full = 0; }, 6000); }, 1700);
  }
  const jump = e => { e.classList.remove('oops'); void e.offsetWidth; e.classList.add('oops'); };
  const folk = (P.folk || []).map((q, i) => ({ q, i: 1, x: q.path[0][0], y: q.path[0][1], wait: 0, hit: 0, el: sprite(q.art, ...q.path[0], 'folk', q.size || .96) })); folk.forEach(f => { if (f.q.food) f.el.append(h('b', { class: 'shold noruby' }, f.q.food)); });
  const pets = (P.pets || []).map(q => { const e = h('div', { class: 'spet ' + (q.cls || ''), html: q.svg }); put(e, ...q.at[0]); world.append(e); return { q, e, i: 0, x: q.at[0][0], y: q.at[0][1], to: null, off: 0 }; });
  const foods = (P.food || []).map(q => ({ q, t: -1e9 })), wets = (P.splash || []).map(q => ({ q, in: false }));
  function hop() { if (up || busy) return; up = .001; flapSound(); me.classList.add('aloft'); }
  const flapSound = () => [0, 130, 260].forEach((ms, i) => setTimeout(() => pop(430 + i * 90), ms));
  const api = { w, goTo: id => goTo(id), pin: id => P.pins[id], q: s => world.querySelector(s), bubble, ring, snack, world, jump, el, folk, near: (x, y, d) => Math.hypot(w.x - x, w.y - y) < d };

  /* ─── Where she can go ─── */
  let lastNew = performance.now(); const els = {}, live = id => o.pins[id] && o.pins[id].go;
  Object.entries(P.pins).forEach(([id, q]) => {
    const x = o.pins[id], who = x && x.who ? [].concat(x.who) : []; (q.who || []).forEach(([a, px, py, look]) => { if (!q.only || x && who.includes(a)) els['who' + id] = sprite(a, px, py, 'npc', 1, look || ''); });
    if (!x || x.spot || o.walk && !x.go) return; const b = h('button', { class: 'ssign' + (o.walk && !x.sign ? ' ask' : '') + (x.go ? ' live' : '') + (x.done ? ' done' : '') + (x.main ? ' main' : ''), 'data-pin': id, style: `left:${q.sign[0]}px;top:${q.sign[1]}px`, onclick: () => goTo(id), 'aria-label': x.n }, h('span', {}, o.walk && !x.sign ? '!' : (x.done ? '✓ ' : '') + x.n)); els[id] = b; world.append(b);
  });
  function enter(id) {
    if (over || busy) return; const spot = o.pins[id], seen = P.pins[id]; lastNew = performance.now();
    if (!window.__fast && spot.lines && !spot.said) { pop(520); return chat(typeof spot.lines === 'function' ? spot.lines(api, id) : spot.lines, () => { if (!spot.end || spot.ask && !spot.asked) return; spot.said = 1; if (!seen.show) return enter(id); busy = true; setTimeout(() => { if (!el.isConnected) return; busy = false; enter(id); }, seen.show(api)); }); }
    if (seen.act && !spot.end) return window.__fast ? 0 : seen.act(api); if (spot.lines && !spot.end) return; over = true; busy = true; (cur.walkAt = cur.walkAt || {})[o.map] = P.pins[id].at.slice(); save(); const go = () => { bye(); o.pins[id].go(() => {}, id); };
    if (window.__fast) return go(); pop(700); me.classList.remove('walking'); shot = { x: P.pins[id].sign[0], y: (P.pins[id].sign[1] + P.pins[id].at[1]) / 2, z: 1.7 }; el.classList.add('leave'); setTimeout(() => { if (el.isConnected) go(); }, 620);
  }
  // She walks there by herself, and goes in.
  function goTo(id) { if (!live(id) || over) return; if (window.__fast) return enter(id); const p = P.pins[id].at, path = way(...p); if (!path) return enter(id); auto = { path, id }; joy = null; }

  /* ─── Somebody talks to her ─── */
  function chat(lines, then) {
    busy = true; keys = {}; joy = null; auto = null; stick.firstChild.style.transform = ''; act.classList.add('hidden'); me.classList.remove('walking'); const at = i => {
      if (i >= lines.length) { box.className = 'tbox2 hidden'; box.innerHTML = ''; stopVox(); noTalk(); busy = false; if (then) then(); return; }
      if (lines[i][1].say) {
        const en = h('div', { class: 'small hidden' }, lines[i][1].say.map(([x]) => x.en).filter(Boolean).join(' / ')); talker = ''; box.className = 'tbox2';
        box.replaceChildren(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'btns ssay' }, ...lines[i][1].say.map(([x, next]) => h('button', { class: 'choice' + (x.zh ? ' cjk' : ''), html: x.zh ? rubyHTML(x.zh) : esc(x), onclick: () => { pop(700); lines = typeof next === 'function' ? next() : next; if (lines.end) then = lines.end; at(0); } }))), en.textContent ? h('div', { class: 'btns' }, h('button', { class: 'mini', onclick: () => en.classList.toggle('hidden') }, '💡 English')) : null, en)); return;
      }
      const [who, x] = lines[i], t = x.zh || x, mean = x.en ? h('div', { class: 'small hidden' }, x.en) : null, art = who[0] === '~' && who.slice(1); talker = art || who === '_' ? '' : who;
      box.className = 'tbox2'; box.replaceChildren(...[who === '_' ? null : art ? h('div', { class: 'face sface', html: `<svg viewBox="40 -6 120 120">${ART[art].art}</svg>` }) : faceOf(who)].filter(Boolean), h('div', { class: 'words' }, who === '_' || art ? null : h('div', { class: 'who' }, CAST[who].n), x.zh ? h('div', { class: 'line cjk', html: rubyHTML(t) }) : h('div', { class: 'line' }, t), h('div', { class: 'btns' }, x.zh ? h('button', { class: 'mini', onclick: () => { talker = art ? '' : who; zh(t); } }, '🔊') : null, mean ? h('button', { class: 'mini', onclick: () => mean.classList.toggle('hidden') }, '💡 English') : null, h('button', { class: 'go nextb', onclick: () => at(i + 1) }, '▸')), mean));
    }; at(0);
  }
  const balls = (P.balls || []).map(([x, y, svg, R0]) => { const e = h('div', { class: 'sball', html: svg }); put(e, x, y); world.append(e); return { e, x, y, r: R0 || 18, vx: 0, vy: 0, a: 0 }; });

  /* ─── The picture ─── */
  let eye = null, zoom = window.__fast || was ? 1 : .8, z = 1, cam = [0, 0];
  const camera = (snap, dt = .016) => {
    const W = view.clientWidth, H = view.clientHeight, e = f => 1 - Math.pow(1 - f, dt * 60); zoom += ((shot ? shot.z : 1) - zoom) * e(shot ? .06 : .035); z = Math.max(H / 570, W / 1120) * zoom; z = Math.max(z, W / P.W, H / P.H);
    const vw = W / z, vh = H / z, to = shot ? [shot.x, shot.y] : [w.x, w.y - vh * .2], fit = (v, half, all) => Math.max(half, Math.min(all - half, v)), k = snap ? 1 : e(.14);
    to[0] = fit(to[0], vw / 2, P.W); to[1] = fit(to[1], vh / 2, P.H); eye = eye && !snap ? [eye[0] + (to[0] - eye[0]) * k, eye[1] + (to[1] - eye[1]) * k] : to; cam = [fit(eye[0], vw / 2, P.W) - vw / 2, fit(eye[1], vh / 2, P.H) - vh / 2];
    world.style.transform = `scale(${z}) translate(${-cam[0]}px, ${-cam[1]}px)`;
  };
  // Little signs at the edge of the picture: that way.
  const chip = {};
  function edges() {
    const W = view.clientWidth, H = view.clientHeight, f = W / (innerWidth || W), used = [];
    Object.keys(P.pins).forEach(id => {
      const q = P.pins[id], x = o.pins[id] && o.pins[id].spot || o.walk && performance.now() - lastNew < 60000 ? null : o.pins[id], X = (q.sign[0] - cam[0]) * z, Y = ((q.sign[1] + q.at[1]) / 2 - cam[1]) * z, on = x && x.go && !busy && (X < 10 || X > W - 10 || Y < 30 || Y > H - 10); let c = chip[id];
      if (!on) { if (c) c.classList.add('hidden'); return; }
      if (!c) { c = chip[id] = h('button', { class: 'tchip' + (x.main ? ' main' : ''), 'aria-label': x.n, onclick: () => goTo(id) }, x.who ? faceOf([].concat(x.who)[0]) : h('b', {}, q.icon), h('i')); chips.append(c); } c.classList.remove('hidden');
      const m = el.classList.contains('big') ? 64 : 44, a = Math.atan2(Y - H / 2, X - W / 2), k = Math.min((W / 2 - m) / Math.abs(Math.cos(a) || 1e-6), (H / 2 - m) / Math.abs(Math.sin(a) || 1e-6)); let cx = W / 2 + Math.cos(a) * k, cy = H / 2 + Math.sin(a) * k; cy = Math.max(cy, m + (cx > W * .2 && cx < W * .8 ? 46 : 0));
      if (cy > H - m * 2.6 && cx > W * .16 && cx < W * .86) cy = H - m * 2.6; if (cx < 190 && cy > H - 200) cy = H - 200; if (cx > W - 180 && cy > H - 200) cy = H - 200; used.forEach(u => { if (Math.hypot(u[0] - cx, u[1] - cy) < m * 1.7) cy = u[1] + (cy < H / 2 ? 1 : -1) * m * 1.7; }); used.push([cx, cy]);
      c.style.transform = `translate(${cx - c.offsetWidth / 2}px, ${cy - c.offsetHeight / 2}px)`; c.lastChild.style.rotate = a + 'rad';
    });
  }

  /* ─── Every moment ─── */
  const move = (dx, dy) => { for (const a of [0, .5, -.5, 1, -1, 1.4, -1.4]) { const X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a), k = Math.cos(a); if (k > .1 && ok(w.x + X * k, w.y + Y * k)) { w.x += X * k; w.y += Y * k; return true; } } return false; };
  function step(dt, now) {
    const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), ky = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0); let dx = joy ? joy[0] : kx, dy = joy ? joy[1] : ky; const n = Math.hypot(dx, dy); if (n > 1) { dx /= n; dy /= n; }
    if (n > .1) auto = null; let sp = 265 * dt;
    if (auto && !busy) { while (auto.path.length > 1 && sees([w.x, w.y], auto.path[1])) auto.path.shift(); const t = auto.path[0], d = Math.hypot(t[0] - w.x, t[1] - w.y); if (d < 10) { auto.path.shift(); if (!auto.path.length) { const id = auto.id; auto = null; if (id) enter(id); } } else { dx = (t[0] - w.x) / d; dy = (t[1] - w.y) / d; sp = Math.min(sp * 1.15, d); } }
    if (busy) dx = dy = 0; const go = (dx || dy) && move(dx * sp, dy * sp); if (auto && !go && (dx || dy)) auto = null; me.classList.toggle('walking', !!go && !up); if (Math.abs(dx) > .1) me.classList.toggle('left', dx < 0);
    if (up) { up += dt / .95; const k = Math.min(1, up); me.style.setProperty('--up', (-Math.sin(k * Math.PI) * 74).toFixed(1) + 'px'); if (k === 1) { up = 0; me.classList.remove('aloft'); me.style.setProperty('--up', '0px'); ring(w.x, w.y); pop(160); } }
    if (go) { put(me, w.x, w.y); const l = trail[trail.length - 1], d = Math.hypot(w.x - l[0], w.y - l[1]); for (let i = 1; i <= Math.floor(d / 6); i++) trail.push([l[0] + (w.x - l[0]) * i * 6 / d, l[1] + (w.y - l[1]) * i * 6 / d]); if (trail.length > 70) trail = trail.slice(-70); dusty += sp; if (P.dust && dusty > 44 && !up) { dusty = 0; const f = h('i', { class: 'sdust', style: `left:${w.x}px;top:${w.y}px;background:${P.dust}` }); world.append(f); setTimeout(() => f.remove(), 600); } }
    pals.forEach(p => { const k = trail.length * 6 > p.back ? trail[trail.length - 1 - Math.round(p.back / 6)] : null; if (!k) return; const d = Math.hypot(k[0] - p.x, k[1] - p.y), v = Math.min(d, Math.max(280, d * 2.6) * dt); if (d > 3) { if (Math.abs(k[0] - p.x) > 4) p.el.classList.toggle('left', k[0] < p.x); p.x += (k[0] - p.x) / d * v; p.y += (k[1] - p.y) / d * v; put(p.el, p.x, p.y); } p.el.classList.toggle('walking', d > 4); });
    folk.forEach(f => {
      if (f.wait > 0) { f.wait -= dt; f.el.classList.remove('walking'); return; } const t = f.q.path[f.i], d = Math.hypot(t[0] - f.x, t[1] - f.y), v = (f.q.v || 62) * dt; if (d < 4) { f.i = (f.i + 1) % f.q.path.length; f.wait = f.q.rest === undefined ? 1.6 : f.q.rest; return; }
      f.x += (t[0] - f.x) / d * v; f.y += (t[1] - f.y) / d * v; f.el.classList.add('walking'); if (Math.abs(t[0] - f.x) > 4) f.el.classList.toggle('left', t[0] < f.x); put(f.el, f.x, f.y);
      if (!busy && !up && now - f.hit > 5000 && Math.abs(f.x - w.x) < 40 && Math.abs(f.y - w.y) < 26) { f.hit = now; f.wait = 1.5; jump(f.el); pop(300); setTimeout(() => pop(240), 90); bubble(f.x, f.y - 96, (P.oops || ['哎呀！', '哇！', '小心！'])[f.i % 3]); const s = f.el.querySelector('.shold'); if (s && !s.classList.contains('gone') && bao && !full) { s.classList.add('gone'); snack(f.x + 24, f.y - 50, s.textContent); setTimeout(() => s.classList.remove('gone'), 14000); } }
    });
    if (bao && !busy) foods.forEach(f => { if (!full && now - f.t > 26000 && Math.hypot(f.q[0] - bao.x, f.q[3] - bao.y) < 84) { f.t = now; snack(f.q[0], f.q[1], f.q[2]); } });
    wets.forEach(s => { const inn = !up && Math.hypot((w.x - s.q[0]) / s.q[2], (w.y - s.q[1]) / (s.q[2] * .4)) < 1; if (inn && go && (!s.in || now - s.t > 380)) { s.t = now; ring(w.x, w.y, 'wet'); pop(600 + Math.random() * 200); } s.in = inn; });
    pets.forEach(p => {
      if (p.off) { if (now > p.off) { p.off = 0; p.i = (p.i + 1) % p.q.at.length; [p.x, p.y] = p.q.at[p.i]; put(p.e, p.x, p.y); p.e.classList.remove('gone', 'run'); } return; }
      if (!p.to && !busy && Math.hypot(p.x - w.x, p.y - w.y) < (p.q.shy || 105)) { if (p.q.fly) { p.e.classList.add('gone'); p.e.classList.toggle('left', w.x > p.x); p.off = now + 5000 + p.i * 900 % 3000; pop(900); return; } p.i = (p.i + 1) % p.q.at.length; p.to = p.q.at[p.i]; p.e.classList.add('run'); pop(1000); setTimeout(() => pop(1200), 90); }
      if (p.to) { const d = Math.hypot(p.to[0] - p.x, p.to[1] - p.y), v = Math.min(d, 420 * dt); if (d < 4) { p.to = null; p.e.classList.remove('run'); } else { p.e.classList.toggle('left', p.to[0] < p.x); p.x += (p.to[0] - p.x) / d * v; p.y += (p.to[1] - p.y) / d * v; put(p.e, p.x, p.y); } }
    });
    balls.forEach(b => {
      const dx2 = b.x - w.x, dy2 = b.y - w.y, d = Math.hypot(dx2, dy2 * 1.5); if (go && !up && d < b.r + 20) { const k = d || 1; b.vx = dx2 / k * 430 + dx * 120; b.vy = dy2 * 1.5 / k * 300 + dy * 100; pop(330); setTimeout(() => pop(420), 70); }
      const s = Math.hypot(b.vx, b.vy); if (s < 8) { b.vx = b.vy = 0; return; } if (ok(b.x + b.vx * dt, b.y)) b.x += b.vx * dt; else { b.vx *= -.7; pop(260); } if (ok(b.x, b.y + b.vy * dt)) b.y += b.vy * dt; else { b.vy *= -.7; pop(260); } const f = Math.pow(.34, dt); b.vx *= f; b.vy *= f; b.a += b.vx * dt / b.r * 57; put(b.e, b.x, b.y); b.e.firstChild.style.rotate = b.a + 'deg'; b.e.style.setProperty('--hop', (-Math.abs(Math.sin(now / 130)) * Math.min(26, s / 14)).toFixed(1) + 'px');
    });
    if (P.tick) P.tick(dt, now, api);
    if (!busy) { near = null; let best = 92; Object.keys(P.pins).forEach(id => { if (!live(id)) return; const d = Math.hypot(w.x - P.pins[id].at[0], w.y - P.pins[id].at[1]); if (d < best) { best = d; near = id; } }); act.classList.toggle('hidden', !near || !!auto); if (near && act.dataset.to !== near) { act.dataset.to = near; act.textContent = '▸ ' + o.pins[near].n; } Object.keys(o.pins).forEach(id => els[id] && els[id].classList.toggle('near', id === near)); }
    camera(false, dt); edges();
  }

  /* ─── Hands and keys ─── */
  const bye = () => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); el.remove(); window.__stroll = null; }, typing = e => /^(INPUT|TEXTAREA)$/.test(e.target.tagName), panelUp = () => !$('panel').classList.contains('hidden'), nm = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const kd = e => { if (typing(e) || panelUp() || !mark.isConnected) return; const k = nm(e); if (/^(Arrow|[wasd]$)/.test(k)) { keys[k] = 1; e.preventDefault(); el.classList.add('keys'); } else if (k === ' ') { e.preventDefault(); if (!e.repeat) hop(); } else if (k === 'Enter' && near && !busy && !e.repeat) { e.preventDefault(); enter(near); } }, ku = e => { delete keys[nm(e)]; };
  addEventListener('keydown', kd); addEventListener('keyup', ku); act.onclick = () => { if (near && !busy) enter(near); }; flap.onclick = hop;
  const pull = e => { const r = stick.getBoundingClientRect(), m = r.width / 2, x = (e.clientX - r.left - m) / (m * .7), y = (e.clientY - r.top - m) / (m * .7), n = Math.max(1, Math.hypot(x, y)); joy = busy || Math.hypot(x, y) < .16 ? [0, 0] : [x / n, y / n]; stick.firstChild.style.transform = `translate(${x / n * 34}%, ${y / n * 34}%)`; };
  stick.onpointerdown = e => { e.preventDefault(); try { stick.setPointerCapture(e.pointerId); } catch (x) {} pull(e); }; stick.onpointermove = e => { if (joy) pull(e); }; stick.onpointerup = stick.onpointercancel = () => { joy = null; stick.firstChild.style.transform = ''; };
  // Tap the ground: she walks there. Tap her: she flies up.
  view.addEventListener('click', e => {
    if (busy || e.target.closest('button, .taps')) return; const r = view.getBoundingClientRect(), f = r.width / view.clientWidth || 1, x = (e.clientX - r.left) / f / z + cam[0], y = (e.clientY - r.top) / f / z + cam[1];
    if (Math.abs(x - w.x) < 34 && y < w.y + 8 && y > w.y - 100) return hop(); const path = way(x, y); if (path && path.length) { auto = { path }; const d = h('i', { class: 'sdot', style: `left:${x}px;top:${y}px` }); world.append(d); setTimeout(() => d.remove(), 700); }
  });
  const frame = now => { if (!el.isConnected) return; if (!mark.isConnected) return bye(); const top = $('top').getBoundingClientRect().bottom; if (el.dataset.t !== String(Math.round(top))) { el.dataset.t = String(Math.round(top)); el.style.top = top + 4 + 'px'; } const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (!panelUp()) step(dt, now); requestAnimationFrame(frame); };
  el.style.top = $('top').getBoundingClientRect().bottom + 4 + 'px'; el.classList.toggle('big', document.documentElement.classList.contains('phone')); camera(true); requestAnimationFrame(frame);
  // What Butterfly (or somebody) thinks, at the top. The pen can read it, like on the map.
  const talk = (who, text) => { talker = who; const line = h('div', { class: 'line' }, text), pen = h('button', { class: 'mini', onclick: () => { if (spend(CFG.readCost, 'Map line read aloud')) penSays(line, text, false, 1); } }); penLabel(pen, CFG.readCost); hud.replaceChildren(h('div', { class: 'tgoal sgoal' }, faceOf(who), line, pen, h('div', { class: 'sclues' }, ...(o.walk && o.walk.clues || []).map((c, i, all) => h('button', { class: 'sclue noruby' + (c.no ? ' no' : '') + (c.got ? ' got' : '') + (c.fresh ? ' fresh' : ''), 'aria-label': 'A clue', onclick: () => { if (!busy) chat([['bf', c.t]]); } }, c.who ? portrait(c.who) : c.e[0] === '<' ? h('span', { html: c.e }) : c.e))))); };
  const glow = id => { if (els[id]) els[id].classList.add('glowpin'); };
  window.__stroll = { w, ok, way, step, hop, snack, near: () => near, box, enter, busy: () => busy, to: (x, y) => { w.x = x; w.y = y; trail = [[x, y]]; put(me, x, y); pals.forEach((p, i) => { p.x = x - 50 - i * 44; p.y = y + 8; put(p.el, p.x, p.y); }); camera(true); }, pins: P.pins, P, ate: () => ate };
  return { els, goTo, talk, glow };
}
/* She finds the way on by herself. leads.walk = {
     ask,                       what she wants to know: it stays on the screen, with a little picture for every clue she has (list: clue: { e, t, no })
     stalls: { pin: { art, e, no } }  at every stall she can buy a snack (e), or ask for him. no: the answer if he is not there.
     found: [lines],            the right place (thenPin) is a stall like the others. If she ASKS there, she has found him: at any time, with all the clues or with none.
     look: [pins],              other places with something to see (act in the place's own file)
     sign,                      the name over the last place, if it is no secret
     miss: [[lead, line], ...]  a way out (not a secret): what she still wants to do here first } */
function walkHub(L, open) {
  cur.map = L.map; save(); paintTop(); const K = L.walk, pins = {}, n = t => fillNames(t), had = cur.clued || [], got = L.list.filter(x => x.clue && cur.leads[x.id]);
  L.list.forEach(x => { const on = open.includes(x); if (on || cur.leads[x.id]) pins[x.pin] = { n: n(x.t), who: x.who, done: !on, go: on ? () => { cur.leads[x.id] = 1; setAt(L.map, x.pin); playScene(x.go); } : null }; });
  (K.look || []).forEach(id => { pins[id] = { n: K.peek, spot: 1, go: () => {} }; });
  const stall = (x, found) => (api, id) => { const who = '~' + x.art, me = pins[id], buy = () => { if (x.e) { const f = api.pin(id); setTimeout(() => api.snack(f.at[0], f.at[1] - 140, x.e), 250); } return [[who, x.e ? { zh: '好！給你！', en: 'OK! Here you are!' } : { zh: '好！來玩！', en: 'OK! Come and play!' }]]; };
    return [[who, x.e ? { zh: '你好！要買什麼？', en: 'Hello! What would you like?' } : { zh: '你好！要不要玩？', en: 'Hello! Do you want to play?' }], ['bf', { say: [[x.e ? { zh: '我要一份！', en: 'I want one!' } : { zh: '我要玩！', en: 'I want to play!' }, buy], [{ zh: '綠色的人在這裡嗎？', en: 'Is the green man here?' }, () => { me.asked = 1; return found || [[who, x.no]]; }]] }]]; };
  Object.entries(K.stalls || {}).forEach(([id, x]) => { pins[id] = { n: 'Look in here', spot: 1, lines: stall(x), go: () => {} }; });
  const miss = (K.miss || []).find(([id]) => !cur.leads[id]); pins[L.thenPin] = miss ? { n: K.sign, sign: 1, lines: [miss[1]], go: () => {} } : { n: K.sign || K.peek || 'Look in here', sign: !!K.sign, main: !!K.sign, spot: !K.sign, lines: K.at ? stall(K.at, K.found) : K.doubt ? () => [...K.doubt, ['bf', { say: [[K.bye, []], [K.tell, () => { pins[L.thenPin].asked = 1; return K.found; }]] }]] : null, ask: !K.sign, end: 1, go: () => { setAt(L.map, L.thenPin); playScene(L.then); } };
  const clues = K.todo ? L.list.filter(x => x.clue).map(x => Object.assign({ got: !!cur.leads[x.id], fresh: cur.leads[x.id] && !had.includes(x.id) }, x.clue)) : got.map(x => Object.assign({ fresh: !had.includes(x.id) }, x.clue));
  const fresh = got.some(x => !had.includes(x.id)); cur.clued = got.map(x => x.id); save(); if (fresh && !window.__fast) setTimeout(() => tune([76, 81, 88], .09), 500);
  const m = strollMap({ map: L.map, pins, walk: { clues } }); m.talk('bf', miss || !K.sign ? K.ask : K.go || K.ask);
  window.__map = { solve: () => m.goTo(open.length && !(window.__early && !miss) ? open[0].pin : L.thenPin), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go && !pins[id].spot) };
}
