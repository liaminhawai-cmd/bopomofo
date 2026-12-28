/* Hiding animals. Two sorts:
   - under something (LIDS): a bucket, a box, a pot. Now and then the right one lets a bit of the animal show. She lifts it up, then taps the animal. The others are empty.
   - on a cloth with a pattern (CLOTHS): one of the shapes is alive.
   They stand on the ground behind the people, where there is room (gaps). No room: nothing hides, or the sticker sits up on its branch (PERCH in play.js).
   What hides: this scene's own sticker (stickerFor), or an animal from HIDERS. Big enough to tap: the hard part is to see it. */
const HIDERS = { hills: ['🐇', '🐌', '🐸'], beach: ['🦀'], city: ['🐈', '🐕'], indoor: ['🐭'], temple: ['🐈'], night: ['🐈‍⬛', '🐭'], rain: ['🐸', '🐌'] };
const LIDS = (() => {
  const { R, C, E, P, L } = PLACE_KIT, ink = 'stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"';
  const art = {
    bucket: P('M26 24 H94 L108 110 H12Z', '#6fa8d6', ink) + P('M22 14 H98 V28 H22Z', '#8fc0e6', ink) + L('M18 84 H102', '#4f86b5', 4),
    box: P('M10 34 H110 V110 H10Z', '#d6a26a', ink) + P('M10 34 L22 16 H98 L110 34Z', '#eac08c', ink) + R(52, 17, 16, 48, '#f3dcb8') + L('M24 92 H46', '#a8763f', 4),
    pot: P('M34 22 H86 L98 84 H22Z', '#d98a5b', ink) + P('M14 82 H106 V110 H14Z', '#e8a070', ink) + E(60, 24, 9, 4, '#8d4a2f'),
    basket: P('M8 62 Q10 26 60 24 Q110 26 112 62Z', '#e9c98a', ink) + P('M8 60 H112 V110 H8Z', '#d9b06a', ink) + L('M12 78 H108 M12 94 H108', '#b98a45', 4) + C(60, 20, 8, '#b98a45'),
    shell: P('M8 110 Q0 40 60 14 Q120 40 112 110Z', '#f7b9c4', ink) + L('M60 20 V106 M60 20 L30 106 M60 20 L90 106', '#e08a9c', 4),
    leaf: P('M4 106 Q14 26 116 20 Q118 96 40 110 Z', '#6cb04e', ink) + L('M12 104 Q56 76 108 28 M44 84 L38 58 M66 68 L62 42 M58 76 L86 84', '#4f8f3a', 4),
    cushion: P('M12 40 Q60 26 108 40 Q100 74 110 108 Q60 118 10 108 Q20 74 12 40Z', '#f59ab8', ink) + L('M34 58 L86 92 M86 58 L34 92', '#d9708f', 4) + C(60, 75, 6, '#ffe27a')
  }; art.of = { hills: ['bucket', 'pot', 'basket'], beach: ['bucket', 'shell', 'basket'], city: ['box', 'pot', 'basket'], indoor: ['box', 'cushion', 'basket'], temple: ['pot', 'basket', 'box'], night: ['box', 'basket', 'bucket'], rain: ['bucket', 'leaf', 'box'] }; return art;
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
  const kind = SCENE_KIND[sc.bg], ph = PHOTOS[sc.bg]; if (st.classList.contains('map') || sc.ride || !LIDS.of[kind] || ph && !ph.cut || st.querySelector('.car')) return false;
  const fig = st.querySelector('.castrow .av:not(.away) .fig'), H = st.offsetHeight, tall = fig && fig.offsetHeight ? Math.min(fig.offsetHeight, H * .5) : H * .3, y = behind(st) / 100 * H, phone = !!document.querySelector('.phone'), least = phone ? 86 : 60;
  const e = sticker ? sticker.e : HIDERS[kind][Math.floor(Math.random() * HIDERS[kind].length)];
  const got = ev => { if (sticker) foundSticker(st, sticker, ev); else { const [x, yy] = localXY(st, ev); burst(st, x, yy, '⭐', 8); wordTag(st, x, yy - 40, e); catchIt(e, ev, true); } };
  const add = (node, x, w, hh) => { node.style.cssText += `;left:${x / st.offsetWidth * 100}%;top:${y / H * 100}%;width:${w}px;height:${hh}px`; st.append(node); };
  const cloth = CLOTHS[e];
  if (cloth) for (const cols of [4, 3, 2]) {   // as wide as there is room for
    const vw = cols * 40 + 40, hh = Math.max(tall * .72, least * (cols === 4 ? 1.5 : 1.3)), w = hh * vw / 125, spot = shuffle(gaps(st, w + 6, sc.bg, y, hh))[0]; if (!spot) continue;
    const K = PLACE_KIT, n = Math.floor(Math.random() * 2), m = cloth.stripes ? Math.floor(Math.random() * (cols - 1)) : Math.floor(Math.random() * cols), at = [cloth.stripes ? 65 + m * 40 : 40 + m * 40, 30 + n * 40];
    const bg = K.R(20, 10, cols * 40, 80, cloth.bg) + (cloth.stripes ? K.many(cols * 2, i => K.R(20 + i * 20, 10, 10, 80, '#6cb04e')) : K.many(cols * 2, i => { const a = i % cols, b = Math.floor(i / cols); return a === m && b === n ? '' : K.at(40 + a * 40, 30 + b * 40, 1, cloth.one(false)); }));
    // It hangs on a drying rack, so it stands on the ground.
    const box = h('div', { class: 'hide cloth', html: `<svg viewBox="0 0 ${vw} 125" aria-hidden="true">${K.L(`M12 122 L22 6 M${vw - 12} 122 L${vw - 22} 6 M10 8 H${vw - 10}`, '#8d6545', 6)}${bg}<rect x="20" y="10" width="${cols * 40}" height="80" fill="none" stroke="#3b2a3d" stroke-width="3"/><g class="alive">${K.at(at[0], at[1], 1, cloth.one(true))}</g></svg>` });
    const b = h('button', { class: 'cloths', 'aria-label': 'Cloth', onclick: ev => {
      ev.stopPropagation(); const q = box.querySelector('.alive').getBoundingClientRect(), pad = Math.max(6, ((phone ? 72 : 46) - q.width) / 2);
      if (ev.clientX > q.left - pad && ev.clientX < q.right + pad && ev.clientY > q.top - pad && ev.clientY < q.bottom + pad) { got(ev); box.querySelector('.alive').remove(); b.disabled = true; } else pop(420);
    } }); box.append(b); add(box, spot[0], w, hh); return true;
  }
  const w = Math.max(tall * .5, least), room = shuffle(gaps(st, w * 1.35, sc.bg, y, w)).slice(0, Math.random() < .3 ? 3 : 2), arts = shuffle(LIDS.of[kind]); if (!room.length) return false;
  room.forEach(([x], i) => {
    const in_ = i === 0, box = h('div', { class: 'hide lid', 'data-in': in_ ? '1' : null }), an = in_ ? h('button', { class: 'hider', 'aria-label': 'An animal', style: `font-size:${w * .56}px`, onclick: ev => { ev.stopPropagation(); got(ev); an.remove(); } }, h('span', {}, e)) : null;
    let t = 0; const lid = h('button', { class: 'lidtop', 'aria-label': 'Lift it up', html: `<svg viewBox="0 0 120 120" aria-hidden="true">${LIDS[arts[i]]}</svg>`, onclick: ev => { ev.stopPropagation(); clearTimeout(t); if (box.classList.toggle('open')) { pop(in_ ? 700 : 320); t = setTimeout(() => box.classList.remove('open'), an && an.isConnected ? 6000 : 1600); } } });
    if (an) { an.style.setProperty('--late', (3 + Math.random() * 5).toFixed(1) + 's'); box.append(an); } box.append(lid); add(box, x, w, w);
  });
  return true;
}
