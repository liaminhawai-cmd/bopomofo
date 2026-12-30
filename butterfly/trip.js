/* Going from one place to another in the same country: they are on the map, the map zooms out, they go along the road, it zooms in on the new place, and the story goes on.
   On a scene:  trip: { map: 'mel', from: 'shop', to: 'marsh', by: 'ute', who: ['grandad', 'dusty', 'bao', 'bf'], say: 'Off to Bacchus Marsh!' }
     map: mel, tw, vic (all of Victoria), cn (Beijing and the soldiers)    from, to: pins (MAPS)    by: ute taxi mataxi bus train truck scooter walk run fly
     say: a few words, never a line she needs. Nothing to press: it goes by itself. She can tap things on the map on the way, and the car. ▸ is there if she is in a hurry.
     dark: true: night comes while they go. dark: 'dawn': they go by night, and the sun comes up.
     via: ['street']: the long way round.    leg: only as far as this much of the road (.5), for a stop on the way.
   ROADS = every road, from pin to pin, the same lines as in the drawings. A new pin needs a road here. */
Object.assign(MAPS, {
  vic: { title: 'Victoria', start: 'marsh', pins: {
    castle: { x: 120, y: 306, n: 'The castle' }, marsh: { x: 270, y: 382, n: 'Bacchus Marsh' }, avenue: { x: 392, y: 296, n: 'The big trees' }, apple: { x: 500, y: 392, n: 'The Big Apple' }, city: { x: 660, y: 316, n: 'Melbourne' }, lookout: { x: 930, y: 372, n: 'The top of the hill' }, lakes: { x: 1090, y: 480, n: 'Lakes Entrance' } } },
  cn: { title: '中國 China', start: 'airport', pins: {
    airport: { x: 1040, y: 520, n: '機場' }, city: { x: 850, y: 436, n: '北京' }, long: { x: 560, y: 336, n: '小龍家' }, wall: { x: 800, y: 196, n: '長城' }, noodles: { x: 610, y: 520, n: '麵' }, soldiers: { x: 170, y: 600, n: '兵馬俑' } } }
});
Object.assign(LANDMARKS, {
  vic: [[62, 200, 90, 90, 'Gold! They dig it up here.'], [170, 460, 120, 60, 'Windmills'], [92, 590, 150, 90, 'The Twelve Apostles'], [560, 120, 230, 120, 'Mountains with snow on them'], [330, 170, 110, 80, 'Hanging Rock'], [560, 520, 150, 90, 'The bay'], [700, 610, 100, 50, 'Little penguins'], [800, 470, 130, 60, 'Cows'], [745, 402, 70, 40, 'A very, very long worm. It is real!'], [880, 620, 110, 70, 'A whale'], [960, 200, 180, 100, 'Big, big trees'], [1130, 330, 80, 70, 'A koala'], [1010, 580, 90, 50, 'Dolphins'], [470, 210, 70, 50, 'Grapes']],
  cn: [[420, 120, 700, 120, 'The Great Wall', '長城'], [930, 350, 120, 80, 'The palace', '故宮'], [420, 470, 110, 90, 'A panda', '熊貓'], [250, 330, 160, 90, 'The river is yellow', '黃河'], [1130, 640, 110, 80, 'The sea', '大海'], [760, 620, 80, 60, 'Dumplings', '餃子'], [330, 620, 120, 40, 'The very fast train', '高鐵'], [1110, 200, 90, 80, 'Camels', '駱駝']]
});
(() => {
  const { P, R, C, E, L, T, at, many, sh, box, house, door, win, tree, hill, plane, airport, bob, go, stall, city, mcg, bigapple, sheep, sail, wave, penguin, apostles, hsr } = MAP_KIT;
  const land = (a, b) => R(0, 0, 1200, 700, a) + many(30, i => E((i * 263) % 1200, (i * 151) % 700, 64 + i % 4 * 24, 24 + i % 3 * 8, b));
  const road = (d, c = '#efe5cf', w = 24) => L(d, 'rgba(90,80,60,.18)', w + 6) + L(d, c, w) + L(d, '#fff', 2, 'stroke-dasharray="11 13" opacity=".85"');
  const homes = list => list.map(([x, y], i) => at(x, y, house(64, 40, 30, ['#fdebd6', '#f7f3ea', '#e9eef2'][i % 3], '#d3c3ab', ['#c9694f', '#7d93a8', '#b8574a'][i % 3], '#8f4a3c') + door(-14, 18, 26, '#8d6545') + win(6, -30, 18, 16), .42)).join('');
  const forest = (x, y, cols, rows, s = .4, f = '#5da058') => many(cols * rows, i => tree(x + i % cols * 25 + (Math.floor(i / cols) % 2) * 12, y + Math.floor(i / cols) * 17, s, i % 3 ? f : '#77b56a'));
  const cow = (x, y, s = 1) => at(x, y, E(0, 2, 22, 4, 'rgba(40,60,30,.2)') + L('M-12 0 V-10 M-5 0 V-10 M8 0 V-10 M14 0 V-10', '#3b2a3d', 3.4) + R(-17, -25, 36, 17, '#fff', 7) + E(-6, -18, 6, 5, '#3b2a3d') + E(9, -14, 6, 4, '#3b2a3d') + E(23, -25, 7, 6, '#fff') + E(27, -23, 4, 3, '#f4a9b8') + C(23, -27, 1.4, '#222'), s);
  const mill = (x, y, s = 1, late = 0) => at(x, y, L('M0 0 L0 -84', '#fff', 5) + `<g class="millspin" style="transform-origin:0px -84px;animation-delay:-${late}s">` + many(3, i => `<g transform="rotate(${i * 120} 0 -84)">` + P('M-3 -86 L0 -132 L4 -86Z', '#fff') + '</g>') + '</g>' + C(0, -84, 4, '#cfd8e2'), s);
  const snowy = (x, y, s) => at(x, y, P('M-120 0 L-20 -120 L14 -84 L44 -112 L130 0Z', '#8fa8b8') + P('M-20 -120 L-58 -74 L-38 -80 L-22 -64 L-6 -80 L14 -84Z M44 -112 L22 -90 L38 -78 L52 -86 L68 -82Z', '#fff'), s);
  const castle = () => sh(110, 20) + R(-52, -44, 104, 44, '#a99fa8') + many(6, i => R(-52 + i * 19, -52, 11, 10, '#a99fa8')) + [-58, 58].map(x => R(x - 12, -78, 24, 78, '#8f8590') + many(3, i => R(x - 12 + i * 9, -86, 6, 9, '#8f8590')) + P(`M${x} -112 L${x + 18} -104 L${x} -96Z`, '#e5484d') + L(`M${x} -112 V-84`, '#4a4552', 2.4)).join('') + P('M-13 0 V-22 A13 13 0 0 1 13 -22 V0Z', '#5b4038');
  const cliff = P('M-60 0 Q-50 -52 0 -54 Q60 -54 74 0Z', '#8db36f') + P('M-60 0 Q-50 -30 -20 -50 Q-30 -20 -24 0Z', '#a6c785') + R(8, -84, 6, 32, '#8d6545') + R(-8, -92, 38, 16, '#fff3dc', 3) + C(4, -84, 3, '#3b2a3d') + L('M10 -84 h14', '#3b2a3d', 2);
  const whale = (x, y, s) => at(x, y, bob(P('M-46 0 Q-40 -30 0 -30 Q34 -28 44 -8 Q56 -8 62 -24 Q70 -6 58 4 Q20 18 -46 0Z', '#4f7fa8') + P('M-44 2 Q-10 14 40 2 Q10 18 -44 2Z', '#dff0f8') + C(-28, -12, 2.6, '#fff') + L('M-10 -32 q-3 -14 -12 -16 M-10 -32 q3 -14 12 -16', '#e6f6ff', 4)), s);
  MAP_ART.vic = o => land('#b4d892', '#c2e0a2') + many(9, i => E(40 + i * 60, 210 + (i % 3) * 26, 50, 16, '#dcd79a'))
    + P('M0 566 Q120 520 250 560 T450 530 Q470 470 520 452 Q600 440 640 480 Q650 520 616 548 Q700 560 760 590 T930 560 Q1040 540 1110 506 T1200 470 V700 H0Z', '#f3dfae') + P('M0 590 Q120 540 250 584 T462 556 Q486 486 530 470 Q596 460 622 488 Q626 520 584 556 Q700 590 760 616 T930 586 Q1050 562 1120 526 T1200 494 V700 H0Z', '#6fbfe6')
    + many(16, i => wave(40 + (i * 173) % 1120, 630 + (i * 29) % 60)) + wave(530, 500) + wave(560, 526)
    + snowy(560, 170, .9) + snowy(690, 186, .74) + snowy(800, 176, .62) + hill(330, 208, .28, '#9aa57a', '#b3bd90') + at(330, 176, P('M-34 0 L-26 -34 L-12 -26 L-4 -48 L10 -30 L22 -36 L34 0Z', '#9d8f86')) + hill(1010, 250, .7, '#6aa56b', '#84bb80') + hill(150, 190, .4, '#a5bf7c', '#bcd092')
    + road('M120 316 Q190 380 270 390 T392 306 T500 402 T660 326 Q800 420 930 382 T1090 490') + road('M660 326 Q700 230 640 150', '#e9e0cc', 13) + road('M270 390 Q240 480 130 520', '#e9e0cc', 13) + road('M660 326 Q690 440 690 560', '#e9e0cc', 13)
    + at(62, 236, P('M-34 0 L-4 -44 L26 0Z', '#c9a06a') + L('M-4 -44 V-64 M-14 -54 H6', '#8d6545', 5) + C(-14, -8, 5, '#ffd45e') + C(2, -5, 6, '#ffd45e') + C(14, -9, 4, '#ffd45e'))
    + at(120, 292, castle(), .72) + mill(130, 482, .52) + mill(172, 494, .62, 1) + mill(214, 480, .5, 2)
    + homes([[226, 350], [330, 350], [300, 420], [240, 430], [600, 372], [720, 366], [744, 310], [600, 280], [760, 440], [1030, 430], [1050, 520], [1130, 440], [20, 330], [180, 262], [860, 330]])
    + at(270, 366, house(96, 50, 40, '#fff3dc', '#d8c4a0', '#c8463a') + door(0, 24, 36, '#7a5a40') + win(-38, -40, 20, 20), .62)
    + many(6, i => tree(352 + i * 17, 262 - Math.abs(i - 2.5) * 3, .5, '#d98a3f') + tree(352 + i * 17, 306 + Math.abs(i - 2.5) * 3, .5, '#cf7a34')) + many(3, r => L(`M446 ${196 + r * 12} h54`, '#7a9a4a', 5) + many(6, c => C(450 + c * 10, 199 + r * 12, 2.6, '#7a5bb0')))
    + at(500, 376, bigapple(), .62) + at(660, 300, city(), .66) + at(730, 340, mcg(), .3)
    + cow(770, 482, .8) + cow(812, 470, .8) + cow(846, 490, .8) + sheep(400, 430, .7) + sheep(424, 440, .7) + sheep(380, 446, .7) + P('M716 402 q10 -14 20 0 t20 0 t20 0', 'none', 'stroke="#d98a9a" stroke-width="7" stroke-linecap="round"') + C(777, 401, 1.4, '#222')
    + forest(880, 196, 7, 4, .5) + forest(1000, 280, 5, 2, .45) + forest(420, 90, 5, 2) + forest(30, 60, 8, 3) + forest(880, 60, 11, 3) + tree(1130, 372, .8, '#8bb98a') + at(1130, 344, E(0, 0, 9, 11, '#9aa1ab') + C(0, -12, 8, '#9aa1ab') + C(-8, -17, 5, '#b7bec8') + C(8, -17, 5, '#b7bec8') + E(0, -11, 2.6, 3.6, '#3b2a3d'))
    + at(930, 356, cliff, .8) + at(1090, 462, many(3, i => at(-44 + i * 40, 0, house(30, 28, 12, ['#8fc0e6', '#ffd45e', '#f59ab8'][i], '#c9b58c', '#fff', '#fff')))) + at(1160, 520, bob(sail('#e5484d', .6))) + at(1136, 548, bob(sail('#4f8fe0', .5), 1))
    + at(92, 640, apostles(), .8) + penguin(684, 612) + penguin(700, 618) + penguin(716, 610) + whale(880, 640, .7) + many(2, i => at(990 + i * 34, 592, bob(P('M-16 4 Q-8 -14 10 -8 L18 -14 L16 -2 Q8 0 -16 4Z', '#8a9fb8'), i))) + go('M1260 660 Q900 640 640 672 T-60 660', 90, sail('#ff8f6b', .7), 40)
    + many(4, i => at(150 + i * 300, 36 + (i % 2) * 30, bob(E(0, 0, 54, 15, 'rgba(255,255,255,.8)') + C(-16, -10, 17, 'rgba(255,255,255,.8)') + C(12, -13, 22, 'rgba(255,255,255,.8)'), i)));
  const hall = (w, wall, tile) => sh(w, 10) + R(-w / 2 - 8, -7, w + 16, 8, '#e9e2d4', 2) + R(-w / 2, -36, w, 30, wall) + many(Math.floor(w / 18), i => R(-w / 2 + 4 + i * 18, -30, 7, 24, '#7a2a24', 1)) + P(`M${-w / 2 - 15} -34 Q${-w / 4} -40 ${-w / 4} -58 H${w / 4} Q${w / 4} -40 ${w / 2 + 15} -34 Q0 -40 ${-w / 2 - 15} -34Z`, tile);
  const wallway = [[-20, 170], [120, 110], [250, 160], [390, 90], [520, 146], [660, 84], [800, 150], [940, 90], [1080, 140], [1220, 80]], wallD = wallway.reduce((d, [x, y], i, q) => { if (!i) return `M${x} ${y}`; const a = q[i - 1], m = (a[0] + x) / 2; return `${d} C${m} ${a[1]} ${m} ${y} ${x} ${y}`; }, '');
  MAP_ART.cn = o => land('#cfdca4', '#dbe5b6') + many(7, i => hill(-20 + i * 200, 190 + (i % 2) * 14, .8, ['#7fa57a', '#8fb287', '#74996f'][i % 3], '#a5c39a')) + L(wallD, '#8f7b5e', 22) + L(wallD, '#d3bf9a', 15) + L(wallD, '#8f7b5e', 15, 'stroke-dasharray="2 9" opacity=".5"') + wallway.slice(1, 9).map(q => at(q[0], q[1], R(-15, -30, 30, 34, '#c2ab84') + many(4, i => R(-15 + i * 9, -36, 5, 7, '#c2ab84')) + P('M-5 4 V-8 A5 6 0 0 1 5 -8 V4Z', '#5b4a3a'))).join('')
    + L('M-20 300 Q120 260 200 330 T330 420 Q360 560 520 610 T1220 600', '#e3c274', 24) + L('M-20 300 Q120 260 200 330 T330 420 Q360 560 520 610 T1220 600', '#efd592', 12) + P('M1080 700 Q1060 620 1120 570 T1220 520 V700Z', '#7cc9ea') + wave(1120, 640) + wave(1140, 670)
    + road('M1040 530 Q960 510 850 446 Q720 400 560 346') + road('M560 346 Q700 320 800 206') + road('M560 346 Q540 440 610 530') + L('M610 530 Q400 640 170 610', '#8a7f8f', 5) + L('M610 530 Q400 640 170 610', '#8a7f8f', 13, 'stroke-dasharray="2 10"')
    + at(1040, 504, airport(''), .66) + many(9, i => at([780, 812, 900, 936, 770, 800, 905, 940, 870][i], [402, 380, 404, 430, 470, 492, 486, 470, 510][i], hall(40, '#b9b2a6', '#7d7f86'), .6)) + at(930, 372, hall(110, '#c8463a', '#eab23c'), .8) + at(850, 420, hall(70, '#c8463a', '#eab23c'), .8)
    + at(560, 322, house(90, 52, 40, '#e6e0d2', '#c3b79e', '#6d7a86', '#55606b') + door(0, 24, 38, '#c8463a') + C(-32, -40, 8, '#e5484d') + C(32, -40, 8, '#e5484d'), .8) + at(610, 506, stall('麵', '#d9403c', ['#f3e0b5', '#e9c98f', '#f3e0b5'], 150), .62)
    + at(170, 586, P('M-96 0 Q-90 -46 0 -50 Q90 -46 96 0Z', '#b99a6a') + many(3, r => many(8, c => at(-70 + c * 20 + r * 4, -8 - r * 12, R(-4, -12, 8, 13, r % 2 ? '#a98a63' : '#9a7c58', 2) + C(0, -15, 4, '#b89a72')))))
    + at(420, 496, C(0, -20, 19, '#fff') + E(0, 2, 24, 20, '#fff') + C(-14, -36, 7, '#2f2838') + C(14, -36, 7, '#2f2838') + E(-7, -22, 5, 6, '#2f2838') + E(7, -22, 5, 6, '#2f2838') + C(-6, -22, 1.6, '#fff') + C(8, -22, 1.6, '#fff') + E(0, -14, 3, 2, '#2f2838') + E(-20, 4, 7, 13, '#2f2838') + E(20, 4, 7, 13, '#2f2838') + E(-12, 20, 9, 6, '#2f2838') + E(12, 20, 9, 6, '#2f2838') + L('M22 10 L36 -26', '#5da058', 5), .8) + many(7, i => at(360 + i * 16, 440 + i % 2 * 10, L('M0 0 V-40 M0 -24 l10 -8 M0 -34 l-9 -7', '#6fae58', 4)))
    + at(760, 640, E(0, 0, 40, 11, '#b9824f') + many(5, i => P(`M${-32 + i * 13} -4 q7 -17 14 0Z`, '#fff3dc', 'stroke="#d9b98a" stroke-width="2"')) + L('M-14 -26 q-5 -8 0 -16 M10 -26 q-5 -8 0 -16', '#fff', 4))
    + [[1090, 230], [1130, 222]].map(q => at(q[0], q[1], L('M-12 0 V-14 M-5 0 V-14 M8 0 V-14 M14 0 V-14', '#c2925a', 3.4) + E(1, -20, 18, 9, '#d3a56b') + C(-5, -29, 7, '#d3a56b') + C(8, -29, 7, '#d3a56b') + L('M18 -20 Q28 -20 27 -36', '#d3a56b', 6) + E(31, -38, 7, 4, '#d3a56b'))).join('') + forest(40, 420, 7, 3) + forest(250, 230, 6, 2) + forest(960, 270, 6, 2) + forest(660, 580, 3, 2) + homes([[700, 470], [720, 350], [470, 340], [500, 400], [660, 400], [330, 520], [80, 480]])
    + go('M170 610 Q400 640 610 530', 16, at(0, 4, hsr, .5), 3);
})();
const ROADS = {
  mel: { 'shop-street': 'M250 250 Q420 300 560 268', 'street-cheese': 'M560 268 Q700 236 880 280', 'cheese-airport': 'M880 280 Q1010 300 1060 480', 'street-park': 'M560 268 Q600 380 610 490', 'park-beach': 'M610 490 Q620 600 560 660', 'park-marsh': 'M610 490 Q400 520 170 486', 'park-airport': 'M610 490 Q840 520 1060 486', 'park-pond': 'M610 490 Q680 500 750 504' },
  tw: { 'airport-house': 'M140 270 Q280 300 420 280', 'house-market': 'M420 280 Q560 260 760 270', 'market-hill': 'M760 270 Q900 290 1050 250', 'house-mrt': 'M420 280 Q470 400 330 470', 'mrt-seven': 'M330 470 Q190 540 200 670', 'mrt-park': 'M330 470 Q465 490 595 492', 'park-agong': 'M595 492 Q725 494 850 478', 'agong-temple': 'M850 478 Q1100 446 1070 486', 'seven-post': 'M200 670 Q400 640 520 672', 'post-night': 'M520 672 Q640 704 860 672', 'night-temple': 'M860 672 Q1000 640 1070 486' },
  vic: { 'castle-marsh': 'M120 316 Q190 380 270 390', 'marsh-avenue': 'M270 390 Q350 400 392 306', 'avenue-apple': 'M392 306 Q434 212 500 402', 'apple-city': 'M500 402 Q566 592 660 326', 'city-lookout': 'M660 326 Q800 420 930 382', 'lookout-lakes': 'M930 382 Q1060 344 1090 490' },
  cn: { 'airport-city': 'M1040 530 Q960 510 850 446', 'city-long': 'M850 446 Q720 400 560 346', 'long-wall': 'M560 346 Q700 320 800 206', 'long-noodles': 'M560 346 Q540 440 610 530', 'noodles-soldiers': 'M610 530 Q400 640 170 610' }
};
// The way from one pin to another: a list of points along the roads. No road there: straight.
function roadWay(map, stops) {
  const E = ROADS[map] || {}, nb = {}, out = []; Object.keys(E).forEach(k => { const [a, b] = k.split('-'); (nb[a] = nb[a] || []).push([b, k, false]); (nb[b] = nb[b] || []).push([a, k, true]); });
  const dots = (k, back) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', E[k]); const n = p.getTotalLength(), l = Array.from({ length: 41 }, (_, i) => { const q = p.getPointAtLength(n * i / 40); return [q.x, q.y]; }); return back ? l.reverse() : l; };
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1], b = stops[i], seen = { [a]: null }, q = [a]; while (q.length && !(b in seen)) { const x = q.shift(); (nb[x] || []).forEach(([y, k, r]) => { if (!(y in seen)) { seen[y] = [x, k, r]; q.push(y); } }); }
    if (!(b in seen)) { const P = MAPS[map].pins; [a, b].forEach(x => out.push([P[x].x, P[x].y])); continue; }
    const leg = []; for (let x = b; seen[x]; x = seen[x][0]) leg.unshift(dots(seen[x][1], seen[x][2])); leg.forEach(l => out.push(...l));
  }
  return out;
}
const RIDES = (() => {
  const w = (x, y = 50) => `<g class="tripwheel"><circle cx="${x}" cy="${y}" r="9" fill="#3b2a3d"/><circle cx="${x}" cy="${y}" r="3.6" fill="#cfd8e2"/><path d="M${x} ${y - 7} V${y + 7}" stroke="#8a94a6" stroke-width="2"/></g>`, S = 'stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"', car = (c, top = '') => `<path d="M4 48 V34 Q6 28 20 27 L32 12 Q34 9 40 9 H64 Q70 9 73 13 L82 27 Q97 29 98 38 V48Z" fill="${c}" ${S}/><path d="M36 14 H50 V27 H27Z M54 14 H65 L74 27 H54Z" fill="#d6eef7" ${S}/>${top}${w(24)}${w(78)}`;
  return {
    ute: { v: '0 -14 104 76', art: `<path d="M3 26 H46 V48 H3Z" fill="#6f9cc4" ${S}/><path d="M46 48 V12 Q48 8 54 8 H70 Q75 8 78 13 L85 27 Q98 29 99 38 V48Z" fill="#6f9cc4" ${S}/><path d="M55 14 H69 L77 27 H55Z" fill="#d6eef7" ${S}/>` + w(22) + w(80), heads: [[62, 20], [14, 14], [28, 14], [41, 14], [21, 5], [35, 5]] },
    taxi: { v: '0 -14 104 76', art: car('#ffcf3f', `<path d="M44 9 V1 H60 V9Z" fill="#fff" ${S}/>`), heads: [[66, 20], [44, 20], [34, 20], [55, 20]] },
    mataxi: { v: '0 -14 104 76', art: car('#f2c230', `<path d="M4 40 H98 V48 H4Z" fill="#3f6fb0" ${S}/><path d="M44 9 V1 H60 V9Z" fill="#fff" ${S}/>`), heads: [[66, 20], [44, 20], [34, 20], [55, 20]] },
    bus: { v: '0 -14 104 76', w: 1.25, art: `<rect x="3" y="2" width="96" height="46" rx="8" fill="#e5575d" ${S}/><rect x="9" y="10" width="68" height="17" rx="3" fill="#d6eef7" ${S}/><rect x="82" y="10" width="13" height="24" rx="3" fill="#d6eef7" ${S}/>` + w(24) + w(78), heads: [[18, 18], [32, 18], [47, 18], [62, 18]] },
    truck: { v: '0 -14 104 76', w: 1.2, art: `<rect x="3" y="-4" width="66" height="52" rx="5" fill="#ffd23d" ${S}/><path d="M69 48 V14 H84 Q92 15 95 28 L99 34 V48Z" fill="#ffe27a" ${S}/><path d="M75 19 H84 Q88 21 90 30 H75Z" fill="#d6eef7" ${S}/>` + w(22) + w(80), heads: [[81, 22]] },
    train: { v: '0 -14 104 76', w: 1.9, art: `<path d="M2 16 H70 Q92 22 102 42 V48 H2Z" fill="#fff" ${S}/><path d="M2 40 H101 V48 H2Z" fill="#ff7a2f" ${S}/><path d="M76 20 Q88 24 94 33 H76Z" fill="#3b4a66"/><rect x="7" y="21" width="62" height="13" rx="3" fill="#d6eef7" ${S}/>`, heads: [[15, 28], [30, 28], [45, 28], [60, 28]] },
    scooter: { v: '0 -14 104 76', w: .8, art: `<path d="M20 42 Q18 24 44 26 L56 38 H64 L74 10 H82" fill="none" stroke="#3b2a3d" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 42 Q18 24 44 26 L56 38 H64 L74 10 H82" fill="none" stroke="#e5575d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` + w(26) + w(82), heads: [[58, 6], [34, 10]] }
  };
})();
function tripRider(t) {
  const el = h('div', { class: 'triprider ' + t.by, 'aria-label': 'Beep beep' }, h('div', { class: 'tripbody' })), body = el.firstChild, K = RIDES[t.by];
  if (K) { el.style.width = 8 * (K.w || 1) + '%'; body.innerHTML = `<svg viewBox="${K.v}">${K.art}</svg>`; (t.who || []).slice(0, K.heads.length).forEach((id, i) => { const [x, y] = K.heads[i], f = portrait(id, 'triphead'); if (!f) return; f.style.left = x / 1.04 + '%'; f.style.top = (y + 14) / .76 + '%'; body.append(f); }); }
  else (t.who || ['bf']).forEach((id, i) => { const f = h('span', { class: 'tripwalk', style: `animation-delay:-${i * .13}s` }, figure(id)); body.append(f); });
  return el;
}
let tripN = 0;
function tripOn(t) {
  const st = $('stage'), pic = leaving || grabStage(); leaving = null; return new Promise(done => {
    if (window.__fast || !MAPS[t.map] || !MAP_ART[t.map]) return done();
    const P = MAPS[t.map].pins, pins = {}, me = ++tripN; Object.keys(P).forEach(id => { if (P[id].n) pins[id] = {}; });
    cur.at = cur.at || {}; cur.at[t.map] = t.from; drawMap({ map: t.map, pins, look: true, rain: t.rain, trip: true }); st.classList.add('tripping'); st.querySelector('.mapfly').remove();
    const bx = st.querySelector('.mapbox'), rider = tripRider(t), all = roadWay(t.map, [t.from, ...(t.via || []), t.to]), way = t.leg ? all.slice(0, Math.max(2, Math.round(all.length * t.leg))) : all; bx.append(rider); if (pic && !pic.map) melt(pic, 400);
    if (t.dark && !calm()) { const d = h('div', { class: 'tripdark' }); st.append(d); move(d, t.dark === 'dawn' ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }], 5000, { delay: 1200 }); }
    [t.from, t.to].forEach(id => { const el = bx.querySelector('[data-pin=' + id + ']'); if (el) el.classList.add(id === t.to ? 'tripto' : 'tripfrom'); });
    const len = [0]; way.forEach((q, i) => { if (i) len.push(len[i - 1] + Math.hypot(q[0] - way[i - 1][0], q[1] - way[i - 1][1])); });
    const total = len[len.length - 1], pt = d => { let i = 1; while (i < len.length - 1 && len[i] < d) i++; const k = (d - len[i - 1]) / Math.max(.01, len[i] - len[i - 1]); return [way[i - 1][0] + (way[i][0] - way[i - 1][0]) * k, way[i - 1][1] + (way[i][1] - way[i - 1][1]) * k]; };
    const say = t.say || '', T = $('talk'); T.innerHTML = ''; const next = h('button', { class: 'go nextb', onclick: () => end() }, '▸'); T.append(h('div', { class: 'face' }, ''), h('div', { class: 'words' }, h('div', { class: 'line caption' }, say)), h('div', { class: 'btns' }, next));
    rider.onclick = () => { if (RIDES[t.by]) hotSound('beep'); else pop(520); rider.classList.remove('hopping'); void rider.offsetWidth; rider.classList.add('hopping'); };
    let over = false; const end = () => { if (over) return; over = true; if (me !== tripN || !rider.isConnected) return; if (t.map === 'mel' || t.map === 'tw') setAt(t.map, t.to); done(); };
    // Slow out, along, slow in. The car keeps moving while the map zooms.
    const go = Math.max(2600, Math.min(6500, total * 7)), IN = 1500, all2 = go + IN * 2, Z = calm() ? 1 : 2.1, ease = k => k * k * (3 - 2 * k); let t0 = null, flip = false;
    const frame = now => {
      if (over || !rider.isConnected) return; t0 = t0 || now; const ms = Math.min(all2, now - t0), k = Math.max(0, Math.min(1, (ms - IN * .55) / (go + IN * .9))), d = ease(k) * total, q = pt(d), a = pt(Math.min(total, d + 6)), b = pt(Math.max(0, d - 6));
      rider.style.left = q[0] / 12 + '%'; rider.style.top = q[1] / 7 + '%'; if (Math.abs(a[0] - b[0]) > 1.5) flip = a[0] < b[0]; rider.classList.toggle('flip', flip); rider.classList.toggle('rolling', k > 0 && k < 1);
      const z = ms < IN ? 1 + (Z - 1) * (1 - ease(ms / IN)) : ms > go + IN ? 1 + (Z - 1) * ease((ms - go - IN) / IN) : 1, o = ms < all2 / 2 ? way[0] : way[way.length - 1]; bx.style.transformOrigin = o[0] / 12 + '% ' + o[1] / 7 + '%'; bx.style.transform = z > 1 ? `scale(${z})` : '';
      ms < all2 ? requestAnimationFrame(frame) : setTimeout(end, 250);
    };
    requestAnimationFrame(frame);
  });
}
/* ─── From one picture to the next ───
   Nothing jumps. Whenever a scene has another picture (bg) than the one before, there is a short move, by itself (playScene in story.js):
     the world slides past while the people walk along. Who is in both pictures walks all the way. Back to the picture before that: the other way round.
   On the new scene, only if it needs something else:
     way: 'up' | 'down' | 'back' | 'fade'          the world slides that way ('fade': the same place, or a thing close up)
     drive: { by: 'ute', who: ['grandad', 'bf'] }  a short drive: the old picture goes, the car goes along a road (road: 'street', 'bush', 'twstreet'), the new picture comes (RIDES). A long one is a trip.
     later: 'night' | 'morning' | 'nextday' | 'nextnight' | 'late'   time goes by: the sun and the moon go round ('late': still night, much later). A line can be { later: 'nextnight' }, too.
     at: ['mel', 'cheese']                         where Butterfly is on that map now, for the next time she flies
   Not on a reload, not with __fast. From a map the map zooms in; to a map it zooms out. */
let shown = null, leaving = null, passN = 0;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// The picture on the stage now, with its people and where they stand. null: nothing to move from.
function grabStage() {
  const st = $('stage'); if (window.__fast || !st.classList.contains('story') || !st.children.length) return null;
  const fig = {}; st.querySelectorAll('.castrow:not(.riding) .av:not(.away)').forEach(a => { const f = a.querySelector('.fig, .ae'); if (f && a.dataset.id) fig[a.dataset.id] = f.getBoundingClientRect(); });
  return { cls: st.className, css: st.style.cssText, act: st.dataset.act, kids: [...st.childNodes], map: st.classList.contains('storymap'), fig, bg: shown && shown.bg, ride: !!st.querySelector('.castrow.riding') };
}
function overStage(old) {
  const o = h('div', { class: 'memstage ' + old.cls + ' passold', 'aria-hidden': 'true' }); o.style.cssText = old.css; if (old.act) o.dataset.act = old.act;
  o.append(...old.kids); $('stage').append(o); return o;
}
const move = (el, frames, ms, o) => el.animate(frames, Object.assign({ duration: ms, easing: 'ease-in-out', fill: 'both' }, o));
// The old picture goes away on top of the new one. A map goes on zooming in on where she is.
function melt(old, ms = 550) {
  const o = overStage(old), at = old.map && !calm() && o.querySelector('.triprider, .mapfly'); if (at) o.style.transformOrigin = at.style.left + ' ' + at.style.top;
  move(o, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: at ? 'scale(1.9)' : 'none' }], ms, { easing: 'ease-in' }); setTimeout(() => o.remove(), ms);
}
// Off to a map: it starts close to where she is, and zooms out. She can play on at once.
const drawMapPlain = drawMap;
drawMap = function (o) {
  const old = !o.trip && (leaving || grabStage()), st = $('stage'), m = drawMapPlain(o); if (old && !old.map) mapIn(st, old); if (!o.trip) leaving = null; return m;
};
function mapIn(st, old) {
  const bx = st.querySelector('.mapbox'), fly = st.querySelector('.mapfly'); if (!bx) return; melt(old, 400); if (!fly || calm()) return;
  const a = move(bx, [{ transform: 'scale(2.1)', transformOrigin: fly.style.left + ' ' + fly.style.top }, { transform: 'none', transformOrigin: fly.style.left + ' ' + fly.style.top }], 1000, { fill: 'none' });
  st.addEventListener('pointerdown', () => a.finish(), { capture: true, once: true });
}
// The words wait, but their box stays as big as it was, so the picture does not jump.
function hush() { const t = $('talk'); t.style.minHeight = t.offsetHeight + 'px'; t.innerHTML = ''; return () => { t.style.minHeight = ''; }; }
const wait = ms => new Promise(r => setTimeout(r, ms));
// The same picture, other people: they come in and go out, and the rest make room.
function mingle(old) {
  const st = $('stage'), W = st.clientWidth, now = {};
  st.querySelectorAll('.castrow:not(.riding) .av:not(.away)').forEach(a => { const id = now[a.dataset.id] = a.dataset.id, from = old.fig[id]; if (from) stepOver(a, from, 500); else if (!old.ride) move(a, [{ transform: `translateX(${W * .6}px)` }, { transform: 'none' }], 650, { easing: 'cubic-bezier(.2,1.2,.5,1)', fill: 'none' }); });
  const gone = old.ride ? [] : old.kids.filter(k => k.classList && k.classList.contains('castrow')).flatMap(c => [...c.children]).filter(a => old.fig[a.dataset.id] && !now[a.dataset.id]); if (!gone.length || calm()) return;
  const box = st.getBoundingClientRect(), o = h('div', { class: 'passgone', 'aria-hidden': 'true' }); st.append(o);
  gone.forEach(a => { const r = old.fig[a.dataset.id], f = a.querySelector('.fig, .ae'); f.style.cssText += `;position:absolute;left:${r.left - box.left - st.clientLeft}px;top:${r.top - box.top - st.clientTop}px;width:${r.width}px;height:${r.height}px`; o.append(f); });
  move(o, [{ transform: 'none' }, { transform: `translateX(${W}px)` }], 850, { easing: 'ease-in' }); setTimeout(() => o.remove(), 850);
}
// From where they stood in the old picture to where they stand now.
function stepOver(a, r, ms) {
  const f = a.querySelector('.fig, .ae'), n = f && f.getBoundingClientRect(); if (!n || !n.height || calm()) return;
  const dx = r.left + r.width / 2 - n.left - n.width / 2, dy = r.bottom - n.bottom; if (Math.abs(dx) + Math.abs(dy) < 3) return;
  move(a, [{ transform: `translate(${dx}px, ${dy}px) scale(${Math.max(.4, Math.min(2.5, r.height / n.height))})` }, { transform: 'none' }], ms, { fill: 'none' });
}
function passTo(old, sc) {
  const st = $('stage'), W = st.clientWidth, H = st.clientHeight, freed = hush(), back = sc.way === 'back' || !sc.way && shown.back, over = () => { freed(); };
  if (sc.way === 'fade' || calm()) { melt(old, 600); return wait(600).then(over); }
  const o = overStage(old), way = sc.way || (old.bg === 'sky' ? 'down' : ''), d = back ? -1 : 1, ms = sc.drive ? 3200 : 1150;
  const off = way === 'up' ? `translateY(${H}px)` : way === 'down' ? `translateY(${-H}px)` : `translateX(${-W * d}px)`, on = way === 'up' ? `translateY(${-H}px)` : way === 'down' ? `translateY(${H}px)` : `translateX(${W * d}px)`;
  st.classList.add('passing'); st.style.setProperty('--pass', ms + 'ms');
  // A drive has a road between the two pictures: the old one goes, the car goes along the road, the new one comes.
  move(o, sc.drive ? [{ transform: 'none' }, { transform: off, offset: .24 }, { transform: off }] : [{ transform: 'none' }, { transform: off }], ms);
  [...st.children].forEach(el => { if (el !== o && !el.classList.contains('castrow') && !el.classList.contains('where')) move(el, sc.drive ? [{ transform: on }, { transform: on, offset: .76 }, { transform: 'none' }] : [{ transform: on }, { transform: 'none' }], ms, { fill: 'none' }); });
  const row = st.querySelector('.castrow:not(.passold *)'), olds = [...o.querySelectorAll('.castrow .av')], news = [...row.querySelectorAll('.av:not(.away)')];
  if (sc.drive) {   // everybody is in the car, then they get out
    const car = tripRider(sc.drive), road = h('div', { class: 'passroad', 'aria-hidden': 'true' }, sc.drive.road === 'bush' ? rideRoad('bush') : scenery(sc.drive.road || 'street'), car); car.classList.add('passcar', 'rolling'); st.append(road);
    move(road, [{ transform: on }, { transform: 'none', offset: .24 }, { transform: 'none', offset: .76 }, { transform: off }], ms);
    olds.forEach(a => move(a, [{ opacity: 1 }, { opacity: 0 }], 250)); news.forEach(a => move(a, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 0, transform: 'scale(.6)', offset: .8 }, { opacity: 1, transform: 'none' }], ms, { fill: 'none' }));
    move(car, [{ transform: `translateX(${-W * .75}px)` }, { transform: `translateX(${-W * .75}px)`, offset: .1 }, { transform: `translateX(${W * .75}px)`, offset: .82 }, { transform: `translateX(${W * .75}px)` }], ms, { easing: 'linear' }); setTimeout(() => road.remove(), ms);
  } else if (old.ride || sc.ride) {   // the car drives off, or drives in
    if (old.ride) { const c = o.querySelector('.castrow'); if (c) move(c, [{ transform: 'none' }, { transform: `translateX(${2 * W}px)` }], ms, { easing: 'ease-in' }); }
    else olds.forEach(a => move(a, [{ opacity: 1 }, { opacity: 0 }], 250));
    move(row, [{ transform: `translateX(${sc.ride ? -W : W * d}px)` }, { transform: 'none' }], ms, { easing: 'ease-out', fill: 'none' });
  } else {
    olds.forEach(a => { if (old.fig[a.dataset.id] && news.some(n => n.dataset.id === a.dataset.id)) a.style.visibility = 'hidden'; });
    news.forEach(a => { const from = old.fig[a.dataset.id]; if (from) { a.classList.add('striding'); stepOver(a, from, ms); } else move(a, [{ transform: on }, { transform: 'none' }], ms, { fill: 'none' }); });
  }
  return wait(ms).then(() => { o.remove(); if (st.classList.contains('passing') && row.isConnected) { st.classList.remove('passing'); row.querySelectorAll('.striding').forEach(a => a.classList.remove('striding')); } over(); });
}
/* Time goes by. One big wheel with the sun on it and the moon across from it; it turns behind the hills. Half a turn: day to night. [from, to] in turns; night is .5 */
const TURNS = { night: [0, .5], morning: [.5, 1], nextday: [0, 1], nextnight: [.5, 1.5], late: [.36, .64] };
function skyPass(old, kind) {
  const [a, b] = TURNS[kind], ms = kind === 'late' ? 1500 : 700 + (b - a) * 1500, IN = 280, st = $('stage'), freed = hush(), o = overStage(old);
  const dark = t => Math.max(0, Math.min(1, .5 - Math.cos(t * 2 * Math.PI) * .9)), steps = Array.from({ length: 21 }, (_, i) => a + (b - a) * i / 20), night = steps.map(t => ({ opacity: dark(t) }));
  const HILLS = c => `<svg viewBox="0 0 1200 260" preserveAspectRatio="none"><path d="M0 150 Q180 20 400 110 T800 90 T1200 120 V260 H0Z" fill="${c[0]}"/><path d="M0 210 Q260 110 560 190 T1200 180 V260 H0Z" fill="${c[1]}"/></svg>`;
  const stars = h('div', { class: 'skynight' }, ...Array.from({ length: 34 }, (_, i) => h('i', { style: `left:${(i * 61.8 + 5) % 100}%;top:${(i * i * 7.3 + i * 13 + 4) % 60}%;scale:${.6 + i % 4 * .3}` })));
  const ray = Array.from({ length: 12 }, (_, i) => `<path d="M100 8 V26" stroke="#ffb52e" stroke-width="9" stroke-linecap="round" transform="rotate(${i * 30} 100 100)"/>`).join('');
  const wheel = h('div', { class: 'skywheel' }, h('div', { class: 'skysun', html: `<svg viewBox="0 0 200 200">${ray}<circle cx="100" cy="100" r="58" fill="#ffd84d" stroke="#ffb52e" stroke-width="7"/></svg>` }), h('div', { class: 'skymoon', html: '<svg viewBox="0 0 200 200"><path d="M122 30 A74 74 0 1 0 170 132 A62 62 0 1 1 122 30Z" fill="#fff3c4" stroke="#e9d48c" stroke-width="6" stroke-linejoin="round"/></svg>' }));
  const darkhill = h('div', { class: 'skyhill', html: HILLS(['#2f3a63', '#232a4d']) }), sky = h('div', { class: 'skypass noruby', 'aria-hidden': 'true' }, stars, wheel, h('div', { class: 'skyhill', html: HILLS(['#8cc47a', '#6fb062']) }), darkhill); st.append(sky);
  move(sky, [{ opacity: 0 }, { opacity: 1 }], IN); setTimeout(() => o.remove(), IN);
  if (calm()) { [stars, darkhill].forEach(e => { e.style.opacity = dark(b); }); wheel.style.transform = `rotate(${b}turn)`; }
  else { [stars, darkhill].forEach(e => move(e, night, ms, { easing: 'ease-in-out' })); move(wheel, [{ transform: `rotate(${a}turn)` }, { transform: `rotate(${b}turn)` }], ms); }
  setTimeout(() => move(sky, [{ opacity: 1 }, { opacity: 0 }], 350), ms); return wait(ms + 350).then(() => { sky.remove(); freed(); });
}
// Will this scene show a map before anything else?
function mapFirst(sc) { const l = (sc.lines || []).slice(cur.line).find(x => x && !x.flag); return l ? !!(l.map && l.to) : !!sc.leads; }
/* From the picture on the stage (old) to the scene that is painted now. go(): the scene starts. ok(): are we still here? */
function passOn(old, sc, was, from, ok, go) {
  const run = () => { if (ok()) go(); }, far = sc.travel || sc.ticket || sc.trip; leaving = null;
  if (!old || was && (was.book !== shown.book || S.book && was.ep !== shown.ep)) return go();
  if (mapFirst(sc)) { leaving = old; if (!sc.later || from) return go(); }
  if (from) return go();
  if (sc.later) return skyPass(old, sc.later).then(() => { leaving = null; run(); });
  if (far) { if (sc.trip) leaving = old; return go(); }
  if (old.map || !was) { melt(old); return go(); }
  if (was.bg === sc.bg) { mingle(old); return go(); }
  return passTo(old, sc).then(run);
}
