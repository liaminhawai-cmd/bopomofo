/* The two red blocks at the temple (擲筊): a short story, and the task where they are dropped.
   Each block has a flat side and a round side. One of each: yes. Two round: no. Two flat: the god is laughing.
   The god is never the joke, 包包 is. Nobody touches the oranges. The offerings are left alone.
   { kind: 'jiao', rounds: [{ q: '我可以……嗎？', en, lands: 'yes' | 'no' | 'ha', after }] } */
const jiaoBlock = flat => '<svg viewBox="0 0 120 70"><path d="M6 22 Q60 -8 114 22 Q104 66 60 66 Q16 66 6 22Z" fill="' + (flat ? '#f08a7c' : '#c4252d') + '" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/>' +
  (flat ? '<path d="M17 26 Q60 2 103 26 Q94 56 60 56 Q26 56 17 26Z" fill="none" stroke="#c4252d" stroke-width="3" stroke-linecap="round"/>' : '<path d="M16 34 Q28 58 60 60 Q92 58 104 34 Q88 48 60 48 Q32 48 16 34Z" fill="#8e1620"/><path d="M28 22 Q58 6 88 18" fill="none" stroke="#ff9a94" stroke-width="7" stroke-linecap="round"/>') + '</svg>';
const JIAO = { yes: { zh: '可以', en: 'yes', up: [1, 0], why: 'One is flat and one is round.' }, no: { zh: '不可以', en: 'no', up: [0, 0], why: 'Both of them are round.' }, ha: { zh: '哈哈', en: 'he is laughing', up: [1, 1], why: 'Both of them are flat.' } };
const clack = () => { if (!window.__fast) { pop(620); setTimeout(() => pop(540), 110); } };

TASKS.jiao = (t, reward, done) => {
  openPanel(t.title, p => {
    let i = 0, tries = 0;
    const q = h('div', { class: 'q' }), floor = h('div', { class: 'jfloor' }), say = h('div', { class: 'jsay' }), fb = h('div', { class: 'fb' });
    const card = h('div', { class: 'jcard' }, ...Object.values(JIAO).map(k => h('div', {}, h('span', { class: 'jpair', html: k.up.map(jiaoBlock).join('') }), h('b', {}, k.en))));
    const show = () => {
      const r = t.rounds[i], hand = h('button', { class: 'jhand', 'aria-label': 'Drop the blocks', html: jiaoBlock(0) + jiaoBlock(0), onclick: drop });
      q.replaceChildren(h('span', { class: 'cjk', html: rubyHTML(r.q) }), h('small', {}, r.en)); fb.textContent = 'Tap the blocks to drop them.'; say.replaceChildren(); floor.className = 'jfloor'; floor.replaceChildren(hand);
      function drop() {
        if (hand.disabled) return; hand.disabled = true; fb.textContent = '';
        const land = JIAO[r.lands].up; floor.className = 'jfloor down'; floor.replaceChildren(...land.map((f, k) => h('div', { class: 'jb jb' + k, html: jiaoBlock(f) })));
        setTimeout(clack, 520); setTimeout(ask, window.__fast ? 0 : 950);
      }
    };
    const ask = () => {
      const r = t.rounds[i]; fb.textContent = 'What does the god say?';
      say.replaceChildren(...Object.entries(JIAO).map(([k, v]) => h('button', { class: 'choice cjk', 'data-k': k, html: rubyHTML(v.zh), onclick: e => {
        if (k !== r.lands) { tries++; e.currentTarget.disabled = true; fb.textContent = 'Look at the blocks. ' + JIAO[r.lands].why; return; }
        pop(k === 'yes' ? 880 : 420); say.replaceChildren(); i++;
        if (i < t.rounds.length) { fb.replaceChildren(h('span', {}, r.after), h('button', { class: 'choice go jnext', onclick: show }, 'Ask again')); return; }
        track('zh:read', !tries, t.title); fb.textContent = r.after + plusCoins(reward(true, tries < 2 ? t.rounds.length * 2 + 1 : 3, t.title)); contBtn(p, done, true);
      } })));
    };
    p.append(q, h('div', { class: 'jrow' }, card, floor), say, fb); show();
    window.__match = { solve: () => { while (i < t.rounds.length) { const n = p.querySelector('.jnext'); if (n) n.click(); ask(); say.querySelector(`[data-k="${t.rounds[i].lands}"]`).click(); } } };
  });
};
// Two blocks fall on the floor of the picture.
const jiaoAct = k => () => { setTimeout(clack, 520); return h('div', { class: 'jact' }, ...JIAO[k].up.map((f, n) => h('div', { class: 'jb jb' + n, html: jiaoBlock(f) }))); };
Object.assign(ACTS, { jiaoyes: jiaoAct('yes'), jiaoha: jiaoAct('ha') });
Object.assign(BG, { riceshop: { sky: '#f7dfc8', ground: '#b98b62', where: 'A lunch shop, Taoyuan' } });
Object.assign(SCENE_KIND, { riceshop: 'indoor' });

EPISODES.push(shortWear(SHORT({ id: 'blocks', title: 'Two Red Blocks', zh: '擲筊', flag: '🇹🇼', cover: '🍜', color: '#ffe3c2', needs: ['ep5'], at: { map: 'tw', pin: 'temple', who: ['ama'] }, start: 'oranges',
  scenes: {
    oranges: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['_', '外婆 is at the temple. She has some oranges for the god. 包包 can smell them.'],
      ['bao', { zh: '我餓了。', en: 'I am hungry.' }],
      ['ama', { zh: '你吃了你的午餐，也吃了我的午餐！', en: 'You ate your lunch. Then you ate MY lunch!' }, { mood: 'cross' }],
      ['bao', { zh: '我可以再吃一次午餐嗎？', en: 'Can I have lunch one more time?' }],
      ['ama', { zh: '不可以！', en: 'No, you can not!' }, { mood: 'cross' }],
      ['_', 'Clack, clack! 廟婆婆 drops two red blocks on the floor. She looks at them and nods.', { act: 'jiaoyes', mood: { ama: '' } }],
      ['bf', { zh: '她在做什麼？', en: 'What is she doing?' }],
      ['ama', { zh: '她在問神明。神明說可以。', en: 'She asked the god something. The god said yes.' }],
      ['_', '包包 looks at 外婆. He looks at the god. He thinks for a long time.'],
      ['bao', { zh: '神明比外婆大嗎？', en: 'Is the god bigger than 外婆?' }],
      ['ama', { zh: '當然！', en: 'Of course!' }, { mood: 'laugh' }],
      ['bao', { zh: '我要問神明！', en: 'I want to ask the god!' }, { mood: 'laugh' }]
    ], go: 'sign' },
    sign: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['keeper', { zh: '等一下。你會問嗎？', en: 'Wait. Do you know how to ask?' }],
      ['_', '廟婆婆 has a sign that says 問 (ask). It is a mouth in a door. But it is so old that the mouth has rubbed off.'],
      ['bf', { zh: '現在只有門！', en: 'Now it is just a door!' }]
    ], task: { kind: 'hanzi', c: '口', show: true, title: '✍️ The old sign', ask: 'Paint 口 (mouth) back in the door.' }, then: 'name' },
    name: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['keeper', { zh: '先說你是誰，住在哪裡。', en: 'First, say who you are and where you live.' }],
      ['bao', { zh: '我是包包。我住在一個包包裡。', en: 'I am 包包. I live in a bag.' }],
      ['_', '廟婆婆 looks at Butterfly\'s bag. Then she gives him the blocks.']
    ], task: { kind: 'jiao', title: '包包 asks the god', rounds: [
      { q: '我可以再吃一次午餐嗎？', en: 'Can I have lunch one more time?', lands: 'ha', after: '包包 does not see what is so funny.' },
      { q: '我可以吃一個很小的午餐嗎？', en: 'Can I have a very small lunch?', lands: 'no', after: '包包 thinks again.' },
      { q: '我可以吃明天的早餐嗎？', en: 'Can I have breakfast for tomorrow?', lands: 'no', after: '外婆 takes the blocks away.' }] }, then: 'grr' },
    grr: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['ama', { zh: '不要一直問！', en: 'Stop asking!' }, { mood: 'cross' }],
      ['bao', { zh: '神明跟外婆說的一樣。', en: 'The god says the same as 外婆.' }, { mood: 'sad' }],
      ['_', 'GRRRRRR. What was that? They all look at 包包.', { mood: { ama: 'shocked', bf: 'shocked' } }],
      ['bao', { zh: '不是我！', en: 'It was not me!' }, { mood: 'shocked' }],
      ['_', 'GRRRRRR. It is 外婆\'s tummy.', { mood: { bf: '' } }],
      ['bf', { zh: '外婆，你還沒吃午餐！', en: '外婆, you have not had lunch!' }],
      ['ama', { zh: '沒關係。我不餓。', en: 'It is OK. I am not hungry.' }, { mood: 'laugh' }],
      ['_', 'GRRRRRR.'],
      ['bao', { zh: '我要再問一次。最後一次！', en: 'I will ask one more time. The last time!' }]
    ], task: { kind: 'build', zh: true, title: '🙏 The last time', ask: 'What will 包包 ask the god?', answer: '外婆 可以 吃 午餐 嗎', decoys: ['我', '早餐'], say: '外婆可以吃午餐嗎？',
      odd: { '我': 'He has asked that. The god laughed.', '早餐': 'It is two o\'clock. That is a bit late for breakfast.' } }, then: 'last' },
    last: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['_', '包包 holds the blocks. He shuts his eyes.']
    ], task: { kind: 'jiao', title: 'One more time', rounds: [{ q: '外婆可以吃午餐嗎？', en: 'Can 外婆 have lunch?', lands: 'yes', after: '包包 jumps up and down!' }] }, then: 'yes' },
    yes: { bg: 'temple', cast: ['bf', 'bao', 'ama', 'keeper'], lines: [
      ['bao', { zh: '神明說可以！', en: 'The god said yes!' }, { mood: 'laugh' }],
      ['ama', { zh: '好，好，好。我去吃。', en: 'OK, OK, OK. I will go and eat.' }, { mood: 'laugh' }]
    ], ask: 'What will 外婆 have?', choose: [{ t: 'Beef noodles', go: 'noodle' }, { t: 'Pork on rice', go: 'pork' }] },
    noodle: { bg: 'riceshop', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', '外婆 gets a big bowl of beef noodles. It is a VERY big bowl.', { look: { ama: 'noodlebowl' } }],
      ['ama', { zh: '麵好多！我吃不完。', en: 'So many noodles! I can not eat them all.' }]
    ], go: 'help' },
    pork: { bg: 'riceshop', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', '外婆 gets a big bowl of pork on rice. It is a VERY big bowl.', { look: { ama: 'ricebowl' } }],
      ['ama', { zh: '飯好多！我吃不完。', en: 'So much rice! I can not eat it all.' }]
    ], go: 'help' },
    help: { bg: 'riceshop', cast: ['bf', 'bao', 'ama'], lines: [
      ['bao', { zh: '我可以幫忙！', en: 'I can help!' }, { mood: 'laugh' }],
      ['_', 'Slurp, slurp, slurp. Burp.', { look: { bao: 'emptybowl' }, mood: { ama: 'shocked' } }],
      ['bf', { zh: '你吃了三次午餐！', en: 'You have had lunch three times!' }],
      ['bao', { zh: '神明知道嗎？', en: 'Does the god know?' }, { mood: 'scared' }]
    ], go: 'haha' },
    haha: { bg: 'temple', cast: ['keeper'], lines: [
      ['_', 'Back at the temple, it is very quiet. Clack, clack! Two blocks fall off the table.', { act: 'jiaoha', mood: 'shocked' }]
    ], end: { coins: 10, text: '哈哈！' } }
  } })));
