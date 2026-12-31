/* The talking pen (點讀筆, like the ones Taiwanese kids use). It is the ONE thing
   that reads story, notes and books out loud.
   - The pen at the top: tap it, then tap any word. For one coin it sounds the word out, bit by bit
     (sh·i·p, or ㄅ·ㄚ·ˋ). She puts it together. For three more coins it says the whole word.
   - The small pen by a line, note or page: it reads all of it.
   Both look the same: the pen flies out of the top bar, slides along under the
   words as they are said, and flies home. Coins fly out of the wallet to pay it.
   The top pen switches itself off after each word, so a stray tap costs nothing. */
const WORD_COST = CFG.wordCost, COIN_MS = 800;
let penOn = false;

function setPen(on) {
  if (on && transOn) setTrans(false);
  penOn = on;
  document.body.classList.toggle('penmode', on);
  const b = $('penBtn'); if (b) b.classList.toggle('on', on); if (on) { loadZyAudio(); wakeTAC(); }
  let tip = $('pentip');
  if (on && !tip) document.body.append(tip = h('div', { id: 'pentip' }, 'Now tap a word to sound it out.'));
  if (!on && tip) tip.remove();
}
function wordAt(x, y, target) {
  const zc = target.closest && target.closest('.zc');
  if (zc) {
    // The whole Chinese word, not just the one character: 明天, not 明.
    const run = [zc], isC = e => e && e.classList && e.classList.contains('zc') && !e.classList.contains('flipped');
    while (isC(run[0].previousSibling)) run.unshift(run[0].previousSibling);
    while (isC(run[run.length - 1].nextSibling)) run.push(run[run.length - 1].nextSibling);
    const chars = run.map(e => { const c = e.querySelector('.zh'); return c ? c.textContent : ''; }), [a, b] = zhWordAt(chars, run.indexOf(zc)), zcs = run.slice(a, b);
    if (zcs.some(e => !e.querySelector('.zh'))) return null;
    const r = document.createRange(); r.setStart(zcs[0].querySelector('.zh').firstChild, 0); r.setEnd(zcs[zcs.length - 1].querySelector('.zh').firstChild, 1);
    return { text: chars.slice(a, b).join(''), zh: true, zcs, range: r };
  }
  if (target.closest && target.closest('.zz')) return null;
  let node, off;
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
  else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
  if (!node || node.nodeType !== 3) return null;
  const s = node.nodeValue;
  if (/[㐀-鿿]/.test(s[off] || '')) return { text: s[off], zh: true, range: rangeOf(node, off, off + 1) };
  if (/[㐀-鿿]/.test(s[off - 1] || '')) return { text: s[off - 1], zh: true, range: rangeOf(node, off - 1, off) };
  let a = off, b = off;
  while (a > 0 && /[A-Za-z'\u00c0-\u024f\u1e00-\u1eff]/.test(s[a - 1])) a--;
  while (b < s.length && /[A-Za-z'\u00c0-\u024f\u1e00-\u1eff]/.test(s[b])) b++;
  const w = s.slice(a, b).replace(/^'+|'+$/g, '');
  return w ? { text: w, zh: false, range: rangeOf(node, a, b) } : null;
}
function penRead(x, y, target) {
  const w = wordAt(x, y, target);
  setPen(false);
  if (!w) return;
  // The word she has to work out herself, in a puzzle about just that word.
  if (target.closest && target.closest('.nopen')) return toast('This one is for you to work out.');
  const bits = penBits(w), whole = () => { talker = null; track(w.zh ? 'zh:pen' : 'en:pen', false, w.text); };
  lastTap = $('penBtn');
  if (bits) return soundCard(w, bits, whole);   // free
  // A word the sound list does not have: the pen says all of it, so it costs what a whole word costs.
  if (!spend(WORD_COST, 'Talking pen: ' + w.text)) return;
  whole();
  setTimeout(() => penSwipe([{ at: 0, range: w.range }], w.text, w.zh, true), window.__fast ? 0 : COIN_MS);
}
/* ─── Sounding out ───
   The bits of a word: { t: what it looks like, say: its sounds, ranges: where it is on the page }. No say = silent. */
function penBits(w) {
  if (w.zh) {
    // A word of two characters is sounded out one after the other.
    if (w.zcs && w.zcs.length > 1) { const all = w.zcs.map((e, i) => penBits({ zh: true, text: [...w.text][i], zcs: [e] })); return all.some(b => !b) ? null : all.flat(); }
    let zy = '', els = []; const zz = w.zcs && w.zcs[0].querySelector('.zz');
    if (zz) { const bs = [...zz.querySelectorAll('b')], light = bs.find(b => b.classList.contains('lt')), body = bs.filter(b => b !== light), tm = zz.querySelector('.tm'); zy = (light ? '˙' : '') + body.map(b => b.firstChild.nodeValue).join('') + (tm ? tm.textContent : ''); els = body.concat(light || tm || []); }
    else zy = zyOf([w.text], 0) || '';
    const syms = zySyms(zy); if (!syms.length) return null;
    return syms.map((s, i) => ({ t: s, ch: i ? '' : w.text, say: [s], tone: !!TONES[s], vowel: lastVowel(syms.slice(0, i)), ranges: els[i] ? [els[i]] : [] }));
  }
  const src = SOUND_IT[plainTxt(w.text).toLowerCase()]; if (!src || typeof SOUND_AUDIO === 'undefined') return null;
  const at = w.range.startOffset + w.range.toString().indexOf(w.text), node = w.range.startContainer, bits = []; let k = 0;
  src.split(' ').forEach(x => {
    const cut = x.lastIndexOf('/'), t = x.slice(0, cut), snd = x.slice(cut + 1), rg = rangeOf(node, at + k, at + k + t.length); k += t.length;
    const bit = { t: w.text.slice(k - t.length, k), say: snd === '-' || snd === '~' ? null : snd === '@' && t.toLowerCase() === 'er' ? ['3:'] : snd.split('+')   /* er says "er", not "uh" */, ranges: [rg] };
    // cake: the e lights up with the a
    if (snd === '~') { const v = bits.slice().reverse().find(b => b.say && /[aeiouy]/i.test(b.t)); if (v) { v.ranges.push(rg); bit.pal = v; } }
    bits.push(bit);
  });
  return bits;
}
const sndBufs = {};
async function sndBuf(code) {
  if (!sndBufs[code]) { const bin = atob(SOUND_AUDIO[code]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); sndBufs[code] = await TAC.decodeAudioData(u.buffer); }
  return sndBufs[code];
}
function wakeTAC() { try { TAC = TAC || new (window.AudioContext || window.webkitAudioContext)(); if (TAC.state !== 'running') TAC.resume().catch(() => {}); } catch (e) {} }
// A tablet that has slept, or was locked, can leave the sound stuck: it says it is on, but its clock stands still. Then start a new one.
async function soundOn() {
  wakeTAC(); if (!TAC) return; const c = TAC, t = c.currentTime;
  for (let i = 0; i < 8; i++) { if (c.state === 'running' && c.currentTime > t) return; await new Promise(r => setTimeout(r, 50)); }
  if (TAC !== c) return; try { c.close().catch(() => {}); } catch (e) {} TAC = null; wakeTAC();
}
// Say one bit. Gives back how long it takes, in ms.
async function sayBit(b, isZh) {
  if (!b.say) return 0;
  // The same player as the family's voices: it still works when a tablet has shut the other kind of sound (out of screen time, or just woken up). If it will not play: the other kind.
  const url = c => isZh ? (!b.tone && zyAudioState === 2 && ZHUYIN_AUDIO[c]) : SOUND_AUDIO[c] && 'data:audio/mpeg;base64,' + SOUND_AUDIO[c], list = !isZh && b.say.join() === 'j,u:' ? ['ju:'] : b.say;
  if (list.every(url)) { let ok = true; for (const c of list) { if (!await new Promise(f => { playVox(url(c), () => f(true)).then(p => { if (!p) f(false); }); setTimeout(() => f(true), 2500); })) { ok = false; break; } } if (ok) return 150; }
  await soundOn();
  if (isZh) return 1000 * await (b.tone ? playTone(b.vowel, b.say[0]) : playSym(b.say[0]));
  let at = 0;
  const say = list;   // you, cute: one recording
  try { for (const c of say) { const buf = await sndBuf(c), src = TAC.createBufferSource(); src.buffer = buf; src.connect(TAC.destination); src.start(TAC.currentTime + at + .02); at += Math.max(.12, buf.duration - .04) * (say.length > 1 ? .8 : 1); } } catch (e) { return 400; }
  return at * 1000 + 190;
}
const SOUND_GAP = 1000;   // sounding out is slow: a second of quiet after each sound. She can tap any sound to hear just that one.
let cardOff = null;
function soundCard(w, bits, whole) {
  if (cardOff) cardOff(); if (penStop) penStop(); if (w.zh) loadZyAudio(); wakeTAC();
  const node = w.range.startContainer, r = w.range.getBoundingClientRect(); let run = 0, marks = [], paid = false;
  const unmark = () => { marks.forEach(m => m.remove()); marks = []; };
  const light = (b, el) => {
    unmark(); row.querySelectorAll('.on').forEach(x => x.classList.remove('on')); if (!b) return;
    el.classList.add('on'); bits.forEach((x, i) => { if (x.pal === b) els[i].classList.add('on'); });
    b.ranges.forEach(g => { const q = g.getBoundingClientRect(), m = h('div', { class: 'penmark' }); Object.assign(m.style, { left: q.left - 1 + 'px', top: q.top + 'px', width: q.width + 2 + 'px', height: q.height + 'px' }); document.body.append(m); marks.push(m); });
  };
  const wait = ms => new Promise(f => setTimeout(f, ms));   // "No waiting" (dev.js) does not touch voices: sounds must never pile up
  const els = bits.map(b => h('button', { class: 'bit' + (b.say || b.pal ? '' : ' quiet') + (b.tone ? ' tonebit' : ''), onclick: async () => { const me = ++run, x = b.pal || b; if (!x.say) return; wakeTAC(); light(x, els[bits.indexOf(x)]); await wait(await sayBit(x, w.zh)); if (me === run) light(null); } }, b.t));
  const row = h('div', { class: 'bits' + (w.zh ? ' cjk' : '') }, ...bits.flatMap((b, i) => [b.ch ? h('span', { class: 'bitchar' }, b.ch) : null, els[i]]));
  const all = async () => { const me = ++run; wakeTAC(); for (let i = 0; i < bits.length; i++) { if (!bits[i].say) continue; light(bits[i], els[i]); await wait(await sayBit(bits[i], w.zh) + SOUND_GAP); if (me !== run) return; } light(null); };
  const big = h('button', { class: 'go wholebtn', onclick: () => {
    if (!paid && !spend(WORD_COST, 'Talking pen: ' + w.text)) return;
    const first = !paid; paid = true; if (first) whole(); run++; light(null);
    setTimeout(() => { if (!card.isConnected) return; big.textContent = '🔊 Say it again'; penSwipe([{ at: 0, range: w.range }], w.text, w.zh, true); }, first && !window.__fast ? COIN_MS : 0);
  } }, 'Say the whole word ', coinSlot(WORD_COST));
  const card = h('div', { class: 'soundcard noruby' }, row, h('div', { class: 'cardbtns' }, h('button', { onclick: all }, '🔊 Again'), big));
  document.body.append(card);
  const cw = card.offsetWidth, ch = card.offsetHeight, up = r.top - ch - 14;
  card.style.left = Math.max(8, Math.min(innerWidth - cw - 8, r.left + r.width / 2 - cw / 2)) + 'px';
  card.style.top = (up > 8 ? up : Math.min(innerHeight - ch - 8, r.bottom + 14)) + 'px';
  const out = e => { if (!card.contains(e.target)) off(); }, off = () => { run++; hushZy(); unmark(); card.remove(); clearInterval(watch); document.removeEventListener('pointerdown', out, true); removeEventListener('resize', off); cardOff = null; };
  const watch = setInterval(() => { if (!node.isConnected) off(); }, 150);
  document.addEventListener('pointerdown', out, true); addEventListener('resize', off); cardOff = off;
  setTimeout(() => { if (card.isConnected) all(); }, w.zh && zyAudioState !== 2 ? 500 : 60);
}
// In pen mode, the next tap anywhere is a pen tap and does nothing else.
document.addEventListener('click', e => {
  if (!penOn || e.target.closest('#penBtn')) return;
  e.preventDefault(); e.stopPropagation();
  penRead(e.clientX, e.clientY, e.target);
}, true);
document.addEventListener('keydown', e => { if (penOn && e.key === 'Escape') setPen(false); });

/* ─── The pen reading: one animation for a word, a line, a note or a page ─── */
const PEN_ART = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"><path d="M3 61 L9 42 L22 55 Z" fill="#ffe27a"/><path d="M9 42 L43 8 Q50 3 56 8 Q61 14 56 21 L22 55 Z" fill="#6fa8ff"/></g><g transform="rotate(-45 44 22)"><rect x="33" y="16" width="22" height="11" rx="3" fill="#ffd45e" stroke="#3b2a3d" stroke-width="2.4"/><rect class="penslot" x="37" y="20" width="14" height="3.4" rx="1.7" fill="#3b2a3d"/></g><circle cx="27" cy="33" r="2.6" fill="#3b2a3d"/><circle cx="33" cy="39" r="2.6" fill="#3b2a3d"/><path d="M25 39 Q25 43 29 43" fill="none" stroke="#3b2a3d" stroke-width="2.4" stroke-linecap="round"/></svg>';
// Before Captain Cocoa gives her the pen (chapter 1), lines have a plain 🔊 and no pen flies.
const hasPen = () => !!(S.items && S.items.pen);
const penIcon = () => h('span', { class: 'penart', html: PEN_ART });
$('penBtn').innerHTML = PEN_ART;
function penLabel(btn, cost) {
  btn.classList.add('penread', 'noruby'); btn.innerHTML = ''; btn.append(hasPen() ? penIcon() : '🔊 ', h('span', {}, 'Read it'), cost ? coinSlot(cost) : '');
}
// getEl: what to slide along. isPaid/pay: hearing it again is free.
function penButton(getEl, text, isZh, cost, why, isPaid, pay) {
  const b = h('button', { onclick: () => {
    const now = isPaid() ? 0 : cost;
    if (now && !spend(now, why)) return;
    pay(); save(); setTimeout(() => penLabel(b), now && !window.__fast ? COIN_MS : 0); penSays(getEl(), text, isZh, now);
  } });
  penLabel(b, isPaid() ? 0 : cost);
  return b;
}
function rangeOf(node, a, b) { const r = document.createRange(); r.setStart(node, a); r.setEnd(node, b); return r; }
const PEN_UNIT = /[A-Za-z0-9'\u00c0-\u024f\u1e00-\u1eff]+|[㐀-鿿]/g;
// Every word (or character) of text, with its place on the page. Skips the ㄅㄆㄇ and the pictures.
function penUnits(el, text) {
  const spots = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.zz, .gotpic, .zy, .flip') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = walk.nextNode());) for (const m of n.nodeValue.matchAll(PEN_UNIT)) spots.push({ w: m[0], range: rangeOf(n, m.index, m.index + m[0].length) });
  const units = []; let k = 0;
  for (const m of text.matchAll(PEN_UNIT)) {
    const j = spots.findIndex((s, i) => i >= k && s.w === m[0]);
    if (j >= 0) { units.push({ at: m.index, range: spots[j].range }); k = j + 1; }
  }
  return units;
}
function penSays(el, text, isZh, cost) {
  // The coin drops in the slot first. Then the pen talks.
  setTimeout(() => { if (el.isConnected) penSwipe(penUnits(el, text), text, isZh); }, cost && !window.__fast ? COIN_MS : 0);
}
let penStop = null;
function penSwipe(units, text, isZh, plain) {
  if (penStop) penStop(); if (plain) talker = null;
  let mine = 0; const talk = (at, end) => { speak(text, isZh ? 'zh-TW' : 'en-AU', isZh ? 0.8 : 0.85, at, end); mine = ttsJob; };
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
  const watch = setInterval(() => { if (!on()) { finish(true); if (mine === ttsJob) noTalk(); } }, 120);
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
