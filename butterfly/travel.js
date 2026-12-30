/* World map flights. A scene with travel: 'tw', 'au', 'cn' or 'home' (see ROUTES) first shows the map:
   first close up, where she is now (flymaps.js: every landmark can be tapped), then the map zooms out to the big world,
   the plane flies, and it zooms in again on where she lands. It goes by itself, slowly, and everything can be tapped on the way. The world is drawn by hand, roughly to scale:
   x = (longitude − 88) × 10, y = (36 − latitude) × 10. It goes on past the sides, so it fills any screen. */

const GEO = (lon, lat) => [(lon - 88) * 10, (36 - lat) * 10];
const LANDS = {
  australia: [[114,-22],[113.5,-26],[115,-34],[118,-35],[123,-34],[129,-31.5],[135,-34.5],[138,-35.5],[140,-38],[141.5,-38.4],[143.5,-38.8],[144.0,-38.45],[144.6,-38.29],[144.45,-38.2],[144.36,-38.1],[144.5,-38.05],[144.65,-37.92],[144.9,-37.83],[145.0,-37.9],[145.1,-38.05],[145.12,-38.18],[145.0,-38.3],[144.75,-38.36],[144.9,-38.5],[145.25,-38.4],[145.5,-38.6],[146.3,-39.1],[147.5,-38.3],[150,-37.5],[151,-34],[153,-31],[153.5,-28],[153,-25],[150,-22],[146,-19],[145,-15],[143.5,-11],[142,-13],[141.5,-17],[140,-17.5],[137,-16],[136.5,-12],[132,-11.5],[130,-13],[129,-15],[126,-14],[123,-17],[121,-19],[117,-20.5]],
  tassie: [[144.6,-40.7],[148.3,-40.9],[148,-43.2],[146,-43.6],[145,-42]],
  asia: [[141,60],[155,59],[156,51],[162,57],[180,65],[190,66],[185,80],[0,80],[0,58],[10,54],[8,44],[14,40],[18,40],[23,37],[27,40],[36,36.5],[35,31],[35,28],[39,21],[42.5,15],[45,12.8],[55,17],[59.5,22.5],[56,26],[51.5,25],[50,28],[48.5,30],[51,28],[57,26.8],[61.5,25.1],[67,24.8],[70,21],[72.7,21],[73,17],[76,11],[77.5,8.1],[80,12],[80.3,15.5],[82.5,17],[86.5,20],[88,22],[91,22.5],[94,18],[97,16.5],[98,8],[100.5,7],[101.5,2.5],[103.5,1.3],[104.2,3],[103,6],[100.5,13.5],[103,12.5],[105,8.6],[106,10.5],[109,12],[108.5,16],[106,19],[108,21.5],[110.5,21],[113,22.3],[117,23.5],[119.5,26],[121.5,28.5],[122,31],[121,32.5],[120.5,34.5],[119.5,36],[122.5,37],[121,37.8],[119,37.3],[117.8,38.7],[119.5,39.8],[121,40.8],[121.6,39],[124.3,40],[125,38],[126.4,37],[126.4,34.5],[129,35.2],[129.3,37],[127.5,39.6],[130.5,42.4],[134,44],[140,50],[141,58]],
  japan: [[129.6,33.2],[131,31.2],[131.8,32.5],[133,33.3],[135,33.6],[136.9,34.3],[139,34.7],[140.8,35.5],[141,38],[142,39.6],[141.3,41.3],[140,40.6],[139.6,38.5],[137,37.2],[133,35.6],[130.5,34.5]],
  taiwan: [[121.55,25.3],[121.9,25.0],[121.85,24.6],[121.6,24.0],[121.45,23.3],[121.0,22.6],[120.85,21.9],[120.7,22.3],[120.3,22.55],[120.15,23.0],[120.1,23.6],[120.3,24.2],[120.7,24.6],[121.0,25.0]],
  luzon: [[120.5,18.5],[122.3,18.4],[122,16],[124,13.5],[121.8,14],[120.5,14.5],[120,16.3]],
  mindanao: [[122,8],[126.3,7],[126,9.7],[123.8,8.6]],
  borneo: [[109,1.5],[110,-2.8],[114.5,-4],[116.5,-2],[118,1],[119,5],[117,7],[115,4.8],[111.5,2.5]],
  sumatra: [[95.3,5.6],[98,4],[103.8,-1],[106,-5.8],[104.5,-5.8],[101,-2.5],[97.5,1.5]],
  java: [[105.2,-6.8],[110,-6.9],[114.5,-7.8],[114.4,-8.7],[108,-7.8],[105.5,-7]],
  sulawesi: [[119,-5.5],[120.5,-5.5],[121,-2],[123,-1],[124.5,1.3],[120.5,1],[119.5,-0.5]],
  newguinea: [[131,-1.3],[135,-3.3],[138,-1.6],[141,-2.6],[145.8,-5],[147.5,-6.2],[150.2,-10.5],[146,-8.2],[143.5,-9],[141,-9.2],[138,-8.2],[137.8,-5],[133,-4],[132,-2.8]],
  africa: [[10,37],[20,31],[32,31],[37,21],[43,12],[51,11.5],[40,-3],[40,-15],[34,-24],[27,-34],[18,-34],[10,-5],[8,4],[-10,5],[-15,30]],
  madagascar: [[49,-12],[50.3,-16],[47,-25],[44,-24],[44,-17]],
  lanka: [[80,9.6],[81.8,7.5],[80.6,5.9],[79.8,8]],
  hokkaido: [[140,41.6],[141.6,45.4],[145.3,43.3],[143,42]],
  visayas: [[122,11.8],[125.5,12.3],[125,10],[123,9.2]],
  nznorth: [[172.8,-34.5],[175.5,-36.6],[178.4,-37.7],[177,-39.4],[175.3,-41.6],[173.8,-39.3],[174.8,-38]],
  nzsouth: [[172.7,-40.6],[174.2,-41.8],[172.8,-43.8],[170.6,-46],[168.4,-46.6],[166.5,-45.8],[170,-43.2]],
  caledonia: [[164,-20.2],[167,-22.2],[165.5,-21.8]],
  fiji: [[177.3,-17.4],[178.7,-17.7],[178,-18.4]],
  hawaii: [[204,20.2],[205.2,19.5],[204.2,19]]
};
const PLACES_W = {
  mel: { at: GEO(144.84, -37.67), pin: '機場 Airport' },
  tpe: { at: GEO(121.23, 25.08), pin: '機場 Airport' },
  pek: { at: GEO(116.6, 40.08), pin: '北京 Beijing' }
};

// dest → from, to, how far the path bends, what it says
const ROUTES = {
  tw: { from: 'mel', to: 'tpe', bend: GEO(150, -2), off: '飛去台灣！ Off to Taiwan!', on: '到台灣了！ We are in Taiwan!' },
  au: { from: 'tpe', to: 'mel', bend: GEO(150, -2), off: '飛回澳洲！ Back to Australia!', on: '到墨爾本了！ We are in Melbourne!' },
  cn: { from: 'tpe', to: 'pek', bend: GEO(126, 33), off: '飛去中國！ Off to China!', on: '到北京了！ We are in Beijing!' },
  aucn: { from: 'mel', to: 'pek', bend: GEO(146, 6), off: '飛去中國！ Off to China!', on: '到北京了！ We are in Beijing!' },
  cnau: { from: 'pek', to: 'mel', bend: GEO(146, 6), off: '飛去澳洲！ Off to Australia!', on: '到墨爾本了！ We are in Melbourne!' },
  // The far trips of chapter 12: all on one very wide map (farTrip). path = the way they go.
  es: { far: 1, icon: 'swim', from: '台灣 Taiwan', to: 'Bermeo', path: [[120.6, 23.4], [114, 17], [109.5, 8], [104.8, 1], [97, 6.4], [88, 4], [70, -6], [54, -24], [38, -35], [18, -38], [4, -28], [-8, -8], [-20, 6], [-21, 20], [-15, 33], [-12, 42], [-8, 45.6], [-2.8, 44.4]], ms: 11000, off: '阿水 can swim all the way!', on: '到西班牙了！ We are in Spain!' },
  eshome: { far: 1, icon: 'plane', from: 'Bilbao', to: '墨爾本 Melbourne', path: [[-2.9, 43.3], [20, 48], [55, 38], [85, 18], [112, -6], [130, -24], [144.8, -37.7]], ms: 5200, off: 'Time to go home!', on: '到墨爾本了！ We are in Melbourne!' },
  home: { from: 'pek', to: 'tpe', bend: GEO(126, 33), off: '飛回台灣！ Back to Taiwan!', on: '到台灣了！ We are in Taiwan!' }
};
// [longitude, latitude, Chinese, English, kind]
const WORLD_NAMES = [[106, 31, '中國', 'China'], [101, 46.5, '蒙古', 'Mongolia'], [146, 35, '日本', 'Japan'], [124.4, 41.4, '韓國', 'Korea'], [125.6, 25.8, '台灣', 'Taiwan'], [79, 23.5, '印度', 'India'], [97.4, 19.6, '泰國', 'Thailand'], [111, 12.6, '越南', 'Vietnam'], [127.2, 14.6, '菲律賓', 'Philippines'], [113.5, -11.6, '印尼', 'Indonesia'], [134, -26, '澳洲', 'Australia'], [183, -36, '紐西蘭', 'New Zealand'], [47, 25, '沙烏地', 'Saudi Arabia'], [24, 12, '非洲', 'Africa'],
  [150, 14, '太平洋', 'Pacific Ocean', 'sea'], [86, -16, '印度洋', 'Indian Ocean', 'sea'], [115.4, 7.2, '南海', 'South China Sea', 'sea small'], [122, -40.6, '南冰洋', 'Southern Ocean', 'sea'], [160, -39, '塔斯曼海', 'Tasman Sea', 'sea small']];
const WORLD_PICS = [[122, -21, '🐪', 34], [139, -21, '🦘', 40], [148.5, -31.5, '🐨', 32], [151.5, -15.5, '🐠', 28], [156, -21, '🐢', 28], [104, -26, '🐋', 44], [134, -42, '🐧', 28], [113.8, .5, '🦧', 32], [102, -.4, '🐅', 28], [141.5, -5.5, '🦜', 28], [101, 13, '🐘', 28], [98, 36, '🐼', 36], [138.6, 35.6, '🗻', 26], [139, 7, '🐳', 40], [96, -5, '🐬', 34], [90, 11, '⛵', 28], [150, 28, '🐙', 34], [156, 2, '🦈', 30], [77, 16, '🐅', 28], [58, -2, '🐠', 28], [28, -8, '🦒', 40], [22, 25, '🐪', 34], [172, -28, '🐬', 34], [176, 12, '🐋', 44], [196, 26, '⛵', 32], [204, 21.5, '🌋', 26], [120, 55, '🐻', 34], [63, -28, '🐙', 34]];

function worldSVG() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 -90 760 910');
  svg.setAttribute('class', 'worldsvg');
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'zoomer'); svg.append(g);
  Object.entries(LANDS).forEach(([k, pts]) => {
    // Round the corners off: from the middle of one side to the middle of the next.
    const d = softPath(pts.map(q => GEO(...q)));
    ['shore', 'land ' + k].forEach((cls, i) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); i ? g.append(p) : g.prepend(p); });
  });
  // Names sit on top of the map as ordinary text, so they get their ㄅㄆㄇ like everything else.
  const names = h('div', { class: 'wnames' }), pct = (lon, lat) => { const [x, y] = GEO(lon, lat); return 'left:' + x / 7.6 + '%;top:' + (y + 90) / 9.1 + '%'; };
  WORLD_PICS.forEach(([lon, lat, e, size]) => names.append(h('i', { class: 'wpic noruby', style: pct(lon, lat) + ';font-size:' + size / 7.6 + 'cqw' }, e)));
  WORLD_NAMES.forEach(([lon, lat, zh, en, cls]) => names.append(h('span', { class: 'cname ' + (cls || ''), style: pct(lon, lat) }, h('b', { class: 'cjk', html: rubyHTML(zh) }), h('small', {}, en))));
  return { svg, g, names };
}

// The plane's path: a curve from a to b, bending out over the sea.
function bez(a, b, c, t) { const u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; }

// The close-up of one place. Its middle, 1200 x 800, always fits on the screen. The land and the sea go on past the edges.
function closeUp(id) {
  const D = FLYMAPS[id], core = h('div', { class: 'fcore', html: `<svg viewBox="0 0 1200 800" class="noruby" aria-hidden="true">${D.art()}</svg>` }), el = h('div', { class: 'fmap' }, core), at = (e, x, y) => { e.style.left = x / 12 + '%'; e.style.top = y / 8 + '%'; return e; };
  D.names.forEach(([x, y, zh, en, cls]) => core.append(at(h('span', { class: 'fname ' + (cls || '') }, zh ? h('b', { class: 'cjk', html: rubyHTML(zh) }) : null, h('small', {}, en)), x, y)));
  D.spots.forEach(q => {
    const b = at(h('button', { class: 'landmark', 'aria-label': q[4], onclick: () => {
      core.querySelectorAll('.maptag').forEach(x => x.remove()); pop(700);
      const t = at(h('div', { class: 'maptag' }, q[5] ? h('span', { class: 'cjk', html: rubyHTML(q[5]) }) : null, h('span', { class: q[5] ? 'small' : '' }, q[4])), q[0], q[1] - q[3] / 2); core.append(t);
      const r = t.getBoundingClientRect(), k = r.width / t.offsetWidth || 1, dx = Math.max(8 - r.left, 0) + Math.min(innerWidth - 8 - r.right, 0); if (dx) t.style.marginLeft = dx / k + 'px';
      if (r.top < 70) { t.classList.add('under'); at(t, q[0], q[1] + q[3] / 2); } setTimeout(() => t.remove(), 3200);
    } }), q[0], q[1]); b.style.width = q[2] / 12 + '%'; b.style.height = q[3] / 8 + '%'; core.append(b);
  });
  return el;
}

const flapper = (el, look) => { const f = figure('bf'); el.innerHTML = ''; el.classList.add('bfly'); el.dataset.id = 'bf'; el.append(f); wear(el, look.trim ? look.trim() : ''); };
// Tap the plane, or whoever is flying: a somersault. Tap an animal on the way: it jumps.
const pet = el => { el.style.pointerEvents = 'auto'; el.addEventListener('click', () => { pop(620); setTimeout(() => pop(820), 120); const k = el.firstElementChild || el; k.animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 900, easing: 'ease-in-out' }); }); };
document.addEventListener('click', e => { const p = e.target.closest && e.target.closest('.travel .wpic'); if (!p) return; pop(500 + Math.random() * 400); p.animate([{ scale: 1 }, { scale: 1.7, rotate: '-14deg' }, { scale: 1.5, rotate: '14deg' }, { scale: 1 }], { duration: 700 }); }, true);
function flyTo(dest, flap) {   // flap: she uses her own wings (what she has on, or ' ')
  return new Promise(done => {
    if (window.__fast) return done();
    if (ROUTES[dest].far) return farTrip(ROUTES[dest]).then(done);
    const go = ROUTES[dest], from = PLACES_W[go.from], to = PLACES_W[go.to], NS = 'http://www.w3.org/2000/svg';
    const ov = h('div', { id: 'travel', class: 'travel' }), { svg, g, names } = worldSVG();
    const mk = (tag, o) => { const e = document.createElementNS(NS, tag); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); g.append(e); return e; };
    const pts = []; for (let i = 0; i <= 40; i++) pts.push(bez(from.at, to.at, go.bend, i / 40));
    const trail = mk('path', { d: 'M' + pts.map(p => p.join(',')).join(' L'), class: 'trail', pathLength: '1000' }); trail.style.strokeDasharray = '1000';
    [from, to].forEach(p => mk('circle', { cx: p.at[0], cy: p.at[1], r: 7, class: 'city' }));
    const plane = h('div', { class: 'wplane noruby' }, '✈️'), cap = h('div', { class: 'tcap' }, go.off), box = h('div', { class: 'tbox' }, svg, names);
    const btn = h('button', { class: 'tskip', 'aria-label': 'Land now', onclick: () => end() }, '⏩'), puff = h('div', { class: 'tpuff' }, ...Array.from({ length: 9 }, () => h('i')));
    const pinOn = (el, id, t) => { const [x, y] = FLYMAPS[id].air, pin = h('div', { class: 'tpin' }, h('b', {}, t), '📍'); pin.style.left = x / 12 + '%'; pin.style.top = y / 8 + '%'; el.firstChild.append(pin); };
    const A = closeUp(go.from), B = closeUp(go.to); B.classList.add('hidden'); pinOn(A, go.from, from.pin);
    ov.append(box, A, B, plane, puff, cap, h('div', { class: 'tbtns' }, btn)); document.body.append(ov);
    if (flap) flapper(plane, flap);
    // The camera. z: 0 = the whole world, 1 = close up. The close-up takes over inside a cloud, at SWAP.
    const K = 26, SWAP = .7;
    let last = [0, 0, 0];
    const draw = (z, spot, map, t) => {
      last = [z, spot, map, t]; const s = Math.pow(K, z), m = [380 * z + spot[0] * (1 - z), 365 * z + spot[1] * (1 - z)], put = p => [(p[0] - spot[0]) * s + m[0], (p[1] - spot[1]) * s + m[1]];
      g.setAttribute('transform', `translate(${m[0] - spot[0] * s} ${m[1] - spot[1] * s}) scale(${s})`); names.style.opacity = Math.max(0, 1 - z * 5); g.classList.toggle('zoom', z > .1);
      const r = svg.getBoundingClientRect(), k = r.width / 760, q = t === undefined ? null : bez(from.at, to.at, go.bend, t), n = t === undefined ? null : bez(from.at, to.at, go.bend, Math.min(1, t + .01)), n0 = q && bez(from.at, to.at, go.bend, Math.max(0, t - .01));
      const near = z >= SWAP; map.classList.toggle('hidden', !near); map.firstChild.style.transform = near ? `scale(${.62 + .38 * (z - SWAP) / (1 - SWAP)})` : '';
      let px;
      if (near) { const c = map.firstChild.getBoundingClientRect(), a = FLYMAPS[map === A ? go.from : go.to].air; px = [c.left + a[0] / 1200 * c.width, c.top + a[1] / 800 * c.height]; }
      else { const p = put(q); px = [r.left + p[0] * k, r.top + (p[1] + 90) * k]; }
      plane.style.left = px[0] + 'px'; plane.style.top = px[1] + 'px'; plane.style.transform = flap ? 'translate(-50%,-50%)' + (n[0] < n0[0] ? ' scaleX(-1)' : '') : 'translate(-50%,-50%) rotate(' + (Math.atan2(n[1] - n0[1], n[0] - n0[0]) * 180 / Math.PI + 45) + 'deg)';   // the ✈️ emoji points up and right
      trail.style.strokeDashoffset = String(1000 * (1 - t)); puff.style.opacity = Math.max(0, 1 - Math.abs(z - SWAP) / .24); puff.style.transform = `scale(${.7 + z})`;
    };
    draw(1, from.at, A, 0); plane.classList.add('landed');
    const again = () => { if (!ov.isConnected) return removeEventListener('resize', again); draw(...last); }; addEventListener('resize', again);
    // One slow, smooth trip: out, over, in. Nothing to press. She can tap what she sees on the way. The plane is already moving while the map zooms.
    const T = 17000, ease = k => k * k * (3 - 2 * k), part = (u, a, b) => ease(Math.max(0, Math.min(1, (u - a) / (b - a)))); let t0 = null, over = false;
    const end = () => { if (over) return; over = true; ov.classList.add('out'); setTimeout(() => { ov.remove(); done(); }, 350); };
    pet(plane);
    const step = now => {
      if (over || !ov.isConnected) return; t0 = t0 || now; const u = Math.min(1, (now - t0) / T), first = u < .5;
      if (u > .04) { plane.classList.remove('landed'); A.querySelectorAll('.tpin').forEach(x => x.remove()); }
      if (u > .93 && !plane.classList.contains('landed')) { plane.classList.add('landed'); pinOn(B, go.to, to.pin); cap.textContent = go.on; }
      if (first) B.classList.add('hidden'); else A.classList.add('hidden');
      draw(first ? 1 - part(u, .05, .4) : part(u, .6, .92), first ? from.at : to.at, first ? A : B, part(u, .28, .72));
      u < 1 ? requestAnimationFrame(step) : end();
    }; requestAnimationFrame(step);
  });
}

/* The far trips: half the world on one flat map. x = longitude x 10, y = -latitude x 10. */
const FAR = {
  europe: [[-9.5,43.5],[-8.8,37],[-6,36],[-2,36.7],[0,38.7],[3.3,42],[6,43],[9,44.4],[12,42],[15.8,38],[16.5,39.8],[18.5,40],[14,43.5],[13.5,45.5],[19,42],[21,37],[23.5,37],[23,40],[30,41],[36,45],[45,47],[60,50],[60,72],[42,67],[28,71],[14,68],[5,61.5],[7,58],[11,59],[13,55.5],[16.5,57],[18,61],[22,65.5],[24,65],[21.5,60.5],[29,60],[22,57],[20,54.5],[12,54.2],[10.5,57.4],[8.2,56.8],[8.5,54],[4.5,52.5],[1.6,50.6],[-1.5,49.4],[-4.6,48.4],[-1.8,46.5],[-1.4,43.4]],
  britain: [[-5.4,50.1],[1.3,51.2],[1.6,52.8],[-.4,54.2],[-2,57.4],[-3.2,58.6],[-5.2,58.4],[-5.6,56],[-3.2,54.8],[-4.6,53.2],[-3,51.6]], ireland: [[-10,51.7],[-6.3,52.2],[-5.8,54.6],[-8,55.3],[-10,54]], iceland: [[-22.5,64],[-18,63.4],[-13.8,65],[-16,66.4],[-22.4,66]],
  africabig: [[-6,35.8],[10,37.2],[11,34],[20,31],[32,31.2],[35,27],[37.5,20],[43,11.8],[51.2,11.8],[47,4],[40,-3],[40.5,-14],[35,-20],[32.5,-27.5],[27,-33.8],[19,-34.8],[16,-28],[12,-17],[13.4,-9],[9,-1],[9.4,4],[4,6.4],[-7.5,4.4],[-13,8.6],[-17,14.6],[-16.4,21.5],[-9.8,29.6]],
  turkey: [[26,39.6],[36,42],[48,42],[60,40],[60,25],[52,24.4],[48,30],[36,36.4],[27.5,36.8]]
};
function farTrip(go) {
  return new Promise(done => {
    const X = -300, Y = -720, W = 1900, H = 1230, P = (lon, lat) => [lon * 10, -lat * 10], pts = o => softPath(o.map(q => P(...q)));
    const lands = Object.entries(Object.assign({}, LANDS, { africa: null, hawaii: null, fiji: null, caledonia: null }, FAR)).filter(q => q[1]).map(([k, o]) => [k, pts(o)]);
    const path = go.path.map(q => P(...q)), at = t => { const n = path.length - 1, f = Math.min(n - .0001, t * n), i = Math.floor(f), u = f - i, p = k => path[Math.max(0, Math.min(n, k))], c = d => .5 * (2 * p(i)[d] + (p(i + 1)[d] - p(i - 1)[d]) * u + (2 * p(i - 1)[d] - 5 * p(i)[d] + 4 * p(i + 1)[d] - p(i + 2)[d]) * u * u + (3 * p(i)[d] - p(i - 1)[d] - 3 * p(i + 1)[d] + p(i + 2)[d]) * u * u * u); return [c(0), c(1)]; };
    const way = 'M' + Array.from({ length: 121 }, (_, i) => at(i / 120).map(v => v.toFixed(1)).join(',')).join(' L'), svg = `<svg class="worldsvg" viewBox="${X} ${Y} ${W} ${H}">` + lands.map(q => `<path class="shore" d="${q[1]}"/>`).join('') + lands.map(q => `<path class="land ${q[0]}" d="${q[1]}"/>`).join('') + `<path class="trail" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="1000" d="${way}"/>` + [path[0], path[path.length - 1]].map(q => `<circle class="city" cx="${q[0]}" cy="${q[1]}" r="11"/>`).join('') + '</svg>';
    const place = (e, lon, lat) => { const [x, y] = P(lon, lat); e.style.left = (x - X) / W * 100 + '%'; e.style.top = (y - Y) / H * 100 + '%'; return e; };
    const box = h('div', { class: 'farbox', html: svg }), pet0 = h('div', { class: 'farpet noruby ' + go.icon, html: go.icon === 'plane' ? '✈️' : '<svg viewBox="0 0 200 200">' + ART.ashui.art + '</svg>' }), cap = h('div', { class: 'tcap' }, go.off), btn = h('button', { class: 'tskip', 'aria-label': 'Land now' }, '⏩'), ov = h('div', { id: 'travel', class: 'travel far' }, box, cap, h('div', { class: 'tbtns' }, btn));
    [[-4, 40, '西班牙', 'Spain'], [20, 6, '非洲', 'Africa'], [104, 35, '中國', 'China'], [126, 26, '台灣', 'Taiwan'], [79, 23, '印度', 'India'], [134, -25, '澳洲', 'Australia'], [140, 39, '日本', 'Japan'], [76, -24, '印度洋', 'Indian Ocean', 'sea'], [-16, -16, '大西洋', 'Atlantic Ocean', 'sea']].forEach(q => box.append(place(h('span', { class: 'cname ' + (q[4] || '') }, h('b', { class: 'cjk', html: rubyHTML(q[2]) }), h('small', {}, q[3])), q[0], q[1])));
    [[25, 21, '🐪'], [22, -10, '🐘'], [37, -4, '🦁'], [21, -29, '🦒'], [47, -19, '🐒'], [101, 60, '🐻'], [103, 28, '🐼'], [136, -20, '🦘'], [62, -34, '🐋'], [90, -14, '🐢'], [2, -34, '🐧'], [-12, 0, '🐬'], [10, 51, '🏰'], [57, 8, '🐙']].forEach(q => box.append(place(h('i', { class: 'wpic noruby' }, q[2]), q[0], q[1])));
    if (go.icon === 'flap') flapper(pet0, go.look || '');
    // Somebody else on another way, at the same time (阿水 in the sea).
    let pet2 = null, at2 = null; if (go.also) { const q2 = go.also.map(q => P(...q)); at2 = t => { const f = Math.min(q2.length - 1.0001, t * (q2.length - 1)), i = Math.floor(f), u = f - i; return [0, 1].map(d => q2[i][d] + (q2[i + 1][d] - q2[i][d]) * u); }; pet2 = h('div', { class: 'farpet noruby swim', html: '<svg viewBox="0 0 200 200">' + ART.ashui.art + '</svg>' }); box.append(pet2); }
    box.append(pet0); document.body.append(ov); const trail = box.querySelector('.trail'), put = t => { const a = at(Math.max(0, t - .004)), b = at(Math.min(1, t + .004)), q = at(t); pet0.style.left = (q[0] - X) / W * 100 + '%'; pet0.style.top = (q[1] - Y) / H * 100 + '%'; trail.style.strokeDashoffset = String(1000 * (1 - t)); if (pet2) { const c = at2(t), d = at2(Math.min(1, t + .01)); pet2.style.left = (c[0] - X) / W * 100 + '%'; pet2.style.top = (c[1] - Y) / H * 100 + '%'; pet2.style.transform = 'translate(-50%,-50%)' + (d[0] < c[0] ? ' scaleX(-1)' : ''); } pet0.style.transform = 'translate(-50%,-50%) ' + (go.icon === 'plane' ? `rotate(${Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 45}deg)` : b[0] < a[0] ? 'scaleX(-1)' : ''); };
    pet(pet0); let t0 = null, over = false; const T = go.ms + 7000, ease = k => k * k * (3 - 2 * k), end = () => { if (over) return; over = true; ov.classList.add('out'); setTimeout(() => { ov.remove(); done(); }, 350); }; btn.onclick = end;
    const step = now => {
      if (over || !ov.isConnected) return; t0 = t0 || now; const ms = Math.min(T, now - t0), k = Math.max(0, Math.min(1, (ms - 1800) / (T - 3800))), z = ms < 3500 ? 1 - ease(ms / 3500) : ms > T - 3500 ? ease((ms - T + 3500) / 3500) : 0, q = ms < T / 2 ? path[0] : path[path.length - 1];
      put(ease(k)); const fx = (q[0] - X) / W * 100, fy = (q[1] - Y) / H * 100, s = 1 + 4 * z; box.style.transformOrigin = fx + '% ' + fy + '%'; box.style.transform = z ? `translate(${(50 - fx) * z}%, ${(50 - fy) * z}%) scale(${s})` : ''; box.classList.toggle('zoomed', z > .12); if (ms > T - 1800) cap.textContent = go.on;
      ms < T ? requestAnimationFrame(step) : end();
    }; put(0); requestAnimationFrame(step);
  });
}
