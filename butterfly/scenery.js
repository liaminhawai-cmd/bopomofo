/* Moving scenery behind the story: clouds, skylines, hills, waves, rain, stars.
   The picture itself is in scene-art.js; this adds what moves over it. */
const SCENE_KIND = {
  shop: 'indoor', cheese: 'indoor', amahouse: 'indoor', seven: 'indoor', airport: 'indoor', mrt: 'tunnel',
  street: 'city', taxi: 'city', twstreet: 'city', market: 'city', temple: 'temple',
  park: 'hills', twpark: 'hills', beach: 'beach', van: 'beach', kildapier: 'beach', lunapark: 'city', platform: 'indoor', stairtop: 'city', tea: 'city', lakes: 'beach',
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
  // 包包 and the claw machine. In: he runs at the slot and hops in, then he comes up between the toys (game.css). Grab: the claw goes to him, down, shuts, and lifts him. Out: he falls, and he shoots out of the slot with the sock.
  clawin: st => slotHop(st, true), clawout: st => slotHop(st, false),
  clawgrab: () => { if (!window.__fast) [[0, 300], [180, 300], [360, 300], [700, 240], [880, 220], [1060, 200], [1450, 160], [1520, 140], [1900, 320], [2100, 360], [2300, 400]].forEach(([ms, f]) => setTimeout(() => { if ($('stage').dataset.act === 'clawgrab') pop(f); }, ms)); return h('i'); },
  clawbao: () => h('i'),
  // Down the Great Wall on a pillow (外公), or on 包包 (Butterfly). The camera goes with them: the wall, the towers and the hills rush past.
  wallslide: st => wallRide(['agong'], 'pillow'),
  baoslide: st => wallRide(['bf', 'bao'], ''),
  // Dusty bites the sandwich. The jelly shoots out of the back, up and over, and lands on Grandad's head. Only then does he wear it.
  jellyshot: st => {
    const from = st.querySelector('.av[data-id=dusty] .fig'), to = st.querySelector('.av[data-id=grandad]'); if (!from || !to || window.__fast) return null;
    const z = st.getBoundingClientRect().width / st.offsetWidth || 1, s = st.getBoundingClientRect(), f = from.getBoundingClientRect(), g = to.querySelector('.fig').getBoundingClientRect(), size = f.width / z * .5;
    const p = (x, y) => [(x - s.left) / z, (y - s.top) / z], a = p(f.left + f.width * .72, f.top + f.height * .74), b = p(g.left + g.width * .5, g.top + g.height * .06), top = Math.min(a[1], b[1]) - s.height / z * .2;
    const blob = h('div', { class: 'jellyfly', style: `width:${size}px;height:${size * .7}px;margin:${-size * .35}px ${-size / 2}px`, html: '<svg viewBox="0 0 100 70"><path d="M8 58 Q0 30 24 20 Q40 2 64 12 Q92 14 94 42 Q98 64 74 60 Q60 70 44 61 Q24 70 8 58Z" fill="#7ed957" stroke="#3b2a3d" stroke-width="4"/><ellipse cx="38" cy="24" rx="12" ry="6" fill="#fff" opacity=".7"/></svg>' });
    const box = h('div', { class: 'jellyact' }, blob, ...Array.from({ length: 7 }, (_, i) => h('i', { style: `left:${b[0]}px;top:${b[1]}px;--x:${(i - 3) * 26}px;--y:${-34 - (i * 17) % 40}px` })));
    to.classList.add('jellywait');
    const pts = Array.from({ length: 13 }, (_, i) => { const k = i / 12, u = 1 - k; return { transform: `translate(${u * u * a[0] + 2 * u * k * (a[0] + b[0]) / 2 + k * k * b[0]}px, ${u * u * a[1] + 2 * u * k * (top * 2 - (a[1] + b[1]) / 2) + k * k * b[1]}px) rotate(${k * 420}deg) scale(${.3 + .7 * Math.min(1, k * 4)}, ${(.3 + .7 * Math.min(1, k * 4)) * (i % 2 ? .82 : 1.12)})` }; });
    const chomp = from.animate([{}, { transform: 'scale(1.06, .92)' }, {}], { duration: 260, delay: 250 }), fly = blob.animate(pts, { duration: 1100, delay: 450, fill: 'both' });
    const late = [setTimeout(() => pop(190), 280), setTimeout(() => hotSound('swish'), 450)], land = () => to.classList.remove('jellywait');
    fly.onfinish = () => { if (!box.isConnected) return; blob.remove(); land(); box.classList.add('splat'); hotSound('splash'); to.querySelector('.fig').animate([{}, { transform: 'scale(1.12, .84)' }, { transform: 'scale(.95, 1.06)' }, {}], { duration: 420 }); };
    box.stop = () => { late.forEach(clearTimeout); fly.cancel(); chomp.cancel(); land(); };
    return box;
  },
  // 包包 and the flowers.
  sneeze: st => {
    const el = st.querySelector('.av[data-id=bao]'); if (!el) return null; el.classList.remove('did-sneeze'); void el.offsetWidth; el.classList.add('did-sneeze'); setTimeout(() => el.classList.remove('did-sneeze'), 1900);
    const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(); if (!window.__fast) setTimeout(() => { pop(260); setTimeout(() => pop(180), 90); }, 900);
    return h('div', { class: 'sneezeact', style: `left:${r.left + r.width / 2 - s.left}px;bottom:${s.bottom - r.bottom + r.height * .35}px` }, ...Array.from({ length: 12 }, (_, i) => h('i', { style: `--x:${(i % 2 ? 1 : -1) * (6 + i * 2.1)}cqw;--y:${-(i * 7 % 23) + 4}cqh;--c:${['#f59ab8', '#ffd45e', '#fff', '#b58ae0'][i % 4]}` })));
  }
};
ACTS.clawin.brings = ACTS.clawout.brings = 'bao';
function slotHop(st, into) {
  if (window.__fast) return null;
  const SOCK = '<svg viewBox="-26 -12 84 116"><path d="M-20 0 H16 V52 Q16 62 30 68 L50 76 Q62 96 34 98 L-4 88 Q-22 80 -20 60Z" fill="#6cb04e" stroke="#3b2a3d" stroke-width="6" stroke-linejoin="round"/><path d="M-23 -6 H19 V14 H-23Z" fill="#fff" stroke="#3b2a3d" stroke-width="6"/></svg>';
  const box = h('div', { class: 'slotact' }), late = [], anims = [], av = () => st.querySelector('.castrow .av[data-id=bao]'), z = st.getBoundingClientRect().width / st.offsetWidth || 1, s = st.getBoundingClientRect(), wait = (f, ms) => late.push(setTimeout(() => { if (box.isConnected) f(); }, ms));
  const slot = artPoint([407, 398]) || [34, 57], S0 = [slot[0] / 100 * st.offsetWidth, slot[1] / 100 * st.offsetHeight];
  const mid = r => [(r.left + r.width / 2 - s.left) / z, (r.top + r.height * .6 - s.top) / z, r.width / z, r.height / z];
  const fly = (el, a, b, up, ms, k0, k1, spin) => { const pts = Array.from({ length: 15 }, (_, i) => { const k = i / 14, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * up; return { transform: `translate(${x}px, ${y}px) rotate(${spin * k}deg) scale(${k0 + (k1 - k0) * k})` }; }), q = el.animate(pts, { duration: ms, fill: 'both' }); anims.push(q); return q; };
  const doll = r => { const b = h('div', { class: 'slotbao', style: `width:${r[2]}px;height:${r[3]}px;margin:${-r[3] * .6}px 0 0 ${-r[2] / 2}px` }, figure('bao')); box.append(b); return b; };
  if (into) {
    const a = av(), r0 = a && a.querySelector('.fig').getBoundingClientRect(); if (!r0 || !r0.width) return null; const r = mid(r0), b = doll(r);
    pop(420); fly(b, r, S0, st.offsetHeight * .3, 850, 1, .3, -360); wait(() => { b.remove(); pop(190); }, 850); [1500, 1620, 1760].forEach((ms, i) => wait(() => pop(300 + i * 90), ms));
  } else {
    wait(() => { const a = av(); if (!a) return; a.classList.add('slotwait'); }, 0); pop(520); wait(() => pop(150), 420); [620, 720, 820].forEach((ms, i) => wait(() => pop(210 - i * 20), ms));   // he rattles down inside
    wait(() => {
      const a = av(); if (!a) return; const r = mid(a.querySelector('.fig').getBoundingClientRect()), b = doll(r), sock = h('div', { class: 'slotsock', style: `width:${r[2] * .36}px`, html: SOCK }); box.append(sock); pop(880);
      fly(b, S0, r, st.offsetHeight * .16, 700, .25, 1, 360); fly(sock, S0, [r[0] + r[2] * 1.15, r[1] + r[3] * .12], st.offsetHeight * .3, 1000, .3, 1, -280);
      wait(() => { b.remove(); a.classList.remove('slotwait'); pop(130); a.querySelector('.fig').animate([{ transform: 'scale(1.35, .55)', transformOrigin: '50% 100%' }, { transform: 'scale(.9, 1.15)', transformOrigin: '50% 100%' }, { transform: 'none', transformOrigin: '50% 100%' }], { duration: 420 }); }, 700);
    }, 980);
  }
  box.stop = () => { late.forEach(clearTimeout); anims.forEach(x => x.cancel()); st.querySelectorAll('.slotwait').forEach(x => x.classList.remove('slotwait')); };
  return box;
}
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

function wallRide(who, seat) {
  const R = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const hills = f => `<path d="M0 260 Q150 90 300 210 T600 180 T900 230 T1200 260 V900 H0Z" fill="${f}"/>`, twice = (w, a) => a + `<g transform="translate(${w} 0)">${a}</g>`;
  // One piece of wall, 600 long: the back edge with its teeth, the path with snow on it, and a tower.
  const wall = R(0, 330, 600, 44, '#a99875') + many(8, i => R(i * 75, 300, 46, 34, '#b8a684', 3)) + R(0, 372, 600, 150, '#ddd0b4') + many(10, i => R(i * 60, 372 + (i % 3) * 46, 3, 50, '#c4b48f')) + many(5, i => `<ellipse cx="${60 + i * 126}" cy="${402 + (i * 37) % 90}" rx="62" ry="11" fill="#fff"/>`)
    + `<g transform="translate(330 330)">` + R(-70, -170, 140, 200, '#b8a684', 4) + R(-82, -190, 164, 24, '#a39070', 4) + many(4, i => R(-82 + i * 46, -214, 26, 28, '#a39070', 3)) + many(2, i => R(-44 + i * 52, -130, 30, 44, '#5e5040', 14)) + '</g>';
  const front = R(0, 522, 600, 260, '#9c8b69') + many(8, i => R(i * 75 + 20, 494, 46, 34, '#ad9b78', 3)) + many(16, i => R((i * 75) % 600 + (i > 7 ? 30 : 0), 545 + (i > 7 ? 44 : 0), 60, 34, '#a69471', 3)) + many(8, i => `<ellipse cx="${i * 75 + 43}" cy="494" rx="25" ry="6" fill="#fff"/>`);
  const el = h('div', { class: 'wallride' }, h('div', { class: 'wrpic', html: `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice"><rect width="1200" height="700" fill="#cfe6f2"/><g class="wrfar">${twice(1200, hills('#b3c4b4'))}</g><g class="wrmid"><g transform="translate(0 90)">${twice(1200, hills('#93a688'))}</g></g><g transform="rotate(17 600 400)"><g transform="translate(-300 0)"><g class="wrwall">${many(4, i => `<g transform="translate(${i * 600} 0)">${wall}</g>`)}</g></g></g></svg>` }));
  const men = h('div', { class: 'wrider ' + (seat || 'onbao') }, h('div', { class: 'wrsnow' }, ...Array.from({ length: 10 }, (_, i) => h('i', { style: `--d:-${(i * .09).toFixed(2)}s;--y:${(i * 37) % 60 - 20}%;--s:${.6 + (i % 4) * .3}` }))), ...who.map(id => { const a = h('div', { class: 'av wr-' + id }, figure(id)); wear(a, id === 'bao' ? 'cross' : 'laugh'); return a; }),
    seat ? h('div', { class: 'wrseat', html: '<svg viewBox="0 0 220 90"><path d="M16 26 Q110 4 204 26 Q214 52 202 78 Q110 92 18 78 Q6 52 16 26Z" fill="#fff" stroke="#3b2a3d" stroke-width="5"/><path d="M34 40 Q110 24 186 40" fill="none" stroke="#a9c4e8" stroke-width="6"/><path d="M64 34 q-12 -26 12 -28 q20 2 14 28Z M130 34 q-6 -26 14 -28 q24 2 12 28Z" fill="#5b3b35" stroke="#3b2a3d" stroke-width="4"/></svg>' }) : null);
  el.append(men, h('div', { class: 'wrpic wrfront', html: `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice"><g transform="rotate(17 600 400)"><g transform="translate(-300 0)"><g class="wrwall">${many(4, i => `<g transform="translate(${i * 600} 0)">${front}</g>`)}</g></g></g></svg>` }));
  if (!window.__fast) [900, 700, 520, 400].forEach((f, i) => setTimeout(() => { if (el.isConnected) pop(f); }, i * 130));
  return el;
}
