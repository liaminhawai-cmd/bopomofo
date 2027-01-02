/* Hiding animals. Two sorts:
   - under something (LIDS): a bucket, a box, a pot. Now and then the right one lets a bit of the animal show. She lifts it up, then taps the animal. The others are empty.
   - on a cloth with a pattern (CLOTHS): one of the shapes is alive.
   They stand on the ground behind the people, where there is room (gaps). No room: nothing hides, or the sticker sits up on its branch, in the leaves (PERCH in play.js).
   What hides: this scene's own sticker (stickerFor), or an animal from HIDERS. Big enough to tap: the hard part is to see it. */
const HIDERS = { hills: ['🐇', '🐌', '🐸'], beach: ['🦀'], city: ['🐈', '🐕'], indoor: ['🐭'], temple: ['🐈'], night: ['🐈‍⬛', '🐭'], rain: ['🐸', '🐌'] };
/* Each place has its own things to hide under (of), drawn like the background: no black lines, light on the left, a shadow on the ground. Feet at y = 110. */
const LIDS = (() => {
  const { R, C, E, P, L, many, box, tone } = PLACE_KIT, light = (x, y, w, hh, r = 4) => R(x, y, w, hh, '#fff', r, 'opacity=".28"');
  const crate = (c, top = '') => top + box(10, 110, 88, 62, 12, c) + many(3, i => R(12, 51 + i * 20, 84, 16, tone(c, i % 2 ? .1 : .18), 2)) + R(12, 48, 9, 62, tone(c, -.16)) + R(87, 48, 9, 62, tone(c, -.16));
  const pot = (c, plant) => plant + P('M30 72 H90 L82 110 H38Z', c) + R(25, 64, 70, 13, tone(c, .16), 4) + P('M74 77 H89 L82 110 H72Z', tone(c, -.18)) + light(38, 80, 7, 24);
  const leaves = (c, n = 7) => many(n, i => { const a = (-160 + i * 140 / (n - 1)) * Math.PI / 180, x = 60 + Math.cos(a) * 34, y = 58 + Math.sin(a) * 44; return P(`M60 66 Q${(x + 60) / 2 - 9} ${(y + 60) / 2} ${x} ${y} Q${(x + 60) / 2 + 9} ${(y + 66) / 2} 60 66Z`, tone(c, i % 2 ? -.12 : .1)); });
  const caseOf = c => R(44, 14, 5, 24, '#8a94a6') + R(71, 14, 5, 24, '#8a94a6') + R(42, 10, 36, 8, '#5b6470', 4) + box(22, 106, 70, 74, 10, c) + many(4, i => R(30 + i * 15, 38, 5, 62, tone(c, -.14), 2)) + light(26, 38, 5, 62) + C(34, 108, 5, '#4a4552') + C(82, 108, 5, '#4a4552');
  const sack = (c, mark) => P('M24 108 Q8 70 34 40 L40 26 Q60 34 80 26 L86 40 Q112 70 96 108 Q60 114 24 108Z', c) + P('M74 38 Q112 70 96 108 Q86 111 76 111 Q92 76 74 38Z', tone(c, -.16)) + L('M36 40 Q60 48 84 40', tone(c, -.3), 5) + mark;
  const art = {
    bush: E(60, 88, 54, 24, '#4f9450') + many(5, i => C(18 + i * 21, 84 - [4, 20, 28, 18, 2][i], 24, tone('#5fa85a', i % 2 ? .08 : -.04))) + many(6, i => C(20 + i * 16, 70 - (i * 17) % 24, 8, '#86c46f', 'opacity=".75"')) + R(8, 96, 104, 14, '#4f9450', 7),
    rock: P('M8 110 Q4 66 38 52 Q66 34 92 58 Q118 78 112 110Z', '#a9a7a0') + P('M92 58 Q118 78 112 110 H78 Q100 88 92 58Z', '#8b8a86') + P('M24 74 Q40 54 62 54 Q50 66 34 80Z', '#c8c6bd') + P('M8 110 Q14 92 26 102 Q34 90 44 104 Q52 96 58 110Z', '#6fb05c'),
    hay: box(8, 110, 92, 60, 14, '#e2b955') + many(16, i => L(`M${14 + (i * 23) % 80} ${56 + (i * 13) % 50} l${8 + i % 3 * 4} ${i % 2 ? 3 : -3}`, i % 3 ? '#c99a3a' : '#f2d27e', 3)) + R(30, 50, 5, 60, '#b9743d') + R(72, 50, 5, 60, '#b9743d'),
    bucket: L('M22 42 Q60 -6 98 42', '#9aa7b3', 4) + P('M18 42 H102 L92 110 H28Z', '#8fb4cc') + P('M80 42 H102 L92 110 H78Z', '#7397b0') + E(60, 42, 42, 9, '#a9cadd') + E(60, 44, 34, 6, '#587a92') + light(32, 56, 8, 44),
    apples: crate('#c9955c', many(5, i => C(24 + i * 17, 46 - (i % 2) * 7, 12, i % 3 === 1 ? '#8fbf5a' : '#d8534a') + C(20 + i * 17, 41 - (i % 2) * 7, 3.4, '#fff', 'opacity=".5"'))),
    crate: crate('#b9824f'), fruit: crate('#d3a468', many(5, i => C(24 + i * 17, 46 - (i % 2) * 7, 12, ['#f2a23c', '#f7c948', '#e98a3a'][i % 3]))),
    flowers: pot('#c97b52', leaves('#5fa85a') + many(5, i => C(34 + i * 13, 26 + (i % 2) * 14, 8, i % 2 ? '#f6c1d2' : '#ee8fae') + C(34 + i * 13, 26 + (i % 2) * 14, 3, '#ffe27a'))),
    plant: pot('#9fb7c4', leaves('#4f9a63', 9)), orange: pot('#b8433a', C(60, 40, 32, '#4f9450') + C(48, 30, 18, '#62ab5b') + many(6, i => C([42, 58, 76, 50, 70, 84][i], [32, 22, 32, 48, 50, 46][i], 7, '#f59b34'))),
    box: box(12, 110, 84, 68, 14, '#cfa06b') + R(47, 42, 13, 68, '#e2c08f') + R(20, 92, 24, 5, '#a8763f') + R(20, 100, 16, 4, '#a8763f'),
    styro: box(8, 110, 92, 56, 14, '#eef2f3') + box(4, 60, 100, 13, 16, '#fbfcfc') + R(26, 74, 56, 22, '#8fc4dc', 4, 'opacity=".8"'),
    stool: P('M28 46 L16 110 H30 L40 46Z', '#cf4a44') + P('M92 46 L104 110 H90 L80 46Z', '#b23c38') + P('M44 46 L40 104 H52 L53 46Z M76 46 L80 104 H68 L67 46Z', '#a53632') + R(26, 78, 68, 9, '#c2443f', 3) + R(20, 30, 80, 19, '#e25c55', 8) + E(60, 32, 40, 8, '#ee7a72') + E(60, 32, 7, 3, '#b23c38'),
    steamer: E(60, 40, 48, 14, '#e6c284') + P('M12 40 Q60 -4 108 40Z', '#dcb673') + many(6, i => L(`M${20 + i * 16} 38 Q${40 + i * 8} 16 60 ${20 - i % 2}`, '#c49a56', 2.4)) + R(12, 42, 96, 32, '#d3aa66', 5) + R(12, 76, 96, 34, '#c99e59', 5) + R(12, 42, 96, 7, '#efd29d', 3) + R(12, 76, 96, 7, '#e8c88f', 3) + E(60, 16, 9, 5, '#b98a45'),
    wheel: box(6, 110, 0, 0, 0, '#fff') + E(60, 98, 54, 14, '#d99a2e') + R(6, 60, 108, 38, '#efb83f') + E(60, 60, 54, 16, '#ffd86a') + P('M60 60 L112 54 Q116 66 100 72Z', '#f7c64e') + [[30, 82], [52, 92], [82, 86], [98, 78]].map(q => E(q[0], q[1], 6, 4, '#d99a2e')).join('') + [[36, 58], [66, 66], [54, 52]].map(q => E(q[0], q[1], 6, 2.6, '#efb83f')).join(''),
    milk: P('M34 48 Q22 54 22 68 V110 H98 V68 Q98 54 86 48 L80 34 H40Z', '#b9c5ce') + P('M80 34 L86 48 Q98 54 98 68 V110 H80 V60Z', '#98a7b3') + R(36, 20, 48, 16, '#d3dce2', 5) + R(22, 74, 76, 6, '#98a7b3') + light(32, 62, 8, 44),
    cocoa: sack('#cdaa78', E(60, 76, 13, 19, '#7a4a2c') + L('M60 60 V92', '#a8703f', 3)), rice: sack('#efe6d2', R(38, 62, 44, 30, '#c8493f', 4) + many(3, i => E(48 + i * 12, 77, 3, 6, '#fff'))),
    caseblue: caseOf('#5b8fb5'), casered: caseOf('#c4574f'), caseyellow: caseOf('#dcae4a'),
    esky: box(8, 110, 92, 46, 14, '#4f93b8') + box(5, 66, 98, 16, 15, '#eef3f5') + L('M22 60 Q54 26 90 60', '#d5dde2', 6) + light(14, 72, 78, 5),
    shell: P('M8 110 Q0 48 60 26 Q120 48 112 110Z', '#eebfb4') + many(6, i => L(`M60 30 Q${20 + i * 16} 60 ${14 + i * 18.4} 108`, '#d99a90', 3)) + P('M60 26 Q120 48 112 110 H92 Q98 60 60 26Z', '#d99a90', 'opacity=".45"'),
    castle: P('M10 110 L18 72 H102 L110 110Z', '#dfbc7c') + R(20, 46, 26, 36, '#e8c88c') + R(74, 46, 26, 36, '#dcb876') + R(42, 34, 36, 48, '#ecd09a') + [20, 32, 74, 86, 42, 56, 70].map((x, i) => R(x, i > 3 ? 27 : 39, 8, 9, '#ecd09a')).join('') + P('M50 110 V94 Q60 82 70 94 V110Z', '#b8914f') + L('M60 28 V8', '#a8763f', 3) + P('M60 8 L80 14 L60 21Z', '#e2746a'),
    leaf: L('M60 110 Q62 80 52 60', '#5a9a48', 7) + P('M6 74 Q14 20 60 16 Q112 18 114 72 Q92 60 80 78 Q64 62 50 80 Q30 62 6 74Z', '#5fa85a') + L('M56 22 L52 72 M56 22 L18 66 M56 22 L102 64', '#86c46f', 3),
    capsule: C(60, 64, 46, '#f3eef6') + P('M14 64 A46 46 0 0 1 106 64Z', '#e58fb0') + R(14, 60, 92, 8, '#c9708f') + E(42, 38, 12, 8, '#fff', 'opacity=".5"'),
    basket: P('M12 52 H108 L98 110 H22Z', '#d8b277') + many(3, i => L(`M${16 + i * 3} ${66 + i * 14} H${104 - i * 3}`, '#b98f52', 4)) + many(7, i => L(`M${24 + i * 12} 54 L${28 + i * 10.6} 108`, '#c49d60', 2.5)) + R(8, 44, 104, 13, '#e6c791', 6) + P('M20 46 Q34 20 58 34 Q80 16 100 46Z', '#f3f0ea') + P('M58 34 Q80 16 100 46 H70Z', '#cfe0ea'),
    cushion: P('M12 52 Q60 40 108 52 Q100 78 110 108 Q60 116 10 108 Q20 78 12 52Z', '#c98a6e') + P('M84 47 Q100 48 108 52 Q100 78 110 108 Q96 111 84 111 Q94 78 84 47Z', '#b0745a') + many(3, i => L(`M${32 + i * 22} 50 Q${30 + i * 24} 80 ${30 + i * 24} 110`, '#e0ac90', 4))
  };
  Object.keys(art).forEach(k => { art[k] = E(60, 110, 56, 9, 'rgba(40,20,40,.22)') + art[k]; });
  const farm = ['hay', 'bucket', 'apples', 'flowers'], city = ['flowers', 'box', 'plant'], bags = ['caseblue', 'casered', 'caseyellow'], sea = ['esky', 'castle', 'shell', 'bucket'], tw = ['plant', 'stool', 'styro', 'orange'];
  art.of = { shop: ['cocoa', 'crate', 'box'], hotsocks: ['cocoa', 'crate', 'box'], hotchocs: ['cocoa', 'crate', 'box'], cheese: ['wheel', 'milk', 'crate'], amahouse: ['steamer', 'stool', 'rice'], seven: ['box', 'crate'], airport: bags, twair: bags, namesign: bags, market: ['styro', 'fruit', 'steamer'], twstreet: tw, platform: bags, stairtop: [], tea: [], rainy: ['plant', 'leaf', 'bucket'], temple: ['orange', 'plant', 'stool'],
    park: ['bush', 'rock'], twpark: ['bush', 'rock', 'plant'], parkgate: ['bush', 'rock'], claw: ['capsule', 'box'], stall: ['stool', 'styro', 'box'], marshroom: ['cushion', 'basket'], marshbath: ['basket', 'bucket'], marshkitchen: ['apples', 'basket'],
    hills: farm, beach: sea, city, indoor: ['box', 'basket'], night: ['stool', 'styro', 'box'], rain: ['leaf', 'bucket', 'plant'] };
  return art;
})();
/* One shape in its own box, 40 × 40, middle at (0, 0). on: this one is alive. */
const CLOTHS = (() => {
  const { R, C, E, P, L, many } = PLACE_KIT, K = '#3b2a3d', eye = (x, y) => C(x, y, 1.9, K);
  return {
    '🐞': { bg: '#fff3dc', one: on => C(0, 2, 12, '#e5484d') + C(-5, -1, 2.4, K) + C(5, 0, 2.4, K) + C(-2, 7, 2.4, K) + (on ? P('M-7 -8 Q0 -17 7 -8 Q0 -5 -7 -8Z', K) + L('M-11 -2 l-4 -2 M-12 4 h-4 M11 -2 l4 -2 M12 4 h4', K, 1.8) : '') },
    '🐌': { bg: '#dff0d0', one: on => C(0, 0, 11, '#c98d5a') + L('M0 0 Q5 -4 5 1 Q3 7 -3 5 Q-9 0 -4 -6 Q3 -10 9 -3', '#8a5a33', 2.4) + (on ? P('M-10 12 H14 Q19 9 18 0 Q14 -2 13 5 Q8 9 -10 12Z', '#e6bf8f') + L('M16 1 L15 -6 M18 1 L20 -5', '#8a5a33', 1.6) : '') },
    '🦋': { bg: '#e4f1ff', one: on => [[-6, -5], [6, -5], [-5, 6], [5, 6]].map(q => E(q[0], q[1], 6.5, 6, '#f59ab8')).join('') + (on ? E(0, 1, 1.9, 9, K) + L('M0 -8 L-4 -14 M0 -8 L4 -14', K, 1.5) : C(0, 0, 3.4, '#ffd45e')) },
    '🐢': { bg: '#fff0c2', one: on => P('M-11 0 L-6 -10 H6 L11 0 L6 10 H-6Z', '#5fae57') + L('M-5 0 L-2 -5 H3 L6 0 L3 5 H-2Z', '#3f8540', 1.8) + (on ? C(14, -2, 4, '#9bd486') + eye(15, -3) + [[-8, 11], [7, 11], [-8, -11], [7, -11]].map(q => C(q[0], q[1], 2.8, '#9bd486')).join('') : '') },
    '🐝': { bg: '#ffffff', one: on => E(0, 1, 12, 8.5, '#ffcf3f') + L('M-4 -6 V8 M3 -7 V9', K, 3.4) + (on ? E(-3, -9, 4.5, 6, '#cfe6f5', 'stroke="#8aa6b8" stroke-width="1.3"') + E(4, -9, 4.5, 6, '#cfe6f5', 'stroke="#8aa6b8" stroke-width="1.3"') + eye(9, -1) : '') },
    '🐸': { bg: '#cfe9f7', one: on => C(0, 1, 11, '#7cc36a') + L('M0 1 L8 -7', '#5a9f4a', 2.2) + (on ? C(-5, -9, 4, '#7cc36a') + C(5, -9, 4, '#7cc36a') + eye(-5, -10) + eye(5, -10) + L('M-5 5 Q0 9 5 5', K, 1.7) : '') },
    // Green and white stripes. So is the caterpillar.
    '🐛': { bg: '#ffffff', stripes: true, one: on => on ? many(5, i => C(-20 + i * 10, (i % 2) * -2, 7, i % 2 ? '#ffffff' : '#6cb04e', 'stroke="#a9cf98" stroke-width="1.1"')) + eye(18, -2) + eye(22, -2) + L('M18 -7 L16 -12 M22 -7 L24 -12', '#4f8f3a', 1.5) : '' }
  };
})();
let hideJob = 0;
/* Free ground behind the people: [middle, width] in px, from the widest on. */
function gaps(st, need, bg, y0, tall) {
  const s = st.getBoundingClientRect(), k = st.offsetWidth / (s.width || 1), px = v => v * k, busy = [...st.querySelectorAll('.castrow .av:not(.away):not(.aloft) .fig, .castrow .car, .hotspot')].map(a => a.getBoundingClientRect()).filter(r => r.width && r.bottom > s.top + (y0 - tall) / k).map(r => [px(r.left - s.left) + px(r.width) * .06, px(r.right - s.left) - px(r.width) * .06]);
  (WET[bg] || []).forEach(q => { const a = artPoint([q[0], 600]), b = artPoint([q[1], 600]); if (a) busy.push([a[0] / 100 * st.offsetWidth, b[0] / 100 * st.offsetWidth]); });
  busy.sort((a, b) => a[0] - b[0]); let x = 8; const out = [];
  [...busy, [st.offsetWidth - 8, 0]].forEach(([a, b]) => { while (a - x >= need) { const w = Math.min(a - x, Math.max(need, (a - x) / Math.floor((a - x) / need))); out.push([x + w / 2, w]); x += w; } x = Math.max(x, b); });
  return out;
}
const WET = { park: [[700, 1200]], parkgate: [[700, 1200]], truck: [[620, 1200]] };   // water, or a truck: nothing stands there
/* Hide something in this picture. key: its sticker, or null. False: there is no room for it. */
function hideHere(st, sc, sticker) {
  st.querySelectorAll('.hide').forEach(e => e.remove());
  const kind = SCENE_KIND[sc.bg], ph = PHOTOS[sc.bg]; if (st.classList.contains('storymap') || st.classList.contains('map') || sc.ride || !LIDS.of[kind] || ph && !ph.cut || st.querySelector('.car')) return false;
  const fig = st.querySelector('.castrow .av:not(.away) .fig'), H = st.offsetHeight, tall = fig && fig.offsetHeight ? Math.min(fig.offsetHeight, H * .5) : H * .3, y = behind(st) / 100 * H, phone = !!document.querySelector('.phone'), least = phone ? 86 : 60;
  const e = sticker ? sticker.e : HIDERS[kind][Math.floor(Math.random() * HIDERS[kind].length)];
  const got = ev => { if (sticker) foundSticker(st, sticker, ev); else { const [x, yy] = localXY(st, ev); burst(st, x, yy, '⭐', 8); wordTag(st, x, yy - 40, e); catchIt(e, ev, true); } };
  const add = (node, x, w, hh) => { node.style.cssText += `;left:${x / st.offsetWidth * 100}%;top:${y / H * 100}%;width:${w}px;height:${hh}px`; st.append(node); };
  const cloth = CLOTHS[e], rug = /^(park|twpark|parkgate|beach|van|lakes)$/.test(sc.bg);   // a picnic rug on the ground, or a cloth on a drying rack
  if (cloth) for (const cols of [4, 3, 2]) {   // as wide as there is room for
    const vw = cols * 40 + 40, hh = Math.max(tall * .72, least * (cols === 4 ? 1.5 : 1.3)), w = hh * vw / 125, spot = shuffle(gaps(st, w + 6, sc.bg, y, hh))[0]; if (!spot) continue;
    const K = PLACE_KIT, n = Math.floor(Math.random() * 2), m = cloth.stripes ? Math.floor(Math.random() * (cols - 1)) : Math.floor(Math.random() * cols), at = [cloth.stripes ? 65 + m * 40 : 40 + m * 40, 30 + n * 40];
    const bg = K.R(20, 10, cols * 40, 80, cloth.bg) + (cloth.stripes ? K.many(cols * 2, i => K.R(20 + i * 20, 10, 10, 80, '#6cb04e')) : K.many(cols * 2, i => { const a = i % cols, b = Math.floor(i / cols); return a === m && b === n ? '' : K.at(40 + a * 40, 30 + b * 40, 1, cloth.one(false)); }));
    // It hangs on a drying rack, so it stands on the ground.
    const box = h('div', { class: 'hide cloth in-' + kind + (rug ? ' rug' : ''), html: `<svg viewBox="0 0 ${vw} 125" aria-hidden="true">${rug ? K.P(`M14 122 L38 58 H${vw - 2} L${vw - 28} 122Z`, 'rgba(40,20,40,.2)') + `<g transform="translate(28 50) skewX(-20) scale(.94 .78)">` + K.many(cols * 4, i => K.L(`M${24 + i * 10} 90 v7`, '#fff8ea', 3)) : K.L(`M12 122 L22 6 M${vw - 12} 122 L${vw - 22} 6 M10 8 H${vw - 10}`, '#a98560', 5) + '<g>'}${bg}<g class="alive">${K.at(at[0], at[1], 1, cloth.one(true))}</g></g></svg>` });
    const b = h('button', { class: 'cloths', 'aria-label': 'Cloth', onclick: ev => {
      ev.stopPropagation(); const q = box.querySelector('.alive').getBoundingClientRect(), pad = Math.max(6, ((phone ? 72 : 46) - q.width) / 2);
      if (ev.clientX > q.left - pad && ev.clientX < q.right + pad && ev.clientY > q.top - pad && ev.clientY < q.bottom + pad) { got(ev); box.querySelector('.alive').remove(); b.disabled = true; } else pop(420);
    } }); box.append(b); add(box, spot[0], w, hh); return true;
  }
  const w = Math.max(tall * .5, least), room = shuffle(gaps(st, w * 1.35, sc.bg, y, w)).slice(0, Math.random() < .3 ? 3 : 2), arts = shuffle(LIDS.of[sc.bg] || LIDS.of[kind]); if (!room.length || !arts.length) return false;
  room.forEach(([x], i) => {
    const in_ = i === 0, box = h('div', { class: 'hide lid in-' + kind, 'data-in': in_ ? '1' : null }), an = in_ ? h('button', { class: 'hider', 'aria-label': 'An animal', style: `font-size:${w * .56}px`, onclick: ev => { ev.stopPropagation(); got(ev); an.remove(); } }, h('span', {}, e)) : null;
    let t = 0; const lid = h('button', { class: 'lidtop', 'aria-label': 'Lift it up', html: `<svg viewBox="0 0 120 120" aria-hidden="true">${LIDS[arts[i]]}</svg>`, onclick: ev => { ev.stopPropagation(); clearTimeout(t); if (box.classList.toggle('open')) { pop(in_ ? 700 : 320); t = setTimeout(() => box.classList.remove('open'), an && an.isConnected ? 6000 : 1600); } } });
    if (an) { an.style.setProperty('--late', (3 + Math.random() * 5).toFixed(1) + 's'); box.append(an); } box.append(lid); add(box, x, w, w);
  });
  return true;
}
