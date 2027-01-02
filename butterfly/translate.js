/* 外公's old translator 翻譯機. It works like the talking pen: tap it, then tap a word. The word flips, on the page,
   to the other language: English to Chinese (with ㄅㄆㄇ), Chinese to English. Tap it again to flip it back, as often as she likes.
   It costs more than hearing the word, because it gives the answer away. Words are in trans-words.js. */
const TRANS_ART = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#3b2a3d" stroke-width="3" stroke-linejoin="round"><path d="M44 12 V3" stroke-width="4" stroke-linecap="round"/><rect x="9" y="11" width="46" height="50" rx="8" fill="#b9b3a6"/><rect x="15" y="17" width="34" height="20" rx="3" fill="#bfe08a"/></g><text x="23.500" y="32.500" font-size="15" font-weight="700" text-anchor="middle" fill="#2f4a1f">A</text><text x="40" y="32.500" font-size="14" font-weight="700" text-anchor="middle" fill="#2f4a1f">中</text><g fill="#3b2a3d"><circle cx="20" cy="45" r="3"/><circle cx="32" cy="45" r="3"/><circle cx="44" cy="45" r="3" fill="#e5484d"/><circle cx="20" cy="54" r="3"/><circle cx="32" cy="54" r="3"/><circle cx="44" cy="54" r="3"/></g></svg>';
const EN2ZH = {}, ZH2EN = {};
TRANS_EN.join('/').split('/').forEach(x => { const [z, e] = x.split('='); (e || '').split(' ').forEach(w => { w = w.toLowerCase(); if (w && !EN2ZH[w]) EN2ZH[w] = z; }); });
TRANS_ZH.join('/').split('/').forEach(x => { const i = x.indexOf('='); if (i > 0 && !ZH2EN[x.slice(0, i)]) ZH2EN[x.slice(0, i)] = x.slice(i + 1); });
NAMES_ZH.forEach(n => { ZH2EN[n] = null; });
const ZH_LONG = 6;
// Where the Chinese words start and end: take the longest word it knows, again and again. → [[start, end], …]
function zhCut(chars) {
  const out = [];
  for (let i = 0; i < chars.length;) {
    let n = Math.min(ZH_LONG, chars.length - i);
    while (n > 1 && ZH2EN[chars.slice(i, i + n).join('')] === undefined) n--;
    out.push([i, i + n]); i += n;
  }
  return out;
}
const zhWordAt = (chars, i) => zhCut(chars).find(([a, b]) => i >= a && i < b);
function enToZh(word) {
  const w = word.toLowerCase().replace(/’/g, "'"), tries = [w, w.replace(/'s$/, '')], b = tries[1];
  if (/ies$/.test(b)) tries.push(b.slice(0, -3) + 'y');
  if (/ied$/.test(b)) tries.push(b.slice(0, -3) + 'y');
  if (/s$/.test(b)) tries.push(b.slice(0, -1), b.slice(0, -2));
  if (/ves$/.test(b)) tries.push(b.slice(0, -3) + 'f');
  for (const end of ['ed', 'ing']) if (b.endsWith(end)) { const s = b.slice(0, -end.length); tries.push(s, s + 'e', s.slice(0, -1)); }
  const hit = tries.find(t => EN2ZH[t]); return hit && EN2ZH[hit];
}
// In the middle of a line, a big letter means a name. Chocs and butterflies in a line are just words.
const isName = w => { w = w.replace(/['’]s$/i, ''); return /^[A-Z]/.test(w) && NAMES.includes(w[0] + w.slice(1).toLowerCase()); };

let transOn = false;
function setTrans(on) {
  if (on && penOn) setPen(false);
  transOn = on; document.body.classList.toggle('transmode', on); $('transBtn').classList.toggle('on', on);
  let tip = $('pentip');
  if (on && !tip) document.body.append(tip = h('div', { id: 'pentip' }, 'Now tap a word to flip it. ' + CFG.transCost + '🪙'));
  if (!on && tip) tip.remove();
}
function transRead(x, y, target) {
  const w = wordAt(x, y, target); setTrans(false); if (!w) return;
  // Spanish and Taiwanese are in slanted letters. This machine only knows English and Chinese.
  const near = !w.zh && w.range.startContainer.parentElement.closest('i:not(.eng)');
  if (near || !w.zh && /[áéíóúñü]/i.test(w.text)) return toast('“' + w.text + '” is ' + (near && near.classList.contains('tai') ? 'Taiwanese' : 'Spanish') + '. 外公\'s machine only knows English and Chinese.');
  const name = w.zh ? NAMES_ZH.includes(w.text) : isName(w.text), to = name ? null : w.zh ? ZH2EN[w.text] : enToZh(w.text);
  if (!w.zh && /^the$/i.test(w.text)) return toast('Chinese has no word for “the”. Lucky Chinese!');
  if (to && to[0] === '(') return toast('“' + w.text + '” ' + to.slice(1, -1) + '.');
  if (name) return toast('“' + w.text + '” is a name. It stays the same!');
  if (!to && !w.zh && NOISES.test(w.text)) return toast('“' + w.text + '” is just a noise!');
  if (!to) return toast('The old translator goes beep. It does not know that one.');
  if (S.coins < CFG.transCost) return tooPoor(CFG.transCost);
  lastTap = $('transBtn'); spend(CFG.transCost, 'Translated: ' + w.text); track(w.zh ? 'zh:pen' : 'en:pen', false, w.text);
  const page = w.range.startContainer;
  setTimeout(() => { if (page.isConnected) flipWord(w, to); }, window.__fast ? 0 : COIN_MS);
}
function flipWord(w, to) {
  // was: the word as it is on the page. It is hidden, not taken away, so the line can still be read out and checked.
  let was;
  if (w.zcs) was = w.zcs;
  else {
    const n = w.range.startContainer, a = w.range.startOffset + w.range.toString().indexOf(w.text), mid = n.splitText(a); mid.splitText(w.text.length);
    const box = h('span', { class: 'flipwas' }); mid.replaceWith(box); box.append(mid); was = [box];
  }
  const now = h('button', { class: 'flip noruby' + (w.zh ? '' : ' cjk'), type: 'button', html: w.zh ? esc(to) : rubyHTML(to) });
  const back = h('button', { class: 'flip was noruby hidden' + (w.zh ? ' cjk' : ''), type: 'button', html: w.zh ? rubyHTML(w.text) : esc(w.text) });
  const turn = (from, next) => e => { e.stopPropagation(); e.preventDefault(); from.classList.add('hidden'); next.classList.remove('hidden'); pop(700); };
  now.addEventListener('click', turn(now, back)); back.addEventListener('click', turn(back, now));
  [now, back].forEach(b => b.addEventListener('pointerdown', e => e.stopPropagation()));   // not a drag
  was[0].before(now, back); was.forEach(x => x.classList.add('flipped')); pop(900);
}
document.addEventListener('click', e => {
  if (!transOn || e.target.closest('#transBtn')) return;
  e.preventDefault(); e.stopPropagation(); transRead(e.clientX, e.clientY, e.target);
}, true);
document.addEventListener('keydown', e => { if (transOn && e.key === 'Escape') setTrans(false); });
$('transBtn').innerHTML = TRANS_ART;
$('transBtn').onclick = () => setTrans(!transOn);
