/* What moves in the picture, behind the people: bags on the belt at the airport, a tram, somebody going by, a boat, the plane past the window.
   Each thing is its own small picture on a layer over the place (.life, the same box as .world), so only that thing is drawn again.
   LIFE[bg]() gives the things. x and y are in the picture's own numbers (1200 × 700, as in scene-art.js). 1cqw of the layer = 12 of them.
   sc.life: one thing more for one scene ('celery' 'kid' 'grannies' 'fish').  { act: 'band' } on a line: it happens on that line (ACTS).
   data-c: she can catch it (catch.js). With less motion switched on, everything stands still where it is. */
let LIFE_MORE = '';
const LIFE = {};
(() => {
  const { R, C, E, P, L, T, at, many, tone, tram, icevan, nevvan } = PLACE_KIT, bintruck = PLACE_ART.bintruckTop, truck = PLACE_ART.truckTop, u = v => (v / 12).toFixed(3) + 'cqw';
  // One thing: vb = the part of the picture it takes up [x, y, w, h].
  const bit = (art, [x, y, w, hh], cls = '', style = '', c = '') => `<div class="lf ${cls}" ${c ? `data-c="${c}"` : ''} style="left:${u(x)};top:${u(y)};width:${u(w)};height:${u(hh)};${style}"><svg viewBox="${x} ${y} ${w} ${hh}">${lightArt(art)}</svg></div>`;
  // It goes past, from a to b, every so many seconds. go: which keyframes (lfgo: no wait; lfpass: then it is away for a bit).
  const past = (art, vb, a, b, sec, late = 0, o = {}) => `<div class="lfrun" style="--a:${u(a)};--b:${u(b)};animation:${o.go || 'lfpass'} ${sec}s linear ${-late}s infinite">${bit(art, vb, o.cls || '', '', o.c)}</div>`;
  const inside = (panes, a) => panes.map(([x, y, w, hh]) => `<div class="lfclip" style="left:${u(x)};top:${u(y)};width:${u(w)};height:${u(hh)}"><div class="lfin" style="left:${u(-x)};top:${u(-y)}">${a}</div></div>`).join('');

  /* ---------- Somebody going by. Feet at (0, 0), facing right, about 130 tall. ---------- */
  const SKIN = ['#f2c49c', '#e3ad82', '#c98d63', '#f6d2b2'], HAIR = ['#3b2a3d', '#6a4630', '#8b8590', '#2f2838', '#b5652f'], TOPS = ['#e5575d', '#4f8fe0', '#f2b84b', '#7fc6a4', '#8a6bc0', '#f59ab8', '#5aa9a0'];
  const WITH = {
    bag: () => L('M14 -58 V-46', '#4a4552', 3) + R(1, -46, 27, 28, '#fff3dc', 4) + R(1, -36, 27, 7, '#e5575d'), roll: () => L('M-14 -58 L-32 -44', '#6b7280', 4) + R(-52, -46, 25, 42, '#3f8f63', 5) + R(-52, -30, 25, 5, '#f2d06b') + C(-46, -3, 4, '#4a4552') + C(-32, -3, 4, '#4a4552'),
    brolly: () => L('M16 -66 V-142', '#6d4c35', 4) + P('M-46 -134 Q-38 -186 16 -188 Q70 -186 78 -134 Q62 -144 47 -134 Q32 -144 16 -134 Q0 -144 -15 -134 Q-30 -144 -46 -134Z', '#e5575d'),
    corn: () => L('M22 -70 L28 -86', '#d6a26a', 4) + E(30, -98, 7, 15, '#ffd45e', 'transform="rotate(16 30 -98)"'), tea: () => P('M18 -86 H36 L33 -62 H21Z', '#d9a97a') + L('M29 -86 L33 -102', '#e5575d', 3), spoon: () => L('M18 -70 L30 -118', '#8a94a6', 4) + E(32, -126, 8, 11, '#b9c3d0'),
    sack: () => P('M-6 -46 Q-20 -6 6 -4 H22 Q46 -6 32 -46 L20 -56 H6Z', '#5b9bd0') + L('M6 -54 H20', '#fff', 4), drum: () => R(6, -78, 50, 46, '#d9403c', 5) + E(31, -78, 25, 9, '#fff3dc') + R(4, -40, 54, 7, '#f3c04b', 3) + L('M8 -86 L28 -80 M48 -92 L36 -80', '#6d4c35', 5) + C(28, -80, 4, '#fff') + C(36, -80, 4, '#fff'),
    horn: () => L('M12 -104 H44', '#e0a62a', 7) + P('M40 -112 L66 -124 V-84 L40 -96Z', '#f3c04b'), flag: () => L('M20 -62 V-190', '#8d6545', 5) + P('M22 -188 L84 -170 L22 -148Z', '#e5484d'),
    trolley: () => L('M22 -66 H34 V-6', '#8a94a6', 5) + R(34, -56, 92, 7, '#c3ccd8', 3) + R(34, -22, 92, 7, '#c3ccd8', 3) + L('M124 -56 V-6', '#8a94a6', 5) + C(38, -5, 6, '#4a4552') + C(122, -5, 6, '#4a4552') + [[56, -56], [102, -56], [80, -84], [58, -22], [102, -22]].map(q => R(q[0] - 21, q[1] - 26, 42, 24, '#d9ab66', 4) + L(`M${q[0] - 19} ${q[1] - 14} h38`, '#a8743f', 2.4) + E(q[0], q[1] - 27, 21, 6, '#eec98d')).join('')
  };
  const legs = (c, run) => ['a', 'b'].map(k => `<g class="lfleg ${k}${run ? ' run' : ''}">${L('M0 -44 V-6', c, 12) + E(4, -3, 10, 5, '#3b2a3d')}</g>`).join('');
  const person = (i, w = '', o = {}) => { const top = o.top || TOPS[i % 7], sk = SKIN[i % 4], hair = o.hair || HAIR[i % 5]; return E(0, 1, 30, 5, 'rgba(40,20,40,.22)') + (o.sit ? L('M-4 -14 L30 -14 L40 -6', '#4b5a78', 13) : legs(['#4b5a78', '#5b4a52', '#3f6f63'][i % 3], o.run)) + `<g class="lfbody">` + (w === 'roll' ? WITH.roll() : '')
    + (o.sit ? '<g transform="translate(0 36)">' : '<g>') + P('M-19 -42 Q-23 -86 -10 -92 H8 Q21 -86 17 -42Z', top) + L('M-2 -82 L15 -62', tone(top, -.18), 9) + C(16, -60, 5.5, sk) + C(1, -108, 17, sk) + C(10, -108, 2.4, '#3b2a3d') + L('M8 -100 q5 3 8 -1', '#a8433c', 2.4)
    + (i % 2 ? P('M-18 -106 Q-20 -128 2 -128 Q20 -127 18 -114 Q2 -120 -4 -106 Q-6 -94 -14 -92Z', hair) : P('M-17 -104 Q-20 -127 2 -127 Q19 -126 17 -113 Q4 -118 -8 -112Z', hair) + C(-15, -120, 8, hair)) + (o.hat ? P('M-20 -118 Q0 -148 20 -118 L30 -114 H-20Z', o.hat) : '') + (w && w !== 'roll' ? WITH[w]() : '') + '</g></g>'; };
  // x goes a → b. to: which way (1 right, -1 left). y: where the feet are. k: how big.
  const walker = (i, w, y, k, sec, late, to = 1, o = {}) => past(at(0, y, `${k * to} ${k}`, person(i, w, o)), [-90 * k, y - 200 * k, 230 * k, 212 * k].map((v, n) => n === 0 && to < 0 ? -140 * k : v), to > 0 ? -140 : 1340, to > 0 ? 1340 : -140, sec, late, { cls: 'lfwalk', ...o });

  /* ---------- Bags ---------- */
  const wheels = C(-20, -3, 5, '#3b2a3d') + C(20, -3, 5, '#3b2a3d'), grip = (c, y = -88) => L(`M-12 ${y + 8} V${y - 6} H12 V${y + 8}`, c, 5);
  const BAGS = [
    () => grip('#4a4552') + wheels + R(-34, -84, 68, 80, '#e5575d', 9) + L('M-16 -78 V-10 M0 -78 V-10 M16 -78 V-10', '#c2434a', 3) + C(14, -56, 11, '#ffe27a') + R(-26, -34, 22, 14, '#fff', 3),
    () => L('M-20 -46 Q0 -78 20 -46', '#2f4f7a', 6) + P('M-52 -40 Q-52 -52 -38 -52 H38 Q52 -52 52 -40 V-10 Q52 0 38 0 H-38 Q-52 0 -52 -10Z', '#4f8fe0') + R(-26, -52, 8, 52, '#2f4f7a') + R(18, -52, 8, 52, '#2f4f7a'),
    // The arrow says which way is up. Nobody looked.
    () => R(-42, -68, 84, 68, '#d6a26a', 3) + R(-7, -68, 14, 68, '#eecb98') + L('M-26 -48 V-20 M-34 -28 L-26 -18 L-18 -28 M26 -48 V-20 M18 -28 L26 -18 L34 -28', '#8d4a2f', 5),
    () => L('M-14 -80 Q0 -96 14 -80', '#5b3b25', 5) + P('M-30 -60 Q-30 -84 0 -84 Q30 -84 30 -60 V-6 Q30 0 22 0 H-22 Q-30 0 -30 -6Z', '#f2b84b') + R(-20, -38, 40, 30, '#e09a2b', 7) + L('M-20 -26 H20', '#5b3b25', 3) + C(0, -62, 8, '#fff'),
    // It is shut. The sock is not in it.
    () => grip('#4a4552', -72) + wheels + R(-44, -68, 88, 64, '#3f9b7a', 9) + R(-44, -40, 88, 7, '#2f7a5e') + P('M30 -40 H50 V-18 Q52 -10 62 -8 Q64 2 50 2 L36 -2 Q28 -8 30 -18Z', '#fff') + R(29, -40, 22, 6, '#e5484d'),
    () => L('M-18 -58 Q-18 -78 0 -78 Q18 -78 18 -58', '#c2416b', 4) + P('M-32 -60 H32 L36 0 H-36Z', '#f59ab8') + P('M0 -16 Q-22 -32 -10 -42 Q-2 -46 0 -36 Q2 -46 10 -42 Q22 -32 0 -16Z', '#fff'),
    () => P('M-26 0 Q-44 -14 -26 -34 Q-16 -46 -24 -58 Q-30 -86 0 -88 Q30 -86 24 -58 Q16 -46 26 -34 Q44 -14 26 0Z', '#5b4a68') + R(-6, -122, 12, 38, '#4a3a56', 5) + L('M-14 -50 H14', '#f3c04b', 4),
    () => grip('#4a4552') + wheels + R(-30, -80, 60, 76, '#7a5bb0', 9) + many(6, i => C(-16 + (i % 2) * 32, -66 + Math.floor(i / 2) * 24, 6, '#ffe27a')) + L('M-30 -40 H30', '#fff', 5)
  ];
  const STALK = '<g class="stalk">' + L('M-8 -78 Q-14 -112 -20 -126 M0 -80 Q0 -118 2 -136 M8 -78 Q14 -108 24 -120', '#8fcf6a', 9) + [[-22, -130], [2, -142], [28, -124], [-10, -138], [14, -136]].map(q => C(q[0], q[1], 11, '#5fae57')).join('') + '</g>';
  const KID = `<g transform="translate(0 -64)">${person(2, '', { sit: 1, top: '#ffc93c', hat: '#e5484d' })}</g>`;
  const belt = () => {
    const n = 8, sec = 34, one = i => BAGS[i]() + (i === 3 && LIFE_MORE === 'celery' ? STALK : '') + (i === 1 && LIFE_MORE === 'kid' ? KID : '');
    const lane = k => many(n, i => `<div class="lfbag ${k}" style="animation-duration:${sec}s;animation-delay:${(-(i * sec / n) - .6).toFixed(2)}s">${bit(at(0, 0, 1.12, one(i)), [-85, -205, 170, 212], 'lfjog', `animation-delay:-${i * .3}s`, '🧳')}</div>`);
    const track = 'M190 316 H1010 Q1104 316 1104 352 Q1104 390 1010 390 H190 Q96 390 96 352 Q96 316 190 316Z', slats = (y, d) => `<div class="lfclip" style="left:${u(180)};top:${u(y)};width:${u(840)};height:${u(20)}"><div class="lfslat" style="animation-direction:${d}"></div></div>`;
    return bit(E(600, 484, 560, 16, 'rgba(40,40,70,.25)') + P('M96 352 V452 Q96 484 190 484 H1010 Q1104 484 1104 452 V352Z', '#aebac8') + P('M96 372 V388 Q100 424 190 424 H1010 Q1100 424 1104 388 V372 Q1100 408 1010 408 H190 Q100 408 96 372Z', '#ffc93c') + P(track, '#4a4f5e'), [80, 310, 1040, 195]) + slats(318, 'reverse') + slats(369, 'normal') + lane('back')
      + bit(R(220, 322, 760, 40, '#d5dde6', 18) + R(220, 340, 760, 24, '#b3bfcc', 12), [215, 318, 770, 50]) + lane('front');
  };

  /* ---------- Things with wheels and wings ---------- */
  const car = c => E(70, 3, 90, 8, 'rgba(0,0,0,.2)') + P('M-16 -8 Q-18 -36 10 -40 L36 -68 H100 L126 -40 Q158 -38 158 -8Z', c) + P('M22 -40 L42 -61 H66 V-40Z M73 -40 V-61 H96 L114 -40Z', '#cfeaf5') + R(-16, -22, 174, 5, tone(c, -.25)) + C(151, -26, 5, '#fff6d0') + [18, 122].map(x => C(x, -7, 16, '#3b3644') + C(x, -7, 7, '#d5dbe3')).join('');
  const taxi = () => car('#ffcf3f') + R(56, -82, 32, 14, '#4a4552', 4) + T(72, -71, 'TAXI', 11, '#ffe27a');
  const drive = (art, y, k, sec, late, to = 1) => past(at(0, y, `${k * to} ${k}`, art), to > 0 ? [-24 * k, y - 90 * k, 190 * k, 104 * k] : [-166 * k, y - 90 * k, 190 * k, 104 * k], to > 0 ? -220 : 1420, to > 0 ? 1420 : -220, sec, late, { cls: 'lfbump', c: '🚗' });
  const jet = '<g transform="scale(.5)">' + P('M-150 0 Q-150 -30 -110 -32 H110 Q150 -26 172 0 Q150 22 110 22 H-120 Q-146 18 -150 0Z', '#fff') + P('M110 -30 L150 -96 H178 L160 -26Z', '#e5484d') + P('M-10 6 L70 66 H100 L50 4Z', '#cfdbe6') + many(8, k => C(-90 + k * 24, -10, 6, '#7fb2ea')) + '</g>';
  const tug = R(0, -20, 34, 18, '#f2b84b', 4) + R(4, -34, 14, 16, '#cfeaf5', 3) + [54, 100, 146].map((x, i) => R(x - 8, -8, 40, 5, '#6b7280') + R(x - 5, -24, 16, 16, TOPS[i], 3) + R(x + 12, -20, 15, 12, TOPS[i + 3], 3) + C(x, -2, 4, '#3b2a3d') + C(x + 24, -2, 4, '#3b2a3d')).join('') + C(8, -2, 5, '#3b2a3d') + C(28, -2, 5, '#3b2a3d') + L('M34 -6 H150', '#6b7280', 2);
  const PANES = many(4, i => [120 + .8 * (40 + 292 * i), 160, 196.8, 200] + ';').split(';').filter(Boolean).map(s => s.split(',').map(Number));
  const airfield = up => inside(PANES, `<div class="${up ? 'lfup' : 'lfland'}">${bit(jet, [-80, -52, 172, 90], '', '', '✈️')}</div>` + past(at(0, 352, -1, tug), [-184, 312, 190, 46], 1300, 60, 26, 9) + bit(P('M0 352 H1200 V360 H0Z', '#a7b59e'), [0, 350, 1200, 10])) + PANES.map(([x, y, w, hh]) => bit(R(x + w / 2 - 3, y, 6, hh, '#fff8ec'), [x + w / 2 - 3, y, 6, hh])).join('');
  const boat = (y, k, sec, late) => past(at(0, y, k, P('M-50 0 H60 L44 26 H-34Z', '#fff') + P('M0 -8 V-90 L54 -8Z', '#ff8f6b') + P('M-8 -8 V-70 L-44 -8Z', '#ffd45e')), [-56 * k, y - 94 * k, 122 * k, 124 * k], -90, 1290, sec, late, { go: 'lfgo', cls: 'lfrock', c: '⛵' });
  const flap = c => ['a', 'b'].map(k => `<g class="lfwing ${k}">${L(k === 'a' ? 'M0 0 Q-12 -16 -28 -8' : 'M0 0 Q12 -16 28 -8', c, 5)}</g>`).join('') + E(0, 1, 7, 3.6, c);
  const bird = (y, k, sec, late, to = 1, c = '#6b7a8c') => past(at(0, y, k, flap(c)), [-34 * k, y - 26 * k, 68 * k, 46 * k], to > 0 ? -60 : 1260, to > 0 ? 1260 : -60, sec, late, { cls: 'lfglide', c: '🐦' });
  const flock = (y, sec, late, to = 1, c) => bird(y, .9, sec, late, to, c) + bird(y - 26, .7, sec, late - sec * .03, to, c) + bird(y + 22, .7, sec, late - sec * .04, to, c);
  const puffs = (x, y, c = '#fff', k = 1, n = 4) => many(n, i => bit(C(x, y, 15 * k, c), [x - 16 * k, y - 16 * k, 32 * k, 32 * k], 'lfpuff', `animation-delay:${-i * 4 / n}s`));
  const notes = (x, y, c = '#8e2f3c') => many(4, i => bit(T(x + (i % 2 ? 26 : -20), y, i % 2 ? '♫' : '♪', 46, c), [x + (i % 2 ? 0 : -46), y - 46, 54, 60], 'lfnote', `animation-delay:${-i * .9}s;--x:${i % 2 ? 4 : -4}cqw`));
  const sea = many(3, r => bit(many(14, i => L(`M${i * 100 - 60 + r * 30} ${336 + r * 30} q16 -10 32 0 t32 0`, '#dff5fb', 5, 'opacity=".9"')), [-100, 322 + r * 30, 1400, 24], 'lfsea', `animation-delay:-${r * 1.3}s`)), wash = bit(P('M-20 420 H1220 V452 Q1140 474 1060 454 T900 458 T740 452 T580 460 T420 452 T260 460 T100 454 T-20 458Z', '#bfe9f5', 'opacity=".9"') + L('M-20 458 Q20 446 100 454 T260 460 T420 452 T580 460 T740 452 T900 458 T1060 454 T1220 454', '#fff', 8), [-20, 420, 1240, 56], 'lfwash');
  const duck = (k = 1, big = 1) => at(0, 0, k, P('M-34 -10 Q-40 -30 -18 -26 Q4 -24 8 -34 Q2 -56 20 -58 Q38 -58 36 -40 Q34 -30 30 -24 Q34 0 2 2 Q-26 4 -34 -10Z', big ? '#fffaf0' : '#ffd45e') + P('M34 -48 L50 -42 L35 -38Z', '#f28a3c') + C(25, -46, 3, '#3b2a3d') + P('M-16 -16 Q0 -26 12 -14 Q0 -2 -16 -16Z', big ? '#e6dcc8' : '#f2bd3a'));
  const pond = `<div class="lfpond">${bit(duck(1.1), [-44, -70, 104, 76], 'lfrock', '', '🦆')}${[0, 1, 2].map(i => bit(at(-74 - i * 38, 0, 1, duck(.55, 0)), [-96 - i * 38, -36, 50, 40], 'lfrock', `animation-delay:-${.4 + i * .3}s`, '🦆')).join('')}</div>`;
  const cat = bit(E(824, 328, 30, 5, 'rgba(60,30,20,.3)') + P('M800 328 Q794 296 808 286 H840 Q854 296 848 328Z', '#fffaf0') + C(824, 276, 20, '#fffaf0') + P('M806 268 L804 248 L818 258Z M842 268 L844 248 L830 258Z', '#fffaf0') + P('M808 264 L807 253 L814 259Z M840 264 L841 253 L834 259Z', '#f59ab8') + L('M814 274 q3 -5 6 0 M828 274 q3 -5 6 0', '#3b2a3d', 2.6) + L('M821 282 q3 3 6 0', '#a8433c', 2.4) + R(808, 293, 32, 6, '#e5484d', 3) + C(824, 299, 5, '#f3c04b') + E(824, 316, 12, 9, '#f3c04b') + `<g class="lfpaw">${L('M846 304 L858 274', '#fffaf0', 12) + C(859, 270, 8, '#fffaf0')}</g>`, [784, 236, 96, 98]);
  const pops = [[330, 120, '#ffd45e'], [660, 90, '#ff9ad0'], [930, 210, '#8fc7ff'], [150, 250, '#7be0a0'], [760, 260, '#ff6b6b']].map((q, i) => bit(many(14, k => { const a = k * .449; return L(`M${q[0] + 22 * Math.cos(a)} ${q[1] + 22 * Math.sin(a)} L${q[0] + 78 * Math.cos(a)} ${q[1] + 78 * Math.sin(a)}`, q[2], 6) + C(q[0] + 88 * Math.cos(a), q[1] + 88 * Math.sin(a), 4.5, '#fff'); }), [q[0] - 96, q[1] - 96, 192, 192], 'lfboom', `animation-delay:${-i * 1.1}s`)).join('');
  const van = (art, vb, cls = 'lfbounce') => bit(art, vb, cls);
  const flying = (art, vb, y, sec, late) => past(at(0, y, 1, art), [vb[0], vb[1] + y, vb[2], vb[3]], -200, 1400, sec, late, { cls: 'lftumble' });
  const leaf = (y, sec, late, c) => flying(P('M-18 0 Q0 -20 22 0 Q0 16 -18 0Z', c) + L('M-14 0 H16', tone(c, -.3), 2), [-24, -24, 50, 48], y, sec, late);
  const wind = [[120, 2.6, 0, '#7fa35c'], [240, 3.1, 1, '#b5a24a'], [180, 2.2, 1.6, '#6f8f4c'], [330, 2.9, 2.1, '#a8743f'], [400, 2.4, .7, '#7fa35c']].map(q => leaf(...q)).join('');
  const rings = [[210, 640], [300, 648], [860, 598], [950, 606], [560, 560], [700, 650], [420, 590]].map((q, i) => bit(`<ellipse cx="${q[0]}" cy="${q[1]}" rx="34" ry="8" fill="none" stroke="#e6f0fa" stroke-width="4"/>`, [q[0] - 38, q[1] - 12, 76, 24], 'lfring', `animation-delay:${-i * .37}s`)).join('');

  const farm = () => puffs(299, 196, '#fff', .9) + flock(225, 26, 20, 1, '#5b5563');
  const twstreet = () => walker(1, 'bag', 458, .95, 22, 5) + walker(4, 'tea', 456, .92, 27, 14, -1) + drive(taxi(), 548, 1.05, 19, 13, -1);
  const market = () => walker(1, 'bag', 470, 1.1, 21, 6) + walker(6, 'bag', 474, 1.12, 26, 3, -1) + walker(3, '', 468, 1.08, 31, 18);
  Object.assign(LIFE, {
    twair: () => airfield(false) + belt() + walker(2, 'roll', 556, 1.4, 24, 4, -1), airport: () => airfield(true) + walker(0, 'roll', 486, 1.15, 20, 4) + walker(5, 'roll', 492, 1.18, 27, 9, -1) + walker(3, 'bag', 484, 1.12, 33, 26),
    street: () => past(at(0, 502, 1.4, tram(0, 0)), [-34, 208, 490, 308], -520, 1320, 21, 5, { cls: 'lfbump', c: '🚋' }) + walker(2, 'bag', 458, .95, 25, 8, -1) + drive(car('#4f8fe0'), 556, 1.1, 17, 1, -1),
    tramshops: () => walker(6, 'bag', 458, .95, 25, 6) + drive(car('#e5575d'), 552, 1.1, 16, 5), twstreet, rainy: () => rings + walker(1, 'brolly', 458, .95, 24, 6) + walker(4, 'brolly', 456, .92, 30, 17, -1),
    truck: () => walker(4, 'tea', 456, .92, 27, 14, -1) + notes(880, 336) + van(truck(), [610, 300, 460, 275]), icestreet: () => farm() + notes(700, 212) + van(nevvan(500, 560, 1.25), [440, 160, 520, 420]), bintruck: () => farm() + van(bintruck(), [380, 130, 660, 450], 'lfshudder'),
    market, night: () => walker(0, 'corn', 474, 1.12, 19, 5) + walker(3, 'tea', 470, 1.08, 24, 8, -1) + walker(5, 'bag', 478, 1.15, 29, 20) + walker(6, 'tea', 472, 1.1, 34, 4, -1), stall: () => walker(3, 'tea', 480, 1.12, 26, 6, -1) + walker(0, 'corn', 482, 1.14, 32, 20),
    beach: () => sea + boat(330, .8, 95, 26) + wash + flock(235, 20, 5, -1), van: () => sea + boat(330, .8, 95, 26) + wash + flock(235, 20, 5, -1) + van(icevan(690, 520, 1.15), [630, 160, 460, 375], 'lfbounce lfvan'),
    marsh: farm, marshdunny: farm, marshlamp: farm, sockday: farm, bingate: farm, binbanana: farm, sheep: farm, drive: () => flock(225, 24, 6, 1, '#5b5563'), park: () => flock(235, 28, 9) + pond, parkgate: () => flock(235, 28, 9), twpark: () => flock(225, 28, 9, -1), garden: () => flock(235, 28, 9),
    temple: () => puffs(184, 378, '#f4efe6', .9, 4) + walker(1, '', 470, 1.05, 26, 7) + walker(4, 'bag', 474, 1.08, 33, 20, -1),
    amahouse: () => cat + puffs(638, 296, '#fff', .55, 3) + puffs(956, 262, '#fff', .6, 3), seven: () => walker(0, 'tea', 486, 1.2, 27, 6) + walker(5, 'bag', 490, 1.2, 34, 16, -1),
    yumcha: () => walker(1, 'trolley', 500, 1.25, 24, 7, 1, { top: '#8e2f3c' }), storm: () => wind, newyear: () => pops, noheart: () => pops, marshbath: () => many(5, i => bit(C(700 + i * 78, 350, 9 + (i % 3) * 5, '#f2fbff', 'opacity=".85" stroke="#9fd0e0" stroke-width="2"'), [676 + i * 78, 326, 48, 48], 'lfpuff', `animation-delay:${-i * .8}s`))
  });
  LIFE.namesign = LIFE.twair; LIFE.landsign = LIFE.airport;
  const MORE = {
    grannies: () => many(10, i => bit(at(120 + i * 106, 474 + (i % 2) * 14, 1, person(i, '', { hair: '#c9c4cf' })), [70 + i * 106, 330 + (i % 2) * 14, 110, 156], 'lfdance', `animation-delay:${i === 6 ? -.45 : 0}s`)),
    fish: () => past(at(0, 590, 2.3, P('M34 -20 Q10 -48 -20 -22 L-36 -38 V-4 L-20 -18 Q10 6 34 -20Z', '#f0925c') + C(21, -24, 4, '#fff') + C(22, -24, 2, '#3b2a3d') + L('M26 -14 q-6 5 -12 1', '#a8433c', 2.4)), [-90, 490, 180, 110], -140, 1340, 11, 1, { cls: 'lfswim', c: '🐟' })
  };
  const layer = (html, cls = '') => h('div', { class: 'life noruby ' + cls, 'aria-hidden': 'true', html });
  const _scenery = scenery;
  scenery = function (bg, more) { const s = _scenery(bg, more), a = (LIFE[bg] ? LIFE[bg]() : '') + (MORE[LIFE_MORE] ? MORE[LIFE_MORE]() : ''); if (a) s.firstChild.after(layer(a)); return s; };

  /* ---------- On one line ---------- */
  const crowd = (n, w, y, k, sec, gap, to, o) => many(n, i => `<div class="lfrun" style="--a:${u(to > 0 ? -160 : 1360)};--b:${u(to > 0 ? 1360 : -160)};animation:lfgo ${sec + (i % 3) * .5}s linear ${(i * gap).toFixed(2)}s both">${bit(at(0, y + (i % 3) * 8, `${k * to} ${k}`, person(i, Array.isArray(w) ? w[i % w.length] : w, { run: true, ...o })), [(to > 0 ? -90 : -140) * k, y - 200 * k, 230 * k, 224 * k], 'lfwalk', `animation-delay:-${i * .13}s`)}</div>`);
  const act = f => () => window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches ? null : layer(f(), 'over');
  Object.assign(ACTS, {
    neighbours: act(() => crowd(12, 'sack', 500, 1.2, 4, .4, 1)), spoons: act(() => crowd(12, 'spoon', 500, 1.2, 4, .4, 1)), tramrun: act(() => crowd(10, 'bag', 500, 1.2, 4, .4, -1)), band: act(() => crowd(5, ['drum', 'horn'], 480, 1.2, 9, .95, 1, { run: false, top: '#d9403c', hat: '#2c3e66' })),
    // A flag, and then thirty red hats, all on their bums.
    redhats: act(() => many(14, i => `<div class="lfslide" style="animation-delay:${(i * .42).toFixed(2)}s">${bit(at(0, 0, '-1.1 1.1', E(8, 0, 40, 6, 'rgba(60,70,90,.25)') + person(i, i ? '' : 'flag', { sit: 1, hat: '#e5484d' })), [-110, -175, 180, 190])}</div>`)),
    blowby: act(() => [[P('M-34 -34 H34 L26 34 H-26Z', '#4f8fe0') + E(0, -34, 34, 9, '#2f5f9f') + L('M-34 -34 Q0 -92 34 -34', '#c3ccd8', 5), 150, 0], [R(-34, -8, 68, 12, '#c9793c', 3) + R(-34, -76, 11, 70, '#a85f2c', 3) + R(-34, -72, 46, 12, '#c9793c', 3) + L('M-28 4 V50 M28 4 V50', '#a85f2c', 9), 230, 2]].map(([a, y, late]) => `<div class="lfrun" style="--a:${u(-220)};--b:${u(1420)};animation:lfgo 3s linear ${late}s both">${bit(at(0, y, 1.5, a), [-120, y - 150, 240, 260], 'lftumble')}</div>`).join('')
      + `<div class="lfrun" style="--a:${u(-220)};--b:${u(1420)};animation:lfgo 5s linear 4.2s both">${bit(at(0, 190, 2, duck(1) + `<g class="lfwave">${P('M-8 -18 Q-34 -40 -30 -66 Q-8 -56 4 -22Z', '#fffaf0', 'stroke="#d9ccb4" stroke-width="2"')}</g>`), [-110, 40, 230, 170], 'lfglide')}</div>`),
    bigwave: act(() => bit(P('M-60 500 Q80 440 200 486 T460 480 T720 486 T980 478 T1260 490 V760 H-60Z', '#4fb3d9', 'opacity=".88"') + L('M-60 500 Q80 440 200 486 T460 480 T720 486 T980 478 T1260 490', '#fff', 16) + many(16, i => C(i * 82 - 20, 500 + (i * 37) % 60, 9 + i % 4 * 3, '#fff', 'opacity=".8"')), [-60, 430, 1320, 330], 'lfbigwave')),
    scooters: st => { if (window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) return null; const el = h('i'), late = [100, 900, 1500, 2600].map((ms, i) => setTimeout(() => { sendRider(st, i !== 2); hotSound('beep'); }, ms)); el.stop = () => late.forEach(clearTimeout); return el; }
  });
})();
