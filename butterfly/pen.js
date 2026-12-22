/* The talking pen (點讀筆, like the ones Taiwanese kids use). It is the ONE thing
   that reads story, notes and books out loud.
   - The pen at the top: tap it, then tap any word. It reads that word.
   - The small pen by a line, note or page: it reads all of it.
   Both look the same: the pen flies out of the top bar, slides along under the
   words as they are said, and flies home. Coins fly out of the wallet to pay it.
   The top pen switches itself off after each word, so a stray tap costs nothing. */
const PEN_COST = 1;
let penOn = false;

function setPen(on) {
  penOn = on;
  document.body.classList.toggle('penmode', on);
  const b = $('penBtn'); if (b) b.classList.toggle('on', on);
  let tip = $('pentip');
  if (on && !tip) document.body.append(tip = h('div', { id: 'pentip' }, 'Now tap a word. ' + PEN_COST + ' 🪙'));
  if (!on && tip) tip.remove();
}
function wordAt(x, y, target) {
  const zc = target.closest && target.closest('.zc');
  if (zc) { const c = zc.querySelector('.zh'); return c ? { text: c.textContent, zh: true, range: rangeOf(c.firstChild, 0, c.textContent.length) } : null; }
  if (target.closest && target.closest('.zz')) return null;
  let node, off;
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
  else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
  if (!node || node.nodeType !== 3) return null;
  const s = node.nodeValue;
  if (/[㐀-鿿]/.test(s[off] || '')) return { text: s[off], zh: true, range: rangeOf(node, off, off + 1) };
  if (/[㐀-鿿]/.test(s[off - 1] || '')) return { text: s[off - 1], zh: true, range: rangeOf(node, off - 1, off) };
  let a = off, b = off;
  while (a > 0 && /[A-Za-z']/.test(s[a - 1])) a--;
  while (b < s.length && /[A-Za-z']/.test(s[b])) b++;
  const w = s.slice(a, b).replace(/^'+|'+$/g, '');
  return w ? { text: w, zh: false, range: rangeOf(node, a, b) } : null;
}
function coinsFly(x, y) {
  const w = $('wallet').getBoundingClientRect(), sx = w.left + w.width / 2, sy = w.top + w.height / 2;
  for (let i = 0; i < 4; i++) {
    const c = h('div', { class: 'flycoin' }, '🪙');
    c.style.left = sx + 'px'; c.style.top = sy + 'px';
    document.body.append(c);
    const dx = x - sx, dy = y - sy;
    c.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * 0.5 + (i - 1.5) * 30}px), calc(-50% + ${dy * 0.5 - 90}px)) scale(1.4) rotate(${180 * (i + 1)}deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3) rotate(${360 * (i + 1)}deg)`, opacity: 0 }
    ], { duration: 750, delay: i * 90, easing: 'ease-in-out', fill: 'forwards' }).onfinish = () => c.remove();
  }
  const wb = $('wallet'); wb.classList.remove('shake'); void wb.offsetWidth; wb.classList.add('shake');
  if (typeof tune === 'function') tune([88, 84, 79], 0.07);
}
function penRead(x, y, target) {
  const w = wordAt(x, y, target);
  setPen(false);
  if (!w) return;
  if (S.coins < PEN_COST) {
    const b = $('penBtn'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    toast('The pen is hungry. No coins left! 🪙');
    return;
  }
  S.coins -= PEN_COST; log('Talking pen: ' + w.text, -PEN_COST, true); save(); paintTop(); bump('−' + PEN_COST);
  track(w.zh ? 'zh:pen' : 'en:pen', false, w.text);
  coinsFly(x, y);
  penSwipe([{ at: 0, range: w.range }], w.text, w.zh);
}
// In pen mode, the next tap anywhere is a pen tap and does nothing else.
document.addEventListener('click', e => {
  if (!penOn || e.target.closest('#penBtn')) return;
  e.preventDefault(); e.stopPropagation();
  penRead(e.clientX, e.clientY, e.target);
}, true);
document.addEventListener('keydown', e => { if (penOn && e.key === 'Escape') setPen(false); });

/* ─── The pen reading: one animation for a word, a line, a note or a page ─── */
const PEN_ART = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"><path d="M3 61 L9 42 L22 55 Z" fill="#ffe27a"/><path d="M9 42 L43 8 Q50 3 56 8 Q61 14 56 21 L22 55 Z" fill="#6fa8ff"/><path d="M36 15 L49 28" fill="none"/></g><circle cx="27" cy="33" r="2.6" fill="#3b2a3d"/><circle cx="33" cy="39" r="2.6" fill="#3b2a3d"/><path d="M25 39 Q25 43 29 43" fill="none" stroke="#3b2a3d" stroke-width="2.4" stroke-linecap="round"/></svg>';
// Before Captain Cocoa gives her the pen (chapter 1), lines have a plain 🔊 and no pen flies.
const hasPen = () => !!(S.items && S.items.pen);
const penIcon = () => h('span', { class: 'penart', html: PEN_ART });
$('penBtn').innerHTML = PEN_ART;
function penLabel(btn, cost) {
  btn.classList.add('penread', 'noruby'); btn.innerHTML = ''; btn.append(hasPen() ? penIcon() : '🔊 ', h('span', {}, 'Read it' + (cost ? ' ' + cost + '🪙' : '')));
}
// getEl: what to slide along. isPaid/pay: hearing it again is free.
function penButton(getEl, text, isZh, cost, why, isPaid, pay) {
  const b = h('button', { onclick: () => {
    const now = isPaid() ? 0 : cost;
    if (now && !spend(now, why)) return;
    pay(); save(); penLabel(b); penSays(getEl(), text, isZh, now);
  } });
  penLabel(b, isPaid() ? 0 : cost);
  return b;
}
function rangeOf(node, a, b) { const r = document.createRange(); r.setStart(node, a); r.setEnd(node, b); return r; }
const PEN_UNIT = /[A-Za-z0-9']+|[㐀-鿿]/g;
// Every word (or character) of text, with its place on the page. Skips the ㄅㄆㄇ and the pictures.
function penUnits(el, text) {
  const spots = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.zz, .gotpic, .zy') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = walk.nextNode());) for (const m of n.nodeValue.matchAll(PEN_UNIT)) spots.push({ w: m[0], range: rangeOf(n, m.index, m.index + m[0].length) });
  const units = []; let k = 0;
  for (const m of text.matchAll(PEN_UNIT)) {
    const j = spots.findIndex((s, i) => i >= k && s.w === m[0]);
    if (j >= 0) { units.push({ at: m.index, range: spots[j].range }); k = j + 1; }
  }
  return units;
}
function penSays(el, text, isZh, cost) {
  const r = el.getBoundingClientRect();
  if (cost) coinsFly(r.left + 20, r.top + 20);
  penSwipe(penUnits(el, text), text, isZh);
}
let penStop = null;
function penSwipe(units, text, isZh) {
  if (penStop) penStop();
  const talk = (at, end) => speak(text, isZh ? 'zh-TW' : 'en-AU', isZh ? 0.8 : 0.85, at, end);
  if (!units.length) { talk(); return; }
  const home = $('penBtn'), pen = h('div', { class: 'flypen' + (hasPen() ? '' : ' hidden') }, penIcon()), marks = [];
  const rect = i => units[i].range.getBoundingClientRect(), node = units[0].range.startContainer, on = () => node.isConnected;
  const place = (x, y, ms) => { pen.style.transition = 'transform ' + ms + 'ms ' + (ms > 350 ? 'ease-in-out' : 'linear'); pen.style.transform = `translate(${x}px, ${y}px)`; };
  const homeAt = () => { const b = home.getBoundingClientRect(); return b.width ? [b.left + 10, b.bottom - 10] : [30, 60]; };
  // About how long each word takes. The voice corrects this whenever it says where it is.
  const long = i => isZh ? 330 : 170 + 55 * units[i].range.toString().length;
  let i = -1, timer = 0, over = false, heard = false;
  const step = n => {
    clearTimeout(timer);
    if (over) return;
    if (!on()) return finish(true);
    if (n <= i) {   // the pen got ahead of the voice: wait for it
      let ms = 0; for (let k = n; k <= i; k++) ms += long(k);
      timer = setTimeout(() => { if (i + 1 < units.length) step(i + 1); }, ms); return;
    }
    for (let k = i + 1; k <= n; k++) {
      const r = rect(k), m = h('div', { class: 'penmark' });
      Object.assign(m.style, { left: r.left - 3 + 'px', top: r.top + 'px', width: r.width + 6 + 'px', height: r.height + 'px' });
      document.body.append(m); marks.push(m);
      m.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: k === n ? long(k) : 60, fill: 'both' });
    }
    i = n;
    const r = rect(n);
    place(r.left, r.bottom - 2, 90);
    timer = setTimeout(() => { if (over) return; place(r.right, r.bottom - 2, long(n) - 90); timer = setTimeout(() => { if (n + 1 < units.length) step(n + 1); else if (!heard) finish(); }, long(n) - 60); }, 90);
  };
  const finish = cut => {
    if (over) return; over = true; clearTimeout(timer); clearTimeout(limit); clearInterval(watch);
    if (penStop === stop) penStop = null;
    if (cut) { marks.forEach(m => m.remove()); pen.remove(); home.classList.remove('out'); return; }
    // The voice can finish a little before the guess: sweep up the last words, then go home.
    for (let k = i + 1; k < units.length; k++) { const r = rect(k), m = h('div', { class: 'penmark' }); Object.assign(m.style, { left: r.left - 3 + 'px', top: r.top + 'px', width: r.width + 6 + 'px', height: r.height + 'px' }); document.body.append(m); marks.push(m); }
    const r = rect(units.length - 1); place(r.right, r.bottom - 2, 150);
    setTimeout(() => { marks.forEach(m => { m.classList.add('fade'); setTimeout(() => m.remove(), 400); }); place(...homeAt(), 500); }, 450);
    setTimeout(() => { pen.remove(); if (!penStop) home.classList.remove('out'); }, 980);
  };
  const stop = () => finish(true);
  penStop = stop;
  // She moved on, or the page changed shape: put the pen away and stop talking.
  const watch = setInterval(() => { if (!on()) { finish(true); if (window.speechSynthesis) speechSynthesis.cancel(); } }, 120);
  const total = units.reduce((n, u, k) => n + long(k), 0), limit = setTimeout(() => finish(), 1500 + total * 2.5);
  place(...homeAt(), 0); document.body.append(pen); home.classList.add('out'); void pen.offsetWidth;
  const f = rect(0); place(f.left, f.bottom - 2, 550);
  setTimeout(() => {
    if (over) return;
    const talking = talk(at => { heard = true; let n = 0; units.forEach((u, k) => { if (u.at <= at) n = k; }); step(n); }, () => finish());
    // No voice on this machine, or a slow one: slide along anyway.
    timer = setTimeout(() => { if (i < 0) step(0); }, talking ? 700 : 0);
    if (!talking) setTimeout(() => finish(), total + 300);
  }, 600);
}
addEventListener('resize', () => penStop && penStop());
