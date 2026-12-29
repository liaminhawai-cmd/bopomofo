/* The Baron's kite and its rope of nine socks (chapter 5). Butterfly climbs it, sock by sock.
   { act: 'kite' } it is there · 'sock3', 'sock7', 'sock9' she climbs to that sock (9 = and on to the kite) · 'kiteblow' things fly past ·
   'kiteup' she flies up · 'kitetop' she is up there · 'kiteoff' it flies away with him.
   Everything is measured from where the people stand, so it fits every screen. A tap on a sock makes it wriggle. */
{
  const INK = '#3b2a3d', rnd = v => Math.round(v * 10) / 10;
  const line = (d, w, c = INK, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const fill = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`, dot = (x, y, r, c, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`;
  // One sock, lying along the rope: x = 0 is the heel (the lower knot), x = 100 the open end. The foot hangs down to y = 66.
  const SOCK = 'M100 -19 V19 H48 Q44 30 42 44 Q37 68 14 64 Q-6 59 -3 34 L1 4 Q4 -19 28 -19Z', HEEL = 'M-2 24 L1 4 Q4 -19 28 -19 Q26 6 -2 24Z', TOE = 'M42 44 Q37 68 14 64 Q-6 59 -3 40 Q18 50 42 44Z';
  const bands = (xs, w, c) => xs.map(x => fill(`M${x} -22 h${w} v44 h${-w}Z`, c)).join(''), heart = (x, y, c) => fill(`M${x} ${y + 9} l-9 -9 q0 -9 9 -4 q9 -5 9 4Z`, c);
  const broc = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${fill('M-3 0 L-4 11 H4 L3 0Z', '#dff0b4')}${dot(-6, -1, 6, '#3f8a3d')}${dot(6, -1, 6, '#3f8a3d')}${dot(0, -6, 7, '#4f9d49')}</g>`;
  const SOCKS = [   // sock 1 is the lowest
    ['#fff', '#e5484d', bands([28, 48, 68], 9, '#e5484d') + fill('M-6 34 L46 36 V46 L-6 44Z', '#e5484d')],
    ['#ffd45e', '#3d76b5', [[24, -6], [44, 6], [62, -8], [78, 8], [16, 22], [32, 26], [10, 44]].map(q => dot(q[0], q[1], 5.5, '#3d76b5')).join('')],
    ['#7db8e8', '#4a86bd', fill('M4 52 Q14 42 26 50 Q30 60 18 65 Q6 64 4 52Z', '#f6c9a8', `stroke="${INK}" stroke-width="3"`) + line('M52 -12 l12 10 M64 -12 l-12 10 M52 -2 h2', 3, '#fff')],   // a hole in the toe
    ['#b7c94b', '#7d8f2c', dot(60, 2, 9, '#7a5a34') + dot(28, 14, 7, '#7a5a34') + dot(18, 46, 8, '#7a5a34') + dot(76, -8, 5, '#7a5a34')],   // stinky tofu
    ['#b58ae0', '#7a5bb0', heart(30, -4, '#ffd9e4') + heart(56, 2, '#ffd9e4') + heart(80, -4, '#ffd9e4') + heart(20, 34, '#ffd9e4')],
    ['#fbfbf6', '#c9c4b6', bands([74, 86], 6, '#3d76b5') + fill('M-6 46 Q18 54 46 48 V70 H-6Z', '#a89c88')],   // a sports sock with a dirty foot
    ['#ffe9b0', '#4f9d49', broc(28, 0, .9) + broc(54, 4, .9) + broc(80, -2, .9) + broc(18, 34, .9)],
    ['#f08a3c', '#a8433c', [30, 56, 82].map(x => fill(`M${x} -17 l11 17 l-11 17 l-11 -17Z`, '#ffd45e') + line(`M${x - 15} -17 l30 34 M${x + 15} -17 l-30 34`, 2, '#a8433c')).join('') + fill('M18 24 l10 13 l-10 13 l-10 -13Z', '#ffd45e')],
    ['#f59ab8', '#fff', dot(26, 0, 4, '#fff') + dot(46, -8, 4, '#fff') + dot(46, 9, 4, '#fff') + dot(66, 0, 4, '#fff') + dot(18, 32, 4, '#fff')]
  ];
  let uid = 0;
  const sock = i => { const [a, b, art] = SOCKS[i], id = 'sk' + uid; return `<clipPath id="${id}_${i}"><path d="${SOCK}"/></clipPath>`
    + fill(SOCK, a) + `<g clip-path="url(#${id}_${i})">${art}${fill(HEEL, b, 'opacity=".85"')}${[2, 5, 3].includes(i) ? '' : fill(TOE, b, 'opacity=".85"')}${fill('M100 19 H48 Q44 30 42 44 L34 44 Q36 24 44 12 H100Z', '#2b2040', 'opacity=".13"')}</g>`
    + line(SOCK, 5) + fill('M86 -22 H102 V22 H86Z', b, `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`) + line('M91 -14 V14 M96 -14 V14', 2, INK, 'opacity=".35"')
    + (i === 3 ? `<g class="reek">${line('M26 78 q-10 10 0 20 t0 20 M46 72 q-10 10 0 20 t0 20 M6 72 q-10 10 0 20 t0 20', 5, '#d6e36a')}</g>` : ''); };
  // The kite, about 150 wide and 190 high, 0,0 = the middle.
  const KITE = () => fill('M0 -96 L76 -8 L0 100 L-76 -8Z', '#6cb04e') + fill('M0 -96 L76 -8 H0Z', '#8ccb63') + fill('M0 100 L-76 -8 H0Z', '#5a9c42') + fill('M0 100 L76 -8 H0Z', '#79bd57')
    + line('M0 -96 V100 M-76 -8 H76', 4, '#8d6545') + line('M0 -96 L76 -8 L0 100 L-76 -8Z', 6) + line('M-58 -8 L0 -76 L58 -8', 2.5, '#fff', 'stroke-dasharray="6 7" opacity=".7"')
    + fill('M-9 -10 L-14 30 H14 L9 -10Z', '#dff0b4', `stroke="${INK}" stroke-width="4"`) + [[-27, -16, 17], [27, -16, 17], [-14, -34, 18], [14, -34, 18], [0, -20, 17]].map(q => dot(q[0], q[1], q[2], '#3f8a3d', `stroke="${INK}" stroke-width="4"`)).join('') + [[-20, -20, 14], [20, -20, 14], [0, -32, 17], [0, -16, 16]].map(q => dot(q[0], q[1], q[2], '#4f9d49')).join('')
    + dot(-10, -20, 5.5, '#fff') + dot(-9, -19, 2.6, INK) + dot(12, -20, 8, '#e6f2f8', 'stroke="#e0b13c" stroke-width="3.5"') + dot(12, -19, 2.6, INK) + fill('M0 -5 Q-10 -12 -22 -4 Q-14 4 0 0 Q14 4 22 -4 Q10 -12 0 -5Z', INK)
    // the pocket with the seeds
    + fill('M-34 38 H34 L4 82 Q0 88 -4 82Z', '#fff7dc', `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`) + [[-20, 47, 20], [-7, 46, -25], [7, 48, 10], [20, 46, -30], [-12, 58, 40], [1, 60, 0], [13, 58, -20], [-3, 72, 25]].map(q => seed(...q)).join('');
  const seed = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 -7 C5 -2 6 5 0 6 C-6 5 -5 -2 0 -7Z" fill="#a96a33" stroke="${INK}" stroke-width="1.8"/>`;
  const HOPS = { kite: [0, 0], kiteblow: [0, 0], sock3: [0, 3], sock7: [3, 7], sock9: [7, 10], kitetop: [10, 10], kiteup: [0, 10], kiteoff: [10, 0] };

  function draw(st, how) {
    const s = st.getBoundingClientRect(), k = s.width / st.offsetWidth || 1, W = s.width / k, H = s.height / k, av = id => st.querySelector('.castrow .av[data-id=' + id + ']'), bf = av('bf'), ba = av('baron');
    if (!bf || !ba || !W) return null;
    // He may still be off the picture (he comes in on this line): put him there to measure.
    const gone = how !== 'kiteoff' && ba.classList.contains('away'); if (gone) ba.classList.remove('away');
    const at = a => { const f = (a.querySelector('.fig') || a).getBoundingClientRect(); return { x: (f.left + f.width / 2 - s.left) / k, y: (f.top + f.height / 2 - s.top) / k, w: f.width / k, h: f.height / k }; };
    const B = at(bf), M = at(ba); if (gone) ba.classList.add('away');
    const z = Math.max(.45, Math.min(1.5, W / 950, H / 400)), K = { x: Math.min(W * .74, W - 100 * z), y: Math.max(H * .2, 104 * z) }, N = at(av('bao') || ba), foot = { x: (B.x + B.w * .5 + Math.max(B.x + B.w * .5, N.x - N.w * .5)) / 2 - 8, y: B.y + B.h * .3 }, tie = { x: K.x, y: K.y + 100 * z };
    // The rope: from her hand, up between the people, over the hat, to the bottom of the kite.
    const curve = [foot, { x: foot.x - 14 * z, y: foot.y - (foot.y - K.y) * .5 }, { x: foot.x + (K.x - foot.x) * .02, y: K.y - H * .12 }, { x: foot.x + (K.x - foot.x) * .5, y: K.y + 10 * z }], end = [curve[3], { x: K.x - (K.x - foot.x) * .22, y: K.y + 60 * z }, { x: K.x - 40 * z, y: tie.y + 40 * z }, tie];
    const bez = (c, t) => { const u = 1 - t, q = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return { x: q.reduce((a, v, i) => a + v * c[i].x, 0), y: q.reduce((a, v, i) => a + v * c[i].y, 0) }; };
    const pts = [...Array(81)].map((_, i) => i <= 40 ? bez(curve, i / 40) : bez(end, (i - 40) / 40)), len = [0]; pts.forEach((p, i) => { if (i) len[i] = len[i - 1] + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y); });
    const along = f => { const d = Math.max(0, Math.min(1, f)) * len[80]; let i = 1; while (i < 80 && len[i] < d) i++; const t = (d - len[i - 1]) / (len[i] - len[i - 1] || 1); return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t }; };
    const knot = i => along(.05 + i * .95 / 9), step = len[80] * .95 / 9; uid++;
    const socks = SOCKS.map((_, i) => { const a = knot(i), b = knot(i + 1), d = Math.hypot(b.x - a.x, b.y - a.y), turn = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, g = d / 100, fat = Math.min(g * 1.15, z * .62);
      return `<g class="ksock" data-n="${i + 1}" transform="translate(${rnd(a.x)} ${rnd(a.y)}) rotate(${rnd(turn)}) scale(${g.toFixed(3)} ${(b.x < a.x ? -fat : fat).toFixed(3)})"><g class="kwag" style="animation-delay:${-(i * .23).toFixed(2)}s">${sock(i)}</g></g>`; }).join('');
    const knots = SOCKS.map((_, i) => { const a = knot(i); return dot(rnd(a.x), rnd(a.y), rnd(6.5 * z), '#f3e3c2', `stroke="${INK}" stroke-width="${rnd(3 * z)}"`); }).join('');
    const rope = 'M' + pts.map(p => rnd(p.x) + ' ' + rnd(p.y)).join(' L'), hand = { x: M.x + M.w * .26, y: M.y + M.h * .06 };
    const box = h('div', { class: 'sockkite', html: `<svg viewBox="0 0 ${W} ${H}"><g class="kflight">`
      + (how === 'kiteoff' ? '' : line(`M${rnd(hand.x)} ${rnd(hand.y)} Q${rnd(hand.x + 26 * z)} ${rnd((hand.y + K.y) / 2)} ${rnd(K.x)} ${rnd(K.y + 30 * z)}`, 3 * z, '#fff'))
      + line(rope, 7 * z, INK) + line(rope, 3.5 * z, '#f3e3c2') + socks + knots
      + `<g transform="translate(${rnd(K.x)} ${rnd(K.y)}) scale(${rnd(z * 100) / 100})"><g class="kbob">${KITE()}${[0, 1, 2, 3].map(i => `<g class="kseed" style="animation-delay:${-i * .8}s">${seed(20 - i * 12, 70, i * 50)}</g>`).join('')}</g></g></g></svg>` });
    const plain = window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches, going = [], late = [], sockEl = n => box.querySelector('.ksock[data-n="' + n + '"] .kwag');
    const wriggle = n => { const e = sockEl(n); if (e && !plain) e.animate([{ transform: 'none' }, { transform: 'rotate(9deg) scaleY(1.25)' }, { transform: 'rotate(-7deg) scaleY(.9)' }, { transform: 'none' }], { duration: 420 }); };
    box.querySelectorAll('.ksock').forEach(e => e.addEventListener('click', ev => { ev.stopPropagation(); wriggle(+e.dataset.n); pop(300 + 60 * e.dataset.n); }));
    // Butterfly on the rope, a bit smaller, holding on with one hand. 0 = on the ground, 10 = the kite.
    const small = .62, spot = n => { if (!n) return 'translate(0px, 0px) scale(1)'; const p = n >= 10 ? { x: K.x - 74 * z, y: K.y + 22 * z } : along(.05 + (n - .5) * .95 / 9); return `translate(${rnd(p.x - B.x - (n >= 10 ? B.w * .22 : B.w * .2))}px, ${rnd(p.y - B.y)}px) scale(${small})`; };
    const [from, to] = HOPS[how], home = !to && !from, o = { fill: 'forwards' };
    if (!home) { const f = (bf.querySelector('.fig') || bf).getBoundingClientRect(), a = bf.getBoundingClientRect(); bf.style.transformOrigin = `${(f.left + f.width / 2 - a.left) / k}px ${(f.top + f.height / 2 - a.top) / k}px`; if (to) bf.classList.add('onrope'); }
    const go = (frames, opt) => { const a = bf.animate(frames, Object.assign({}, o, opt)); going.push(a); return a; };
    if (home) ; else if (plain) go([{ transform: spot(to) }, { transform: spot(to) }], { duration: 1 });
    else if (how === 'kiteup') { const p = { x: K.x - 74 * z - B.x, y: K.y - B.y }; go([{ transform: spot(0) }, { transform: `translate(${-B.w * .3}px, ${p.y * .4}px) scale(.9) rotate(-10deg)`, offset: .25 }, { transform: `translate(${p.x * .3}px, ${p.y * .25}px) scale(.85) rotate(12deg)`, offset: .5 }, { transform: `translate(${p.x * .55}px, ${p.y * .9}px) scale(.75) rotate(-8deg)`, offset: .75 }, { transform: spot(10) }], { duration: 2600, easing: 'ease-in-out' }); }
    else if (how === 'kiteoff') { go([{ transform: spot(10) }, { transform: spot(10), offset: .3 }, { transform: spot(0) }], { duration: 1900, easing: 'ease-in-out' }); box.querySelector('.kflight').animate([{ transform: 'none' }, { transform: `translate(${W * .1}px, ${-H * .12}px) rotate(-6deg)`, offset: .3 }, { transform: `translate(${W}px, ${-H * 1.1}px) rotate(14deg)` }], { duration: 1900, easing: 'ease-in', fill: 'forwards' }); }
    else if (from === to) go([{ transform: spot(to) }, { transform: spot(to) }], { duration: 1 });
    else {
      // Hop, hop. At sock four she stops: that smell! Then she is quick.
      let t = 0; go([{ transform: spot(from) }, { transform: spot(from) }], { duration: 1 });
      for (let n = from + 1; n <= to; n++) { const ms = how === 'sock3' ? 700 : n === 4 ? 600 : 260, a = spot(n - 1), b = spot(n); late.push(setTimeout(() => { go([{ transform: a }, { transform: b.replace('scale(' + small + ')', `scale(${small * 1.08}) rotate(${n % 2 ? 6 : -6}deg)`), offset: .7 }, { transform: b }], { duration: ms * .8, easing: 'ease-out' }); wriggle(n); pop(300 + 60 * n); }, t)); t += ms; if (n === 4) t += 1300; }
    }
    box.stop = () => { late.forEach(clearTimeout); going.forEach(a => a.cancel()); bf.classList.remove('onrope'); bf.style.transformOrigin = ''; };
    if (how === 'kiteblow') { const b = ACTS.blowby(st); if (b) box.append(b); }
    return box;
  }
  Object.keys(HOPS).forEach(k => { ACTS[k] = st => k === 'kiteoff' && (window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) ? null : draw(st, k); });
}
