/* Moving scenery behind the story: clouds, skylines, hills, waves, rain, stars.
   The picture itself is in scene-art.js; this adds what moves over it. */
const SCENE_KIND = {
  shop: 'indoor', cheese: 'indoor', amahouse: 'indoor', seven: 'indoor', airport: 'indoor', mrt: 'tunnel',
  street: 'city', taxi: 'city', twstreet: 'city', market: 'city', temple: 'temple',
  park: 'hills', twpark: 'hills', beach: 'beach', van: 'beach', lakes: 'beach',
  sky: 'flying', plane: 'flying', night: 'night', nightgate: 'night', claw: 'night', stall: 'night',
  storm: 'storm', rainy: 'rain', marsh: 'hills', sockday: 'hills', tramshops: 'city', tramstop: 'city', trammilk: 'city', tramfull: 'city', bingate: 'hills', binbanana: 'hills', marshdunny: 'hills', marshlamp: 'hills', marshroom: 'indoor', marshbath: 'indoor', marshkitchen: 'indoor', twair: 'indoor', cabin: 'cabin', cabinstorm: 'cabin'
};
function rnd(a, b) { return a + Math.random() * (b - a); }
function clouds(n, fast) {
  return Array.from({ length: n }, (_, i) => h('div', { class: 'cloud', style: `top:${fast ? rnd(4, 60) : rnd(5, 13)}%;--s:${rnd(0.6, 1.3)};animation-duration:${fast ? rnd(7, 12) : rnd(40, 80)}s;animation-delay:-${rnd(0, fast ? 12 : 80)}s` }));
}
function scenery(bgId) {
  const kind = SCENE_KIND[bgId] || 'city', out = [world(bgId)];
  if (['hills', 'beach', 'temple'].includes(kind) && bgId !== 'rainy') out.push(...clouds(2));
  if (kind === 'flying') out.push(...clouds(5, true));
  if (kind === 'storm' || kind === 'rain') out.push(h('div', { class: 'rainfall side' + (kind === 'storm' ? ' hard' : '') }));
  if (bgId === 'stall') out.push(stinkCloud());
  if (bgId === 'night' || bgId === 'stall') out.push(marketSteam(bgId === 'night' ? [14, 28, 46, 60, 82] : [22, 78]));
  if (kind === 'storm') out.push(h('div', { class: 'flash' }));
  return h('div', { class: 'scenery k-' + kind }, ...out);
}

// The smell of the stinky tofu is so big that it has its own rain cloud.
function stinkCloud() {
  const drops = Array.from({ length: 9 }, (_, i) => `<path class="sdrop" style="animation-delay:-${(i * .37 % 1.1).toFixed(2)}s" d="M${46 + i * 21} 112 q-7 13 0 16 q7 -3 0 -16Z" fill="#b9cf6a" stroke="#5c6b2c" stroke-width="2.5"/>`).join('');
  return h('div', { class: 'stink', html: `<svg viewBox="0 0 270 190">${drops}<g class="puffs"><path d="M38 108 Q8 104 14 76 Q20 50 52 56 Q60 18 104 24 Q134 -4 168 22 Q214 16 216 56 Q254 54 254 84 Q252 110 222 108Z" fill="#8e9b5a" stroke="#4d5629" stroke-width="5" stroke-linejoin="round"/><path d="M50 70 Q58 46 84 50 M120 40 Q140 22 166 40" fill="none" stroke="#b7c37e" stroke-width="6" stroke-linecap="round"/></g></svg>` });
}
function marketSteam(at) {
  return h('div', { class: 'msteam' }, ...at.flatMap((x, i) => [0, 1, 2].map(k => h('i', { style: `left:${x + k * 2.2 - 2}%;animation-delay:-${((i * 1.3 + k * 1.1) % 3.4).toFixed(1)}s;--s:${(.8 + (i + k) % 3 * .25).toFixed(2)}` }))));
}

/* ---------- Something moves in the picture, for one line: { act: 'clawsock' } ---------- */
const ACTS = {
  // 包包 and the flowers.
  sneeze: st => {
    const el = st.querySelector('.av[data-id=bao]'); if (!el) return null; el.classList.remove('did-sneeze'); void el.offsetWidth; el.classList.add('did-sneeze'); setTimeout(() => el.classList.remove('did-sneeze'), 1900);
    const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(); if (!window.__fast) setTimeout(() => { pop(260); setTimeout(() => pop(180), 90); }, 900);
    return h('div', { class: 'sneezeact', style: `left:${r.left + r.width / 2 - s.left}px;bottom:${s.bottom - r.bottom + r.height * .35}px` }, ...Array.from({ length: 12 }, (_, i) => h('i', { style: `--x:${(i % 2 ? 1 : -1) * (6 + i * 2.1)}cqw;--y:${-(i * 7 % 23) + 4}cqh;--c:${['#f59ab8', '#ffd45e', '#fff', '#b58ae0'][i % 4]}` })));
  }
};
function stageAct(name) {
  const st = $('stage'), was = st.querySelector('.actnow'); st.dataset.act = name || '';   // some acts are part of the picture (the claw machine): game.css
  if (was) { if (was.dataset.act === name) return; if (was.stop) was.stop(); was.remove(); }
  const el = name && ACTS[name] && ACTS[name](st); if (!el) return;
  el.classList.add('actnow'); el.dataset.act = name; el.setAttribute('aria-hidden', 'true'); st.append(el);
}
/* Goldie, the stick and the park gate (shorts.js). He runs up to the gate, the two ends of the stick hit the posts, and he bounces back. */
function goldieAct(st, how) {
  const av = id => st.querySelector('.castrow .av[data-id=' + id + ']'), g = av('goldie'), gate = st.querySelector('.gate'), box = h('div', { class: 'goldieact' }), on = [], late = [];   // on, late: to stop it when she goes on
  if (!g || !gate || window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const go = (el, frames, o) => { const a = el.animate(frames, o); on.push(a); return a; }, after = (ms, f) => late.push(setTimeout(f, ms));
  box.stop = () => { late.forEach(clearTimeout); on.forEach(a => a.cancel()); };
  const s = st.getBoundingClientRect(), f = g.querySelector('.fig').getBoundingClientRect(), a = g.getBoundingClientRect(), p = gate.getBoundingClientRect(), zoom = s.width / st.offsetWidth || 1;
  const feet = `${(f.left + f.width / 2 - a.left) / zoom}px ${(f.bottom - a.top) / zoom}px`; g.style.transformOrigin = feet;
  const k = Math.max(.55, Math.min(.95, p.width * 1.3 / (f.width * 2.1))), dx = (p.left + p.width / 2 - f.left - f.width / 2) / zoom, dy = (p.bottom - f.bottom) / zoom;
  const to = (t, sc, r = 0, sx = 1, sy = 1) => ({ transform: `translate(${dx * t}px, ${dy * t}px) rotate(${r}deg) scale(${sc * sx}, ${sc * sy})` });
  const bonk = (big, wait) => {
    const run = big ? 380 : 620, far = big ? 1.3 : 1.12, from = big ? -.5 : -.2;
    go(g, [{ ...to(from, far), easing: 'ease-in' }, { ...to(1, k), offset: .34, easing: 'linear' }, { ...to(1, k, 0, 1.25, .72), offset: .42 }, { ...to(.75, k * 1.05, big ? -16 : -7), offset: .56 }, { ...to(.2, .95, big ? 12 : 5), offset: .74 }, { ...to(-.05, 1.03, big ? -6 : -2), offset: .88 }, to(0, 1)], { duration: run / .34, delay: wait, fill: 'backwards' });
    after(wait + run, () => {
      pop(big ? 90 : 120); setTimeout(() => pop(big ? 60 : 85), 70); if (big) setTimeout(() => pop(140), 160);
      const d = big ? 13 : 6; go(gate, [0, d, -d, d * .7, -d * .5, d * .3, 0].map(x => ({ transform: `translateX(${x}px) rotate(${x / 5}deg)` })), { duration: big ? 900 : 550 });
      const y = (p.bottom - s.top) / zoom - f.height * k * .52 / zoom; [p.left, p.right].forEach(x => burst(st, (x - s.left) / zoom, y, '⭐', big ? 9 : 5));
      if (big) { box.append(...Array.from({ length: 14 }, (_, i) => h('i', { class: 'leaf', style: `left:${4 + i * 7}%;--d:${(i * 7 % 10) / 10}s;--x:${(i % 2 ? 1 : -1) * (3 + i % 4)}cqw` }))); }
    });
  };
  const trot = (sc, t, ms) => go(g, [to(t, sc, -2), { ...to(t, sc, 2, .97, 1.05), offset: .5 }, to(t, sc, -2)], { duration: ms, iterations: Infinity });
  if (how === 'ready') { go(g, [to(0, 1), to(-.2, 1.12)], { duration: 500 }).onfinish = () => trot(1.12, -.2, 300); }
  if (how === 'readybig') { go(g, [to(0, 1), to(-.5, 1.3)], { duration: 900 }).onfinish = () => trot(1.3, -.5, 170); }
  if (how === 'bonk') bonk(false, 100); if (how === 'bigbonk') bonk(true, 100);
  // He turns round and runs off, past the gate, and in again from the other side.
  if (how === 'turn') {
    const w = s.width / zoom;
    go(g.querySelector('.fig'), [{ transform: 'none' }, { transform: 'rotate(-14deg)', offset: .12 }, { transform: 'rotate(0) scaleX(-1)', offset: .24 }, { transform: `translate(${w * .2}px, -4cqh) scaleX(-1) rotate(4deg)`, offset: .36 }, { transform: `translate(${w * .95}px, 0) scaleX(-1)`, offset: .55 }, { transform: `translate(${w * .95}px, 0) scaleX(-1)`, offset: .56 }, { transform: `translate(${-w * .95}px, 0) scaleX(-1)`, offset: .57 }, { transform: `translate(${-w * .95}px, 0) scaleX(-1)`, offset: .58 }, { transform: 'none' }], { duration: 3400 });
    go(g.querySelector('.an'), [{ opacity: 1 }, { opacity: 0, offset: .3 }, { opacity: 0, offset: .92 }, { opacity: 1 }], { duration: 3400 });
  }
  // Two friends push. He does not move at all.
  const push = () => [['bf', 1], ['tiny', -1]].forEach(([id, way]) => { const el = av(id); if (!el) return; const r = el.getBoundingClientRect(), gap = way * Math.max(0, Math.abs(a.left + a.width / 2 - r.left - r.width / 2) - r.width * .5 - a.width * .32) / zoom;
    go(el, [{ transform: 'none' }, { transform: `translateX(${gap}px) rotate(${way * 9}deg)` }], { duration: 500, fill: 'forwards' }).onfinish = () => go(el, [{ transform: `translateX(${gap}px) rotate(${way * 9}deg)` }, { transform: `translateX(${gap * .93}px) rotate(${way * 14}deg)` }], { duration: 260, iterations: Infinity, direction: 'alternate' }); });
  if (how === 'push' || how === 'hug') push();
  if (how === 'hug') go(g, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }], { duration: 200, iterations: Infinity, direction: 'alternate' });
  if (how === 'throw') {
    const b = av('bf'), r = b.getBoundingClientRect(), ball = h('i', { class: 'ball' }), x0 = (r.left + r.width * .8 - s.left) / zoom, y0 = (r.top + r.height * .45 - s.top) / zoom, x1 = (p.left + p.width * .27 - s.left) / zoom, y1 = (p.top - s.top) / zoom; box.append(ball);
    const y2 = (p.bottom - s.top) / zoom - 14;
    go(ball, [{ transform: `translate(${x0}px, ${y0}px) scale(1.2)`, easing: 'ease-out' }, { transform: `translate(${(x0 + x1) / 2}px, ${Math.max(6, y1 - 34)}px)`, offset: .4, easing: 'ease-in' }, { transform: `translate(${x1}px, ${y2}px) scale(.55)`, offset: .75 }, { transform: `translate(${x1 + 10}px, ${y2 - 26}px) scale(.52)`, offset: .87 }, { transform: `translate(${x1 + 18}px, ${y2}px) scale(.5)` }], { duration: 1500, delay: 400, fill: 'both' });
  }
  return box;
}
[['goldready', 'ready'], ['goldreadybig', 'readybig'], ['goldbonk', 'bonk'], ['goldbigbonk', 'bigbonk'], ['goldturn', 'turn'], ['goldpush', 'push'], ['goldhug', 'hug'], ['goldball', 'throw']].forEach(([n, how]) => { ACTS[n] = st => goldieAct(st, how); });
