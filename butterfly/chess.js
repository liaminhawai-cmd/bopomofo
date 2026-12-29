/* A little chess, for somebody who only knows the very first bit of it. One piece moves, the others stand still.
   { kind: 'chess', title, set: 'en' or 'zh', ask, coins, rounds: [{ size: [5, 5], me: ['castle', 1, 4], food: ['pawn', 1, 1], rest: [['pawn', 3, 2]], rule: 'A castle goes in a straight line.', dots: true }] }
   en: castle, horse, pawn, king, on the squares. zh: 車 馬 兵 卒, on the points where the lines meet, as on a real board.
   She drags the piece, or taps where it should go. She may take as many moves as she likes. A move it can not do is not a mistake: it goes back, and dots show where it can go.
   The other piece plays, too: if she stops where it can take her, it does. Then that round starts again, and the bad squares are red. The rounds must have a safe way.
   foe: who plays the other side.
   dots: true = the dots are there from the start (every new piece). Nothing here costs coins. */
const CHESS_ART = (() => {
  const K = '#3b2a3d', svg = a => `<svg viewBox="0 0 100 100" aria-hidden="true">${a}</svg>`, base = 'M22 90 Q22 80 32 78 H68 Q78 80 78 90Z';
  const p = (d, f) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  const en = {
    castle: f => p('M30 78 L34 42 H66 L70 78Z', f) + p('M26 42 V16 H38 V25 H44 V16 H56 V25 H62 V16 H74 V42Z', f) + p(base, f),
    horse: f => p('M30 78 Q30 58 46 48 Q36 50 28 56 Q18 56 18 46 Q30 34 36 24 L38 10 L50 18 Q80 24 74 78Z', f) + '<circle cx="43" cy="30" r="4" fill="' + K + '"/><path d="M60 24 Q70 40 66 62" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>' + p(base, f),
    pawn: f => p('M34 78 Q44 60 42 48 H58 Q56 60 66 78Z', f) + `<circle cx="50" cy="34" r="16" fill="${f}" stroke="${K}" stroke-width="5"/>` + p(base, f),
    king: f => p('M32 78 L24 40 Q38 30 50 40 Q62 30 76 40 L68 78Z', f) + p('M46 36 V26 H37 V17 H46 V8 H54 V17 H63 V26 H54 V36Z', f) + p(base, f)
  };
  const disc = (c, red) => `<circle cx="50" cy="54" r="42" fill="#a8743f"/><circle cx="50" cy="49" r="42" fill="#f3d9a4" stroke="${K}" stroke-width="4"/><circle cx="50" cy="49" r="34" fill="none" stroke="${red ? '#c8362f' : K}" stroke-width="2.5"/><text x="50" y="67" text-anchor="middle" font-size="48" font-weight="700" fill="${red ? '#c8362f' : K}" font-family="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif">${c}</text>`;
  return (set, kind, mine) => svg(set === 'zh' ? disc(kind, mine) : en[kind](mine ? '#7a5bb0' : '#fff3dc'));
})();
const chessPic = (set, kind, mine) => h('span', { class: 'cpic noruby', html: CHESS_ART(set, kind, mine) });
// Where can it go? take = the piece to catch, rest = in the way.
function chessMoves(kind, [x, y], [cols, rows], take, rest) {
  const on = (a, b) => a >= 0 && b >= 0 && a < cols && b < rows, own = (a, b) => rest.some(q => q[1] === a && q[2] === b), food = (a, b) => take[1] === a && take[2] === b, out = [];
  if (kind === 'castle' || kind === '車') [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { let a = x + dx, b = y + dy; while (on(a, b) && !own(a, b)) { out.push([a, b]); if (food(a, b)) break; a += dx; b += dy; } });
  if (kind === 'horse' || kind === '馬') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([dx, dy]) => {
    const leg = [x + (Math.abs(dx) === 2 ? dx / 2 : 0), y + (Math.abs(dy) === 2 ? dy / 2 : 0)];   // 馬 can not hop if something stands right next to it on that side
    if (on(x + dx, y + dy) && !own(x + dx, y + dy) && !(kind === '馬' && (own(...leg) || food(...leg)))) out.push([x + dx, y + dy]); });
  if (kind === '兵' && on(x, y - 1) && !own(x, y - 1)) out.push([x, y - 1]);
  return out;
}
// Could the other piece take her on this square? It plays down the board. How it takes, in words.
function chessHits(foe, at, size, rest) {
  if (foe[0] === 'pawn') return at[1] === foe[2] + 1 && Math.abs(at[0] - foe[1]) === 1;
  if (foe[0] === '卒') return at[1] === foe[2] + 1 && at[0] === foe[1];
  return chessMoves(foe[0], [foe[1], foe[2]], size, ['', at[0], at[1]], rest).some(m => String(m) === String(at));
}
const CHESS_TAKES = { pawn: 'A pawn takes corner to corner.', castle: 'A castle takes in a straight line.', horse: 'A horse takes where it hops.', '卒': '卒 eats what is right in front of it.', '車': '車 eats in a straight line.', '馬': '馬 eats where it hops.' };
TASKS.chess = (t, reward, done) => {
  openPanel(t.title, p => {
    const wait = ms => new Promise(r => setTimeout(r, window.__fast ? 0 : ms)), rule = h('div', { class: 'crule' }), fb = h('div', { class: 'fb' }), steps = h('div', { class: 'csteps noruby' }), host = h('div', { class: 'cboard ' + t.set });
    let slips = 0, n = 0, play = null;
    const round = () => {
      const r = t.rounds[n], [cols, rows] = r.size, rest = r.rest || []; let at = r.me.slice(1), dots = !!r.dots, busy = false, bitten = false;
      const hit = s => String(s) !== String(r.food.slice(1)) && chessHits(r.food, s, r.size, rest);
      steps.replaceChildren(...t.rounds.map((_, i) => h('i', { class: i < n ? 'did' : i === n ? 'now' : '' })));
      rule.replaceChildren(chessPic(t.set, r.me[0], true), h('div', {}, r.rule)); fb.textContent = '';
      host.style.setProperty('--n', cols); host.style.setProperty('--m', rows);
      const pos = (el, [a, b]) => { el.style.left = (a + .5) / cols * 100 + '%'; el.style.top = (b + .5) / rows * 100 + '%'; return el; };
      const spots = []; for (let b = 0; b < rows; b++) for (let a = 0; a < cols; a++) spots.push(pos(h('button', { class: 'cspot' + ((a + b) % 2 ? ' dark' : ''), 'data-at': a + ',' + b, 'aria-label': 'Row ' + (rows - b) + ', ' + (a + 1), onclick: () => to([a, b]) }), [a, b]));
      const lines = t.set === 'zh' ? h('div', { class: 'clines', html: `<svg viewBox="0 0 ${cols * 100} ${rows * 100}">${[...Array(rows)].map((_, i) => `<path d="M50 ${i * 100 + 50} H${cols * 100 - 50}"/>`).join('')}${[...Array(cols)].map((_, i) => `<path d="M${i * 100 + 50} 50 V${rows * 100 - 50}"/>`).join('')}</svg>` }) : null;
      const men = rest.map(q => pos(h('div', { class: 'cman' }, chessPic(t.set, q[0], true)), [q[1], q[2]])), food = pos(h('div', { class: 'cman cfood' }, chessPic(t.set, r.food[0], false)), [r.food[1], r.food[2]]), me = pos(h('div', { class: 'cman cme' }, chessPic(t.set, r.me[0], true)), at);
      host.replaceChildren(...[lines, ...spots, ...men, food, me].filter(Boolean));
      const can = () => chessMoves(r.me[0], at, r.size, r.food, rest), show = () => { const c = can().map(String); spots.forEach(s => { const on = dots && c.includes(s.dataset.at); s.classList.toggle('can', on); s.classList.toggle('bad', on && bitten && hit(s.dataset.at.split(',').map(Number))); }); };
      const to = async spot => {
        if (busy || String(spot) === String(at)) return pos(me, at);
        if (!can().some(c => String(c) === String(spot))) { slips++; dots = true; show(); pos(me, at); me.classList.remove('shake'); void me.offsetWidth; me.classList.add('shake'); fb.textContent = 'It can not go there. Try a dot!'; return pop(220); }
        busy = true; at = spot; pos(me, at); fb.textContent = ''; pop(520); await wait(320);
        if (hit(at)) {   // the other piece takes her: back to the start of this round
          slips++; spots.forEach(s => s.classList.remove('can')); await wait(250); if (!p.isConnected) return;
          pos(food, at); food.classList.add('takes'); me.classList.add('gone'); hotSound('munch'); fb.textContent = 'Oh no! ' + (t.foe || 'Grandad') + (t.set === 'zh' ? ' ate' : ' took') + ' your piece! ' + CHESS_TAKES[r.food[0]];
          await wait(2200); if (!p.isConnected) return; food.classList.remove('takes'); pos(food, r.food.slice(1)); at = r.me.slice(1); pos(me, at); me.classList.remove('gone'); dots = bitten = true; busy = false; return show();
        }
        if (String(at) !== String(r.food.slice(1))) { busy = false; return show(); }
        food.classList.add('gone'); hotSound('munch'); await wait(700); if (!p.isConnected) return;
        n++; if (n < t.rounds.length) return round();
        steps.replaceChildren(...t.rounds.map(() => h('i', { class: 'did' }))); spots.forEach(s => { s.classList.remove('can'); s.disabled = true; }); track('en:read', !slips, t.title);
        fb.innerHTML = esc(t.why || 'Good move!') + plusCoins(reward(true, t.coins || 8, 'Played chess')); contBtn(p, done, true);
      };
      me.onpointerdown = e => {
        if (busy) return; e.preventDefault(); const b = host.getBoundingClientRect(), z = b.width / host.offsetWidth || 1; let moved = false; me.classList.add('lift');
        const move = ev => { if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 8) return; moved = true; me.style.left = (ev.clientX - b.left) / z + 'px'; me.style.top = (ev.clientY - b.top) / z + 'px'; };
        const up = ev => { ['pointermove', 'pointerup', 'pointercancel'].forEach(k => removeEventListener(k, k === 'pointermove' ? move : up)); me.classList.remove('lift'); if (!moved || ev.type !== 'pointerup') return pos(me, at);
          const a = Math.floor((ev.clientX - b.left) / b.width * cols), c = Math.floor((ev.clientY - b.top) / b.height * rows); if (a < 0 || c < 0 || a >= cols || c >= rows) return pos(me, at); to([a, c]); };
        addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      };
      show();
      // For the tests: the shortest way.
      play = async () => { const seen = { [String(at)]: null }, q = [at]; while (q.length) { const s = q.shift(); if (String(s) === String(r.food.slice(1))) { const way = []; let k = String(s); while (seen[k] !== null) { way.unshift(k.split(',').map(Number)); k = seen[k]; } for (const w of way) await to(w); return true; } chessMoves(r.me[0], s, r.size, r.food, rest).forEach(m => { if (!hit(m) && !(String(m) in seen)) { seen[String(m)] = String(s); q.push(m); } }); } return false; };
    };
    p.append(h('div', { class: 'cgame' }, host, h('div', { class: 'cside' }, h('div', { class: 'q' }, t.ask), rule, steps, fb)));
    round(); window.__match = { solve: async () => { for (let i = 0; i < t.rounds.length; i++) if (!await play()) return false; return true; } };
  });
};
