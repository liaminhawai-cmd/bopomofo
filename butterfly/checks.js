/* Little reading checks inside the story.
   Made from the story lines themselves, so new chapters get them for free.
   The whole line is always there to read: nothing is hidden or guessed.
   About one line in three (never two in a row) asks her to match a word and a picture:
   - a picture pops up: tap the word in the line that says it
   - a word in the line lights up: pick its picture (the wrong pictures look alike: ship/shop)
   - the same with Chinese characters that have a picture (魚 🐟, 花 🌸, 雨 🌧️)
   Every line also needs a moment before ▸ works, so tapping through does not work. */
const PICS = {
  choc: '🍫', chocs: '🍫', shop: '🏪', cheese: '🧀', dog: '🐕', dogs: '🐕', sock: '🧦', socks: '🧦', fish: '🐟', ship: '🚢', bag: '🎒',
  sun: '☀️', hat: '🎩', van: '🚐', car: '🚗', taxi: '🚕', plane: '✈️', tree: '🌳', moon: '🌙', cat: '🐈', duck: '🦆', ducks: '🦆',
  bench: '🪑', map: '🗺️', chips: '🍟', sea: '🌊', sand: '🏖️', boat: '⛵', rain: '🌧️', kite: '🪁', egg: '🥚', noodles: '🍜', rice: '🍚',
  soup: '🍲', mango: '🥭', bun: '🥟', dumpling: '🥟', dumplings: '🥟', broccoli: '🥦', apple: '🍏', peas: '🫛', crab: '🦀', bell: '🔔',
  clock: '🕰️', phone: '📱', book: '📖', door: '🚪', window: '🪟', bed: '🛏️', net: '🥅', paint: '🎨', toothbrush: '🪥', train: '🚆',
  bucket: '🪣', chair: '🪑', flowers: '💐', flower: '🌸', fridge: '🧊', hill: '⛰️', wing: '🪽', cake: '🍰', milk: '🥛', bus: '🚌',
  cape: '🦸', note: '📝', sack: '💰', ice: '🧊', seeds: '🌱', seed: '🌱', tofu: '🧈', tea: '🧋', tongue: '👅', eyes: '👀', feet: '🦶',
  nose: '👃', spoon: '🥄', bowl: '🥣', box: '📦', key: '🔑', cup: '☕', pig: '🐷', frog: '🐸', chick: '🐥', bird: '🐦', seagulls: '🐦',
  scooter: '🛵', scooters: '🛵', temple: '⛩️', card: '💳', ball: '⚽', sticker: '🏷️', freezer: '🧊', gun: '🔫', puddle: '💧'
};
const ZH_PICS = { 魚: '🐟', 貓: '🐈', 狗: '🐕', 鳥: '🐦', 花: '🌸', 雨: '🌧️', 水: '💧', 山: '⛰️', 日: '☀️', 月: '🌙', 樹: '🌳', 木: '🪵',
  車: '🚗', 書: '📖', 牛: '🐄', 羊: '🐑', 馬: '🐴', 手: '✋', 口: '👄', 目: '👁️', 火: '🔥', 雲: '☁️', 門: '🚪', 雞: '🐔', 蛋: '🥚',
  茶: '🍵', 飯: '🍚', 麵: '🍜', 球: '⚽', 帽: '🎩', 糖: '🍬', 海: '🌊', 家: '🏠', 風: '🌬️', 杯: '🥤', 碗: '🥣', 人: '🧍', 錢: '💰',
  菜: '🥬', 機: '✈️', 卡: '💳', 星: '⭐', 雪: '❄️', 蟲: '🐛', 豬: '🐷', 兔: '🐰', 蛇: '🐍', 龍: '🐉', 米: '🍚', 瓜: '🍉', 刀: '🔪', 椅: '🪑', 燈: '💡' };
const SWAPS = [['sh', 'ch', 'th', 'wh'], ['ee', 'ea', 'e'], ['ai', 'ay', 'a'], ['oo', 'ow', 'ou', 'o'], ['oa', 'ow', 'o'], ['ar', 'or', 'er', 'ir', 'ur'], ['ck', 'k', 'g'], ['ng', 'nk'], ['igh', 'i'], ['oi', 'oy']];
const TRICKY = new Set('the was said are you your they there were what where who come some one two does have give live put want watch could would should here very said into onto'.split(' '));
let WORDS = null;
function wordBank() {
  if (WORDS) return WORDS;
  WORDS = new Set();
  const add = s => (s.toLowerCase().match(/[a-z]+/g) || []).forEach(w => WORDS.add(w));
  (window.EPISODES || []).forEach(e => Object.values(e.scenes).forEach(sc => (sc.lines || []).forEach(l => { if (Array.isArray(l) && typeof l[1] === 'string') add(l[1]); })));
  (window.BOOKS || []).forEach(b => b.lang !== 'zh' && b.pages.forEach(p => add(p.t)));
  'cat hat mat sat bat rat fat pat can man pan fan van ran dog log fog hog jog hot pot not dot got lot cot big pig dig wig fig jig sit hit bit fit kit pit bed red fed led wed ten hen pen men den bun fun run sun gun hug mug bug rug jug tug cut hut nut bus box fox top hop mop pop cup pup map tap nap cap lap sad mad bad dad hid lid kid did wet net pet jet get let bet set leg peg hen web chip ship shop chop chat that hat fish dish wish much such bath path moth math thin chin shin sock rock lock duck luck back sack pack lick sick ring sing king long song bang sheep jeep deep beep feet meet seat meat sea tea pea moon soon spoon food boat coat goat road rain pain train tail sail mail play day say way car star park dark bark farm cheese check chick chest when what which whip night light right high oil boil boy toy cow how now town down out shout'.split(' ').forEach(w => WORDS.add(w));
  return WORDS;
}
function lookalikes(w) {
  const bank = wordBank(), us = units(w), out = new Set();
  us.forEach((u, i) => {
    const grp = SWAPS.find(g => g.includes(u));
    const alts = grp ? grp.filter(x => x !== u) : /^[aeiou]$/.test(u) ? 'aeiou'.replace(u, '').split('') : [];
    alts.forEach(a => { const v = us.slice(0, i).join('') + a + us.slice(i + 1).join(''); if (v !== w && bank.has(v)) out.add(v); });
  });
  // a different first sound: cat → hat, mat
  if (out.size < 2) ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'l', 'm', 'n', 'p', 'r', 's', 't', 'w', 'sh', 'ch', 'th'].forEach(a => { const v = a + us.slice(1).join(''); if (v !== w && bank.has(v)) out.add(v); });
  return [...out];
}
function hashStr(s) { let x = 7; for (const ch of s) x = (x * 31 + ch.codePointAt(0)) >>> 0; return x; }
function wordsOf(s) { return s.match(/[A-Za-z']+/g) || []; }

// Pictures that look like a trap for this word: ship → shop, sheep, chick …
function picDecoys(w, right, avoid) {
  const keys = Object.keys(PICS).filter(k => PICS[k] !== right && !avoid.includes(PICS[k]));
  const alike = new Set(lookalikes(w));
  const score = k => (alike.has(k) ? 4 : 0) + (k[0] === w[0] ? 2 : 0) + (k.slice(0, 2) === w.slice(0, 2) ? 2 : 0) + (k.slice(-2) === w.slice(-2) ? 1 : 0) + Math.random();
  const out = [];
  keys.sort((a, b) => score(b) - score(a)).forEach(k => { if (out.length < 2 && !out.includes(PICS[k])) out.push(PICS[k]); });
  return out;
}

// Decide if (and how) this line gets a check.
function pickCheck(who, what) {
  const key = typeof what === 'string' ? what : what && what.zh;
  if (!key) return null;
  const hsh = hashStr(key);
  if (hsh % 3 !== 0) return null;
  if (cur && cur.lastCheck === cur.scene + ':' + (cur.line - 2)) return null;
  if (typeof what === 'string') {
    const ws = wordsOf(what);
    const pics = [...new Set(ws.map(w => w.toLowerCase()).filter(w => PICS[w]))];
    if (!pics.length) return null;
    const w = pics[hsh % pics.length], right = PICS[w];
    if ((hsh >> 3) % 2) return { kind: 'tapword', word: w, pic: right };
    return { kind: 'tappic', word: w, right, opts: shuffle([right, ...picDecoys(w, right, ws.map(x => PICS[x.toLowerCase()]).filter(Boolean))]) };
  }
  const chars = [...new Set([...what.zh].filter(c => ZH_PICS[c]))];
  if (!chars.length) return null;
  const c = chars[hsh % chars.length], right = ZH_PICS[c];
  if ((hsh >> 3) % 2) return { kind: 'zhtap', word: c, pic: right };
  const others = shuffle([...new Set(Object.values(ZH_PICS))].filter(e => e !== right && ![...what.zh].some(x => ZH_PICS[x] === e))).slice(0, 2);
  return { kind: 'zhpic', word: c, right, opts: shuffle([right, ...others]) };
}

// Called by showLine after it has drawn the line.
function decorateLine(l, lineEl, next, speakBtn) {
  const [who, what] = l;
  placeTail(who);
  const chk = cur && pickCheck(who, what);
  if (!chk) return readWait(next, what);
  cur.lastCheck = cur.scene + ':' + (cur.line - 1); window.__chk = chk;
  const zhLine = chk.kind.startsWith('zh'), text = zhLine ? what.zh : what;
  // Lay the line out as tappable words (or characters).
  const bits = [];
  lineEl.textContent = '';
  if (zhLine) {
    lineEl.innerHTML = rubyHTML(text);
    [...lineEl.children].forEach((sp, i) => { const ch = [...text][i]; if (/[㐀-鿿]/.test(ch)) bits.push({ el: sp, w: ch }); });
  } else {
    text.split(/([A-Za-z']+)/).forEach((part, i) => {
      if (i % 2) { const sp = h('span', { class: 'tw' }, part); lineEl.append(sp); bits.push({ el: sp, w: part.toLowerCase() }); }
      else lineEl.append(part);
    });
  }
  const target = bits.find(b => b.w === chk.word);
  next.classList.add('hidden');
  let tries = 0, hint, row = null;
  const win = () => {
    bits.forEach(b => { b.el.classList.remove('tap'); b.el.onclick = null; });
    target.el.classList.add('hl', 'ok');
    if (row) row.remove(); hint.remove();
    target.el.after(h('span', { class: 'gotpic' }, chk.right || chk.pic));
    next.classList.remove('hidden');
    track(zhLine ? 'zh:read' : 'en:read', tries === 0, chk.word);
    if (tries === 0) earn(1, 'Story check: ' + chk.word);
    next.focus({ preventScroll: true });
  };
  const miss = el => { tries++; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake', 'wrong'); oops(row || lineEl, tries, !!row); };
  if (chk.kind === 'tapword' || chk.kind === 'zhtap') {
    hint = h('div', { class: 'chkask' }, h('span', { class: 'bigpic' }, chk.pic), zhLine ? '點一點這個字。 Tap the character for this.' : 'Tap the word for this.');
    bits.forEach(b => { b.el.classList.add('tap'); b.el.onclick = () => b.w === chk.word ? win() : miss(b.el); });
    lineEl.closest('.words').append(hint);
  } else {
    target.el.classList.add('hl');
    hint = h('div', { class: 'small chkhint' }, zhLine ? '黃色的字是哪一個？ Which picture is the yellow character?' : 'Which picture is the yellow word?');
    row = h('div', { class: 'chkrow noruby' });
    chk.opts.forEach(o => {
      const b = h('button', { class: 'chk pic' }, o);
      dragPick(b, target.el, () => o === chk.right ? win() : (miss(b), b.disabled = true));
      row.append(b);
    });
    lineEl.closest('.words').append(hint, row);
  }
}
// Tap a picture, or drag it onto the word.
function dragPick(b, target, pick) {
  b.onpointerdown = e => {
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY; let ghost = null;
    const move = ev => {
      if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { ghost = h('div', { class: 'ghost' }, b.textContent); document.body.append(ghost); }
      if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    };
    const up = ev => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (!ghost) return pick();
      ghost.remove();
      const r = target.getBoundingClientRect();
      if (ev.clientX > r.left - 30 && ev.clientX < r.right + 30 && ev.clientY > r.top - 30 && ev.clientY < r.bottom + 30) pick();
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  };
}
/* A wrong answer costs a coin and a wait that gets longer each time (3s, 4.5s, 6s…).
   The buttons come back in a new order, so the next guess is not a free click. */
function oops(box, tries, reorder = true) {
  if (window.__fast) return;
  if (S.coins > 0) { S.coins--; log('Wrong guess', -1, true); save(); paintTop(); bump('−1'); }
  const ms = 1500 + 1500 * Math.min(tries, 4);
  const bs = [...box.querySelectorAll('button')], was = bs.map(b => b.disabled);
  bs.forEach(b => b.disabled = true);
  box.classList.remove('locked'); void box.offsetWidth;
  box.classList.add('locked'); box.style.setProperty('--d', ms + 'ms');
  clearTimeout(box._t);
  box._t = setTimeout(() => {
    box.classList.remove('locked'); bs.forEach((b, i) => b.disabled = was[i]);
    if (reorder && bs.length > 1) shuffle(bs).forEach(b => box.append(b));
  }, ms);
}
// ▸ wakes up after about the time it takes to read the line.
function readWait(next, what) {
  if (window.__fast) return;
  const ms = typeof what === 'string' ? Math.min(3500, Math.max(700, wordsOf(what).length * 260)) : 1400;
  next.disabled = true; next.classList.add('wait'); next.style.setProperty('--d', ms + 'ms');
  setTimeout(() => { next.disabled = false; next.classList.remove('wait'); }, ms);
}
// The bubble's tail points at whoever is talking.
function placeTail(who) {
  const st = $('stage'); let tail = st.querySelector('.tail');
  const av = st.querySelector('.av[data-id="' + who + '"]');
  if (!av || who === '_') { if (tail) tail.remove(); return; }
  if (!tail) { tail = h('div', { class: 'tail' }); st.append(tail); }
  const sr = st.getBoundingClientRect(), ar = av.getBoundingClientRect();
  tail.style.left = (ar.left + ar.width / 2 - sr.left) + 'px';
}
