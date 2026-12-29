/* The two red temple blocks, solid, drawn on a canvas: a half moon with a flat side and a round side.
   blockToss(canvas, { up: [1, 0], hold, bare, onDrop, onRest }): up 1 = the flat side ends on top. hold: she picks them up and shakes them first. bare: no floor.
   How they land is known before they fall. Every turn is worked out backwards from the end, so they always stop the right way up. */
const { blockToss, blockPic } = (() => {
  const mul = (a, b) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[j + 3] + a[i * 3 + 2] * b[j + 6]); return r; };
  const turn = ([x, y, z], a) => { const l = Math.hypot(x, y, z) || 1, c = Math.cos(a), s = Math.sin(a), k = 1 - c; x /= l; y /= l; z /= l; return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k]; };
  const app = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z];
  /* ─── The shape: a strip along a curve, thin at both ends, with a round back. ─── */
  const U = 20, V = 10, P = [], F = [], id = (i, j) => i * (V + 1) + j;
  for (let i = 0; i <= U; i++) {
    const u = i / U * 2 - 1, e = 1 - u * u, near = .2 * e, wide = Math.max(.03, .98 * Math.pow(e, .72) - near);   // a pointed half moon, cut in a little on its straight side
    for (let j = 0; j <= V; j++) { const s = -Math.cos(j / V * Math.PI); P.push([u * 1.08, near + wide * (s + 1) / 2 - .5, Math.sqrt(Math.max(0, 1 - s * s)) * .5 * wide - .15]); }
  }
  for (let i = 0; i < U; i++) { for (let j = 0; j < V; j++) F.push([[id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)], 0]); F.push([[id(i, 0), id(i, V), id(i + 1, V), id(i + 1, 0)], 1]); }
  const RIM = []; for (let i = 1; i < U; i++) RIM.push([i, .17]); for (let i = U - 1; i > 0; i--) RIM.push([i, .83]);
  const low = m => { let z = 9; for (const p of P) z = Math.min(z, m[6] * p[0] + m[7] * p[1] + m[8] * p[2]); return -z; };
  /* ─── Drawing: the floor is x (right) and y (away), z is up. ─── */
  const TILT = .92, SN = Math.sin(TILT), CS = Math.cos(TILT), FAR = 11, SUN = [-.42, -.38, .82];
  const view = (w, h, unit, cy) => ([x, y, z]) => { const k = unit * FAR / (FAR + y * CS - z * SN); return [w / 2 + x * k, h * cy - (y * SN + z * CS) * k]; };
  const depth = p => p[1] * CS - p[2] * SN;
  function drawBlock(g, to, b, unit) {
    const pts = P.map(p => { const q = app(b.m, p); return [q[0] + b.x, q[1] + b.y, q[2] + b.z]; }), scr = pts.map(to), seen = [];
    for (const [f, flat] of F) {
      const [a, c, d, e] = f.map(i => scr[i]); if ((d[0] - a[0]) * (e[1] - c[1]) - (d[1] - a[1]) * (e[0] - c[0]) > 0) continue;
      const A = pts[f[0]], C = pts[f[2]], B = pts[f[1]], D = pts[f[3]], n = [(C[1] - A[1]) * (D[2] - B[2]) - (C[2] - A[2]) * (D[1] - B[1]), (C[2] - A[2]) * (D[0] - B[0]) - (C[0] - A[0]) * (D[2] - B[2]), (C[0] - A[0]) * (D[1] - B[1]) - (C[1] - A[1]) * (D[0] - B[0])], l = Math.hypot(...n) || 1;
      const lit = Math.max(0, (n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]) / l), sh = flat ? 0 : Math.pow(lit, 26) * .62, k = flat ? .74 + .32 * lit : .5 + .62 * lit, col = flat ? [243, 142, 126] : [206, 38, 46];
      seen.push([depth(A) + depth(C), a, c, d, e, 'rgb(' + col.map(v => Math.round(Math.min(255, v * k + (255 - v * k) * sh))).join() + ')', flat]);
    }
    const quad = s => { g.moveTo(...s[1]); g.lineTo(...s[2]); g.lineTo(...s[3]); g.lineTo(...s[4]); g.closePath(); };
    g.lineJoin = 'round'; g.beginPath(); seen.forEach(quad); g.strokeStyle = '#3b2a3d'; g.lineWidth = Math.max(2, unit * .1); g.stroke();
    seen.sort((a, b) => b[0] - a[0]).forEach(s => { g.beginPath(); quad(s); g.fillStyle = g.strokeStyle = s[5]; g.lineWidth = 1; g.fill(); g.stroke(); });
    if (seen.some(s => s[6])) { g.beginPath(); RIM.forEach(([i, v], n) => { const a = scr[id(i, 0)], c = scr[id(i, V)]; g[n ? 'lineTo' : 'moveTo'](a[0] + (c[0] - a[0]) * v, a[1] + (c[1] - a[1]) * v); }); g.closePath(); g.strokeStyle = '#c4252d'; g.lineWidth = Math.max(1, unit * .035); g.stroke(); }
  }
  function shadow(g, to, b) {
    const pts = P.map(p => { const q = app(b.m, p), z = q[2] + b.z; return [q[0] + b.x + z * .32, q[1] + b.y + z * .2]; }).sort((a, c) => a[0] - c[0] || a[1] - c[1]);
    const half = l => { const o = []; for (const p of l) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (p[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (p[0] - o[o.length - 2][0]) <= 0) o.pop(); o.push(p); } o.pop(); return o; };
    g.beginPath(); half(pts).concat(half(pts.slice().reverse())).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...to([p[0], p[1], 0]))); g.closePath(); g.fillStyle = `rgba(50,22,24,${Math.max(.07, .34 - b.z * .07)})`; g.fill();
  }
  function planks(g, to, w, h) {
    g.fillStyle = '#d9a77a'; g.fillRect(0, 0, w, h);
    for (let x = -12; x < 12; x++) { const q = [[x, -7, 0], [x + .96, -7, 0], [x + .96, 9, 0], [x, 9, 0]].map(to); g.beginPath(); q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); g.fillStyle = x & 1 ? '#dcab7e' : '#d29d6d'; g.fill(); g.strokeStyle = '#b57f50'; g.lineWidth = 1.5; g.stroke(); }
  }
  // Wood on wood.
  function knock(v, f) {
    if (window.__fast || v < .02) return;
    try { TAC = TAC || new (window.AudioContext || window.webkitAudioContext)(); const t = TAC.currentTime; [[f || 900, .035, v], [(f || 900) * 2.3, .016, v * .5]].forEach(([hz, d, a]) => { const o = TAC.createOscillator(), n = TAC.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * .55, t + d); n.gain.setValueAtTime(a, t); n.gain.exponentialRampToValueAtTime(.0001, t + d * 1.8); o.connect(n); n.connect(TAC.destination); o.start(t); o.stop(t + d * 2); }); } catch (e) {}
  }
  const rnd = (a, b) => a + Math.random() * (b - a), end = (up, k) => mul(turn([0, 0, 1], k ? -.34 : .3), up ? turn([0, 1, 0], Math.PI) : turn([0, 0, 1], 0));
  function size(cv) { const r = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h]; }
  // A small still picture of two blocks (the card that says what they mean).
  function blockPic(up) {
    const cv = document.createElement('canvas'), w = 116, h = 46, g = cv.getContext('2d'); cv.width = w * 2; cv.height = h * 2; g.scale(2, 2);
    const to = view(w, h, 20, .6); up.forEach((f, k) => { const m = end(f, k); drawBlock(g, to, { m, x: k ? 1.42 : -1.42, y: 0, z: low(m) }, 20); }); return cv;
  }

  /* ─── The throw: down, three bounces (one off the wall), then rocking. ─── */
  function plan(k, up, from, home) {
    const side = k ? 1 : -1, len = k ? 1.13 : 1, wall = home.wall, on = (x, y) => [x, y];
    const pts = [from.slice(0, 2), on(home.x[k] - side * rnd(.2, .9), rnd(-.4, .5)), on(home.x[k] + side * rnd(.1, .4), rnd(-.6, .6)), on(home.x[k] - side * rnd(.1, .35), rnd(-.2, .3)), on(home.x[k], home.y[k])];
    const segs = [[.4, 0], [.62, 1.45], [.46, .8], [.27, .26]].map(([d, h], n) => ({ d: d * (n ? len : 1), h: h * (n ? len * len : 1), axis: [rnd(-1, 1), rnd(-.7, .7), rnd(-.35, .35)], spin: [rnd(5, 7), rnd(8, 11), rnd(5, 7), rnd(1.4, 2.2)][n] * (Math.random() < .5 ? -1 : 1), a: pts[n], b: pts[n + 1], via: n === 1 && k ? wall : null }));
    segs.forEach(s => { if (Math.abs(s.axis[0]) + Math.abs(s.axis[1]) < .5) s.axis[0] = .9; });
    const E = end(up, k), rock = [rnd(-.3, .3), 1, 0], amp = up ? .62 : .24, first = from[2], T = segs.reduce((a, s) => a + s.d, 0);
    return { total: T + 1.25, hits: segs.map((s, n) => [segs.slice(0, n + 1).reduce((a, x) => a + x.d, 0), [.5, .3, .18, .09][n]]), at(t) {
      let m = E, n = 0, t0 = 0; while (n < 4 && t >= t0 + segs[n].d) t0 += segs[n++].d;
      if (n === 4) { const r = t - t0; m = mul(turn(rock, amp * Math.exp(-3.4 * r) * Math.sin(13 * r)), E); return { m, x: pts[4][0], y: pts[4][1], z: low(m) }; }
      const s = segs[n], f = (t - t0) / s.d;
      for (let j = 3; j >= n; j--) m = mul(turn(segs[j].axis, segs[j].spin * (j === n ? 1 - f : 1)), m);
      let x = s.a[0] + (s.b[0] - s.a[0]) * f; if (s.via) x = f < .5 ? s.a[0] + (s.via - s.a[0]) * f * 2 : s.via + (s.b[0] - s.via) * (f - .5) * 2;
      return { m, x, y: s.a[1] + (s.b[1] - s.a[1]) * f, z: low(m) + (n ? 4 * s.h * f * (1 - f) : first * (1 - f * f)) };
    } };
  }

  function blockToss(cv, o) {
    const still = window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches, HOME = o.bare ? { x: [.8, 3.2], y: [-.1, -.3], wall: 4 } : { x: [-.8, 2], y: [.1, -.1], wall: 2.95 };
    let live = true, mode = o.hold ? 'hold' : 'fall', t0 = performance.now(), plans = null, hit = [0, 0], react = '', rt = 0, unit = 1, last = t0, near = 1;
    const at = [.6, .2, 1.3], goal = at.slice(), vel = [0, 0], old = [0, 0]; let shake = 0, grabbed = false;
    const from = k => [at[0] + (k ? .75 : -.75), at[1], at[2]];
    const drop = () => { if (mode !== 'hold') return; mode = 'fall'; t0 = performance.now(); plans = [0, 1].map(k => plan(k, o.up[k], from(k), HOME)); hit = [0, 0]; if (o.onDrop) o.onDrop(); if (still) rest(); };
    const rest = () => { if (mode === 'rest') return; mode = 'rest'; if (o.onRest) o.onRest(); };
    if (!o.hold) plans = [0, 1].map(k => plan(k, o.up[k], [HOME.x[k] - .6, .3, 3.4], HOME));
    if (o.hold) {
      const aim = e => { const r = cv.getBoundingClientRect(), z = r.width / cv.clientWidth || 1; goal[0] = Math.max(-3, Math.min(3.4, ((e.clientX - r.left) / z - cv.clientWidth / 2) / unit)); goal[2] = Math.max(.7, Math.min(2.3, 1.3 + (cv.clientHeight * .42 - (e.clientY - r.top) / z) / unit / CS)); };
      cv.onpointerdown = e => { if (mode !== 'hold') return; e.preventDefault(); grabbed = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} aim(e); };
      cv.onpointermove = e => { if (grabbed && mode === 'hold') aim(e); };
      cv.onpointerup = cv.onpointercancel = () => { if (!grabbed) return; grabbed = false; drop(); };
      cv.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(); } };
    }
    function frame(now) {
      if (!live || !cv.isConnected && now - t0 > 400) return;
      const dt = Math.min(.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
      const [g, w, hh] = size(cv); unit = o.bare ? Math.min(w / 9.6, hh / 5) : Math.min(w / 8.4, hh / 3.7); const to = view(w, hh, unit, o.bare ? .82 : .7); let bs;
      if (!o.bare) planks(g, to, w, hh);
      if (mode === 'hold') {
        const f = 1 - Math.exp(-dt * 16); for (const i of [0, 2]) { at[i] += (goal[i] - at[i]) * f; } const vx = (at[0] - old[0]) / (dt || .016), vz = (at[2] - old[1]) / (dt || .016); old[0] = at[0]; old[1] = at[2];
        shake = Math.min(1, shake * Math.exp(-dt * 4) + (Math.hypot(vx - vel[0], vz - vel[1])) * .006); if (grabbed && vx * vel[0] < -1 && now - near > 90) { near = now; knock(.1 + shake * .3, rnd(760, 1100)); } vel[0] = vx; vel[1] = vz;
        bs = [0, 1].map(k => { const s = k ? 1 : -1, m = mul(turn([1, 0, .3 * s], .5 + .18 * Math.sin(t * 2.4 + k) + shake * 1.5 * Math.sin(now * .031 + k * 2)), mul(turn([0, 1, 0], s * .35 + vx * .03 + shake * Math.sin(now * .043 + k)), end(0, k))); return { m, x: at[0] + s * (1.2 - shake * .3 * Math.abs(Math.sin(now * .03))), y: at[1], z: at[2] + .1 * Math.sin(t * 2.4 + k * .7) }; });
      } else {
        const tt = still ? 99 : t; bs = plans.map((p, k) => { while (hit[k] < 4 && tt >= p.hits[hit[k]][0]) { if (!still) knock(p.hits[hit[k]][1], k ? 820 : 960); hit[k]++; } return p.at(tt); });
        if (mode === 'fall' && tt > Math.max(...plans.map(p => p.total)) - .35) rest();
        if (react && !still) {
          const r = (now - rt) / 1000; bs.forEach((b, k) => {
            if (react === 'ha' && r < 2.2) { const a = .42 * Math.sin(r * 17 + k * 1.2) * Math.min(1, r * 6) * Math.max(0, 1 - r / 2.2); b.m = mul(turn([0, 1, 0], a), b.m); b.z = low(b.m) + Math.abs(a) * .5; }
            if (react === 'yes' && r < 1.5) { const n = Math.floor(r / .5), f = r / .5 - n, hop = [1.5, 1, .4][n]; b.m = mul(turn([1, 0, 0], n < 2 ? f * Math.PI * 2 * (k ? 1 : -1) : 0), b.m); b.z = low(b.m) + 4 * hop * f * (1 - f); }
          });
          if (react !== 'no') { const n = Math.floor(r / (react === 'ha' ? .185 : .5)); if (n > near && r < 1.8) { near = n; knock(.2, rnd(800, 1000)); } }
        }
      }
      bs.forEach(b => shadow(g, to, b)); bs.slice().sort((a, b) => depth([0, b.y, b.z]) - depth([0, a.y, a.z])).forEach(b => drawBlock(g, to, b, unit));
      cv.dataset.mode = mode; requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return { drop, stop: () => { live = false; }, react: k => { react = k; rt = performance.now(); near = 0; } };
  }
  return { blockToss, blockPic };
})();
