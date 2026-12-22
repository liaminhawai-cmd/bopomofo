/* ============================================================================
   Butterfly's Big Adventures — the story player.
   Episodes are in ep*.js. Each is a set of scenes; each scene is some lines,
   then one thing that happens next:

     go: 'scene'                      — carry on
     choose: [{ t, go }]              — the reader picks (she has to read the choices)
     leads: { ask, list: [{ t, go, id }], need, then }
                                      — do these in any order; after `need`, `then`
     task: {...}, then: 'scene'       — a reading / writing / Chinese task
     end: { coins, next }             — the episode is over

   A line is [who, text] for English, or [who, { zh, en }] for Mandarin,
   [who, { hok: 'id', en }] for Hokkien (recorded), [who, { ja, en }] for Japanese.
   who '_' is the narrator's caption box. A line can also be a function(G)
   that returns a line, or { flag: 'name' } to set a flag silently.
   ========================================================================== */

window.EPISODES = window.EPISODES || [];

/* ─────────── The cast ─────────── */
const CAST = {
  _:      { n: '', e: '' },
  bf:     { n: 'Butterfly', img: 'butterfly.jpg', c: '#f4d6e2' },
  cocoa:  { n: 'Captain Cocoa', e: '🍫', c: '#e9d2bf', bio: 'A choc bar with a cape. Thinks he is a superhero. Melts when scared, which is often.' },
  pip:    { n: 'Detective Pip', e: '🐕', c: '#ead9c4', cls: 'sausage', bio: 'A sausage dog detective. His nose is very good. His ideas are not.' },
  goldie: { n: 'Goldie', e: '🦮', c: '#f6e3b0', cls: 'golden', bio: 'A golden retriever. The happiest dog in Melbourne. Always right by accident.' },
  fifi:   { n: 'Fifi', e: '🐩', c: '#efe0f0', bio: 'A poodle with very big hair. Very fancy. Very dramatic.' },
  tiny:   { n: 'Tiny', e: '🐕', c: '#f3e6d5', cls: 'small', bio: 'A very little dog. Thinks he is the boss of everyone.' },
  granny: { n: 'Granny Smith', e: '🍏', c: '#dff0c8', bio: 'A grumpy green apple. Answers nothing unless you answer her riddle first.' },
  mack:   { n: 'Mr Mack', e: '🧔🏻', c: '#e2e6ef', bio: 'Runs the corner shop. Loves chocs more than his own children. Has no children.' },
  gaz:    { n: 'Gaz', e: '👨🏼‍🦲', c: '#f6edc5', bio: 'Taxi driver. Says "no worries" about everything, including worrying things.' },
  baron:  { n: 'Baron von Broccoli', e: '🥦', c: '#d4ecc8', bio: 'Wants to turn every choc in the world into broccoli. Has a monocle. Hates fun.' },
  ama:    { n: '外婆', zh: '外婆', e: '👵🏻', c: '#f8dfd0', bio: 'Butterfly\'s grandma in Taiwan. Speaks Taiwanese and Chinese. Thinks everyone is too thin.' },
  agong:  { n: '外公', zh: '外公', e: '👴🏻', c: '#e5e0f2', bio: 'Grandpa. Plays chess in the park. Falls asleep in the middle of his own sentences.' },
  bao:    { n: '包包', zh: '包包', e: '🥟', c: '#f4eee2', bio: 'A soup dumpling who jumped out of a steamer and never went back. Speaks Chinese. Very brave, very hot.' },
  lin:    { n: '林阿姨', zh: '林阿姨', e: '👩🏻‍🍳', c: '#e3f1e3', bio: 'Runs a bubble tea stall. Remembers every order anyone has ever made.' },
  chen:   { n: '陳先生', zh: '陳先生', e: '🧑🏻‍💼', c: '#e0ecf6', bio: 'Works at the 7-Eleven. Sings while he works. Sings very badly.' },
  chou:   { n: '周老闆', zh: '周老闆', e: '👨🏻‍🍳', c: '#f2e4d0', bio: 'Sells stinky tofu. Cannot smell anything any more. Very happy.' },
  yuki:   { n: 'Yuki', e: '👩🏻', c: '#f9e1ea', bio: 'On holiday in Taiwan from Japan. Takes photos of everything, especially food.' },
  kenji:  { n: 'Kenji', e: '👦🏻', c: '#e1eaf9', bio: 'Yuki\'s little brother. Has eaten eleven bubble teas today.' },
  mochi:  { n: '麻糬', zh: '麻糬', e: '🐈', c: '#f1ece4', bio: 'The temple cat. Sees everything. Says nothing. Probably in charge.' }
};

/* ─────────── Backdrops ─────────── */
const BG = {
  shop:    { sky: '#fde9d9', ground: '#e8c9a8', props: ['🍫', '🍬', '🧃', '🍭', '🥤'], where: 'Melbourne' },
  street:  { sky: '#d9ecfb', ground: '#c9d2bf', props: ['🌳', '🏘️', '🚋', '🌳'], where: 'Melbourne' },
  park:    { sky: '#d6f0ff', ground: '#bfe3a5', props: ['🌳', '🦆', '🌳', '🪑', '🌿'], where: 'Melbourne' },
  cheese:  { sky: '#fff3c8', ground: '#e9d79b', props: ['🧀', '🧀', '🥛', '🧀'], where: 'Melbourne' },
  taxi:    { sky: '#d9ecfb', ground: '#bbbbbb', props: ['🚕', '🚦', '🏢'], where: 'Melbourne' },
  airport: { sky: '#cfe6ff', ground: '#d9d9d9', props: ['✈️', '🧳', '🛄', '🧳'], where: 'Melbourne Airport' },
  sky:     { sky: '#9fd0ff', ground: '#6fb3e8', props: ['☁️', '✈️', '☁️', '🐟', '☁️'], where: 'Over the sea' },
  amahouse:{ sky: '#fff0e0', ground: '#d8b48e', props: ['🍚', '🫖', '🏮', '🪴'], where: '外婆\'s house, Taiwan' },
  market:  { sky: '#fff4dc', ground: '#cfb79a', props: ['🐟', '🥬', '🌸', '🥭', '🍉'], where: 'The morning market, Taiwan' },
  temple:  { sky: '#ffe7c7', ground: '#c8a27a', props: ['🏮', '⛩️', '🏮', '🐈'], where: 'The temple, Taiwan' },
  mrt:     { sky: '#e6eef5', ground: '#9aa7b3', props: ['🚇', '🚇', '🪧'], where: 'The MRT, Taipei' },
  night:   { sky: '#2e2a55', ground: '#4b3f62', props: ['🏮', '🧋', '🍢', '🏮', '🎈'], where: 'The night market, Taipei', dark: true },
  seven:   { sky: '#eaf6ea', ground: '#d7dfd7', props: ['🍙', '🧃', '🍜', '🥤'], where: '7-Eleven, Taiwan' }
};

/* ─────────── Little sounds ─────────── */
let AC = null;
function tune(notes, step) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  let t0 = AC.currentTime + 0.05;
  notes.forEach(n => {
    if (n) { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
      g.gain.setValueAtTime(0.12, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + step * 0.95); o.connect(g).connect(AC.destination); o.start(t0); o.stop(t0 + step); }
    t0 += step;
  });
}
const SOUNDS = {
  // The rubbish truck: every truck in Taiwan plays this.
  elise: () => tune([76, 75, 76, 75, 76, 71, 74, 72, 69, 0, 60, 64, 69, 71, 0, 64, 68, 71, 72], 0.2),
  ta: () => tune([72, 76, 79, 84], 0.12)
};

/* ─────────── Player state ─────────── */
let EP = null;           // the episode being played
let cur = null;          // S.story.cur
function epState(id) { S.story = S.story || { eps: {}, cur: null }; return S.story.eps[id] = S.story.eps[id] || { done: 0, flags: {}, paid: {} }; }
const G = {
  is: f => !!(cur && cur.flags[f]),
  flag: f => { cur.flags[f] = true; save(); },
  n: f => (cur && cur.count[f]) || 0
};

/* ─────────── Things Butterfly carries ───────────
   No menus up front. Each thing turns up in the story ({give:'id'} lines),
   then sits in the bag and opens its own bit of practice. */
const ITEMS = {
  bag:      { e: '🎒', n: 'Butterfly\'s bag', d: 'Everything she finds goes in here.' },
  pen:      { e: '🖊️', n: 'The talking pen 點讀筆', d: 'Tap the pen at the top, then tap a word you don\'t know. It reads it out. Each word costs 1 coin.', open: () => { closeBag(); setPen(true); } },
  wallet:   { e: '👛', n: 'A wallet', d: 'Mr Mack pays you for clues. Your coins go in here. Your ID card is in it too.' },
  casebook: { e: '📒', n: 'Pip\'s case book', d: 'Detectives write words down. New words go in here.', open: () => notebook() },
  riddles:  { e: '🍏', n: 'Granny Smith\'s riddle card', d: 'Read a riddle. Type the answer.', open: () => appleTask() },
  library:  { e: '📖', n: 'A library card', d: 'Little books to read, in English and in Chinese.', open: () => openLibrary() },
  map:      { e: '🗺️', n: 'A map of the town', d: 'Jobs for Mr Mack\'s friends around town.', open: () => { S.mode = 'town'; closePanel(); showMap(); } },
  phone:    { e: '📱', n: '外婆\'s old phone', d: 'Ring 外婆. She talks in Taiwanese.', open: () => { closePanel(); hokkienTask({ kind: 'hokkien' }); } },
  torch:    { e: '🔦', n: 'Grandad\'s old torch', d: 'From Grandad in Bacchus Marsh. "Typhoons are dark," he said.', open: () => { closeBag(); document.body.classList.add('torchlit'); setTimeout(() => document.body.classList.remove('torchlit'), 2500); } },
  seed:     { e: '🥭', n: 'A mango seed', d: '外公\'s seed grows when you learn Chinese words.', open: () => { closePanel(); treeTask(null); } },
  tea:      { e: '🧋', n: 'A bubble tea card', d: '林阿姨\'s card. Make tea with ㄅㄆㄇ.', open: () => { closePanel(); teaTask(); } }
};
function hasItem(id) { return !!(S.items && S.items[id]); }
// Saves from before items existed: hand over what earlier chapters gave.
function catchUpItems() {
  S.items = S.items || {};
  S.items.bag = S.items.bag || today();   // her own bag: always there
  (window.EPISODES || []).forEach(e => {
    if (!epState(e.id).done) return;
    Object.values(e.scenes).forEach(sc => (sc.lines || []).forEach(l => { if (l && l.give) S.items[l.give] = S.items[l.give] || today(); }));
  });
  save();
}
function openWallet() {
  const started = S.items && S.items.wallet;
  openPanel('👛 Your wallet', body => {
    body.append(
      h('div', { class: 'idcard' },
        h('img', { src: 'butterfly.jpg' }),
        h('div', {}, h('div', { class: 'small' }, 'DETECTIVE ID 偵探證'), h('b', {}, 'Butterfly'),
          h('div', {}, 'Lives in: Melbourne 🇦🇺 and Taipei 🇹🇼'), h('div', {}, 'Talks: English, 中文, a bit of 台語'),
          h('div', { class: 'small' }, 'Since: ' + (started || today())))),
      h('div', { class: 'cash' }, h('div', {}, h('b', { class: 'big' }, S.coins + ' 🪙')), h('div', {}, '= ' + cents(S.coins) + ' in real money'), h('div', { class: 'small' }, '10 coins = 1 cent. Ask a grown-up to cash it in.')));
  });
}

/* ─────────── One long story ───────────
   The episode files are chapters. They play in order, one after the next. */
function nextChapter() { return (window.EPISODES || []).find(e => !epState(e.id).done); }
function continueStory() {
  clearInterval(wanderT);
  S.story = S.story || { eps: {}, cur: null };
  if (S.story.cur && window.EPISODES.some(e => e.id === S.story.cur.ep)) return startEpisode(S.story.cur.ep, false);
  const n = nextChapter();
  if (n) return startEpisode(n.id, true);
  showHome();
}
// Only seen when every chapter is read: Butterfly waits for the next one.
function showHome() {
  clearInterval(wanderT);
  S.place = null; S.mode = 'home'; save(); paintTop();
  const st = $('stage'); st.innerHTML = ''; st.className = 'home';
  st.style.removeProperty('--bg');
  st.append(h('div', { class: 'restgrid' }, h('div', { class: 'baggrid' }, ...bagItems())));
  $('homeBtn').classList.add('hidden');
  say(BF, 'That is all of my story for now. More is coming! You can still use the things in your bag.', { zh: '還有更多故事喔！' });
}
function booksLeft() { const n = (window.BOOKS || []).filter(b => !(S.books || {})[b.id]).length; return n ? n + ' new books' : 'read them again'; }
function todayHz() { const t = today(); const due = Object.values(S.hz).filter(x => x.due <= t).length; const fresh = Math.max(0, CFG.newHanziPerDay - (S.newOn[t] || 0)); return due + fresh ? (due + fresh) + ' to do' : 'all done'; }

/* ─────────── Playing ─────────── */
function startEpisode(id, fresh) {
  EP = window.EPISODES.find(e => e.id === id);
  const es = epState(id);
  if (fresh || !S.story.cur || S.story.cur.ep !== id) S.story.cur = { ep: id, scene: EP.start, line: 0, flags: {}, count: {}, leads: {} };
  cur = S.story.cur; S.mode = 'story'; save();
  $('homeBtn').classList.add('hidden'); paintTop();
  playScene(cur.scene, cur.line);
}
function sceneOf(id) { const s = EP.scenes[id]; if (!s) throw new Error('No scene ' + id); return s; }

function paintBackdrop(sc) {
  const bg = BG[sc.bg] || BG.street;
  const st = $('stage'); st.innerHTML = ''; st.className = 'story' + (bg.dark ? ' dark' : '');
  st.style.setProperty('--sky', bg.sky); st.style.setProperty('--ground', bg.ground);
  const loose = (sc.props || bg.props).filter(p => !DRAWN.has(p)).slice(0, (sc.cast || []).length > 3 && !(PROP_SPOT[sc.bg] < 400) ? 2 : 5), spots = propSpots(sc.bg, loose.length);
  const props = h('div', { class: 'props' }, ...loose.map((p, i) => h('span', { style: `left:${spots[i][0]}%;--y:${700 - spots[i][1]};animation-delay:-${i * 0.7}s` }, p)));
  const cast = h('div', { class: 'castrow' });
  (sc.cast || []).forEach(id => cast.append(avatar(id)));
  st.append(scenery(sc.bg, bg), h('div', { class: 'where' }, bg.where), props, cast);
}
function avatar(id, small) {
  const c = CAST[id] || { n: id, e: '❓' };
  return h('button', { class: 'av' + (small ? ' small' : ''), 'data-id': id, style: '--c:' + (c.c || '#eee'), onclick: () => bio(id) },
    figure(id) || h('span', { class: 'ae ' + (c.cls || '') }, c.e),
    h('span', { class: 'an' }, c.n));
}
function faceOf(id) { const c = CAST[id] || {}; return portrait(id, 'face') || h('div', { class: 'face emoji ' + (c.cls || ''), style: 'background:' + (c.c || '#eee') }, c.e); }
function bio(id) {
  const c = CAST[id]; if (!c || !c.bio) return;
  const t = $('talk'); const old = t.innerHTML; const kids = [...t.childNodes];
  t.innerHTML = '';
  t.append(faceOf(id), h('div', { class: 'words' }, h('div', { class: 'who' }, c.n + (c.zh ? ' ' + c.zh : '')), h('div', { class: 'line' }, c.bio)),
    h('div', { class: 'btns' }, h('button', { onclick: () => { t.innerHTML = ''; kids.forEach(k => t.append(k)); } }, 'Back ▸')));
}

function playScene(id, from) {
  const sc = sceneOf(id);
  cur.scene = id; cur.line = from || 0; save();
  if (sc.flag) G.flag(sc.flag);
  if (sc.set) { S.names = Object.assign(S.names || {}, sc.set); save(); }
  if (sc.count) { cur.count[sc.count] = (cur.count[sc.count] || 0) + 1; }
  if (sc.sound && SOUNDS[sc.sound]) SOUNDS[sc.sound]();
  paintBackdrop(sc);
  // A flight: the world map first (only when the scene starts, not on a reload mid-scene).
  if (sc.travel && !from) { $('talk').innerHTML = ''; return flyTo(sc.travel).then(nextLine); }
  nextLine();
}
function nextLine() {
  const sc = sceneOf(cur.scene);
  const lines = sc.lines || [];
  while (cur.line < lines.length) {
    let l = lines[cur.line];
    if (typeof l === 'function') l = l(G);
    if (l && l.flag) { G.flag(l.flag); cur.line++; continue; }
    if (l && l.pick) { cur.line++; save(); return pickLine(l); }
    if (l && l.give) { cur.line++; save(); if (hasItem(l.give)) continue; return giveItem(l.give, nextLine); }
    if (!l) { cur.line++; continue; }
    cur.line++; save();
    showLine(l);
    return;
  }
  afterScene(sc);
}
function showLine(l) {
  const who = l[0], what = fillNames(l[1]);
  const c = CAST[who] || CAST._;
  document.querySelectorAll('.av').forEach(a => a.classList.toggle('talking', a.dataset.id === who));
  const t = $('talk'); t.innerHTML = '';
  const next = h('button', { class: 'go nextb', onclick: nextLine }, '▸');
  const body = h('div', { class: 'words' });
  if (who !== '_') body.append(h('div', { class: 'who' }, c.n));
  let lineEl = null, speakBtn = null;
  if (typeof what === 'string') {
    body.append(lineEl = h('div', { class: 'line' + (who === '_' ? ' caption' : '') }, what));
    const paid = (S.story.heard = S.story.heard || {});
    const key = EP.id + ':' + what.slice(0, 40);
    body.append(speakBtn = h('button', { class: 'mini', onclick: () => { if (paid[key] || spend(1, 'Story line read aloud')) { paid[key] = 1; save(); en(what); } } }, paid[key] ? '🔊' : '🔊 1🪙'));
  } else if (what.zh) {
    // Read it first. Hearing it or seeing the English costs a coin (once per line).
    lineEl = h('span', {}, what.zh);
    const paid = (S.story.heard = S.story.heard || {}), key = EP.id + ':' + what.zh;
    const meaning = h('div', { class: 'line small hidden' }, what.en || '');
    const buy = (k, fn) => () => { if (paid[k] || spend(1, k.startsWith('en:') ? 'English meaning' : 'Chinese line read aloud')) { paid[k] = 1; save(); fn(); } };
    const hear = h('button', { class: 'mini', onclick: buy(key, () => { zh(what.zh); hear.textContent = '🔊'; }) }, paid[key] ? '🔊' : '🔊 1🪙');
    const hint = what.en ? h('button', { class: 'mini', onclick: buy('en:' + key, () => { meaning.classList.remove('hidden'); hint.remove(); }) }, '💡 English 1🪙') : null;
    if (paid['en:' + key]) { meaning.classList.remove('hidden'); }
    body.append(h('div', { class: 'line zhbig cjk' }, lineEl), h('div', { class: 'linebtns' }, hear, paid['en:' + key] ? null : hint), meaning);
    speakBtn = hear;
  } else if (what.hok) {
    // Taiwanese: the grandparents' recording. If she says 聽不懂, they tease her,
    // then switch to Mandarin. With no recording yet, the Mandarin shows straight away.
    const ph = C.hokkien.find(p => p.id === what.hok);
    const roman = ph ? ph.say.replace(/\s*\(.*\)\s*$/, '') : '';
    const zhEl = h('div', { class: 'line cjk hidden' }, ph && ph.zh || '');
    const tease = h('div', { class: 'line cjk hidden tease' }, '「你是台灣人，不是中國人！」');
    const huh = h('button', { class: 'mini cjk hidden', onclick: () => {
      huh.remove(); zh('聽不懂！');
      // Then the Mandarin, once she has finished teasing (not over the top of it).
      const mandarin = () => { if (!zhEl.isConnected) return; zhEl.classList.remove('hidden'); if (ph && ph.zh) zh(ph.zh); };
      setTimeout(async () => {
        if (!tease.isConnected) return;
        tease.classList.remove('hidden');
        if (!await playClip(HOK_EXTRA[0].id, () => setTimeout(mandarin, 400))) { zh(HOK_EXTRA[0].zh); setTimeout(mandarin, 3100); }
      }, 1100);
    } }, '🤷 聽不懂！');
    body.append(h('div', { class: 'line' }, h('i', {}, roman + ' '), h('span', { class: 'small' }, '(Taiwanese) '), h('button', { class: 'mini', onclick: () => hokSay(ph) }, '🔊'), huh),
      tease, zhEl);
    hokSay(ph).then(had => { if (had) huh.classList.remove('hidden'); else if (ph && ph.zh) zhEl.classList.remove('hidden'); });
  } else if (what.es) {
    // Ama's bits of Spanish: heard, with the meaning underneath. Not reading practice.
    body.append(h('div', { class: 'line' }, h('i', {}, what.es + ' '), h('span', { class: 'small' }, '(Spanish) '), h('button', { class: 'mini', onclick: () => es(what.es) }, '🔊')), h('div', { class: 'line small' }, '“' + what.en + '”'));
    setTimeout(() => es(what.es), 150);
  } else if (what.ja) {
    body.append(h('div', { class: 'line' }, h('i', {}, '(in Japanese) '), h('button', { class: 'mini', onclick: () => ja(what.ja) }, '🔊')), h('div', { class: 'line small' }, what.en));
    setTimeout(() => ja(what.ja), 150);
  }
  const face = who === '_' ? h('div', { class: 'face' }, '') : faceOf(who);
  t.append(face, body, h('div', { class: 'btns' }, next));
  if (lineEl) decorateLine(l, lineEl, next, speakBtn); else placeTail(who);
  next.focus({ preventScroll: true });
}

function afterScene(sc) {
  document.querySelectorAll('.av').forEach(a => a.classList.remove('talking'));
  const t = $('talk');
  if (sc.go) return playScene(sc.go);
  if (sc.back) return playScene(cur.hub);
  if (sc.choose) {
    t.innerHTML = '';
    t.append(h('div', { class: 'face' }, '🤔'), h('div', { class: 'words' }, h('div', { class: 'line' }, sc.ask || 'What will you do?')),
      h('div', { class: 'btns choices' }, ...sc.choose.map(o => h('button', { class: 'choice', onclick: () => { if (o.flag) G.flag(o.flag); if (o.set) { S.names = Object.assign(S.names || {}, o.set); save(); } playScene(o.go); } }, o.t))));
    return;
  }
  if (sc.leads) {
    cur.hub = cur.scene; save();
    const L = sc.leads, doneN = L.list.filter(x => cur.leads[x.id]).length;
    const open = L.list.filter(x => !cur.leads[x.id] && (!x.needs || G.is(x.needs)));
    t.innerHTML = '';
    const btns = open.map(x => h('button', { class: 'choice', onclick: () => { cur.leads[x.id] = 1; save(); playScene(x.go); } }, x.t));
    if (doneN >= (L.need || L.list.length) || !open.length) btns.push(h('button', { class: 'choice go', onclick: () => playScene(L.then) }, L.thenT || 'Go on ▸'));
    t.append(h('div', { class: 'face' }, '🗺️'), h('div', { class: 'words' }, h('div', { class: 'line' }, L.ask), h('div', { class: 'small' }, doneN ? 'Done: ' + doneN + ' of ' + L.list.length : '')), h('div', { class: 'btns choices' }, ...btns));
    return;
  }
  if (sc.task) {
    t.innerHTML = '';
    t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, 'Your turn! (If you closed it, open it again.)')),
      h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => afterScene(sc) }, 'Open it again')));
    const key = cur.scene;
    runTask(sc.task, ok => { if (ok && sc.win) return playScene(sc.win); if (!ok && sc.lose) return playScene(sc.lose); playScene(sc.then); }, key);
    return;
  }
  if (sc.end) return endEpisode(sc.end);
}
function endEpisode(end) {
  const es = epState(EP.id);
  const first = !es.done;
  es.done++; S.story.cur = null; save();
  const got = first ? earn(end.coins || 20, 'Finished episode: ' + EP.title) : 0;
  const t = $('talk'); t.innerHTML = '';
  const more = nextChapter();
  t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, end.text || ''), first ? h('div', { class: 'line' }, h('b', {}, '+' + got + ' 🪙')) : null,
      more ? h('div', { class: 'small' }, 'Have a rest, or keep going.') : null),
    h('div', { class: 'btns' }, h('button', { class: 'go', onclick: continueStory }, more ? 'Keep going ▸' : '▸')));
}

/* ─────────── Little choices that come back later ───────────
   { pick: 'fish', ask: 'Name the fish!', opts: [{ zh: '眨眨' }, { zh: '泡泡' }] } in a scene's lines.
   Any line can then say {fish}. NAME_DEFAULTS covers saves that skipped the choice. */
const NAME_DEFAULTS = { sockspot: 'at the night market', lastline: 'The Baron is not bad now.', amafood: 'apple pie', amafoodshort: 'apple pie', amafoodzh: '蘋果派', fish: '眨眨', caseName: 'The Case of the Missing Chocs', snack: 'stinky tofu', snackzh: '臭豆腐' };
function fillNames(w) {
  const f = s => typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (m, k) => (S.names && S.names[k]) || NAME_DEFAULTS[k] || m) : s;
  if (typeof w === 'string') return f(w);
  if (w && typeof w === 'object') { const o = {}; for (const k in w) o[k] = f(w[k]); return o; }
  return w;
}
function pickLine(l) {
  const t = $('talk'); t.innerHTML = '';
  t.append(h('div', { class: 'face' }, l.e || '✏️'), h('div', { class: 'words' }, h('div', { class: 'line' }, fillNames(l.ask))),
    h('div', { class: 'btns choices' }, ...l.opts.map(o => {
      const v = typeof o === 'string' ? { t: o } : o;
      return h('button', { class: 'choice' + (v.zh ? ' cjk' : '') }, v.t || v.zh);
    })));
  t.querySelectorAll('button.choice').forEach((b, i) => b.onclick = () => {
    const v = typeof l.opts[i] === 'string' ? { t: l.opts[i] } : l.opts[i];
    S.names = S.names || {}; S.names[l.pick] = v.t || v.zh; if (v.also) Object.assign(S.names, v.also); save();
    nextLine();
  });
}

/* ─────────── Tasks ─────────── */
function pay(key, base, what) {
  const es = epState(EP ? EP.id : 'free');
  const k = (EP ? EP.id : '') + ':' + key;
  const n = es.paid[k] ? Math.max(1, Math.floor(base / 4)) : base;
  es.paid[k] = 1; save();
  return earn(n, what);
}
function runTask(task, done, key) {
  const K = TASKS[task.kind];
  if (!K) { console.warn('no task kind', task.kind); return done(true); }
  K(task, (ok, coins, what) => {
    const got = coins ? pay(key, coins, what) : 0;
    return got;
  }, done);
}
/* A finished task shows a Continue button inside the panel. */
function contBtn(p, done, ok) { p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => { closePanel(); done(ok); } }, 'Keep reading ▸'))); }

const TASKS = {
  /* Read something, then tap the picture(s) it says. pick: how many to tap. */
  readpick(t, reward, done) {
    let tries = 0;
    openPanel(t.title || '📜 Read it', p => {
      if (t.text) p.append(h('div', { class: 'note' + (t.small ? '' : '') }, t.text));
      p.append(h('div', { class: 'q' }, t.ask));
      const fb = h('div', { class: 'fb' });
      const need = t.options.filter(o => o.ok).length, chosen = new Set();
      const row = h('div', { class: 'picks' });
      t.options.forEach((o, i) => {
        const b = h('button', { class: 'pickbig', onclick: () => {
          if (b.disabled) return;
          if (o.ok) { chosen.add(i); b.classList.add('right'); b.disabled = true;
            if (chosen.size === need) { track(t.skill || 'en:read', tries === 0, t.ask); const g = reward(true, tries ? 3 : (t.coins || 6), 'Read: ' + t.ask); fb.innerHTML = (o.why ? esc(o.why) + ' ' : 'Yes! ') + '+' + g + ' 🪙'; row.querySelectorAll('button').forEach(x => x.disabled = true); contBtn(p, done, true); }
            else fb.textContent = 'Yes! ' + (need - chosen.size) + ' more.';
          } else { tries++; b.classList.add('wrong'); b.disabled = true; fb.innerHTML = esc(o.why || 'Not that one. Read it again.'); if (tries >= 3) { track(t.skill || 'en:read', false, t.ask); row.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.ok) x.classList.add('right'); }); contBtn(p, done, false); } else oops(row, tries); }
        } }, o.e, o.label ? h('span', { class: 'pl' }, o.label) : null);
        if (o.ok) b.dataset.ok = 1;
        row.append(b);
      });
      p.append(row, fb);
      if (t.text) p.append(h('div', { class: 'btns' }, h('button', { onclick: () => { if (spend(CFG.readCost, 'Note read aloud')) en(t.text); } }, '🔊 Butterfly reads it (' + CFG.readCost + ' 🪙)')));
    });
  },
  /* Type a word. */
  type(t, reward, done) {
    openPanel(t.title || '✏️ Write it', p => {
      if (t.text) p.append(h('div', { class: 'note' }, t.text));
      p.append(h('div', { class: 'q' }, t.ask));
      const tb = typeBox(p, t.a, (ok, tries, v) => {
        track('en:spell', ok && tries === 1, t.a[0]); trackUnits(t.a[0], ok && tries === 1);
        if (ok) { const own = v === t.a[0] && countWord(t.a[0]); tb.fb.innerHTML = 'Yes! <b class="w">' + unitHTML(t.a[0]) + '</b> +' + reward(true, tries === 1 ? (t.coins || 8) : 4, 'Spelled ' + t.a[0]) + ' 🪙' + (own ? '<br>📒 <b>' + esc(t.a[0]) + '</b> is in your notebook now.' : ''); }
        else log('Spelling: ' + t.a[0] + ' — wrote "' + v + '"', 0, false);
        contBtn(p, done, ok);
      });
    });
  },
  /* Build a sentence from word tiles (writing). */
  build(t, reward, done) {
    openPanel(t.title || '✏️ Make the sentence', p => {
      p.append(h('div', { class: 'q' }, t.ask));
      const want = t.answer.split(' ');
      const tiles = shuffle(want.concat(t.decoys || []));
      const line = h('div', { class: 'buildline' }), bank = h('div', { class: 'bank' }), fb = h('div', { class: 'fb' });
      let tries = 0;
      const put = [];
      const paint = () => { line.innerHTML = ''; put.forEach((w, i) => line.append(h('button', { class: 'tile in', onclick: () => { put.splice(i, 1); paint(); } }, w))); bank.querySelectorAll('.tile').forEach(b => b.disabled = put.filter(x => x === b.textContent).length >= tiles.filter(x => x === b.textContent).length); };
      tiles.forEach(w => bank.append(h('button', { class: 'tile', onclick: () => { put.push(w); paint(); } }, w)));
      const check = h('button', { class: 'go', onclick: () => {
        if (!put.length) return;
        tries++;
        const got = put.join(' ');
        if (got.toLowerCase() === t.answer.toLowerCase()) { track('en:write', tries === 1, t.answer); fb.innerHTML = 'Yes! “' + esc(t.say || t.answer) + '” +' + reward(true, tries === 1 ? (t.coins || 8) : 4, 'Built: ' + t.answer) + ' 🪙'; check.remove(); contBtn(p, done, true); return; }
        const firstBad = put.findIndex((w, i) => w !== want[i]);
        const extra = put.find(w => !want.includes(w));
        fb.innerHTML = extra ? 'The word <b>' + esc(extra) + '</b> does not go in this one.' : put.length < want.length && firstBad === -1 ? 'Good so far! It needs more words.' : 'Word ' + (firstBad + 1) + ' is not right. Read it out loud: does it make sense?';
        if (tries >= 3) { track('en:write', false, t.answer); fb.innerHTML += '<br>It is: “' + esc(t.answer) + '”'; check.remove(); contBtn(p, done, false); }
      } }, 'Check');
      p.append(line, bank, h('div', { class: 'btns' }, check, h('button', { onclick: () => { put.length = 0; paint(); } }, 'Clear')), fb);
    });
  },
  /* Hear a Chinese word, write it in bopomofo. c: a character in CHARACTERS (or give zy, w, m). */
  zy(t, reward, done) {
    const c = Object.assign({}, CHAR[t.c] || {}, t);
    const order = t.say || (c.c + '，' + c.w + '的' + c.c);
    let tries = 0;
    openPanel(t.title || '🔊 Write it in ㄅㄆㄇ', p => {
      if (t.ask) p.append(h('div', { class: 'q' }, t.ask));
      p.append(h('div', { class: 'order' }, h('button', { class: 'big go', onclick: () => zh(order) }, '🔊 Listen')));
      const fb = h('div', { class: 'fb' });
      const pad = zyPad(p, got => {
        if (!got) return; tries++;
        const ok = zyKey(got) === zyKey(c.zy);
        if (ok || tries >= 3) {
          trackZy(got, c.zy, 'zy:listen');
          fb.innerHTML = (ok ? 'Yes! ' : 'It is ') + '<span class="cjk bigc">' + c.c + ' ' + c.zy + '</span> ' + esc(c.m || '') + (ok ? ' +' + reward(true, tries === 1 ? 6 : 3, 'Bopomofo ' + c.c + ' ' + c.zy) + ' 🪙' : '<br>' + zyFeedback(got, c.zy).map(esc).join('<br>'));
          if (!ok) log('Bopomofo ' + c.c + ' ' + c.zy + ' — wrote ' + got, 0, false);
          pad.checkBtn.disabled = true; contBtn(p, done, ok); return;
        }
        fb.innerHTML = ''; fb.append(zyCompare(got, c.zy, c.c));
      });
      p.append(fb); setTimeout(() => zh(order), 300);
    });
  },
  /* See a character, write how you say it in bopomofo. */
  zyread(t, reward, done) {
    const c = Object.assign({}, CHAR[t.c] || {}, t);
    let tries = 0;
    openPanel(t.title || '🀄 How do you say it?', p => {
      if (t.ask) p.append(h('div', { class: 'q' }, t.ask));
      p.append(h('div', { class: 'answer' }, h('div', { class: 'big cjk' }, c.c)));
      const fb = h('div', { class: 'fb' });
      const pad = zyPad(p, got => {
        if (!got) return; tries++;
        const ok = zyKey(got) === zyKey(c.zy);
        if (ok || tries >= 2) {
          trackZy(got, c.zy, 'zy:read'); if (CHAR[c.c] && S.hz[c.c]) hzResult(c.c, ok);
          zh(c.c + '，' + c.w);
          fb.innerHTML = (ok ? 'Yes! ' : 'It is ') + '<span class="cjk bigc">' + c.zy + '</span> — ' + esc(c.m) + (ok ? ' +' + reward(true, tries === 1 ? 6 : 3, 'Read ' + c.c) + ' 🪙' : '<br>' + zyFeedback(got, c.zy).map(esc).join('<br>'));
          pad.checkBtn.disabled = true; contBtn(p, done, ok); return;
        }
        fb.innerHTML = ''; fb.append(zyCompare(got, c.zy, c.c));
      });
      p.append(fb);
    });
  },
  /* Hear (or read the meaning of) a word, tap the right character. */
  zhpick(t, reward, done) {
    const c = CHAR[t.c];
    let tries = 0;
    openPanel(t.title || '🀄 Find the character', p => {
      p.append(h('div', { class: 'q' }, t.ask || 'Which one is it?'));
      if (t.hear !== false) p.append(h('div', { class: 'order' }, h('button', { class: 'go', onclick: () => zh(t.say || c.c + '，' + c.w) }, '🔊 Listen')));
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'picks' });
      shuffle([t.c].concat(t.from.filter(x => x !== t.c))).forEach(x => {
        const b = h('button', { class: 'pickbig cjk', onclick: () => {
          tries++;
          if (x === t.c) { track('hz:pick', tries === 1, t.c); b.classList.add('right'); row.querySelectorAll('button').forEach(q => q.disabled = true); fb.innerHTML = 'Yes! <span class="cjk">' + c.c + ' ' + c.zy + '</span> — ' + esc(c.m) + ' +' + reward(true, tries === 1 ? 4 : 2, 'Found ' + c.c) + ' 🪙'; contBtn(p, done, true); }
          else { b.classList.add('wrong'); b.disabled = true; const o = CHAR[x]; fb.innerHTML = 'That is <span class="cjk">' + x + (o ? ' ' + o.zy + '</span> — ' + esc(o.m) : '</span>') + '. Try again.'; if (tries >= 2) track('hz:pick', false, t.c); oops(row, tries); }
        } }, x);
        row.append(b);
      });
      p.append(row, fb);

    });
  },
  /* Write a character with a finger; check against the real one. */
  hanzi(t, reward, done) {
    const c = CHAR[t.c];
    openPanel(t.title || '✍️ Write the character', p => {
      if (t.ask) p.append(h('div', { class: 'q' }, t.ask));
      const square = h('div', { class: 'square' }), ink = h('div', { class: 'inklayer' });
      square.append(ink); square.insertBefore(gridLines(square), ink);
      const fb = h('div', { class: 'fb' });
      const model = h('div', { class: 'square small' });
      const showModel = !S.hz[c.c] || t.show;
      p.append(h('div', { class: 'writewrap' },
        h('div', { class: 'prompt' }, h('div', { class: 'zy cjk' }, c.zy), h('div', {}, c.m), h('button', { onclick: () => zh(c.c + '，' + c.w) }, '🔊'), showModel ? model : null),
        square, fb));
      if (showModel) { const a = Strokes(model, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true }); setTimeout(() => a.play(), 300); model.onclick = () => a.play(); }
      let pad; setTimeout(() => { pad = TracePad(square); }, 0);
      const check = h('button', { class: 'go', onclick: () => {
        if (!pad || !pad.used) { fb.textContent = 'Write it in the box first.'; return; }
        check.remove();
        const m2 = h('div', { class: 'square small' });
        fb.innerHTML = ''; fb.append(h('div', {}, 'Here it is. Does yours match?'), m2);
        Strokes(m2, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true }).play();
        fb.append(h('div', { class: 'btns' },
          h('button', { class: 'go', onclick: () => { track('hz:write', true, c.c); if (S.hz[c.c]) hzResult(c.c, true); fb.lastChild.remove(); fb.append(h('div', {}, '+' + reward(true, 5, 'Wrote ' + c.c) + ' 🪙')); contBtn(fb, done, true); } }, '✓ Mine matches'),
          h('button', { onclick: () => { track('hz:write', false, c.c); if (S.hz[c.c]) hzResult(c.c, false); log('Wrote ' + c.c + ' — did not match', 0, false); fb.lastChild.remove(); contBtn(fb, done, false); } }, '✗ Not yet')));
      } }, 'Check');
      p.append(h('div', { class: 'btns' }, check, h('button', { onclick: () => pad && pad.clear() }, 'Clear')));
    });
  },
  /* Read a sentence out loud (where the browser can listen). */
  say(t, reward, done) {
    openPanel(t.title || '🎤 Say it out loud', p => {
      if (t.ask) p.append(h('div', { class: 'q' }, t.ask));
      const words = t.text.replace(/[.,!?"]/g, '').toLowerCase().split(/\s+/);
      const line = h('div', { class: 'note big' }, ...t.text.split(/\s+/).map(w => h('span', { class: 'rw' }, w + ' ')));
      const fb = h('div', { class: 'fb' });
      p.append(line);
      if (!Rec) {
        p.append(h('p', {}, 'Read it out loud to a grown-up.'), h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => { track('en:aloud', true, t.text); reward(true, 3, 'Read aloud (to a grown-up): ' + t.text); closePanel(); done(true); } }, 'I read it ✓')));
        return;
      }
      let tries = 0;
      const btn = h('button', { class: 'go' }, '🎤 Tap, then read it');
      btn.onclick = () => {
        btn.disabled = true; btn.textContent = '👂 Listening…';
        listen('en-AU', alts => {
          btn.disabled = false; btn.textContent = '🎤 Try again';
          if (alts === null) { fb.textContent = 'The microphone is not working here.'; skip.classList.remove('hidden'); return; }
          if (!alts.length) { fb.textContent = 'I did not hear anything.'; return; }
          tries++;
          const heard = alts.join(' ').toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);
          let hit = 0;
          line.querySelectorAll('.rw').forEach((sp, i) => { const ok = heard.includes(words[i]); sp.classList.toggle('ok', ok); sp.classList.toggle('miss', !ok); if (ok) hit++; });
          const ok = hit / words.length >= 0.75;
          fb.innerHTML = 'I heard: <i>“' + esc(alts[0]) + '”</i>';
          if (ok) { track('en:aloud', tries === 1, t.text); fb.innerHTML += '<br>Yes! +' + reward(true, tries === 1 ? 6 : 3, 'Read aloud: ' + t.text) + ' 🪙'; btn.remove(); skip.remove(); contBtn(p, done, true); }
          else { fb.innerHTML += '<br>The pink words I did not hear. Try again, nice and clear.'; if (tries >= 2) skip.classList.remove('hidden'); }
        });
      };
      const skip = h('button', { class: 'hidden', onclick: () => { track('en:aloud', false, t.text); closePanel(); done(false); } }, 'Skip ▸');
      p.append(h('div', { class: 'btns' }, btn, skip), fb, h('p', { class: 'small' }, 'The computer listens, but it can get it wrong.'));
    });
  },
  /* A little Chinese story with ㄅㄆㄇ over every character, then tap the picture it says.
     zy: zhuyin for any character not in ../data/characters.js. */
  zhstory(t, reward, done) {
    let tries = 0;
    openPanel(t.title || '📖 讀一讀 Read it', p => {
      p.append(h('div', { class: 'note zhnote cjk', html: rubyHTML(t.text, t.zy) }));
      p.append(h('div', { class: 'btns' }, h('button', { onclick: () => { if (spend(CFG.readCost, 'Chinese story read aloud')) zh(t.text); } }, '🔊 Read it to me (' + CFG.readCost + ' 🪙)')));
      p.append(h('div', { class: 'q' }, t.ask.zh ? h('span', { class: 'cjk', html: rubyHTML(t.ask.zh, t.zy) }) : t.ask));
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'picks' });
      t.options.forEach(o => {
        const b = h('button', { class: 'pickbig', onclick: () => {
          tries++;
          if (o.ok) { track('zh:read', tries === 1, t.text.slice(0, 12)); b.classList.add('right'); row.querySelectorAll('button').forEach(q => q.disabled = true); fb.innerHTML = 'Yes! ' + (o.why ? esc(o.why) + ' ' : '') + '+' + reward(true, tries === 1 ? (t.coins || 8) : 3, 'Chinese story') + ' 🪙'; contBtn(p, done, true); }
          else { b.classList.add('wrong'); b.disabled = true; fb.innerHTML = esc(o.why || 'Not that one. Read it again.'); if (tries >= 3) { track('zh:read', false, t.text.slice(0, 12)); row.querySelectorAll('button').forEach(q => q.disabled = true); contBtn(p, done, false); } else oops(row, tries); }
        } }, o.e);
        row.append(b);
      });
      p.append(row, fb);
    });
  },
  /* Someone says something; pick a good reply. In English, or Chinese with ㄅㄆㄇ. */
  reply(t, reward, done) {
    const who = CAST[t.who] || CAST.bf, me = CAST[t.me] || CAST.bf, zhTalk = !!t.line.zh;
    let tries = 0;
    const face = c => h('span', { class: 'bface' }, portrait(c === me ? t.me || 'bf' : t.who) || c.e);
    const bubble = (c, content, mine) => h('div', { class: 'bubble' + (mine ? ' mine' : '') }, face(c), h('div', {}, h('div', { class: 'small' }, c.n), content));
    const says = x => zhTalk ? h('span', { class: 'cjk', html: rubyHTML(x, t.zy) }) : x, noteLine = x => h('div', { class: 'chatnote' }, x);
    const HUH = zhTalk ? ['蛤？', '什麼？', '嗯……？', '你說什麼？'] : ['Huh?', 'Um... what?', 'What?!', 'That is a bit weird.'];
    openPanel(t.title || '💬 What do you say?', p => {
      const said = zhTalk ? h('span', { class: 'cjk', html: rubyHTML(t.line.zh, t.zy) }) : t.line;
      const chat = h('div', { class: 'chat' }, bubble(who, h('div', {}, said, zhTalk ? h('button', { class: 'mini', onclick: () => zh(t.line.zh) }, '🔊') : null)));

      const list = h('div', { class: 'replies' });
      const scroll = () => chat.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      shuffle(t.options).forEach(o => {
        const b = h('button', { class: 'reply' + (o.zh ? ' cjk' : ''), html: o.zh ? rubyHTML(o.zh, t.zy) : esc(o.t), onclick: () => {
          tries++;
          list.classList.add('hidden');
          chat.append(bubble(me, o.zh ? h('span', { class: 'cjk', html: rubyHTML(o.zh, t.zy) }) : o.t, true)); scroll();

          const dots = bubble(who, h('span', { class: 'typing' }, '•••'));
          setTimeout(() => { chat.append(dots); scroll(); }, 900);
          setTimeout(() => {
            dots.remove();
            if (o.ok) {
              track(o.zh ? 'zh:reply' : 'en:reply', tries === 1, t.line.zh || t.line);
              const g = reward(true, tries === 1 ? (t.coins || 6) : 1, 'Conversation');
              chat.append(bubble(who, says(o.back || (zhTalk ? '好！' : 'Yes!'))), noteLine((o.why ? o.why + ' ' : '') + '+' + g + ' 🪙'));
              scroll(); contBtn(p, done, true);
            } else {
              b.classList.add('wrong'); b.disabled = true;
              chat.append(bubble(who, says(o.back || HUH[(tries - 1) % HUH.length]))); if (o.why) chat.append(noteLine(o.why));
              list.classList.remove('hidden'); oops(list, tries); chat.scrollTop = chat.scrollHeight; setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 150);
            }
          }, 2300);
        } });
        list.append(b);
      });
      p.append(chat, list);
    });
  },
  /* Listen to Japanese or Hokkien and pick what it means. Spoken only. */
  listen(t, reward, done) {
    const play = () => t.lang === 'ja' ? ja(t.say) : hokSay(C.hokkien.find(p => p.id === t.say));
    openPanel(t.title || '👂 What did they say?', p => {
      p.append(h('div', { class: 'order' }, h('button', { class: 'go', onclick: play }, '🔊 Listen')));
      const fb = h('div', { class: 'fb' }), row = h('div', { class: 'picks' });
      let tries = 0;
      shuffle(t.options).forEach(o => {
        const b = h('button', { class: 'pickbig', onclick: () => {
          tries++;
          if (o.ok) { track('listen:' + t.lang, tries === 1, t.say); b.classList.add('right'); row.querySelectorAll('button').forEach(q => q.disabled = true); fb.innerHTML = 'Yes! “' + esc(o.label) + '” +' + reward(true, 3, 'Listening (' + t.lang + ')') + ' 🪙'; contBtn(p, done, true); }
          else { b.classList.add('wrong'); b.disabled = true; fb.textContent = 'Not that. Listen again.'; oops(row, tries); }
        } }, o.e, h('span', { class: 'pl' }, o.label));
        row.append(b);
      });
      p.append(row, fb); setTimeout(play, 300);
    });
  }
};

/* Characters with their ㄅㄆㄇ on top. extra: { '字': 'ㄗˋ' } for characters not in the list. */
const ZY_EXTRA = { '的': '˙ㄉㄜ', '了': '˙ㄌㄜ', '嗎': '˙ㄇㄚ', '呢': '˙ㄋㄜ', '吧': '˙ㄅㄚ', '這': 'ㄓㄜˋ', '那': 'ㄋㄚˋ', '隻': 'ㄓ', '狗': 'ㄍㄡˇ', '吃': 'ㄔ', '喜': 'ㄒㄧˇ', '歡': 'ㄏㄨㄢ', '飯': 'ㄈㄢˋ', '謝': 'ㄒㄧㄝˋ', '對': 'ㄉㄨㄟˋ', '沒': 'ㄇㄟˊ', '哪': 'ㄋㄚˇ', '裡': 'ㄌㄧˇ', '什': 'ㄕㄣˊ', '麼': '˙ㄇㄜ', '請': 'ㄑㄧㄥˇ', '杯': 'ㄅㄟ', '茶': 'ㄔㄚˊ', '豆': 'ㄉㄡˋ', '腐': 'ㄈㄨˇ', '臭': 'ㄔㄡˋ', '綠': 'ㄌㄩˋ', '菜': 'ㄘㄞˋ', '再': 'ㄗㄞˋ', '見': 'ㄐㄧㄢˋ', '餓': 'ㄜˋ', '飽': 'ㄅㄠˇ', '還': 'ㄏㄞˊ', '給': 'ㄍㄟˇ', '把': 'ㄅㄚˇ', '放': 'ㄈㄤˋ', '桌': 'ㄓㄨㄛ', '包': 'ㄅㄠ', '糖': 'ㄊㄤˊ', '果': 'ㄍㄨㄛˇ', '在': 'ㄗㄞˋ', '睡': 'ㄕㄨㄟˋ', '找': 'ㄓㄠˇ', '球': 'ㄑㄧㄡˊ', '帽': 'ㄇㄠˋ', '車': 'ㄔㄜ', '飛': 'ㄈㄟ', '機': 'ㄐㄧ', '阿': 'ㄚ', '嬤': 'ㄇㄚˋ', '公': 'ㄍㄨㄥ', '快': 'ㄎㄨㄞˋ', '樂': 'ㄌㄜˋ', '可': 'ㄎㄜˇ', '以': 'ㄧˇ', '巧': 'ㄑㄧㄠˇ', '克': 'ㄎㄜˋ', '力': 'ㄌㄧˋ', '花': 'ㄏㄨㄚ', '椰': 'ㄧㄝˊ', '奶': 'ㄋㄞˇ', '珍': 'ㄓㄣ', '珠': 'ㄓㄨ', '冰': 'ㄅㄧㄥ', '熱': 'ㄖㄜˋ', '喔': 'ㄛ', '啊': '˙ㄚ', '哇': 'ㄨㄚ', '嗨': 'ㄏㄞ', '您': 'ㄋㄧㄣˊ', '早': 'ㄗㄠˇ', '安': 'ㄢ', '候': 'ㄏㄡˋ', '偷': 'ㄊㄡ', '灣': 'ㄨㄢ', '台': 'ㄊㄞˊ' };
function zyOf(chars, i, extra) {
  const ch = chars[i];
  if (extra && extra[ch]) return extra[ch];
  if (typeof ZY_WORDS !== 'undefined') {
    const w1 = ZY_WORDS[ch + (chars[i + 1] || '')], w0 = ZY_WORDS[(chars[i - 1] || '') + ch];
    if (w1 && w1[0]) return w1[0];
    if (w0 && w0[1]) return w0[1];
  }
  return (CHAR[ch] && CHAR[ch].zy) || ZY_EXTRA[ch] || (typeof ZY_READ !== 'undefined' && ZY_READ[ch]);
}
const CJK = /[\u3400-\u9fff]/;
function rubyHTML(text, extra) {
  const chars = [...text];
  return chars.map((ch, i) => {
    if (!CJK.test(ch)) return '<span class="zp">' + esc(ch) + '</span>';
    const zy = zyOf(chars, i, extra);
    if (!zy) return '<span class="zp">' + esc(ch) + '</span>';
    const p = zyParts(zy), body = p.ini + p.med + p.fin, mark = ['', '', 'ˊ', 'ˇ', 'ˋ', ''][p.tone];
    const syms = [...body].map((s, i, arr) => '<b>' + esc(s) + (i === arr.length - 1 && mark ? '<i class="tm">' + mark + '</i>' : '') + '</b>').join('');
    return '<span class="zc"><span class="zh">' + esc(ch) + '</span><span class="zz n' + [...body].length + '">' + (p.tone === 5 ? '<b class="lt">˙</b>' : '') + syms + '</span></span>';
  }).join('');
}
/* Bopomofo beside every Chinese character on screen, wherever it comes from.
   Left off where the character IS the question (say it, type its ㄅㄆㄇ, pick it). */
const NO_RUBY = '.noruby, .zc, .rb, .answer, .pickbig, .pick, .square, .zypad, .zyshow, .zy, .meet, .q, .nb, .zk, #top, input, textarea, script, style, option';
function rubyText(root) {
  if (!root || !CJK.test(root.textContent || '')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => CJK.test(n.nodeValue) && !(n.parentElement && n.parentElement.closest(NO_RUBY)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const hits = []; while (w.nextNode()) hits.push(w.currentNode);
  hits.forEach(n => {
    const parts = n.nodeValue.split(/([\u3400-\u9fff\u3000-\u303f\uff01-\uff5e]+)/);
    const span = document.createElement('span'); span.className = 'rb';
    span.innerHTML = parts.map((p, i) => i % 2 ? '<span class="cjk">' + rubyHTML(p) + '</span>' : esc(p)).join('');
    n.replaceWith(span);
  });
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType === 1) { if (!n.closest(NO_RUBY)) rubyText(n); }
  else if (n.nodeType === 3 && n.parentElement && !n.parentElement.closest(NO_RUBY) && CJK.test(n.nodeValue)) rubyText(n.parentElement);
}))).observe(document.body, { childList: true, subtree: true });

/* ─────────── Skill tracking (shown on the Grown-ups page) ─────────── */
const DAILY = { en: 8, zh: 8, bonus: 15 };
function dailyTick(skill) {
  const k = /^(en:|sound:)/.test(skill) ? 'en' : /^(zy:|hz:|zh:)/.test(skill) ? 'zh' : null;
  if (!k || skill.startsWith('sound:')) return;
  const d = day(); d.do = d.do || { en: 0, zh: 0 };
  d.do[k] = (d.do[k] || 0) + 1;
  if (!d.bonus && d.do.en >= DAILY.en && d.do.zh >= DAILY.zh) {
    d.bonus = true; save();
    setTimeout(() => { const g = earn(DAILY.bonus, 'Daily bonus: English and Chinese both done'); if (S.mode === 'story') toast('English and 中文 done today! +' + g + ' 🪙 bonus'); else say(BF, 'You did your English AND your Chinese today! +' + g + ' 🪙 bonus.', { zh: '今天英文和中文都做完了！好棒！' }); }, 600);
  }
}
function dailyBars() {
  const d = day(), dn = d.do || { en: 0, zh: 0 };
  const bar = (k, label) => h('div', { class: 'dbar' }, h('span', { class: 'dl' + (k === 'zh' ? ' cjk' : '') }, label),
    h('span', { class: 'dt' }, h('span', { class: 'df ' + k, style: 'width:' + Math.min(100, 100 * (dn[k] || 0) / DAILY[k]) + '%' })), h('span', { class: 'dn' }, Math.min(dn[k] || 0, DAILY[k]) + '/' + DAILY[k]));
  return h('div', { class: 'daily' }, h('b', {}, 'Today ' + (d.bonus ? '✓' : '(bonus ' + DAILY.bonus + ' 🪙)')), bar('en', 'English'), bar('zh', '中文'));
}
function track(skill, ok, item) {
  dailyTick(skill);
  S.skills = S.skills || {};
  const s = S.skills[skill] = S.skills[skill] || { ok: 0, n: 0, recent: [] };
  s.n++; if (ok) s.ok++;
  s.recent.push(ok ? 1 : 0); if (s.recent.length > 20) s.recent.shift();
  if (!ok && item) { S.trouble = S.trouble || {}; S.trouble[skill + '|' + item] = (S.trouble[skill + '|' + item] || 0) + 1; }
  save();
}
function trackUnits(word, ok) { units(word).filter(u => u.length > 1).forEach(u => track('sound:' + u, ok)); }
function trackZy(got, want, skill) {
  const g = zyParts(got), w = zyParts(want);
  track(skill, zyKey(got) === zyKey(want), want);
  ['ini', 'med'].forEach(k => { if (w[k]) track('sym:' + w[k], g[k] === w[k]); });
  if (w.fin) track('sym:' + w.fin, g.fin === w.fin);
  track('tone:' + w.tone, g.tone === w.tone);
}

const SKILL_NAMES = {
  'en:read': 'Reading notes and clues', 'en:spell': 'Spelling words', 'en:write': 'Building sentences', 'en:aloud': 'Reading out loud',
  'zy:listen': 'Hear it → write ㄅㄆㄇ', 'zy:read': 'See a character → write ㄅㄆㄇ', 'hz:pick': 'Find the character', 'hz:write': 'Write characters (self-checked)',
  'zh:read': 'Chinese picture stories', 'zh:reply': 'Chinese conversations', 'en:reply': 'English conversations',
  'listen:ja': 'Japanese listening', 'listen:hok': 'Hokkien listening'
};
function skillReport() {
  const sk = S.skills || {};
  const pct = s => Math.round(100 * s.ok / s.n) + '%';
  const rec = s => s.recent.length ? Math.round(100 * s.recent.reduce((a, b) => a + b, 0) / s.recent.length) + '%' : '';
  const box = h('div', { class: 'skills' }, h('h3', {}, 'Skills (first-try accuracy)'));
  const tb = h('table', { class: 'days' }, h('tr', {}, h('th', {}, ''), h('th', {}, 'tries'), h('th', {}, 'all'), h('th', {}, 'last 20')));
  Object.keys(SKILL_NAMES).filter(k => sk[k]).forEach(k => tb.append(h('tr', {}, h('td', {}, SKILL_NAMES[k]), h('td', {}, sk[k].n), h('td', {}, pct(sk[k])), h('td', {}, rec(sk[k])))));
  box.append(Object.keys(sk).length ? tb : h('p', { class: 'small' }, 'Nothing yet.'));
  const weak = pre => Object.entries(sk).filter(([k, s]) => k.startsWith(pre) && s.n >= 3 && s.ok / s.n < 0.75).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([k, s]) => k.slice(pre.length) + ' ' + pct(s));
  const ws = weak('sound:'), wz = weak('sym:'), wt = weak('tone:');
  box.append(h('p', {}, h('b', {}, 'Spelling patterns to practise: '), ws.length ? ws.join(', ') : 'none yet'),
    h('p', { class: 'cjk' }, h('b', {}, 'ㄅㄆㄇ symbols to practise: '), wz.length ? wz.join(', ') : 'none yet'),
    h('p', {}, h('b', {}, 'Tones to practise: '), wt.length ? wt.map(x => 'tone ' + x).join(', ') : 'none yet'));
  const hzN = Object.keys(S.hz).length, hzK = Object.values(S.hz).filter(x => x.box >= 3).length;
  box.append(h('p', {}, h('b', {}, 'Characters: '), hzN + ' met, ' + hzK + ' known well. ', h('b', {}, 'English words in notebook: '), String(S.owned.length)));
  const tr = Object.entries(S.trouble || {}).sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (tr.length) box.append(h('p', { class: 'small' }, h('b', {}, 'Missed most: '), tr.map(([k, n]) => k.split('|')[1] + ' ×' + n).join(' · ')));
  return box;
}

/* ─────────── The Library ─────────── */
function openLibrary(lang) {
  lang = lang || S.libLang || 'en'; S.libLang = lang; save();
  S.books = S.books || {};
  const list = (window.BOOKS || []).filter(b => b.lang === lang);
  const next = list.find(b => !S.books[b.id]);
  openPanel('📖 The Library', p => {
    p.append(h('div', { class: 'btns' },
      h('button', { class: lang === 'en' ? 'go' : '', onclick: () => openLibrary('en') }, 'English books'),
      h('button', { class: 'cjk ' + (lang === 'zh' ? 'go' : ''), onclick: () => openLibrary('zh') }, '中文書')));
    p.append(h('div', { class: 'books' }, ...list.map(b => h('button', { class: 'book' + (b === next ? ' next' : '') + (S.books[b.id] ? ' done' : ''), onclick: () => readBook(b.id, 0) },
      h('span', { class: 'bc' }, b.cover), h('b', { class: lang === 'zh' ? 'cjk' : '' }, b.title), b.en ? h('span', { class: 'small' }, b.en) : null,
      b.focus ? h('span', { class: 'focus' }, b.focus) : null, S.books[b.id] ? h('span', { class: 'small' }, '✓ ' + (S.books[b.id] > 1 ? '×' + S.books[b.id] : '')) : null))));
  });
}
function readBook(id, page) {
  const b = BOOKS.find(x => x.id === id);
  const n = b.pages.length;
  const pg = b.pages[page];
  openPanel((b.lang === 'zh' ? '' : '') + b.title + '  ·  ' + (page + 1) + '/' + n, p => {
    const text = b.lang === 'zh' ? h('div', { class: 'bookt cjk', html: rubyHTML(pg.t) }) : h('div', { class: 'bookt' }, pg.t);
    S.bookHeard = S.bookHeard || {};
    const hk = id + ':' + page;
    p.append(h('div', { class: 'bookpage' }, h('div', { class: 'bookpic' }, pg.pic), text));
    p.append(h('div', { class: 'btns bookbtns' },
      h('button', { disabled: page === 0, onclick: () => readBook(id, page - 1) }, '◀'),
      h('button', { onclick: () => { if (S.bookHeard[hk] || spend(1, 'Book page read aloud')) { S.bookHeard[hk] = 1; save(); b.lang === 'zh' ? zh(pg.t) : en(pg.t); } } }, S.bookHeard[hk] ? '🔊' : '🔊 1🪙'),
      h('button', { class: 'go', onclick: () => page + 1 < n ? readBook(id, page + 1) : bookQuiz(b, 0, 0) }, page + 1 < n ? '▶' : 'Questions ▶')));
  });
}
function bookQuiz(b, i, right) {
  S.books = S.books || {};
  const first = !S.books[b.id];
  const reward = (ok, coins, what) => earn(first ? coins : Math.max(1, Math.floor(coins / 4)), what + ' (' + b.title + ')');
  if (i >= b.quiz.length) {
    S.books[b.id] = (S.books[b.id] || 0) + 1; save();
    const g = first ? earn(5, 'Finished book: ' + b.title) : 0;
    track(b.lang === 'zh' ? 'zh:book' : 'en:book', right === b.quiz.length, b.title);
    openPanel('📖 The end!', p => {
      p.append(h('p', {}, b.title + ': ' + right + ' of ' + b.quiz.length + ' right first time.' + (g ? ' +' + g + ' 🪙 for finishing.' : '')));
      p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => openLibrary(b.lang) }, '📖 Another book'), h('button', { onclick: () => readBook(b.id, 0) }, 'Read it again'), h('button', { onclick: closePanel }, 'Done')));
    });
    return;
  }
  const q = b.quiz[i];
  const next = ok => bookQuiz(b, i + 1, right + (ok ? 1 : 0));
  const back = h('button', { class: 'mini', onclick: () => readBook(b.id, 0) }, '📖 look back');
  if (q.type) TASKS.type({ title: '✏️ ' + b.title, ask: q.ask, a: q.type, coins: 6 }, reward, next);
  else TASKS.readpick({ title: '❓ ' + b.title, ask: q.ask, options: q.options, coins: 5, skill: b.lang === 'zh' ? 'zh:read' : 'en:read' }, reward, next);
  $('panelBody').append(h('p', { class: 'small' }, 'Forgot? ', h('button', { class: 'mini', onclick: () => peekBook(b, i, right) }, '📖 Look at the book again')));
}
function peekBook(b, i, right) {
  openPanel(b.title, p => {
    p.append(h('div', { class: 'peek' + (b.lang === 'zh' ? ' cjk' : '') }, ...b.pages.map(pg => h('div', {}, h('span', { class: 'pp' }, pg.pic), b.lang === 'zh' ? h('span', { html: rubyHTML(pg.t) }) : h('span', {}, pg.t)))));
    p.append(h('div', { class: 'btns' }, h('button', { class: 'go', onclick: () => bookQuiz(b, i, right) }, 'Back to the question')));
  });
}

/* ─────────── Wire into the page ─────────── */
$('homeBtn').onclick = continueStory;
// In the town, the case is still waiting: the button says who for.
function paintWaiting() {
  const c = S.story && S.story.cur, ep = c && (window.EPISODES || []).find(e => e.id === c.ep), sc = ep && ep.scenes[c.scene];
  const id = ((sc && sc.cast) || []).find(x => x !== 'bf' && x !== 'baron' && CAST[x]);
  const b = $('homeBtn'); b.innerHTML = '';
  b.append(portrait(id || 'cocoa'), h('span', {}, (id ? CAST[id].n : 'Captain Cocoa') + ' is waiting! ▸'));
}
$('bagBtn').onclick = () => openBag();
$('penBtn').onclick = () => setPen(!penOn);
