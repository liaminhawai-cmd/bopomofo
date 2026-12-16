/* The talking pen (點讀筆, like the ones Taiwanese kids use).
   Tap the pen, then tap any word or character anywhere: story, tasks, books.
   It reads that one word out loud, but it eats a coin, and she sees the coins
   fly out of her wallet. It switches itself off after each word, so a stray
   tap never costs anything. */
const PEN_COST = 1;
let penOn = false;

function setPen(on) {
  penOn = on;
  document.body.classList.toggle('penmode', on);
  const b = $('penBtn'); if (b) b.classList.toggle('on', on);
  let tip = $('pentip');
  if (on && !tip) document.body.append(tip = h('div', { id: 'pentip' }, '🖊️ Tap a word you don\'t know. It costs ' + PEN_COST + ' 🪙.'));
  if (!on && tip) tip.remove();
}
function wordAt(x, y, target) {
  const zc = target.closest && target.closest('.zc');
  if (zc) { const c = zc.querySelector('.zh'); return c ? { text: c.textContent, zh: true, el: zc } : null; }
  if (target.closest && target.closest('.zz')) return null;
  let node, off;
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
  else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
  if (!node || node.nodeType !== 3) return null;
  const s = node.nodeValue;
  if (/[㐀-鿿]/.test(s[off] || '')) return { text: s[off], zh: true, el: node.parentElement };
  if (/[㐀-鿿]/.test(s[off - 1] || '')) return { text: s[off - 1], zh: true, el: node.parentElement };
  let a = off, b = off;
  while (a > 0 && /[A-Za-z']/.test(s[a - 1])) a--;
  while (b < s.length && /[A-Za-z']/.test(s[b])) b++;
  const w = s.slice(a, b).replace(/^'+|'+$/g, '');
  return w ? { text: w, zh: false, el: node.parentElement } : null;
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
  const label = h('div', { class: 'penword' + (w.zh ? ' cjk' : '') }, w.text);
  label.style.left = x + 'px'; label.style.top = y + 'px';
  document.body.append(label); setTimeout(() => label.remove(), 1800);
  setTimeout(() => w.zh ? zh(w.text) : en(w.text), 650);
}
// In pen mode, the next tap anywhere is a pen tap and does nothing else.
document.addEventListener('click', e => {
  if (!penOn || e.target.closest('#penBtn')) return;
  e.preventDefault(); e.stopPropagation();
  penRead(e.clientX, e.clientY, e.target);
}, true);
document.addEventListener('keydown', e => { if (penOn && e.key === 'Escape') setPen(false); });
