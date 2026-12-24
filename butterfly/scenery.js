/* Moving scenery behind the story: clouds, skylines, hills, waves, rain, stars.
   The picture itself is in scene-art.js; this adds what moves over it. */
const SCENE_KIND = {
  shop: 'indoor', cheese: 'indoor', amahouse: 'indoor', seven: 'indoor', airport: 'indoor', mrt: 'tunnel',
  street: 'city', taxi: 'city', twstreet: 'city', market: 'city', temple: 'temple',
  park: 'hills', twpark: 'hills', beach: 'beach', van: 'beach', lakes: 'beach',
  sky: 'flying', plane: 'flying', night: 'night', claw: 'night', stall: 'night',
  storm: 'storm', rainy: 'rain', marsh: 'hills', twair: 'indoor', cabin: 'cabin', cabinstorm: 'cabin'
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
  // The claw goes down, grabs the sock, drops it, and does it again.
  clawsock: () => h('div', { class: 'clawact', html: '<svg viewBox="0 0 200 420"><g class="clawarm"><path d="M100 -400 V60" stroke="#7a8496" stroke-width="9"/><path d="M76 56 H124 V84 H76Z" fill="#c3ccd8" stroke="#3b2a3d" stroke-width="5"/><path class="cl" d="M80 82 Q36 104 44 156 L62 170" fill="none" stroke="#7a8496" stroke-width="12" stroke-linecap="round"/><path class="cr" d="M120 82 Q164 104 156 156 L138 170" fill="none" stroke="#7a8496" stroke-width="12" stroke-linecap="round"/></g><g class="clawthing"><path d="M80 330 H112 V376 Q112 386 124 390 L142 396 Q154 414 128 416 L94 408 Q78 402 80 384Z" fill="#6cb04e" stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round"/><path d="M78 326 H114 V342 H78Z" fill="#fff" stroke="#3b2a3d" stroke-width="5"/></g></svg>' }),
  // 包包 and the flowers.
  sneeze: st => {
    const el = st.querySelector('.av[data-id=bao]'); if (!el) return null; el.classList.remove('did-sneeze'); void el.offsetWidth; el.classList.add('did-sneeze'); setTimeout(() => el.classList.remove('did-sneeze'), 1900);
    const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(); if (!window.__fast) setTimeout(() => { pop(260); setTimeout(() => pop(180), 90); }, 900);
    return h('div', { class: 'sneezeact', style: `left:${r.left + r.width / 2 - s.left}px;bottom:${s.bottom - r.bottom + r.height * .35}px` }, ...Array.from({ length: 12 }, (_, i) => h('i', { style: `--x:${(i % 2 ? 1 : -1) * (6 + i * 2.1)}cqw;--y:${-(i * 7 % 23) + 4}cqh;--c:${['#f59ab8', '#ffd45e', '#fff', '#b58ae0'][i % 4]}` })));
  }
};
function stageAct(name) {
  const st = $('stage'), was = st.querySelector('.actnow'); if (was) { if (was.dataset.act === name) return; was.remove(); }
  const el = name && ACTS[name] && ACTS[name](st); if (!el) return;
  el.classList.add('actnow'); el.dataset.act = name; el.setAttribute('aria-hidden', 'true'); st.append(el);
}
