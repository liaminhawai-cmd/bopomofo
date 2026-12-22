/* Reading checks inside the story, made from the lines themselves.
   Some lines have pictures wiggling under them: match each picture to its word
   in the sentence. Always the same game, in English and Chinese. One to three
   pictures, or none; never two lines in a row, and never on a punchline.
   Every line also needs a moment before the arrow works. */
const PICS = {
  choc: '🍫', chocs: '🍫', shop: '🏪', cheese: '🧀', dog: '🐕', dogs: '🐕', sock: '🧦', socks: '🧦', fish: '🐟', ship: '🚢', bag: '🎒',
  sun: '☀️', hat: '🎩', van: '🚐', car: '🚗', taxi: '🚕', plane: '✈️', tree: '🌳', moon: '🌙', cat: '🐈', duck: '🦆', ducks: '🦆',
  bench: '🪑', map: '🗺️', chips: '🍟', sea: '🌊', sand: '🏖️', boat: '⛵', rain: '🌧️', kite: '🪁', egg: '🥚', noodles: '🍜', rice: '🍚',
  soup: '🍲', mango: '🥭', bun: '🥟', dumpling: '🥟', dumplings: '🥟', broccoli: '🥦', apple: '🍏', peas: '🫛', crab: '🦀', bell: '🔔',
  clock: '🕰️', phone: '📱', book: '📖', door: '🚪', window: '🪟', bed: '🛏️', net: '🥅', paint: '🎨', toothbrush: '🪥', train: '🚆',
  bucket: '🪣', chair: '🪑', flowers: '💐', flower: '🌸', fridge: '🧊', hill: '⛰️', wing: '🪽', cake: '🍰', milk: '🥛', bus: '🚌',
  note: '📝', ice: '🧊', seeds: '🌱', seed: '🌱', tea: '🧋', tongue: '👅', eyes: '👀', feet: '🦶',
  nose: '👃', spoon: '🥄', bowl: '🥣', box: '📦', key: '🔑', cup: '☕', pig: '🐷', frog: '🐸', chick: '🐥', bird: '🐦', seagulls: '🐦',
  scooter: '🛵', scooters: '🛵', temple: '⛩️', card: '💳', ball: '⚽', sticker: '🏷️', puddle: '💧'
};
const ZH_PICS = { 魚: '🐟', 貓: '🐈', 狗: '🐕', 鳥: '🐦', 花: '🌸', 雨: '🌧️', 水: '💧', 山: '⛰️', 日: '☀️', 月: '🌙', 樹: '🌳', 木: '🪵',
  車: '🚗', 書: '📖', 牛: '🐄', 羊: '🐑', 馬: '🐴', 手: '✋', 口: '👄', 目: '👁️', 火: '🔥', 雲: '☁️', 門: '🚪', 雞: '🐔', 蛋: '🥚',
  茶: '🍵', 飯: '🍚', 麵: '🍜', 球: '⚽', 帽: '🎩', 糖: '🍬', 海: '🌊', 風: '🌬️', 杯: '🥤', 碗: '🥣', 人: '🧍', 錢: '💰',
  菜: '🥬', 卡: '💳', 星: '⭐', 雪: '❄️', 蟲: '🐛', 豬: '🐷', 兔: '🐰', 蛇: '🐍', 龍: '🐉', 米: '🍚', 瓜: '🍉', 刀: '🔪', 椅: '🪑', 燈: '💡' };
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

/* Lines that are a joke's punchline: never stop on these, the joke has to land. */
const PUNCH = [/我看到一個綠色的人/, /bum sleeps/, /He has no kids/, /ten feet/, /ate the clue/, /and waves/, /was six/, /pecked them off/, /a bath in it/, /middle of a word/, /not Butterfly/, /too thin/i, /twelfth/, /I AM a choc/, /fine with it/, /already green/, /Heroes fly/, /very clean/, /under the shelf/, /Not a|not a dinner/, /both\./, /SPRINKLES/, /worse than/, /front of the air con/, /lunch\.$/,
  /soup\?/, /Not one chip/, /Hmph\. Not bad/, /as a puddle/, /\(puddle\)/, /car wash/, /silliest/, /Squish/, /That is a first/, /he faints/, /is stuck on/, /Every food/, /"chips" again/, /Righto/, /word endings/, /squashed/, /never went back/, /loved the typhoon/, /太瘦/, /Achoo/, /on the wing for fun/];
/* The word is there, but it does not mean the picture: ice cream, fish ball, 手機. */
const NOT_PIC = { hat: /gnome|tiny hat|to his hat/, ice: /ice cream/, ball: /fish ball/, fish: /fish ball/, 手: /手機/, 車: /垃圾車/, 杯: /[一十]杯/, 碗: /一碗/ };
function isPunch(what) {
  const s = typeof what === 'string' ? what : what.zh, sc = cur && EP && EP.scenes[cur.scene], n = sc && (sc.lines || []).length;
  if (n > 1 && cur.line >= n) return true;                       // the last line of a scene
  if (PUNCH.some(r => r.test(s))) return true;
  return typeof what === 'string' && (/[A-Z]{3,}/.test(s) || /^\S+( \S+){0,3}[!?]$/.test(s));   // SHOUTING, or a quick reply
}
// Which words in this line get a picture (none, one, or up to three)?
function pickCheck(who, what) {
  const key = typeof what === 'string' ? what : what && what.zh;
  if (!key || isPunch(what)) return null;
  if (cur && cur.lastCheck === cur.scene + ':' + (cur.line - 2)) return null;
  const isZh = typeof what !== 'string', bank = isZh ? ZH_PICS : PICS, seen = new Set(), items = [];
  (isZh ? [...key] : wordsOf(key).map(w => w.toLowerCase())).forEach(w => { if (bank[w] && !(NOT_PIC[w] && NOT_PIC[w].test(key)) && !seen.has(bank[w])) { seen.add(bank[w]); items.push({ w, e: bank[w] }); } });
  if (!items.length || (items.length === 1 && hashStr(key) % 5 < 2)) return null;
  return { zh: isZh, items: items.slice(0, 3) };
}

/* The one way words and pictures go together: the sentence, with pictures wiggling
   under it. Drag a picture onto its word, or the word onto its picture (or tap one,
   then the other). spots: [{el, w}] in the sentence. items: [{w, e}]. */
function matchUp(spots, items, row, o) {
  let left = items.length, tries = 0, held = null;
  const clean = [];
  const pics = shuffle(items.slice()).map((it, i) => { const el = h('button', { class: 'wig' + (o.words ? ' word' : ''), style: '--w:' + i }, it.e.cloneNode ? it.e.cloneNode(true) : it.e); row.append(el); return { el, w: it.w, it }; });
  const drop = x => { x.el.classList.remove('held'); };
  const near = (list, x, y) => {
    let best = null, d = 46;
    list.forEach(t => { if (t.gone) return; const r = t.el.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), k = Math.hypot(dx, dy); if (k < d) { d = k; best = t; } });
    return best;
  };
  const tryPair = (pic, spot) => {
    if (held) drop(held); held = null;
    if (pic.w === spot.w) {
      pic.gone = true; pic.el.remove(); pop(720 + 90 * (items.length - left)); left--;
      spots.filter(s => s.w === spot.w).forEach(s => { s.el.classList.remove('hint'); if (s === spot) { s.gone = true; s.el.classList.add('ok'); } });
      o.right(pic.it, spot);
      if (!left) { clean.forEach(f => f()); row.remove(); o.done(tries); }
      return;
    }
    tries++;
    [pic.el, spot.el].forEach(e => { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); });
    oops(row, tries, false);
    if (o.wrong) o.wrong(pic.it, spot, tries);
    if (tries >= 3) spots.filter(s => s.w === pic.w && !s.gone).slice(0, 1).forEach(s => s.el.classList.add('hint'));
  };
  const arm = (x, others, isPic) => {
    x.el.classList.add('grab');
    x.el.onpointerdown = e => {
      if (x.gone || x.el.disabled || row.classList.contains('locked')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { ghost = h('div', { class: 'ghost noruby' + (isPic && !o.words ? '' : ' word') }, x.label || (x.it && x.it.e.cloneNode ? x.it.e.cloneNode(true) : x.el.textContent)); document.body.append(ghost); x.el.classList.add('lifted'); }
        if (!ghost) return;
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        const t = near(others, ev.clientX, ev.clientY);
        if (t !== over) { if (over) over.el.classList.remove('over'); if (t) t.el.classList.add('over'); over = t; }
      };
      const up = ev => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        x.el.classList.remove('lifted'); if (over) over.el.classList.remove('over');
        if (ghost) { ghost.remove(); if (ev.type === 'pointerup') { const t = near(others, ev.clientX, ev.clientY); if (t) isPic ? tryPair(x, t) : tryPair(t, x); } return; }
        if (ev.type !== 'pointerup') return;
        if (held && others.includes(held)) return isPic ? tryPair(x, held) : tryPair(held, x);
        if (held) drop(held);
        held = held === x ? null : x; if (held) x.el.classList.add('held');
      };
      addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    };
    clean.push(() => { x.el.classList.remove('grab', 'held', 'hint'); x.el.onpointerdown = null; });
  };
  pics.forEach(p => arm(p, spots, true)); spots.forEach(s => arm(s, pics, false));
  window.__match = { solve: () => pics.filter(p => !p.gone).forEach(p => tryPair(p, spots.find(s => s.w === p.w && !s.gone))) };
}
// Lay a sentence out as separate words.
function wordSpots(el, text) {
  const spots = []; el.textContent = '';
  text.split(/([A-Za-z']+)/).forEach((part, i) => {
    if (i % 2) { const sp = h('span', { class: 'tw' }, part); el.append(sp); spots.push({ el: sp, w: part.toLowerCase() }); } else el.append(part);
  });
  return spots;
}

// Called by showLine after it has drawn the line.
function decorateLine(l, lineEl, next, speakBtn) {
  const [who, what] = l;
  placeTail(who);
  const chk = cur && pickCheck(who, what);
  if (!chk) return readWait(next, what);
  cur.lastCheck = cur.scene + ':' + (cur.line - 1);
  let spots = [];
  if (chk.zh) {
    lineEl.innerHTML = rubyHTML(what.zh);
    [...lineEl.children].forEach((sp, i) => { const ch = [...what.zh][i]; if (/[㐀-鿿]/.test(ch)) spots.push({ el: sp, w: ch, label: ch }); });
  } else spots = wordSpots(lineEl, what);
  next.classList.add('hidden');
  const row = h('div', { class: 'wigrow noruby' });
  lineEl.closest('.words').append(row);
  matchUp(spots, chk.items, row, {
    right: (it, spot) => spot.el.after(h('span', { class: 'gotpic noruby' }, it.e)),
    done: tries => {
      next.classList.remove('hidden');
      chk.items.forEach(it => track(chk.zh ? 'zh:read' : 'en:read', tries === 0, it.w));
      if (tries === 0) earn(chk.items.length, 'Matched: ' + chk.items.map(it => it.w).join(', '));
      next.focus({ preventScroll: true });
    }
  });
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

const gnomeHat = () => h('span', { class: 'hatpic', html: '<svg viewBox="0 0 80 84" width="72" height="76"><path d="M10 68 Q30 40 44 4 Q56 40 70 68 Z" fill="#e5484d" stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round"/><rect x="4" y="62" width="72" height="16" rx="8" fill="#fff8ea" stroke="#3b2a3d" stroke-width="5"/></svg>' });
Object.assign(TASKS, {
  /* Someone reads a sign out loud and gets words wrong. The sign is right there:
     drag the right words onto the wrong ones. fix: [[his word, right word]]. */
  fixread(t, reward, done) {
    openPanel(t.title, p => {
      const r = CAST[t.who], fb = h('div', { class: 'fb' }), row = h('div', { class: 'wigrow noruby' }), line = h('div', { class: 'bigline' });
      p.append(h('div', { class: 'fixgrid' },
        h('div', { class: 'wanted' }, h('b', {}, 'WANTED'), portrait(t.face, 'wface'), h('div', {}, t.text)),
        h('div', { class: 'said' }, portrait(t.who, 'bface2'), h('div', {}, h('div', { class: 'small' }, r.n + ' says'), line))),
        h('div', { class: 'q' }, t.ask), row, fb);
      const spots = wordSpots(line, t.said).map(x => { const f = t.fix.find(q => q[0] === x.w); return f ? { el: x.el, w: f[1] } : { el: x.el, w: '-' + x.w }; });
      matchUp(spots, t.fix.map(f => ({ w: f[1], e: f[1] })), row, { words: true,
        right: (it, spot) => { spot.el.textContent = it.w; fb.textContent = ''; },
        wrong: () => { fb.textContent = 'Look at the poster. What does it say there?'; },
        done: tries => { track('en:read', tries === 0, t.text); fb.innerHTML = 'Now it is right! +' + reward(true, tries ? 4 : (t.coins || 9), 'Fixed the poster') + ' 🪙'; contBtn(p, done, true); } });
    });
  },
  /* It is dark. The torch lights up the tags on the strings; drag the pointy hat to one. */
  tags(t, reward, done) {
    openPanel(t.title, p => {
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'wigrow noruby' });
      const strings = h('div', { class: 'strings' }), dark = h('div', { class: 'darkness' }), board = h('div', { class: 'tagboard' }, strings, dark);
      const spots = shuffle(t.tags.slice()).map((g, i) => { const el = h('div', { class: 'tag', style: '--i:' + i }, h('span', {}, g.t)); strings.append(el); return { el, w: g.ok ? 'cut' : 'no' + i, g }; });
      const light = e => { const b = board.getBoundingClientRect(); board.style.setProperty('--mx', e.clientX - b.left + 'px'); board.style.setProperty('--my', e.clientY - b.top + 'px'); };
      addEventListener('pointermove', light); board.addEventListener('pointerdown', light);
      p.append(h('div', { class: 'q' }, t.ask), board, row, fb);
      matchUp(spots, [{ w: 'cut', e: gnomeHat() }], row, {
        right: () => {}, wrong: (it, spot) => { spot.el.classList.add('snipped'); fb.textContent = spot.g.back; },
        done: tries => { removeEventListener('pointermove', light); board.classList.add('lit'); track('en:read', tries === 0, 'string tags'); fb.innerHTML = 'SNIP! +' + reward(true, tries ? 4 : (t.coins || 10), 'Cut the right string') + ' 🪙'; contBtn(p, done, true); } });
    });
  },
  /* Her own last line. Nothing is marked; it is printed on the last page. */
  ownline(t, reward, done) {
    openPanel(t.title, p => {
      const box = h('textarea', { class: 'ownline', rows: 3, maxlength: 160, 'aria-label': t.ask }), fb = h('div', { class: 'fb' });
      p.append(h('div', { class: 'q' }, t.ask), box, h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => {
        const v = box.value.trim().replace(/\s+/g, ' ');
        if (!v) { fb.textContent = 'Write something first. It can be silly!'; return; }
        S.names = S.names || {}; S.names[t.name] = v; save();
        fb.innerHTML = 'Now it is in the diary! +' + reward(true, t.coins || 12, 'Wrote the last line of the diary') + ' 🪙';
        box.disabled = true; p.querySelector('.btns').remove(); contBtn(p, done, true);
      } }, '📔 Put it in the diary')), fb);
      if (S.names && S.names[t.name]) box.value = S.names[t.name];
      box.focus();
    });
  }
});
