/* The map is how the story moves. There is no other town and no side jobs.

   In a scene's lines:   { map: 'mel', to: 'cheese', ask: 'The cheese shop! Quick!' }  (from: 'airport' if she starts somewhere else)
     she flies Butterfly there herself (drag her, or tap the place), then the lines go on. She can look at other places first (visits.js).
                         { map: 'tw', to: 'hill', ask: 'Where IS he?', wrong: { temple: 'The cat looks at you.' } }
     nobody tells her where: she works it out from the clues. Each wrong place has its own joke and costs nothing (guessStep).
   At a hub:             leads: { map: 'tw', ask, list: [{ id, t, go, pin }], need, then, thenT, thenPin }
     the leads are places and people on the map, not a list of buttons.
   Any time:             the 🗺️ button shows the same map and where she is.

   Every place is drawn on the map (MAP_ART), not an icon. pins say where to tap:
   x, y = the ground in front of it (1200 x 700), n = its sign, w/h = the size of the drawing. */

const MAPS = {
  mel: { title: 'Melbourne', start: 'shop', pins: {
    shop:    { x: 250, y: 236, n: 'The choc shop' }, street: { x: 560, y: 250, n: 'The street' }, cheese: { x: 880, y: 262, n: 'The cheese shop' },
    airport: { x: 1060, y: 470, n: 'The airport' }, park: { x: 560, y: 486, n: 'The park' }, pond: { x: 750, y: 500, n: '' }, marsh: { x: 170, y: 470, n: 'Bacchus Marsh' }, beach: { x: 560, y: 660, n: 'The beach' } } },
  tw: { title: '台灣 Taiwan', start: 'airport', pins: {
    airport: { x: 140, y: 250, n: '機場' }, house: { x: 420, y: 262, n: '外婆家' }, market: { x: 760, y: 250, n: '市場' }, hill: { x: 1050, y: 230, n: '山' },
    mrt: { x: 330, y: 450, n: '捷運' }, park: { x: 590, y: 470, n: '公園' }, agong: { x: 850, y: 462, n: '外公' }, temple: { x: 1070, y: 470, n: '廟' },
    window: { x: 330, y: 205, n: '' }, lesson: { x: 560, y: 205, n: '' }, seven: { x: 200, y: 650, n: '7-Eleven' }, post: { x: 520, y: 655, n: '郵局' }, night: { x: 860, y: 660, n: '夜市' } } },
  stalls: { title: '市場 The market', start: 'gate', pins: {
    gate: { x: 120, y: 600, n: '' }, fish: { x: 230, y: 330, n: '魚' }, flower: { x: 600, y: 330, n: '花' }, cai: { x: 960, y: 330, n: '菜' }, park: { x: 960, y: 610, n: '公園' }, post: { x: 520, y: 610, n: '郵局' } } },
  night: { title: '夜市 The night market', start: 'gate', pins: {
    gate: { x: 120, y: 610, n: '' }, tea: { x: 230, y: 320, n: '珍珠奶茶' }, claw: { x: 600, y: 320, n: '娃娃機' }, tofu: { x: 970, y: 320, n: '臭豆腐' }, crowd: { x: 460, y: 610, n: '' }, yuki: { x: 760, y: 610, n: '' }, note: { x: 1030, y: 610, n: '' } } },
  beach: { title: 'The beach', start: 'gate', pins: {
    gate: { x: 110, y: 640, n: '' }, sea: { x: 330, y: 330, n: '' }, tower: { x: 640, y: 380, n: '' }, flags: { x: 860, y: 400, n: '' }, gulls: { x: 330, y: 620, n: '' }, diary: { x: 560, y: 640, n: '' }, ruby: { x: 800, y: 640, n: '' }, van: { x: 1060, y: 610, n: '' } } }
};
const mapAt = m => (cur.at && cur.at[m]) || MAPS[m].start;
function setAt(m, pin) { cur.at = cur.at || {}; cur.at[m] = pin; cur.map = m; save(); }

/* o: { map, ask, pins: { pinId: { n, who, done, go } }, look, back }
   Every pin with a go is a place she can fly to. */
function drawMap(o) {
  const M = MAPS[o.map], st = $('stage'); st.innerHTML = ''; st.className = 'story storymap' + (o.map === 'night' ? ' dark' : '') + (o.rain ? ' rain' : '');
  // The map keeps its shape (12 x 7, give or take a bit). Behind it, a soft copy fills a taller or wider screen.
  const art = MAP_ART[o.map](o), pic = (fit, cls) => h('div', { class: 'world noruby ' + cls, 'aria-hidden': 'true', html: `<svg viewBox="0 0 1200 700" preserveAspectRatio="${fit}">${art}</svg>` }), bx = h('div', { class: 'mapbox' }, pic('none', ''));
  st.append(pic('xMidYMid slice', 'mapback'), bx);
  const at = (el, p) => { el.style.left = p.x / 12 + '%'; el.style.top = p.y / 7 + '%'; return el; };
  const els = {};
  Object.entries(M.pins).forEach(([id, p]) => {
    const x = o.pins[id]; if (!x) return;
    const b = at(h('button', { class: 'pin' + (x.go ? ' live' : '') + (x.done ? ' done' : '') + (x.main ? ' main' : '') + (x.wants ? ' wants' : '') + (x.tells ? ' wants tells' : ''), 'data-pin': id },
      h('span', { class: 'spot' }), x.who ? h('span', { class: 'pinwho' }, ...[].concat(x.who).map(w => figure(w))) : null, h('span', { class: 'pinsign' }, (x.done ? '✓ ' : '') + (x.n || p.n))), p);
    els[id] = b; bx.append(b);
  });
  const fly = at(h('div', { class: 'mapfly' }, figure('bf')), M.pins[mapAt(o.map)]); bx.append(fly); st.append(h('div', { class: 'where' }, M.title));
  let busy = false;
  const goTo = id => {
    const x = o.pins[id]; if (busy || o.hold && o.hold() || !x || !x.go) return; busy = true;
    const from = M.pins[mapAt(o.map)], to = M.pins[id], ms = window.__fast ? 0 : 500 + Math.hypot(to.x - from.x, to.y - from.y) * 1.3;
    for (let i = 1; i < 9 && ms; i++) { const k = i / 9, d = at(h('i', { class: 'mapdot' }), { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 60 }); d.style.animationDelay = k * ms + 'ms'; bx.append(d); }
    fly.classList.toggle('flip', to.x < from.x); fly.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms cubic-bezier(.3,-.35,.6,1)`; at(fly, to); if (ms) pop(620); if (ms) flySay();
    const land = () => { if (!fly.isConnected) return; st.querySelectorAll('.mapdot').forEach(d => d.remove()); busy = false; x.go(() => { fly.style.transition = 'left .7s, top .7s'; at(fly, from); }, id); };
    ms ? setTimeout(land, ms + 150) : land();
  };
  Object.entries(els).forEach(([id, b]) => { b.onclick = () => goTo(id); });
  if (!o.look) fly.onpointerdown = e => {
    if (busy || o.hold && o.hold()) return; e.preventDefault(); fly.classList.add('lifted'); fly.style.transition = 'none'; let over = null;
    const r = bx.getBoundingClientRect();
    const move = ev => {
      const x = ev.clientX - r.left, y = ev.clientY - r.top; fly.style.left = x + 'px'; fly.style.top = y + 40 + 'px';
      let best = null, d = r.width * .11;
      Object.entries(els).forEach(([id, b]) => { if (!o.pins[id].go) return; const p = M.pins[id], k = Math.hypot(p.x / 1200 * r.width - x, (p.y - 50) / 700 * r.height - y); if (k < d) { d = k; best = id; } });
      if (best !== over) { if (over) els[over].classList.remove('over'); if (best) els[best].classList.add('over'); over = best; }
    };
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); fly.classList.remove('lifted'); if (over) { els[over].classList.remove('over'); goTo(over); } else { fly.style.transition = 'left .3s, top .3s'; at(fly, M.pins[mapAt(o.map)]); } };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };
  return { els, goTo };
}
// Every third flight or so, Butterfly says "Let's go!" in Zoe's voice, if she has one.
let flights = 0;
async function flySay() { if (flights++ % 3 || !(S.myVoice || {}).go) return; const b = await myDB.get('go'); if (b) myPlay(b); }
function mapTalk(who, text, small) {
  talker = who; const t = $('talk'); t.innerHTML = ''; const line = h('div', { class: 'line' }, text);
  const pen = h('button', { class: 'mini', onclick: () => { if (!spend(CFG.readCost, 'Map line read aloud')) return; penSays(line, text, false, 1); } }); penLabel(pen, CFG.readCost);
  t.append(who === '_' ? h('div', { class: 'face' }, '') : faceOf(who), h('div', { class: 'words' }, line, pen, small ? h('div', { class: 'small' }, small) : null), h('div', { class: 'btns' }));
}

/* One place to get to. She reads the line, finds it and flies there. She can look around first, but the pushing gets stronger:
   someone nags, then the place glows, then a trail of dots leads to it, then everything else is shut. */
function mapStep(l, then) {
  if (l.wrong) return guessStep(l, then);
  if (l.from && !(cur.at && cur.at[l.map])) setAt(l.map, l.from);
  cur.map = l.map; save(); paintTop();
  const text = fillNames(l.ask), P = MAPS[l.map].pins, n = roam(), ctx = { ep: EP.id, to: l.to, rain: l.rain }, pins = {}; let open = 0;
  Object.keys(P).forEach(id => {
    if (id === l.to) return pins[id] = { go: () => { if (!n) { track('en:map', true, l.to); earn(2, 'Found the way: ' + l.to); } setAt(l.map, id); setTimeout(then, window.__fast ? 0 : 500); } };
    const v = n < 4 && id !== mapAt(l.map) && newVisit(l.map, id, ctx);
    if (v) { open++; pins[id] = { go: () => goVisit(l.map, id, v, () => { roam(true); mapStep(l, then); }) }; } else if (P[id].n) pins[id] = {};
  });
  const m = drawMap({ map: l.map, pins, rain: l.rain }), push = open ? n : 4;
  if (!n) mapTalk('bf', text, open ? 'Drag Butterfly there. Or look around first.' : 'Drag Butterfly there.');
  else nudge(l.map, l.to, push, text);
  if (push >= 2 && n) glow(m, l.map, l.to, push);
  window.__map = { solve: () => m.goTo(l.to), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go) };
}
// She works out the place from what she has read. A wrong place is a joke, then Butterfly comes back and she can try again.
function guessStep(l, then) {
  cur.map = l.map; save(); paintTop();
  let tries = 0, held = false; const pins = {}, P = MAPS[l.map].pins, ask = fillNames(l.ask), again = fillNames(l.again || l.ask);
  Object.keys(l.wrong).forEach(id => { if (P[id]) pins[id] = { go: back => { tries++; held = true; pop(260); mapTalk('_', fillNames(l.wrong[id])); m.els[id].classList.add('nothere');
    setTimeout(() => { if (!m.els[id].isConnected) return; held = false; back(); const t = $('talk').querySelector('.words'); if (t) t.append(h('div', { class: 'line small' }, tries > 2 ? again : ask)); if (tries > 2) glow(m, l.map, l.to, tries > 4 ? 3 : 2); }, window.__fast ? 0 : 2200); } }; });
  pins[l.to] = { go: () => { track('en:map', !tries, l.to); earn(tries ? 2 : 5, 'Worked it out: ' + l.to); setAt(l.map, l.to); setTimeout(then, window.__fast ? 0 : 500); } };
  const m = drawMap({ map: l.map, pins, rain: l.rain, hold: () => held }); mapTalk('bf', ask);
  window.__map = { solve: () => m.goTo(l.to), visit: id => m.goTo(id), open: () => Object.keys(pins) };
}
const placeName = (map, pin) => MAPS[map].pins[pin].n;
function nudge(map, pin, push, text) {
  const n = placeName(map, pin).replace(/^The /, 'the '), N = n[0].toUpperCase() + n.slice(1), tw = map === 'tw', bao = tw && epState('ep2').done;
  if (push === 1) return mapTalk('bf', 'That was fun! Now, where was I? ' + text);
  if (push === 2) return bao ? mapTalk('bao', '快一點！去' + ({ mrt: '捷運站', hill: '山上' }[pin] || n) + '！') : mapTalk('bf', 'I must not forget! ' + N + '!');
  if (push === 3) return mapTalk(tw ? 'bf' : EP.id === 'ep1' || cur.scene !== 'shop' ? 'cocoa' : 'bf', N + '! ' + N + '! ' + N + '! Follow the dots!');
  mapTalk('bf', 'No more stops. ' + N + '!');
}
// Make one place stand out: it glows and wiggles, and later a trail of dots leads to it.
function glow(m, map, pin, push) {
  const el = m.els[pin]; if (!el) return; el.classList.add('hintpin', 'glowpin'); if (push < 3) return;
  const from = MAPS[map].pins[mapAt(map)], to = MAPS[map].pins[pin];
  for (let i = 1; i < 12; i++) { const k = i / 12, d = h('i', { class: 'mapdot guide' }); d.style.left = (from.x + (to.x - from.x) * k) / 12 + '%'; d.style.top = (from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 60) / 7 + '%'; d.style.animationDelay = i * .12 + 's'; el.parentNode.append(d); }
}
// A hub: every lead is somewhere on the map. On a town map there are other places to look at, too.
function mapHub(L, open, ready) {
  cur.map = L.map; save(); paintTop();
  const pins = {}, take = x => () => { cur.leads[x.id] = 1; setAt(L.map, x.pin); playScene(x.go); }, plain = t => fillNames(t).replace(/^[^\p{L}\p{N}]+/u, '').replace(/[▸🚐]\s*$/u, '').trim();
  L.list.forEach(x => { const isOpen = open.includes(x); if (isOpen || cur.leads[x.id]) pins[x.pin] = { n: plain(x.t), who: x.who, done: !isOpen, go: isOpen ? take(x) : null }; });
  const n = roam(), P = MAPS[L.map].pins, ctx = { ep: EP.id, rain: L.rain }, left = L.list.filter(x => open.includes(x)).length;
  if (ready) { cur.stay = (cur.stay || 0) + 1; pins[L.thenPin] = { n: plain(L.thenT), who: L.thenWho, main: true, go: () => { cur.stay = 0; setAt(L.map, L.thenPin); playScene(L.then); } }; }
  if (n < 4 && open.length) Object.keys(P).forEach(id => {
    if (pins[id] || !P[id].n || id === L.thenPin || id === mapAt(L.map) || L.list.some(x => x.pin === id)) return;
    const v = newVisit(L.map, id, ctx); if (v) pins[id] = { go: () => goVisit(L.map, id, v, () => { roam(true); playScene(cur.scene, cur.line); }) };
  });
  const m = drawMap({ map: L.map, pins, rain: L.rain }), nextUp = plain(L.thenT), dot = /[?!]$/.test(nextUp) ? '' : '.', stay = ready ? cur.stay : 0;
  // Only one place left to go: no pretend choice, just go.
  if (!open.length) { mapTalk('bf', 'Off we go! ' + nextUp + (dot ? '!' : '')); setTimeout(() => m.goTo(L.thenPin), window.__fast ? 0 : 1500); }
  else if (stay === 1) mapTalk('bf', 'You can go on now: ' + nextUp + dot + ' Or look around some more.');
  else if (stay) { mapTalk(L.thenWho || 'bf', (stay === 2 ? 'It is time to go! ' : 'Quick! Before it is too late! ') + nextUp + (dot ? '!' : '')); glow(m, L.map, L.thenPin, stay); }
  else if (n > 1) { mapTalk('bf', n > 2 ? 'No more playing. We have a robber to catch!' : 'Back to work! Who can help us?'); open.forEach(x => glow(m, L.map, x.pin, 2)); }
  else mapTalk('bf', Object.keys(cur.leads).some(k => L.list.some(x => x.id === k)) ? 'Where to next?' : L.ask);
  window.__map = { solve: () => m.goTo(open.length ? open[0].pin : L.thenPin), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go) };
}
// The 🗺️ button: the same map, just to look. It changes nothing.
function lookMap() {
  if (S.mode !== 'story' || !cur || $('stage').classList.contains('storymap')) return;
  closePanel(); if (typeof penStop === 'function') penStop();
  const m = cur.map && MAPS[cur.map] ? cur.map : EP.flag === '🇹🇼' ? 'tw' : 'mel', pins = {};
  Object.keys(MAPS[m].pins).forEach(id => { if (MAPS[m].pins[id].n) pins[id] = {}; });
  const t = $('talk'), kids = [...t.childNodes], st = $('stage'), was = [...st.childNodes], cls = st.className;
  drawMap({ map: m, pins, look: true });
  t.innerHTML = '';
  t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, 'I am here!')), h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => {
    st.innerHTML = ''; st.className = cls; was.forEach(x => st.append(x)); t.innerHTML = ''; kids.forEach(x => t.append(x)); } }, '✕ Close the map')));
}

/* ─── The drawings: little buildings with a front, a side and a roof ─── */
const MAP_ART = (() => {
  const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`, R = (x, y, w, hh, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="${f}"/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const L = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const T = (x, y, t, s, f) => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-weight="700" font-family="Fredoka,'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif">${t}</text>`;
  const at = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sh = (w, d) => E(d / 2, 2, w / 2 + d * .8, 15, 'rgba(40,50,40,.2)');
  // A box: front wall, side wall going back to the right, flat roof.
  const box = (w, hh, d, front, side, top) => sh(w, d) + P(`M${w / 2} 0 L${w / 2 + d} ${-d * .55} V${-hh - d * .55} L${w / 2} ${-hh}Z`, side) + P(`M${-w / 2} ${-hh} L${-w / 2 + d} ${-hh - d * .55} H${w / 2 + d} L${w / 2} ${-hh}Z`, top) + R(-w / 2, -hh, w, hh, front);
  // A house: the same, with a pointed roof.
  const house = (w, hh, d, front, side, roof, roof2) => sh(w, d) + P(`M${w / 2} 0 L${w / 2 + d} ${-d * .55} V${-hh - d * .55} L${w / 2} ${-hh}Z`, side) + R(-w / 2, -hh, w, hh, front) + P(`M${-w / 2} ${-hh} L0 ${-hh - w * .42} L${w / 2} ${-hh}Z`, front) + P(`M0 ${-hh - w * .5} L${d} ${-hh - w * .5 - d * .55} L${w / 2 + d + 12} ${-hh - d * .55 + 6} L${w / 2 + 12} ${-hh + 6}Z`, roof) + L(`M${-w / 2 - 10} ${-hh + 6} L0 ${-hh - w * .46} L${w / 2 + 10} ${-hh + 6}`, roof2 || roof, 11);
  const door = (x, w, hh, f) => R(x - w / 2, -hh, w, hh, f, 5) + C(x + w * .25, -hh / 2, 2.5, '#ffe27a'), win = (x, y, w, hh) => R(x, y, w, hh, '#fff8ea', 4) + R(x + 4, y + 4, w - 8, hh - 8, '#bfe4f6', 2);
  const awning = (w, y, a, b) => many(6, i => P(`M${-w / 2 + i * w / 6} ${y} h${w / 6} l4 26 a${w / 12} 10 0 0 1 ${-w / 6} 0Z`, i % 2 ? b : a));
  const sign = (y, w, t, f, ink = '#fff', s = 22) => R(-w / 2, y - 26, w, 34, f, 8) + T(0, y - 1, t, s, ink);
  const tree = (x, y, s = 1, f = '#6fb35c') => at(x, y, E(4, 2, 34, 8, 'rgba(40,60,30,.2)') + R(-5, -40, 10, 42, '#8d6545', 4) + C(0, -62, 30, f) + C(-20, -46, 20, f) + C(22, -48, 21, f) + C(-8, -70, 13, 'rgba(255,255,255,.22)'), s);
  const palm = (x, y, s = 1) => at(x, y, E(4, 2, 26, 7, 'rgba(40,60,30,.2)') + L('M0 0 Q4 -50 12 -92', '#a9805a', 10) + [[-46, -82], [-34, -118], [10, -132], [56, -116], [66, -80]].map(q => L(`M12 -92 Q${(12 + q[0]) / 2} ${q[1] - 16} ${q[0]} ${q[1]}`, '#5aa552', 12)).join(''), s);
  const road = (d, c = '#e9ddc4') => L(d, 'rgba(90,80,60,.18)', 50) + L(d, c, 42) + L(d, '#fff', 3, 'stroke-dasharray="16 18" opacity=".8"');
  const land = (a, b) => R(0, 0, 1200, 700, a) + many(26, i => E((i * 263) % 1200, (i * 151) % 700, 70 + i % 4 * 24, 30 + i % 3 * 8, b));
  const hill = (x, y, s, a, b) => at(x, y, P('M-190 0 Q-120 -150 0 -160 Q130 -150 200 0Z', a) + P('M-190 0 Q-130 -120 -20 -156 Q-70 -80 -60 0Z', b), s);
  const plane = (x, y, s) => at(x, y, E(0, 34, 110, 9, 'rgba(0,0,0,.14)') + P('M-100 0 Q-96 -18 -60 -18 H70 Q104 -14 108 4 Q104 18 60 18 H-70 Q-98 18 -100 0Z', '#fff') + P('M-96 -8 L-116 -48 H-92 L-60 -14Z', '#e5484d') + P('M-10 8 L-46 44 H-18 L34 8Z', '#c9d4e2') + many(6, i => C(-48 + i * 20, -4, 5, '#7fc0e8')), s);
  const airport = (t) => box(200, 70, 60, '#e6eef5', '#b9c8d8', '#f7fafc') + many(4, i => R(-90 + i * 47, -54, 38, 40, '#8fcbea', 4)) + at(70, -96, R(-10, -50, 20, 80, '#cfd9e4') + P('M-24 -76 H24 L18 -48 H-18Z', '#5b8fb9')) + T(-20, -80, t, 20, '#2c3e66') + plane(-30, 40, .7);
  const stall = (t, a, crates, w = 200) => sh(w, 40) + R(-w / 2, -44, w, 44, '#b9824f', 5) + P(`M${w / 2} -44 l36 -20 v44 l-36 20Z`, '#8d6545') + many(3, i => many(5, k => C(-w / 2 + 16 + i * w / 3 + k * w / 17, -48 - (k % 2) * 6, 10, crates[i]))) + R(-w / 2 + 4, -130, 8, 90, '#8d6545') + R(w / 2 - 12, -130, 8, 90, '#8d6545') + P(`M${-w / 2 - 12} -128 L${-w / 2 + 24} -164 H${w / 2 + 40} L${w / 2 + 12} -128Z`, a) + awning(w + 24, -130, a, '#fff8ea') + sign(-168, Math.max(70, t.length * 34 + 16), t, '#fff', a, 28);
  const post = () => box(110, 74, 40, '#e8f3ea', '#b6cfbb', '#f6fbf6') + R(-55, -74, 110, 22, '#2f8f5b') + T(0, -57, '郵局', 18, '#fff') + door(-20, 28, 40, '#2f8f5b') + win(8, -42, 36, 28) + at(86, 4, R(-13, -44, 26, 40, '#3f9b6b', 8) + R(-8, -32, 16, 4, '#fff') + R(-3, -6, 6, 10, '#555')) + at(118, 8, R(-13, -44, 26, 40, '#e5484d', 8) + R(-8, -32, 16, 4, '#fff') + R(-3, -6, 6, 10, '#555'));
  const pavilion = () => E(20, 4, 120, 18, 'rgba(40,60,30,.18)') + R(-52, -64, 8, 64, '#a83232') + R(44, -64, 8, 64, '#a83232') + P('M-86 -60 Q-20 -76 0 -116 Q20 -76 86 -60 Q40 -52 0 -54 Q-40 -52 -86 -60Z', '#3f8f7a') + C(0, -118, 7, '#ffd45e');
  const ice = () => E(20, 2, 120, 12, 'rgba(90,60,20,.22)') + R(-90, -110, 140, 96, '#fff6f0', 12) + P('M48 -84 H78 Q98 -64 100 -34 V-14 H48Z', '#8bc974') + R(-78, -90, 84, 40, '#6cb04e', 6) + awning(150, -112, '#4f9d49', '#fff') + C(-56, -12, 16, '#4a4552') + C(66, -12, 16, '#4a4552') + at(-20, -112, P('M-14 0 L0 34 L14 0Z', '#e8b06a') + C(0, -10, 19, '#7cc36a') + C(-12, -18, 9, '#6cb04e') + C(12, -18, 9, '#6cb04e'));
  const crowd = (x, y, cols) => at(x, y, cols.map((c, i) => at(i * 34, (i % 2) * 8, E(0, 2, 17, 5, 'rgba(0,0,0,.25)') + P('M-15 0 Q-16 -36 0 -38 Q16 -36 15 0Z', c) + C(0, -50, 14, '#f3cda9') + P('M-14 -52 Q-12 -68 0 -67 Q13 -68 14 -52 Q0 -60 -14 -52Z', '#3a2a2a'))).join(''));
  const lantern = (x, y) => L(`M${x} ${y - 26} v10`, '#a8433c', 3) + C(x, y, 26, 'rgba(255,190,90,.22)') + E(x, y, 15, 17, '#ef5a4a') + R(x - 8, y - 20, 16, 5, '#ffd45e') + R(x - 8, y + 15, 16, 5, '#ffd45e');
  const rain = o => o.rain ? R(0, 0, 1200, 700, 'rgba(70,90,120,.3)') + many(70, i => L(`M${(i * 173) % 1240} ${(i * 97) % 700} l-16 34`, 'rgba(255,255,255,.55)', 3)) : '';
  return {
    mel: o => land('#a9d88c', '#b7e09c') + P('M0 610 Q300 560 600 596 T1200 570 V700 H0Z', '#f3dfae') + P('M0 660 Q300 620 620 668 T1200 630 V700 H0Z', '#6fbfe6') + L('M1210 340 Q900 310 760 350 T420 372 T-10 330', '#8ecdec', 40)
      + hill(250, 262, .95, '#8fc974', '#a4d98a') + hill(60, 420, .7, '#c9cf86', '#d8dc9c')
      + road('M250 250 Q420 300 560 268 T880 280 Q1010 300 1060 480') + road('M560 268 Q600 380 610 490 T560 660') + road('M610 490 Q400 520 170 486') + road('M610 490 Q840 520 1060 486')
      + at(250, 222, house(120, 66, 46, '#fdeedd', '#dcc0a0', '#7b4a30', '#5f3825') + sign(-52, 90, 'CHOC', '#7b4a30') + door(-28, 26, 40, '#e5484d') + win(4, -38, 44, 28))
      + at(500, 236, house(74, 70, 34, '#e9c0a4', '#c99b80', '#8a5a4c') + door(0, 22, 38, '#3d76b5') + win(-28, -62, 18, 20) + win(10, -62, 18, 20)) + at(596, 236, house(74, 70, 34, '#d5dcc0', '#b0b996', '#6d7a86') + door(0, 22, 38, '#e0892f') + win(-28, -62, 18, 20) + win(10, -62, 18, 20))
      + at(880, 246, box(140, 76, 50, '#fff2c4', '#dcc27a', '#fff9e0') + awning(150, -56, '#f2b63d', '#fff') + door(-34, 28, 40, '#c98d4b') + win(2, -42, 50, 30) + at(10, -92, P('M-52 0 L52 0 V-22 L-20 -58 Q-54 -40 -52 0Z', '#f7c844') + C(-22, -20, 8, '#e0a92e') + C(16, -12, 6, '#e0a92e') + C(2, -30, 5, '#e0a92e')))
      + at(1060, 452, airport('Airport')) + E(690, 470, 78, 24, '#7fc6e6') + E(690, 466, 60, 15, '#a5daf0') + tree(520, 450, 1.05) + tree(480, 486, .8, '#8bc974') + tree(780, 440, 1) + at(560, 470, R(-36, -20, 72, 8, '#b9824f', 3) + R(-36, -34, 72, 7, '#b9824f', 3) + R(-30, -14, 6, 16, '#7a5a40') + R(24, -14, 6, 16, '#7a5a40'))
      + at(170, 456, house(96, 50, 40, '#fff3dc', '#d8c4a0', '#c8463a') + door(0, 24, 36, '#7a5a40') + win(-38, -40, 20, 20)) + at(290, 452, L('M-16 0 L0 -96 L16 0', '#9aa4ae', 5) + many(8, i => `<g transform="rotate(${i * 45} 0 -96)">` + P('M-5 -100 L-9 -132 H9 L5 -100Z', '#dfe6ec') + '</g>') + C(0, -96, 6, '#e5484d')) + tree(70, 500, .75, '#7cb85e') + tree(110, 528, .7, '#7cb85e') + tree(240, 530, .72, '#7cb85e')
      + many(5, i => at(380 + i * 46, 640, house(30, 30, 12, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8'][i], '#c9b58c', '#fff', '#fff'))) + at(700, 652, L('M0 0 L12 -74', '#8d6545', 6) + P('M-46 -58 Q0 -118 70 -72 Q12 -80 -46 -58Z', '#ff8f6b')) + tree(380, 180, .8) + tree(1010, 160, .95) + tree(1120, 210, .8, '#8bc974') + tree(740, 150, .75) + many(3, i => at(70 + i * 70, 40, tree(0, 0, .5))) + rain(o),
    tw: o => land('#9fd6a0', '#aee0ab') + P('M0 0 H1200 V70 Q1000 130 800 80 T400 90 T0 70Z', '#86bfa0') + P('M0 0 Q30 350 0 700 H-10 V0Z', '#6fbfe6') + P('M0 40 Q64 200 30 360 T46 700 H0Z', '#7cc9ea')
      + hill(1050, 236, 1, '#6fae78', '#86c18c') + hill(900, 130, .55, '#7bb786', '#90c79a')
      + road('M140 270 Q280 300 420 280 T760 270 Q900 290 1050 250') + road('M420 280 Q470 400 330 470 T200 670') + road('M330 470 Q600 510 850 478 T1070 486') + road('M200 670 Q400 640 520 672 T860 672 Q1000 640 1070 486')
      + at(160, 232, airport('機場'), .78)
      + at(420, 246, house(118, 62, 48, '#fdebd6', '#dcbf9c', '#c8463a', '#a8352c') + door(-26, 28, 42, '#a83232') + win(8, -44, 42, 28) + R(-46, -58, 8, 30, '#e5484d') + R(-12, -58, 8, 30, '#e5484d'))
      + at(760, 236, stall('市場', '#e0892f', ['#7cc36a', '#ff9d5c', '#f59ab8'], 170))
      + at(520, 640, post(), 1) + at(590, 456, pavilion()) + tree(500, 440, .9, '#5fa565') + tree(690, 452, .8, '#77ba72') + palm(700, 400, .7)
      + at(850, 446, house(94, 60, 40, '#e6e0d2', '#bfb59e', '#5f8f8a', '#48736f') + door(-22, 24, 38, '#7a5a40') + win(4, -42, 34, 28) + L('M8 -40 L34 -16 M34 -40 L8 -16', '#e0c58a', 4)) + tree(930, 380, .85, '#5fa565')
      + at(1070, 452, sh(150, 40) + R(-70, -56, 140, 56, '#c8463a') + R(-16, -44, 32, 44, '#7a2a24') + many(4, i => R(-66 + i * 40, -56, 9, 56, '#a83232')) + P('M-100 -50 Q-70 -66 -60 -86 H60 Q70 -66 100 -50 Q60 -58 0 -58 T-100 -50Z', '#e8a33d') + P('M-66 -84 Q-44 -94 -36 -108 H36 Q44 -94 66 -84 Z', '#d98a2b') + C(0, -114, 7, '#58a86a'))
      + at(200, 634, box(150, 66, 46, '#f7fbf8', '#cfdcd4', '#fff') + R(-75, -66, 150, 8, '#e0892f') + R(-75, -58, 150, 7, '#e5484d') + R(-75, -51, 150, 8, '#3f9b6b') + R(-62, -38, 70, 38, '#a9dcf0', 3) + R(18, -38, 40, 38, '#8fcbea', 3) + sign(-74, 44, '7', '#e5484d'))
      + at(330, 432, box(120, 56, 44, '#dbe6f0', '#a9bccf', '#f2f7fb') + R(-44, -40, 70, 40, '#3b4a66', 4) + many(4, i => R(-40, -10 + i * -9, 62, 4, '#7f93b3')) + sign(-62, 84, '捷運', '#3d76b5'))
      + at(860, 644, P('M-120 0 Q-120 -30 0 -34 Q130 -30 140 0Z', '#4b3a6b') + R(-104, -110, 14, 108, '#c8463a') + R(92, -110, 14, 108, '#c8463a') + R(-116, -128, 234, 34, '#e5484d', 8) + T(0, -102, '夜市', 28, '#ffe27a') + lantern(-60, -66) + lantern(0, -60) + lantern(60, -66)) + palm(1010, 640, .9) + palm(1130, 640, 1.1) + palm(60, 520, .7) + tree(620, 180, .8, '#5fa565') + tree(560, 160, .7, '#77ba72') + many(4, i => tree(400 + i * 60, 560 + (i % 2) * 14, .55, '#77ba72')) + rain(o),
    stalls: o => land('#e6d2ac', '#efdfbf') + R(0, 0, 1200, 120, '#cfe6da') + many(8, i => at(80 + i * 150, 126, box(120, 84 + i % 3 * 14, 26, ['#ead9bd', '#d8e4dc', '#f1d2bd', '#dcd7ec'][i % 4], '#bfae90', '#f7efdf') + win(-44, -74, 32, 26) + win(10, -74, 32, 26))) + road('M-20 430 H1220', '#d8bfa0') + road('M600 430 Q560 520 520 640', '#d8bfa0') + road('M900 430 Q960 520 960 640', '#d8bfa0')
      + at(230, 312, stall('魚', '#3d76b5', ['#9fc6e8', '#f2a0a0', '#b8d3e8'], 230), 1.1) + at(600, 312, stall('花', '#d8559a', ['#f59ab8', '#ffd45e', '#b58ae0'], 230), 1.1) + at(960, 312, stall('菜', '#4f9d49', ['#7cc36a', '#ff9d5c', '#8a5bb0'], 230), 1.1)
      + P('M800 700 Q820 560 960 556 Q1130 552 1200 590 V700Z', '#9fd889') + at(1000, 590, pavilion(), .9) + tree(1120, 610, .95) + tree(850, 640, .8, '#5fa565') + at(500, 590, post(), 1),
    night: o => R(0, 0, 1200, 700, '#40336b') + many(26, i => E((i * 263) % 1200, 200 + (i * 151) % 500, 90, 34, 'rgba(255,200,120,.07)')) + many(10, i => at(60 + i * 125, 126, R(-46, -70 - i % 3 * 24, 92, 120 + i % 3 * 24, i % 2 ? '#2d2450' : '#352a5c') + many(6, k => R(-34 + (k % 3) * 26, -56 + Math.floor(k / 3) * 30, 14, 16, (i + k) % 3 ? '#ffd98a' : '#554880', 2)))) + road('M-20 430 H1220', '#5c4c8a') + road('M120 430 Q200 540 460 620 T1220 620', '#5c4c8a')
      + L('M-10 150 Q300 200 600 156 T1210 150', '#7a4a52', 4) + [90, 330, 480, 720, 860, 1130].map((x, i) => lantern(x, 196 + (i % 2) * 8)).join('')
      + at(230, 312, stall('奶茶', '#3f9b8a', ['#e2aa78', '#7a4a30', '#f59ab8'], 220), 1.05) + at(600, 316, box(230, 130, 50, '#f59ac2', '#c06a95', '#ffd0e4') + many(3, i => R(-104 + i * 72, -100, 62, 60, '#e3f6fb', 6) + L(`M${-73 + i * 72} -100 v20 m-10 10 q0 -10 10 -10 q10 0 10 10`, '#7a8494', 4) + many(4, k => C(-94 + i * 72 + k * 14, -48, 9, ['#ffd45e', '#7fc6e6', '#f2a0a0', '#8bc974'][k]))) + sign(-134, 130, '娃娃機', '#8a3f9b')) + at(970, 312, stall('臭豆腐', '#d9403c', ['#c98d4b', '#b57a3a', '#c98d4b'], 230), 1.05) + L('M940 130 q-14 -16 0 -32 t0 -32 M990 130 q-14 -16 0 -32 t0 -32', '#b9c97a', 6, 'opacity=".8"')
      + crowd(340, 580, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8', '#8a5bb0']) + at(600, 590, R(-4, -90, 8, 92, '#8d6545') + R(-34, -112, 68, 74, '#f3e0b5', 3) + T(0, -92, 'WANTED', 13, '#3b2a3d') + C(0, -64, 15, '#4f9d49')) + at(1030, 596, E(4, 6, 46, 9, 'rgba(0,0,0,.25)') + P('M-40 -4 L-8 -14 L-4 4 L-34 12Z', '#fff8ea') + P('M4 -16 L38 -8 L34 10 L2 2Z', '#fff3d6') + P('M-12 10 L18 8 L22 22 L-10 24Z', '#fff8ea') + C(20, -4, 6, '#4f9d49')),
    beach: o => R(0, 0, 1200, 120, '#bfe6fb') + R(0, 100, 1200, 240, '#5db7e4') + many(12, i => L(`M${(i * 207) % 1150} ${140 + (i % 4) * 44} q18 -12 36 0 t36 0`, '#a5dcf4', 5)) + P('M0 320 Q200 280 420 326 T820 330 T1200 300 V700 H0Z', '#fff', 'opacity=".75"') + P('M0 340 Q200 300 420 346 T820 350 T1200 322 V700 H0Z', '#f6e0ad') + many(24, i => E((i * 263) % 1200, 400 + (i * 97) % 300, 60, 12, '#f0d598'))
      + at(560, 90, P('M-60 0 L0 -70 V0Z M6 0 V-56 L44 0Z', '#fff') + P('M-70 6 H60 L44 26 H-52Z', '#e5575d'))
      + at(640, 372, sh(90, 30) + L('M-34 0 L-22 -92 M34 0 L22 -92 M-30 -34 H30 M-26 -64 H26', '#e8eef2', 8) + box(74, 40, 26, '#fff', '#d5dde2', '#fff').replace(/<ellipse[^>]*>/, '').replace(/^/, '<g transform="translate(0 -90)">') + '</g>' + P('M-48 -128 L-20 -152 H60 L42 -128Z', '#e5484d'))
      + [800, 930].map(x => at(x, 392, R(-3, -86, 6, 88, '#8d6545') + R(3, -86, 44, 17, '#e5484d') + R(3, -69, 44, 17, '#ffd45e'))).join('') + at(1060, 588, ice(), 1.25) + L('M930 610 h60', '#caa35a', 4, 'stroke-dasharray="4 12"') + many(5, i => at(80 + i * 44, 420, house(30, 34, 12, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8'][i], '#c9b58c', '#fff', '#fff')))
      + [[250, 590], [400, 600], [300, 650], [370, 640]].map(q => at(q[0], q[1], E(0, 2, 16, 4, 'rgba(120,90,40,.3)') + E(0, -12, 17, 10, '#fff') + C(14, -22, 7, '#fff') + P('M20 -23 l10 3 l-10 3Z', '#f08a3c') + P('M-14 -14 q10 -8 20 0 q-10 6 -20 0Z', '#b7c2cc'))).join('') + at(700, 620, L('M0 0 L10 -84', '#8d6545', 6) + P('M-52 -66 Q0 -130 72 -78 Q12 -88 -52 -66Z', '#ff8f6b'))
  };
})();
