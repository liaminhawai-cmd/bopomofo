/* Everything she can tap to put somewhere, she can drag there as well.
   The matching games, the garden and the shop have their own way to do both (matchUp in checks.js, garden.js).
   This file is for all the buttons that only had a tap. One line for each kind:
     from: what she can pick up    to: where it can land (or a function: (x, y, b) => the place or null)
     drop(b, place, x, y): what happens. Nothing given: the same as a tap on it. */
const DRAGS = [
  { from: '.buildtask .tile', to: '.buildline', drop: (b, line, x, y) => line._drop(b, x, y), away: b => b.classList.contains('in') && b.click() },
  { from: '.codebank .tile', to: '.codeslot:not(.ok)', drop: (b, slot) => { slot.click(); b.click(); } },
  { from: '.dressbit', to: '.dressme' },
  { from: '.mtile', to: '.morph .note' },
  { from: '.reply', to: '.chat' },
  { from: '#stage .pickspot', to: '#stage .castrow .av[data-id=bf]' },
  // The story wants something: out of the bag and into the picture, or on to Butterfly.
  { from: '#bagview.wants .icard', to: (x, y) => { const c = document.querySelector('.bagcard').getBoundingClientRect(), f = document.querySelector('.bagface'), r = f && f.getBoundingClientRect(); return r && x > r.left && x < r.right && y > r.top && y < r.bottom ? f : x < c.left || x > c.right || y < c.top || y > c.bottom ? $('stage') : null; } }
];
document.addEventListener('pointerdown', e => {
  const D = DRAGS.find(d => e.target.closest && e.target.closest(d.from)); if (!D || e.button) return;
  const b = e.target.closest(D.from); if (b.disabled || penOn || transOn) return;
  const sx = e.clientX, sy = e.clientY, r = b.getBoundingClientRect(); let copy = null, over = null;
  const place = (x, y) => typeof D.to === 'function' ? D.to(x, y, b) : [...document.querySelectorAll(D.to)].find(t => { const q = t.getBoundingClientRect(), m = 14; return x > q.left - m && x < q.right + m && y > q.top - m && y < q.bottom + m; }) || null;
  const move = v => {
    if (!copy) {
      if (Math.hypot(v.clientX - sx, v.clientY - sy) < 10) return;
      copy = b.cloneNode(true); copy.classList.add('dragcopy'); copy.removeAttribute('data-id'); const z = b.offsetWidth ? r.width / b.offsetWidth : 1;
      copy.style.cssText = getComputedStyle(b).cssText || ''; Object.assign(copy.style, { position: 'fixed', left: 0, top: 0, margin: 0, width: r.width + 'px', height: r.height + 'px', zIndex: 9999, pointerEvents: 'none', animation: 'none', transition: 'none', opacity: 1 });
      if (z !== 1) copy.style.fontSize = parseFloat(getComputedStyle(b).fontSize) * z + 'px';
      document.body.append(copy); b.classList.add('lifted');
    }
    copy.style.transform = `translate(${r.left + v.clientX - sx}px, ${r.top + v.clientY - sy}px) rotate(-3deg) scale(1.04)`;
    const p = place(v.clientX, v.clientY); if (p !== over) { if (over) over.classList.remove('dropover'); if (p) p.classList.add('dropover'); over = p; }
  };
  const up = v => {
    ['pointermove', 'pointerup', 'pointercancel'].forEach(k => removeEventListener(k, k === 'pointermove' ? move : up));
    if (!copy) return;
    copy.remove(); b.classList.remove('lifted'); if (over) over.classList.remove('dropover');
    // The browser may send a click after a drag. That one does not count.
    const no = c => { c.stopImmediatePropagation(); c.preventDefault(); }; addEventListener('click', no, true);
    setTimeout(() => {
      removeEventListener('click', no, true); if (v.type !== 'pointerup' || !b.isConnected || b.disabled) return;
      const p = place(v.clientX, v.clientY); if (p) D.drop ? D.drop(b, p, v.clientX, v.clientY) : b.click(); else if (D.away) D.away(b);
    }, 0);
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
