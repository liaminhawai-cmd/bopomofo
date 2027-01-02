/* The airport. Wherever a flight is, she first buys the ticket: a big board with every country on it (flag, map, name).
   She reads where they have to go. A wrong ticket is a real ticket: she flies there, sees it is the wrong place, and has to buy a ticket out of there.
     ticket: { to: 'tw', why: 'The Baron is in Taiwan!' }    on a scene. why is a line in English, or { zh, en }
     travel: 'tw' on the same scene: then she flies there too. Without travel she is on her way, and the story shows the rest.
     wait: '...' : there is no plane today, and this is what she says. (Chapter 2: she has wings.)
     with: ['bao'] : who is coming too. seat: true = the story needs her on the plane.
   She has wings, so she can always flap there instead (free). Her friends have no wings: they go on the plane, and she meets them at the airport.
   In the journal there is nothing to buy. A ticket is 2 coins, or nothing if she has none. */
const TICKET = 2;
const FLAG = (() => {
  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, star = (x, y, r, f, n = 5, k = .4, a0 = 0) => `<path fill="${f}" d="M${Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2 + a0, q = i % 2 ? r * k : r; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join(' L')}Z"/>`, L = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  return {
    au: R(0, 0, 120, 80, '#1b2a6b') + '<svg x="0" y="0" width="60" height="40" viewBox="0 0 60 40">' + L('M0 0 L60 40 M60 0 L0 40', '#fff', 8) + L('M0 0 L60 40 M60 0 L0 40', '#d8232a', 3) + L('M30 0 V40 M0 20 H60', '#fff', 13) + L('M30 0 V40 M0 20 H60', '#d8232a', 8) + '</svg>' + star(30, 60, 11, '#fff', 7, .45) + star(90, 67, 6, '#fff', 7, .45) + star(90, 13, 6, '#fff', 7, .45) + star(75, 36, 6, '#fff', 7, .45) + star(104, 30, 6, '#fff', 7, .45) + star(97, 44, 3.4, '#fff'),
    tw: R(0, 0, 120, 80, '#d8232a') + R(0, 0, 60, 40, '#1b2f8c') + star(30, 20, 15, '#fff', 12, .62) + '<circle cx="30" cy="20" r="9.2" fill="#1b2f8c"/><circle cx="30" cy="20" r="7.6" fill="#fff"/>',
    cn: R(0, 0, 120, 80, '#de2910') + star(20, 20, 12, '#ffde00') + star(40, 8, 4, '#ffde00', 5, .4, .4) + star(48, 16, 4, '#ffde00', 5, .4, .1) + star(48, 28, 4, '#ffde00') + star(40, 36, 4, '#ffde00', 5, .4, .4),
    es: R(0, 0, 120, 80, '#c8202b') + R(0, 20, 120, 40, '#ffc61a') + '<path d="M30 32 h16 v12 q0 8 -8 10 q-8 -2 -8 -10Z" fill="#c8202b" stroke="#8d6a1f" stroke-width="1.5"/><path d="M31 31 l2 -6 5 3 5 -3 2 6Z" fill="#8d6a1f"/><path d="M26 30 v24 M50 30 v24" stroke="#f3ead8" stroke-width="3"/>',
    jp: R(0, 0, 120, 80, '#fff') + '<circle cx="60" cy="40" r="24" fill="#bc002d"/>'
  };
})();
const COUNTRY = {
  au: { n: 'Australia', zh: '澳洲', at: [144.84, -37.67], place: 'mel', c: '#f0c9a0', land: ['australia', 'tassie'], hello: 'Welcome to Australia!', see: 'A small dog sniffs Butterfly\'s bag. It sits down. It is not going to move. It can smell the sandwich.' },
  tw: { n: 'Taiwan', zh: '台灣', at: [121.23, 25.08], place: 'tpe', c: '#f7c97a', land: ['taiwan'], hello: '歡迎來到台灣！', see: 'There is a 7-Eleven. Next to it, there is a 7-Eleven.' },
  cn: { n: 'China', zh: '中國', at: [116.6, 40.08], place: 'pek', c: '#e9a48f', land: ['china', 'hainan'], hello: '欢迎！', see: 'It is SO big. A man rides past on a very small bike. He works here. He is on his way to the other end.' },
  es: { n: 'Spain', zh: '西班牙', at: [-3.6, 40.5], c: '#f1d27c', land: ['spain'], hello: '¡Bienvenidos!', see: 'A man has a big leg of ham. The ham has its own seat.' },
  jp: { n: 'Japan', zh: '日本', at: [140.4, 35.8], c: '#f3b8c4', land: ['japan', 'hokkaido', 'shikoku', 'kyushu'], hello: 'ようこそ！', see: 'A robot bows to Butterfly. Butterfly bows back. The robot bows again. This goes on for some time.' }
};
const SHAPES = {
  china: [[73.6, 39.4], [80.2, 42.2], [80.5, 45], [85.6, 47], [87.8, 49.1], [91, 45.2], [96.4, 42.8], [105, 41.6], [111.8, 43.6], [116, 46.3], [119.8, 46.8], [116.8, 49.8], [121, 53.2], [125.6, 53], [127.6, 49.8], [130.8, 48.8], [134.7, 48.3], [131, 44.9], [130.5, 42.6], [126, 41.2], [121.4, 38.9], [121.4, 40.8], [118, 39.1], [119, 37.3], [122.5, 37.2], [119.3, 35], [121.8, 31.6], [121.6, 28.4], [118.2, 24.4], [113.8, 22.2], [110.4, 20.4], [108.2, 21.6], [105.4, 23.2], [101.6, 21.3], [98.8, 24.2], [97.4, 28.2], [91.8, 27.8], [86, 28], [81.2, 30.2], [78.8, 33.4], [75.6, 36.8]],
  hainan: [[108.8, 19.4], [110.9, 20], [109.7, 18.2]],
  spain: [[-9.2, 43.1], [-7.8, 43.8], [-4, 43.4], [-1.7, 43.3], [.7, 42.8], [3.2, 42.4], [3.1, 41.8], [.8, 40.8], [-.3, 39.4], [.2, 38.7], [-.7, 37.7], [-2.1, 36.7], [-4.5, 36.7], [-5.6, 36], [-6.4, 36.8], [-7.4, 37.2], [-7, 38.2], [-7.4, 39.6], [-6.8, 41], [-6.6, 41.9], [-8.2, 42], [-8.9, 41.9]],
  japan: [[131, 34.4], [132.6, 34], [135.1, 34.6], [135.8, 33.5], [137, 34.6], [138.8, 34.7], [140.8, 35.6], [141, 37.4], [142, 39.6], [141.3, 41.4], [140.2, 40.8], [139.8, 39], [138.4, 37.4], [137, 37.4], [136, 35.8], [133, 35.5]], kyushu: [[130, 33.4], [131, 33.9], [132, 32.9], [131.1, 31.2], [130.2, 31.3], [129.7, 32.8]], shikoku: [[132.4, 33.4], [134.4, 34.3], [134.3, 33.4], [133, 32.8]]
};
function countryMap(id) {
  const C = COUNTRY[id], k = Math.cos(C.at[1] * Math.PI / 180), rings = C.land.map(n => (SHAPES[n] || LANDS[n]).map(([a, b]) => [a * k, -b])), all = rings.flat(), x = all.map(q => q[0]), y = all.map(q => q[1]), x0 = Math.min(...x), y0 = Math.min(...y), s = Math.min(180 / (Math.max(...x) - x0), 120 / (Math.max(...y) - y0)), ox = (200 - s * (Math.max(...x) - x0)) / 2, oy = (140 - s * (Math.max(...y) - y0)) / 2;
  return `<svg viewBox="0 0 200 140"><rect width="200" height="140" rx="14" fill="#8cc4e6"/>${rings.map(r => `<path d="${softPath(r.map(q => [ox + (q[0] - x0) * s, oy + (q[1] - y0) * s]))}" fill="${C.c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`).join('')}</svg>`;
}
const flagArt = id => `<svg viewBox="0 0 120 80" class="flagart">${FLAG[id]}</svg>`;
// From one country to another: the close-up map if there is one for both, or the very wide one.
const CLOSE = { 'au-tw': 'tw', 'tw-au': 'au', 'tw-cn': 'cn', 'cn-tw': 'home', 'au-cn': 'aucn', 'cn-au': 'cnau' };
function hop(a, b, flap, also, look) {
  if (CLOSE[a + '-' + b]) return flyTo(CLOSE[a + '-' + b], flap && (look || ' '));
  if (window.__fast) return Promise.resolve();
  const p = COUNTRY[a].at, q = COUNTRY[b].at, B = COUNTRY[b], m = (k, up) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k + up], up = Math.min(14, Math.hypot(q[0] - p[0], q[1] - p[1]) * .12);
  return farTrip({ icon: flap ? 'flap' : 'plane', look, also: also && ROUTES[b].path, path: [p, m(.33, up), m(.67, up), q], ms: 4600, off: 'Off to ' + B.n + '!', on: '到' + B.zh + '了！ We are in ' + B.n + '!' });
}
// The words of a line, with the pen. say = 'text' or { zh, en }.
function airLine(say) {
  const zhs = say && say.zh, text = zhs || say, el = zhs ? h('div', { class: 'line cjk', html: rubyHTML(zhs) }) : h('div', { class: 'line' }, text);
  const pen = h('button', { class: 'mini', onclick: () => { if (!spend(CFG.readCost, 'Airport line read aloud')) return; talker = 'bf'; penSays(el, text, !!zhs, CFG.readCost); } }); penLabel(pen, CFG.readCost);
  return [el, pen];
}
const airFace = (look, id = 'bf') => { const f = h('div', { class: 'av airman', 'data-id': id }, figure(id)); if (id === 'bf') wear(f, look || ''); return f; };
function airScreen(cls, ...kids) { const el = h('div', { class: 'airport ' + cls }, ...kids); document.querySelectorAll('.airport').forEach(x => x.remove()); document.body.append(el); el.style.top = Math.round($('top').getBoundingClientRect().bottom + 4) + 'px'; return el; }

// The board. at: where she is. Gives the country on the ticket.
function buyTicket(at, t, look) {
  return new Promise(done => {
    const spot = h('div', { class: 'tickspot' }), board = h('div', { class: 'airboard' }, h('div', { class: 'airtop noruby' }, h('span', {}, '✈ AIRPORT'), t.story ? h('button', { class: 'airwho', onclick: () => leave('story') }, '❗ Hey! Who is that?') : h('span', {}, 'TICKETS'), t.back ? h('button', { class: 'airback', 'aria-label': 'Back to town', onclick: () => leave('back') }, '✕') : null), h('div', { class: 'aircards' }, ...Object.keys(COUNTRY).map(id => {
      const C = COUNTRY[id], here = id === at;
      return h('button', { class: 'aircard' + (here ? ' here' : ''), 'data-to': id, disabled: here ? '' : null, onclick: e => { board.querySelectorAll('.on').forEach(x => x.classList.remove('on')); e.currentTarget.classList.add('on'); pop(640); pick(id); } }, h('span', { class: 'airpic', html: countryMap(id) }), h('span', { class: 'airflag', html: flagArt(id) }), h('span', { class: 'cjk airzh', html: rubyHTML(C.zh) }), h('b', {}, C.n), here ? h('span', { class: 'airhere' }, 'You are here') : null);
    })));
    const leave = how => { el.remove(); done({ [how]: true }); };
    const pick = id => {
      const C = COUNTRY[id], free = S.coins < TICKET; let sold = false;
      spot.replaceChildren(h('div', { class: 'planeticket' }, h('span', { html: flagArt(id) }), h('span', { class: 'tickname' }, h('small', {}, 'One ticket to'), h('b', {}, C.n)), h('button', { class: 'go', onclick: () => { if (sold) return; if (!free && !spend(TICKET, 'Plane ticket to ' + C.n)) return; go(); } }, 'Buy it ', h('span', { class: 'noruby' }, free ? '🆓' : '−' + TICKET + ' 🪙')), t.seat ? null : h('button', { class: 'flapb', onclick: () => { if (!sold) go(true); } }, airFace(look), 'Fly on my own')));
      const go = flap => { sold = true; pop(880); setTimeout(() => { el.remove(); done({ id, flap }); }, 650); };
    };
    const el = airScreen('tickets', board, h('div', { class: 'airtalk' }, airFace(look), h('div', { class: 'words' }, ...airLine(t.why)), spot));
    window.__air = { buy: (id, flap) => { board.querySelector(`[data-to=${id}]`).click(); spot.querySelector(flap ? '.flapb' : '.go').click(); } };
  });
}
// A few lines on the airport picture. ▸ goes on.
function airSays(at, lines, look, pals) {
  return new Promise(done => {
    const C = COUNTRY[at], words = h('div', { class: 'words' }), next = h('button', { class: 'go nextb', onclick: () => go() }, '▸'); let i = 0;
    const el = airScreen('arrive', h('div', { class: 'airhall', html: `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">${lightArt(PLACE_ART.airport().replace('✈ Gates 1 – 20', '').replace(/<rect x="400" y="22"[^>]*>/, ''))}</svg>` }, h('div', { class: 'airhello noruby' }, h('span', { html: flagArt(at) }), C.hello), h('div', { class: 'airmen' }, ...pals.map(id => airFace(look, id)))), h('div', { class: 'airtalk' }, words, next));
    const go = () => { if (i >= lines.length) { el.remove(); return done(); } words.replaceChildren(...airLine(lines[i++])); }; go(); window.__air = { next: go };
  });
}
// Her friends get off the plane.
const OFF_PLANE = {
  bao: '包包 gets off the plane. He says that the snacks were good. He does not say how many.',
  agong: '外公 is asleep. They roll him off the plane with the bags.',
  grandad: 'Grandad gets off the plane. He has kept the free socks. He has them all on.',
  bmama: 'Ama gets off the plane. She has nine new friends.',
  long: '小龍 gets off the plane. He has kept his ticket, his cup and his sick bag.'
};
/* The whole trip. t = { from, to, why, fly, wait, with, seat }. Gives back the country she set off from. */
async function goAbroad(t, look) {
  if (S.book || window.__fast) { if (t.fly) await hop(t.from, t.to, false, t.also, look); return t.from; }
  const pals = t.with || [], all = ['bf', ...pals];
  let at = cur && cur.air || t.from, first = true, alone = false; if (at === t.to) at = t.from;
  for (;;) {
    const { id, flap } = await buyTicket(at, t, look);
    if (first) track('en:read', id === t.to, 'Plane ticket'); first = false; alone = !!flap && pals.length > 0;
    if (id === t.to) {
      if (t.wait && !flap) await airSays(at, t.wait, look, all); else if (t.fly) await hop(at, id, flap, t.also, look);
      if (alone && t.fly) { await airSays(id, ['Butterfly gets there first. She sits down and waits for the plane.'], look, ['bf']); await airSays(id, [OFF_PLANE[pals[pals.length - 1]]], look, all); }
      return at;
    }
    await hop(at, id, flap, false, look); at = id; if (cur) { cur.air = id; save(); }
    const C = COUNTRY[id];
    await airSays(id, [C.see].concat(alone ? ['She waits and waits. ' + CAST[pals[0]].n + ' does not get off the plane.', 'Hey! I think I have come to the wrong place.'] : 'Hey! I think we have come to the wrong place.', 'This is ' + C.n + '! ' + (alone ? 'I' : 'We') + ' need to go to ' + COUNTRY[t.to].n + '.'), look, alone ? ['bf'] : all);
  }
}
// Where each trip in the story starts.
const ROUTE_FROM = { tw: 'au', au: 'tw', cn: 'tw', es: 'tw', home: 'cn', eshome: 'es' };
/* Between chapters: the airport on the town map. She can buy a ticket to anywhere, any time. Australia and Taiwan have a town for her;
   in the others she has a look round, and then it is back to the board. waits: somebody needs her in the other town.
   story: somebody is at this airport with a story. Gives { map } where she lands, { story } or { back }. */
async function freeFlight(map, waits, story) {
  const home = map === 'tw' ? 'tw' : 'au', town = { tw: 'tw', au: 'mel' }; let at = home;
  if (window.__fast) return story ? { story } : { map: map === 'tw' ? 'mel' : 'tw' };
  const hint = map === 'tw' ? { zh: '有人在澳洲等我！', en: 'Somebody is waiting for me in Australia!' } : 'Somebody is waiting for me in Taiwan!';
  for (;;) {
    const t = await buyTicket(at, { why: waits ? hint : at === home ? 'I can go anywhere! Where do I want to go?' : 'That was fun! Where do I want to go next?', story: at === home && story, back: at === home }, '');
    if (!t.id) return t;
    await hop(at, t.id, t.flap, false, ''); at = t.id;
    if (town[at]) return { map: town[at] };
    await airSays(at, [COUNTRY[at].see], '', ['bf']);
  }
}
