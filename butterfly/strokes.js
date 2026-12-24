/* Did she write the character the right way? Looks at each line she drew: which stroke it is, in what order, from which end.
   Her writing is first moved and stretched to sit where the model sits, so small or off-centre writing is fine.
   Kind on purpose: when it can't tell, it says nothing is wrong and lets her judge (sure: false). */
const StrokeOrder = (() => {
  const N = 14, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const even = p => {   // the same line as N evenly spaced points
    if (p.length === 1) return Array.from({ length: N }, () => p[0]);
    const at = [0]; for (let i = 1; i < p.length; i++) at.push(at[i - 1] + dist(p[i], p[i - 1]));
    const all = at[at.length - 1], out = []; let k = 1;
    for (let i = 0; i < N; i++) { const d = all * i / (N - 1); while (k < p.length - 1 && at[k] < d) k++; const s = at[k] - at[k - 1], f = s ? (d - at[k - 1]) / s : 0; out.push([p[k - 1][0] + (p[k][0] - p[k - 1][0]) * f, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * f]); }
    return out;
  };
  const long = p => p.reduce((s, q, i) => i ? s + dist(q, p[i - 1]) : 0, 0);
  const box = l => { const x = l.flat().map(p => p[0]), y = l.flat().map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
  const gap = (a, b) => a.reduce((s, p, i) => s + dist(p, b[i]), 0) / N;
  // drawn: lines of [x, y] in a 1024 box, y down. model: HAN_STROKES medians, y up from 900.
  function check(model, drawn) {
    const M = model.map(s => even(s.map(p => [p[0], 900 - p[1]])));
    let D = drawn.filter(p => p.length);
    const size = Math.max(...(b => [b[2] - b[0], b[3] - b[1]])(box(D)));
    if (D.length > M.length) D = D.filter(p => long(p) > size * .06);   // a finger resting on the glass
    if (D.length !== M.length) return { sure: true, ok: false, count: D.length };
    const a = box(D), b = box(M), sx = (b[2] - b[0]) / Math.max(1, a[2] - a[0]), sy = (b[3] - b[1]) / Math.max(1, a[3] - a[1]), flat = a[3] - a[1] < size * .3 || a[2] - a[0] < size * .3, s = Math.max(b[2] - b[0], b[3] - b[1]) / Math.max(1, size);
    const kx = flat ? s : sx, ky = flat ? s : sy, mid = q => [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], ma = mid(a), mb = mid(b);
    D = D.map(l => even(l.map(p => [(p[0] - ma[0]) * kx + mb[0], (p[1] - ma[1]) * ky + mb[1]])));
    const n = M.length, back = D.map(d => d.slice().reverse()), cost = D.map((d, i) => M.map(m => Math.min(gap(d, m), gap(back[i], m) + 25)));
    const sum = q => q.reduce((t, j, i) => t + cost[i][j], 0);
    let is = D.map((_, i) => i), better = true; const inOrder = sum(is);
    while (better) { better = false; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const q = is.slice(); [q[i], q[j]] = [q[j], q[i]]; if (sum(q) < sum(is) - 1e-6) { is = q; better = true; } }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const q = is.slice(); q.splice(j, 0, ...q.splice(i, 1)); if (sum(q) < sum(is) - 1e-6) { is = q; better = true; } } }
    if (inOrder <= sum(is) * 1.12 + 8 * n) is = D.map((_, i) => i);
    const worst = Math.max(...is.map((j, i) => cost[i][j]));
    if (sum(is) / n > 130 || worst > 330) return { sure: false };   // too far from the model to say anything
    const wrong = is.map((j, i) => j !== i), flip = is.map((j, i) => long(M[j]) > 90 && gap(back[i], M[j]) < gap(D[i], M[j]) * .55);
    return { sure: true, is, wrong, flip, ok: !wrong.some(Boolean) && !flip.some(Boolean) };
  }
  return { check };
})();

const nth = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
/* After Check: her writing next to the model, numbered in the order she wrote it, with red on anything out of order.
   done(ok): the end. again(): she wants another go. */
function strokeResult(box, c, drawn, done, again, tries) {
  const M = HAN_STROKES[c.c].m, r = StrokeOrder.check(M, drawn), n = M.length;
  const model = h('div', { class: 'square small' }), mine = h('div', { class: 'square small mywriting noruby' });
  const bad = i => r.sure && r.is && (r.wrong[i] || r.flip[i]), clr = i => bad(i) ? '#d92d3a' : '#2f7d4f';
  // Each number sits where its stroke starts, or a bit along it if another number is there.
  const spots = []; drawn.forEach(l => spots.push(l.find(p => spots.every(q => !q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 112)) || l[Math.floor(l.length / 2)] || null));
  mine.innerHTML = '<svg viewBox="0 0 1024 1024">' + drawn.map((l, i) => l.length ? `<path d="M${l.map(p => p.map(Math.round).join(' ')).join(' L')}" fill="none" stroke="${r.is ? clr(i) : '#33291f'}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>` : '').join('')
    + drawn.map((l, i) => { if (!l.length) return ''; const [x, y] = spots[i].map(Math.round); return `<g><circle cx="${x}" cy="${y}" r="54" fill="${r.is ? clr(i) : '#33291f'}"/><text x="${x}" y="${y + 26}" font-size="76" font-weight="700" fill="#fff" text-anchor="middle">${i + 1}</text></g>`; }).join('') + '</svg>';
  const art = Strokes(model, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true }); setTimeout(() => art.play(), 300); model.onclick = () => art.play();
  const say = h('div', { class: 'strokesay' }), btns = h('div', { class: 'btns' });
  const wrap = box.closest('.writewrap'); if (wrap) wrap.classList.add('checked');
  box.innerHTML = ''; box.append(h('div', { class: 'strokepair' }, h('div', {}, h('div', { class: 'small' }, 'You'), mine), h('div', {}, h('div', { class: 'small' }, 'The real one'), model)), say, btns);
  if (!r.sure) {   // can't tell: she looks for herself
    say.textContent = 'Does yours match?';
    btns.append(h('button', { class: 'go', onclick: () => { btns.remove(); done(true); } }, '✓ Mine matches'), h('button', { onclick: () => { btns.remove(); done(false); } }, '✗ Not yet'));
    return r;
  }
  if (r.ok) { say.textContent = n === 1 ? 'One stroke. Just right!' : 'All ' + n + ' strokes, in the right order!'; btns.remove(); done(true); return r; }
  if (r.count != null) say.textContent = 'You made ' + r.count + (r.count === 1 ? ' stroke. ' : ' strokes. ') + 'It has ' + n + '. Watch!';
  else { const i = r.wrong.findIndex(Boolean); say.textContent = i >= 0 ? 'Look at your number ' + (i + 1) + '. It comes ' + nth(r.is[i] + 1) + '. Watch!' : 'Look at your number ' + (r.flip.findIndex(Boolean) + 1) + '. Start at the other end. Watch!'; }
  track('hz:order', false, c.c); log('Stroke order: ' + c.c, 0, false);
  if (tries < 2) btns.append(h('button', { class: 'go', onclick: () => { if (wrap) wrap.classList.remove('checked'); again(); } }, '✍️ Write it again')); else { btns.remove(); done(false); }
  return r;
}
