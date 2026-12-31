/* Shared engine for every activity.
   Nothing here talks to a network and nothing is stored: close the tab and it is gone.

   Screens  – show one screen at a time
   Pool     – the practice loop: got it → drops out, missed it → comes back
   Strokes  – draws and animates stroke order
   TracePad – lets a finger or mouse write on the square
*/

/* ─────────── Screens ─────────── */

function showScreen(name, names) {
  names.forEach(n => {
    const el = document.getElementById('screen-' + n);
    if (el) el.classList.toggle('hidden', n !== name);
  });
}

/* ─────────── Practice pool ───────────
   Same loop the listening activity has always used: a missed item stays in the
   pool and comes round again; a correct one moves to the shelf. */

function Pool(items) {
  this.pool = items.slice();
  this.done = [];
  this.current = null;
  this.prev = null;
}

Pool.prototype.next = function () {
  if (this.pool.length === 0) { this.current = null; return null; }
  let pick;
  if (this.pool.length === 1) {
    pick = this.pool[0];
  } else {
    let guard = 0;
    do { pick = this.pool[Math.floor(Math.random() * this.pool.length)]; }
    while (this.prev && pick === this.prev && ++guard < 20);
  }
  this.current = pick;
  return pick;
};

Pool.prototype.keep = function (key) {          // got it — take it out
  this.pool = this.pool.filter(x => x !== this.current);
  this.done.push(this.current);
  this.prev = this.current;
};

Pool.prototype.again = function () {            // missed it — leave it in
  this.prev = this.current;
};

Pool.prototype.total = function () { return this.pool.length + this.done.length; };

Pool.prototype.paint = function (ids) {
  const total = this.total();
  const pct = total === 0 ? 0 : (this.done.length / total) * 100;
  const fill = document.getElementById(ids.fill);
  if (fill) fill.style.width = pct + '%';
  const d = document.getElementById(ids.done), r = document.getElementById(ids.left);
  if (d) d.textContent = this.done.length;
  if (r) r.textContent = this.pool.length;
};

/* ─────────── Stroke drawing ───────────

   Two shapes of data, drawn the same way.

   Zhuyin symbols are stored as the centre line of each stroke on a 0–100
   square, so the line itself is the symbol — drawn thick with round ends.

   Characters are stored as a filled outline plus a centre line, on the
   1024-square the stroke data uses. To animate one, a thick line is run along
   the centre line but clipped to the outline, so the stroke fills in with its
   real shape rather than as a fat sausage. */

const HAN_VIEW = 'M -1 -1 H 1025 V 1025 H -1 Z';
let CLIP_SEQ = 0;

function svgEl(name, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}

function polyPoints(points) { return points.map(p => p[0] + ',' + p[1]).join(' '); }

function pathLength(points) {
  let n = 0;
  for (let i = 1; i < points.length; i++) {
    n += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }
  return n;
}

/* Build the SVG for one symbol or character.
   opts.ghost  – draw the whole thing faintly first (for tracing)
   opts.model  – draw the whole thing solid (the finished answer)
   Returns { svg, play(), stop() } */

function Strokes(target, item, opts) {
  opts = opts || {};
  const isHan = !!item.han;
  const view = isHan ? '0 0 1024 1024' : '0 0 100 100';
  const svg = svgEl('svg', { viewBox: view, xmlns: 'http://www.w3.org/2000/svg' });
  const root = svgEl('g', isHan ? { transform: 'scale(1, -1) translate(0, -900)' } : {});
  svg.appendChild(root);

  const width = isHan ? 128 : 8;      // brush width in each coordinate space
  const live = [];

  if (isHan) {
    const outlines = item.han.s, medians = item.han.m;
    if (opts.ghost || opts.model) {
      outlines.forEach(d => root.appendChild(
        svgEl('path', { d: d, class: opts.model ? 'han-model' : 'han-ghost' })));
    }
    if (opts.animate) {
      const defs = svgEl('defs', {});
      root.appendChild(defs);
      outlines.forEach((d, i) => {
        const id = 'clip' + (CLIP_SEQ++);
        const cp = svgEl('clipPath', { id: id });
        cp.appendChild(svgEl('path', { d: d }));
        defs.appendChild(cp);
        const g = svgEl('g', { 'clip-path': 'url(#' + id + ')' });
        const len = pathLength(medians[i]) + width;
        const line = svgEl('polyline', {
          points: polyPoints(medians[i]), class: 'stroke-live',
          'stroke-width': width, 'stroke-dasharray': len, 'stroke-dashoffset': len
        });
        g.appendChild(line);
        root.appendChild(g);
        live.push({ el: line, len: len });
      });
    }
  } else {
    const strokes = item.strokes;
    if (opts.ghost || opts.model) {
      strokes.forEach(s => root.appendChild(svgEl('polyline', {
        points: polyPoints(s), 'stroke-width': width,
        class: opts.model ? 'stroke-model' : 'stroke-ghost'
      })));
    }
    if (opts.animate) {
      strokes.forEach(s => {
        const len = pathLength(s) + width;
        const line = svgEl('polyline', {
          points: polyPoints(s), class: 'stroke-live', 'stroke-width': width,
          'stroke-dasharray': len, 'stroke-dashoffset': len
        });
        root.appendChild(line);
        live.push({ el: line, len: len });
      });
    }
  }

  target.innerHTML = '';
  target.appendChild(svg);

  let timers = [];
  function stop() {
    timers.forEach(clearTimeout); timers = [];
    live.forEach(l => { l.el.style.transition = 'none'; l.el.setAttribute('stroke-dashoffset', l.len); });
  }
  function play(speed) {
    stop();
    const per = speed || 520;
    let at = 120;
    live.forEach(l => {
      timers.push(setTimeout(() => {
        l.el.style.transition = 'stroke-dashoffset ' + per + 'ms linear';
        l.el.setAttribute('stroke-dashoffset', 0);
      }, at));
      at += per + 130;
    });
    return at;
  }
  return { svg: svg, play: play, stop: stop, count: live.length };
}

/* Draw the guide lines of a writing square (田字格). */
function gridLines(square) {
  const svg = svgEl('svg', { viewBox: '0 0 100 100', class: 'grid-layer' });
  [['50', '0', '50', '100'], ['0', '50', '100', '50']].forEach(c => {
    svg.appendChild(svgEl('line', {
      x1: c[0], y1: c[1], x2: c[2], y2: c[3],
      stroke: 'var(--grid)', 'stroke-width': '0.7', 'stroke-dasharray': '4 3'
    }));
  });
  square.appendChild(svg);
  return svg;
}

/* ─────────── Writing on the square ─────────── */

function TracePad(square) {
  const canvas = document.createElement('canvas');
  square.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let drawing = false, dirty = false, lines = [];     // lines: every stroke as [x, y] points in a 1024 box

  function size() {
    const r = square.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const keep = dirty ? canvas.toDataURL() : null;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = Math.max(6, r.width * 0.035);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(square).getPropertyValue('--pen').trim() || '#1f1f1f';
    if (keep) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0, r.width, r.height); img.src = keep; }
  }
  size();
  window.addEventListener('resize', size);

  function at(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  function keepPoint(p) { const r = canvas.getBoundingClientRect(); lines[lines.length - 1].push([p[0] / r.width * 1024, p[1] / r.height * 1024]); }
  canvas.addEventListener('pointerdown', e => {
    drawing = true; dirty = true;
    canvas.setPointerCapture(e.pointerId);
    const p = at(e); ctx.beginPath(); ctx.moveTo(p[0], p[1]); lines.push([]); keepPoint(p);
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    const p = at(e); ctx.lineTo(p[0], p[1]); ctx.stroke(); keepPoint(p);
    e.preventDefault();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev =>
    canvas.addEventListener(ev, () => { drawing = false; }));

  return {
    get strokes() { return lines; },
    clear() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      size(); dirty = false; lines = [];
    },
    get used() { return dirty; }
  };
}

/* ─────────── Toast ─────────── */

let toastEl, toastTimer;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

/* ─────────── Small helpers ─────────── */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
