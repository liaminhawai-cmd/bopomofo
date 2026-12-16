/* Little reading checks inside the story.
   Made from the story lines themselves, so new chapters get them for free.
   About one line in three (never two in a row) has a gap to fill:
   - a thing in the sentence is missing: drag (or tap) the right picture into the gap
   - a word with a digraph is missing: pick it from look-alike real words (shop/chop/ship)
   - a Chinese line is missing a character she knows: pick it from three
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

// Decide if (and how) this line gets a check.
function pickCheck(who, what) {
  const key = typeof what === 'string' ? what : what && what.zh;
  if (!key) return null;
  const hsh = hashStr(key);
  if (hsh % 3 !== 0) return null;
  if (cur && cur.lastCheck === cur.scene + ':' + (cur.line - 2)) return null;
  if (typeof what === 'string') {
    const ws = wordsOf(what); if (ws.length < 4) return null;
    const pic = ws.find(w => PICS[w.toLowerCase()]);
    const dig = ws.filter(w => w.length >= 3 && w === w.toLowerCase() && !TRICKY.has(w)).map(w => ({ w, alts: lookalikes(w) })).filter(x => x.alts.length >= 2);
    dig.sort((a, b) => units(b.w).filter(u => u.length > 1).length - units(a.w).filter(u => u.length > 1).length);
    const usePic = pic && (!dig.length || hsh % 5 < 2);
    if (usePic) {
      const right = PICS[pic.toLowerCase()];
      const others = shuffle([...new Set(Object.values(PICS))].filter(e => e !== right && !ws.some(w => PICS[w.toLowerCase()] === e))).slice(0, 2);
      return { kind: 'pic', word: pic, right, opts: shuffle([right, ...others]) };
    }
    if (dig.length) { const d = dig[hsh % Math.min(2, dig.length)]; return { kind: 'word', word: d.w, right: d.w, opts: shuffle([d.w, ...shuffle(d.alts).slice(0, 2)]) }; }
    return null;
  }
  const chars = [...what.zh].filter(c => CHAR[c]);
  if (!chars.length) return null;
  const c = chars[hsh % chars.length], u = CHAR[c].u;
  let pool = CHARACTERS.filter(x => x.c !== c && x.u === u && !what.zh.includes(x.c)).map(x => x.c);
  if (pool.length < 2) pool = CHARACTERS.filter(x => x.c !== c && !what.zh.includes(x.c)).map(x => x.c);
  return { kind: 'zh', word: c, right: c, opts: shuffle([c, ...shuffle(pool).slice(0, 2)]) };
}

// Called by showLine after it has drawn the line.
function decorateLine(l, lineEl, next, speakBtn) {
  const [who, what] = l;
  placeTail(who);
  const chk = cur && pickCheck(who, what);
  if (!chk) return readWait(next, what);
  cur.lastCheck = cur.scene + ':' + (cur.line - 1); window.__chk = chk;
  const text = typeof what === 'string' ? what : what.zh;
  const at = chk.kind === 'zh' ? text.indexOf(chk.word) : text.search(new RegExp('\\b' + chk.word + '\\b'));
  const blank = h('span', { class: 'blank' + (chk.kind === 'pic' ? ' picgap' : '') }, chk.kind === 'pic' ? '?' : ' ');
  lineEl.textContent = '';
  lineEl.append(text.slice(0, at), blank, text.slice(at + chk.word.length));
  if (speakBtn && chk.kind !== 'zh') speakBtn.classList.add('hidden');
  next.classList.add('hidden');
  let tries = 0;
  const row = h('div', { class: 'chkrow noruby' });
  const choose = (o, b) => {
    if (o === chk.right) {
      blank.className = 'blank filled'; blank.textContent = chk.word;
      if (chk.kind === 'pic') blank.append(h('span', { class: 'gotpic' }, ' ' + o));
      row.remove(); hint.remove(); next.classList.remove('hidden'); if (speakBtn) speakBtn.classList.remove('hidden');
      track(chk.kind === 'zh' ? 'zh:read' : 'en:read', tries === 0, chk.word);
      if (tries === 0) earn(1, 'Story check: ' + chk.word);
      if (chk.kind === 'zh') rubyText(blank.parentElement);
      next.focus({ preventScroll: true });
    } else {
      tries++; b.classList.add('wrong'); b.disabled = true;
      blank.classList.remove('shake'); void blank.offsetWidth; blank.classList.add('shake');
      if (chk.kind === 'zh' && tries === 1) zh(text);
    }
  };
  chk.opts.forEach(o => {
    const b = h('button', { class: 'chk ' + chk.kind + (chk.kind === 'zh' ? ' cjk' : '') }, o);
    if (chk.kind === 'pic') dragPick(b, blank, () => choose(o, b)); else b.onclick = () => choose(o, b);
    row.append(b);
  });
  const hint = h('div', { class: 'small chkhint' }, chk.kind === 'pic' ? 'Drag the picture into the gap.' : chk.kind === 'zh' ? '哪一個字？ Which one goes in the gap?' : 'Which word goes in the gap?');
  lineEl.closest('.words').append(hint, row);
}
// Tap or drag a picture into the gap.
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
