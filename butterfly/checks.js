/* Reading checks inside the story, made from the lines themselves.
   Some lines have pictures wiggling under them: match each picture to its word
   in the sentence. Always the same game, in English and Chinese. One to three
   pictures, or none; never two lines in a row, and never on a punchline.
   Every line also needs a moment before the arrow works. */
// A tied-up bag of rubbish. In a scene with bag: 'rubbish', the word "bag" gets this, not the bag for your back.
const rubbishBag = () => h('span', { class: 'rubpic', html: '<svg viewBox="0 0 100 100"><g stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M42 30 L26 8 L46 15 L52 5 L58 15 L76 8 L60 30Z" fill="#6b7286"/><path d="M42 32 Q6 52 9 78 Q12 96 50 95 Q88 96 91 78 Q94 52 60 32Z" fill="#565c6e"/><path d="M40 32 H62" stroke="#e5575d" stroke-width="8"/><path d="M27 58 Q19 68 22 80 M74 60 Q79 70 77 78 M46 46 Q44 54 48 62" fill="none" stroke="#a9b1c4"/></g></svg>' });
const PICS = {
  choc: '🍫', chocs: '🍫', shop: '🏪', cheese: '🧀', dog: '🐕', dogs: '🐕', sock: '🧦', socks: '🧦', fish: '🐟', ship: '🚢', bag: '🎒',
  sun: '☀️', hat: '🎩', van: '🚐', car: '🚗', taxi: '🚕', plane: '✈️', tree: '🌳', moon: '🌙', cat: '🐈', duck: '🦆', ducks: '🦆',
  bench: '🪑', map: '🗺️', chips: '🍟', sea: '🌊', sand: '🏖️', boat: '⛵', rain: '🌧️', kite: '🪁', egg: '🥚', noodles: '🍜', rice: '🍚',
  soup: '🍲', mango: '🥭', bun: '🥟', dumpling: '🥟', dumplings: '🥟', broccoli: '🥦', apple: '🍏', peas: '🫛', crab: '🦀', bell: '🔔',
  clock: '🕰️', phone: '📱', book: '📖', door: '🚪', window: '🪟', bed: '🛏️', net: '🥅', paint: '🎨', toothbrush: '🪥', train: '🚆',
  bucket: '🪣', chair: '🪑', flowers: '💐', flower: '🌸', fridge: '🧊', hill: '⛰️', wing: '🪽', cake: '🍰', milk: '🥛', bus: '🚌',
  note: '📝', ice: '🧊', seeds: '🌱', seed: '🌱', tea: '🧋', tongue: '👅', eyes: '👀', feet: '🦶',
  nose: '👃', spoon: '🥄', bowl: '🥣', box: '📦', key: '🔑', cup: '☕', pig: '🐷', frog: '🐸', chick: '🐥', bird: '🐦', seagulls: '🐦',
  kid: '🧒', kids: '🧒', man: '👨', robber: '🦹', hero: '🦸', clue: '🔍', clues: '🔍', coin: '🪙', coins: '🪙', pen: '🖊️', wallet: '👛', monocle: '🧐',
  nap: '😴', asleep: '😴', hot: '🥵', cold: '🥶', photo: '📸', seat: '💺', typhoon: '🌀', storm: '🌀', wind: '💨', torch: '🔦', candles: '🕯️', ladder: '🪜',
  truck: '🚛', slippers: '🩴', thongs: '🩴', chopsticks: '🥢', foot: '🦶', hand: '✋', trees: '🌳', beach: '🏖️', water: '💧', night: '🌃', smoke: '💨', roof: '🏠', chess: '♟️',
  red: '🔴', green: '🟢', yellow: '🟡',
  scooter: '🛵', scooters: '🛵', temple: '⛩️', card: '💌', ball: '⚽', sticker: '🏷️', puddle: '💧'
};
const ZH_PICS = { 吃: '😋', 睡: '😴', 冷: '🥶', 熱: '🥵', 腳: '🦶', 夜: '🌃', 包: '🥟', 綠: '🟢', 魚: '🐟', 貓: '🐈', 狗: '🐕', 鳥: '🐦', 花: '🌸', 雨: '🌧️', 水: '💧', 山: '⛰️', 日: '☀️', 月: '🌙', 樹: '🌳', 木: '🪵',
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
function wordsOf(s) { return s.match(/[A-Za-z'\u00c0-\u024f\u1e00-\u1eff]+/g) || []; }

/* Lines that are a joke's punchline: never stop on these, the joke has to land. */
const PUNCH = [/吃的東西/, /He is not a man/, /我看到一個綠色的人/, /bum sleeps/, /He has no kids/, /ten feet/, /ate the clue/, /and waves/, /was six/, /pecked them off/, /a bath in it/, /middle of a word/, /not Butterfly/, /too thin/i, /twelfth/, /I AM a choc/, /fine with it/, /already green/, /Heroes fly/, /very clean/, /under the shelf/, /Not a|not a dinner/, /both\./, /SPRINKLES/, /worse than/, /front of the air con/, /lunch\.$/,
  /soup\?/, /Not one chip/, /Hmph\. Not bad/, /as a puddle/, /\(puddle\)/, /car wash/, /silliest/, /Squish/, /That is a first/, /he faints/, /is stuck on/, /Every food/, /"chips" again/, /Righto/, /word endings/, /squashed/, /never went back/, /loved the typhoon/, /太瘦/, /just got here/, /wants? a bath/, /just Bruce/, /Jell-WHO/, /off Grandad/, /can taste/, /top of the jeans/, /both feet/, /will fit/, /you are Dusty/, /banana skin/, /Where else/, /bin day/, /in the bin!/, /TRASH CAN/, /on FIRE/, /gets Grandad/, /lot of light/, /small lake/, /that waves/, /sheep keep/, /Achoo/, /on the wing for fun/];
/* The word is there, but it does not mean the picture: ice cream, fish ball, 手機. */
const COLOURS = new Set(['red', 'green', 'yellow', '綠']);   // only if there is room
const NOT_PIC = { wind: /window/, 包: /包包|書包/, 吃: /好吃|吃飽/, hand: /hand(s)? (him|her)/, night: /night market/, 夜: /夜市/, water: /under/, hat: /gnome|tiny hat|to his hat/, ice: /ice cream/, ball: /fish ball/, fish: /fish ball/, 手: /手機/, 車: /垃圾車/, 杯: /[一十]杯/, 碗: /一碗/ };
function isPunch(what) {
  const s = typeof what === 'string' ? what : what.zh, sc = cur && EP && EP.scenes[cur.scene], n = sc && (sc.lines || []).length;
  if (n > 1 && cur.line >= n) return true;                       // the last line of a scene
  if (PUNCH.some(r => r.test(s))) return true;
  return typeof what === 'string' && (/[A-Z]{3,}/.test(s) || /^\S+( \S+){0,3}[!?]$/.test(s));   // SHOUTING, or a quick reply
}
// In these words the character does not mean what its picture shows (麵包 is bread, not noodles).
const ZH_NOT_PIC = { 麵: /麵包/, 包: /麵包|包起來|紅包|書包/, 龍: /小龍/, 花: /花生/, 車: /冰淇淋車|火車/, 馬: /馬上|馬桶|馬鈴薯|馬阿姨/, 人: /大人|客人|聖誕老人/, 火: /火車/, 門: /門票/, 雪: /雪橇/, 手: /手機/, 熱: /熱鬧/ };
const okPic = (w, key) => ![NOT_PIC[w], ZH_NOT_PIC[w]].some(no => no && no.test(key));
const VAN_PIC = '<path d="M8 74 V36 Q8 28 18 28 H66 Q72 28 78 40 L88 54 Q92 58 92 66 V74 Z" fill="#fff6e6"/><path d="M8 58 H90 Q92 62 92 66 V74 H8Z" fill="#ff9ab8"/><path d="M68 36 H72 L82 54 H68Z" fill="#8fd0e6"/><rect x="18" y="38" width="38" height="18" fill="#8fd0e6"/><path d="M14 32 H60 V40 Q56 45 52 40 Q48 45 44 40 Q40 45 36 40 Q32 45 28 40 Q24 45 20 40 Q17 44 14 40Z" fill="#e5484d"/><path d="M28 13 H44 L36 29Z" fill="#e0a15a"/><circle cx="36" cy="11" r="8.5" fill="#fff"/><circle cx="26" cy="76" r="9" fill="#4a4552"/><circle cx="74" cy="76" r="9" fill="#4a4552"/>';
const DUCK_PIC = '<path d="M10 56 Q22 60 34 52 Q28 44 30 32 Q34 14 52 14 Q72 16 72 36 Q71 46 66 52 Q88 54 90 68 Q84 86 54 86 Q16 86 10 56Z" fill="#ffd43b"/><path d="M32 30 Q14 28 12 36 Q18 44 32 40Z" fill="#ff8a3c"/><circle cx="46" cy="30" r="4" fill="#3b2a3d" stroke="none"/><path d="M52 62 Q66 74 78 62" fill="none"/>';
const wordPic = d => h('span', { class: 'wpic', html: '<svg viewBox="0 0 100 92" style="width:1.15em;height:1.06em;display:block"><g stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + d + '</g></svg>' });
// Which words in this line get a picture (none, one, or up to three)?
function pickCheck(who, what) {
  const key = typeof what === 'string' ? what : what && what.zh;
  if (!key || isPunch(what)) return null;
  const at = cur && EP && ((EP.scenes[cur.scene] || {}).lines || [])[cur.line - 1]; if (Array.isArray(at) && at[2] && at[2].plain) return null;   // plain: just the thing to tap
  if (cur && cur.lastCheck === cur.scene + ':' + (cur.line - 2)) return null;
  const isZh = typeof what !== 'string', bank = isZh ? ZH_PICS : PICS, seen = new Set(), items = [];
  (isZh ? [...key] : wordsOf(key).map(w => w.toLowerCase())).forEach(w => { if (bank[w] && okPic(w, key) && !seen.has(bank[w])) { seen.add(bank[w]); items.push({ w, e: bank[w] }); } });
  if (cur && EP && (EP.scenes[cur.scene] || {}).bag === 'rubbish') items.forEach(x => { if (x.w === 'bag') x.e = rubbishBag(); });
  // The picture looks like the one in the story: every van here sells ice cream, and the duck in the bath is a toy.
  if (!isZh) items.forEach(x => { if (x.w === 'van') x.e = wordPic(EP && EP.id === 'ep4' ? VAN_PIC.replace('#ff9ab8', '#6fbf73') : VAN_PIC);   // the Baron's is green
    if (x.w === 'card' && /rock/.test(key) && EP && EP.id === 'ep12') x.e = h('img', { src: PHOTOS.rockbridge.src, alt: '', style: 'width:1.45em;height:1em;object-fit:cover;display:block;border:3px solid #fff;border-radius:4px;box-sizing:border-box' });   // the one from Ama
    if (x.w === 'duck' && /bath/.test(key)) x.e = wordPic(DUCK_PIC); });
  items.sort((a, b) => COLOURS.has(a.w) - COLOURS.has(b.w));
  if (!items.length || (items.length === 1 && hashStr(key) % 4)) return null;   // mostly two or more
  const some = items.slice(0, 4), spare = some.length > 1 && decoyFor(some.map(x => x.w), key, isZh);
  return { zh: isZh, items: some, spare, pull: items.length > 1 && hashStr(key) % 2 === 1 };
}

/* One picture that does not belong, so the last one is not free. First a word that looks nearly the same
   (sock, rock), then one that starts the same, then any. Never something the sentence is about. */
const PLAIN = 'fish ship sock hat van dog cat duck bell book key egg cake milk bus box cup pig frog moon apple crab bed door map car tree spoon truck ball soup kite boat phone clock mango'.split(' ');
const ZH_NEAR = { 日: '目', 目: '日', 木: '米', 米: '木', 人: '火', 火: '人', 鳥: '馬', 馬: '鳥', 牛: '羊', 羊: '牛', 飯: '麵', 麵: '飯', 雨: '雪', 雪: '雨', 茶: '花', 花: '茶', 魚: '鳥', 狗: '貓', 貓: '狗', 豬: '貓', 菜: '茶', 綠: '貓', 吃: '睡' };
function decoyFor(words, text, isZh) {
  const bank = isZh ? ZH_PICS : PICS, said = isZh ? [...text] : wordsOf(text).map(w => w.toLowerCase());
  const used = new Set(said.map(w => bank[w]).concat(words.map(w => bank[w]))), free = w => bank[w] && !used.has(bank[w]) && !said.includes(w);
  const pool = isZh ? words.flatMap(w => [...w]).map(w => ZH_NEAR[w]).concat(Object.keys(ZH_PICS).filter(w => !'夜人水月風海睡冷熱'.includes(w)))
    : words.flatMap(w => lookalikes(w)).filter(w => PLAIN.includes(w)).concat(PLAIN.filter(p => words.some(w => w[0] === p[0])));
  const near = pool.filter(free); if (near.length && (!isZh || ZH_NEAR[words[0]])) return { w: near[0], e: bank[near[0]], spare: true };
  const any = (isZh ? pool : PLAIN).filter(free), w = any[hashStr(text) % (any.length || 1)];
  return w ? { w, e: bank[w], spare: true } : null;
}
const SPARE_SAY = 'One picture does not belong.';

/* The one way words and pictures go together: the sentence, with pictures wiggling
   under it. Drag a picture onto its word, or the word onto its picture (or tap one,
   then the other). spots: [{el, w}] in the sentence. items: [{w, e}].
   o.pull: the pictures stay in frames and the words get dragged down to them.
   Items that match no spot are there to be wrong. */
function matchUp(spots, items, row, o) {
  const fits = (a, b) => a === b || (o.same && o.same(a, b));
  let left = items.filter(it => spots.some(s => fits(it.w, s.w))).length, tries = 0, held = null; const total = left;
  const clean = [];
  const pics = shuffle(items.slice()).map((it, i) => { const el = h('button', { class: o.pull ? 'slot' : 'wig' + (o.words ? ' word' : ''), style: '--w:' + i }, it.e.cloneNode ? it.e.cloneNode(true) : it.e); row.append(el); return { el, w: it.w, it }; });
  const drop = x => { x.el.classList.remove('held'); };
  const near = (list, x, y) => {
    let best = null, d = 46;
    list.forEach(t => { if (t.gone) return; const r = t.el.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), k = Math.hypot(dx, dy) + Math.hypot((r.left + r.right) / 2 - x, (r.top + r.bottom) / 2 - y) / 1000; if (k < d) { d = k; best = t; } });
    return best;
  };
  const tryPair = (pic, spot) => {
    if (held) drop(held); held = null;
    if (fits(pic.w, spot.w)) {
      pic.gone = true; pop(720 + 90 * (total - left)); left--;
      if (o.pull) { pic.el.classList.add('ok'); pic.el.append(h('span', { class: 'got noruby' }, pic.w)); } else pic.el.classList.add('used');   // it leaves its place empty, so the others do not move
      spots.filter(s => s.w === spot.w).forEach(s => { s.el.classList.remove('hint'); if (s === spot || o.group) { s.gone = true; s.el.classList.add('ok'); } });
      o.right(pic.it, spot);
      if (!left) { clean.forEach(f => f()); if (!o.keep) row.remove(); o.done(tries); }
      return;
    }
    tries++;
    [pic.el, spot.el].forEach(e => { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); });
    oops(row, tries, false, o.gentle);
    if (o.wrong) o.wrong(pic.it, spot, tries);
    if (tries >= 3) {
      const at = spots.filter(s => fits(pic.w, s.w) && !s.gone);
      if (at.length) at[0].el.classList.add('hint'); else pics.filter(q => !q.gone && fits(q.w, spot.w)).forEach(q => q.el.classList.add('hint'));
    }
  };
  const arm = (x, others, isPic) => {
    x.el.classList.add('grab');
    x.el.onpointerdown = e => {
      if (x.gone || x.el.disabled || row.classList.contains('locked')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY; let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { ghost = h('div', { class: 'ghost noruby' + (isPic && !o.words ? '' : ' word') }, x.label || (o.pull && isPic ? x.it.e : null) || (x.it && x.it.e.cloneNode ? x.it.e.cloneNode(true) : x.el.textContent)); document.body.append(ghost); x.el.classList.add('lifted'); }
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
    clean.push(() => { x.el.classList.remove('grab', 'held', 'hint', 'pull'); x.el.onpointerdown = null; });
  };
  pics.forEach(p => arm(p, spots, true)); spots.forEach(s => arm(s, pics, false));
  window.__match = { solve: () => pics.filter(p => !p.gone && spots.some(s => fits(p.w, s.w))).forEach(p => tryPair(p, spots.find(s => fits(p.w, s.w) && !s.gone))) };
  if (o.pull) spots.forEach(s => { if (items.some(it => it.w === s.w)) s.el.classList.add('pull'); });
}
// Lay a sentence out as separate words.
function wordSpots(el, text) {
  const spots = []; let last = null; el.textContent = '';
  text.split(/([A-Za-z'\u00c0-\u024f\u1e00-\u1eff]+)/).forEach((part, i) => {
    if (i % 2) { const sp = h('span', { class: 'tw' }, part); last = h('span', { style: 'white-space:nowrap' }, sp); el.append(last); spots.push({ el: sp, w: part.toLowerCase() }); }
    else { const dot = last ? /^[^\s]*/.exec(part)[0] : ''; if (dot) last.append(dot); el.append(part.slice(dot.length)); }   // a full stop stays with its word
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
    zhBits(lineEl).forEach((sp, i) => { const ch = [...what.zh][i]; if (/[㐀-鿿]/.test(ch)) spots.push({ el: sp, w: ch, label: ch }); });
  } else spots = wordSpots(lineEl, what);
  next.classList.add('hidden');
  const row = h('div', { class: 'wigrow noruby' + (chk.pull ? ' slots' : '') }), bank = chk.zh ? ZH_PICS : PICS;
  lineEl.closest('.words').append(row);
  const many = chk.items.length > 1, tell = h('div', { class: 'small sparesay' }, chk.pull ? 'Pull each word on to its picture.' : many ? 'Put each picture on its word.' : 'Put the picture on its word.', chk.spare ? ' ' + SPARE_SAY : ''); row.after(tell);
  // Nothing on the screen moves while she reads: a picture sits on the corner of its word, and the row keeps its room to the end.
  matchUp(spots, chk.spare ? chk.items.concat(chk.spare) : chk.items, row, { pull: chk.pull, keep: true, same: (a, b) => !!bank[a] && bank[a] === bank[b],
    right: (it, spot) => { if (!chk.pull) spot.el.append(h('span', { class: 'gotpic corner noruby' }, it.e)); },
    done: tries => {
      next.classList.remove('hidden'); row.classList.add('over'); tell.classList.add('over');
      chk.items.forEach(it => track(chk.zh ? 'zh:read' : 'en:read', tries === 0, it.w));
      if (tries === 0 && !oldNews()) earn(chk.items.length, 'Matched: ' + chk.items.map(it => it.w).join(', '));
      next.focus({ preventScroll: true });
    }
  });
}
/* A wrong answer costs a coin and a wait that gets longer each time (3s, 4.5s, 6s…).
   The buttons come back in a new order, so the next guess is not a free click. */
// gentle: the wrong answer is a joke, so there is time to read it but it costs nothing.
function oops(box, tries, reorder = true, gentle) {
  if (box.closest && box.closest('#panel')) peekDo('no');
  if (window.__fast) return;
  if (!gentle && S.coins > 0) { S.coins--; log('Wrong guess', -1, true); save(); paintTop(); coinLost(); }
  const ms = gentle ? 2200 : 1500 + 1500 * Math.min(tries, 4);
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
  /* 1. She reads the sign. 2. Someone takes it and reads it out with words wrong.
     3. She fixes his words from memory (she can go back and look, but the sign and
     his words are never on screen together). fix: [[his word, right word]]. */
  fixread(t, reward, done) {
    const r = CAST[t.who];
    let peeked = false;
    openPanel(t.title, p => {
      const sign = h('div', { class: 'wanted big' }, h('b', {}, 'WANTED'), portrait(t.face, 'wface'), h('div', {}, t.text));
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'wigrow noruby' }), line = h('div', { class: 'bigline' });
      const go = h('button', { class: 'go nextb' }, '▸');
      const one = h('div', { class: 'signpage' }, sign, go);
      const ask = h('div', { class: 'q hidden' }, t.ask), look = h('button', { class: 'hidden', onclick: () => { peeked = true; two.classList.add('hidden'); one.classList.remove('hidden'); } }, '👀 Look at the poster again');
      row.classList.add('hidden');
      const two = h('div', { class: 'hidden' }, h('div', { class: 'said' }, portrait(t.who, 'bface2'), h('div', {}, h('div', { class: 'who' }, r.n), line)), ask, row, fb, h('div', { class: 'btns' }, look));
      p.append(one, two);
      const spots = wordSpots(line, t.said).map(x => { const f = t.fix.find(q => q[0] === x.w); return f ? { el: x.el, w: f[1] } : { el: x.el, w: '-' + x.w }; });
      matchUp(spots, t.fix.map(f => ({ w: f[1], e: f[1] })), row, { words: true, gentle: true,
        right: (it, spot) => { spot.el.textContent = it.w; fb.textContent = ''; },
        wrong: () => { fb.textContent = 'Hmm. Is that what the poster said?'; },
        done: tries => { look.remove(); ask.remove(); track('en:read', tries === 0 && !peeked, t.text); fb.innerHTML = 'Now it is right!' + plusCoins(reward(true, tries ? 4 : (t.coins || 9), 'Fixed the poster')); contBtn(p, done, true); } });
      let first = true;
      go.onclick = () => {
        one.classList.add('hidden'); two.classList.remove('hidden');
        if (!first) return; first = false;
        en(t.said);   // he reads it out; then the crowd answers and it is her turn
        setTimeout(() => { if (two.isConnected) [ask, row, look].forEach(x => x.classList.remove('hidden')); }, window.__fast ? 0 : 6500);
      };
      readWait(go, t.text);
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
      matchUp(spots, [{ w: 'cut', e: gnomeHat() }], row, { gentle: true,
        right: () => {}, wrong: (it, spot) => { spot.el.classList.add('snipped'); fb.textContent = spot.g.back; },
        done: tries => { removeEventListener('pointermove', light); board.classList.add('lit'); track('en:read', tries === 0, 'string tags'); fb.innerHTML = 'SNIP!' + plusCoins(reward(true, tries ? 4 : (t.coins || 10), 'Cut the right string')); contBtn(p, done, true); } });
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
        fb.innerHTML = 'Now it is in the ' + (t.where || 'journal') + '!' + plusCoins(reward(true, t.coins || 12, 'Wrote: ' + t.title));
        box.disabled = true; p.querySelector('.btns').remove(); contBtn(p, done, true);
      } }, (t.where ? '💌' : '📔') + ' Put it in the ' + (t.where || 'journal'))), fb);
      if (S.names && S.names[t.name]) box.value = S.names[t.name];
      box.focus();
    });
  },
  /* Read a note, a sign, a page. pics: { word: picture } → match them all in the text
     (pull: words go down to the pictures). No pics: a question with a box to fill. */
  readpick(t, reward, done) {
    const isZh = !!t.zhText;
    openPanel(t.title || '📜 Read it', p => {
      const fb = h('div', { class: 'fb' }), skill = isZh ? 'zh:read' : t.skill || 'en:read';
      const row = h('div', { class: 'wigrow noruby' + (t.pics && t.pull ? ' slots' : '') });
      const win = tries => { track(skill, tries === 0, t.ask || t.title); fb.innerHTML = esc(t.why || 'Yes!') + plusCoins(reward(true, tries ? 3 : (t.coins || 6), 'Read: ' + (t.title || t.ask))); contBtn(p, done, true); };
      let note = null;
      if (t.text) p.append(note = h('div', { class: 'note' + (isZh ? ' zhnote cjk' : ''), html: isZh ? rubyHTML(t.text) : esc(t.text) }));
      let heard = false;
      const listen = t.text ? h('div', { class: 'btns' }, penButton(() => note, t.text, isZh, CFG.readCost, isZh ? 'Chinese story read aloud' : 'Note read aloud', () => heard, () => { heard = true; })) : null;
      if (t.pics) {
        const items = Object.entries(t.pics).map(([w, e]) => ({ w, e })), spare = t.spare ? { w: '-', e: t.spare, spare: true } : items.length > 1 && decoyFor(Object.keys(t.pics), t.text, isZh);
        if (spare) items.push(spare);
        const spots = isZh ? zhSpots(note, t.text, Object.keys(t.pics)) : wordSpots(note, t.text);
        p.append(h('div', { class: 'dragsay' }, t.drag || (t.pull ? 'Drag the words onto the pictures. ' : 'Drag the pictures onto the words. ') + (spare ? SPARE_SAY : '')), row, fb, listen || '');
        matchUp(spots, items, row, { words: t.words, pull: t.pull, keep: t.pull, group: isZh, right: (it, sp) => { if (!t.pull) sp.el.after(h('span', { class: 'gotpic noruby' }, it.e)); }, done: win });
        return;
      }
      const slot = h('span', { class: 'slot' }, '?'), items = t.options.map((o, i) => ({ w: o.ok ? 'yes' : 'no' + i, e: h('span', {}, o.e, o.label ? h('span', { class: 'cap' }, ' ' + o.label) : null), o }));
      p.append(h('div', { class: 'askline' }, t.ask && t.ask.zh ? h('span', { class: 'cjk', html: rubyHTML(t.ask.zh) }) : t.ask, slot), h('div', { class: 'dragsay' }, 'Drag the right picture into the box.'), row, fb);
      if (listen) p.append(listen);
      matchUp([{ el: slot, w: 'yes' }], items, row, { gentle: true, right: it => { slot.textContent = ''; slot.append(it.e.cloneNode(true)); t = Object.assign({}, t, { why: it.o.why || 'Yes!' }); },
        wrong: it => { fb.textContent = it.o.why || 'Not that one. Read it again.'; }, done: win });
    });
  },
  zhstory(t, reward, done) { TASKS.readpick(Object.assign({ zhText: true }, t), reward, done); },
  /* Signs with one character each: drag every sign onto its picture. pics: { 花: '🌸' }
     spare: a word with no picture. zy: true = ㄅㄆㄇ on the words (bare: but not on these characters, she writes them next).
     back: true = she drags the China one (龙) onto the Taiwan one (龍, with its ㄅㄆㄇ). */
  zhpick(t, reward, done) {
    openPanel(t.title || '🀄 Put up the signs', p => {
      p.append(h('div', { class: 'q' }, t.ask));
      const fb = h('div', { class: 'fb' }), top = h('div', { class: 'wigrow slots noruby' }), row = h('div', { class: 'wigrow noruby' });
      const spots = shuffle(Object.entries(t.pics)).map(([w, e]) => { const el = h('div', { class: 'slot' }, t.back ? h('span', { class: 'cjk', html: rubyHTML(e[0]) }) : typeof e[0] === 'function' ? e[0]() : e[0], h('span', { class: 'cap' }, e[1])); top.append(el); return { el, w }; });
      p.append(top, row, fb);
      const chip = w => { if (!t.zy) return w; const el = h('span', { class: 'cjk', html: rubyHTML(w) }); el.querySelectorAll('.zc').forEach(z => { if ((t.bare || '').includes(z.firstChild.textContent)) z.replaceWith(z.firstChild); }); return el; };
      matchUp(spots, Object.keys(t.pics).concat(t.spare || []).map(w => ({ w, e: chip(w) })), row, { words: true,
        right: (it, sp) => { sp.el.append(h('span', { class: 'got cjk', html: t.back ? it.w : rubyHTML(it.w) })); zh(t.back ? t.pics[it.w][0] : it.w); },
        wrong: it => { const o = CHAR[it.w]; if (it.w === t.spare) fb.textContent = 'There is no picture for that one.'; else if (!o) fb.textContent = 'That one means ' + t.pics[it.w][1] + '.'; else fb.innerHTML = '<span class="cjk noruby">' + it.w + ' ' + o.zy + '</span> means ' + esc(o.m) + '.'; },
        done: tries => { track('hz:pick', tries === 0, t.c); fb.innerHTML = 'Yes!' + plusCoins(reward(true, tries ? 3 : 6, 'Matched signs: ' + Object.keys(t.pics).join(''))); contBtn(p, done, true); } });
    });
  },
  /* Hear it, then drag what it means into the speech bubble. */
  listen(t, reward, done) {
    const play = () => t.lang === 'ja' ? ja(t.say) : hokSay(C.hokkien.find(q => q.id === t.say));
    openPanel(t.title || '👂 What did they say?', p => {
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'wigrow noruby' }), slot = h('span', { class: 'slot' }, '?');
      p.append(h('div', { class: 'askline' }, h('button', { class: 'go', onclick: play }, '🔊 Listen'), slot), h('div', { class: 'dragsay' }, 'Drag what it means into the box.'), row, fb);
      matchUp([{ el: slot, w: 'yes' }], t.options.map((o, i) => ({ w: o.ok ? 'yes' : 'no' + i, e: h('span', {}, o.e, h('span', { class: 'cap' }, ' ' + o.label)), o })), row, {
        right: it => { slot.textContent = ''; slot.append(it.e.cloneNode(true)); }, wrong: () => { fb.textContent = 'Not that. Listen again.'; },
        done: tries => { track('listen:' + t.lang, tries === 0, t.say); fb.innerHTML = 'Yes!' + plusCoins(reward(true, 3, 'Listening (' + t.lang + ')')); contBtn(p, done, true); } });
      setTimeout(play, 300);
    });
  }
});
// Chinese text as spots; the words in the list count as one piece (夜市).
function zhSpots(el, text, words) {
  el.innerHTML = rubyHTML(text);
  const ch = [...text], kids = zhBits(el), w = ch.slice();
  words.forEach(k => { for (let i = 0; i <= ch.length - [...k].length; i++) if (ch.slice(i, i + [...k].length).join('') === k) for (let j = 0; j < [...k].length; j++) w[i + j] = k; });
  return kids.map((sp, i) => ({ el: sp, w: w[i], label: w[i] })).filter((x, i) => /[㐀-鿿]/.test(ch[i]));
}
