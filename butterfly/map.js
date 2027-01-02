/* The map is how the story moves. There is no other town and no side jobs.

   In a scene's lines:   { map: 'mel', to: 'cheese', ask: 'The cheese shop! Quick!' }  (from: 'airport' if she starts somewhere else)
     she flies Butterfly there herself (drag her, or tap the place), then the lines go on. She can look at other places first (visits.js).
                         { map: 'tw', to: 'hill', ask: 'Where IS he?', wrong: { temple: 'The cat looks at you.' } }
     nobody tells her where: she works it out from the clues. Each wrong place has its own joke and costs nothing (guessStep).
   At a hub:             leads: { map: 'tw', ask, list: [{ id, t, go, pin }], need, then, thenT, thenPin }
     the leads are places and people on the map, not a list of buttons. With walk: { ... } she walks around in it (stroll.js: walkHub).
   Any time:             the 🗺️ button shows the same map and where she is.

   Every place is drawn on the map (MAP_ART), not an icon. pins say where to tap:
   x, y = the ground in front of it (1200 x 700), n = its sign, w/h = the size of the drawing. */

const MAPS = {
  mel: { title: 'Melbourne', start: 'shop', pins: {
    shop:    { x: 250, y: 236, n: 'The choc shop' }, street: { x: 560, y: 250, n: 'The street' }, cheese: { x: 880, y: 262, n: 'The cheese shop' },
    airport: { x: 1060, y: 470, n: 'Airport' }, park: { x: 560, y: 486, n: 'The park' }, pond: { x: 750, y: 500, n: '' }, marsh: { x: 170, y: 470, n: 'Bacchus Marsh' }, beach: { x: 560, y: 660, n: 'St Kilda' } } },
  tw: { title: '台灣 Taiwan', start: 'airport', pins: {
    airport: { x: 140, y: 250, n: '機場' }, house: { x: 420, y: 262, n: '外婆家' }, market: { x: 760, y: 250, n: '市場' }, hill: { x: 1050, y: 230, n: '山' },
    mrt: { x: 330, y: 450, n: '捷運' }, park: { x: 590, y: 470, n: '公園' }, agong: { x: 850, y: 462, n: '外公' }, temple: { x: 1070, y: 470, n: '廟' },
    window: { x: 330, y: 205, n: '' }, lesson: { x: 560, y: 205, n: '' }, seven: { x: 200, y: 650, n: '7-Eleven' }, post: { x: 520, y: 655, n: '郵局' }, night: { x: 860, y: 660, n: '夜市' } } },
  stalls: { title: '市場 The market', start: 'gate', pins: {
    gate: { x: 120, y: 600, n: '' }, fish: { x: 230, y: 330, n: '魚' }, flower: { x: 600, y: 330, n: '花' }, cai: { x: 960, y: 330, n: '菜' }, park: { x: 960, y: 610, n: '公園' }, post: { x: 520, y: 610, n: '郵局' } } },
  night: { title: '夜市 The night market', start: 'gate', pins: {
    gate: { x: 120, y: 610, n: '' }, tea: { x: 230, y: 320, n: '珍珠奶茶' }, claw: { x: 600, y: 320, n: '娃娃機' }, tofu: { x: 970, y: 320, n: '臭豆腐' }, crowd: { x: 460, y: 610, n: '' }, yuki: { x: 760, y: 610, n: '' }, note: { x: 1030, y: 610, n: '' } } },
  beach: { title: 'St Kilda Beach', start: 'gate', pins: {
    gate: { x: 110, y: 640, n: '' }, sea: { x: 330, y: 330, n: '' }, tower: { x: 640, y: 380, n: '' }, flags: { x: 860, y: 400, n: '' }, gulls: { x: 330, y: 620, n: '' }, diary: { x: 560, y: 640, n: '' }, ruby: { x: 800, y: 640, n: '' }, van: { x: 1060, y: 610, n: '' } } }
};
/* Things to see that are not places to go: tap one for its name. [x, y of the middle, w, h, its name, its name in Chinese] */
const LANDMARKS = {
  mel: [[738, 190, 140, 120, 'Flinders Street Station'], [1092, 140, 160, 160, 'The city'], [866, 410, 170, 90, 'The MCG'], [414, 390, 60, 130, 'The Arts Centre'], [350, 545, 60, 60, 'The Big Apple'], [110, 565, 130, 50, 'Sheep'], [958, 525, 90, 60, 'Kangaroos'], [842, 560, 120, 100, 'Luna Park'], [1085, 648, 160, 80, 'The pier'], [966, 634, 60, 40, 'Little penguins'], [130, 650, 130, 70, 'The Twelve Apostles'], [452, 78, 70, 90, 'A hot air balloon'], [960, 74, 60, 80, 'A hot air balloon'], [294, 400, 70, 110, 'A windmill'], [228, 108, 80, 60, 'Grapes'], [300, 630, 50, 40, 'A sandcastle'], [694, 470, 80, 24, 'Ducks']],
  tw: [[610, 140, 70, 200, 'Taipei 101', '台北一〇一'], [396, 585, 120, 90, 'Sanxia Old Street', '三峽老街'], [338, 52, 60, 60, 'The Queen\'s Head', '女王頭'], [140, 445, 210, 90, 'Rice', '稻田'], [150, 522, 80, 50, 'A water buffalo', '水牛'], [970, 40, 110, 70, 'Sky lanterns', '天燈'], [1146, 48, 60, 70, 'A sky lantern', '天燈'], [1040, 150, 180, 110, 'Tea', '茶園'], [700, 318, 900, 34, 'The very fast train', '高鐵'], [30, 300, 60, 60, 'A boat', '船'], [24, 555, 50, 60, 'A boat', '船'], [1160, 420, 60, 110, 'A tall, thin temple', '塔'], [700, 80, 70, 50, 'A hot bath from the hot ground', '溫泉'], [212, 94, 80, 50, 'A boat that looks for squid', '魷魚船']]
};
function nameLandmark(st, bx, q, e) {
  st.querySelectorAll('.maptag').forEach(x => x.remove()); const t = h('div', { class: 'maptag' }, q[5] ? h('span', { class: 'cjk', html: rubyHTML(q[5]) }) : null, h('span', { class: q[5] ? 'small' : '' }, q[4]));
  const r = bx.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100; t.style.left = Math.max(14, Math.min(86, x)) + '%'; const top = (q[1] - q[3] / 2) / 7; if (top < 18) t.classList.add('under'); t.style.top = (top < 18 ? Math.min(top + 10, (q[1] + q[3] / 2) / 7) : top) + '%'; bx.append(t); pop(700); setTimeout(() => t.remove(), 3200);
}
const mapAt = m => (cur.at && cur.at[m]) || MAPS[m].start;
function setAt(m, pin) { cur.at = cur.at || {}; cur.at[m] = pin; cur.map = m; save(); }

/* o: { map, ask, pins: { pinId: { n, who, done, go } }, look, back }
   Every pin with a go is a place she can fly to. */
function drawMap(o) {
  const M = MAPS[o.map], st = $('stage'); st.innerHTML = ''; st.className = 'story storymap' + (o.map === 'night' ? ' dark' : '') + (o.rain ? ' rain' : '');
  // The map keeps its shape (12 x 7, give or take a bit). Behind it, a soft copy fills a taller or wider screen.
  const art = MAP_ART[o.map](o), still = art.replace(/<animateMotion[^>]*>/g, ''), pic = (fit, cls) => h('div', { class: 'world noruby ' + cls, 'aria-hidden': 'true', html: `<svg viewBox="0 0 1200 700" preserveAspectRatio="${fit}">${cls ? still : art}</svg>` }), bx = h('div', { class: 'mapbox' }, pic('none', ''));
  st.append(pic('xMidYMid slice', 'mapback'), bx);
  const at = (el, p) => { el.style.left = p.x / 12 + '%'; el.style.top = p.y / 7 + '%'; return el; };
  (LANDMARKS[o.map] || []).forEach(q => { const b = at(h('button', { class: 'landmark', 'aria-label': q[4], onclick: e => nameLandmark(st, bx, q, e) }), { x: q[0], y: q[1] }); b.style.width = q[2] / 12 + '%'; b.style.height = q[3] / 7 + '%'; bx.append(b); });
  const els = {};
  Object.entries(M.pins).forEach(([id, p]) => {
    const x = o.pins[id]; if (!x) return;
    const b = at(h('button', { class: 'pin' + (x.go ? ' live' : '') + (x.done ? ' done' : '') + (x.main ? ' main' : '') + (x.wants ? ' wants' : '') + (x.tells ? ' wants tells' : '') + (x.jobs ? ' wants jobs' : ''), 'data-pin': id },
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
    if (id === l.to) return pins[id] = { go: () => { if (!n) { track('en:map', true, l.to); if (!oldNews()) earn(2, 'Found the way: ' + l.to); } setAt(l.map, id); setTimeout(then, window.__fast ? 0 : 500); } };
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
  pins[l.to] = { go: () => { track('en:map', !tries, l.to); if (!oldNews()) earn(tries ? 2 : 5, 'Worked it out: ' + l.to); setAt(l.map, l.to); setTimeout(then, window.__fast ? 0 : 500); } };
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
  if (L.walk) return walkHub(L, open);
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
const MAP_KIT = {};   // the drawings, for the flight map too (flymaps.js)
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
  /* ---------- Real places, and things that move ---------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (path, sec, a, late = 0) => calm ? '' : `<g>${a}<animateMotion path="${path}" dur="${sec}s" begin="${-late}s" repeatCount="indefinite"/></g>`;
  const bob = (a, late = 0) => `<g class="mapbob" style="animation-delay:${-late}s">${a}</g>`;
  const flinders = () => sh(150, 30) + R(-76, -50, 152, 50, '#f0c263') + R(-76, -56, 152, 8, '#d79f43') + many(9, i => R(-70 + i * 17, -44, 9, 14, '#8a5a35', 3)) + P('M-26 0 V-26 A26 26 0 0 1 26 -26 V0Z', '#7a4a2a') + P('M-19 0 V-26 A19 19 0 0 1 19 -26 V0Z', '#ffe9b0') + many(5, i => L(`M0 -22 L${-18 + i * 9} -40`, '#7a4a2a', 1.6)) + many(5, i => C(-14 + i * 7, -53, 3.2, '#fff')) + R(-22, -78, 44, 24, '#e6b04f') + P('M-24 -76 A24 26 0 0 1 24 -76Z', '#6f9f86') + R(-4, -116, 8, 18, '#e6b04f') + P('M-6 -114 L0 -128 L6 -114Z', '#6f9f86') + [-66, 66].map(x => R(x - 10, -74, 20, 24, '#e6b04f') + P(`M${x - 12} -72 A12 13 0 0 1 ${x + 12} -72Z`, '#6f9f86')).join('');
  const city = () => sh(150, 20) + [[-70, 84, 30, '#a9c1d6'], [-38, 118, 28, '#8fb0cc'], [36, 100, 32, '#b7cadb'], [68, 70, 26, '#9db8cf']].map(q => R(q[0], -q[1], q[2], q[1], q[3], 3) + many(Math.floor(q[1] / 15), k => R(q[0] + 5, -q[1] + 8 + k * 14, q[2] - 10, 5, '#e8f3fa', 1))).join('') + P('M-8 0 V-158 L10 -170 H32 V0Z', '#3f6f9f') + P('M-8 -132 V-158 L10 -170 H32 V-140Z', '#ffcf4a') + many(8, k => R(-3, -124 + k * 15, 30, 5, '#8fc0e0', 1)) + R(28, -110, 4, 70, '#e5484d');
  const mcg = () => E(10, 8, 104, 34, 'rgba(40,50,40,.2)') + [-78, -34, 34, 78].map(x => R(x - 2.5, -86, 5, 62, '#8a94a6') + R(x - 13, -96, 26, 13, '#e8eef5', 2) + many(3, i => C(x - 7 + i * 7, -89.5, 2.4, '#ffe27a'))).join('') + E(0, -8, 98, 36, '#b9c3cf') + E(0, -14, 98, 34, '#dfe6ed') + E(0, -13, 78, 25, '#7d8b99') + E(0, -11, 66, 19, '#6cb85a') + E(0, -11, 32, 9, '#80c86c') + R(-5, -12, 10, 3, '#f0dca8') + [[-60, 0], [54, 0]].map(q => many(4, i => R(q[0] + i * 3.4 - 4, -24, 1.6, i === 1 || i === 2 ? 15 : 10, '#fff'))).join('');
  const spire = () => sh(56, 14) + P('M-30 0 Q-22 -34 0 -40 Q22 -34 30 0Z', '#e9eef4') + L('M-24 -4 L0 -128 L24 -4 M-16 -44 H16 M-10 -76 H10 M-16 -44 L10 -76 M16 -44 L-10 -76 M-10 -76 L4 -104 M10 -76 L-4 -104', '#b9c6d4', 3) + L('M0 -128 V-150', '#f2b63d', 3);
  const luna = () => sh(120, 14) + R(-66, -82, 24, 82, '#f3c04b', 3) + R(42, -82, 24, 82, '#f3c04b', 3) + [-54, 54].map(x => P(`M${x - 16} -80 L${x} -112 L${x + 16} -80Z`, '#e5484d') + C(x, -114, 4, '#ffe27a')).join('') + C(0, -46, 46, '#fbd9a5') + P('M-44 -60 Q-52 -100 0 -98 Q52 -100 44 -60 Q22 -84 0 -78 Q-22 -84 -44 -60Z', '#e0622f') + [-17, 17].map(x => E(x, -58, 11, 12, '#fff') + C(x, -56, 5.5, '#2f6fb0') + C(x, -56, 2.5, '#222')).join('') + C(0, -43, 5, '#e5868a') + P('M-32 -34 Q0 -22 32 -34 Q30 0 22 2 H-22 Q-30 0 -32 -34Z', '#7a2430') + P('M-28 -33 Q0 -22 28 -33 L26 -24 Q0 -14 -26 -24Z', '#fff');
  const bigapple = () => sh(56, 10) + C(-12, -30, 26, '#e5484d') + C(12, -30, 26, '#e5484d') + P('M-34 -20 Q-20 2 0 0 Q20 2 34 -20Z', '#e5484d') + E(-17, -40, 7, 11, 'rgba(255,255,255,.45)') + L('M0 -52 Q0 -64 7 -70', '#7a5a40', 5) + P('M5 -62 Q22 -76 34 -62 Q20 -52 5 -62Z', '#6cb04e');
  const sheep = (x, y, s = 1) => at(x, y, E(0, 3, 17, 4, 'rgba(40,60,30,.2)') + L('M-7 0 V-8 M7 0 V-8', '#4a4552', 3) + C(-8, -14, 8, '#fff') + C(0, -17, 9, '#fff') + C(8, -14, 8, '#fff') + C(15, -18, 5, '#4a4552'), s);
  const roo = (x, y, s = 1) => at(x, y, E(0, 3, 20, 4, 'rgba(40,60,30,.2)') + L('M-6 -6 Q-22 -4 -28 2', '#b9794a', 5) + P('M-10 0 Q-14 -24 2 -32 L6 -44 Q16 -50 20 -42 L18 -36 L10 -34 Q14 -18 8 0Z', '#c98a58') + L('M10 -46 L8 -56 M14 -46 L15 -56 M7 -24 L15 -20', '#c98a58', 4) + C(15, -43, 1.6, '#2f2838'), s);
  const balloon = (x, y, c, s = 1) => at(x, y, L('M-12 -30 L-7 -8 M12 -30 L7 -8', '#8d6545', 1.6) + P('M0 -96 C-44 -96 -44 -46 -12 -28 H12 C44 -46 44 -96 0 -96Z', c[0]) + P('M0 -96 C-18 -92 -20 -48 -5 -28 H5 C20 -48 18 -92 0 -96Z', c[1]) + R(-8, -10, 16, 12, '#b9824f', 3), s);
  const tramcar = R(-34, -30, 68, 26, '#2f7d5b', 6) + R(-34, -18, 68, 4, '#f3d27a') + many(5, i => R(-29 + i * 12, -27, 9, 8, '#d6eef7', 1.5)) + L('M-6 -30 L6 -42', '#4a4552', 2.4) + C(-20, -3, 4, '#3b2a3d') + C(20, -3, 4, '#3b2a3d');
  const rower = P('M-34 -3 Q0 8 34 -3 L26 5 H-26Z', '#b5652f') + [-12, 0, 12].map(x => C(x, -13, 4, '#f3cda9') + R(x - 4, -9, 8, 8, '#4f8fe0', 2) + L(`M${x} -5 L${x - 8} 9`, '#8d6545', 2)).join('');
  const sail = (c, s = 1) => `<g transform="scale(${s})">` + P('M-30 0 H32 L24 13 H-20Z', '#fff') + P('M0 -4 V-52 L30 -4Z', c) + P('M-4 -4 V-42 L-26 -4Z', '#ffd45e') + '</g>';
  const wave = (x, y) => L(`M${x} ${y} q8 -7 16 0 t16 0`, 'rgba(255,255,255,.75)', 3);
  const penguin = (x, y) => at(x, y, E(0, 1, 8, 3, 'rgba(120,90,40,.3)') + E(0, -11, 8, 12, '#3f5f86') + E(0, -9, 5, 9, '#fff') + P('M-2 -18 L5 -16 L-2 -14Z', '#f2a03c') + C(-3, -19, 1.3, '#fff'));
  const pier = () => R(-70, -8, 150, 10, '#b98a58', 2) + many(6, i => R(-64 + i * 27, 0, 5, 22, '#8d6545')) + R(48, -44, 30, 36, '#fff3dc') + P('M42 -42 L63 -62 L84 -42Z', '#c8463a');
  const apostles = () => [[0, 58, 26], [44, 74, 20], [84, 44, 28]].map(q => P(`M${q[0] - q[2] / 2} 0 L${q[0] - q[2] / 2 + 4} ${-q[1]} L${q[0] + q[2] / 2 - 3} ${-q[1] + 6} L${q[0] + q[2] / 2 + 3} 0Z`, '#d9a868') + L(`M${q[0] - q[2] / 2 + 3} ${-q[1] * .6} H${q[0] + q[2] / 2 - 1} M${q[0] - q[2] / 2 + 1} ${-q[1] * .3} H${q[0] + q[2] / 2}`, '#bd8a4c', 3) + E(q[0], 1, q[2] * .8, 5, '#fff')).join('');
  const t101 = () => sh(60, 16) + P('M-34 0 L-26 -38 H26 L34 0Z', '#5f9f98') + many(8, i => P(`M${-19 + i * .7} ${-38 - i * 14} L${-24 + i * .9} ${-52 - i * 14} H${24 - i * .9} L${19 - i * .7} ${-38 - i * 14}Z`, i % 2 ? '#6fb5ab' : '#83c7bb') + L(`M${-20 + i * .8} ${-45 - i * 14} H${20 - i * .8}`, '#d9f3ec', 2)) + R(-10, -164, 20, 14, '#5f9f98', 2) + R(-5, -176, 10, 13, '#83c7bb') + L('M0 -176 V-208', '#8a94a6', 4) + E(-14, -6, 5, 6, '#d9f3ec') + E(14, -6, 5, 6, '#d9f3ec');
  const oldstreet = () => sh(116, 14) + [-40, 0, 40].map((x, i) => R(x - 20, -62, 40, 62, i % 2 ? '#b9573f' : '#c4654a') + P(`M${x - 13} 0 V-22 A13 13 0 0 1 ${x + 13} -22 V0Z`, '#5b2f2c') + R(x - 11, -54, 8, 13, '#fff3dc', 3) + R(x + 3, -54, 8, 13, '#fff3dc', 3) + P(`M${x - 20} -60 Q${x - 14} -82 ${x} -${i % 2 ? 92 : 84} Q${x + 14} -82 ${x + 20} -60Z`, '#d98a62') + C(x, -70, 5, '#fff3dc')).join('');
  const queen = () => E(0, 2, 34, 7, 'rgba(255,255,255,.8)') + P('M-22 2 Q-10 -8 -8 -28 L-12 -34 Q-26 -40 -22 -56 Q-12 -74 10 -66 Q26 -62 22 -48 L28 -42 L20 -38 Q18 -30 8 -30 Q8 -10 24 2Z', '#d9a868') + L('M-18 -54 Q0 -62 18 -54', '#bd8a4c', 3);
  const deck = y => R(0, y, 1200, 9, '#d9dfe6') + R(0, y + 8, 1200, 4, '#a7b2bf') + many(16, i => R(30 + i * 78, y + 12, 9, 20, '#c3ccd6'));
  const hsr = [0, 1, 2].map(i => R(-150 + i * 66, -22, 62, 20, '#fff', 4) + R(-150 + i * 66, -9, 62, 4, '#ff7a2f') + many(5, k => R(-145 + i * 66 + k * 11, -18, 7, 6, '#4a5b78', 1.5))).join('') + P('M46 -22 H66 Q94 -14 104 -2 H46Z', '#fff') + P('M46 -9 H92 L98 -5 H46Z', '#ff7a2f') + P('M66 -19 Q78 -16 84 -11 H66Z', '#3b4a66');
  const paddy = (x, y, w = 92) => P(`M${x} ${y} L${x + 22} ${y - 36} H${x + w + 22} L${x + w} ${y}Z`, '#8fd0d8') + many(4, r => many(6, c => L(`M${x + 8 + c * (w - 6) / 6 + r * 5.5} ${y - 4 - r * 9} v-6`, '#4f9d49', 3))) + L(`M${x} ${y} L${x + 22} ${y - 36} H${x + w + 22} L${x + w} ${y}Z`, '#b9a06a', 4);
  const egret = (x, y) => at(x, y, L('M-2 0 V-12 M3 0 V-12', '#4a4552', 2) + E(0, -17, 11, 6, '#fff') + L('M9 -19 Q16 -28 11 -34', '#fff', 4) + L('M11 -35 L20 -33', '#f2a03c', 3));
  const buffalo = (x, y) => at(x, y, E(0, 2, 26, 5, 'rgba(40,60,30,.2)') + L('M-14 0 V-12 M-4 0 V-12 M8 0 V-12 M16 0 V-12', '#4f4a58', 5) + E(0, -20, 24, 12, '#6b6576') + C(24, -24, 8, '#6b6576') + L('M20 -31 Q10 -40 4 -34 M27 -31 Q34 -42 42 -36', '#e6dcc8', 4) + C(27, -25, 1.6, '#fff'));
  const skylantern = (x, y, c = '#ffb14a', s = 1) => at(x, y, E(0, -16, 26, 28, 'rgba(255,200,90,.3)') + P('M-13 0 L-17 -30 Q0 -46 17 -30 L13 0Z', c) + P('M-6 0 L-7 -34 Q0 -39 7 -34 L6 0Z', 'rgba(255,240,180,.75)') + E(0, 1, 12, 3, '#a8433c'), s);
  const tearows = (x, y, s = 1) => at(x, y, many(5, i => L(`M${-150 + i * 20} ${-16 - i * 24} Q${-20} ${-34 - i * 28} ${140 - i * 22} ${-16 - i * 24}`, '#5a9a62', 8) + L(`M${-150 + i * 20} ${-19 - i * 24} Q${-20} ${-37 - i * 28} ${140 - i * 22} ${-19 - i * 24}`, '#a3d68c', 3)), s);
  const scooter2 = c => E(0, 2, 22, 4, 'rgba(0,0,0,.2)') + C(-13, -4, 6, '#3b2a3d') + C(14, -4, 6, '#3b2a3d') + P('M-20 -10 Q-18 -22 -4 -20 L4 -10 L10 -26 H15 L18 -8 H-14Z', c) + R(-10, -36, 13, 17, '#4f8fe0', 5) + C(-3, -43, 8, '#e5484d') + R(-1, -43, 7, 5, '#f3cda9', 2);
  // Small things that fill the maps. All about the same scale: a house is 40 high, a person 14, a car 12, a tree 30.
  const tiny = (list, s = .4) => list.map(([x, y], i) => at(x, y, house(64, 40, 30, ['#fdebd6', '#f7f3ea', '#e9eef2', '#f6dfe0'][i % 4], '#d3c3ab', ['#c9694f', '#7d93a8', '#b8574a', '#6f8f6a'][i % 4], '#8f4a3c') + door(-14, 18, 26, '#8d6545') + win(6, -30, 18, 16), s)).join('');
  const flats = list => list.map(([x, y, n, c], i) => at(x, y, box(34, 14 * n, 14, c || ['#f0dfc4', '#dfe6ea', '#e8d2cc', '#d9e3cf'][i % 4], '#b9ab93', '#f7efe0') + many(n * 2, k => R(-12 + (k % 2) * 14, -14 * Math.floor(k / 2) - 11, 9, 7, '#8fbcd6', 1)), .72)).join('');
  const walker = (x, y, c, skin = '#f3cda9') => at(x, y, E(0, 1, 5, 1.6, 'rgba(40,50,40,.25)') + P('M-4 0 Q-4 -9 0 -9 Q4 -9 4 0Z', c) + C(0, -12, 3.4, skin) + C(-1.3, -11.8, .5, '#3a2a2a') + C(1.3, -11.8, .5, '#3a2a2a') + P('M-3.4 -12.4 Q-3 -16 0 -16 Q3 -16 3.4 -12.4Z', '#3a2a2a')), people = (list) => list.map(([x, y], i) => walker(x, y, ['#e5575d', '#4f8fe0', '#ffd45e', '#8a5bb0', '#f59ab8', '#58a86a'][i % 6])).join('');
  const car = c => E(0, 2, 15, 2.6, 'rgba(0,0,0,.2)') + P('M-14 0 V-5 Q-13 -7 -8 -7 L-5 -12 H5 L9 -7 Q14 -6 14 -3 V0Z', c) + P('M-4 -11 H4 L7 -7 H-6Z', '#d6eef7') + C(-8, 0, 3, '#3b2a3d') + C(8, 0, 3, '#3b2a3d'), bikes = c => E(0, 1, 9, 2, 'rgba(0,0,0,.2)') + '<g fill="none" stroke="#3b2a3d" stroke-width="1.4"><circle cx="-6" cy="-3" r="3.6"/><circle cx="6" cy="-3" r="3.6"/><path d="M-6 -3 L-1 -9 L6 -3 M5 -10 L6 -3"/></g>' + P('M-3 -9 Q-2 -16 2 -16 L4 -10Z', c) + C(3, -19, 3, '#f3cda9') + P('M0 -19 Q0 -23 3 -23 Q6 -23 6 -19Z', '#e5484d');
  const flowers = (x, y, n = 6) => many(n, i => C(x + (i * 13) % 40, y + (i * 7) % 14, 2.6, ['#f59ab8', '#ffd45e', '#fff', '#b58ae0'][i % 4])), bush = (x, y, s = 1, f = '#7cb85e') => at(x, y, C(-7, -5, 7, f) + C(3, -8, 9, f) + C(12, -4, 6, f), s), woods = (x, y, cols, rows, s = .42, f = '#5da058') => many(cols * rows, i => tree(x + i % cols * 26 + (Math.floor(i / cols) % 2) * 13, y + Math.floor(i / cols) * 17, s, i % 3 ? f : '#77b56a'));
  const duck = (x, y) => at(x, y, bob(P('M-7 0 Q-6 -6 2 -5 Q3 -10 6 -9 Q9 -8 7 -4 Q6 2 -1 2 Q-6 2 -7 0Z', '#fff') + P('M8 -7 L12 -6 L8 -5Z', '#f2a03c'), x % 3)), fence = (x, y, n) => many(n, i => R(x + i * 13, y - 11, 3, 13, '#b98a58')) + R(x, y - 9, n * 13 - 9, 2.4, '#b98a58') + R(x, y - 4, n * 13 - 9, 2.4, '#b98a58');
  const vines = (x, y, n = 4) => many(n, r => L(`M${x} ${y + r * 11} h62`, '#7a9a4a', 5) + many(6, c => C(x + 5 + c * 11, y + 3 + r * 11, 2.4, '#7a5bb0'))), dog = (x, y, c) => at(x, y, P('M-7 0 V-6 H4 L6 -10 H10 L11 -6 L7 -5 V0 H5 V-3 H-5 V0Z', c) + L('M-7 -6 L-10 -10', c, 1.8)), umb = (x, y, c, s = .3) => at(x, y, L('M0 0 L8 -74', '#8d6545', 6) + P('M-50 -58 Q0 -118 66 -70 Q12 -80 -50 -58Z', c), s);
  const pagoda = () => sh(44, 8) + many(5, i => R(-16 + i * 1.6, -18 - i * 17, 32 - i * 3.2, 13, '#c8463a') + P(`M${-25 + i * 2} ${-16 - i * 17} Q0 ${-26 - i * 17} ${25 - i * 2} ${-16 - i * 17} L${17 - i * 2} ${-23 - i * 17} H${-17 + i * 2}Z`, '#e8a33d')) + L('M0 -96 V-110', '#e8a33d', 3), hot = () => E(0, 0, 30, 12, '#c9c0b0') + E(0, -1, 24, 8, '#8fd6d0') + C(-8, -6, 4, '#f7d3b5') + C(8, -5, 4, '#f7d3b5') + many(3, i => L(`M${-10 + i * 10} -14 q-4 -6 0 -11 t0 -11`, 'rgba(255,255,255,.9)', 3)), cable = () => L('M905 118 L1170 176', '#6b7480', 2) + many(3, i => at(950 + i * 80, 128 + i * 17.5, L('M0 0 V7', '#6b7480', 2) + R(-7, 7, 14, 11, ['#e5575d', '#ffd45e', '#4f8fe0'][i], 3) + R(-5, 9, 10, 4, '#d6eef7', 1)));
  Object.assign(MAP_KIT, { tiny, flats, walker, people, car, bikes, flowers, bush, woods, duck, fence, vines, dog, umb, pagoda, P, R, C, E, L, T, at, many, sh, box, house, door, win, sign, tree, palm, hill, plane, airport, lantern, bob, go, pavilion, stall, flinders, city, mcg, spire, luna, bigapple, sheep, roo, balloon, tramcar, rower, sail, wave, penguin, pier, apostles, t101, oldstreet, hsr });
  return {
    mel: o => land('#a9d88c', '#b7e09c') + many(3, i => E(150 + i * 80, 120 + (i % 2) * 40, 60, 16, '#cfe0a0')) + P('M0 610 Q300 560 600 596 T1200 570 V700 H0Z', '#f3dfae') + P('M0 660 Q300 620 620 668 T1200 630 V700 H0Z', '#6fbfe6') + L('M1210 340 Q900 310 760 350 T420 372 T-10 330', '#8ecdec', 40)
      + hill(250, 262, .95, '#8fc974', '#a4d98a') + hill(60, 420, .7, '#c9cf86', '#d8dc9c')
      + road('M250 250 Q420 300 560 268 T880 280 Q1010 300 1060 480') + road('M560 268 Q600 380 610 490 T560 660') + road('M610 490 Q400 520 170 486') + road('M610 490 Q840 520 1060 486')
      // behind: suburbs, a farm with grapes, the market, tram lines, trees along the river
      + L('M250 250 Q420 300 560 268 T880 280', '#8a7f8f', 1.6, 'opacity=".55" transform="translate(0 7)"') + tiny([[44, 160], [90, 176], [140, 156], [60, 214], [330, 120], [640, 120], [700, 104], [800, 112], [860, 130], [1000, 130], [1150, 300], [1100, 318], [950, 340], [330, 330], [30, 380], [260, 404], [360, 440], [460, 540], [690, 560], [740, 580], [1010, 570], [1130, 560], [1170, 590], [930, 590]])
      + flats([[1000, 212, 5], [1024, 218, 3], [1164, 224, 4], [672, 206, 3], [804, 206, 3], [396, 214, 3]]) + vines(196, 92) + fence(180, 146, 7) + woods(500, 50, 4, 2, .4) + woods(830, 40, 4, 2, .4) + woods(1040, 40, 5, 2, .4) + woods(20, 300, 4, 1, .4) + bush(420, 330, 1) + bush(640, 330, .9) + bush(700, 392, .9) + bush(920, 326, 1) + bush(500, 388, .8) + tree(664, 398, .5) + tree(800, 392, .45) + tree(320, 316, .5)
      + at(250, 222, house(120, 66, 46, '#fdeedd', '#dcc0a0', '#7b4a30', '#5f3825') + sign(-52, 90, 'CHOC', '#7b4a30') + door(-28, 26, 40, '#e5484d') + win(4, -38, 44, 28))
      + at(500, 236, house(74, 70, 34, '#e9c0a4', '#c99b80', '#8a5a4c') + door(0, 22, 38, '#3d76b5') + win(-28, -62, 18, 20) + win(10, -62, 18, 20)) + at(596, 236, house(74, 70, 34, '#d5dcc0', '#b0b996', '#6d7a86') + door(0, 22, 38, '#e0892f') + win(-28, -62, 18, 20) + win(10, -62, 18, 20))
      + at(880, 246, box(140, 76, 50, '#fff2c4', '#dcc27a', '#fff9e0') + awning(150, -56, '#f2b63d', '#fff') + door(-34, 28, 40, '#c98d4b') + win(2, -42, 50, 30) + at(10, -92, P('M-52 0 L52 0 V-22 L-20 -58 Q-54 -40 -52 0Z', '#f7c844') + C(-22, -20, 8, '#e0a92e') + C(16, -12, 6, '#e0a92e') + C(2, -30, 5, '#e0a92e')))
      + at(1060, 452, airport('Airport')) + E(690, 470, 78, 24, '#7fc6e6') + E(690, 466, 60, 15, '#a5daf0') + tree(520, 450, 1.05) + tree(480, 486, .8, '#8bc974') + tree(780, 440, 1) + at(560, 470, R(-36, -20, 72, 8, '#b9824f', 3) + R(-36, -34, 72, 7, '#b9824f', 3) + R(-30, -14, 6, 16, '#7a5a40') + R(24, -14, 6, 16, '#7a5a40'))
      + at(170, 456, house(96, 50, 40, '#fff3dc', '#d8c4a0', '#c8463a') + door(0, 24, 36, '#7a5a40') + win(-38, -40, 20, 20)) + at(290, 452, L('M-16 0 L0 -96 L16 0', '#9aa4ae', 5) + many(8, i => `<g transform="rotate(${i * 45} 0 -96)">` + P('M-5 -100 L-9 -132 H9 L5 -100Z', '#dfe6ec') + '</g>') + C(0, -96, 6, '#e5484d')) + tree(70, 500, .75, '#7cb85e') + tree(110, 528, .7, '#7cb85e') + tree(240, 530, .72, '#7cb85e')
      + many(5, i => at(380 + i * 46, 640, house(30, 30, 12, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8'][i], '#c9b58c', '#fff', '#fff'))) + at(700, 652, L('M0 0 L12 -74', '#8d6545', 6) + P('M-46 -58 Q0 -118 70 -72 Q12 -80 -46 -58Z', '#ff8f6b'), .5) + tree(380, 180, .8) + tree(1010, 160, .95) + tree(1120, 210, .8, '#8bc974') + many(3, i => at(70 + i * 70, 40, tree(0, 0, .5)))
      + at(738, 238, flinders(), .92) + at(1092, 214, city()) + at(866, 436, mcg(), .82) + at(414, 446, spire(), .82) + at(350, 566, bigapple(), .72) + sheep(70, 576, .7) + sheep(112, 562, .62) + sheep(150, 584, .7) + sheep(92, 590, .66) + roo(938, 540, .62) + roo(980, 548, .5) + at(842, 602, luna(), .8) + at(1080, 664, pier()) + penguin(966, 634) + penguin(986, 642) + penguin(948, 644) + at(90, 676, apostles(), .85)
      // people and small things
      + people([[310, 254], [326, 258], [470, 262], [636, 262], [820, 268], [960, 268], [700, 252], [480, 512], [650, 456], [560, 520], [520, 640], [640, 646], [660, 640], [1020, 498], [1120, 494], [790, 616], [880, 610]]) + dog(662, 516, '#c98a58') + dog(494, 514, '#fff') + duck(672, 470) + duck(700, 462) + duck(716, 474) + flowers(596, 432) + flowers(440, 500) + flowers(806, 456) + flowers(224, 270) + umb(630, 640, '#4f8fe0') + umb(744, 654, '#ffd45e') + fence(48, 610, 8) + fence(208, 486, 5) + at(300, 640, E(0, 0, 20, 4, '#e8c98a') + P('M-13 0 V-10 H-7 V-16 H7 V-10 H13 V0Z', '#e9c47e') + P('M0 -16 V-26 L8 -23 L0 -20', '#e5484d'))
      + go('M610 490 Q840 520 1060 486', 17, at(0, 8, car('#e5575d')), 3) + go('M1060 494 Q840 528 610 498 Q400 528 170 494', 34, at(0, 4, '<g transform="scale(-1 1)">' + car('#4f8fe0') + '</g>'), 11) + go('M560 268 Q600 380 610 490 Q620 600 560 660', 24, at(6, 2, bikes('#8a5bb0')), 8) + go('M880 280 Q1010 300 1060 480', 14, at(0, 6, car('#ffd45e')), 6) + go('M-60 60 Q500 10 1260 90', 38, at(0, 0, '<g>' + plane(0, 0, .22) + '</g>'), 20)
      + [230, 330, 660, 760, 880].map((x, i) => wave(x, 684 - i % 2 * 8)).join('')
      + go('M-60 334 Q40 330 200 356 T420 372 T760 350 Q900 310 1260 342', 60, at(0, 0, rower, .8), 18) + go('M250 252 Q420 302 560 270 T880 282 T560 270 Q420 302 250 252', 46, at(0, 12, tramcar, .8), 9) + go('M1260 690 Q900 676 640 692 T-60 690', 80, sail('#ff8f6b', .8), 30) + bob(balloon(452, 118, ['#e5484d', '#ffd45e'], .8)) + bob(balloon(960, 104, ['#7a5bb0', '#f59ab8'], .66), 2) + rain(o),
    tw: o => land('#9fd6a0', '#aee0ab') + P('M0 0 H1200 V58 Q1000 112 800 68 T400 82 T0 62Z', '#f1e2b0') + P('M0 0 H1200 V44 Q1000 98 800 54 T400 68 T0 48Z', '#6fbfe6') + [300, 460, 560, 880, 960].map((x, i) => wave(x, 30 + i % 2 * 16)).join('') + P('M0 0 Q30 350 0 700 H-10 V0Z', '#6fbfe6') + P('M0 40 Q64 200 30 360 T46 700 H0Z', '#7cc9ea')
      + hill(1050, 236, 1, '#6fae78', '#86c18c') + tearows(1052, 232) + hill(900, 130, .55, '#7bb786', '#90c79a')
      + road('M140 270 Q280 300 420 280 T760 270 Q900 290 1050 250') + road('M420 280 Q470 400 330 470 T200 670') + road('M330 470 Q600 510 850 478 T1070 486') + road('M200 670 Q400 640 520 672 T860 672 Q1000 640 1070 486')
      + tiny([[250, 200], [290, 214], [500, 190], [530, 206], [660, 180], [690, 196], [850, 190], [900, 210], [260, 380], [510, 396], [770, 384], [980, 390], [90, 580], [290, 560], [620, 560], [740, 570], [1000, 570], [1060, 590], [40, 640], [1150, 330], [960, 200]]) + flats([[556, 216, 5], [664, 216, 6], [690, 222, 4], [330, 190, 4], [268, 430, 5], [420, 430, 4], [450, 440, 6], [300, 620, 4], [600, 630, 5], [730, 630, 4], [930, 440, 4], [140, 380, 3]]) + woods(900, 60, 3, 2, .36) + woods(1100, 120, 4, 2, .4) + woods(730, 116, 5, 2, .36) + woods(1090, 370, 5, 2, .38) + woods(400, 120, 4, 2, .36) + bush(480, 330, .9) + bush(720, 350, .9) + bush(240, 340, .9)
      + deck(322) + go('M-120 322 H1380', 15, hsr, 4)
      + at(160, 232, airport('機場'), .78)
      + at(420, 246, house(118, 62, 48, '#fdebd6', '#dcbf9c', '#c8463a', '#a8352c') + door(-26, 28, 42, '#a83232') + win(8, -44, 42, 28) + R(-46, -58, 8, 30, '#e5484d') + R(-12, -58, 8, 30, '#e5484d'))
      + at(760, 236, stall('市場', '#e0892f', ['#7cc36a', '#ff9d5c', '#f59ab8'], 170))
      + at(520, 640, post(), 1) + at(590, 456, pavilion()) + tree(500, 440, .9, '#5fa565') + tree(690, 452, .8, '#77ba72') + palm(700, 400, .7)
      + at(850, 446, house(94, 60, 40, '#e6e0d2', '#bfb59e', '#5f8f8a', '#48736f') + door(-22, 24, 38, '#7a5a40') + win(4, -42, 34, 28) + L('M8 -40 L34 -16 M34 -40 L8 -16', '#e0c58a', 4)) + tree(930, 380, .85, '#5fa565')
      + at(1070, 452, sh(150, 40) + R(-70, -56, 140, 56, '#c8463a') + R(-16, -44, 32, 44, '#7a2a24') + many(4, i => R(-66 + i * 40, -56, 9, 56, '#a83232')) + P('M-100 -50 Q-70 -66 -60 -86 H60 Q70 -66 100 -50 Q60 -58 0 -58 T-100 -50Z', '#e8a33d') + P('M-66 -84 Q-44 -94 -36 -108 H36 Q44 -94 66 -84 Z', '#d98a2b') + C(0, -114, 7, '#58a86a'))
      + at(200, 634, box(150, 66, 46, '#f7fbf8', '#cfdcd4', '#fff') + R(-75, -66, 150, 8, '#e0892f') + R(-75, -58, 150, 7, '#e5484d') + R(-75, -51, 150, 8, '#3f9b6b') + R(-62, -38, 70, 38, '#a9dcf0', 3) + R(18, -38, 40, 38, '#8fcbea', 3) + sign(-74, 44, '7', '#e5484d'))
      + at(330, 432, box(120, 56, 44, '#dbe6f0', '#a9bccf', '#f2f7fb') + R(-44, -40, 70, 40, '#3b4a66', 4) + many(4, i => R(-40, -10 + i * -9, 62, 4, '#7f93b3')) + sign(-62, 84, '捷運', '#3d76b5'))
      + at(860, 644, P('M-120 0 Q-120 -30 0 -34 Q130 -30 140 0Z', '#4b3a6b') + R(-104, -110, 14, 108, '#c8463a') + R(92, -110, 14, 108, '#c8463a') + R(-116, -128, 234, 34, '#e5484d', 8) + T(0, -102, '夜市', 28, '#ffe27a') + lantern(-60, -66) + lantern(0, -60) + lantern(60, -66)) + palm(1010, 640, .9) + palm(1130, 640, 1.1)  + at(610, 238, t101(), .92) + tree(560, 236, .5, '#5fa565') + tree(662, 238, .5, '#77ba72') + at(396, 626, oldstreet(), .9) + at(338, 74, queen(), .72) + paddy(72, 440) + paddy(62, 486) + paddy(176, 440, 70) + at(128, 420, egret(0, 0), .6) + at(150, 540, buffalo(0, 0), .72) + tree(700, 590, .55, '#77ba72') + tree(676, 610, .5, '#5fa565') + at(1160, 470, pagoda(), .9) + at(700, 90, hot(), .9) + cable() + at(210, 100, bob(P('M-34 0 H36 L26 12 H-24Z', '#3f9b8a') + R(-8, -16, 16, 16, '#fff', 2) + many(4, i => C(-20 + i * 14, -20, 4, '#fff3b0')) + L('M-22 -18 H24', '#6b7480', 1.6))) + paddy(228, 556, 50) + egret(258, 552)
      + people([[230, 262], [250, 266], [480, 262], [500, 268], [660, 268], [690, 272], [850, 272], [880, 268], [540, 496], [560, 500], [650, 494], [940, 490], [1000, 486], [1140, 492], [270, 664], [300, 668], [440, 650], [640, 664], [740, 668], [780, 676], [940, 672], [980, 668], [380, 470]]) + dog(632, 500, '#c98a58') + dog(280, 676, '#fff') + flowers(520, 480) + flowers(780, 482) + flowers(470, 290) + umb(700, 262, '#f59ab8') + umb(860, 262, '#4f8fe0') + go('M330 470 Q600 510 850 478 T1070 486', 22, at(0, 5, car('#ffcf3f')), 9) + go('M760 272 Q560 262 420 282 Q470 400 330 472', 26, at(0, 4, '<g transform="scale(-1 1)">' + bikes('#4f8fe0') + '</g>'), 4)
      + go('M200 668 Q400 638 520 670 T860 670 Q1000 638 1070 484', 26, at(0, 4, scooter2('#f2b84b'), .46), 5) + go('M1050 254 Q900 294 760 274 T420 284 Q280 304 140 274', 30, at(0, 4, '<g transform="scale(-1 1)">' + scooter2('#58a86a') + '</g>', .46), 12) + at(24, 300, bob(sail('#4f8fe0', .7))) + at(18, 560, bob(sail('#e5484d', .6), 2)) + bob(skylantern(944, 60, '#ffb14a', .8)) + bob(skylantern(1000, 34, '#ff8f6b', .6), 1.4) + bob(skylantern(1146, 66, '#ffcf5e', .75), 2.2) + rain(o),
    stalls: o => land('#e6d2ac', '#efdfbf') + R(0, 0, 1200, 120, '#cfe6da') + many(8, i => at(80 + i * 150, 126, box(120, 84 + i % 3 * 14, 26, ['#ead9bd', '#d8e4dc', '#f1d2bd', '#dcd7ec'][i % 4], '#bfae90', '#f7efdf') + win(-44, -74, 32, 26) + win(10, -74, 32, 26))) + road('M-20 430 H1220', '#d8bfa0') + road('M600 430 Q560 520 520 640', '#d8bfa0') + road('M900 430 Q960 520 960 640', '#d8bfa0')
      + at(230, 312, stall('魚', '#3d76b5', ['#9fc6e8', '#f2a0a0', '#b8d3e8'], 230), 1.1) + at(600, 312, stall('花', '#d8559a', ['#f59ab8', '#ffd45e', '#b58ae0'], 230), 1.1) + at(960, 312, stall('菜', '#4f9d49', ['#7cc36a', '#ff9d5c', '#8a5bb0'], 230), 1.1)
      + P('M800 700 Q820 560 960 556 Q1130 552 1200 590 V700Z', '#9fd889') + at(1000, 590, pavilion(), .9) + tree(1120, 610, .95) + tree(850, 640, .8, '#5fa565') + at(500, 590, post(), 1)
      + L('M-10 150 Q150 186 300 150 T620 150 T920 150 T1210 150', '#a98a63', 2.4) + many(20, i => P(`M${10 + i * 60} ${160 + (i % 5) * 3} h22 l-11 20Z`, ['#e5575d', '#ffd45e', '#4f8fe0', '#58a86a'][i % 4])) + [[150, 372, '#9a86c8'], [410, 366, '#e5575d'], [450, 372, '#4f8fe0'], [760, 370, '#58a86a'], [800, 366, '#f59ab8'], [1130, 372, '#ffd45e'], [310, 440, '#8a5bb0'], [700, 450, '#e0892f'], [1050, 446, '#4f8fe0'], [330, 610, '#e5575d'], [700, 600, '#58a86a']].map(q => at(q[0], q[1], walker(0, 0, q[2]), 3.1)).join('')
      + many(5, i => at(360 + i * 14, 350, R(-6, -14, 13, 14, '#8d6545', 2) + C(0, -18, 7, ['#7cc36a', '#ff9d5c', '#f59ab8', '#ffd45e', '#c98d4b'][i]))) + at(70, 366, R(-30, -18, 60, 18, '#8fb9d8', 3) + many(4, i => E(-20 + i * 13, -20, 8, 4, '#dfe9f2'))) + at(720, 520, dog(0, 0, '#c98a58'), 3.2) + many(3, i => at(1090 + i * 22, 660, C(0, 0, 4, ['#f59ab8', '#ffd45e', '#fff'][i]))) + go('M-60 430 H1260', 26, at(0, 10, scooter2('#58a86a'), 1.5), 10),
    night: o => R(0, 0, 1200, 700, '#40336b') + many(26, i => E((i * 263) % 1200, 200 + (i * 151) % 500, 90, 34, 'rgba(255,200,120,.07)')) + many(10, i => at(60 + i * 125, 126, R(-46, -70 - i % 3 * 24, 92, 120 + i % 3 * 24, i % 2 ? '#2d2450' : '#352a5c') + many(6, k => R(-34 + (k % 3) * 26, -56 + Math.floor(k / 3) * 30, 14, 16, (i + k) % 3 ? '#ffd98a' : '#554880', 2)))) + road('M-20 430 H1220', '#5c4c8a') + road('M120 430 Q200 540 460 620 T1220 620', '#5c4c8a')
      + L('M-10 150 Q300 200 600 156 T1210 150', '#7a4a52', 4) + [90, 330, 480, 720, 860, 1130].map((x, i) => lantern(x, 196 + (i % 2) * 8)).join('')
      + at(230, 312, stall('奶茶', '#3f9b8a', ['#e2aa78', '#7a4a30', '#f59ab8'], 220), 1.05) + at(600, 316, box(230, 130, 50, '#f59ac2', '#c06a95', '#ffd0e4') + many(3, i => R(-104 + i * 72, -100, 62, 60, '#e3f6fb', 6) + L(`M${-73 + i * 72} -100 v20 m-10 10 q0 -10 10 -10 q10 0 10 10`, '#7a8494', 4) + many(4, k => C(-94 + i * 72 + k * 14, -48, 9, ['#ffd45e', '#7fc6e6', '#f2a0a0', '#8bc974'][k]))) + sign(-134, 130, '娃娃機', '#8a3f9b')) + at(970, 312, stall('臭豆腐', '#d9403c', ['#c98d4b', '#b57a3a', '#c98d4b'], 230), 1.05) + L('M940 130 q-14 -16 0 -32 t0 -32 M990 130 q-14 -16 0 -32 t0 -32', '#b9c97a', 6, 'opacity=".8"')
      + L('M-10 176 Q300 230 600 186 T1210 178', '#7a4a52', 3) + many(16, i => C(20 + i * 78, 190 + Math.abs(((i * 78) % 600) - 300) / -24 + 18, 5, ['#ffe27a', '#ffb14a', '#f59ab8', '#8fd6f0'][i % 4])) + [[420, 372, '#ffd45e'], [452, 366, '#e5575d'], [800, 370, '#4f8fe0'], [840, 374, '#f59ab8'], [1140, 372, '#58a86a'], [330, 452, '#8a5bb0'], [700, 446, '#e0892f'], [740, 452, '#4f8fe0'], [1040, 450, '#e5575d']].map(q => at(q[0], q[1], walker(0, 0, q[2]), 3.4)).join('') + at(262, 520, stall('糖', '#8a5bb0', ['#f0c070', '#e5575d', '#f0c070'], 130), .72) + at(880, 540, stall('球', '#4f8fe0', ['#ffd45e', '#e5575d', '#7cc36a'], 130), .72)
      + crowd(340, 580, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8', '#8a5bb0']) + at(600, 590, R(-4, -90, 8, 92, '#8d6545') + R(-34, -112, 68, 74, '#f3e0b5', 3) + T(0, -92, 'WANTED', 13, '#3b2a3d') + C(0, -64, 15, '#4f9d49')) + at(1030, 596, E(4, 6, 46, 9, 'rgba(0,0,0,.25)') + P('M-40 -4 L-8 -14 L-4 4 L-34 12Z', '#fff8ea') + P('M4 -16 L38 -8 L34 10 L2 2Z', '#fff3d6') + P('M-12 10 L18 8 L22 22 L-10 24Z', '#fff8ea') + C(20, -4, 6, '#4f9d49')),
    beach: o => R(0, 0, 1200, 120, '#bfe6fb') + R(0, 100, 1200, 240, '#5db7e4') + many(12, i => L(`M${(i * 207) % 1150} ${140 + (i % 4) * 44} q18 -12 36 0 t36 0`, '#a5dcf4', 5)) + P('M0 320 Q200 280 420 326 T820 330 T1200 300 V700 H0Z', '#fff', 'opacity=".75"') + P('M0 340 Q200 300 420 346 T820 350 T1200 322 V700 H0Z', '#f6e0ad') + many(24, i => E((i * 263) % 1200, 400 + (i * 97) % 300, 60, 12, '#f0d598'))
      + at(560, 90, P('M-60 0 L0 -70 V0Z M6 0 V-56 L44 0Z', '#fff') + P('M-70 6 H60 L44 26 H-52Z', '#e5575d'))
      + at(640, 372, sh(90, 30) + L('M-34 0 L-22 -92 M34 0 L22 -92 M-30 -34 H30 M-26 -64 H26', '#e8eef2', 8) + box(74, 40, 26, '#fff', '#d5dde2', '#fff').replace(/<ellipse[^>]*>/, '').replace(/^/, '<g transform="translate(0 -90)">') + '</g>' + P('M-48 -128 L-20 -152 H60 L42 -128Z', '#e5484d'))
      + [800, 930].map(x => at(x, 392, R(-3, -86, 6, 88, '#8d6545') + R(3, -86, 44, 17, '#e5484d') + R(3, -69, 44, 17, '#ffd45e'))).join('') + at(1060, 588, ice(), 1.25) + L('M930 610 h60', '#caa35a', 4, 'stroke-dasharray="4 12"') + many(5, i => at(80 + i * 62, 440, house(42, 50, 16, ['#e5575d', '#4f8fe0', '#ffd45e', '#58a86a', '#f59ab8'][i], '#c9b58c', '#fff', '#fff') + R(-9, -38, 18, 38, 'rgba(60,40,60,.28)', 3)))
      + [[500, 450, '#4f8fe0'], [536, 456, '#ffd45e'], [700, 450, '#8a5bb0'], [760, 520, '#e5575d'], [470, 640, '#58a86a'], [200, 520, '#f59ab8'], [620, 500, '#e0892f']].map(q => at(q[0], q[1], walker(0, 0, q[2]), 3.6)).join('') + at(480, 540, P('M-46 0 V-22 H-30 V-34 H-16 V-22 H-8 V-46 H8 V-22 H16 V-34 H30 V-22 H46 V0Z', '#e9c47e') + many(4, i => R(-40 + i * 24, -14, 7, 14, '#c99f58', 3)) + L('M0 -46 V-62', '#8d6545', 3) + P('M0 -62 L16 -56 L0 -50Z', '#e5484d')) + [[860, 510, '#4f8fe0'], [150, 640, '#ffd45e'], [520, 690, '#58a86a']].map(q => umb(q[0], q[1], q[2], 1)).join('') + [[830, 520, '#f59ab8'], [184, 654, '#8fd6f0'], [560, 694, '#ffd45e']].map(q => P(`M${q[0]} ${q[1]} l16 -12 h52 l-16 12Z`, q[2])).join('') + many(6, i => at(120 + (i * 191) % 1000, 480 + (i * 67) % 190, P('M0 -6 L2 -2 L6 -2 L3 1 L4 6 L0 3 L-4 6 L-3 1 L-6 -2 L-2 -2Z', '#ff9d7a'), 1.3)) + many(3, i => at([420, 540, 780][i], 262 + (i % 2) * 24, bob(C(0, -6, 8, '#f3cda9') + P('M-8 -8 Q-8 -17 0 -17 Q8 -17 8 -8Z', ['#e5484d', '#ffd45e', '#4f8fe0'][i]) + L('M-16 2 q8 -6 16 0 t16 0', '#fff', 3), i))) + at(960, 240, bob(P('M-34 4 Q0 -8 40 4 Q0 14 -34 4Z', '#ffd45e') + at(0, 0, walker(0, 0, '#e5575d'), 2.6), 1)) + at(180, 230, P('M-16 0 L4 -30 L14 0Z', '#5f6f86'))
      + [[250, 590], [400, 600], [300, 650], [370, 640]].map(q => at(q[0], q[1], E(0, 2, 16, 4, 'rgba(120,90,40,.3)') + E(0, -12, 17, 10, '#fff') + C(14, -22, 7, '#fff') + P('M20 -23 l10 3 l-10 3Z', '#f08a3c') + P('M-14 -14 q10 -8 20 0 q-10 6 -20 0Z', '#b7c2cc'), .8)).join('') + at(700, 620, L('M0 0 L10 -84', '#8d6545', 6) + P('M-52 -66 Q0 -130 72 -78 Q12 -88 -52 -66Z', '#ff8f6b'))
  };
})();
