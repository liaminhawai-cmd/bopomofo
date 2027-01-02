/* The claw machine. The sign says how it works; she does what it says, on the machine itself.
   { kind: 'claw', title, text }   Coin, stick, green button. She grabs the sock twice, and it falls twice. Nothing costs coins. */
TASKS.claw = (t, reward, done) => {
  let coin = false, x = 300, sock = 455, got = 0, busy = false, wrong = 0, dir = 0, raf = 0, last = 0;
  const TOYS = [['#ff8f6b', 'An orange'], ['#a6d694', 'A green'], ['#f59ab8', 'A pink'], ['#ffd45e', 'A yellow'], ['#8fd0ea', 'A blue']];
  openPanel(t.title, p => {
    const ball = (cx, cy, i) => `<circle cx="${cx}" cy="${cy}" r="27" fill="${TOYS[i % 5][0]}" stroke="#3b2a3d" stroke-width="3"/>`;
    const box = h('div', { class: 'clawbox noruby' }), fb = h('div', { class: 'fb', 'aria-live': 'polite' });
    box.innerHTML = `<svg viewBox="0 0 600 300" aria-hidden="true"><g>${Array.from({ length: 12 }, (_, i) => ball(20 + i * 51, 262 - (i % 2) * 16, i)).join('')}</g>
      <g class="sk"><path d="M-14 -34 H16 V6 Q16 14 28 18 L42 24 Q52 40 30 42 L-2 34 Q-16 28 -14 12Z" fill="#6cb04e" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/><path d="M-17 -38 H19 V-22 H-17Z" fill="#fff" stroke="#3b2a3d" stroke-width="4"/></g>
      <g class="arm"><path d="M0 -300 V34" stroke="#7a8496" stroke-width="8"/><g class="toy"></g><path d="M-18 30 H18 V50 H-18Z" fill="#c3ccd8" stroke="#3b2a3d" stroke-width="4"/><g fill="none" stroke="#7a8496" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path class="cf cf1" d="M-14 48 Q-44 66 -36 98 L-22 108"/><path class="cf cf2" d="M14 48 Q44 66 36 98 L22 108"/></g></g></svg>`;
    const arm = box.querySelector('.arm'), sk = box.querySelector('.sk'), toy = box.querySelector('.toy'), nap = ms => new Promise(r => setTimeout(r, window.__fast ? 0 : ms));
    const put = (el, a, b, ms) => { el.style.transition = ms && !window.__fast ? `transform ${ms}ms ease-in-out` : 'none'; el.style.transform = `translate(${a}px, ${b}px)`; };
    const grip = how => { arm.classList.toggle('wide', how === 'wide'); arm.classList.toggle('shut', how === 'shut'); };
    put(arm, x, 0); put(sk, sock, 206);
    const tick = now => { raf = 0; if (!dir || busy || !box.isConnected) return; x = Math.max(45, Math.min(555, x + dir * Math.min(50, now - last) * .17)); last = now; put(arm, x, 0); raf = requestAnimationFrame(tick); };
    const push = d => { if (busy) return; if (!coin) { if (d) hmm('Nothing moves. What does the sign say to do first?'); return; } dir = d; lean.style.rotate = d * 22 + 'deg'; if (d) { x = Math.max(45, Math.min(555, x + d * 6)); put(arm, x, 0); last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); } };
    const hmm = say => { wrong++; pop(260); fb.textContent = say; };
    const key = (cls, name, on, txt) => h('button', { class: cls, 'aria-label': name, onclick: on }, txt || '');
    const hold = (b, d) => { b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (_) {} push(d); }; ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => b.addEventListener(k, () => push(0))); b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') push(d); }; b.onkeyup = () => push(0); b.oncontextmenu = e => e.preventDefault(); return b; };
    const lean = h('i', {}), slot = key('slotk', 'Put in a coin', () => { if (coin) return; coin = true; slot.classList.add('in'); slot.textContent = '✓'; pop(700); fb.textContent = 'Clunk! The claw wakes up.'; }, '🪙');
    const green = key('gk', 'The green button', async () => {
      if (busy) return; if (!coin) return hmm('Nothing. What does the sign say to do first?');
      push(0); busy = true; fb.textContent = '';
      grip('wide'); put(arm, x, 92, 800); [0, 200, 400, 600].forEach(ms => setTimeout(() => window.__fast || pop(300 - ms / 5), ms)); await nap(840); grip('shut'); pop(160); await nap(320);
      const hit = Math.abs(x - sock) < 30, far = Math.abs(x - sock);
      if (hit) {
        got++; put(arm, x, 0, 800); put(sk, x, 114, 800); await nap(900);
        const to = got === 1 ? 140 : 330; put(arm, (x + to) / 2, 0, 600); put(sk, (x + to) / 2, 114, 600); await nap(640);
        x = (x + to) / 2; sock = to; grip('wide'); pop(200); put(sk, to, 206, 420); await nap(460); pop(120); grip('');
        fb.textContent = got === 1 ? 'You got it! ... And the claw dropped it. Try again!' : 'You got it! ... And it dropped it AGAIN!';
        if (got === 2) { track('en:read', !wrong, t.title); fb.textContent += plusCoins(reward(true, wrong ? 5 : 8, 'Worked the claw machine')); box.querySelectorAll('button').forEach(b => { b.disabled = true; }); return contBtn(p, done, true); }
      } else {
        const i = Math.floor(x / 51) % 5; if (far > 60) toy.innerHTML = ball(0, 100, i);
        put(arm, x, 0, 800); await nap(1100); toy.innerHTML = ''; grip('');
        fb.textContent = far > 60 ? TOYS[i][1] + ' ball! Butterfly wants the sock.' : 'So close! A bit more to the ' + (x < sock ? 'right.' : 'left.');
      }
      busy = false;
    });
    box.append(h('div', { class: 'clawkeys' }, slot, h('span', { class: 'stick' }, hold(key('', 'Stick to the left', null, '◀'), -1), lean, hold(key('', 'Stick to the right', null, '▶'), 1)), green,
      key('rk', 'The red button', () => busy || hmm('It says do NOT push the red button! The last man who pushed it is still in there with the toys.'))));
    p.append(h('div', { class: 'clawgame' }, h('div', { class: 'note' }, t.text), box), fb);
    window.__match = { solve: async () => { slot.click(); for (let k = 0; k < 2; k++) { x = sock; green.click(); await new Promise(r => setTimeout(r, window.__fast ? 25 : 3900)); } } };
  });
};
