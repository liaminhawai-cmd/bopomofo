/* Chapter 12 (ep12.js): what only that chapter needs. The town she walks around in is in walk.js.
   fx: 'storm' | 'gloom' on a scene: a dark, scary picture. A line can change it: { fx: '' } puts the light back on.
   ACTS shadow, bolt; TASKS dress, eyes, sameone, drum; lines in Spanish that she does not have to understand: { es: '...', only: true }. */

/* ─── Light ─── */
const FX_LAYER = {
  storm: () => [h('div', { class: 'fxdark' }), h('div', { class: 'fxrain' }), h('div', { class: 'fxbolt' })],
  stars: () => [h('div', { class: 'fxstars' }, ...Array.from({ length: 30 }, (_, i) => h('i', { style: `left:${(i * 37) % 100}%;top:${(i * 23) % 44}%;animation-delay:-${i * .3}s` }))) ],
  gloom: () => [h('div', { class: 'fxdark' }), h('div', { class: 'fxmist' })]
};
function fxNow(sc) {
  let fx = sc.fx || ''; (sc.lines || []).slice(0, cur.line).forEach(l => { const f = Array.isArray(l) && l[2]; if (f && f.fx !== undefined) fx = f.fx; });
  const st = $('stage'), was = st.querySelector('.fxlayer'); if ((was ? was.dataset.fx : '') === fx) return;
  if (was) { was.classList.add('off'); setTimeout(() => was.remove(), 900); }
  if (fx) st.append(h('div', { class: 'fxlayer fx-' + fx, 'data-fx': fx, 'aria-hidden': 'true' }, ...FX_LAYER[fx]()));
}
const stageNowPlain = stageNow;
stageNow = function (sc, quiet) { stageNowPlain(sc, quiet); fxNow(sc); };
// A low sound: something big is near.
const rumble = (n = 3) => { if (!window.__fast) for (let i = 0; i < n; i++) setTimeout(() => { pop(52); setTimeout(() => pop(44), 90); }, i * 520); };
const WING_SHADOW = '<svg viewBox="0 0 600 300"><path d="M300 90 Q330 40 372 34 L366 62 Q386 66 398 84 L352 104 Q340 128 346 150 Q440 40 590 30 Q548 82 560 130 Q500 118 486 166 Q440 146 414 192 Q376 176 350 214 Q420 250 470 236 L452 262 Q380 284 300 246 Q240 226 214 190 Q180 150 140 172 Q120 122 70 134 Q76 82 10 40 Q180 40 258 140 Q272 110 300 90Z" fill="#0b0716"/></svg>';
Object.assign(ACTS, {
  // Ama's card, big enough to look at. It is the same photo as the rock she gets to in the end.
  rockcard: () => { const c = PHOTOS.rockbridge; return h('div', { class: 'rockcard noruby' }, h('img', { src: c.src, alt: 'A big rock in the sea, with lots of steps' }), h('b', {}, 'Wish you were here!'), h('small', {}, '📷 ' + c.by + ', ' + c.lic)); },
  shadow: () => { rumble(3); return h('div', { class: 'wingglow' }, h('div', { class: 'wingshadow', html: WING_SHADOW })); },
  bolt: () => { if (!window.__fast) { pop(70); setTimeout(() => pop(50), 80); setTimeout(() => pop(42), 200); } return h('div', { class: 'boltact' }); },
  toast: st => { if (!window.__fast) [180, 260, 420, 640].forEach((f, i) => setTimeout(() => pop(f), i * 60)); return h('div', { class: 'toastact' }, ...Array.from({ length: 16 }, (_, i) => h('i', { style: `--x:${(i * 53) % 100}%;--d:${(i * .07).toFixed(2)}s;--s:${.6 + (i % 4) * .3}` }))); }
});
Object.assign(SCENE_KIND, { kitchennight: 'indoor', castle: 'hills', dragonriver: 'hills', dragonawake: 'hills', bermeo: 'beach', rockbridge: 'beach', rocksteps: 'beach', rockair: 'beach', rocktop: 'beach', dragoncave: 'indoor' });

/* ─── Dressing up: { kind: 'dress', ask, say: [{ t: 'The helmet is on her head.', on: 'helmet' }, ...], also: ['bucket'] }
   Everything she needs is on the rack, with some things she does not. Any order. She drags it on to her, or taps it. t: what it says when it is on. */
const RACK = {
  helmet: ['20 -30 170 124', LOOKS.helmet], armour: ['52 122 96 78', LOOKS.armour], shield: ['0 126 96 106', LOOKS.shield], sword: ['130 30 74 200', LOOKS.sword],
  bucket: ['0 0 100 100', '<path d="M18 34 H82 L74 90 H26Z" fill="#9fb4c6" stroke="#3b2a3d" stroke-width="4"/><path d="M12 24 H88 V38 H12Z" fill="#c3d2de" stroke="#3b2a3d" stroke-width="4"/><path d="M20 24 Q50 -10 80 24" fill="none" stroke="#3b2a3d" stroke-width="4"/>'],
  mop: ['0 0 100 130', '<path d="M52 4 L46 84" stroke="#8d5a3c" stroke-width="9" stroke-linecap="round"/><path d="M24 84 H68 Q82 110 78 126 Q64 116 56 128 Q46 116 36 128 Q26 116 12 124 Q12 104 24 84Z" fill="#f3ead8" stroke="#3b2a3d" stroke-width="4"/>']
};
TASKS.dress = (t, reward, done) => {
  openPanel(t.title, p => {
    let left = t.say.length, tries = 0; const line = h('div', { class: 'q dresssay' }, t.ask), fb = h('div', { class: 'fb' }), me = h('div', { class: 'av dressme', 'data-id': 'bf' }, figure('bf')), rack = h('div', { class: 'dressrack noruby' });
    shuffle(t.say.map(x => x.on).concat(t.also || [])).forEach(k => rack.append(h('button', { class: 'dressbit', 'data-k': k, html: `<svg viewBox="${RACK[k][0]}">${RACK[k][1]}</svg>`, onclick: e => {
      const b = e.currentTarget, it = t.say.find(x => x.on === k); if (!left || b.disabled) return;
      if (!it) { tries++; b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); fb.textContent = t.no[k]; return; }
      pop([900, 700, 520, 430][left - 1] || 600); b.classList.add('gone'); b.disabled = true; me.querySelector('svg').insertAdjacentHTML('beforeend', '<g class="look dressin">' + LOOKS[k] + '</g>');
      if (--left) { fb.textContent = it.t; return; }
      track('en:read', !tries, t.title); line.textContent = t.done; fb.innerHTML = plusCoins(reward(true, tries ? 4 : 7, 'Read: ' + t.title)); contBtn(p, done, true);
    } })));
    p.append(line, h('div', { class: 'dressrow' }, me, rack), fb); window.__match = { solve: () => t.say.forEach(x => rack.querySelector(`[data-k=${x.on}]`).click()) };
  });
};

/* ─── Painting the eyes on the dragon boat. In Taiwan that is what wakes the dragon up before the race. She rubs with her finger until the eye is there. */
TASKS.eyes = (t, reward, done) => {
  openPanel(t.title, p => {
    const N = 26, got = [0, 0]; let last = null, down = false;
    const box = h('div', { class: 'eyeboard noruby', html: '<svg viewBox="-160 -14 920 344"><rect x="-160" y="-14" width="920" height="344" fill="#cdeaf6"/><path d="M-160 196 Q0 130 180 180 T520 172 T760 190 V330 H-160Z" fill="#9ccf86"/><path d="M-160 14 Q300 74 760 14" fill="none" stroke="#3b2a3d" stroke-width="4"/>' + Array.from({ length: 12 }, (_, i) => { const x = -140 + i * 78, y = 14 + 30 * (1 - Math.pow((x + 18 - 300) / 460, 2)); return `<path d="M${x} ${y} h36 l-18 30 Z" fill="${['#ff6b5e', '#ffd45e', '#f59ab8', '#fff'][i % 4]}" stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"/>`; }).join('') + '<rect x="-160" y="236" width="920" height="94" fill="#5fb4cf"/><g class="eyewave" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"><path d="M-150 262 q20 -12 40 0 t40 0 M-40 300 q20 -12 40 0 t40 0 M500 268 q20 -12 40 0 t40 0 M620 304 q20 -12 40 0 t40 0"/></g><path d="M60 330 Q70 226 170 210 H430 Q530 226 540 330Z" fill="#d9413a" stroke="#3b2a3d" stroke-width="7"/><path d="M78 288 H522" stroke="#ffd45e" stroke-width="12"/><g class="dhead"><path d="M150 330 Q96 250 110 170 Q130 60 300 56 Q470 60 490 170 Q504 250 450 330Z" fill="#35b0a2" stroke="#3b2a3d" stroke-width="7"/><path d="M168 78 Q150 30 96 10 M440 78 Q450 30 504 10" stroke="#e6c08a" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M190 262 Q300 220 410 262 Q420 330 300 330 Q180 330 190 262Z" fill="#7fd8c6" stroke="#3b2a3d" stroke-width="6"/><circle cx="268" cy="276" r="9" fill="#3b2a3d"/><circle cx="332" cy="276" r="9" fill="#3b2a3d"/><path d="M170 112 q42 -34 76 -6 M354 106 q38 -28 76 6" stroke="#ffd45e" stroke-width="17" stroke-linecap="round" fill="none"/>'
      + [212, 388].map((x, i) => `<g data-eye="${i}"><ellipse cx="${x}" cy="180" rx="52" ry="56" fill="#fff" stroke="#3b2a3d" stroke-width="7"/><g class="ink"></g></g>`).join('') + '</g><g class="eyebrush" pointer-events="none" transform="translate(560 170)"><path d="M14 -18 L74 -98" stroke="#a86f45" stroke-width="15" stroke-linecap="round"/><path d="M22 -30 L34 -45" stroke="#ffd45e" stroke-width="19"/><path d="M0 0 Q-4 -24 14 -36 L30 -24 Q24 -4 0 0Z" fill="#2b2028" stroke="#3b2a3d" stroke-width="3"/></g></svg>' }), svg = box.firstChild, brush = svg.querySelector('.eyebrush'), fb = h('div', { class: 'fb' });
    const finish = () => { svg.querySelectorAll('[data-eye]').forEach((g, i) => { g.querySelector('.ink').innerHTML = `<g class="eyelook"><circle cx="${[212, 388][i]}" cy="186" r="33" fill="#2b2028"/><circle cx="${[224, 400][i]}" cy="172" r="12" fill="#fff"/></g>`; }); };
    let over = false;
    const dab = (x, y) => {
      if (over) return; const i = Math.hypot(x - 212, y - 184) < 46 ? 0 : Math.hypot(x - 388, y - 184) < 46 ? 1 : -1; if (i < 0 || got[i] >= N) return;
      if (last && Math.hypot(x - last[0], y - last[1]) < 5) return; last = [x, y]; got[i]++;
      const cx = [212, 388][i], k = Math.min(1, 30 / (Math.hypot(x - cx, y - 184) || 1)); svg.querySelectorAll('.ink')[i].insertAdjacentHTML('beforeend', `<circle cx="${cx + (x - cx) * k}" cy="${184 + (y - 184) * k}" r="11" fill="#2b2028"/>`); if (got[i] % 6 === 0) pop(500 + got[i] * 12);
      if (got[i] >= N) pop(1040);
      if (got.every(n => n >= N)) { over = true; finish(); brush.remove(); fb.innerHTML = plusCoins(reward(true, 5, 'Painted the dragon\'s eyes')); setTimeout(() => svg.classList.add('awake'), 700); contBtn(p, done, true); }
    };
    const pt = e => { const r = svg.getBoundingClientRect(), k = Math.min(r.width / 920, r.height / 344); return [(e.clientX - r.left - r.width / 2) / k + 300, (e.clientY - r.top - r.height / 2) / k + 158]; };
    const at = e => { const q = pt(e); brush.setAttribute('transform', `translate(${q[0]} ${q[1]})`); if (down) dab(...q); };
    svg.onpointerdown = e => { down = true; at(e); try { svg.setPointerCapture(e.pointerId); } catch (x) {} }; svg.onpointermove = at; svg.onpointerup = svg.onpointercancel = () => { down = false; };
    p.append(h('div', { class: 'q' }, t.ask), box, fb); window.__match = { solve: () => [212, 388].forEach(x => { for (let i = 0; i < N + 2; i++) dab(x + 20 * Math.cos(i), 184 + 20 * Math.sin(i)); }) };
  });
};

/* ─── Is it him? What the note says, and what he says. { rows: [{ note: 'I have wings.', zh: '我沒有翅膀。', same: false, why }] } */
TASKS.sameone = (t, reward, done) => {
  openPanel(t.title, p => {
    let tries = 0, left = t.rows.length; const fb = h('div', { class: 'fb' });
    p.append(h('div', { class: 'q' }, t.ask), h('div', { class: 'samelist' }, h('div', { class: 'samehead' }, h('b', {}, '📜 The note'), h('b', { class: 'cjk', html: rubyHTML('阿水') }), h('span')), ...t.rows.map(r => {
      const row = h('div', { class: 'samerow' }), pick = v => { if (row.dataset.ok) return; if (v !== r.same) { tries++; fb.textContent = 'Read it again. ' + r.why; row.classList.remove('nope'); void row.offsetWidth; row.classList.add('nope'); return; }
        row.dataset.ok = 1; row.classList.add(v ? 'yes' : 'no'); pop(v ? 880 : 420); fb.textContent = ''; if (!--left) { track('zh:read', !tries, t.title); fb.innerHTML = esc(t.why) + plusCoins(reward(true, tries ? 4 : 7, 'Read: ' + t.title)); contBtn(p, done, true); } };
      row.append(h('span', { class: 'samenote' }, r.note), h('span', { class: 'cjk', html: rubyHTML(r.zh) }), h('span', { class: 'samebtns noruby' }, h('button', { 'aria-label': 'the same', 'data-v': 1, onclick: () => pick(true) }, '✓'), h('button', { 'aria-label': 'not the same', 'data-v': 0, onclick: () => pick(false) }, '✗'))); row.dataset.want = r.same ? 1 : 0; return row;
    })), fb); window.__match = { solve: () => p.querySelectorAll('.samerow').forEach(r => r.querySelector(`[data-v="${r.dataset.want}"]`).click()) };
  });
};

/* ─── The drum in the dragon boat race. Everybody rows when she hits it, and she counts by twos (then fives). { runs: [{ by: 2, to: 20 }, { by: 5, to: 40 }] } */
TASKS.drum = (t, reward, done) => {
  openPanel(t.title, p => {
    const all = t.runs.flatMap(r => Array.from({ length: r.to / r.by }, (_, i) => ({ n: (i + 1) * r.by, by: r.by, first: !i }))); let i = 0, tries = 0;
    const crew = (n, hat, coat) => Array.from({ length: n }, (_, k) => `<g class="rman" style="animation-delay:${k * 40}ms"><path d="M${62 + k * 44} 58 v-20 q13 -14 26 0 v20Z" fill="${coat}" stroke="#3b2a3d" stroke-width="3"/><circle cx="${75 + k * 44}" cy="20" r="12" fill="#f3c9a2" stroke="#3b2a3d" stroke-width="3"/><path d="M${61 + k * 44} 17 q14 -20 28 0Z" fill="${hat}" stroke="#3b2a3d" stroke-width="3"/></g>`).join('');
    const river = h('div', { class: 'race noruby', html: '<div class="rwater"></div><div class="rend">🏁</div><div class="rboat them"><svg viewBox="0 0 300 80">' + crew(4, "#ffd45e", "#b79be0") + '<path d="M10 34 Q150 66 270 30 L256 62 Q150 78 36 62Z" fill="#7a5bb0" stroke="#3b2a3d" stroke-width="4"/><path d="M262 34 q8 -30 34 -26 l-6 22Z" fill="#ffd45e" stroke="#3b2a3d" stroke-width="4"/></svg></div><div class="rboat us"><svg viewBox="0 0 300 80">' + crew(3, "#35b0a2", "#ffb8a8") + `<svg x="192" y="-32" width="66" height="88" viewBox="${ART.bf.v}">${ART.bf.art}</svg>` + '<path d="M10 34 Q150 66 270 30 L256 62 Q150 78 36 62Z" fill="#d9413a" stroke="#3b2a3d" stroke-width="4"/><path d="M262 34 q8 -30 34 -26 l-6 22Z" fill="#35b0a2" stroke="#3b2a3d" stroke-width="4"/><g class="oars" stroke="#8d5a3c" stroke-width="6" stroke-linecap="round"><path d="M70 50 l-14 26 M120 54 l-14 26 M170 54 l-14 24 M220 48 l-14 26"/></g></svg></div>' });
    const said = h('div', { class: 'drumsaid noruby' }), q = h('div', { class: 'q' }), row = h('div', { class: 'drums noruby' }), fb = h('div', { class: 'fb' });
    const show = () => {
      const x = all[i]; if (x.first) { said.textContent = ''; q.textContent = x.by === 2 ? 'Hit the drums and count in twos!' : 'Nearly there! Now count in fives. FASTER!'; }
      const wrong = shuffle([x.n + 1, x.n - 1, x.n + x.by, x.n + 3].filter((v, k, l) => v > 0 && v !== x.n && l.indexOf(v) === k)).slice(0, 2);
      row.replaceChildren(...[x.n, ...wrong].sort((a, b) => (a * 7 + i * 5) % 11 - (b * 7 + i * 5) % 11 || a - b).map(v => h('button', { class: 'drum', 'data-n': v, onclick: e => {
        if (v !== x.n) { tries++; e.currentTarget.classList.add('nope'); fb.textContent = 'The oars get in a knot! Try again.'; return; }
        fb.textContent = ''; pop(120); setTimeout(() => pop(90), 70); i++; said.append(h('span', {}, String(v))); river.style.setProperty('--us', i / all.length); river.style.setProperty('--them', Math.min(.93, i / all.length * .8 + .12)); river.classList.remove('row'); void river.offsetWidth; river.classList.add('row');
        if (i < all.length) return show();
        row.replaceChildren(); q.textContent = t.won; track('math:skip', !tries, t.title); fb.innerHTML = plusCoins(reward(true, tries < 2 ? 8 : 5, 'Counted: ' + t.title)); contBtn(p, done, true);
      } }, String(v))));
    };
    p.append(river, q, said, row, fb); show(); window.__match = { solve: () => { while (i < all.length) row.querySelector(`[data-n="${all[i].n}"]`).click(); } };
  });
};
