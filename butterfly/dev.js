/* Parent mode and developer controls.
   Parent mode works on Zoe's real game: cash out, add coins, start again, recordings.
   On a PC: type the password anywhere on the page. On a tablet: Grown-ups → password box.
   It stays on until it is turned off or the tab is closed.
   Parent mode → 🛠 Developer is for testing. It is a new game every time, in its own save (see KEY in game.js), so nothing in the
   real game changes. Picking a scene starts new again too: nothing seen, recorded or paid yet, only the chapters before it are done.
   To catch up on another tablet: pick a scene, then "Play from here" (keep) moves the real game to that place. It asks first. */
const DEV = {
  parent: !!sessionStorage.getItem('butterfly-parent'),
  parentOn() { DEV.parent = true; sessionStorage.setItem('butterfly-parent', '1'); DEV.bar(); if (typeof closeBag === 'function') closeBag(); grownPanel(); },
  parentOff() { DEV.parent = false; sessionStorage.removeItem('butterfly-parent'); if (DEV.on) return DEV.picked() && DEV.keep() || DEV.stop(); DEV.bar(); closePanel(); },
  // The little buttons at the top right, only while a mode is on.
  bar() {
    if ($('devbar')) $('devbar').remove();
    if (!DEV.on && !DEV.parent) return;
    document.body.append(h('div', { id: 'devbar', class: 'noruby' }, ...(DEV.on
      ? [h('button', { onclick: () => DEV.open() }, '🛠 TEST'), h('button', { onclick: () => DEV.skip() }, 'Skip scene ⏭'), window.__fast ? h('button', { onclick: () => { window.__fast = false; sessionStorage.removeItem('butterfly-dev-fast'); DEV.bar(); } }, '⏩ Animations are OFF') : null, DEV.picked() ? h('button', { onclick: DEV.keep }, '✓ Play from here') : null, h('button', { onclick: DEV.stop }, '✕ Stop')]
      : [h('button', { onclick: grownPanel }, '👨 Parent'), h('button', { 'aria-label': 'Turn parent mode off', onclick: DEV.parentOff }, '✕')])));
  },
  on: !GUEST && !!sessionStorage.getItem('butterfly-dev'),
  start() {
    if (GUEST) return toast('This is a link to one chapter. Open the game without the # part first.');
    save();
    localStorage.setItem(KEY + '-test', JSON.stringify(DEV.blank()));
    sessionStorage.setItem('butterfly-dev', 'open'); sessionStorage.removeItem('butterfly-dev-at');
    location.reload();
  },
  blank: () => Object.assign(freshState(), { skipPw: S.skipPw }),
  picked: () => !!sessionStorage.getItem('butterfly-dev-at'),   // a scene was picked in this test
  again() { if (!DEV.on) return; S = DEV.blank(); save(); save = () => {}; sessionStorage.removeItem('butterfly-dev-at'); location.reload(); },
  /* Out of the test copy, and the real game goes on from the place it is at. Only the place: chapters done, the bag, the names she picked.
     Coins, practice and what was paid stay as they are in the real game, and a chapter she has done stays done.
     The save from just before is kept: Grown-ups → Undo the last reset. */
  keep() {
    const REAL = KEY.replace(/-test$/, ''), old = localStorage.getItem(REAL); if (!DEV.on || REAL === KEY) return;
    if (!confirm('Move the real game to this place? Her coins and practice stay. (To put it back: Grown-ups → Undo the last reset.)')) return;
    const R = Object.assign(freshState(), JSON.parse(old || '{}')), at = S.book ? JSON.parse(S.book.was) : Object.assign(BOOK_KEEPS(), {}), RS = R.story = R.story || { eps: {}, cur: null };
    if (old) localStorage.setItem(REAL + '-backup', old);
    delete R.book; delete R.walk;
    Object.entries(S.story.eps).forEach(([id, t]) => { const r = RS.eps[id] = RS.eps[id] || { done: 0, flags: {}, paid: {} }; r.done = Math.max(r.done || 0, t.done || 0); r.flags = Object.assign({}, r.flags, t.flags); });
    RS.cur = at.cur || null; RS.past = (RS.past || []).concat(at.past || []).slice(-MEM_MAX); RS.heard = Object.assign({}, RS.heard, at.heard);
    if (at.free) R.free = at.free; else delete R.free;
    R.names = Object.assign({}, R.names, at.names); R.seen = Object.assign({}, R.seen, S.seen); R.items = Object.assign({}, S.bagWas || S.items, R.items); R.mode = at.mode; R.place = at.place;
    localStorage.setItem(REAL, JSON.stringify(R)); DEV.stop(); return true;
  },
  stop() {
    ['', '-fast', '-at'].forEach(k => sessionStorage.removeItem('butterfly-dev' + k));
    localStorage.removeItem(KEY);   // KEY is the test copy here
    save = () => {};                // nothing writes it back while the page reloads
    location.reload();
  },
  open() { if (!DEV.on) return DEV.start(); if (typeof closeBag === 'function') closeBag(); DEV.panel(); },

  // Which scene do "go back" scenes return to? The list of leads that reaches this one.
  hubOf(ep, id) {
    const sc = ep.scenes, hubs = Object.keys(sc).filter(k => sc[k].leads);
    const reaches = hub => {
      const seen = new Set(), todo = sc[hub].leads.list.map(x => x.go);
      while (todo.length) {
        const k = todo.pop(); if (!k || seen.has(k) || !sc[k]) continue; seen.add(k);
        const s = sc[k]; if (s.leads) continue;
        todo.push(s.go, s.then, s.win, s.lose, ...(s.choose || []).map(o => o.go));
      }
      return seen.has(id);
    };
    return hubs.find(reaches) || hubs[0];
  },
  jump(epId, id) {
    const eps = window.EPISODES, at = eps.findIndex(e => e.id === epId);
    if (DEV.on) { S = Object.assign(DEV.blank(), { coins: 50, story: { eps: {}, cur: null } }); sessionStorage.setItem('butterfly-dev-at', '1'); DEV.bar(); }   // everything is new again (some coins, so "Read it" works)
    eps.forEach((e, i) => { epState(e.id).done = i < at ? 1 : 0; });
    catchUpItems(); delete S.walk;
    for (const [k, sc] of Object.entries(eps[at].scenes)) { if (k === id) break; (sc.lines || []).forEach(l => { if (l && l.give) S.items[l.give] = S.items[l.give] || today(); }); }   // what she got earlier in this chapter
    S.story.cur = { ep: epId, scene: id, line: 0, flags: {}, count: {}, leads: {}, hub: DEV.hubOf(eps[at], id) };
    closePanel(); startEpisode(epId, false);
  },
  // Finish this scene (its lines, things to pick up, and its task) and go to the next.
  skip() {
    if (S.mode !== 'story' || !cur || !S.story.cur) return toast('Not in the story. Pick a scene first.');
    const sc = sceneOf(cur.scene), lines = sc.lines || [];
    for (; cur.line < lines.length; cur.line++) {
      let l = lines[cur.line]; if (typeof l === 'function') l = l(G);
      if (l && l.flag) G.flag(l.flag);
      if (l && l.give) S.items[l.give] = S.items[l.give] || today();
    }
    save(); closePanel();
    if (sc.task) return playScene(sc.win || sc.then);
    afterScene(sc);
  },

  panel() {
    openPanel('🛠 Developer', p => {
      const fast = !!window.__fast;
      const btn = (t, f) => h('button', { onclick: f }, t);
      p.append(h('p', {}, 'This is a new game, just for testing. Her real game does not change.'),
        h('div', { class: 'btns' },
          h('button', { class: 'go', onclick: DEV.again }, '🔄 Start from the very beginning'),
          btn('✕ Stop testing', DEV.stop),
          DEV.picked() ? btn('✓ Play from here in her real game', DEV.keep) : null,
          btn('+100 🪙', () => { S.coins += 100; save(); paintTop(); }),
          btn('0 🪙', () => { S.coins = 0; save(); paintTop(); }),
          btn('Fill the bag', () => { S.bagWas = S.bagWas || Object.assign({}, S.items); Object.keys(ITEMS).forEach(k => { S.items[k] = S.items[k] || today(); }); save(); paintTop(); toast('Everything is in the bag'); }),
          btn(fast ? '⏩ Animations: OFF' : '⏩ Animations: on', () => { window.__fast = !fast; sessionStorage[fast ? 'removeItem' : 'setItem']('butterfly-dev-fast', '1'); DEV.bar(); DEV.panel(); }),
          btn('🔊 Sound check', () => window.open('sounds.html', '_blank')),
          btn('Grown-ups page', grownPanel)),
        h('h3', {}, 'Go to a scene (it starts new each time)'));
      window.EPISODES.forEach((ep, i) => {
        const here = S.story.cur && S.story.cur.ep === ep.id;
        const d = h('details', { class: 'devep' }, h('summary', {}, (ep.short ? '⭐ ' : (i + 1) + '. ') + ep.title + (here ? '  ← here' : '')),
          h('div', { class: 'devscenes' }, ...Object.entries(ep.scenes).map(([id, sc]) =>
            h('button', { class: here && S.story.cur.scene === id ? 'here' : '', onclick: () => DEV.jump(ep.id, id) },
              h('b', {}, id), h('span', { class: 'small' }, [((BG[sc.bg] || {}).where || ''), sc.task && 'task: ' + sc.task.kind, sc.leads && 'leads', sc.travel && 'flight', sc.end && 'end'].filter(Boolean).join(' · '))))));
        d.open = !!here; p.append(d);
      });
    });
    $('panelBody').classList.add('noruby');
  }
};

// Typed anywhere on a PC, with its capital letter (so ㄅㄆㄇ typing can't set it off). Only the hash is known here, so try every ending of what was typed.
{
  let typed = '', last = 0;
  addEventListener('keydown', e => {
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (Date.now() - last > 3000) typed = '';
    last = Date.now(); typed = (typed + e.key).slice(-30);
    for (let n = 3; n <= typed.length; n++) if (/^[A-Z]/.test(typed.slice(-n)) && hash('butterfly-salt:' + typed.slice(-n).toLowerCase()) === CFG.pwHash) { typed = ''; e.preventDefault(); return DEV.parentOn(); }
  });
}
if (DEV.on && sessionStorage.getItem('butterfly-dev-fast')) { window.__fast = true; DEV.bar(); }
DEV.bar();
