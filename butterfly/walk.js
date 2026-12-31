/* A town she can walk around in: { kind: 'walk', town: 'bermeo' } (chapter 12). Joystick, or the arrow keys.
   Ama and Bernie walk behind her. Ama can not go past the sea. Bernie can not go past a dog. Then they stay there, until she brings them a coffee or tapas.
   The town is a small maze. Patxi is right by the sea: Ama always goes in. Miren has a dog on each side of her shop: Bernie always stops. The gate is too heavy for one: she needs them both there.
   For 30 seconds after a coffee or tapas they have it in their hand, and no dog and no sea can stop them.
   The way costs four or so: Ama and Bernie at the tin, and again on the way to the gate (tools: a bot played it with three plans). No coins: they are free.
   Ama and Bernie can both put all three talks in English, because either of them may be the one who is there.
   People in the town speak Spanish: long, with long answers to pick from. With Ama or Bernie next to her it is all in English too. Without them she can not answer: she says sorry in English, and goes to get one of them.
   Gary (the gull from chapter 4) takes the key when she has it. He sits by the sea and wants fish. She gets a tin from Miren (sí, gracias), and it takes Ama AND Bernie to open it,
   so they both have to be by the sea with her: Ama needs a coffee or tapas to stay out of the water. They put it down to open the tin, so the way to the gate costs a new one. w.gull: 1 he has the key, 2 he wants fish, 3 she has the tin, 4 done. (0: the key is still hers.)
   Each talk needs the clue from the one before: two wings (Patxi), then gold tins (Miren). 💭 brings the clue back, and comes by itself after a wrong answer. The ❗ stays away until she has looked for a while.
   Too many silly answers and they have had enough: she has to walk away and come back.
   S.walk = where everybody is, so a refresh changes nothing. */
const TOWN = {
  W: 2400, H: 1500, start: [2080, 1080],
  // Where she can walk: lines with a width.
  roads: [[[2080, 1060], [2080, 1061], 118], [[1370, 830], [2040, 830], 42], [[2040, 830], [2080, 1060], 40], [[2080, 1060], [1240, 1060], 42], [[2080, 1060], [2080, 1340], 42], [[2080, 1340], [1160, 1340], 42], [[1160, 1340], [1160, 1060], 40], [[1240, 1060], [860, 1060], 42], [[860, 1060], [700, 960], 42],
    [[1640, 830], [1640, 1340], 38], [[1370, 830], [1240, 706], 38], [[1240, 706], [1000, 662], 38], [[1000, 662], [790, 690], 38], [[790, 690], [700, 960], 38], [[1160, 1340], [800, 1290], 38], [[800, 1290], [690, 1130], 38], [[690, 1130], [700, 960], 38], [[700, 960], [560, 800], 40], [[560, 800], [430, 700], 36], [[430, 700], [345, 610], 34]],
  coast: [[-300, 660], [120, 650], [300, 566], [420, 610], [560, 566], [760, 606], [1000, 570], [1210, 610], [1372, 690], [1384, 764], [1990, 764], [2010, 610], [2160, 560], [2700, 540]],
  dogs: [{ id: 'perro1', at: [1420, 1034] }, { id: 'perro2', at: [1500, 1366] }, { id: 'perro1', at: [1130, 1330], flip: 1 }],
  shops: { cafe: { at: [1880, 1040], who: 'polly', icon: '☕' }, tapas: { at: [1830, 1322], who: 'amei', icon: '🍤' } },
  gate: 520, end: [350, 616], gull: [1692, 748]
};
/* What they say in Bermeo. es: Spanish, en: what it means (only with Ama or Bernie there). a[0] is the right answer. */
const TOWN_TALK = [
  { id: 'patxi', at: [1450, 806], goal: 'Who has seen the dragon?',
    es: '¡Buenos días! Esta noche he visto una cosa muy grande en el cielo. Tenía dos alas, y llevaba algo redondo y blanco. ¿Qué buscas tú?', en: 'He said he saw a very big thing in the sky last night. It had two wings. And it had something round and white! He wants to know what we are looking for.',
    a: [{ es: 'Un dragón. Se ha llevado a mi mejor amigo.', pic: '🐉', en: 'A dragon. He took my best friend.' },
      { es: 'Un sombrero para mi pez. Tiene frío en la cabeza.', pic: '🎩', en: 'A hat for my fish. His head is cold.', back: '¿Un sombrero? ¿Para un pez?', ben: 'A hat? For a fish?' },
      { es: 'Quiero casarme con tu barco.', pic: '💍', en: 'I want to marry your boat.', back: '¡Mi barco ya está casado!', ben: 'My boat has a husband!' },
      { es: 'Soy una patata. Hoy es mi cumpleaños.', pic: '🥔', en: 'I am a potato. Today is my birthday.', back: 'Pues... feliz cumpleaños, patata.', ben: 'Well... happy birthday, potato.' }],
    ok: '¡El dragón! Vive en la roca grande, al final del puente. Pero la puerta está cerrada. La llave la tiene una señora. Vende latas de pescado.', oken: 'He said the dragon lives on the rock, at the end of the bridge. But the gate is locked. Somebody has the key. She sells fish in tins.', sees: 'He points at the big rock. Then he points at the fish shop.' },
  { id: 'maite', at: [1330, 1316], think: ['patxi', '🐉', 'Patxi said it had two wings!'], goal: 'We need the key. Who sells fish in tins?',
    es: '¡Ay, qué desastre! Cada noche alguien se lleva mis latas más bonitas, las de color de oro. ¡Pero mi puerta está cerrada con llave! ¿Cómo entra?', en: 'She said, what a mess! Each night, somebody takes her best tins. The gold ones. But she locks the door! She wants to know how he gets in.',
    a: [{ es: 'Tiene alas. Entra volando por la ventana.', pic: '🪟', en: 'He has wings. He flies in at the window.' },
      { es: 'Tiene una llave.', pic: '🗝️', en: 'He has a key.', back: 'No. La llave la tengo yo. ¡Mira!', ben: 'No. I have the key. Look!' },
      { es: 'Es muy flaco. Pasa por debajo de la puerta.', pic: '🚪', en: 'He is very thin. He goes under the door.', back: '¿Con cuarenta latas?', ben: 'With forty tins?' },
      { es: 'Llama a la puerta. Y tú le abres.', pic: '✊', en: 'He knocks. And you let him in.', back: '¡Yo no soy tan simpática!', ben: 'I am not that nice!' }],
    ok: '¡Alas! ¡Entonces es el dragón! Cree que mis latas son de oro. Toma la llave. Y dile que me debe cuarenta latas.', oken: 'She said, wings! Then it is the dragon! He thinks her tins are gold. She said to take the key. And tell him he owes her forty tins.', sees: 'She gives Butterfly a big old key.', give: '🗝️' },
  { id: 'inaki', at: [590, 770], think: ['maite', '🥫', 'Miren said somebody takes her best tins each night. The gold ones!'], goal: 'Find the gate. Use the key.',
    es: '¡Alto! ¿Quieres ver al dragón? Primero, una pregunta. ¿Qué se lleva el dragón cada noche?', en: 'He said stop! Do you want to see the dragon? You have to answer a question. What does the dragon take each night?',
    a: [{ es: 'Las latas de Miren. Cree que son de oro.', pic: '🥫', en: 'Tins of fish from Miren. He thinks they are gold.' },
      { es: 'Barcos. Los pone en la bañera.', pic: '⛵', en: 'Boats. He puts them in his bath.', back: '¡Mi barco! ... No, está ahí.', ben: 'My boat! ... No, it is there.' },
      { es: 'Calcetines. Solo los izquierdos.', pic: '🧦', en: 'Socks. Just the left ones.', back: '¿Mis calcetines? ¡No! Yo no llevo calcetines.', ben: 'My socks? No! I do not wear socks.' },
      { es: 'A los hombres que hacen preguntas.', pic: '❓', en: 'Men who ask a lot of questions.', back: 'Ah. Entonces, esta es la última.', ben: 'Oh. Then this is the last one.' }],
    ok: '¡Sí! Muy bien. Eres muy valiente. Pasa. Y ten cuidado, por favor.', oken: 'He said yes! And he said you are very brave. You can go in. And please take care.', sees: 'The key works! But the gate is very heavy. Butterfly pushes. It does not move.' }
];
const OFF_SAY = {
  bernie: ['Ooh, look! A DOG! I will see you later!', 'Look at his little EARS! You go on. I will catch up.', 'Hello, you! Who is a good boy? Is it you? It IS you!'],
  bmama: ['¡Ay! Look at the water! I will just have a quick swim!', 'The SEA! I have my swimsuit on under this. ¡Adiós!', 'Just one toe. I will just put in ONE toe!']
};
const BACK_SAY = { coffee: { bernie: 'Is that coffee? For ME? Bye bye, dog. Let\'s go!', bmama: 'Coffee! ¡Gracias, cariño! Pass me a towel!' }, tapas: { bernie: 'Tapas! The dog can have one, too. Let\'s go!', bmama: 'Tapas! For ME? I\'m coming, I\'m coming!' } };

const townArt = () => {
  const R = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`, P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`, L = (d, c, w, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''), T = (x, y, t, s, f) => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-weight="700" font-family="Fredoka,'Noto Sans TC',sans-serif">${t}</text>`;
  const { W, H, roads, coast } = TOWN, land = 'M' + coast.map(q => q.join(' ')).join(' L') + ` L2700 1800 L-300 1800Z`;
  const WALLS = ['#fff6e6', '#e9775f', '#6fa8c9', '#f5cf73', '#8fbf8a', '#f3e6d6', '#d9657a'], SHUT = ['#2f7d5b', '#b0413a', '#2f4a7d', '#7a4a2a'];
  const house = (x, y, w, hh, i, shop) => { const f = shop ? shop.f : WALLS[i % 7], s = SHUT[(i * 3) % 4], rows = Math.max(1, Math.floor((hh - (shop ? 78 : 44)) / 46)), cols = Math.max(2, Math.floor(w / 36));
    return E(x + w / 2, y + 2, w / 2 + 6, 7, 'rgba(60,40,30,.22)') + R(x, y - hh, w, hh, f, 3) + R(x + w - 9, y - hh, 9, hh, 'rgba(60,30,50,.13)') + P(`M${x - 7} ${y - hh + 5} L${x + 8} ${y - hh - 20} H${x + w - 8} L${x + w + 7} ${y - hh + 5}Z`, '#b8644a') + many(Math.floor(w / 13), k => L(`M${x + 9 + k * 13} ${y - hh - 18} l-3 21`, '#9a4f39', 2))
      + many(rows * cols, k => { const cw = w / cols, a = x + (k % cols) * cw + cw / 2, b = y - hh + 15 + Math.floor(k / cols) * 46; return R(a - 8, b, 16, 25, '#8fc0d6', 2) + R(a - 14, b - 1, 6, 27, s, 1) + R(a + 8, b - 1, 6, 27, s, 1) + (((k + i) % 5) ? '' : R(a - 13, b + 26, 26, 5, '#8d6545', 1) + C(a - 7, b + 24, 4, '#e5484d') + C(a + 1, b + 23, 4, '#ff8fb0') + C(a + 8, b + 24, 4, '#e5484d')); })
      + (shop ? R(x + 6, y - 50, w - 12, 50, '#5b4038', 3) + R(x + 12, y - 44, w * .5, 34, '#ffe9b0', 2) + R(x + w * .62, y - 44, w * .27, 44, '#8d5a3c', 2) + many(Math.floor(w / 16), k => P(`M${x + k * 16} ${y - 66} h16 l2 18 q-9 7 -20 0Z`, k % 2 ? '#fff' : shop.c)) + R(x + 8, y - 90, w - 16, 25, shop.c, 5) + T(x + w / 2, y - 71, shop.t, 19, '#fff') + (shop.on || '') : R(x + w / 2 - 10, y - 32, 20, 32, s, 2) + C(x + w / 2 + 6, y - 15, 2, '#ffe27a')); };
  const row = (x0, x1, y, hs, seed, skip = []) => { let out = '', x = x0, i = seed; while (x < x1 - 50) { const w = Math.min(64 + (i * 37) % 30, x1 - x), s = skip.find(q => x < q[1] && x + w > q[0]); if (s) { x = s[1]; continue; } out += house(x + 2, y, w - 4, hs[0] + (i * 53) % hs[1], i); x += w; i++; } return out; };
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + E(4, 2, 34, 8, 'rgba(40,60,30,.22)') + R(-5, -34, 10, 36, '#8d6545', 3) + C(-16, -44, 19, '#5c9e4e') + C(16, -44, 19, '#4f8f45') + C(0, -62, 23, '#6fb35c') + '</g>', cow = (x, y) => `<g transform="translate(${x} ${y})">` + E(0, 2, 32, 6, 'rgba(40,60,30,.2)') + L('M-16 0 V-12 M-8 0 V-12 M10 0 V-12 M18 0 V-12', '#4a4552', 5) + R(-24, -34, 48, 25, '#fff', 10) + C(-8, -24, 7, '#4a4552') + C(10, -19, 6, '#4a4552') + C(28, -34, 10, '#fff') + E(33, -31, 6, 5, '#f3a9b5') + C(29, -37, 1.8, '#33291f') + '</g>';
  const boat = (x, y, c) => `<g transform="translate(${x} ${y})"><g class="tboat" style="animation-delay:-${x % 5}s">` + E(0, 10, 58, 8, 'rgba(20,60,90,.25)') + P('M-56 -16 Q0 -6 60 -20 L44 10 H-40Z', c) + P('M-56 -16 Q0 -6 60 -20 L58 -14 Q0 0 -53 -10Z', '#fff') + R(-18, -42, 32, 30, '#fff8ea', 4) + R(-12, -36, 20, 12, '#7fa9ba', 2) + L('M26 -14 V-62 L52 -20', '#6d4c35', 3) + '</g></g>';
  const road = (f, k) => roads.map(q => L(`M${q[0].join(' ')} L${q[1].join(' ')}`, f, q[2] * 2 + k)).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">` + R(0, 0, W, H, '#58aecb') + many(60, i => L(`M${(i * 397) % W} ${40 + (i * 131) % 700} q16 -9 32 0 q16 9 32 0`, 'rgba(255,255,255,.32)', 4))
    + P(land, '#ecdcae', 'stroke="#bfe6ef" stroke-width="30" stroke-linejoin="round"') + P(land, '#9fcb7f', 'stroke="#ecdcae" stroke-width="13" stroke-linejoin="round"')
    + R(1290, 764, 960, 760, '#d9ccb4', 20) + R(1372, 752, 626, 20, '#b3a48c', 4) + many(16, i => R(1384 + i * 39, 757, 9, 9, '#8d7f69', 3))
    // the rock at the end of the bridge
    + P('M120 330 Q110 190 190 130 Q240 60 330 90 Q410 120 400 220 Q440 300 390 350 Q260 410 120 330Z', '#7d7265', 'stroke="#bfe6ef" stroke-width="22"') + P('M160 300 Q150 200 220 150 Q270 100 330 124 Q372 170 350 240 Q380 290 340 320 Q250 350 160 300Z', '#8fae6c') + L('M318 360 L280 300 L330 262 L262 226 L302 190 L268 160', '#e4d9c4', 15) + L('M318 360 L280 300 L330 262 L262 226 L302 190 L268 160', '#b3a48c', 15, 'stroke-dasharray="2 8" style="stroke-linecap:butt"') + R(238, 112, 56, 42, '#f3ead8') + P('M230 114 L266 84 L302 114Z', '#b8644a') + R(259, 130, 14, 24, '#6d4c35', 2) + R(262, 66, 8, 22, '#f3ead8') + C(266, 78, 4, '#e0b13c')
    + L('M345 612 L318 360', '#8d8172', 50) + L('M345 612 L318 360', '#cfc2ab', 36) + many(7, i => L(`M${326 + i * 2.6 - 18} ${392 + i * 32} h36`, '#b3a48c', 3)) + E(230, 356, 44, 9, 'rgba(255,255,255,.7)') + E(400, 340, 38, 8, 'rgba(255,255,255,.7)')
    + road('rgba(90,70,50,.18)', 14) + road('#efe3cb', 0) + E(2080, 1060, 112, 100, '#e3d3b4') + many(12, i => L(`M2080 1060 l${Math.cos(i * .5236) * 104} ${Math.sin(i * .5236) * 92}`, '#d3c19f', 3)) + E(2080, 1060, 40, 34, '#cfe6ee') + E(2080, 1056, 30, 24, '#8fcbea') + R(2073, 1016, 14, 40, '#b3a48c', 4) + C(2080, 1014, 10, '#b3a48c')
    + row(1300, 1596, 1010, [96, 28], 1) + row(1686, 2000, 1010, [96, 28], 5, [[1812, 1948]]) + house(1814, 1010, 132, 118, 0, { f: '#fff6e6', c: '#8d5a3c', t: 'CAFÉ' })
    + row(1210, 1596, 1290, [130, 48], 3, [[1262, 1398]]) + house(1264, 1290, 132, 150, 0, { f: '#6fa8c9', c: '#e0a12f', t: 'PESCADO' }) + row(1686, 2032, 1290, [130, 48], 9, [[1762, 1898]]) + house(1764, 1290, 132, 150, 0, { f: '#f5cf73', c: '#d9413a', t: 'TAPAS' })
    + row(2134, 2400, 1010, [110, 40], 4) + row(2134, 2400, 1290, [130, 40], 7) + row(1200, 2400, 1498, [84, 16], 2)
    + [[1408, 720, '#d9413a'], [1560, 700, '#3f8f63'], [1730, 722, '#2f6fb0'], [1890, 696, '#e0a12f']].map(q => boat(...q)).join('') + [[1000, 470], [620, 480]].map((q, i) => boat(q[0], q[1], ['#7a5bb0', '#d9657a'][i])).join('')
    + [[1080, 860], [1010, 940], [930, 850], [890, 930], [1080, 1180], [980, 1210], [930, 1150], [560, 980], [480, 1080], [560, 1240], [420, 930], [640, 1390], [900, 1420], [1040, 1430], [240, 780], [120, 880], [330, 1330], [150, 1200], [2220, 700], [2320, 800], [2130, 740]].map((q, i) => tree(q[0], q[1], 1 + (i % 3) * .18)).join('') + [[340, 1130], [230, 1040], [430, 1220], [840, 850], [560, 1110]].map(q => cow(...q)).join('')
    + townMore()
    + `<g transform="translate(520 762)"><g class="tgate">` + L('M-34 34 V-34 M38 -40 V-104', '#5b4a3a', 11) + L('M-34 26 L38 -46 M-34 0 L38 -72 M-34 -24 L38 -96', '#8d6545', 8) + '</g></g>' + '</svg>';
};
// All the small things in Bermeo. None of them is on a road, and none looks like a dog or like somebody to talk to: people are far away, in boats or in the water.
const townMore = () => {
  const { P, R, C, E, L, at, many, house, door, win, sheep, sail, bush, flowers, fence, vines } = MAP_KIT;
  const float = (x, y, a, k = 0) => at(x, y, `<g class="tboat" style="animation-delay:-${k}s">${a}</g>`), foam = (x, y, w) => E(x, y, w, 7, 'rgba(255,255,255,.7)'), rock = (x, y, s) => at(x, y, foam(0, 2, 40) + P('M-30 2 Q-28 -22 -8 -24 Q4 -36 18 -20 Q32 -14 30 2Z', '#7d7265') + P('M-18 -8 Q-8 -20 4 -18 L-6 -4Z', '#998d7d'), s);
  const head = (c = '#e5484d') => C(0, -12, 9, '#f3cda9') + P('M-9 -13 Q-9 -23 0 -23 Q9 -23 9 -13Z', c), gull = (x, y, k) => float(x, y, L('M-20 -6 Q-10 -18 0 -4 Q10 -18 20 -6', '#fff', 6) + C(0, -3, 4, '#fff'), k), lamp = (x, y) => at(x, y, E(0, 1, 10, 3, 'rgba(60,40,30,.25)') + R(-2.5, -62, 5, 62, '#3f4a55', 2) + R(-8, -78, 16, 18, '#ffe9a8', 4) + P('M-11 -76 L0 -88 L11 -76Z', '#3f4a55'));
  const crate = (x, y, f) => at(x, y, R(-17, -18, 34, 18, '#b98a58', 2) + L('M-17 -9 H17', '#8d6545', 2) + (f ? many(4, i => E(-10 + i * 7, -19, 8, 3.4, i % 2 ? '#9fb6c9' : '#c3d3df')) : '')), barrel = (x, y) => at(x, y, P('M-12 0 Q-17 -15 -12 -30 H12 Q17 -15 12 0Z', '#9a6a3f') + L('M-14 -9 H14 M-14 -21 H14', '#5b4a3a', 3)), net = (x, y) => at(x, y, P('M-32 0 Q-20 -28 0 -22 Q24 -30 34 0Z', '#3f8f83') + L('M-24 -4 L-8 -20 M-10 -2 L8 -22 M6 -2 L22 -20 M-20 -14 L4 0 M0 -20 L24 -2', '#2c6f65', 2) + C(-20, -4, 5, '#f08a2c') + C(12, -3, 5, '#f08a2c'));
  const pots = (x, y) => at(x, y, P('M-13 0 L-16 -16 H16 L13 0Z', '#c9694f') + C(-9, -21, 7, '#5c9e4e') + C(6, -22, 8, '#5c9e4e') + C(-8, -25, 4, '#e5484d') + C(2, -27, 4, '#ff8fb0') + C(10, -25, 4, '#ffd45e')), hay = (x, y) => at(x, y, E(0, 2, 30, 7, 'rgba(60,60,30,.2)') + P('M-26 0 Q-26 -44 0 -58 Q26 -44 26 0Z', '#e3c15c') + L('M-14 -6 Q-12 -34 -2 -48 M2 -4 V-44 M16 -6 Q14 -32 6 -44', '#c79f3c', 3) + L('M0 -56 V-70', '#8d6545', 4)), hive = (x, y, c) => at(x, y, R(-13, -26, 26, 26, c, 3) + R(-16, -31, 32, 7, '#fff', 2) + L('M-6 -8 H6', '#4a3a2a', 3)), cabbage = (x, y) => many(12, i => C(x + (i % 6) * 21, y + Math.floor(i / 6) * 22, 8, '#6fb35c') + C(x + (i % 6) * 21, y - 2 + Math.floor(i / 6) * 22, 4.5, '#a5d687'));
  return ''
    // the sea: the island out in the bay, rocks, boats, swimmers, a whale
    + at(930, 250, foam(0, 4, 190) + P('M-180 4 Q-150 -44 -80 -46 Q-20 -86 60 -56 Q130 -50 176 4Z', '#7d7265') + P('M-150 -16 Q-110 -50 -70 -46 Q-10 -82 54 -54 Q104 -46 140 -14 Q0 -30 -150 -16Z', '#8fbf74') + R(20, -96, 16, 40, '#fff', 2) + R(18, -108, 20, 14, '#ffe27a', 2) + P('M15 -106 L28 -120 L41 -106Z', '#e5484d') + bush(-60, -46, 1.3) + bush(90, -50, 1.1))
    + rock(560, 520, .9) + rock(640, 548, .6) + rock(140, 610, .8) + rock(40, 600, 1) + rock(1120, 540, .7) + rock(2200, 500, .9) + rock(2290, 516, .6) + rock(470, 220, .7)
    + float(1330, 400, foam(0, 8, 92) + P('M-96 -12 Q0 6 100 -16 L84 6 Q0 14 -82 6Z', '#e5484d') + many(6, i => L(`M${-56 + i * 22} 2 l-18 20`, '#f3e6d6', 4) + at(-56 + i * 22, 0, head('#fff') + R(-7, -4, 14, 9, '#e5484d', 3))), 1.4)
    + float(1760, 300, foam(0, 10, 150) + P('M-150 -20 H156 L132 14 H-130Z', '#fff') + R(-150, -20, 306, 8, '#3f8f63') + R(-104, -50, 190, 32, '#eef3f7', 5) + many(9, i => R(-94 + i * 20, -42, 11, 11, '#7fa9ba', 2)) + R(-60, -72, 90, 24, '#fff', 5) + R(0, -98, 24, 30, '#e5484d', 3), .6)
    + at(1500, 180, float(0, 0, sail('#ffd45e', 1.3), 2)) + at(2080, 420, float(0, 0, sail('#e5575d', 1.5), 1)) + at(650, 130, float(0, 0, sail('#58a86a', 1.1), 3))
    + float(1520, 540, P('M-56 6 Q-52 -30 0 -30 Q50 -28 60 -44 Q74 -36 66 -16 Q50 8 20 8Z', '#4f6f8f') + C(-32, -10, 3, '#1f2a38') + L('M-22 -32 q-6 -22 -18 -20 M-22 -32 q4 -24 18 -20', '#dff2fb', 5) + foam(0, 8, 70), .9) + [[1960, 560], [2010, 582], [1905, 590]].map((q, i) => float(q[0], q[1], P('M-28 6 Q-14 -24 16 -12 L30 2 Q6 -6 -28 6Z', '#5f7f9f') + P('M-4 -16 L4 -30 L10 -13Z', '#4f6d8c') + foam(0, 7, 28), i)).join('')
    + [[760, 500, '#ffd45e'], [840, 520, '#4f8fe0']].map((q, i) => float(q[0], q[1], P('M-44 0 Q0 12 46 -4 Q0 20 -44 0Z', q[2]) + at(0, 0, head('#3a2a2a') + R(-7, -4, 14, 10, '#3f4a55', 4)) + foam(-10, 12, 44), i)).join('') + [[1090, 480], [1230, 510]].map((q, i) => float(q[0], q[1], C(0, 0, 9, '#f08a2c') + R(-2, -26, 4, 20, '#fff') + foam(0, 8, 18), i)).join('') + [[1290, 588, '#e5484d'], [1190, 572, '#58a86a']].map((q, i) => float(q[0], q[1], head(q[2]) + foam(0, 0, 22), i + .5)).join('')
    + [[420, 420], [480, 390], [1420, 610], [1640, 600], [1700, 636], [2300, 420], [1180, 330]].map((q, i) => gull(q[0], q[1], i * .4)).join('')
    // the quay
    + crate(1420, 786, 1) + crate(1456, 786) + crate(1438, 768, 1) + net(1520, 786) + barrel(1580, 786) + barrel(1608, 786) + crate(1690, 786, 1) + net(1770, 786) + crate(1846, 786) + crate(1880, 786, 1) + barrel(1920, 786) + [1392, 1640, 1960].map(x => lamp(x, 786)).join('') + [[1700, 758], [1430, 744], [1925, 750]].map((q, i) => at(q[0], q[1], E(0, 0, 11, 6, '#fff') + C(9, -6, 5, '#fff') + P('M13 -6 l8 2 l-8 2Z', '#f2a03c') + P('M-10 -1 l-9 3 l8 2Z', '#9fb0bd'))).join('')
    // the square and the streets
    + lamp(1984, 990) + lamp(2176, 990) + pots(1806, 1012) + pots(1954, 1012) + pots(1258, 1292) + pots(1404, 1292) + pots(1758, 1292) + pots(1904, 1292)
    // up on the grass by the church
    + at(2262, 858, E(0, 3, 100, 10, 'rgba(60,40,30,.2)') + R(-70, -74, 130, 74, '#efe3cb', 2) + P('M-80 -72 L-54 -112 H46 L70 -72Z', '#b8644a') + R(46, -150, 46, 150, '#e6d7b9', 2) + P('M40 -148 L69 -196 L98 -148Z', '#8f4a3c') + L('M69 -196 V-220 M61 -212 H77', '#5b4a3a', 4) + P('M58 -96 V-116 A11 11 0 0 1 80 -116 V-96Z', '#5b4a3a') + C(69, -110, 6, '#e0b13c') + P('M-20 0 V-26 A14 14 0 0 1 8 -26 V0Z', '#7a4a2a') + [-50, 26].map(x => P(`M${x} -30 V-50 A8 8 0 0 1 ${x + 16} -50 V-30Z`, '#7fa9ba')).join('')) + flowers(2150, 860, 10) + flowers(2340, 872, 8) + bush(2170, 640, 1.6) + bush(2380, 700, 1.8)
    // farms: grapes, cabbages, a scarecrow, bees, hay, sheep, a red and white farmhouse
    + at(40, 930, vines(0, 0, 6) + vines(70, 0, 6) + vines(140, 0, 6)) + fence(30, 1012, 16) + at(150, 1420, E(0, 3, 110, 12, 'rgba(60,40,30,.2)') + R(-90, -84, 180, 84, '#fff6e6', 2) + P('M-108 -80 L0 -140 L108 -80Z', '#b8644a') + L('M-86 -80 H86 M-60 -80 V-44 M-20 -80 V-44 M20 -80 V-44 M60 -80 V-44 M-88 -44 H88', '#b0413a', 7) + P('M-24 0 V-26 A24 24 0 0 1 24 -26 V0Z', '#7a4a2a') + [-66, 46].map(x => R(x, -32, 22, 20, '#7fa9ba', 2) + R(x - 5, -10, 32, 5, '#8d6545') + C(x + 3, -13, 4, '#e5484d') + C(x + 14, -13, 4, '#ff8fb0')).join(''))
    + cabbage(300, 1420) + at(460, 1450, L('M0 0 V-62 M-28 -42 H28', '#8d6545', 6) + P('M-18 -46 H18 L22 -14 H-22Z', '#4f8fe0') + C(0, -60, 11, '#f0d9a8') + P('M-20 -66 H20 L10 -72 L6 -88 H-6 L-10 -72Z', '#c79f3c')) + hay(330, 960) + hay(384, 984) + hay(760, 1460) + [[470, 1330], [520, 1354], [420, 1366], [560, 1480]].map(q => at(q[0], q[1], sheep(0, 0, 1.7))).join('') + hive(1150, 900, '#ffd45e') + hive(1192, 910, '#8fc0e6') + hive(1172, 936, '#f59ab8') + flowers(1130, 960, 12) + flowers(1070, 990, 9) + flowers(820, 940, 9)
    + at(1050, 742, P('M-44 10 L-26 -14 H52 L40 10Z', '#e5575d') + L('M-34 -2 H46 M-10 -14 L-20 10 M18 -14 L12 10', '#fff', 4) + R(-6, -20, 26, 16, '#c79f5a', 3) + L('M-4 -20 Q7 -36 18 -20', '#8d6545', 4) + C(34, -6, 6, '#e5484d') + E(-24, 2, 9, 4, '#f7e0a8'))
    + at(836, 1196, L('M-46 0 L-34 -72 L-22 0 M22 0 L34 -72 L46 0 M-38 -70 H38', '#5b6b7a', 6) + L('M-14 -70 V-22 M-2 -70 V-22 M12 -70 L20 -24 M24 -70 L31 -26', '#8a94a6', 2) + R(-18, -23, 20, 5, '#e5484d', 2) + `<g transform="rotate(10 25 -24)">${R(15, -26, 20, 5, '#4f8fe0', 2)}</g>`)
    + [[40, 1130], [300, 1480], [700, 1480], [1130, 1470], [1010, 1130], [640, 880], [250, 700], [160, 730]].map((q, i) => bush(q[0], q[1], 1.3 + i % 3 * .3)).join('') + [[600, 640], [880, 622], [1060, 610], [80, 700], [360, 1290], [200, 1100], [1000, 1460]].map(q => flowers(q[0], q[1], 9)).join('');
};
// What she can tap: [x, y of the middle, w, h, its name].
const TOWN_SPOTS = [[930, 210, 340, 120, 'Only birds live on this island'], [1330, 390, 200, 60, 'They row very, very fast'], [1760, 260, 300, 120, 'A big ship'], [1520, 520, 130, 80, 'A whale!'], [1960, 575, 150, 60, 'Dolphins'], [800, 505, 170, 50, 'Surfers'], [1240, 575, 130, 40, 'A swim! It is cold.'], [1520, 772, 80, 34, 'A net for fish'], [1440, 765, 80, 44, 'Boxes of fish'], [1700, 765, 60, 44, 'A gull. It wants your fish.'],
  [2262, 780, 200, 190, 'The church'], [125, 960, 230, 80, 'Grapes'], [150, 1350, 220, 140, 'A farm'], [460, 1405, 70, 100, 'He is made of sticks and hay'], [355, 1430, 130, 50, 'Cabbages'], [357, 940, 120, 90, 'Hay'], [480, 1345, 160, 60, 'Sheep'], [1172, 905, 90, 80, 'Bees live here. Buzz!'], [1050, 735, 110, 50, 'Somebody forgot a picnic'], [836, 1160, 110, 80, 'Swings'], [266, 105, 70, 90, 'The bell is up here'], [2080, 1050, 90, 90, 'Drip, drip, drip']];
const SWIM_ART = '<svg viewBox="0 0 330 130"><g stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round"><path d="M292 104 q26 -52 34 -20 q-10 4 -6 20Z" fill="#ff8a4c"/><path d="M210 104 Q218 44 250 44 Q282 44 288 104Z" fill="#35b0a2"/><path d="M118 104 Q126 32 160 32 Q194 32 202 104Z" fill="#35b0a2"/></g><path d="M134 100 q26 -70 52 0 M224 100 q26 -54 50 0" fill="none" stroke="#f7e6a6" stroke-width="7"/><svg x="-6" y="-14" width="124" height="124" viewBox="12 -40 176 200">' + ART.ashui.art + '</svg><path d="M-4 104 H334 V130 H-4Z" fill="#58aecb"/><path d="M4 106 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/></svg>';

const segDist = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return [Math.hypot(x - a[0] - k * dx, y - a[1] - k * dy), a[0] + k * dx, a[1] + k * dy]; };
const BUFF = 30;   // seconds of walking, not of talking or standing still
const freshWalk = () => ({ x: TOWN.start[0], y: TOWN.start[1], got: 0, bmama: 'with', bernie: 'with', hand: {}, said: 0 });
TASKS.walk = (t, reward, done) => {
  const st = $('stage'), mark = h('i', { class: 'walkmark hidden' }); st.append(mark); $('talk').innerHTML = '';
  const live = !S.book, w = live && S.walk ? S.walk : freshWalk(); if (live) S.walk = w;
  const roads = TOWN.roads, keep = () => { w.x = Math.round(w.x); w.y = Math.round(w.y); w.pals = {}; Object.entries(pals).forEach(([id, p]) => { w.pals[id] = [Math.round(p.x), Math.round(p.y), p.safe ? 1 : 0]; }); if (live) save(); };
  const world = h('div', { class: 'tworld', html: townArt() }), view = h('div', { class: 'tview' }, world), hud = h('div', { class: 'thud' }), chips = h('div', { class: 'tchips noruby' }), act = h('button', { class: 'go tact hidden' }), give2 = h('button', { class: 'go tact tgive hidden' }), stick = h('div', { class: 'tstick noruby', 'aria-label': 'Joystick' }, h('i')), box = h('div', { class: 'tbox2 hidden' });
  const el = h('div', { id: 'walk' }, view, hud, chips, stick, act, give2, box); document.body.append(el);
  world.querySelector('.tgate').classList.toggle('open', !!w.open);
  const sprite = (id, x, y, cls = '', size = 1) => { const f = ART[id], s = h('div', { class: 'tman ' + cls, 'data-id': id, 'data-look': '' }, h('span', { class: 'tsh' }), figure(id)); s.style.setProperty('--h', 94 * size + 'px'); put(s, x, y); world.append(s); return s; };
  const put = (s, x, y) => { s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; s.style.zIndex = Math.round(y); };
  const me = sprite('bf', w.x, w.y, 'me'); wear(me, 'helmet armour shield sword');
  const pals = { bmama: { x: w.x + 60, y: w.y + 20, back: 74 }, bernie: { x: w.x - 60, y: w.y + 24, back: 142 } };
  Object.entries(pals).forEach(([id, p]) => { const was = w.pals && w.pals[id]; if (w[id] !== 'with') [p.x, p.y] = w[id]; else if (was) [p.x, p.y] = was; p.el = sprite(id, p.x, p.y); p.safe = !!(was && was[2]); mood(id); });
  function mood(id) { const p = pals[id], off = w[id] !== 'with'; p.el.classList.toggle('swim', off && id === 'bmama'); p.el.classList.toggle('pat', off && id === 'bernie'); }
  TOWN.dogs.forEach(d => sprite(d.id, d.at[0], d.at[1], 'dog', .6));
  const folk = {}; TOWN_TALK.forEach(q => { folk[q.id] = sprite(q.id, q.at[0], q.at[1], 'npc'); }); Object.values(TOWN.shops).forEach(s => sprite(s.who, s.at[0] + 50, s.at[1] - 22, 'npc'));
  if (w.got > 2 || w.got === 2 && w.showed) w.gull = 4;
  const gull = sprite('gary', ...TOWN.gull, 'npc gull', .86); gull.append(h('span', { class: 'tkey noruby', html: GULL.KEY })); gull.classList.toggle('hidden', !(w.got === 2 && w.gull > 0 && w.gull < 4)); gull.classList.toggle('haskey', w.gull !== 4);
  const long = h('button', { class: 'tdragon', 'aria-label': '阿水', html: SWIM_ART, onclick: () => { if (!busy) say('ashui', { zh: '水好舒服！我在這裡等你！', en: 'The water is lovely! I will wait for you here!' }); } }); world.append(long);
  // Tap a thing in the town: its name comes up. The people and the dogs are in front of these.
  TOWN_SPOTS.forEach(q => world.append(h('button', { class: 'tspot', 'aria-label': q[4], style: `left:${q[0] - q[2] / 2}px;top:${q[1] - q[3] / 2}px;width:${q[2]}px;height:${q[3]}px`, onclick: () => {
    world.querySelectorAll('.ttag').forEach(x => x.remove()); pop(700); const t = h('div', { class: 'ttag', style: `left:${q[0]}px;top:${Math.max(70, q[1] - q[3] / 2)}px` }, q[4]); world.append(t); setTimeout(() => t.remove(), 3000);
  } })));
  let shot = null, trail = [[w.x, w.y]], busy = false, vx = 0, vy = 0, keys = {}, joy = null, last = 0, near = null, over = false, walked = 0, waved = 0;
  const ok = (x, y) => (w.open || x > TOWN.gate + 26 || y > 860) && roads.some(q => segDist(x, y, q[0], q[1])[0] < q[2] - 6);
  const coastAt = (x, y) => TOWN.coast.slice(1).map((b, i) => segDist(x, y, TOWN.coast[i], b)).reduce((a, b) => b[0] < a[0] ? b : a);
  const dogAt = (x, y) => TOWN.dogs.map(d => [Math.hypot(x - d.at[0], y - d.at[1]), d.at[0], d.at[1]]).reduce((a, b) => b[0] < a[0] ? b : a);

  /* ─── Talking ─── */
  const shut = () => { box.className = 'tbox2 hidden'; box.innerHTML = ''; busy = false; stopVox(); noTalk(); keys = {}; };
  const open = (who, ...kids) => { busy = true; vx = vy = 0; keys = {}; joy = null; stick.firstChild.style.transform = ''; act.classList.add('hidden'); give2.classList.add('hidden'); box.className = 'tbox2'; box.replaceChildren(faceOf(who), h('div', { class: 'words' }, h('div', { class: 'who' }, CAST[who].n), ...kids.filter(Boolean))); fitTo && 0; };
  const line = (who, x) => x.es ? h('div', { class: 'line tes' }, h('i', {}, x.es + ' '), h('button', { class: 'mini', onclick: () => { talker = who; es(x.es); } }, '🔊')) : x.zh ? h('div', { class: 'line cjk', html: rubyHTML(x.zh) }) : h('div', { class: 'line' }, x);
  const btns = (...b) => h('div', { class: 'btns' }, ...b.map(([t, f, c]) => h('button', { class: c === undefined ? 'go' : c, onclick: f }, t)));
  // Somebody says one thing. Then ▸.
  function say(who, x, then) {
    const mean = x.zh && x.en ? h('div', { class: 'small hidden' }, x.en) : null, hear = x.zh ? h('button', { class: 'mini', onclick: () => { talker = who; zh(x.zh); } }, '🔊') : null;
    open(who, line(who, x), h('div', { class: 'btns' }, hear, mean ? h('button', { class: 'mini', onclick: () => mean.classList.toggle('hidden') }, '💡 English') : null, h('button', { class: 'go nextb', onclick: () => { shut(); if (then) then(); } }, '▸')), mean);
    if (pals[who] && typeof x === 'string') { talker = who; speak(x, 'en-AU', .88); }   // Ama and Bernie always talk out loud
  }
  // Her footsteps, one for every 6 dots, so they stay just as close behind her on a slow tablet.
  const steps = (x, y) => { const l = trail[trail.length - 1], d = Math.hypot(x - l[0], y - l[1]), n = Math.floor(d / 6); for (let i = 1; i <= n; i++) trail.push([l[0] + (x - l[0]) * i * 6 / d, l[1] + (y - l[1]) * i * 6 / d]); if (trail.length > 60) trail = trail.slice(-60); return n; };
  const far = id => Math.hypot(pals[id].x - w.x, pals[id].y - w.y), helper = q => Object.keys(pals).sort((a, b) => far(a) - far(b)).find(id => w[id] === 'with' && far(id) < 320);

  const icon = k => k === 'coffee' ? '☕' : w.dish || '🍤';
  // The cup in their hand. The ring around it goes down as they drink.
  function hold(id, k) { const e = pals[id].el; e.querySelectorAll('.tcup').forEach(x => x.remove()); if (k) { w.cup = w.cup || {}; w.cup[id] = k; e.append(h('span', { class: 'tcup noruby' }, icon(k))); } }
  Object.keys(pals).forEach(id => { if (w.buff && w.buff[id] > 0 && w.cup) hold(id, w.cup[id]); });
  /* Somebody wanders off. Everything stops, and they say so. */
  function wander(id, spot) {
    w[id] = spot; pals[id].safe = false; keep(); mood(id); hudNow(); pop(id === 'bernie' ? 520 : 330);
    say(id, OFF_SAY[id][w.said++ % 3]); box.classList.add('big');
  }
  // She has something for them.
  function lure(id) {
    const k = w.hand.coffee ? 'coffee' : 'tapas'; w.hand[k] = 0; w[id] = 'with'; pals[id].safe = true; (w.buff = w.buff || {})[id] = BUFF; hold(id, k); mood(id); hudNow(); keep(); say(id, BACK_SAY[k][id]);
  }

  /* ─── The two shops. Coffee: in English. Tapas: in Chinese. No coins? Then it is free. ─── */
  function shop(k) {
    const what = k === 'cafe' ? 'coffee' : 'tapas', price = 2, poor = S.coins < price, who = TOWN.shops[k].who;
    if (w.hand[what]) return say(who, k === 'cafe' ? 'You have one cup in your hand. Take it to a friend! It will get cold.' : { zh: '你手上還有！快拿給朋友吃！', en: 'You still have some! Quick, take it to your friend!' });
    const give = () => { if (!poor && live) spend(price, k === 'cafe' ? 'A coffee in Bermeo' : 'Tapas in Bermeo'); w.hand[what] = 1; hudNow(); keep(); say(who, k === 'cafe' ? 'Here you go. It is very hot. Mind your wings!' : { zh: '拿去！小心，很燙！', en: 'Here you go! Careful, it is hot!' }); };
    const cost = h('span', { class: 'noruby tprice' }, poor || !live ? '🆓' : '−' + price + ' 🪙');
    if (k === 'cafe') return open(who, line(who, poor ? 'Hello! No coins? This one is free. You have had a hard day.' : 'Hello! I am from London. One coffee?'), h('div', { class: 'btns' }, h('button', { onclick: shut }, 'No, thank you'), h('button', { class: 'go', 'data-buy': 1, onclick: give }, 'Yes, please! ', cost)));
    const menu = shuffle([['蝦子', '🍤'], ['魚', '🐟'], ['蛋', '🍳']]), want = pick3(menu);
    open(who, line(who, { zh: '你好！我會說中文！你的朋友想吃' + want[0] + '。哪一個是' + want[0] + '？' }), h('div', { class: 'btns tmenu noruby' }, ...menu.map(m => h('button', { 'data-buy': m === want ? 1 : null, onclick: e => { if (m === want) { w.dish = m[1]; return give(); } e.currentTarget.classList.add('nope'); } }, m[1])), cost), h('div', { class: 'btns' }, h('button', { class: 'mini', onclick: shut }, '✕')));
    box.querySelectorAll('[data-buy=null]').forEach(b => b.removeAttribute('data-buy'));
  }
  const pick3 = l => l[(w.said + l.length) % 3];

  /* ─── Long talks in Spanish ───
     One thing at a time: they talk (bubble on the left), then Ama or Bernie says it in English (on the right, always out loud, free), then what she can say. */
  let turn = 0;
  const bub = (who, right, kids) => h('div', { class: 'tsay' + (right ? ' r' : '') }, faceOf(who), h('div', { class: 'tbub' }, h('div', { class: 'who' }, CAST[who].n), ...kids));
  const again = f => h('button', { class: 'mini tagain', onclick: f, 'aria-label': 'Say it again' }, '🔊');
  function panel(cls, ...kids) { busy = true; vx = vy = 0; keys = {}; joy = null; stick.firstChild.style.transform = ''; act.classList.add('hidden'); give2.classList.add('hidden'); box.className = 'tbox2 big talks ' + cls; box.replaceChildren(h('div', { class: 'words' }, ...kids.filter(Boolean))); fitBox(); }
  const vox = (who, t, lang, end) => { talker = who; speak(t, lang, .88, null, end); };
  const spanish = (q, t, end) => vox(q.id, t, 'es-ES', end), english = (id, t) => vox(id, t, 'en-AU');
  // What q says in Spanish, and then what it means. then: ▸ (nothing: the end of the talk). extra: more under it.
  function tell(q, t, mean, id, then, extra = [], thanks = false) {
    const me = ++turn, next = h('button', { class: 'go nextb', onclick: () => step2() }, '▸'), bye = then && !thanks ? h('button', { class: 'mini', onclick: () => { turn++; shut(); } }, 'Bye! 👋') : null, left = bub(q.id, false, [h('div', { class: 'line tes' }, h('i', {}, t + ' '), again(() => spanish(q, t, after)))]);
    let on = 1; const last = () => { turn++; if (then) then(); else shut(); };
    const after = () => setTimeout(step2, 350);
    const step2 = () => {
      if (me !== turn || on > 1) return; on = 2; next.onclick = null;
      if (!id && then) return noSpanish(q, t);   // he asked her something
      const go = h('button', { class: 'go nextb', onclick: thanks ? () => { go.disabled = true; turn++; mySpanish(['gracias'], () => { if (go.isConnected) then(); }); } : last }, thanks ? '¡Gracias!' : '▸');
      panel('', left, id ? bub(id, true, [h('div', { class: 'line' }, mean + ' ', again(() => english(id, mean)))]) : bub('bf', true, [h('div', { class: 'line' }, 'I do not know what that means! Where are Ama and Bernie?')]), ...extra, h('div', { class: 'btns' }, bye, go));
      if (id) english(id, mean); else { stopVox(); noTalk(); }
    };
    panel('', left, h('div', { class: 'btns' }, bye, next)); spanish(q, t, after);
  }
  // Nobody is there to help. She can only say sorry, in English. He says it again, but LOUDER. Then she has to go and get somebody.
  function noSpanish(q, t) {
    turn++; const away = ['bmama', 'bernie'].filter(id => w[id] !== 'with').map(id => id === 'bernie' ? 'Bernie' : 'Ama'), fb = h('div', { class: 'tback' }), said = h('i', {}, t + ' '), he = q.id === 'maite' ? 'She' : 'He';
    const leave = h('button', { class: 'choice', 'data-ok': 'go', onclick: () => { shut(); w.mute = 1; keep(); hudNow(); } }, 'Wait here! I will get ' + (away.join(' or ') || 'Ama') + '.');
    const sorry = h('button', { class: 'choice', 'data-ok': 0, onclick: () => { sorry.disabled = true; said.textContent = t.toUpperCase() + ' '; fb.textContent = he + ' says it all again. But LOUDER.'; fitBox(); talker = q.id; speak(t, 'es-ES', .6); } }, 'Sorry! I do not speak Spanish.');
    stopVox(); noTalk(); panel('', bub(q.id, false, [h('div', { class: 'line tes' }, said, again(() => spanish(q, t)))]), bub('bf', true, [h('div', { class: 'line' }, 'I do not know what that means!')]), h('div', { class: 'btns tmine' }, sorry, leave), fb);
  }
  const heard = id => { if (id) { w.heard = w.got; hudNow(); } };
  function talk(q) {
    const i = TOWN_TALK.indexOf(q), id = helper(q);
    if (w.fed && w.fed[q.id] > 2) return say(q.id, { es: '¡Basta! Ahora no.' }, null);
    if (q.id === 'maite' && w.gull === 2) return quick(q, id, o => { shut(); if (o.ids[0] === 'si') { w.gull = 3; w.seek = 0; pop(880); } keep(); hudNow(); });
    if (q.id === 'maite' && w.gull === 3) return tell(q, '¡Buena suerte!', 'She said good luck!', id);
    if (q.id === 'inaki' && gullOn()) return tell(q, 'La puerta está cerrada. No hay llave, no hay puente.', 'He said the gate is locked. No key, no bridge.', id);
    if (i < w.got) {   // she has been here before: the clue again, for as long as she needs it
      if (i === w.got - 1 && i < 2) { heard(id); return tell(q, q.ok, q.oken, id); }
      return i === 2 ? tell(q, w.open ? '¡Buena suerte!' : '¡Pesa mucho! ¡Empujad las tres!', w.open ? 'He said good luck!' : 'He said it\'s very heavy. All three of us have to push!', id) : tell(q, '¡Buena suerte!', i ? 'She said good luck!' : 'He said good luck!', id);
    }
    if (i > w.got) return i === 2 ? tell(q, 'La puerta está cerrada. No hay llave, no hay puente.', 'He said the gate is locked. No key, no bridge.', id) : tell(q, '¡Hola! ¿Quieres una lata de pescado?', 'She said hello. She wants to know if you would like a tin of fish.', id);
    const ask = () => tell(q, q.es, q.en, id, () => answers(q, id));
    q.id === 'inaki' && !w.showed ? quick(q, id, () => { w.showed = 1; keep(); ask(); }) : ask();
  }
  /* ─── Gary the gull ─── */
  const gullOn = () => w.got === 2 && w.gull > 0 && w.gull < 4, both = () => ['bmama', 'bernie'].every(id => w[id] === 'with' && far(id) < 260);
  const film = { el, view, world, me, w, shot: q => { shot = q; } };   // for gull.js
  function steal() {
    busy = true; vx = vy = 0; joy = null; act.classList.add('hidden'); give2.classList.add('hidden'); w.gull = 1; w.key = 0; w.seek = 0; keep();
    GULL.steal(film, TOWN.gull, () => gull.classList.remove('hidden')).then(ok => { if (!ok) return; gull.classList.remove('hidden'); hudNow(); say('bf', 'HEY! That bird has our KEY!', () => { wear(me, 'helmet armour shield sword'); hudNow(); }); });
  }
  function talkGull() {
    if (w.gull === 1) return say('gary', 'MINE!', () => say('bf', 'GARY? You live in MELBOURNE!', () => say('gary', 'I came for the fish. No fish, no key.', () => { w.gull = 2; w.seek = 0; keep(); hudNow(); })));
    if (w.gull === 2) return say('gary', 'No fish, no key.');
    if (!both()) return say('gary', w.stuck ? 'Still shut. MINE! But shut.' : 'MINE! ... How do I get in? I have no hands.', () => { if (w.stuck) return; w.stuck = 1; keep(); say('bf', 'The lid is stuck! Ama can hold it. Bernie can pull.', hudNow); });
    w.stuck = 1; openTin();
  }
  // Ama holds the tin, Bernie pulls, and she helps: pull the ring across, or tap it three times.
  function openTin() {
    // They put their cups down to do it. So then they need another one: the sea is right there.
    ['bmama', 'bernie'].forEach(id => { if (w.buff) w.buff[id] = 0; hold(id); });
    let p = 0, from = null, off = false; const ring = h('button', { class: 'tring', 'aria-label': 'Pull the ring' }), tin = h('div', { class: 'ttin noruby' }, h('div', { class: 'tfish' }, '🐟'), h('div', { class: 'tlid' }), ring), next = h('div', { class: 'btns' });
    const set = v => { if (off) return; p = Math.max(p, Math.min(1, v)); tin.style.setProperty('--p', p.toFixed(3)); if (p >= 1) { off = true; tin.classList.add('open'); pop(880); setTimeout(() => pop(1180), 120); next.replaceChildren(h('button', { class: 'go nextb', onclick: () => { shut(); fed(); } }, '▸')); } };
    let moved = false; ring.onpointerdown = e => { from = [e.clientX, p]; moved = false; try { ring.setPointerCapture(e.pointerId); } catch (x) {} };
    ring.onpointermove = e => { if (!from) return; const dx = e.clientX - from[0]; if (Math.abs(dx) > 8) moved = true; if (moved) set(from[1] + dx / (tin.clientWidth * .62)); }; ring.onpointerup = ring.onpointercancel = () => { from = null; };
    ring.onclick = () => { if (moved) { moved = false; return; } pop(400 + p * 300); set(p + .34); };
    panel('tintalk', h('div', { class: 'line' }, 'They put down the snacks. Ama holds the tin. Bernie pulls. Help her!'), h('div', { class: 'tpull' }, faceOf('bmama'), tin, faceOf('bernie')), h('div', { class: 'small' }, 'Pull the ring all the way across.'), next);
  }
  function fed() {
    say('gary', 'That is a very small fish. ... MINE!', async () => {
      busy = true; w.gull = 4; w.key = 1; w.seek = 0; Object.values(pals).forEach(x => { x.safe = false; }); keep(); gull.classList.remove('haskey'); await GULL.toss(film, TOWN.gull); hudNow(); if (!el.isConnected) return;
      say('bf', 'I got the key! Quick, before he wants the chips!', () => { busy = true; GULL.leave(film, TOWN.gull, () => gull.classList.add('hidden')).then(() => { busy = false; hudNow(); }); });
    });
  }
  /* Her own three bits of Spanish: sí, gracias, no gracias. In her voice, if she has recorded them (MY_LINES). */
  function mySpanish(ids, then) {
    const id = ids[0]; if (!id) return then(); let went = false; const go = () => { if (!went) { went = true; mySpanish(ids.slice(1), then); } };
    if (window.__fast) return go(); setTimeout(go, 3500); talker = 'bf';
    ((S.myVoice || {})[id] ? myDB.get(id) : Promise.resolve(null)).then(b => b ? myPlay(b, 1, go) : speak(MY_LINES[id].t, 'es-ES', .88, null, go));
  }
  const SHORT_ES = {
    maite: { es: '¿Quieres una lata de pescado?', en: 'She wants to know if you would like a tin of fish.', a: [
      { t: '¡Sí! ¡Gracias!', ids: ['si', 'gracias'], sees: 'There is a very small fish in it. It looks cross.' }, { t: 'No, gracias.', ids: ['nogracias'], sees: 'So Miren eats it.' }] },
    inaki: { es: '¿Tienes la llave?', en: 'He wants to know if you have the key.', a: [
      { t: '¡Sí!', ids: ['si'] }, { t: 'No, gracias.', ids: ['nogracias'], no: 'He looks at the big key in her hand.' }, { t: '¡Gracias!', ids: ['gracias'], no: 'He waits.' }] }
  };
  // One small question, and she says the answer herself. No English on the buttons: these are the words she has.
  function quick(q, id, then) {
    if (!id) return tell(q, SHORT_ES[q.id].es, '', null, () => {});
    const k = SHORT_ES[q.id], fb = h('div', { class: 'tback' }), left = [bub(q.id, false, [h('div', { class: 'line tes' }, h('i', {}, k.es + ' '), again(() => spanish(q, k.es)))]), bub(id, true, [h('div', { class: 'line' }, k.en + ' ', again(() => english(id, k.en)))])];
    const me = ++turn, list = h('div', { class: 'btns tmine' }, ...k.a.map(o => h('button', { class: 'choice', 'data-ok': o.no ? 0 : 1, onclick: e => {
      turn++; if (o.no) { e.currentTarget.disabled = true; fb.textContent = o.no; return mySpanish(o.ids, () => {}); }
      list.querySelectorAll('button').forEach(b => { b.disabled = true; });
      mySpanish(o.ids, () => { if (!el.isConnected || !list.isConnected) return; if (!o.sees) return then(o); fb.textContent = o.sees; list.replaceChildren(h('button', { class: 'go nextb', onclick: () => then(o) }, '▸')); });
    } }, o.t)));
    panel('', ...left, list, fb); spanish(q, k.es, () => { if (me === turn) setTimeout(() => me === turn && english(id, k.en), 350); });
  }
  function answers(q, id) {
    const fb = h('div', { class: 'tback' }), mind = h('div', { class: 'tthink hidden' }, ...(q.think ? [h('span', { class: 'noruby' }, '💭 ' + q.think[1]), faceOf(q.think[0]), h('span', {}, q.think[2])] : [])), think = () => { mind.classList.remove('hidden'); fitBox(); };
    const list = h('div', { class: 'tlist' }, ...shuffle(q.a).map(o => h('button', { class: 'choice', 'data-ok': o === q.a[0] ? 1 : 0, onclick: e => {
      if (o === q.a[0]) return right(q, id);
      e.currentTarget.disabled = true; w.fed = w.fed || {}; const n = w.fed[q.id] = (w.fed[q.id] || 0) + 1; keep(); talker = q.id; wear(folk[q.id], n > 1 ? 'cross' : 'shocked');
      if (n > 2) { say(q.id, { es: '¡Basta! ¡Adiós!' }, () => { hudNow(); }); box.querySelector('.words .line').after(h('div', { class: 'small' }, q.id === 'maite' ? 'She is cross. She turns away.' : 'He is cross. He turns away.')); folk[q.id].classList.add('away2'); return; }
      fb.replaceChildren(h('i', {}, o.back), h('span', {}, ' ' + o.ben)); es(o.back); if (q.think) think(); fitBox();
    } }, h('b', { class: 'tpic noruby' }, o.pic), h('span', {}, h('span', { class: 'ten' }, o.en), h('i', {}, o.es)))));
    panel('ans', bub('bf', false, [h('div', { class: 'line' }, 'What will I say?'), h('div', { class: 'tagains' }, h('button', { class: 'mini', onclick: () => spanish(q, q.es) }, '🔊 ' + CAST[q.id].n), h('button', { class: 'mini', onclick: () => english(id, q.en) }, '🔊 ' + (id === 'bernie' ? 'Bernie' : 'Ama')), q.think ? h('button', { class: 'mini', onclick: think }, '💭 What did ' + CAST[q.think[0]].n + ' say?') : null, h('button', { class: 'mini', onclick: shut }, 'Bye! 👋'))]), mind, list, fb);
  }
  function right(q, id) {
    w.got++; if (w.fed) delete w.fed[q.id]; wear(folk[q.id], 'laugh'); pop(880); setTimeout(() => pop(1180), 120); if (q.give) w.key = 1; if (w.got > 2) w.key = 0; w.seek = 0; w.heard = w.got;
    track('en:reply', true, q.a[0].en); const g = live ? pay('talk:' + q.id, 6, 'Talked to ' + CAST[q.id].n) : 0; keep(); hudNow();
    // She says thank you for the clue.
    tell(q, q.ok, q.oken, id, shut, [h('div', { class: 'tsees' }, q.sees, ' ', h('span', { class: 'noruby tcoin', html: plusCoins(g) }))], true);
  }
  const fitBox = () => { box.style.fontSize = ''; for (let k = 100; k > 55 && box.scrollHeight > box.clientHeight + 2; k -= 5) box.style.fontSize = k + '%'; };

  // The ❗ comes when she has looked for a while. First she can use the clue.
  const SEEK = 20, lost = () => !w.got || (w.seek || 0) > SEEK;
  /* ─── What to do now, and what is in her hands ─── */
  function hudNow() {
    const q = TOWN_TALK[w.got], gone = ['bmama', 'bernie'].filter(id => w[id] !== 'with'), cross = q && w.fed && w.fed[q.id] > 2;
    const lone = w.mute && gone.length > 1; if (!lone) w.mute = 0;
    const bird = gullOn() && [0, 'A bird took the key! It went to the sea.', 'Gary wants fish. Who sells fish in tins?', w.stuck ? 'The lid is stuck! ' + (gone.length ? 'Get ' + gone.map(id => id === 'bernie' ? 'Bernie' : 'Ama').join(' AND ') + '!' : 'Take Ama AND Bernie to Gary!') : 'Take the tin to Gary!'][w.gull];
    hud.replaceChildren(h('span', { class: 'tgoal' }, lone ? 'Get Ama or Bernie! They speak Spanish.' : bird ? bird : cross ? 'He needs a rest from you. Go for a little walk!'.replace('He', q.id === 'maite' ? 'She' : 'He') : q ? w.got && w.heard !== w.got ? 'What did ' + CAST[TOWN_TALK[w.got - 1].id].n + ' say? Ask Ama or Bernie!' : q.goal : w.open ? 'Go over the bridge!' : 'The gate is too heavy! ' + (gone.length ? 'Get ' + gone.map(id => id === 'bernie' ? 'Bernie' : 'Ama').join(' AND ') + '!' : 'Push!')), ...['coffee', 'tapas'].filter(k => w.hand[k]).map(k => h('span', { class: 'thand noruby' }, icon(k))), ...(w.gull === 3 ? [h('span', { class: 'thand noruby' }, '🥫')] : []), ...(w.key ? [h('span', { class: 'thand noruby' }, '🗝️')] : []));
    TOWN_TALK.forEach((x, i) => { folk[x.id].classList.toggle('want', gullOn() ? w.gull === 2 && x.id === 'maite' && lost() : i === w.got && lost()); });
  }
  // Little faces on the edge of the picture: that way.
  const chip = {}, chipAt = []; function edge(id, on, x, y, face) {
    let c = chip[id]; if (!on) { if (c) c.classList.add('hidden'); return; }
    if (!c) { c = chip[id] = h('span', { class: 'tchip' }, h('i', {}, '➤'), face()); chips.append(c); }
    const sx = (x - cam[0]) * z, sy = (y - cam[1]) * z, W = view.clientWidth, H = view.clientHeight, out = sx < 20 || sy < 40 || sx > W - 20 || sy > H + 20; c.classList.toggle('hidden', !out); if (!out) return;
    const m = 44, px = Math.max(m, Math.min(W - m, sx)), py0 = Math.max(m + 56, Math.min(H - m, sy)), foot = H - (document.documentElement.classList.contains('phone') ? 300 : 240);
    let py = py0 > foot && (px < 270 || px > W - 330) ? foot : py0; for (let i = 0; i < 4 && chipAt.some(a => Math.hypot(a[0] - px, a[1] - py) < 70); i++) py += py0 < H / 2 ? 72 : -72; chipAt.push([px, py]); c.style.transform = `translate(${px - 30}px, ${py - 30}px)`; c.firstChild.style.transform = `rotate(${Math.atan2(sy - py, sx - px)}rad) translateX(36px)`;
  }

  /* ─── Every frame ─── */
  let cam = [0, 0], z = 1, eye = null, zoom = 1;   // eye: the middle of the picture
  const camera = snap => {
    const W = view.clientWidth, H = view.clientHeight, k = snap ? 1 : shot ? .1 : .14; zoom += ((shot ? shot.z : 1) - zoom) * (snap ? 1 : .07); if (Math.abs(zoom - 1) < .002 && !shot) zoom = 1; z = Math.max(H / 640, W / 1250, W / TOWN.W, H / TOWN.H) * zoom;
    const vw = W / z, vh = H / z, to = shot ? [shot.x, shot.y] : [w.x, w.y - vh * .06], fit = (v, half, all) => Math.max(half, Math.min(all - half, v)); to[0] = fit(to[0], vw / 2, TOWN.W); to[1] = fit(to[1], vh / 2, TOWN.H); eye = eye && !snap ? [eye[0] + (to[0] - eye[0]) * k, eye[1] + (to[1] - eye[1]) * k] : to;
    cam = [fit(eye[0], vw / 2, TOWN.W) - vw / 2, fit(eye[1], vh / 2, TOWN.H) - vh / 2]; world.style.transform = `scale(${z}) translate(${-cam[0]}px, ${-cam[1]}px)`;
  };
  const moveMe = (dx, dy) => { let go = 0; if (ok(w.x + dx, w.y + dy)) { w.x += dx; w.y += dy; go = 1; } else if (Math.abs(dx) > .01 && ok(w.x + dx, w.y)) { w.x += dx; go = 1; } else if (Math.abs(dy) > .01 && ok(w.x, w.y + dy)) { w.y += dy; go = 1; } else for (const a of [.6, -.6, 1.1, -1.1]) { const X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a); if (ok(w.x + X * .7, w.y + Y * .7)) { w.x += X * .7; w.y += Y * .7; go = 1; break; } } return go; };
  const close = () => { if (gullOn() && Math.hypot(w.x - TOWN.gull[0], w.y - TOWN.gull[1]) < 125) return { t: w.gull === 3 ? '🥫 Give it to Gary' : '💬 Talk', f: talkGull }; for (const q of TOWN_TALK) if (Math.hypot(w.x - q.at[0], w.y - q.at[1]) < 92) return { t: '💬 Talk', f: () => talk(q), q }; for (const [k, s] of Object.entries(TOWN.shops)) if (Math.hypot(w.x - s.at[0], w.y - s.at[1]) < 80) return { t: s.icon + ' Go in', f: () => shop(k) }; return null; };
  function step(dt, now) {
    const kx = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), ky = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
    let dx = joy ? joy[0] : kx, dy = joy ? joy[1] : ky; const n = Math.hypot(dx, dy); if (n > 1) { dx /= n; dy /= n; }
    if (busy) dx = dy = 0; const sp = 250 * dt, go = (dx || dy) && moveMe(dx * sp, dy * sp); me.classList.toggle('walking', !!go); if (dx) me.classList.toggle('left', dx < 0);
    if (go) { const was = lost(); w.seek = (w.seek || 0) + dt; if (lost() !== was) hudNow(); put(me, w.x, w.y); if (steps(w.x, w.y)) { walked++; if (walked % 40 === 0) keep(); } }
    Object.entries(pals).forEach(([id, p]) => {
      let to; if (w[id] === 'with') { const k = trail[Math.max(0, trail.length - 1 - Math.round(p.back / 6))]; to = trail.length * 6 > p.back ? k : null; } else to = w[id];
      if (to) { const d = Math.hypot(to[0] - p.x, to[1] - p.y), v = Math.min(d, (w[id] === 'with' ? Math.max(260, d * 2.4) : 420) * dt); if (d > 3) { if (Math.abs(to[0] - p.x) > 4) p.el.classList.toggle('left', to[0] < p.x); p.x += (to[0] - p.x) / d * v; p.y += (to[1] - p.y) / d * v; put(p.el, p.x, p.y); } p.el.classList.toggle('walking', d > 4 && !p.el.classList.contains('swim')); }
      const buff = w.buff && w.buff[id] || 0;
      if (buff > 0 && !busy) { w.buff[id] = Math.max(0, buff - (go ? dt : 0)); const c = p.el.querySelector('.tcup'); if (c) c.style.setProperty('--left', w.buff[id] / BUFF * 360 + 'deg'); p.safe = true; if (!w.buff[id]) hold(id); return; }
      if (busy || over || w.open) return;   // past the gate: the story tells the rest
      if (w[id] === 'with') {
        const at = id === 'bernie' ? dogAt(p.x, p.y) : coastAt(p.x, p.y), R = id === 'bernie' ? 118 : 130;
        if (at[0] > R + 40) p.safe = false; else if (at[0] < R && !p.safe) { const dirx = at[1] - p.x, diry = at[2] - p.y, k = Math.hypot(dirx, diry) || 1; wander(id, id === 'bernie' ? [at[1] + (p.x < at[1] ? -46 : 46), at[2] + 4] : [at[1] + dirx / k * 50, at[2] + diry / k * 50]); }
      } else if (Math.hypot(w.x - w[id][0], w.y - w[id][1]) < 150 && now - waved > 9000 && !(w.hand.coffee || w.hand.tapas) && p.far) { waved = now; p.far = false; say(id, id === 'bernie' ? 'Not now, Butterfly. Look at this DOG! ... But I would stop for a coffee.' : 'Come in! The water is lovely! ... But I would get out for tapas.'); }
      if (w[id] !== 'with' && Math.hypot(w.x - w[id][0], w.y - w[id][1]) > 260) p.far = true;
    });
    if (w.fed) Object.keys(w.fed).forEach(id => { const q = TOWN_TALK.find(x => x.id === id); if (w.fed[id] > 2 && Math.hypot(w.x - q.at[0], w.y - q.at[1]) > 360) { delete w.fed[id]; wear(folk[id], ''); folk[id].classList.remove('away2'); hudNow(); } });
    const a = now / 9000, lx = 1000 + Math.cos(a) * 520, ly = 300 + Math.sin(a * 2) * 90; long.style.transform = `translate(${lx}px, ${ly}px) scaleX(${Math.sin(a) > 0 ? 1 : -1})`;
    const held = w.hand.coffee ? '☕' : w.hand.tapas ? icon('tapas') : '', off = held && !busy && Object.keys(pals).find(id => w[id] !== 'with' && Math.hypot(w.x - w[id][0], w.y - w[id][1]) < 175);
    give2.classList.toggle('hidden', !off); if (off) { give2.dataset.to = off; give2.textContent = held + ' Give it to ' + (off === 'bernie' ? 'Bernie' : 'Ama'); }
    if (!busy) { near = close(); act.classList.toggle('hidden', !near); if (near && act.textContent !== near.t) act.textContent = near.t; }
    camera(); const q = TOWN_TALK[w.got], T = gullOn() ? TOWN_TALK[1].at : q ? q.at : w.open ? TOWN.end : [590, 800], none = !w.hand.coffee && !w.hand.tapas && (w.bmama !== 'with' || w.bernie !== 'with');
    chipAt.length = 0; edge('gull', gullOn() && w.gull !== 2, TOWN.gull[0], TOWN.gull[1] - 40, () => faceOf('gary')); edge('goal', q ? lost() && !(gullOn() && w.gull !== 2) : w.open || (w.bmama === 'with' && w.bernie === 'with'), T[0], T[1] - 60, () => h('b', {}, '❗')); edge('bmama', w.bmama !== 'with', pals.bmama.x, pals.bmama.y - 50, () => faceOf('bmama')); edge('bernie', w.bernie !== 'with', pals.bernie.x, pals.bernie.y - 50, () => faceOf('bernie')); edge('cafe', none, TOWN.shops.cafe.at[0], TOWN.shops.cafe.at[1] - 60, () => h('b', {}, '☕')); edge('tapas', none, TOWN.shops.tapas.at[0], TOWN.shops.tapas.at[1] - 60, () => h('b', {}, '🍤'));
    if (!over && !busy && w.got === 2 && w.key && !w.gull && Math.hypot(w.x - TOWN_TALK[1].at[0], w.y - TOWN_TALK[1].at[1]) > 150) steal();
    if (!over && !busy && w.got > 2 && !w.open && Math.hypot(w.x - 575, w.y - 800) < 130 && ['bmama', 'bernie'].every(id => w[id] === 'with' && far(id) < 240)) {
      w.open = 1; keep(); world.querySelector('.tgate').classList.add('open'); pop(300); setTimeout(() => pop(880), 200); hudNow(); say('bf', 'One, two, three... PUSH! It is open!');
    }
    if (!over && w.open && Math.hypot(w.x - TOWN.end[0], w.y - TOWN.end[1]) < 60) finish();
  }
  const bye = () => { removeEventListener('keydown', kd); removeEventListener('keyup', ku); el.remove(); window.__walk = null; };
  function finish() { if (over) return; over = true; if (live) delete S.walk; save(); bye(); done(true); }
  const typing = e => /^(INPUT|TEXTAREA)$/.test(e.target.tagName), panelUp = () => !$('panel').classList.contains('hidden');
  const kd = e => { if (typing(e) || panelUp()) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (/^(Arrow|[wasd]$)/.test(k)) { keys[k] = 1; e.preventDefault(); el.classList.add('keys'); } else if ((k === 'Enter' || k === ' ') && !e.repeat) { if (!busy && near) { e.preventDefault(); near.f(); } else if (!busy && !give2.classList.contains('hidden')) { e.preventDefault(); give2.click(); } else if (busy && document.activeElement && document.activeElement.tagName !== 'BUTTON') { const n = box.querySelector('.nextb'); if (n) { e.preventDefault(); n.click(); } } } }, ku = e => { delete keys[e.key.length === 1 ? e.key.toLowerCase() : e.key]; };
  addEventListener('keydown', kd); addEventListener('keyup', ku); give2.onclick = () => { if (!busy && w[give2.dataset.to] !== 'with') lure(give2.dataset.to); }; act.onclick = () => { if (near && !busy) near.f(); };
  const pull = e => { const r = stick.getBoundingClientRect(), m = r.width / 2, x = (e.clientX - r.left - m) / (m * .7), y = (e.clientY - r.top - m) / (m * .7), n = Math.max(1, Math.hypot(x, y)); joy = busy || Math.hypot(x, y) < .16 ? [0, 0] : [x / n, y / n]; stick.firstChild.style.transform = `translate(${x / n * 34}%, ${y / n * 34}%)`; };
  stick.onpointerdown = e => { e.preventDefault(); try { stick.setPointerCapture(e.pointerId); } catch (x) {} pull(e); }; stick.onpointermove = e => { if (joy) pull(e); }; stick.onpointerup = stick.onpointercancel = () => { joy = null; stick.firstChild.style.transform = ''; };
  const frame = now => { if (!el.isConnected) return; if (!mark.isConnected) return bye(); const top = $('top').getBoundingClientRect().bottom; if (el.dataset.t !== String(Math.round(top))) { el.dataset.t = String(Math.round(top)); el.style.top = top + 4 + 'px'; } const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; if (!panelUp()) step(dt, now); requestAnimationFrame(frame); };
  hudNow(); el.style.top = $('top').getBoundingClientRect().bottom + 4 + 'px'; camera(true); requestAnimationFrame(frame);
  window.__walk = { w, pals, gull: talkGull, solve: () => { w.got = 3; w.open = 1; finish(); }, to: (x, y) => { w.x = x; w.y = y; trail = [[x, y]]; put(me, x, y); }, step, tick: (x, y, dt, now) => { w.x = x; w.y = y; steps(x, y); step(dt, now); }, busy: () => busy, shop, talk: id => talk(TOWN_TALK.find(q => q.id === id)), ok, box };
};
