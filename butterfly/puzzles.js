/* Two puzzle tasks for the story.
   morph:    build the right form of a word for the sentence (jump → jumped / jumping / jumps).
             { kind:'morph', title, intro, items:[{ s:'Yesterday the gulls ___ at the chips.', base:'peck', end:'ed' }], ends:['s','ed','ing'] }   also: ['ed'] on an item = other endings that make sense
   radicals: a torn-up note as a jigsaw (jigsaw.js).
             lay: 'lr' side by side, 'tb' one on top of the other, 'tri' three (one on top, two below). */
const TABLE_PIC = '<svg viewBox="0 0 120 80" width="104" height="69"><g stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"><path d="M30 30 h9 v32 h-9Z M81 30 h9 v32 h-9Z" fill="#8a5a33"/><path d="M12 32 h10 v44 h-10Z M98 32 h10 v44 h-10Z" fill="#a9713f"/><path d="M22 8 H98 L116 28 H4Z" fill="#d79a5b"/><path d="M4 28 H116 V38 H4Z" fill="#b97c45"/></g></svg>';

/* act with read: true: she reads each thing to do and does it (English: Zoe does not need listening practice in English).
   act: listen only (no words on screen) and do what you hear.
   { kind:'act', title, intro, lang:'zh'|'en', who:'ama',
     things:[{ id:'fish', e:'🐟' }], spots:[{ id:'table', e:'table' }]   (there is no emoji of a table, so 'table' is drawn; no e = the id is somebody, and they are drawn),
     steps:[{ say:'把魚放在桌子上。', drag:'fish', to:'table' }, { say:'…', tap:'fish' }] }
   Drag a thing onto a spot (or tap the thing, then the spot). The words show only after. */
Object.assign(TASKS, {
  act(t, reward, done) {
    let i = 0, tries = 0, held = null, firstTry = 0;
    let paper = null; const speakIt = () => { if (t.read) { if (paper) paper(); } else if (t.steps[i]) (t.lang === 'en' ? en : zh)(t.steps[i].say); };
    openPanel(t.title || '👂 Listen and do it', p => {
      talker = t.who;
      const who = CAST[t.who] || CAST.bf;
      if (t.intro) p.append(h('div', { class: 'q' }, t.intro));
      const note = t.read ? h('div', { class: 'note' }) : null; if (note) p.append(note);
      const fb = h('div', { class: 'fb' });
      const said = h('div', { class: 'saidlog' });
      const replay = h('button', { class: 'go big' }, '🔊 ' + who.n + ' again');
      replay.onclick = speakIt; if (t.read) replay.classList.add('hidden');
      const board = h('div', { class: 'actboard noruby' });
      const spotEls = {}, thingEls = {};
      // A place that is a person is drawn as that person, with what they have on right now.
      const someone = id => { const f = figure(id); f.classList.add('actwho'); wear(f, stageAt(sceneOf(cur.scene)).look[id]); return f; };
      const spots = h('div', { class: 'actspots' }, ...t.spots.map(s => spotEls[s.id] = h('div', { class: 'actspot', 'data-id': s.id }, s.e === 'table' ? h('span', { class: 'ae tablepic', html: TABLE_PIC }) : !s.e ? someone(s.id) : h('span', { class: 'ae' }, s.e))));
      const things = h('div', { class: 'actthings' }, ...shuffle(t.things).map(x => thingEls[x.id] = h('button', { class: 'actthing', 'data-id': x.id }, x.e)));
      board.append(things, spots);
      const step = () => t.steps[i];
      const right = () => {
        if (!tries) firstTry++;
        const st = step();
        if (!t.read) said.append(h('div', { class: t.lang === 'en' ? '' : 'cjk' }, '✓ ' + st.say));
        track(t.read ? 'en:read' : t.lang === 'en' ? 'en:listen' : 'zh:listen', tries === 0, st.say);
        if (st.to) { const th = thingEls[st.drag]; spotEls[st.to].append(th); th.classList.add('placed'); spotEls[st.to].classList.add('got'); }
        else thingEls[st.tap].classList.add('placed');
        tries = 0; i++;
        if (i < t.steps.length) { fb.textContent = t.read ? 'Yes! Here is the next one.' : 'Yes! Listen for the next one...'; setTimeout(speakIt, 900); return; }
        replay.remove(); if (note) note.remove();
        fb.innerHTML = 'All done!' + plusCoins(reward(true, firstTry === t.steps.length ? (t.coins || 8) : 4, (t.read ? 'Read and did it: ' : 'Listening: ') + who.n));
        contBtn(p, done, true);
      };
      const wrong = el => {
        tries++; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        fb.textContent = t.read ? 'Not that. Read it again.' : 'Not that. Listen again.';
        oops(board, tries, false, true); setTimeout(speakIt, 600);
      };
      const tryDo = (thingId, spotId) => {
        const st = step();
        if (st.tap) return thingId === st.tap ? right() : wrong(thingEls[thingId]);
        if (!spotId) { held = thingId; Object.values(thingEls).forEach(e => e.classList.toggle('held', e.dataset.id === thingId)); return; }
        held = null; Object.values(thingEls).forEach(e => e.classList.remove('held'));
        if (thingId === st.drag && spotId === st.to) right(); else wrong(spotEls[spotId]);
      };
      Object.values(thingEls).forEach(el => {
        el.onpointerdown = e => {
          if (el.classList.contains('placed')) return;
          e.preventDefault();
          const sx = e.clientX, sy = e.clientY; let ghost = null;
          const move = ev => {
            if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) { ghost = h('div', { class: 'ghost' }, el.textContent); document.body.append(ghost); }
            if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
          };
          const up = ev => {
            removeEventListener('pointermove', move); removeEventListener('pointerup', up);
            if (!ghost) return tryDo(el.dataset.id, null);
            ghost.remove();
            const under = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.classList && x.classList.contains('actspot'));
            if (under) tryDo(el.dataset.id, under.dataset.id);
          };
          addEventListener('pointermove', move); addEventListener('pointerup', up);
        };
      });
      Object.values(spotEls).forEach(sp => sp.onclick = () => { if (held) tryDo(held, sp.dataset.id); else if (step().tap) {} });
      p.append(h('div', { class: 'btns' }, replay), board, fb, said);
      if (t.read) { paper = () => { if (t.steps[i]) note.textContent = t.steps[i].say; }; paper(); } else setTimeout(speakIt, 400);
    });
  },

  morph(t, reward, done) {
    let tries = 0, i = 0;
    const ends = t.ends || ['s', 'ed', 'ing'];
    openPanel(t.title || '🔧 Word builder', p => {
      if (t.intro) p.append(h('div', { class: 'q' }, t.intro));
      const box = h('div', { class: 'morph' }), fb = h('div', { class: 'fb' });
      p.append(box, fb);
      const show = () => {
        const it = t.items[i];
        box.innerHTML = '';
        // Whole words to pick from. The ending is in its own colour, the same colour every time.
        const word = e => [it.base, e ? h('span', { class: 'mend e-' + e }, e) : null];
        const gap = h('span', { class: 'mgap' }, '＿＿＿'), [a, b] = it.s.split('___');
        box.append(h('div', { class: 'note big' }, a, gap, b), h('div', { class: 'small' }, (i + 1) + ' of ' + t.items.length));
        const row = h('div', { class: 'picks' });
        ['', ...ends].filter((x, k, arr) => arr.indexOf(x) === k).forEach(e => {
          const btn = h('button', { class: 'pickbig mtile', 'data-end': e }, h('span', {}, ...word(e)));
          btn.onclick = () => {
            gap.replaceChildren(...word(e).filter(Boolean));
            if (e === (it.end || '') || (it.also || []).includes(e)) {
              gap.classList.remove('bad'); gap.classList.add('ok'); fb.textContent = '';
              row.querySelectorAll('button').forEach(x => x.disabled = true);
              track('en:morph', tries === 0, it.base + '+' + e);
              setTimeout(() => { i++; tries = 0; if (i < t.items.length) show(); else finish(); }, 1100);
            } else {
              tries++; btn.classList.add('wrong'); gap.classList.add('bad');
              fb.textContent = 'Read it with ' + it.base + e + '. Does it sound right?';
              oops(row, tries, false, true); btn.disabled = true;
            }
          };
          row.append(btn);
        });
        box.append(row);
      };
      const finish = () => {
        box.innerHTML = '';
        box.append(h('div', { class: 'note' }, ...t.items.map(it => h('div', {}, it.s.split('___')[0], it.base, it.end ? h('span', { class: 'mend e-' + it.end }, it.end) : null, it.s.split('___')[1]))));
        fb.innerHTML = 'All fixed!' + plusCoins(reward(true, t.coins || 8, 'Word builder'));
        contBtn(p, done, true);
      };
      show();
    });
  },
});
