/* Gary steals the key (Bermeo, walk.js). A little film in the town: a shadow, a dive, a fight for the key, and away to the sea with the picture going after him.
   She can tap to pull back. He always gets it, but she gets some feathers. GULL.steal and GULL.leave give back a promise.
   The flying Gary is drawn from the front, with two wings that bend: .gw is a wing (it turns at the shoulder), .gt the end of it (it turns at the elbow, a bit later). */
const GULL = (() => {
  const K = '#3b2a3d', P = (d, f, w = 5) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`, L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const KEY = `<g class="gkey">${L('M0 6 V46 M0 34 H13 M0 45 H10', K, 14)}${L('M0 6 V46 M0 34 H13 M0 45 H10', '#ffc93c', 7)}<circle cx="0" cy="-6" r="13" fill="none" stroke="${K}" stroke-width="14"/><circle cx="0" cy="-6" r="13" fill="none" stroke="#ffc93c" stroke-width="7"/></g>`;
  const wing = `<g class="gw"><g transform="translate(76 -8)"><g class="gt">${P('M-8 -16 Q40 -34 96 6 Q78 6 72 10 Q74 20 62 22 Q54 20 48 22 Q48 34 34 34 Q28 28 20 30 Q16 38 -6 32Z', '#fff')}${P('M46 -14 Q74 -8 96 6 Q78 6 72 10 Q74 20 62 22 Q58 0 46 -14Z', '#4a4552')}${L('M10 2 L22 24 M30 -2 L46 18', '#c3ccd6', 4)}</g></g>${P('M-6 -18 Q36 -44 84 -24 Q92 6 78 28 Q66 34 58 26 Q50 38 38 30 Q26 40 16 30 Q6 34 -6 26Z', '#aab6c4')}${L('M20 -4 L26 24 M46 -8 L50 20', '#8494a6', 4)}</g>`;
  const FLY = `<svg viewBox="-190 -150 380 320">${P('M-20 52 L0 96 L20 52Z', '#e3e9ef')}<g transform="translate(-26 -4) scale(-1 1)">${wing}</g><g transform="translate(26 -4)">${wing}</g>
    ${P('M-40 -18 Q-52 62 0 72 Q52 62 40 -18Z', '#fff')}<g class="gl">${L('M-14 68 V92 M14 68 V92', K, 12)}${L('M-14 68 V92 M14 68 V92', '#f0a03c', 6)}${L('M-24 98 L-14 90 L-4 98 M4 98 L14 90 L24 98', K, 13)}${L('M-24 98 L-14 90 L-4 98 M4 98 L14 90 L24 98', '#f0a03c', 7)}<g transform="translate(0 112)">${KEY}</g></g>
    <g class="gh"><circle cx="0" cy="-50" r="42" fill="#fff" stroke="${K}" stroke-width="5"/><ellipse cx="-15" cy="-58" rx="11" ry="13" fill="#ffe27a" stroke="${K}" stroke-width="3.5"/><ellipse cx="17" cy="-58" rx="11" ry="13" fill="#ffe27a" stroke="${K}" stroke-width="3.5"/><circle cx="-13" cy="-55" r="5" fill="${K}"/><circle cx="15" cy="-55" r="5" fill="${K}"/>${L('M-32 -78 L-6 -68 M34 -78 L8 -68', K, 7)}
    <g class="gb1">${P('M-18 -42 Q0 -52 18 -42 Q12 -24 0 -20 Q-12 -24 -18 -42Z', '#f0a03c')}</g><g class="gb2">${P('M-20 -44 Q0 -56 20 -44 L0 -30Z', '#f0a03c')}${P('M-16 -34 Q0 -42 16 -34 Q14 -4 0 -2 Q-14 -4 -16 -34Z', '#a8324e')}${P('M-14 -14 Q0 -20 14 -14 Q10 2 0 4 Q-10 2 -14 -14Z', '#e08a2a')}</g></g></svg>`;
  const FEATHER = `<svg viewBox="0 0 40 90"><path d="M20 4 Q40 34 22 72 Q-2 42 20 4Z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M20 16 Q22 50 20 88" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/></svg>`;

  const SHADE = '<svg viewBox="-100 -50 200 100"><path d="M0 -34 Q14 -30 13 -14 Q52 -44 98 -10 Q60 -14 34 8 Q16 14 10 26 L0 46 L-10 26 Q-16 14 -34 8 Q-60 -14 -98 -10 Q-52 -44 -13 -14 Q-14 -30 0 -34Z" fill="#1d1524"/></svg>';

  /* ─── Sounds, made here: a flap is a puff of air, a squawk is a rough voice that goes up and down ─── */
  const audio = f => { try { TAC = TAC || new (window.AudioContext || window.webkitAudioContext)(); f(TAC, TAC.currentTime); } catch (e) {} };
  let air = null;
  const puff = (len, from, to, loud) => audio((c, t) => {
    if (!air) { air = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = air.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = air; s.loop = true; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + len * .35); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); s.stop(t + len + .02);
  });
  const flap = (k = 1) => puff(.16, 1300, 420, .26 * k);
  const squawk = (n = 2, loud = .1) => audio((c, t0) => { for (let i = 0; i < n; i++) { const t = t0 + i * .2, o = c.createOscillator(), m = c.createOscillator(), mg = c.createGain(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(720, t); o.frequency.linearRampToValueAtTime(1150, t + .05); o.frequency.exponentialRampToValueAtTime(560, t + .18); m.frequency.value = 62; mg.gain.value = 130; m.connect(mg); mg.connect(o.frequency); f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = 1.1; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .19); o.connect(f); f.connect(g); g.connect(c.destination); [o, m].forEach(x => { x.start(t); x.stop(t + .2); }); } });

  /* ─── The film ─── */
  // The film is part of the story, so it always plays: with "No waiting" on in test mode too, and when the tablet asks for less movement (then nothing shakes). Only the test scripts jump over it.
  const skip = () => window.__fast && !sessionStorage.getItem('butterfly-dev-fast'), still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function film(c) {   // c: { el, view, world, me, w, shot }
    const alive = () => c.el.isConnected, bird = h('div', { class: 'gfly', html: FLY }), fig = c.me.querySelector('.fig'); let beat = 0, fast = 1;
    const pos = { x: 0, y: 0, s: 1, r: 0 }, set = q => { Object.assign(pos, q); bird.style.transform = `translate(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px) scale(${pos.s.toFixed(3)}) rotate(${pos.r.toFixed(1)}deg)`; };
    const wings = ms => { fast = ms; bird.style.setProperty('--beat', ms + 'ms'); };
    // f(k) every frame, k from 0 to 1. The wings make a sound each time they go down.
    const go = (ms, f, noisy = 1) => new Promise((ok, stop) => { if (skip()) ms = 0; const t0 = performance.now(); const tick = now => { if (!alive()) return stop(new Error('gone')); const k = ms ? Math.max(0, Math.min(1, (now - t0) / ms)) : 1; f(k); if (noisy && ms && now - beat > fast * 2) { beat = now; flap(noisy); } k < 1 ? requestAnimationFrame(tick) : ok(); }; requestAnimationFrame(tick); });
    const nap = ms => go(ms, () => {}, 0);
    const word = (t, x, y, cls = '') => { const b = h('div', { class: 'gword noruby ' + cls, style: `left:${x}px;top:${y}px` }, h('span', {}, t)); c.world.append(b); setTimeout(() => b.remove(), 1300); };
    const feathers = (x, y, n) => { if (!skip()) for (let i = 0; i < n; i++) { const f = h('i', { class: 'gfeather', html: FEATHER, style: `left:${x}px;top:${y}px;--x:${Math.round((Math.random() - .5) * 230)}px;--up:${-Math.round(20 + Math.random() * 90)}px;--down:${Math.round(60 + Math.random() * 60)}px;--r:${Math.round(Math.random() * 360)}deg;--t:${(1.5 + Math.random() * 1.3).toFixed(2)}s;--s:${(.6 + Math.random() * .6).toFixed(2)}` }); c.world.append(f); setTimeout(() => f.remove(), 2900); } };
    const shake = () => { if (still() || skip()) return; c.view.classList.remove('gshake'); void c.view.offsetWidth; c.view.classList.add('gshake'); setTimeout(() => c.view.classList.remove('gshake'), 450); };
    const lift = (y, r = 0) => { fig.style.translate = `0 ${y.toFixed(1)}px`; fig.style.rotate = r.toFixed(1) + 'deg'; };
    const end = () => { bird.remove(); c.world.querySelectorAll('.gshade, .gword, .gfeather, .gheld').forEach(x => x.remove()); fig.style.translate = fig.style.rotate = ''; c.me.classList.remove('gdizzy'); c.el.classList.remove('cine'); c.shot(null); };
    return { bird, set, pos, wings, go, nap, word, feathers, shake, lift, end };
  }
  const soft = k => k * k * (3 - 2 * k);

  /* She has the key. A shadow goes round her. There he is! He looks at the key. He dives. They both pull. POP! He goes round in a loop, and off to the sea. land(): he is there. */
  async function steal(c, home, land) {
    const f = film(c), X = c.w.x, Y = c.w.y, tall = c.view.clientHeight > c.view.clientWidth, near = tall ? 1.25 : 1.6; c.el.classList.add('cine');
    try {
      // 1. Look at her nice new key.
      c.shot({ x: X, y: Y - 60, z: near * 1.2 }); const held = h('div', { class: 'gheld', style: `left:${X + 44}px;top:${Y - 62}px`, html: `<svg viewBox="-24 -30 48 86">${KEY}</svg>` }); c.world.append(held); [990, 1320].forEach((n, i) => setTimeout(() => skip() || pop(n), i * 120)); await f.nap(1300);
      // 2. Something is up there.
      c.shot({ x: X, y: Y - 60, z: near * .9 }); const shade = h('div', { class: 'gshade', html: SHADE }); c.world.append(shade); squawk(1, .035);
      await f.go(2600, k => { const a = k * 8.6 + 1, d = 180 * (1 - k * .75); shade.style.transform = `translate(${X + Math.cos(a) * d}px, ${Y + Math.sin(a) * d * .5}px) rotate(${a * 57 + 180}deg) scale(${.45 + k * .75})`; c.me.classList.toggle('left', Math.cos(a) < 0); }, .2);
      f.word('?', X - 46, Y - 118, 'small'); wear(c.me, 'helmet armour shield sword scared'); await f.nap(700);
      // 3. There he is. He comes down slowly, he stops in the air, and he looks at the key.
      const hx = X + (tall ? 70 : 165), hy = Y - 235; c.shot({ x: X + (tall ? 20 : 70), y: Y - 150, z: near * .95 }); c.world.append(f.bird); f.wings(190); f.bird.classList.add('look'); c.me.classList.remove('left');
      await f.go(1300, k => { const e = 1 - (1 - k) ** 2; f.set({ x: hx + 130 * (1 - e), y: hy - 330 * (1 - e), s: 1.15 - .3 * e, r: 10 * (1 - e) }); });
      c.shot({ x: hx, y: hy - 30, z: tall ? 1.6 : 2.4 }); await f.go(700, k => f.set({ y: hy + Math.sin(k * 6) * 8 }));   // right up close
      f.bird.classList.add('loud'); squawk(3); f.word('SQUAWK!', hx + (tall ? 0 : 118), hy - (tall ? 150 : 92), 'small'); await f.go(1400, k => f.set({ y: hy + Math.sin(k * 11) * 8, r: Math.sin(k * 5) * 4 }));
      // 4. Down he goes!
      held.classList.add('want'); c.shot({ x: X + (tall ? 20 : 40), y: Y - 150, z: near }); await f.go(650, k => f.set({ y: hy - 22 * soft(k) })); c.shot({ x: X, y: Y - 122, z: tall ? 1.6 : 2.1 }); f.bird.classList.add('dive'); puff(.6, 300, 2200, .35);
      await f.go(520, k => { const e = k * k; f.set({ x: hx + (X - hx) * e, y: hy - 22 * (1 - e) - Math.sin(k * Math.PI) * 40 + (Y - 184 - hy) * e, s: .85 - .2 * e, r: 0 }); }, 0);
      // 5. Got it! She will not let go. All stops for a moment, to see who has what.
      f.bird.classList.remove('dive', 'look'); f.bird.classList.add('grab'); held.remove(); shade.remove(); f.wings(170); f.shake(); pop(180); f.feathers(X, Y - 130, 12); f.word('SNATCH!', X + (tall ? 0 : 146), Y - (tall ? 266 : 84), 'mid'); wear(c.me, 'helmet armour shield sword shocked'); await f.go(1100, k => f.set({ y: Y - 184 - Math.sin(k * 14) * 3 }));
      let tug = 0, taps = 0; const pull = e => { e.preventDefault(); if (tug > 0) return; tug = 1; taps++; pop(240 + Math.min(taps, 14) * 40); f.feathers(f.pos.x, f.pos.y, 3); }, say = h('button', { class: 'gpull go noruby', onpointerdown: pull }, 'PULL! 👆'); c.el.append(say); c.el.addEventListener('pointerdown', pull);
      f.wings(135); let said = 0; c.shot({ x: X, y: Y - 138, z: tall ? 1.4 : 1.75 });
      try { await f.go(5600, k => {
        tug = Math.max(0, tug - .045); const heave = Math.sin(k * 26) * .5 + .5, up = Math.min(1, k * 4) * (16 + 32 * k) * (.4 + heave * .8) * (1 - tug * .9), sway = Math.sin(k * 15) * 10;
        f.set({ x: X + sway * 1.6, y: Y - 184 - up + tug * 14, s: .65, r: sway * .9 + (tug ? Math.sin(k * 300) * 5 : 0) }); f.lift(-up, sway * .8); const n = Math.floor(k * 5); if (n > said) { said = n; f.word(n % 2 ? tall ? 'FLAP!' : 'FLAP! FLAP!' : 'TUG!', X + (n % 2 ? 200 : -180) * (tall ? .48 : 1), Y - 150 - n % 3 * 30, 'small'); f.feathers(f.pos.x, f.pos.y, 2); if (n % 2) squawk(1, .06); }
      }); } finally { say.remove(); c.el.removeEventListener('pointerdown', pull); }
      // 6. Her hand slips.
      const y0 = f.pos.y, up0 = parseFloat(fig(c).style.translate.split(' ')[1]) || 0; f.bird.classList.remove('grab'); f.bird.classList.add('haskey'); f.shake(); pop(880); f.feathers(X, Y - 100, 16); f.word('POP!', X + (tall ? 0 : 110), Y - 130); squawk(2); c.shot({ x: X, y: Y - 190, z: near * .75 });
      await f.go(950, k => { f.set({ x: X, y: y0 - 90 * soft(k), r: 0 }); const b = k < .55 ? up0 * (1 - (k / .55) ** 2) : -16 * Math.sin((k - .55) / .45 * Math.PI); f.lift(b, -80 * Math.min(1, k * 1.6)); });
      pop(130); c.me.classList.add('gdizzy');
      // 7. Once round, just to show off. Then the picture goes with him, over the roofs, to the sea.
      const y1 = f.pos.y, dir = home[0] < X ? -1 : 1; await f.go(1500, k => { const a = soft(k) * Math.PI * 2; f.set({ x: X + Math.sin(a) * 105 * dir, y: y1 - 40 + Math.cos(a) * 40, r: still() ? 0 : soft(k) * 360 * dir }); });
      f.set({ r: 0 }); f.wings(170); squawk(2); const dist = Math.hypot(home[0] - X, home[1] - Y), ms = Math.max(2400, Math.min(3800, dist * 4.4)); let left = 0;
      await f.go(ms, k => { const e = soft(k), x = X + (home[0] - X) * e, y = y1 + (home[1] - 70 - y1) * e - Math.sin(k * Math.PI) * 50; f.set({ x, y, r: 12 * dir * Math.sin(k * Math.PI) }); c.shot({ x, y: y + 20, z: near * 1.1 }); if (Math.floor(k * 7) > left) { left++; f.feathers(x, y, 1); } });
      // 8. He sits down on the box. The key is his.
      f.wings(110); await f.go(650, k => f.set({ y: home[1] - 70 + 26 * soft(k), s: .65 - .08 * k }), .6);
      f.bird.remove(); land(); f.feathers(home[0], home[1] - 40, 5); f.word('SQUAWK!', home[0], home[1] - 120); squawk(3); await f.nap(1700);
      c.shot({ x: X, y: Y - 50, z: near }); await f.nap(1000); c.me.classList.remove('gdizzy'); pop(420); await f.go(450, k => f.lift(-14 * Math.sin(k * Math.PI), -80 * (1 - soft(k))), 0);
    } catch (e) { if (e.message !== 'gone') throw e; return false; } finally { f.end(); }
    wear(c.me, 'helmet armour shield sword shocked'); return true;
  }
  const fig = c => c.me.querySelector('.fig');

  /* The key goes through the air to her. Then he takes the tin and flies off over the sea. up(): he has left the box. */
  async function leave(c, home, up) {
    const f = film(c); c.el.classList.add('cine'); c.shot({ x: (c.w.x + home[0]) / 2, y: (c.w.y + home[1]) / 2 - 30, z: 1.2 });
    try {
      up(); f.bird.classList.add('hastin'); c.world.append(f.bird); f.wings(130); squawk(2); f.set({ x: home[0], y: home[1] - 44, s: .57, r: 0 }); f.feathers(home[0], home[1] - 40, 7); f.word('FLAP! FLAP!', home[0] + 90, home[1] - 130, 'small');
      await f.go(1500, k => f.set({ y: home[1] - 44 - 70 * soft(k) - Math.sin(k * 25) * 9, r: Math.sin(k * 21) * 8 }));
      f.wings(170); c.shot({ x: home[0] + 60, y: home[1] - 160, z: 1 }); await f.go(2300, k => { const e = k * k; f.set({ x: home[0] + 420 * e, y: home[1] - 114 - 420 * soft(k), s: .57 - .34 * k, r: 16 * k }); }, .6);
    } catch (e) { if (e.message !== 'gone') throw e; } finally { f.end(); }
  }
  // The key goes from him to her, round and round.
  function toss(c, home) { const f = film(c), k0 = h('div', { class: 'gtoss', html: `<svg viewBox="-24 -30 48 86">${KEY}</svg>` }); c.world.append(k0); pop(660); return f.go(1000, k => { k0.style.transform = `translate(${home[0] + (c.w.x - home[0]) * k}px, ${home[1] - 40 + (c.w.y - 10 - home[1]) * k - Math.sin(k * Math.PI) * 120}px) rotate(${k * 900}deg)`; }, 0).catch(() => {}).then(() => { k0.remove(); pop(1180); }); }
  return { steal, leave, toss, KEY: `<svg viewBox="-24 -30 48 86">${KEY}</svg>` };
})();
