/* World map flights. A scene with travel: 'tw', 'au', 'cn' or 'home' (see ROUTES) first shows the map:
   the plane flies there, then the map zooms in on where she lands. Drawn by hand, roughly to scale:
   x = (longitude − 88) × 10, y = (36 − latitude) × 10. */

const GEO = (lon, lat) => [(lon - 88) * 10, (36 - lat) * 10];
const LANDS = {
  australia: [[114,-22],[113.5,-26],[115,-34],[118,-35],[123,-34],[129,-31.5],[135,-34.5],[138,-35.5],[140,-38],[141.5,-38.4],[143.5,-38.8],[144.0,-38.45],[144.6,-38.29],[144.45,-38.2],[144.36,-38.1],[144.5,-38.05],[144.65,-37.92],[144.9,-37.83],[145.0,-37.9],[145.1,-38.05],[145.12,-38.18],[145.0,-38.3],[144.75,-38.36],[144.9,-38.5],[145.25,-38.4],[145.5,-38.6],[146.3,-39.1],[147.5,-38.3],[150,-37.5],[151,-34],[153,-31],[153.5,-28],[153,-25],[150,-22],[146,-19],[145,-15],[143.5,-11],[142,-13],[141.5,-17],[140,-17.5],[137,-16],[136.5,-12],[132,-11.5],[130,-13],[129,-15],[126,-14],[123,-17],[121,-19],[117,-20.5]],
  tassie: [[144.6,-40.7],[148.3,-40.9],[148,-43.2],[146,-43.6],[145,-42]],
  asia: [[88,22],[91,22.5],[94,18],[97,16.5],[98,8],[100.5,7],[101.5,2.5],[103.5,1.3],[104.2,3],[103,6],[100.5,13.5],[103,12.5],[105,8.6],[106,10.5],[109,12],[108.5,16],[106,19],[108,21.5],[110.5,21],[113,22.3],[117,23.5],[119.5,26],[121.5,28.5],[122,31],[121,32.5],[120.5,34.5],[119.5,36],[122.5,37],[121,37.8],[119,37.3],[117.8,38.7],[119.5,39.8],[121,40.8],[121.6,39],[124.3,40],[125,38],[126.4,37],[126.4,34.5],[129,35.2],[129.3,37],[127.5,39.6],[130.5,42.4],[134,44],[140,50],[141,60],[88,60]],
  japan: [[129.6,33.2],[131,31.2],[131.8,32.5],[133,33.3],[135,33.6],[136.9,34.3],[139,34.7],[140.8,35.5],[141,38],[142,39.6],[141.3,41.3],[140,40.6],[139.6,38.5],[137,37.2],[133,35.6],[130.5,34.5]],
  taiwan: [[121.55,25.3],[121.9,25.0],[121.85,24.6],[121.6,24.0],[121.45,23.3],[121.0,22.6],[120.85,21.9],[120.7,22.3],[120.3,22.55],[120.15,23.0],[120.1,23.6],[120.3,24.2],[120.7,24.6],[121.0,25.0]],
  luzon: [[120.5,18.5],[122.3,18.4],[122,16],[124,13.5],[121.8,14],[120.5,14.5],[120,16.3]],
  mindanao: [[122,8],[126.3,7],[126,9.7],[123.8,8.6]],
  borneo: [[109,1.5],[110,-2.8],[114.5,-4],[116.5,-2],[118,1],[119,5],[117,7],[115,4.8],[111.5,2.5]],
  sumatra: [[95.3,5.6],[98,4],[103.8,-1],[106,-5.8],[104.5,-5.8],[101,-2.5],[97.5,1.5]],
  java: [[105.2,-6.8],[110,-6.9],[114.5,-7.8],[114.4,-8.7],[108,-7.8],[105.5,-7]],
  sulawesi: [[119,-5.5],[120.5,-5.5],[121,-2],[123,-1],[124.5,1.3],[120.5,1],[119.5,-0.5]],
  newguinea: [[131,-1.3],[135,-3.3],[138,-1.6],[141,-2.6],[145.8,-5],[147.5,-6.2],[150.2,-10.5],[146,-8.2],[143.5,-9],[141,-9.2],[138,-8.2],[137.8,-5],[133,-4],[132,-2.8]]
};
const PLACES_W = {
  mel: { at: GEO(144.84, -37.67), zh: '墨爾本', en: 'Melbourne', pin: '墨爾本機場 Melbourne Airport' },
  tpe: { at: GEO(121.23, 25.08), zh: '桃園', en: 'Taoyuan', pin: '桃園機場 Taoyuan Airport' },
  pek: { at: GEO(116.6, 40.08), zh: '北京', en: 'Beijing', pin: '北京 Beijing' }
};

// dest → from, to, how far the path bends, how much to zoom in, what it says
const ROUTES = {
  tw: { from: 'mel', to: 'tpe', bend: GEO(150, -2), k: 5, off: '飛去台灣！ Off to Taiwan!', on: '到台灣了！ We are in Taiwan!' },
  au: { from: 'tpe', to: 'mel', bend: GEO(150, -2), k: 8, off: '飛回澳洲！ Back to Australia!', on: '到墨爾本了！ We are in Melbourne!' },
  cn: { from: 'tpe', to: 'pek', bend: GEO(126, 33), k: 4, off: '飛去中國！ Off to China!', on: '到北京了！ We are in Beijing!' },
  home: { from: 'pek', to: 'tpe', bend: GEO(126, 33), k: 5, off: '飛回台灣！ Back to Taiwan!', on: '到台灣了！ We are in Taiwan!' }
};

function worldSVG() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 -90 760 910');
  svg.setAttribute('class', 'worldsvg');
  const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'zoomer'); svg.append(g);
  Object.entries(LANDS).forEach(([k, pts]) => {
    // Round the corners off: from the middle of one side to the middle of the next.
    const c = pts.map(q => GEO(...q)), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = c.length, d = 'M' + mid(c[n - 1], c[0]) + c.map((q, i) => ' Q' + q + ' ' + mid(q, c[(i + 1) % n])).join('') + 'Z';
    ['shore', 'land ' + k].forEach((cls, i) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); i ? g.append(p) : g.prepend(p); });
  });
  // Names sit on top of the map as ordinary text, so they get their ㄅㄆㄇ like everything else.
  const names = h('div', { class: 'wnames' });
  const label = (x, y, t, cls) => { const e = h('span', { class: cls, style: 'left:' + x / 7.6 + '%;top:' + (y + 90) / 9.1 + '%' }, t); names.append(e); return e; };
  label(...GEO(124, -28.6), '澳洲 Australia', 'cname');
  label(...GEO(99, 26.5), '亞洲 Asia', 'cname');
  label(...GEO(122.8, 19.6), '台灣', 'cname small');
  // What lives there, and what to see. Only a picture: it fades out with the names.
  [[122, -24, '🐪', 34], [132, -20, '🦘', 40], [148.5, -32.5, '🐨', 32], [151.5, -15.5, '🐠', 28], [148.8, -12.6, '🐢', 26], [108, -22, '🐋', 44], [140, -42.6, '🐧', 30], [156, -37, '⛵', 32], [113.8, .5, '🦧', 32], [102, -.4, '🐅', 28], [110, -7.4, '🌋', 26], [141.5, -5.5, '🦜', 28], [121.6, 12.5, '🥭', 26], [101, 16, '🐘', 34], [105, 33.5, '🐼', 36], [138.6, 36.6, '🗻', 30], [139, 14, '🐳', 40], [94, -12, '🐬', 34], [128, 23.8, '🧋', 28], [92, 9, '⛵', 28], [150, 27, '🐙', 34], [143, 3, '🦈', 30]].filter(q => q[3]).forEach(([lon, lat, e, size]) => { const [x, y] = GEO(lon, lat), m = h('i', { class: 'wpic noruby', style: 'left:' + x / 7.6 + '%;top:' + (y + 90) / 9.1 + '%;font-size:' + size / 7.6 + 'cqw' }, e); names.append(m); });
  label(...GEO(133.6, 41.2), '日本 Japan', 'cname small');
  return { svg, g, label, names };
}

// The plane's path: a curve from a to b, bending out over the sea.
function bez(a, b, c, t) { const u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; }

function flyTo(dest) {
  return new Promise(done => {
    if (window.__fast) return done();
    const go = ROUTES[dest], from = PLACES_W[go.from], to = PLACES_W[go.to];
    const ctrl = go.bend;
    const ov = h('div', { id: 'travel', class: 'travel' });
    const { svg, g, label, names } = worldSVG();
    const NS = 'http://www.w3.org/2000/svg';
    // dotted trail behind the plane
    const trail = document.createElementNS(NS, 'path');
    const pts = []; for (let i = 0; i <= 40; i++) pts.push(bez(from.at, to.at, ctrl, i / 40));
    trail.setAttribute('d', 'M' + pts.map(p => p.join(',')).join(' L'));
    trail.setAttribute('class', 'trail'); g.append(trail);
    [from, to].forEach(p => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', p.at[0]); c.setAttribute('cy', p.at[1]); c.setAttribute('r', 7); c.setAttribute('class', 'city'); g.append(c); });
    const left = from.at[0] > 500;   // near the edge: the name goes on the other side
    label(from.at[0] + (left ? -18 : 18), from.at[1], from.zh + ' ' + from.en, 'city-l' + (left ? ' left' : ''));
    const plane = h('div', { class: 'wplane' }, '✈️');
    const cap = h('div', { class: 'tcap' }, go.off);
    const btn = h('button', { class: 'go hidden', onclick: () => { ov.classList.add('out'); setTimeout(() => { ov.remove(); done(); }, 350); } }, 'Land ▸');
    const box = h('div', { class: 'tbox' }, svg, names, plane);
    ov.append(cap, box, h('div', { class: 'tbtns' }, btn));
    document.body.append(ov);
    const place = (x, y, ang) => {
      const r = svg.getBoundingClientRect(), bx = box.getBoundingClientRect(), s = r.width / 760;
      plane.style.left = (r.left - bx.left + x * s) + 'px'; plane.style.top = (r.top - bx.top + (y + 90) * s) + 'px';
      plane.style.transform = 'translate(-50%,-50%) rotate(' + ang + 'deg)';
    };
    const T = 4200; let t0 = null;
    const step = now => {
      if (!ov.isConnected) return;
      t0 = t0 || now;
      const t = Math.min(1, (now - t0) / T), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const [x, y] = bez(from.at, to.at, ctrl, e), [x2, y2] = bez(from.at, to.at, ctrl, Math.min(1, e + .01));
      const ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + 45;   // the ✈️ emoji points up and right
      place(x, y, ang);
      trail.style.strokeDashoffset = String(1000 * (1 - e));
      if (t < 1) return requestAnimationFrame(step);
      // landed: zoom in on the airport
      plane.classList.add('landed'); trail.style.strokeDasharray = 'none';
      const k = go.k;   // zoom in, with the airport in the middle
      g.style.transform = 'translate(' + (380 - to.at[0] * k) + 'px,' + (365 - to.at[1] * k) + 'px) scale(' + k + ')';
      g.classList.add('zoom'); names.classList.add('zoom');
      setTimeout(() => {
        const pin = h('div', { class: 'tpin' }, h('b', {}, to.pin), '📍');
        box.append(pin);
        pin.style.left = '50%'; pin.style.top = '50%';
        cap.textContent = go.on;
        btn.classList.remove('hidden'); btn.focus();
      }, 1700);
    };
    trail.style.strokeDasharray = '1000'; trail.setAttribute('pathLength', '1000'); trail.style.strokeDashoffset = '1000';
    requestAnimationFrame(step);
  });
}

