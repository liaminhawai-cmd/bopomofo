/* ============================================================================
   Butterfly's Big Adventures — the story player.
   Episodes are in ep*.js. Each is a set of scenes; each scene is some lines,
   then one thing that happens next:

     go: 'scene'                      — carry on
     choose: [{ t, go }]              — the reader picks (she has to read the choices)
     leads: { map, ask, list: [{ t, go, id, pin, who }], need, then, thenT, thenPin }  (on the map: see map.js)
     lines can also hold { map, to, ask } (fly there) and { use: 'item', ask } (get it out of the bag)
     and { record: 'alarm', who, ask } (she records a line; see myvoice.js)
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
  cocoa:  { n: 'Captain Cocoa', e: '🍫', c: '#e9d2bf', bio: 'A choc bar with a cape. Very brave, from under the shelf.' },
  pip:    { n: 'Detective Pip', e: '🐕', c: '#ead9c4', cls: 'sausage', bio: 'A sausage dog. His nose is very good. His ideas are not.' },
  goldie: { n: 'Goldie', e: '🦮', c: '#f6e3b0', cls: 'golden', bio: 'The happiest dog in Melbourne. HI!' },
  fifi:   { n: 'Fifi', e: '🐩', c: '#efe0f0', bio: 'A poodle with very big hair. Do NOT get it wet.' },
  tiny:   { n: 'Tiny', e: '🐕', c: '#f3e6d5', cls: 'small', bio: 'A very little dog. He is the boss.' },
  granny: { n: 'Granny Smith', e: '🍏', c: '#dff0c8', bio: 'A green apple. Hmph.' },
  mack:   { n: 'Mr Mack', e: '🧔🏻', c: '#e2e6ef', bio: 'He has a choc shop. Please do not touch the chocs.' },
  gaz:    { n: 'Gaz', e: '👨🏼‍🦲', c: '#f6edc5', bio: 'Drives a taxi. No worries.' },
  baron:  { n: 'Baron von Broccoli', e: '🥦', c: '#d4ecc8', bio: 'He wants to turn every choc into broccoli.' },
  ama:    { n: '外婆', zh: '外婆', e: '👵🏻', c: '#f8dfd0', bio: 'Butterfly\'s grandma in Taiwan. Her name is Anne. You are too thin.' },
  agong:  { n: '外公', zh: '外公', e: '👴🏻', c: '#e5e0f2', bio: 'Butterfly\'s grandpa in Taiwan. His name is Warren. He plays chess and then he... Zzzzz.' },
  bao:    { n: '包包', zh: '包包', e: '🥟', c: '#f4eee2', bio: 'A soup dumpling. He is NOT a bun.' },
  lin:    { n: '林阿姨', zh: '林阿姨', e: '👩🏻‍🍳', c: '#e3f1e3', bio: 'She makes bubble tea. She knows what you had last time.' },
  chen:   { n: '陳先生', zh: '陳先生', e: '🧑🏻‍💼', c: '#e0ecf6', bio: 'He works at the 7-Eleven. He sings. Sorry.' },
  chou:   { n: '周老闆', zh: '周老闆', e: '👨🏻‍🍳', c: '#f2e4d0', bio: 'He sells stinky tofu. What smell?' },
  yuki:   { n: 'Yuki', e: '👩🏻', c: '#f9e1ea', bio: 'She is on holiday from Japan. Wait! She needs a photo of that.' },
  kenji:  { n: 'Kenji', e: '👦🏻', c: '#e1eaf9', bio: 'Yuki\'s little brother. He likes bubble tea. He likes it a LOT.' },
  mochi:  { n: '麻糬', zh: '麻糬', e: '🐈', c: '#f1ece4', bio: 'The temple cat. 麻糬 knows.' }
};

/* ─────────── Backdrops ─────────── */
const BG = {
  shop:    { sky: '#fde9d9', ground: '#e8c9a8', where: 'Melbourne' },
  street:  { sky: '#d9ecfb', ground: '#c9d2bf', where: 'Melbourne' },
  park:    { sky: '#d6f0ff', ground: '#bfe3a5', where: 'Melbourne' },
  cheese:  { sky: '#fff3c8', ground: '#e9d79b', where: 'Melbourne' },
  taxi:    { sky: '#d9ecfb', ground: '#bbbbbb', where: 'Gaz\'s taxi, Melbourne' },
  airport: { sky: '#cfe6ff', ground: '#d9d9d9', where: 'The airport' },
  sky:     { sky: '#9fd0ff', ground: '#6fb3e8', where: 'Over the sea' },
  amahouse:{ sky: '#fff0e0', ground: '#d8b48e', where: '外婆\'s house, Taoyuan' },
  market:  { sky: '#fff4dc', ground: '#cfb79a', where: 'The morning market, Taoyuan' },
  temple:  { sky: '#ffe7c7', ground: '#c8a27a', where: 'The temple, Taoyuan' },
  mrt:     { sky: '#e6eef5', ground: '#9aa7b3', where: 'The MRT, Taipei' },
  night:   { sky: '#2e2a55', ground: '#4b3f62', where: 'The night market, Taipei', dark: true },
  seven:   { sky: '#eaf6ea', ground: '#d7dfd7', where: '7-Eleven, Taiwan' }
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
// A real recording behind a scene. It stops when the next scene starts.
let sceneSound = null;
function playSound(name) { soundOff(); const a = sceneSound = new Audio('audio/sounds/' + name + '.m4a'); a.volume = .55; a.play().catch(() => {}); }
function soundOff() { if (sceneSound) { sceneSound.pause(); sceneSound = null; } }
const SOUNDS = {
  // The rubbish truck: a real one in Taiwan, playing "The Maiden's Prayer".
  maiden: () => playSound('truck'),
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
   Each thing is given in the story and used in the story: a { use: 'id', ask } line
   asks for it, she finds it in the bag, and use() does its job there. Between chapters
   (nothing left to read) the things can be used freely.
   d: what it is. use(): start its activity. It counts once it has earned something. */
const ITEMS = {
  bag:      { e: '🎒', n: 'Butterfly\'s bag', d: 'Everything she finds goes in here.' },
  pen:      { e: '🖊️', n: 'The talking pen', d: 'It is from Captain Cocoa. Feed it a coin and it reads a word or a line.' },
  trans:    { e: '📟', n: '外公\'s old translator', d: 'Feed it coins and it flips a word into the other language.' },
  wallet:   { e: '🐷', n: 'A piggy bank', d: 'Mr Mack pays you for clues. The coins go in the slot.' },
  map:      { e: '🗺️', n: 'Mr Mack\'s map', d: 'Melbourne is on the front. Taiwan is on the back.', look: () => lookMap() },
  casebook: { e: '📒', n: 'Pip\'s case book', d: 'All the clues so far, and the words she knows.', look: () => notebook(), use: () => clueRecap() },
  journal:  { e: '📔', n: 'Butterfly\'s journal', d: 'She writes down all her adventures. Open it and you are in one again!', look: () => openJournal() },
  riddles:  { e: '🍏', n: 'Granny Smith\'s riddle book', d: 'One riddle a day. Do not skip to the end. Hmph.', use: () => appleTask() },
  library:  { e: '📚', n: 'Captain Cocoa\'s library books', d: 'Little books, in English and in Chinese. The bag is a bit heavy now.', use: () => openLibrary() },
  seed:     { e: '🥭', n: 'A mango seed', d: '外公\'s seed. It grows when it hears a new word.', use: () => treeTask(null) },
  phone:    { e: '📱', n: '外婆\'s old phone', d: 'Ring 外婆. Ring 外公, when he is awake. Ring the mango tree!', use: () => bagWant ? phoneTask() : ringWho() },
  tea:      { e: '🧋', n: 'A bubble tea card', d: 'Show it to 林阿姨 and get a free tea. Her number is on it. Ring her, and you can help with the orders.', use: () => teaTask() },
  torch:    { e: '🔦', n: 'Grandad\'s old torch', d: 'From Grandad in Bacchus Marsh. "Typhoons are dark," he said.', use: 'now' },
  sandwich: { e: '🥪', n: 'Ama\'s sandwich', d: 'It is a cheese one. If you eat it, she gives you two more.', use: 'now' }
};
/* What happens when she tries the wrong thing. It costs nothing: it is a joke, and the problem is still there.
   These fit anywhere. A { use } line can have better ones for its own problem in no: { map: '...' }. */
const FLOP = {
  map: 'The map says, "You are here." She knew that.',
  casebook: 'She writes it all down. Now it is a problem in a book.',
  journal: 'She writes, "Dear journal, I have a problem." The journal does not write back.',
  riddles: '"What is green and round?" says the riddle book. "Not NOW!" says Butterfly.',
  library: 'She reads a book. It is very good. But the problem is still there.',
  seed: 'She waits for the seed to help. It is a seed. It just sits there.',
  phone: 'She rings 外婆. 外婆 asks if she has eaten.',
  tea: 'She has a bubble tea. Now she has the same problem, and she needs a wee.',
  torch: 'Click! Now she can see the problem much better.',
  sandwich: 'She eats it. Yum! Now the problem has crumbs on it.',
  voice: 'She sings a little song. The problem does not like it.',
  stickers: 'She puts a sticker on the problem. It looks nice. It is still a problem.'
};
/* The story needs something from the bag:  { use: 'torch', ask: 'It is SO dark up here!', no: { map: '...' } }
   ask says what is wrong, never what to get or who gave it. She works out what helps, opens the bag and tries it.
   now: true = it does its job in the story straight away, with no game of its own. */
function useStep(l, then) {
  const at = S.story.cur, sceneId = cur.scene, t = $('talk'); t.innerHTML = '';
  const text = fillNames(l.ask), goal = fillNames(l.goal || 'Find something that can help.');
  const reader = (line, w) => { const b = h('button', { class: 'mini', onclick: () => { if (spend(CFG.readCost, 'Line read aloud')) penSays(line, w, false, 1); } }); penLabel(b, CFG.readCost); return b; };
  // What is wrong, and under it what to look for. The goal says what the thing must do, never what it is.
  const line = h('div', { class: 'line' }, text), aim = w => h('div', { class: 'line goalline' }, w);
  t.append(faceOf('bf'), h('div', { class: 'words' }, line, aim(goal), reader(line, text + ' ' + goal)));
  $('bagBtn').classList.add('askbag');
  let miss = 0;
  // The wrong thing: it falls out over the picture and something silly happens. Then she gets a hint, and after two the right thing glows.
  const flop = id => {
    miss++; closeBag(); const st = $('stage'), old = st.querySelector('.flop'); if (old) old.remove();
    const f = h('div', { class: 'flop noruby', 'aria-hidden': 'true' }, ITEMS[id].e); st.append(f); setTimeout(() => f.remove(), 2600); pop(300);
    const joke = fillNames((l.no || {})[id] || FLOP[id] || FLOP.map), said = h('div', { class: 'line caption' }, joke);
    bagWant.aim = goal + (l.hint ? ' ' + fillNames(l.hint) : ''); bagWant.glow = miss > 1;
    t.innerHTML = ''; t.append(faceOf('bf'), h('div', { class: 'words' }, said, aim(bagWant.aim), reader(said, joke + ' ' + bagWant.aim)));
  };
  bagWant = { id: l.use, flop, aim: goal, run: () => {
    const it = ITEMS[l.use], end = () => { mustDo = ''; bagWant = null; $('bagBtn').classList.remove('askbag'); then(); };
    closeBag(); track('en:bag', !miss, l.use);
    if (l.now || it.use === 'now') {
      if (l.use === 'torch') { document.body.classList.add('torchlit'); setTimeout(() => document.body.classList.remove('torchlit'), 1500); }
      return setTimeout(end, window.__fast ? 0 : 900);
    }
    const read = () => Object.values(S.books || {}).reduce((a, b) => a + b, 0), had = S.earned, books = read(), missed = misses; mustDo = 'use'; it.use();
    // One go is enough, right or wrong. (A book: to the end.)
    const did = () => l.use === 'library' ? read() > books : S.earned > had || misses > missed;
    const watch = setInterval(() => {
      const body = $('panelBody');
      if (!$('panel').classList.contains('hidden')) {   // done: one way on, back to the story
        if (!did() || body.querySelector('.backstory') || ['phone', 'casebook'].includes(l.use)) return;
        body.querySelectorAll('.btns').forEach(b => b.classList.add('hidden'));
        return body.append(h('div', { class: 'btns onward' }, h('button', { class: 'go big backstory', onclick: closePanel }, 'Next ▸')));
      }
      clearInterval(watch);
      if (S.story.cur === at && cur.scene === sceneId) end();
    }, window.__fast ? 40 : 250);
  } };
}
let bagWant = null;
/* The clues, in the order she finds them: [episode, scene, clue, picture words, section of the case book, its picture ('@baron' = that person)]. */
const CLUES = [['ep1', 'hub', 'He got the chocs. Next he wants the cheese.', null, 'what', '🍫🧀'], ['ep1', 'pip2', 'The robber is green.', null, 'who', '🟢'], ['ep1', 'granny2', 'He is bossy. He has a stalk.', null, 'who', '🫛'], ['ep1', 'tag', 'He is Baron von Broccoli.', null, 'who', '@baron'], ['ep1', 'tag2', 'He packed ten socks.', null, 'who', '🧦'],
  ['ep2', 'truck', 'He went to the night market.', null, 'where', '🏮'], ['ep3', 'tea2', 'He got ten green teas.', null, 'what', '🍵'], ['ep3', 'claw2', 'His sock smells very, very bad.', null, 'who', '🧦🤢'], ['ep4', 'diary2', 'The chocs are in the back of the van.', null, 'what', '🚐🍫'],
  ['ep4', 'end', 'He will fly back when the big storm comes.', { storm: '🌀' }, 'where', '🌀'], ['ep4', 'marsh3', 'Seeds fell out of his bag.', { seeds: '🌱', bag: '🎒' }, 'where', '🌱'], ['ep5', 'note2', 'His note is about trees.', { trees: '🌳' }, 'where', '🌳'], ['ep5', 'temple2', 'The cat saw a green thing on the hill.', { cat: '🐈', hill: '⛰️' }, 'where', '🐈⛰️']];
const clueList = () => CLUES.filter(([e, sc]) => epState(e).done || (S.seen && S.seen[e + ':' + sc]));
function clueRecap() {
  const last = clueList().slice(-4), pics = Object.assign({}, ...last.map(c => c[3] || {}));
  TASKS.readpick({ title: '📒 The clues', text: last.map(c => c[2]).join(' '), pics, why: 'That is all the clues!' }, (ok, n, what) => earn(n, what), closePanel);
}
// Planted in 外婆's pot (chapter 2), so it is not in the bag any more. 外婆 holds her phone up to it, and it grows when it hears a new word.
const planted = () => hasItem('phone');
function ringWho() {
  openPanel('📱 Who will I ring?', p => p.append(h('div', { class: 'helpgo' }, ...[['ama', () => phoneTask('ama'), '外婆'], ['agong', () => phoneTask('agong'), '外公'], ['🥭', () => treeTask(null), 'The mango tree']].map(([w, f, n]) => h('button', { 'data-ring': w, onclick: f }, CAST[w] ? faceOf(w) : h('div', { class: 'face emoji' }, w), h('span', {}, n)))), h('div', { class: 'small' }, '外婆 holds her phone up to the tree. It grows when it hears a new word.')));
}
// 外婆 or 外公 rings. They say something in Taiwanese; drag what it means into the box.
function phoneTask(ring) {
  const who = ring ? ring : Math.random() < .5 ? 'ama' : 'agong', all = C.hokkien.filter(p => p.who === who), ph = all[Math.floor(Math.random() * all.length)];
  TASKS.listen({ title: '📱 ' + CAST[who].n + ' is on the phone', lang: 'hok', say: ph.id, options: [ph, ...shuffle(all.filter(x => x !== ph)).slice(0, 2)].map(x => ({ ok: x === ph, e: x.pick, label: x.en })) }, (ok, n, what) => earn(n, what), closePanel);
}
function hasItem(id) { return !!(S.items && S.items[id]); }
// Saves from before items existed: hand over what earlier chapters gave.
function catchUpItems() {
  if (S.names && S.names.fish === '眨眨') S.names.fish = '嘟嘟';   // the fish's old name
  S.items = S.items || {};
  S.items.bag = S.items.bag || today();   // her own bag: always there
  (window.EPISODES || []).forEach(e => {
    if (!epState(e.id).done) return;
    S.items.journal = S.items.journal || today();
    Object.values(e.scenes).forEach(sc => (sc.lines || []).forEach(l => { if (l && l.give) S.items[l.give] = S.items[l.give] || today(); }));
  });
  delete S.items.apron;   // the old helping gloves: now she flies to people on the map (people.js)
  const at = S.story && S.story.cur; if (at && at.ep === 'ep1' && ['call', 'pack'].includes(at.scene)) S.items.trans = S.items.trans || today();   // saves from before the translator
  save();
}
function openWallet() {
  openPanel('🐷 Your piggy bank', body => {
    body.append(
      h('div', { class: 'idcard' },
        h('img', { src: 'butterfly.jpg' }),
        h('div', {}, h('div', { class: 'small' }, 'DETECTIVE ID'), h('b', {}, 'Butterfly'),
          h('div', {}, 'Lives in: Melbourne 🇦🇺 and Taoyuan 🇹🇼'), h('div', {}, 'Talks: English, 中文, a bit of 台語'))),
      h('div', { class: 'cash' }, h('div', { class: 'bigpig', html: PIG_ART }), h('div', {}, h('b', { class: 'big' }, S.coins + ' 🪙')), h('div', {}, '= ' + cents(S.coins) + ' in real money'), h('div', { class: 'small' }, '10 coins = 1 cent. Ask a grown-up to cash it in.')),
      jobList(), ticketBox());
  });
}

/* ─────────── The story ───────────
   The episode files are chapters. Most follow straight on. A chapter with at: { map, pin, who } waits on the map for her (free.js),
   next to the short adventures (shorts.js). needs: what has to be done first, or a test (if not given: the chapter before).
   Chapters 1 to 5 are one story, in order. Then 6 (7, 8), 9 (10) and 11 start in different places, in any order. 12 opens after any three of those six. */
const isDone = id => !!((S.story.eps || {})[id] || {}).done;
function openStories() {
  const all = window.EPISODES || [];
  return all.filter((e, i) => !isDone(e.id) && (typeof e.needs === 'function' ? e.needs() : e.needs ? e.needs.every(isDone) : !i || isDone(all[i - 1].id)));
}
function continueStory() {
  inBook();
  S.story = S.story || { eps: {}, cur: null };
  if (S.story.cur && window.EPISODES.some(e => e.id === S.story.cur.ep)) return startEpisode(S.story.cur.ep, false);
  const open = openStories(), next = open.find(e => !e.at);
  if (next) return startEpisode(next.id, true);
  if (open.length) return freeTown();
  showHome();
}
// Only seen when every chapter is read: Butterfly waits for the next one.
function showHome() {
  S.place = null; S.mode = 'home'; save(); paintTop();
  const st = $('stage'); st.innerHTML = ''; st.className = 'home';
  st.style.removeProperty('--bg');
  // Things to do, not things to look for: one tap starts each one.
  const todo = [['library', '📚', 'Read a book'], ['seed', '🥭', 'Ring the mango tree'], ['riddles', '🍏', 'Do a riddle'], ['phone', '📱', 'Ring 外婆'], ['tea', '🧋', 'Order a bubble tea'], ['casebook', '📒', 'Look at the case book']].filter(x => hasItem(x[0]));
  if (peopleJobs().length) todo.push(['people', '🗺️', 'Open the map']);
  st.append(h('div', { class: 'todo' }, ...todo.map(([id, e, t]) => h('button', { class: 'todocard', onclick: () => id === 'people' ? seePeople(showHome) : id === 'casebook' ? notebook() : id === 'phone' ? phoneTask('ama') : ITEMS[id].use() }, h('span', { class: 'ie' }, e), h('b', {}, t)))));
  say(BF, 'I need a nap! What will YOU do?');
}

/* ─────────── Playing ─────────── */
// Scenes that are gone, for a save that stopped in one.
const MOVED = { 'ep4:van2': 'van', 'ep5:ask': 'flyup', 'ep6:sing': 'sandwich', 'ep11:gate': 'gate2' };
function startEpisode(id, fresh) {
  EP = window.EPISODES.find(e => e.id === id);
  const es = epState(id);
  if (fresh || !S.story.cur || S.story.cur.ep !== id) S.story.cur = { ep: id, scene: EP.start, line: 0, flags: {}, count: {}, leads: {} };
  cur = S.story.cur; S.mode = 'story';
  if (!EP.scenes[cur.scene]) { cur.scene = MOVED[id + ':' + cur.scene] || EP.start; cur.line = 0; }
  save();
  paintTop();
  // The line she was on comes again (cur.line counts it as said). The first line after a flight: do not fly again.
  const again = cur.line - 1, flown = cur.line === 1 && EP.scenes[cur.scene].travel; playScene(cur.scene, flown ? 1 : Math.max(0, again), flown);
}
function sceneOf(id) { const s = EP.scenes[id]; if (!s) throw new Error('No scene ' + id); return s; }

function paintBackdrop(sc, st = $('stage')) {   // st: or the flashback picture (remember.js)
  const bg = BG[sc.bg] || BG.street;
  st.innerHTML = ''; st.className = (st.id ? '' : 'memstage ') + 'story' + (bg.dark ? ' dark' : '') + (sc.bg === 'cabinstorm' ? ' bumpy' : '');
  st.style.setProperty('--sky', bg.sky); st.style.setProperty('--ground', bg.ground);
  GOODS = sc.goods || ''; LIFE_MORE = sc.life || ''; st.classList.toggle('stocked', !!sc.stock);
  const cast = h('div', { class: 'castrow' });
  [...new Set([...(sc.cast || []), ...comers(sc)])].forEach(id => cast.append(avatar(id)));
  if (sc.ride) rideCar(sc.ride, cast);
  st.append(sc.ride ? rideRoad(sc.ride.road) : scenery(sc.bg, bg), h('div', { class: 'where' }, bg.where), cast);
  // A sign the joke is about. It hangs in the corner, or somebody holds it up, so it shows on any shape of screen.
  if (bg.sign) { const who = bg.sign.by && cast.querySelector('[data-id=' + bg.sign.by + ']'), el = h('span', { class: 'stagesign noruby ' + (bg.sign.cls || '') + (who ? ' held' : ''), 'aria-hidden': 'true' }, bg.sign.t); (who || st).append(el); }
}
function avatar(id, small) {
  const c = CAST[id] || { n: id, e: '❓' };
  return h('button', { class: 'av' + (small ? ' small' : ''), 'data-id': id, style: '--c:' + (c.c || '#eee'), onclick: async e => { const el = e.currentTarget; if (id === 'bf') sayTap(el); else if (!await sayReal(id, el)) bio(id); } },
    figure(id) || h('span', { class: 'ae ' + (c.cls || '') }, c.e),
    h('span', { class: 'an' }, c.n));
}
function faceOf(id) { const c = CAST[id] || {}; return portrait(id, 'face') || h('div', { class: 'face emoji ' + (c.cls || ''), style: 'background:' + (c.c || '#eee') }, c.e); }
// Tap Grandad or Ama: the card about them. Tap again: they say the last thing they said here, in their own voice.
// Only something from this scene that she has already heard. A line from somewhere else makes no sense.
async function sayReal(id, el) {
  if (!cur || !EP || !REAL[id]) return false;
  const said = (sceneOf(cur.scene).lines || []).slice(0, cur.line).filter(l => Array.isArray(l) && l[0] === id).map(l => id === 'bao' && l[1] && l[1].zh ? { id: baoClip(l[1].zh), t: l[1].zh } : realLine(id, typeof l[1] === 'string' ? fillNames(l[1]) : l[1] && l[1].es || '')).filter(x => x && x.id).pop();
  if (!said || !document.querySelector('.biocard[data-id="' + id + '"]')) return false;
  const k = said.id.slice(id.length + 1), old = document.querySelector('.saybub'), bub = h('div', { class: 'saybub' }, said.t || REAL[id][k]); if (old) old.remove();
  const card = document.querySelector('.biocard'); if (card) card.remove();
  el.append(bub); const gone = () => setTimeout(() => bub.remove(), 500);
  if (await playClip(id + '-' + k, gone)) return true;
  bub.remove(); return false;
}
// Somebody under a cloth: nobody knows yet who it is, so no card, name or sticker may say it.
const hidden = el => !!el && /(^| )sack\b/.test(el.dataset.look || '');
function bio(id) {
  const who = hidden(castAv(id)), c = who ? { n: '???', bio: 'Who could this be?' } : CAST[id]; if (!c || !c.bio) return;
  const st = $('stage'), was = st.querySelector('.biocard'); if (was) { was.remove(); if (was.dataset.id === id) return; }
  const work = !who && jobsOf(id).length;   // somebody with jobs: and she is at their place: she can ask (people.js)
  const card = h('div', { class: 'biocard', role: 'button', 'data-id': id, onclick: () => card.remove() }, who ? h('div', { class: 'face emoji noruby' }, '❓') : faceOf(id), h('span', {}, h('b', {}, c.n), h('span', { class: 'biot' }, c.bio), work ? h('button', { class: 'jobask', onclick: e => { e.stopPropagation(); card.remove(); askJobs(id); } }, '🪙 Ask for some pocket money') : null));
  st.append(card); setTimeout(() => card.remove(), work ? 12000 : 7000);
}

/* ---------- The picture keeps up with the words ----------
   A line can end with what changes in the scene:
     ['_', 'Zoom! He is gone.', { out: ['baron'] }]        he leaves (up: true: he flies off)
     ['bf', 'Hi!', { in: ['bf'] }]                          someone comes in (not there before)
     ['_', 'She rings 外婆.', { call: 'ama' }]              a phone with her on it, until { call: '' }. It rings until she taps it, or ▸
     ['_', 'Knock, knock!', { hot: [547, 250], snd: 'knock' }]   a thing in the picture she can tap instead of ▸ (touch.js)
     ['_', '...', { look: { baron: 'scooter fishball' } }]  how someone looks now ('' = as normal)
     ['mack', 'My chocs!', { mood: 'shocked' }]              a face, for this line only: shocked, cross, laugh or scared.
                                                            mood: { baron: 'cross', bf: 'laugh' } for other people
     ['_', '...', { act: 'clawsock' }]                       something moves in the picture, for this line only (ACTS in scenery.js)
     ['_', '...', { dark: true }]                            the picture goes dark, until { dark: false }. 'dusk' is not so dark
     ['mack', '...', { bare: true }]                         the things on the shelf are gone (a scene can start so: bare: true)
   A scene can start with look, mood or dark too. Looks are in LOOKS (cast-art.js). */
const lineFx = sc => (sc.lines || []).map(l => Array.isArray(l) && l[2] || {});
// Not there at the start: anyone who comes in before they have gone out.
const comers = sc => { const seen = {}; lineFx(sc).forEach(f => { (f.in || []).forEach(x => { seen[x] = seen[x] || 'in'; }); (f.out || []).forEach(x => { seen[x] = seen[x] || 'out'; }); }); return Object.keys(seen).filter(x => seen[x] === 'in'); };
function stageAt(sc) {
  const away = new Set(comers(sc)), look = Object.assign({}, EP.wear, sc.look); let up = false;
  let call = '', dark = sc.dark || false, bare = !!sc.bare, go = sc.ride && (sc.ride.parked ? 'stop' : 'go');
  lineFx(sc).slice(0, cur.line).forEach(f => { if (f.call !== undefined) call = f.call; if (f.dark !== undefined) dark = f.dark; if (f.bare) bare = true; if (f.go) go = f.go; (f.in || []).forEach(x => away.delete(x)); (f.out || []).forEach(x => { away.add(x); up = !!f.up; }); Object.assign(look, f.look); });
  // The face for the line on screen now.
  const l = (sc.lines || [])[cur.line - 1], f = Array.isArray(l) && l[2] || {}, m = f.mood || sc.mood || {}, mood = typeof m === 'string' ? { [l[0]]: m } : m;
  Object.keys(mood).forEach(id => { look[id] = ((look[id] || '') + ' ' + mood[id]).trim(); });
  return { away, look, up, call, dark, bare, go, act: f.act !== undefined ? f.act : sc.act };
}
// A phone call: a big phone on the picture with the other person on its screen. It rings when it starts.
function onPhone(id, quiet) {
  const st = $('stage'), was = st.querySelector('.phonecall'); $('talk').dataset.call = id || '';
  if (was && was.dataset.id === id) return; if (was) was.remove(); if (!id) return;
  st.append(h('div', { class: 'phonecall noruby', role: 'button', 'data-id': id },
    h('div', { class: 'phonetop' }, '📞 On the phone'), faceOf(id), h('b', { class: 'cjk', html: rubyHTML(CAST[id].n) })));
  if (!quiet && !window.__fast) tune([76, 79, 76, 79, 76, 79, 0, 0, 76, 79, 76, 79, 76, 79], .07);
}
function stageNow(sc, quiet) {
  const now = stageAt(sc); onPhone(now.call, quiet); $('stage').classList.toggle('dim', !!now.dark); $('stage').classList.toggle('bare', now.bare); $('stage').classList.toggle('dusk', now.dark === 'dusk'); if (now.act) document.querySelectorAll('#stage .av.aloft, #stage .av[style*="left"]').forEach(flitHome); stageAct(now.act); if (sc.ride) rideAt(now.go, quiet);
  document.querySelectorAll('#stage .castrow .av').forEach(a => {
    const id = a.dataset.id, was = a.classList.contains('away'), is = now.away.has(id), own = (ACTS[now.act] || {}).brings === id;   // own: the act moves this one itself
    if (was !== is && !quiet && !window.__fast && !own) {
      if (is) { const g = a.cloneNode(true); a.classList.add('away'); const b = a.parentNode; a.after(g); g.animate(now.up ? [{}, { transform: 'translate(40cqw, -90cqh) rotate(200deg)' }] : [{}, { transform: 'translateX(-3cqw)', offset: .25 }, { transform: 'translateX(110cqw)' }], { duration: now.up ? 1700 : 900, easing: 'ease-in' }).onfinish = () => g.remove(); }
      else { a.classList.remove('away'); a.animate([{ transform: 'translateX(60cqw)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.2,1.2,.5,1)' }); }
    } else a.classList.toggle('away', is);
    wear(a, now.look[id]); if (is || !canFlit(a)) flitHome(a);
    a.querySelector('.an').textContent = /^sack\b/.test(now.look[id] || '') ? '???' : CAST[id].n;
  });
}
function wear(box, look) {
  look = look || ''; if ((box.dataset.look || '') === look) return;
  box.dataset.look = look;
  const svg = box.querySelector('svg'); if (!svg) return;
  svg.querySelectorAll('.look').forEach(g => g.remove()); box.classList.remove('moody');
  look.split(' ').forEach(k => MOODS[k] ? putMood(box, svg, k) : LOOKS[k] && svg.insertAdjacentHTML('beforeend', '<g class="look">' + LOOKS[k] + '</g>'));
}

// In the journal, in a scene she has been in before: its small jobs do not pay again. (A way she did not go the first time does pay, and so does a sticker she missed.)
const oldNews = () => !!(S.book && cur && S.book.fresh !== cur.scene);
function playScene(id, from, flown) {
  // The town in Spain (walk.js) is kept only while she is in it. In any other scene of that story, or if she starts it again, it is new: gate shut, no key.
  if (!S.book && S.walk && EP && Object.values(EP.scenes).some(x => x.task && x.task.kind === 'walk') && ((EP.scenes[id] || {}).task || {}).kind !== 'walk') delete S.walk;
  const sc = sceneOf(id);
  mustDo = ''; if (cur.did && cur.did[0] !== id) delete cur.did;
  bagWant = null; $('bagBtn').classList.remove('askbag'); myStop();
  if (S.book && !from) S.book.fresh = (S.seen || {})[EP.id + ':' + id] ? '' : id;
  cur.scene = id; cur.line = flown ? 0 : from || 0; (S.seen = S.seen || {})[EP.id + ':' + id] = 1; save();
  if (sc.flag) G.flag(sc.flag);
  if (sc.set) { S.names = Object.assign(S.names || {}, sc.set); save(); }
  if (sc.count) { cur.count[sc.count] = (cur.count[sc.count] || 0) + 1; }
  soundOff(); if (sc.sound && SOUNDS[sc.sound]) SOUNDS[sc.sound]();
  const old = grabStage(), before = shown, me = cur, n = ++passN; shown = { ep: EP.id, id, bg: sc.bg, book: !!S.book, was: before && (before.bg === sc.bg ? before.was : before.bg), back: !!before && before.ep === EP.id && before.was === sc.bg && before.bg !== sc.bg };
  if (sc.at && !from) setAt(...sc.at);
  paintBackdrop(sc);
  stageNow(sc, true);
  passOn(old, sc, before, from, () => cur === me && cur.scene === id && passN === n, () => sceneStarts(sc, from));   // how we get from the old picture to this one (trip.js)
}
// Off the map and into the picture.
function arrive(sc) { const old = grabStage(), l = (sc.lines || [])[cur.line]; if (old && !l && sc.go) return; paintBackdrop(sc); stageNow(sc, true); if (old) { if (l && l.later) leaving = old; else melt(old); } }
function sceneStarts(sc, from) {
  // A flight: first the ticket (airport.js), then the world map. Only when the scene starts, not on a reload mid-scene.
  if (sc.ticket && !from) {
    $('talk').innerHTML = ''; const me = cur, way = ROUTE_FROM[sc.travel || sc.ticket.to];
    return goAbroad(Object.assign({}, sc.ticket, { from: sc.ticket.from || way, fly: !!sc.travel }), stageAt(sc).look.bf).then(air => { if (cur !== me) return; if (sc.travel) delete cur.air; else cur.air = air; save(); nextLine(); });
  }
  if (sc.travel && !from && cur.air && ROUTE_FROM[sc.travel]) { $('talk').innerHTML = ''; const me = cur, a = cur.air; delete cur.air; return hop(a, { tw: 'tw', au: 'au', cn: 'cn', home: 'tw' }[sc.travel]).then(() => { if (cur === me) nextLine(); }); }
  if (sc.travel && !from) { $('talk').innerHTML = ''; const me = cur; return flyTo(sc.travel).then(() => { if (cur === me) nextLine(); }); }   // unless she shut the book in the air
  if (sc.trip && !from && !window.__fast) { const me = cur, was = cur.scene, n = passN, on = () => { if (cur !== me || cur.scene !== was || passN !== n) return; arrive(sc); nextLine(); }; soundOff(); return tripOn(sc.trip).then(on); }   // along the road first (trip.js)
  nextLine();
}
function nextLine() {
  const sc = sceneOf(cur.scene);
  const lines = sc.lines || [];
  while (cur.line < lines.length) {
    let l = lines[cur.line];
    if (typeof l === 'function') l = l(G);
    if (l && l.flag) { G.flag(l.flag); cur.line++; continue; }
    if (l && l.pick) { cur.line++; save(); if (S.book && S.names && S.names[l.pick]) continue; return pickLine(l); }   // in the journal it has its name already
    if (l && l.map && l.to) return mapStep(l, () => { cur.line++; save(); arrive(sc); nextLine(); });
    if (l && l.later) { cur.line++; save(); const old = leaving || grabStage(), me = cur, n = passN; leaving = null; if (!old) continue; paintBackdrop(sc); if (Array.isArray(lines[cur.line])) { cur.line++; stageNow(sc, true); cur.line--; } else stageNow(sc, true); return skyPass(old, l.later).then(() => { if (cur === me && passN === n) nextLine(); }); }
    if (l && l.use) { if (!hasItem(l.use)) { cur.line++; continue; } return useStep(l, () => { cur.line++; save(); nextLine(); }); }
    if (l && l[2] && l[2].ifMine && !(S.myVoice || {})[l[2].ifMine]) { cur.line++; continue; }   // only makes sense if she recorded it
    if (l && l.tap) return tapStep(l, () => { cur.line++; save(); nextLine(); });
    if (l && l.catch) { if (!window.speechSynthesis) { cur.line++; showLine([l.who, HAN.test(l.catch) ? { zh: l.catch } : l.catch]); return; } return catchStep(l, () => { cur.line++; save(); nextLine(); }); }
    // Before the first line in Taiwanese: what Butterfly says when she does not understand, in Zoe's voice.
    if (l && l[1] && l[1].hok && mayAsk('huh')) return recordStep({ record: 'huh', who: 'bf', ask: 'Sometimes 外婆 and 外公 speak Taiwanese. I do not get it! Then I say this. Will you say it for me?' }, () => { save(); nextLine(); });
    if (l && l.record) {
      if (S.book && !(S.myVoice || {})[l.record]) { cur.line++; continue; }
      if ((S.myVoice || {})[l.record]) { const had = hadIt(l, lines[cur.line + 1]); cur.line++; save(); if (!had) continue; return showLine(had); }
      return recordStep(l, () => { cur.line++; save(); nextLine(); });
    }
    if (l && l[2] && l[2].lacks && hasItem(l[2].lacks)) { cur.line++; continue; }   // only if she did not get it before
    if (l && l.give) { cur.line++; save(); if (hasItem(l.give)) continue; return giveItem(l.give, nextLine); }
    if (!l) { cur.line++; continue; }
    const ask = askSaying(l);   // the first time she says it, she says it out loud
    if (ask) return recordStep(ask, () => { save(); nextLine(); });
    cur.line++; save();
    showLine(l);
    return;
  }
  afterScene(sc);
}
/* Something she does herself, with one tap:  { tap: 'agong', how: 'poke', ask: 'Tap 外公 to poke him.' }
   The one to tap wiggles. how: 'poke' or 'shake' (game.css: .did-poke, .did-shake). No score, no wrong answer. */
function tapStep(l, then) {
  const t = $('talk'), el = document.querySelector('#stage .castrow .av[data-id="' + l.tap + '"]'); if (!el) return then();
  document.querySelectorAll('.av').forEach(a => a.classList.remove('talking')); stageNow(sceneOf(cur.scene));
  const text = fillNames(l.ask), line = h('div', { class: 'line caption' }, text), pen = h('button', { class: 'mini', onclick: () => { if (spend(CFG.readCost, 'Line read aloud')) penSays(line, text, false, 1); } }); penLabel(pen, CFG.readCost);
  const next = h('button', { class: 'go nextb', onclick: () => { next.disabled = true; go(); } }, '▸');
  t.innerHTML = ''; t.append(h('div', { class: 'face' }, ''), h('div', { class: 'words' }, line, pen), h('div', { class: 'btns' }, next)); placeTail('_'); clearHot(); flitHome(el); readWait(next, text);
  el.classList.add('tapme'); let done = false;
  const go = e => {
    if (e) { e.stopImmediatePropagation(); e.preventDefault(); } if (done) return; done = true;
    el.classList.remove('tapme'); el.classList.add('did-' + l.how); (l.how === 'shake' ? [380, 520, 420, 600, 460, 660] : [240, 700]).forEach((f, i) => setTimeout(() => pop(f), window.__fast ? 0 : i * 130));
    setTimeout(() => { el.removeEventListener('click', go, true); el.classList.remove('did-' + l.how); then(); }, window.__fast ? 0 : l.how === 'shake' ? 1300 : 800);
  };
  el.addEventListener('click', go, true); window.__tap = go;
}
// Does 外婆 tease this time? The first time yes, then half the time, but never the same three times in a row.
function teaseNow(key = 'teases') {
  const last = S.story[key] = S.story[key] || [], yes = !last.length || (last.length > 1 && last[0] === last[1] ? !last[0] : Math.random() < .5);
  S.story[key] = [last[last.length - 1], yes].filter(x => x !== undefined); save(); return yes;
}
/* The talker says it all, there is a little gap, and only then somebody else talks (then). For two people talking in one line.
   Butterfly gets a speech bubble, and Zoe's own voice if she has recorded it. host: stop if this is gone. back: who talks after her.
   Tablets and some computers start talking late or say too soon that they have stopped, so it waits for the end, for silence, and for as long as the words need.
   It never waits more than 8 seconds, in case there is no voice. */
function sayLine(host, back, text, isZh, gap, then) {
  const by = talker, wait = (ms, f) => setTimeout(() => { if (host.isConnected) f(); }, window.__fast ? 0 : ms), light = id => document.querySelectorAll('#stage .castrow .av').forEach(a => a.classList.toggle('talking', a.dataset.id === id));
  const av = by === 'bf' && document.querySelector('#stage .castrow .av[data-id="bf"]'), was = document.querySelector('.saybub'); if (was) was.remove();
  const bub = av && h('div', { class: 'saybub' + (isZh ? ' cjk' : '') }, text); if (bub) { av.append(bub); light('bf'); }
  let went = false; const go = () => { if (went) return; went = true; if (bub) { bub.remove(); light(back); } if (host.isConnected) then(); };
  if (window.__fast) { (isZh ? zh : en)(text); return wait(0, go); }
  const machine = again => {
    const t0 = Date.now(), need = 700 + text.length * (isZh ? 300 : 70), S0 = window.speechSynthesis; let over = false; talker = by;
    speak(text, isZh ? 'zh-TW' : 'en-AU', isZh ? 0.8 : 0.85, null, () => {
      if (over) return; over = true;
      if (Date.now() - t0 < 250 && !again) return wait(300, () => machine(true));   // it never got to say it
      const calm = () => S0 && (S0.speaking || S0.pending) ? wait(150, calm) : wait(gap, go);
      wait(need - (Date.now() - t0), calm);
    });
  };
  const hers = by === 'bf' && sayingIn(isZh ? { zh: text } : text), id = hers && hers.whole && (S.myVoice || {})[hers.id] && hers.id;
  if (id) myDB.get(id).then(b => b ? myPlay(b, 1, () => wait(gap, go)) : machine()); else machine();
  wait(8000 + gap, go);
}
let esAfter = false;
function showLine(l, again) {
  const who = l[0], what = fillNames(l[1]), own = who === 'bf' && lineIn(what), mine = l[2] && l[2].play || own && (S.myVoice || {})[own] && own; myStop(); talker = who; REC.lines++;
  const c = CAST[who] || CAST._;
  document.querySelectorAll('.av').forEach(a => a.classList.toggle('talking', a.dataset.id === who));
  if (!again) keepMemory(who, what);   // again: the same line in English, already in what she remembers
  stageNow(sceneOf(cur.scene)); clearHot();
  // Something to do in the picture (touch.js): ▸ does it, and so does tapping it.
  const hot = again ? null : hotOf(l); let gone1 = false; if (hot && hot.phone) ringing(hot.el, hot.f.dial);
  const goOn = () => { if (!hot) return nextLine(); if (gone1) return; gone1 = true; next.disabled = true; doHot(hot, () => { if (next.isConnected) nextLine(); }); };
  const t = $('talk'); t.innerHTML = '';
  // A line with a real voice: they say it by themselves if it is hard to read or funny (playsItself in voices.js). Else she reads it first, and ▸ plays it.
  const bao = who === 'bao' && what.zh && baoClip(what.zh), real = bao ? { id: bao } : typeof what === 'string' && realLine(who, what); let heardIt = !real, saying = false, goAfter = null;
  const sayReal1 = async () => {
    const av = document.querySelector('#stage .av[data-id="' + who + '"]'), els = [av, lineEl].filter(Boolean), off = () => { els.forEach(e => e.classList.remove('aloud')); saying = false; if (goAfter) goAfter(); }; els.forEach(e => e.classList.add('aloud'));
    saying = true; const ok = await playClip(real.id, off); if (!ok) off(); return ok;
  };
  const next = h('button', { class: 'go nextb', onclick: () => {
    // ▸ while they are still talking: they finish first. A second tap goes on at once.
    if (saying && !VOX.paused && !goAfter && !window.__fast) { heardIt = true; const f = () => { if (next.isConnected) goOn(); }; goAfter = () => setTimeout(f, 200); setTimeout(f, 4000); return; }
    if (heardIt || window.__fast) { heardIt = true; if (real) { goAfter = null; stopVox(); } return goOn(); }
    heardIt = true; let gone = false; const go = () => { if (!gone && next.isConnected) { gone = true; goOn(); } }, av = document.querySelector('#stage .av[data-id="' + who + '"]');
    if (penStop) penStop(); if (av) av.classList.add('aloud'); lineEl.classList.add('aloud');
    playClip(real.id, () => setTimeout(go, 250)).then(ok => { if (!ok) go(); }); setTimeout(go, 6000);
  } }, '▸');
  const body = h('div', { class: 'words' });
  if (who !== '_') body.append(h('div', { class: 'who' }, c.n));
  let lineEl = null, speakBtn = null;
  if (typeof what === 'string') {
    body.append(lineEl = h('div', { class: 'line' + (who === '_' ? ' caption' : '') }, what));
    const paid = (S.story.heard = S.story.heard || {});
    const key = EP.id + ':' + what.slice(0, 40);
    body.append(speakBtn = h('button', { class: 'mini', onclick: () => { if (paid[key] || spend(CFG.readCost, 'Story line read aloud')) { const from = paid[key] ? 0 : 1; paid[key] = 1; save(); setTimeout(() => penLabel(speakBtn), from && !window.__fast ? COIN_MS : 0); penSays(lineEl, what, false, from); heardIt = true; } } }));
    penLabel(speakBtn, paid[key] ? 0 : CFG.readCost);
    // A real voice is never paid for: 🔊 plays it, as often as she likes. The pen only stays if the recording is not the whole line.
    if (real) {
      const again = h('button', { class: 'mini voiced', 'aria-label': 'Hear it again', onclick: () => { heardIt = true; if (penStop) penStop(); sayReal1(); } }, '🔊');
      if (!real.from && real.rest >= what.length) { speakBtn.replaceWith(again); speakBtn = again; } else speakBtn.before(again);
    }
  } else if (what.zh) {
    // Read it first. Hearing it (3 coins) or seeing the English (5 coins) is paid once per line.
    lineEl = h('span', {}, what.zh);
    const paid = (S.story.heard = S.story.heard || {}), key = EP.id + ':' + what.zh;
    const meaning = h('div', { class: 'line small hidden' }, what.en || '');
    const buy = (k, fn) => () => { if (paid[k] || (k.startsWith('en:') ? spend(CFG.meaningCost, 'English meaning') : spend(CFG.readCost, 'Chinese line read aloud'))) { paid[k] = 1; save(); fn(); } };
    const hear = h('button', { class: 'mini', onclick: () => { const cost = paid[key] ? 0 : 1; buy(key, () => { setTimeout(() => penLabel(hear), cost && !window.__fast ? COIN_MS : 0); penSays(lineEl, what.zh, true, cost); })(); } });
    penLabel(hear, paid[key] ? 0 : CFG.readCost);
    const hint = what.en ? h('button', { class: 'mini', onclick: buy('en:' + key, () => { meaning.classList.remove('hidden'); hint.remove(); }) }, '💡 English ', coinSlot(CFG.meaningCost)) : null;
    if (paid['en:' + key]) { meaning.classList.remove('hidden'); }
    body.append(h('div', { class: 'line zhbig cjk' }, lineEl), h('div', { class: 'linebtns' }, hear, paid['en:' + key] ? null : hint), meaning);
    speakBtn = hear;
    if (real) { speakBtn = h('button', { class: 'mini voiced', 'aria-label': 'Hear it again', onclick: () => { heardIt = true; if (penStop) penStop(); sayReal1(); } }, '🔊'); hear.replaceWith(speakBtn); }
  } else if (what.hok) {
    // Taiwanese: the grandparents' recording. No skipping: she says 聽不懂 or she
    // answers. After 聽不懂, 外公 just says it in Mandarin. 外婆 gives a long look, teases about half the time
    // (teaseNow), then says it in Mandarin. Then she can answer. { to: 'ma' } = they are talking to somebody else: no tease, or it sounds like it is for
    // that person. The tease stays up: it must not come and go while nobody is looking.
    const ph = C.hokkien.find(p => p.id === what.hok), wait = (ms, f) => setTimeout(() => { if (row.isConnected) f(); }, window.__fast ? 0 : ms);
    const sayOut = (...a) => sayLine(row, who, ...a);
    const roman = ph ? ph.say.replace(/\s*\(.*\)\s*$/, '') : '';
    const zhEl = h('div', { class: 'line cjk hidden' }, ph && ph.zh || '');
    const tease = h('div', { class: 'line cjk hidden tease' }, '「' + HOK_EXTRA[0].zh + '」', h('button', { class: 'mini', onclick: async () => { if (!await playClip(HOK_EXTRA[0].id)) zh(HOK_EXTRA[0].zh); } }, '🔊')), look = h('div', { class: 'typing hidden' }, '•••');
    // Her answer: written for this line, or Butterfly's next line, or one that fits the phrase.
    const after = (sceneOf(cur.scene).lines || [])[cur.line], nextIsMine = !what.re && after && after[0] === 'bf' && after[1].zh;
    const re = what.re || (nextIsMine ? fillNames(after[1]).zh : HOK_REPLY[what.hok] || '好！'), reZh = CJK.test(re) && !/[a-z]{3}/.test(re);
    const answer = h('button', { class: 'choice hokbtn go hidden' + (reZh ? ' cjk' : ''), onclick: () => {
      row.querySelectorAll('button').forEach(b => b.disabled = true);
      if (nextIsMine) return nextLine();
      const s = sayingIn(reZh ? { zh: re } : re), say = () => { talker = 'bf'; sayOut(re, reZh, 300, nextLine); };
      if (s && mayAsk(s.id)) return recordStep(askFor(s.id), nextLine);   // her first time saying it
      say();
    } }, re);
    const huh = h('button', { class: 'choice hokbtn cjk hidden', onclick: () => {
      huh.remove(); again.disabled = true; answer.classList.add('hidden');
      const mandarin = () => { again.disabled = false; tease.querySelector('button').classList.remove('hidden'); zhEl.classList.remove('hidden'); talker = who; const ready = () => answer.classList.remove('hidden'); if (ph && ph.zh) sayOut(ph.zh, true, 200, ready); else ready(); };
      const tooHard = then => { talker = 'bf'; sayOut('聽不懂！', true, 800, () => { talker = who; then(); }); };
      if (who === 'agong') return tooHard(mandarin);
      tooHard(() => { look.classList.remove('hidden'); wait(2500, async () => {
        look.classList.add('hidden'); if (what.to || !teaseNow()) return mandarin(); tease.classList.remove('hidden');
        if (window.__fast) return mandarin();
        // Always up for a good while, whatever the sound does.
        // The Mandarin only comes when the tease has been heard: if the clip stops early or never moves, she says it with the computer's voice.
        let went = false, told = false; const on = ms => () => wait(ms, () => { if (!went) { went = true; mandarin(); } });
        const tell = () => { if (told || went) return; told = true; noTalk(); wait(250, () => sayOut(HOK_EXTRA[0].zh, true, 300, on(500))); };
        const t0 = Date.now(), ended = () => Date.now() - t0 < 3000 ? tell() : on(1500)();
        if (!await playClip(HOK_EXTRA[0].id, ended)) tell();
        else { wait(2500, () => { if (VOX.currentTime < .3) { stopVox(); tell(); } }); wait(14000, () => { if (!told) on(0)(); }); }   // her clip is nearly 8 s long
      }); });
    } }, '🤷 聽不懂！');
    tease.querySelector('button').classList.add('hidden');
    const again = h('button', { class: 'mini', onclick: () => hokSay(ph) }, '🔊');
    if (who === 'ama' && !what.to) loadClip(HOK_EXTRA[0].id);
    const row = h('div', { class: 'hokrow' }, huh, answer);
    body.append(h('div', { class: 'line' }, h('i', { class: 'tai' }, roman + ' '), again), look, tease, zhEl, row);
    next.classList.add('hidden');
    hokSay(ph); huh.classList.remove('hidden'); answer.classList.remove('hidden');
  } else if (what.es) {
    // Ama's bits of Spanish. When she says it to Butterfly, Zoe chooses, as with 外婆: she answers (ES_REPLY: she can guess from what is going on),
    // or she says that she does not know Spanish. Then Ama sometimes tries it again, only LOUDER (teaseNow), and then she says it in English.
    // To somebody else, or a line that is not in ES_REPLY: she can ask, or go on.
    const re = who === 'bmama' && !what.only && !what.to && ES_REPLY[what.es], ear = h('button', { class: 'mini', onclick: () => { talker = who; es(what.es); } }, '🔊'), said = h('i', {}, what.es + ' ');
    const huh = !what.only && h('button', { class: 'choice hokbtn', onclick: () => {
      huh.disabled = true; if (answer) answer.classList.add('hidden'); const english = () => showLine([who, what.en], true);
      const after = () => {
        if (!re || !teaseNow('esLoud') || window.__fast) return english();
        said.textContent = what.es.toUpperCase() + ' '; said.classList.add('louder'); talker = who; es(what.es); setTimeout(() => { if (huh.isConnected) english(); }, 3800);
      };
      if (esAfter) { esAfter = false; return after(); }   // she has just recorded it: she has said it
      if (mayAsk('nospanish')) return recordStep(askFor('nospanish'), () => { esAfter = true; showLine(l, true); });   // her first time saying it
      talker = 'bf'; sayLine(huh, who, huh.textContent, false, 600, after);
    } }, SAYINGS.nospanish.t);
    const answer = re && h('button', { class: 'choice hokbtn go', onclick: () => { huh.disabled = answer.disabled = true; talker = 'bf'; sayLine(answer, who, re, false, 300, goOn); } }, re);
    if (re) next.classList.add('hidden');
    body.append(h('div', { class: 'line' }, said, ear), ...(huh ? [h('div', { class: 'hokrow esrow' }, huh, answer || '')] : []));
    if (esAfter && huh) setTimeout(() => huh.click(), 0); else setTimeout(() => { if (body.isConnected) { talker = who; es(what.es); } }, 150);
  } else if (what.ja) {
    body.append(h('div', { class: 'line' }, h('i', { class: 'eng' }, '(in Japanese) '), h('button', { class: 'mini', onclick: () => ja(what.ja) }, '🔊')), h('div', { class: 'line' }, what.en));
    setTimeout(() => ja(what.ja), 150);
  }
  const face = who === '_' ? h('div', { class: 'face' }, '') : faceOf(who);
  const at = stageAt(sceneOf(cur.scene)); wear(face, at.look[who]);
  t.classList.toggle('oncall', !!who && at.call === who);
  document.querySelectorAll('.phonecall').forEach(p => p.classList.toggle('talking', at.call === who));
  t.append(face, body, h('div', { class: 'btns' }, next));
  if (mine) { placeTail(who); readWait(next, what); playMine(mine, l[2] && l[2].twice, who, next, body, speakBtn); }
  else {
    if (lineEl) decorateLine([who, what], lineEl, next, speakBtn); else placeTail(who);
    const s = who === 'bf' && sayingIn(what);   // Butterfly says this one in her voice
    if (s && (S.myVoice || {})[s.id]) playMine(s.id, false, 'bf', next, body, speakBtn, !s.whole);
  }
  // Hard to sound out, or funny in that voice: it plays by itself. Else she reads it first, and ▸ plays it.
  if (real && !heardIt && playsItself(real, what, l[2])) setTimeout(() => { if (next.isConnected && !heardIt) sayReal1().then(ok => {
    if (ok) { heardIt = true; return; }
    // The browser wants a tap first (the page was just opened on this line): the next tap anywhere starts it.
    const tap = e => { document.removeEventListener('click', tap, true); if (next.isConnected && !heardIt && !next.contains(e.target) && !e.target.closest('.voiced')) { heardIt = true; sayReal1(); } }; document.addEventListener('click', tap, true);
  }); }, 350);
  armHot(hot, next);
  next.focus({ preventScroll: true });
}

function afterScene(sc) {
  document.querySelectorAll('.av').forEach(a => a.classList.remove('talking'));
  const t = $('talk');
  if (sc.visit) return sc.visit();
  if (sc.go) return playScene(sc.go);
  if (sc.back) return playScene(cur.hub, (sceneOf(cur.hub).lines || []).length);   // to the map, not through its opening lines again
  if (sc.choose) {
    const picks = sc.choose.filter(o => !o.has || hasItem(o.has));
    // The choices are in the picture. She flies Butterfly to one, or taps it. at: 'dusty' or [x, y] (1200 x 700) = where it is; else they are side by side at the top.
    t.innerHTML = ''; clearHot(); stageAct('');
    t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, sc.ask || 'What will you do?')));
    const st = $('stage'), n = picks.length, old = st.querySelector('.picks'); if (old) old.remove(); let took = false;
    const take = (o, b) => {
      if (took) return; took = true; b.classList.add('on'); pop(760); const r = b.getBoundingClientRect(), f = castAv('bf');
      if (f && !window.__fast && !f.classList.contains('landed')) flit(f, r.left + r.width / 2, r.bottom);
      setTimeout(() => { if (!b.isConnected) return; box.remove(); st.classList.remove('picking'); keepMemory('did', o.t); if (o.flag) G.flag(o.flag); if (o.set) { S.names = Object.assign(S.names || {}, o.set); save(); } playScene(o.go); }, window.__fast ? 0 : 850);
    };
    const box = h('div', { class: 'picks n' + n }, ...picks.map(o => {
      const m = /^(\p{Extended_Pictographic}\S*)\s+(.*)$/u.exec(o.t), b = h('button', { class: 'choice pickspot', onclick: () => take(o, b) }, o.pic === 'rubbish' ? h('span', { class: 'pickpic noruby' }, rubbishBag()) : m ? h('span', { class: 'pickpic noruby' }, m[1]) : '', h('span', {}, m ? m[2] : o.t)); return b;
    }));
    st.append(box); st.classList.add('picking');
    picks.forEach((o, i) => { const b = box.children[i], a = typeof o.at === 'string' && castAv(o.at), p = Array.isArray(o.at) && artPoint(o.at); if (a) { const r = a.querySelector('.fig, .ae').getBoundingClientRect(), s = st.getBoundingClientRect(); b.classList.add('atone'); b.style.left = Math.max(16, Math.min(84, (r.left + r.width / 2 - s.left) / s.width * 100)) + '%'; b.style.bottom = Math.min(62, (s.bottom - r.top) / s.height * 100 + 2) + '%'; } else if (p && p[0] > 12 && p[0] < 88) { b.classList.add('atone'); b.style.left = p[0] + '%'; b.style.bottom = Math.max(40, 100 - p[1]) + '%'; } });
    return;
  }
  if (sc.leads) {
    cur.hub = cur.scene; save();
    const L = sc.leads, doneN = L.list.filter(x => cur.leads[x.id]).length;
    const open = L.list.filter(x => !cur.leads[x.id] && (!x.needs || G.is(x.needs)));
    mapHub(L, open, (doneN >= (L.need || L.list.length) && L.list.every(x => !x.must || cur.leads[x.id])) || !open.length);
    return;
  }
  if (sc.task) {
    const on = turnPage = ok => { mustDo = ''; playScene(ok && sc.win || !ok && sc.lose || sc.then); };
    if (cur.did && cur.did[0] === cur.scene) return on(cur.did[1]);
    t.innerHTML = '';
    t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, 'Your turn!')), h('div', { class: 'btns' }, h('button', { class: 'go nextb', onclick: () => afterScene(sc) }, '▸')));
    mustDo = 'task';
    runTask(sc.task, on, cur.scene);
    return;
  }
  if (sc.end) return endEpisode(sc.end);
}
function endEpisode(end) {
  if (S.book) return bookEnd(end);
  const es = epState(EP.id);
  const first = !es.done;
  es.done++; S.story.cur = null; save();
  const got = first ? earn(end.coins || 20, 'Finished episode: ' + EP.title) : 0;
  const t = $('talk'); t.innerHTML = ''; endedAt(EP);
  const page = () => { t.innerHTML = ''; t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, end.text || ''), first ? h('div', { class: 'line' }, h('b', {}, '+' + got + ' 🪙')) : null,
      h('div', { class: 'small wrote' }, h('span', { class: 'noruby' }, '📔🖊️ '), 'Butterfly writes it all in her journal.')),
    h('div', { class: 'btns' }, h('button', { class: 'go', onclick: continueStory }, 'Next ▸'))); };
  giveItem('journal', page);   // after the first chapter
}

/* ─────────── Little choices that come back later ───────────
   { pick: 'fish', ask: 'Name the fish!', opts: [{ zh: '嘟嘟' }, { zh: '泡泡' }] } in a scene's lines.
   Any line can then say {fish}. NAME_DEFAULTS covers saves that skipped the choice. */
const NAME_DEFAULTS = { flav: 'mango', jellyend: 'Dusty has six jam sandwiches for the beach. Dusty still calls them jelly.', longnote: 'Come back soon!', sockspot: 'at the night market', lastline: 'The Baron is not bad now.', amafood: 'apple pie', amafoodshort: 'apple pie', amafoodzh: '蘋果派', fish: '嘟嘟', caseName: 'The Case of the Missing Chocs', snack: 'stinky tofu', snackzh: '臭豆腐' };
function fillNames(w) {
  const f = s => typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (m, k) => (S.names && S.names[k]) || NAME_DEFAULTS[k] || m) : s;
  if (typeof w === 'string') return f(w);
  if (w && typeof w === 'object') { const o = {}; for (const k in w) o[k] = f(w[k]); return o; }
  return w;
}
// What Butterfly can answer when the grandparents speak Taiwanese.
// What Butterfly can say back when Ama says this to her.
const ES_REPLY = { '¡Hola, cariño!': '¡Hola, Ama!', '¡Qué calor!': 'Yes! I am so hot!', '¡A comer!': 'Yum! I am coming!', '¡Muy bien!': 'Thank you, Ama!', '¡Cuidado, cariño!': 'I will, Ama! I will take care!', '¡Qué fría!': 'Ha ha! Is it cold?', '¡Come más!': 'No, thank you! I am full!' };
const HOK_REPLY = { jiapa: '還沒！', kinlai: '來了！', suiah: '謝謝！', hoo: '很好吃！', ketsiah: '我吃飽了！', kuaisun: '謝謝外婆！', siosim: '好！',
  mthang: '好啦！', siunn: '我也想你！', khun: '晚安！', lihoo: '外公好！', khiau: '謝謝外公！', lohhoo: '好大的雨！', tosia: '不客氣！', behkhun: '晚安！' };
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
  if (S.book && (es.paid[k] || oldNews())) return 0;   // a memory: she was paid the first time
  const n = es.paid[k] ? Math.max(1, Math.floor(base / 4)) : base;
  es.paid[k] = 1; save();
  return earn(n, what);
}
let turnPage = null;   // in the journal: past this job (openPanel)
function runTask(task, done, key) {
  const K = TASKS[task.kind];
  if (!K) { console.warn('no task kind', task.kind); return done(true); }
  K(task, (ok, coins, what) => {
    const got = coins ? pay(key, coins, what) : 0; if (ok) peekDo('yes');
    return got;
  }, done);
  peek(task);
}
/* The one who asked looks over the top of the card. They hop when it is right and shake their head when it is not. Tap them and they wobble. */
function peek(task) {
  const pn = $('panel'), card = pn.querySelector('.card'), old = pn.querySelector('.peek'); if (old) old.remove(); if (pn.classList.contains('hidden')) return;
  const said = cur && EP && ((sceneOf(cur.scene) || {}).lines || []).filter(l => Array.isArray(l) && ART[l[0]]).pop(), id = [task.who, said && said[0], 'bf'].find(x => ART[x]);
  const el = h('button', { class: 'peek noruby', 'aria-hidden': 'true', tabindex: '-1', onclick: () => { pop(640); peekDo('hey'); } }, portrait(id)); pn.insertBefore(el, card);
  const fit = () => { if (!el.isConnected) return ro.disconnect(); const top = card.offsetTop, s = Math.min(document.documentElement.classList.contains('phone') ? 190 : 150, top * 1.12); el.classList.toggle('hidden', top < 92); el.style.cssText = `width:${s}px;height:${s}px;left:${card.offsetLeft + 34}px;top:${top - s * .76}px`; };
  const ro = new ResizeObserver(fit); ro.observe(card); ro.observe(pn); fit();
}
function peekDo(k) { const el = document.querySelector('#panel .peek'); if (!el) return; el.classList.remove('yes', 'no', 'hey'); void el.offsetWidth; el.classList.add(k); if (k === 'yes' && !el.classList.contains('hidden')) burst($('panel'), el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight * .4, '⭐', 9); }
/* A finished task has one button: Next. */
function contBtn(p, done, ok) {
  if (mustDo === 'task' && cur) { cur.did = [cur.scene, ok]; save(); }   // done is done, even after a reload
  p.querySelectorAll('.btns').forEach(b => b.classList.add('hidden'));   // one button left, and it goes on
  p.append(h('div', { class: 'btns onward' }, h('button', { class: 'go big', onclick: () => { closePanel(); done(ok); } }, 'Next ▸')));
}

const TASKS = {
  /* Type a word. */
  type(t, reward, done) {
    openPanel(t.title || '✏️ Write it', p => {
      if (t.text) p.append(h('div', { class: 'note' }, t.text));
      p.append(askBox(t));
      const tb = typeBox(p, t.a, (ok, tries, v) => {
        track('en:spell', ok && tries === 1, t.a[0]); trackUnits(t.a[0], ok && tries === 1);
        if (ok) { const own = v === t.a[0] && countWord(t.a[0]); tb.fb.innerHTML = 'Yes! <b class="w">' + unitHTML(v) + '</b>' + plusCoins(reward(true, tries === 1 ? (t.coins || 8) : 4, 'Spelled ' + v)) + (own ? '<br>📒 <b>' + esc(t.a[0]) + '</b> is in your notebook now.' : ''); }
        else log('Spelling: ' + t.a[0] + ' — wrote "' + v + '"', 0, false);
        contBtn(p, done, ok);
      });
    });
  },
  /* Build a sentence from word tiles (writing).
     also: other good sentences these tiles can make. Think of them all! odd: { 'sentence' or 'word': what someone says to it }. */
  build(t, reward, done) {
    openPanel(t.title || '✏️ Make the sentence', p => {
      p.append(askBox(t));
      // hear: someone says it and she writes down what she hears. Hearing it again, or slowly, is free.
      const tell = slow => { talker = t.hear; speak(t.say || t.answer, 'en-AU', slow ? 0.5 : 0.8); };
      if (t.hear && window.speechSynthesis) { p.append(h('div', { class: 'askline hearrow' }, h('button', { class: 'go', onclick: () => tell() }, '🔊 Hear it'), h('button', { onclick: () => tell(true) }, '🐢 Slowly'))); setTimeout(tell, window.__fast ? 0 : 600, false); }
      else if (t.hear) p.append(h('div', { class: 'note' }, t.say || t.answer));
      const want = t.answer.split(' '), same = (a, b) => a.toLowerCase() === b.toLowerCase();
      const tiles = shuffle(want.concat(t.decoys || []));
      const line = h('div', { class: 'buildline' }), bank = h('div', { class: 'bank' }), fb = h('div', { class: 'fb' });
      let tries = 0;
      const put = [];
      const paint = () => { line.innerHTML = ''; put.forEach((w, i) => line.append(h('button', { class: 'tile in', 'data-i': i, onclick: () => { put.splice(i, 1); paint(); } }, w))); bank.querySelectorAll('.tile').forEach(b => b.disabled = put.filter(x => x === b.dataset.w).length >= tiles.filter(x => x === b.dataset.w).length); };
      tiles.forEach(w => bank.append(h('button', { class: 'tile', 'data-w': w, onclick: () => { put.push(w); bank.querySelectorAll('.hint').forEach(b => b.classList.remove('hint')); paint(); } }, w)));
      // Dropped on the line (drag.js): it goes in where she drops it. A tap puts it at the end.
      line._drop = (b, x, y) => {
        const w = b.classList.contains('in') ? put.splice(+b.dataset.i, 1)[0] : b.dataset.w, rest = [...line.children].filter(c => c !== b);
        let n = rest.findIndex(c => { const r = c.getBoundingClientRect(); return y < r.top || y < r.bottom && x < r.left + r.width / 2; }); if (n < 0) n = rest.length;
        put.splice(n, 0, w); bank.querySelectorAll('.hint').forEach(q => q.classList.remove('hint')); paint();
      };
      const check = h('button', { class: 'go', onclick: () => {
        if (!put.length) return;
        tries++;
        const got = put.join(' '), full = x => t.zh ? x.replace(/ /g, '') + '！' : x;   // zh: a Chinese sentence has no gaps
        if ([t.answer, ...(t.also || [])].some(x => same(got, x))) { track(t.hear ? 'en:hear' : t.zh ? 'zh:write' : 'en:write', tries === 1, t.answer); if (t.zh) { talker = 'bf'; zh(full(got)); } fb.innerHTML = 'Yes! “' + esc(same(got, t.answer) ? t.say || t.answer : full(got)) + '”' + plusCoins(reward(true, tries === 1 ? (t.coins || 8) : 4, 'Built: ' + t.answer)); check.remove(); contBtn(p, done, true); return; }
        if (t.hear && tries < 4) {   // read back what she wrote, then say the real one, so she can hear the difference
          fb.textContent = 'Listen. This is what you wrote...'; talker = null; speak(got, 'en-AU', 0.75); check.disabled = true;
          setTimeout(() => { if (!check.isConnected) return; check.disabled = false; fb.textContent = 'And this is what ' + CAST[t.hear].n + ' said.'; tell(); }, window.__fast ? 0 : 1200 + 420 * put.length); return;
        }
        // A sentence with its own answer in odd gets that. Then the good start stays and the rest goes back. After a few tries the next word glows. She can not fail.
        const odd = Object.entries(t.odd || {}).find(([k]) => same(got, k) || !k.includes(' ') && put.includes(k)); let n = 0;
        while (n < put.length && put[n] === want[n]) n++;
        const short = n === put.length; put.length = n; paint();
        fb.textContent = odd ? odd[1] : short ? 'Good so far! What comes next?' : n ? 'Good start! What comes next?' : 'Hmm. What is a good word to start with?';
        if (tries > 1) bank.querySelectorAll('.tile').forEach(b => b.classList.toggle('hint', !b.disabled && b.dataset.w === want[n]));
      } }, 'Check');
      p.append(h('div', { class: 'buildtask' }, line, bank), h('div', { class: 'btns' }, check, h('button', { onclick: () => { put.length = 0; paint(); } }, 'Clear')), fb);
    });
  },
  /* Hear a Chinese word, write it in bopomofo. c: a character in CHARACTERS (or give zy, w, m). */
  zy(t, reward, done) {
    const c = Object.assign({}, CHAR[t.c] || {}, t);
    const order = t.say || (c.c + '，' + c.w + '的' + c.c);
    let tries = 0;
    openPanel(t.title || '🔊 Write it in ㄅㄆㄇ', p => {
      if (t.ask) p.append(askBox(t));
      p.append(h('div', { class: 'order' }, h('button', { class: 'big go', onclick: () => zh(order) }, '🔊 Listen')));
      const fb = h('div', { class: 'fb' });
      const pad = zyPad(p, got => {
        if (!got) return; tries++;
        const ok = zyKey(got) === zyKey(c.zy);
        if (ok || tries >= 3) {
          trackZy(got, c.zy, 'zy:listen');
          fb.innerHTML = (ok ? 'Yes! ' : 'It is ') + '<span class="cjk bigc">' + c.c + ' ' + c.zy + '</span> ' + esc(c.m || '') + (ok ? plusCoins(reward(true, tries === 1 ? 6 : 3, 'Bopomofo ' + c.c + ' ' + c.zy)) : '<br>' + zyFeedback(got, c.zy).map(esc).join('<br>'));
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
      if (t.ask) p.append(askBox(t));
      p.append(h('div', { class: 'answer nopen' }, h('div', { class: 'big cjk' }, c.c)));
      const fb = h('div', { class: 'fb' });
      const pad = zyPad(p, got => {
        if (!got) return; tries++;
        const ok = zyKey(got) === zyKey(c.zy);
        if (ok || tries >= 2) {
          trackZy(got, c.zy, 'zy:read'); if (CHAR[c.c] && S.hz[c.c]) hzResult(c.c, ok);
          zh(c.c + '，' + c.w);
          fb.innerHTML = (ok ? 'Yes! ' : 'It is ') + '<span class="cjk bigc">' + c.zy + '</span> — ' + esc(c.m) + (ok ? plusCoins(reward(true, tries === 1 ? 6 : 3, 'Read ' + c.c)) : '<br>' + zyFeedback(got, c.zy).map(esc).join('<br>'));
          pad.checkBtn.disabled = true; contBtn(p, done, ok); return;
        }
        fb.innerHTML = ''; fb.append(zyCompare(got, c.zy, c.c));
      });
      p.append(fb);
    });
  },
  /* Write a character with a finger; check against the real one. */
  hanzi(t, reward, done) {
    const c = CHAR[t.c];
    openPanel(t.title || '✍️ Write the character', p => {
      if (t.ask) p.append(askBox(t));
      const square = h('div', { class: 'square on-' + (t.on || 'paper') }), ink = h('div', { class: 'inklayer' });
      square.append(ink); square.insertBefore(gridLines(square), ink);
      const fb = h('div', { class: 'fb' });
      const model = h('div', { class: 'square small' });
      const showModel = !S.hz[c.c] || t.show;
      p.append(h('div', { class: 'writewrap' },
        h('div', { class: 'prompt' }, h('div', { class: 'zy cjk' }, c.zy), h('div', {}, c.m), h('button', { onclick: () => zh(c.c + '，' + c.w) }, '🔊'), showModel ? model : null),
        square, fb));
      if (showModel) { const a = Strokes(model, { han: HAN_STROKES[c.c] }, { ghost: true, animate: true }); setTimeout(() => a.play(), 300); model.onclick = () => a.play(); }
      let pad; setTimeout(() => { pad = TracePad(square); }, 0);
      let tries = 0; const btns = h('div', { class: 'btns' });
      const check = h('button', { class: 'go', onclick: () => {
        if (!pad || !pad.used) { fb.textContent = 'Write it in the box first.'; return; }
        tries++; btns.classList.add('hidden');
        strokeResult(fb, c, pad.strokes, ok => {
          track('hz:write', ok && tries === 1, c.c); if (ok) track('hz:order', tries === 1, c.c); if (S.hz[c.c]) hzResult(c.c, ok);
          if (ok) fb.append(h('div', {}, plusCoins(reward(true, tries === 1 ? 6 : 3, 'Wrote ' + c.c)))); else log('Wrote ' + c.c + ': not yet', 0, false);
          contBtn(p, done, ok);
        }, () => { fb.innerHTML = ''; pad.clear(); btns.classList.remove('hidden'); }, tries);
      } }, 'Check');
      btns.append(check, h('button', { onclick: () => pad && pad.clear() }, 'Clear')); p.append(btns);
    });
  },
  /* Read a sentence out loud (where the browser can listen). */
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
      talker = t.who;
      const chat = h('div', { class: 'chat' }, bubble(who, h('div', {}, said, zhTalk ? h('button', { class: 'mini', onclick: () => zh(t.line.zh) }, '🔊') : null)));

      const list = h('div', { class: 'replies' });
      const scroll = () => chat.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      shuffle(t.options).forEach(o => {
        const b = h('button', { class: 'reply' + (o.zh ? ' cjk' : ''), html: o.zh ? rubyHTML(o.zh, t.zy) : esc(o.t), onclick: () => {
          tries++;
          while (chat.children.length > 1) chat.lastChild.remove();   // only the newest try stays, so nothing scrolls
          list.classList.add('hidden');
          chat.append(bubble(me, o.zh ? h('span', { class: 'cjk', html: rubyHTML(o.zh, t.zy) }) : o.t, true)); scroll();
          if (me === CAST.bf) { const s = sayingIn(o.zh || o.t); if (s && (S.myVoice || {})[s.id]) myDB.get(s.id).then(b => b && myPlay(b)); }   // she answers in her own voice

          const dots = bubble(who, h('span', { class: 'typing' }, '•••'));
          setTimeout(() => { chat.append(dots); scroll(); }, 900);
          setTimeout(() => {
            dots.remove();
            if (o.ok) {
              track(o.zh ? 'zh:reply' : 'en:reply', tries === 1, t.line.zh || t.line);
              const g = reward(true, tries === 1 ? (t.coins || 6) : 1, 'Conversation');
              chat.append(bubble(who, says(o.back || (zhTalk ? '好！' : 'Yes!'))), noteLine((o.why || '') + plusCoins(g)));
              scroll(); contBtn(p, done, true);
            } else {
              b.classList.add('wrong'); b.disabled = true;
              chat.append(bubble(who, says(o.back || HUH[(tries - 1) % HUH.length]))); if (o.why) chat.append(noteLine(o.why));
              list.classList.remove('hidden'); oops(list, tries, true, true); chat.scrollTop = chat.scrollHeight; setTimeout(() => { chat.scrollTop = chat.scrollHeight; }, 150);
            }
          }, 2300);
        } });
        list.append(b);
      });
      p.append(chat, list);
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
// What to do, above a task. It has its ㄅㄆㄇ, but not on the character she has to write the ㄅㄆㄇ for.
const askBox = t => h('div', { class: 'q' }, ...(/^zy/.test(t.kind) && t.c ? t.ask.split(t.c).flatMap((x, i) => i ? [h('span', { class: 'cjk noruby' }, t.c), x] : [x]) : [t.ask]));
// ，！ and 」 stay on the line of the character before them, and 「 goes with the one after it (.keep). So the characters are not always the direct children: use zhBits(el).
const CLOSER = /[，。！？、；：」』）…,.!?;:)]/, OPENER = /[「『（]/, zhBits = el => [...el.querySelectorAll('.zc, .zp')];
function rubyHTML(text, extra) {
  const chars = [...text], out = [];
  chars.forEach((ch, i) => {
    const zy = CJK.test(ch) && zyOf(chars, i, extra); let bit;
    if (!zy) bit = '<span class="zp' + (/[!-~]/.test(ch) ? ' lat' : '') + '">' + esc(ch) + '</span>';
    else {
      const p = zyParts(zy), body = p.ini + p.med + p.fin, mark = ['', '', 'ˊ', 'ˇ', 'ˋ', ''][p.tone];
      const syms = [...body].map((s, i, arr) => '<b>' + esc(s) + (i === arr.length - 1 && mark ? '<i class="tm m' + p.tone + '">' + mark + '</i>' : '') + '</b>').join('');
      bit = '<span class="zc"><span class="zh">' + esc(ch) + '</span><span class="zz n' + [...body].length + (mark ? ' t' : '') + '">' + (p.tone === 5 ? '<b class="lt">˙</b>' : '') + syms + '</span></span>';
    }
    if (i && (CLOSER.test(ch) || OPENER.test(chars[i - 1]))) out[out.length - 1] += bit; else out.push(bit);
  });
  return out.map(x => x.indexOf('<span class="z', 1) < 0 || !/<\/span><span class="z[cp]/.test(x) ? x : '<span class="keep">' + x + '</span>').join('');
}
/* Bopomofo beside every Chinese character on screen, wherever it comes from.
   Left off where the character IS the question (say it, type its ㄅㄆㄇ, pick it). */
const NO_RUBY = '.noruby, .zyn, .zc, .rb, .answer, .pickbig, .pick, .square, .zypad, .zyshow, .zy, .meet, .nb, .zk, #top, input, textarea, script, style, option';
// A name sounded out in ㄅㄆㄇ goes along the line like a word, and each beat stays in one piece.
const ZYN = /[ㄅ-ㄩ]+[ˊˇˋ˙]?(?: [ㄅ-ㄩ]+[ˊˇˋ˙]?)+/g, hasZyn = s => s.search(ZYN) >= 0;
const zyNames = s => s.replace(ZYN, m => '<span class="zyn">' + m.split(' ').map(x => '<span>' + x + '</span>').join(' ') + '</span>');
function rubyText(root) {
  if (!root || !CJK.test(root.textContent || '') && !hasZyn(root.textContent || '')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (CJK.test(n.nodeValue) || hasZyn(n.nodeValue)) && !(n.parentElement && n.parentElement.closest(NO_RUBY)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const hits = []; while (w.nextNode()) hits.push(w.currentNode);
  hits.forEach(n => {
    const parts = n.nodeValue.split(/([\u3400-\u9fff\u3000-\u303f\uff01-\uff5e]+[,.!?;:)]*)/);
    const span = document.createElement('span'); span.className = 'rb';
    span.innerHTML = parts.map((p, i) => i % 2 ? '<span class="cjk">' + rubyHTML(p) + '</span>' : zyNames(esc(p))).join('').replace(/(<span class="zyn">(?:<span>[^<]*<\/span> ?)+<\/span>)<span class="cjk"><span class="zp">([，。！？])<\/span>/g, '<span class="keep">$1<span class="zp cjk">$2</span></span><span class="cjk">');
    n.replaceWith(span);
  });
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType === 1) { if (!n.closest(NO_RUBY)) rubyText(n); }
  else if (n.nodeType === 3 && n.parentElement && !n.parentElement.closest(NO_RUBY) && (CJK.test(n.nodeValue) || hasZyn(n.nodeValue))) rubyText(n.parentElement);
}))).observe(document.body, { childList: true, subtree: true });

/* ─────────── Skill tracking (shown on the Grown-ups page) ─────────── */
const DAILY = { en: 8, zh: 8, bonus: 15 };
function dailyTick(skill) {
  if (oldNews()) return;   // old chapters do not fill the daily goal, or they would pay its bonus
  const k = /^(en:|sound:)/.test(skill) ? 'en' : /^(zy:|hz:|zh:)/.test(skill) ? 'zh' : null;
  if (!k || skill.startsWith('sound:')) return;
  const d = day(); d.do = d.do || { en: 0, zh: 0 };
  d.do[k] = (d.do[k] || 0) + 1;
  if (!d.bonus && d.do.en >= DAILY.en && d.do.zh >= DAILY.zh) {
    d.bonus = true; save();
    setTimeout(() => { const g = earn(DAILY.bonus, 'Daily bonus: English and Chinese both done'); if (S.mode === 'story') toast('English and 中文 done today! +' + g + ' 🪙 bonus'); else say(BF, 'You did your English AND your Chinese today! +' + g + ' 🪙 bonus.', { zh: '今天英文跟中文都做完了！好棒！' }); }, 600);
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
  'ma:pat': 'Maths: patterns that repeat', 'ma:tri': 'Maths: triangle tiles', 'ma:sq': 'Maths: make it square', 'ma:round': 'Maths: how long is it all the way round', 'ma:fence': 'Maths: adding and taking away lengths', 'ma:path': 'Maths: rows of tiles', 'ma:carrots': 'Maths: even rows', 'ma:grow': 'Maths: how a pattern grows', 'ma:sit': 'Maths: squares and rows', 'ma:plot': 'Maths: squares and fences', 'ma:shop': 'Maths: money', 'ma:stall': 'Maths: money, in Chinese', 'ma:wok': 'Maths: recipes with 外婆', 'ma:pan': 'Maths: recipes with Ama',
  'en:read': 'Reading notes and clues', 'en:spell': 'Spelling words', 'en:write': 'Building sentences', 'en:aloud': 'Reading out loud',
  'zy:listen': 'Hear it → write ㄅㄆㄇ', 'zy:read': 'See a character → write ㄅㄆㄇ', 'hz:pick': 'Find the character', 'hz:write': 'Write characters', 'hz:order': 'Stroke order', 'en:hear': 'Hear it → find or write the words',
  'zh:read': 'Chinese picture stories', 'zh:reply': 'Chinese conversations', 'zh:write': 'Building Chinese sentences', 'en:reply': 'English conversations',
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
  openPanel('📚 The library books', p => {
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
      h('button', { onclick: () => page ? readBook(id, page - 1) : openLibrary(b.lang) }, page ? '◀' : '📚 Books'),
      penButton(() => text, pg.t, b.lang === 'zh', 1, 'Book page read aloud', () => S.bookHeard[hk], () => { S.bookHeard[hk] = 1; }),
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
$('bagBtn').onclick = () => openBag();
$('penBtn').onclick = () => setPen(!penOn);
