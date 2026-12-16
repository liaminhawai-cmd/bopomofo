/* Two puzzle tasks for the story.
   morph:    build the right form of a word for the sentence (jump → jumped / jumping / jumps).
             { kind:'morph', title, intro, items:[{ s:'Yesterday the gulls ___ at the chips.', base:'peck', end:'ed' }], ends:['s','ed','ing'] }
   radicals: a torn-up note. Put the bits back together to make the characters.
             { kind:'radicals', title, intro, chars:[{ c:'好', parts:['女','子'], lay:'lr' }], extra:['木'], meaning:'Yummy!' }
             lay: 'lr' side by side, 'tb' one on top of the other, 'tri' three (one on top, two below). */

Object.assign(TASKS, {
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
        const gap = h('span', { class: 'mgap' }, h('b', {}, it.base), h('span', { class: 'mend' }, '＿'));
        const [a, b] = it.s.split('___');
        box.append(h('div', { class: 'note big' }, a, gap, b),
          h('div', { class: 'small' }, (i + 1) + ' of ' + t.items.length + ' — add an ending to ', h('b', {}, it.base)));
        const row = h('div', { class: 'picks' });
        shuffle(ends.concat(['']).filter((x, k, arr) => arr.indexOf(x) === k)).forEach(e => {
          const btn = h('button', { class: 'pickbig mtile' }, e ? '+' + e : 'no ending');
          btn.onclick = () => {
            if (e === (it.end || '')) {
              gap.querySelector('.mend').textContent = e; gap.classList.add('ok');
              row.querySelectorAll('button').forEach(x => x.disabled = true);
              track('en:morph', tries === 0, it.base + '+' + e);
              setTimeout(() => { i++; tries = 0; if (i < t.items.length) show(); else finish(); }, 1100);
            } else {
              tries++; btn.classList.add('wrong'); btn.disabled = true;
              gap.querySelector('.mend').textContent = e; gap.classList.add('bad');
              setTimeout(() => { gap.classList.remove('bad'); gap.querySelector('.mend').textContent = '＿'; }, 1200);
              fb.textContent = 'Read it with ' + it.base + e + '. Does it sound right?';
              oops(row, tries);
            }
          };
          row.append(btn);
        });
        box.append(row);
      };
      const finish = () => {
        box.innerHTML = '';
        box.append(h('div', { class: 'note' }, ...t.items.map(it => h('div', {}, it.s.replace('___', it.base + (it.end || ''))))));
        fb.innerHTML = 'All fixed! +' + reward(true, t.coins || 8, 'Word builder') + ' 🪙';
        contBtn(p, done, true);
      };
      show();
    });
  },

  radicals(t, reward, done) {
    let tries = 0;
    openPanel(t.title || '🧩 The torn-up note', p => {
      if (t.intro) p.append(h('div', { class: 'q' }, t.intro));
      const slots = t.chars.map(ch => ({ ch, got: [], el: h('div', { class: 'rslot ' + (ch.lay || 'lr') }) }));
      const fb = h('div', { class: 'fb' });
      const row = h('div', { class: 'scraps noruby' });
      const paintSlot = s => {
        s.el.innerHTML = '';
        if (s.done) { s.el.append(h('span', { class: 'rdone cjk', html: rubyHTML(s.ch.c) })); return; }
        s.ch.parts.forEach((_, k) => s.el.append(h('span', { class: 'rpart cjk' + (s.got[k] ? ' in' : '') }, s.got[k] ? s.got[k].p : '')));
      };
      let active = 0;
      const pick = s => { active = slots.indexOf(s); slots.forEach((x, k) => x.el.classList.toggle('active', k === active)); };
      slots.forEach(s => { s.el.onclick = () => { if (!s.done) { s.got.forEach(g => g.btn.classList.remove('used')); s.got = []; paintSlot(s); pick(s); } }; paintSlot(s); });
      const scraps = shuffle(t.chars.flatMap(ch => ch.parts).concat(t.extra || []));
      scraps.forEach(part => {
        const b = h('button', { class: 'scrap cjk', style: '--r:' + (Math.random() * 16 - 8) + 'deg' }, part);
        b.onclick = () => {
          if (b.classList.contains('used')) return;
          const s = slots[active]; if (!s || s.done) return;
          s.got.push({ p: part, btn: b }); b.classList.add('used'); paintSlot(s);
          if (s.got.length < s.ch.parts.length) return;
          const ok = s.got.map(g => g.p).join('') === s.ch.parts.join('');
          if (ok) {
            s.done = true; paintSlot(s); s.el.classList.add('ok'); track('hz:build', tries === 0, s.ch.c);
            const next = slots.find(x => !x.done);
            if (next) pick(next); else finish();
          } else {
            tries++; s.el.classList.add('bad');
            setTimeout(() => { s.el.classList.remove('bad'); s.got.forEach(g => g.btn.classList.remove('used')); s.got = []; paintSlot(s); }, 900);
            fb.textContent = 'Those bits do not make a real character. Try them another way.';
            oops(row, tries, false);
          }
        };
        row.append(b);
      });
      const finish = () => {
        row.remove();
        const msg = t.chars.map(c => c.c).join('');
        fb.innerHTML = '';
        fb.append(h('div', { class: 'note zhnote cjk', html: rubyHTML(msg) }), h('div', {}, 'The note says: ' + (t.meaning || '') + ' +' + reward(true, tries ? 4 : (t.coins || 8), 'Torn note: ' + msg) + ' 🪙'));
        contBtn(p, done, true);
      };
      p.append(h('div', { class: 'rslots' }, ...slots.map(s => s.el)), h('div', { class: 'small' }, 'Tap the bits to put them in the yellow box. Tap a box to empty it.'), row, fb);
      pick(slots[0]);
    });
  }
});
