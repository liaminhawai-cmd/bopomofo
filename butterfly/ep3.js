/* Episode 3 — Night Market Showdown (Taipei)
   A mix: MRT signs and orders in Chinese, a claw machine and a wanted poster
   in English, Japanese tourists (listening only), and the big finish. */
Object.assign(CAST, {
  lady: { n: '捷運阿姨', zh: '捷運阿姨', e: '👩🏻‍💼', c: '#e4ecf4', bio: 'She rides the MRT every day. She knows ALL the rules.' }
});
Object.assign(BG, {
  nightgate: { sky: '#241d4d', ground: '#4a3a5e', where: 'The night market, Taipei', dark: true },
  claw: { sky: '#ffe3f1', ground: '#e6c7dc', where: 'A claw machine shop, Taipei' },
  stall: { sky: '#3a2f5c', ground: '#5a4a66', where: 'The stinky tofu stall', dark: true }
});
Object.assign(ZY_EXTRA, { '捷': 'ㄐㄧㄝˊ', '運': 'ㄩㄣˋ', '能': 'ㄋㄥˊ', '西': 'ㄒㄧ', '東': 'ㄉㄨㄥ', '要': 'ㄧㄠˋ', '起': 'ㄑㄧˇ' });

EPISODES.push({
  id: 'ep3', at: { map: 'tw', pin: 'night' }, title: 'Night Market Showdown', zh: '夜市大對決', flag: '🇹🇼', cover: '🏮', color: '#d9d2f2',
  start: 'mrt',
  scenes: {
    mrt: { bg: 'mrt', cast: ['bf', 'bao'], lines: [
      { map: 'tw', from: 'house', to: 'mrt', ask: 'The Baron is at the night market! It is far away. Take the train. Go to the 捷運!' },
      { later: 'night' },
      ['_', 'At night, Butterfly and 包包 take the MRT. It is a fast train to Taipei.'],
      ['_', 'The train is clean and quiet. There is a line on the floor, and everyone stands on the line.'],
      ['_', 'You must not shout on the train. So 包包 whispers.'],
      { catch: '我餓了。', who: 'bao', ask: 'What did he say?', yes: 'Yes! He is hungry. He is always hungry.', not: [['我累了。', 'Butterfly finds him a seat. 包包 shakes his head.'], ['我熱了。', 'Butterfly fans him with her wings. 包包 shakes his head.']] },
      ['_', '包包 gets out a snack. A lady looks at him. She looks at him a LOT.', { in: ['lady'] }],
      ['lady', { zh: '捷運上不能吃東西！', en: 'You can\'t eat on the MRT!' }, { mood: 'cross' }]
    ], task: { kind: 'reply', who: 'lady', line: { zh: '捷運上不能吃東西！' }, me: 'bao', title: '💬 What does 包包 say?',
      options: [{ zh: '不好意思！', ok: true, back: '好。下次不可以喔！', why: '不好意思 means "Sorry!" She says, "OK. Not next time!"' },
        { zh: '我要吃！', back: '不可以！', why: '我要吃 means "I want to eat!" She says, "You may not!"' },
        { zh: '你好！', back: '你好。不可以吃！', why: '你好 means "Hello!" She says hello back. She is still cross.' }] },
      then: 'mrt2' },
    mrt2: { bg: 'mrt', cast: ['bf', 'bao', 'lady'], lines: [
      ['bao', { zh: '不好意思……可是，我是吃的東西！', en: 'Sorry... but I AM something to eat!' }],
      ['_', 'The lady thinks about this for a very long time. Then she gets off the train.', { out: ['lady'] }],
      ['bf', { zh: '我們到了！出口在哪裡？', en: 'This is our stop! Which way is out?' }]
    ], task: { kind: 'zhpick', c: '出', pics: { '出': ['🚶', 'way OUT'], '入': ['🚉', 'way IN'] }, ask: 'Two signs: 出口 and 入口. Which way is out?' }, then: 'arrive' },

    arrive: { way: 'up', bg: 'nightgate', cast: ['bf', 'bao'], lines: [
      ['_', 'They get to the night market. It has lots of lights and lots of smells.'],
      ['bao', { zh: '哇！好香喔！', en: 'Wow! It smells so good!' }],
      ['bf', 'The Baron is hiding in here. We must find him! And maybe have one snack.'],
      ['bao', { zh: '十個！', en: 'Ten snacks!' }],
      { pick: 'snack', e: '🍢', ask: 'Butterfly can have ONE snack. Which one?', opts: [{ t: 'Stinky tofu', also: { snackzh: '臭豆腐' } }, { t: 'A fish ball', also: { snackzh: '魚丸' } }, { t: 'Bubble tea', also: { snackzh: '珍珠奶茶' } }] },
      ['bf', 'Yum! {snack}! Now let\'s find the Baron.'],
      ['bao', { zh: '{fish}在家等我們。', en: '{fish} is waiting for us at home.' }]
    ], leads: { map: 'night', then: 'chou', thenPin: 'tofu',
      // At any stall she can buy a snack, or ask for him, at any time. The tofu stall looks like all the others. Every clue takes some stalls away: not sweet, a red roof, food, a bad smell, next to the mango ice.
      walk: { ask: 'Where is the Baron?', at: { art: 'chou', e: '🍢' }, found: [['~chou', { zh: '噓！他在後面！', en: 'Shh! He is at the back!' }], ['_', 'There is green paint all over the ground. And a big net!']],
        stalls: { corn: { art: 'folk5', e: '🌽', no: { zh: '沒有喔，這裡只有玉米。', en: 'No, there is only corn here.' } }, pancake: { art: 'folk7', e: '🥞', no: { zh: '綠色的人？只有綠色的蔥！', en: 'A green man? Just green spring onions!' } }, mango: { art: 'folk6', e: '🍧', no: { zh: '這裡只有芒果！', en: 'There are only mangoes here!' } }, sugar: { art: 'folk1', e: '🍡', no: { zh: '沒有喔，這裡只有糖！', en: 'No, there are only sweets here!' } }, goldfish: { art: 'folk9', no: { zh: '這裡只有魚！', en: 'There are only fish here!' } }, pop: { art: 'folk9', no: { zh: '沒有看到喔！', en: 'I did not see him!' } }, chicken: { art: 'folk3', e: '🍗', no: { zh: '沒有喔，這裡只有雞！', en: 'No, there is only chicken here!' } }, balls: { art: 'folk2', e: '🍠', no: { zh: '他不在這裡喔！', en: 'He is not here!' } } } },
      list: [{ id: 'tea', pin: 'tea', who: 'lin', t: '林阿姨\'s bubble tea', go: 'tea', clue: { e: '🍬', no: 1, t: 'The Baron does not like sweet things.' } }, { id: 'yuki', pin: 'yuki', who: ['yuki', 'kenji'], t: 'The two tourists', go: 'yuki', clue: { e: '<svg viewBox="0 0 60 50"><path d="M4 30 L14 8 H46 L56 30Z" fill="#e5383c" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/><path d="M12 30 V46 M48 30 V46" stroke="#3b2a3d" stroke-width="5"/></svg>', t: 'He ran under a red roof.' } }, { id: 'claw', pin: 'claw', t: 'The claw machines', go: 'claw', clue: { e: '🧦', t: 'His sock smells very, very bad. What smells like that?' } }, { id: 'poster', pin: 'crowd', t: 'Read the poster to the crowd', go: 'poster', clue: { e: '🥭', t: 'He is next to the mango ice.' } }, { id: 'note', pin: 'note', t: 'A torn-up note', go: 'note', clue: { e: '🍴', t: 'He is at a stall with food.' } }] } },

    note: { bg: 'night', cast: ['bf', 'bao'], lines: [
      ['_', '包包 finds a note on the ground. It has a green thumb print on it. But it is torn into little bits!'],
      ['bao', { zh: '是綠色的人的！', en: 'It is the green man\'s!' }]
    ], task: { kind: 'radicals', title: '🧩 The Baron\'s torn note', intro: 'Drag each piece to its place.',
      chars: [{ c: '好', parts: [['女', 0, 2], ['子', 3, 5]] }, { c: '吃', parts: [['口', 0, 2], ['乞', 3, 5]] }], extra: ['木', '日'], meaning: 'Yummy!' }, then: 'note2' },
    note2: { bg: 'night', cast: ['bf', 'bao'], lines: [
      ['bao', { zh: '好吃？什麼好吃？', en: 'Yummy? What is yummy?' }],
      ['bf', 'It must be food. So he is at a stall with food!']
    ], back: true },

    tea: { bg: 'night', cast: ['bf', 'bao', 'lin'], lines: [
      ['lin', { zh: '歡迎！要喝什麼呢？', en: 'Welcome! What would you like to drink?' }],
      ['_', '林阿姨 can keep every order in her head. She remembers what 外婆 ordered when 外婆 was six.'],
      ['bao', { zh: '我要大杯的！', en: 'I want a big one!' }],
      ['lin', { zh: '麻煩寫一下喔。', en: 'Please write it down.' }]
    ], task: { kind: 'zy', c: '大', ask: '包包 wants a BIG one. Write 大 in ㄅㄆㄇ on 林阿姨\'s order slip.' }, then: 'tea2' },
    tea2: { bg: 'night', cast: ['bf', 'bao', 'lin'], lines: [
      ['_', '林阿姨 makes a bubble tea as big as 包包. 包包 climbs in.', { look: { bao: 'cup' } }],
      { tap: 'bao', how: 'shake', ask: 'A bubble tea needs a good shake. Tap 包包!' },
      ['bao', { zh: '我好暈！', en: 'I am so dizzy!' }, { mood: 'shocked' }],
      ['lin', { zh: '綠色的人？他買了十杯綠茶。', en: 'A green man? He bought ten green teas.' }],
      ['bf', { zh: '十杯綠茶？好奇怪喔！', en: 'Ten green teas? How weird!' }, { mood: 'shocked' }],
      ['lin', { zh: '他不喜歡甜的。', en: 'He does not like sweet things.' }],
      ['lin', { zh: '這張卡給你，下次再來喔！', en: 'Take this card. Come again!' }],
      ['bf', { zh: '謝謝阿姨！', en: 'Thank you, Auntie!' }],
      { give: 'tea' }
    ], back: true },

    yuki: { bg: 'night', cast: ['bf', 'bao', 'yuki', 'kenji'], lines: [
      ['_', 'Two kids from Japan are on holiday. Yuki takes a photo of every snack. Kenji eats every snack.', { feed: ['kenji', '🍡🍢🍙🍤'] }],
      ['yuki', { ja: 'おいしい！', en: '' }],
      ['bf', 'I think she likes the food.']
    ], task: { kind: 'listen', lang: 'ja', say: 'おいしい！', title: '👂 What did Yuki say?',
      options: [{ e: '😋', label: 'Yummy!', ok: true }, { e: '😴', label: 'I am sleepy.' }, { e: '😡', label: 'I am cross!' }] },
      then: 'yuki2' },
    yuki2: { bg: 'night', cast: ['bf', 'bao', 'yuki', 'kenji'], lines: [
      ['kenji', 'Hello! We speak a bit of English. We saw a big green man!'],
      ['yuki', 'He had a big net. And green paint. He said "Mwa ha ha" a lot.'],
      ['kenji', 'He ran away. He hid under a red roof!'],
      ['yuki', { ja: 'さようなら！', en: 'Goodbye!' }],
      ['_', 'Kenji eats his twelfth bubble tea and waves.', { feed: ['kenji', '🧋'] }]
    ], back: true },

    claw: { bg: 'claw', cast: ['bf', 'bao'], lines: [
      ['_', 'Next is a shop with claw machines. In one of them is a green sock. Butterfly looks at it again.'],
      ['bf', 'That is one of the Baron\'s ten socks! It is a clue!', { mood: 'shocked' }],
      ['bao', { zh: '我們來夾！', en: 'Let\'s grab it!' }],
      ['_', 'There is a sign on the machine.']
    ], task: { kind: 'claw', title: '🕹️ The claw machine',
      text: 'Put in one coin. Push the stick. Stop when the claw is over the thing you want. Then push the green button. Do NOT push the red button.' },
      then: 'claw2' },
    claw2: { set: { sockspot: 'in the claw machine' }, bg: 'claw', cast: ['bf', 'bao'], lines: [
      ['_', 'That claw drops the sock every time. So 包包 climbs in to help.', { out: ['bao'], act: 'clawin' }],
      ['_', 'The claw goes down. It grabs 包包!', { act: 'clawgrab' }],
      ['bao', { zh: '救命啊！', en: 'Help!' }, { act: 'clawbao' }],
      ['_', '包包 drops out of the slot with the sock. He is fine, but he is a bit squashed.', { in: ['bao'], look: { bao: 'squash' }, act: 'clawout' }],
      ['bf', 'Poo! This sock smells SO bad! Where has he been?', { look: { bf: 'sock', bao: 'squash' }, act: 'clawdone' }]
    ], back: true },

    poster: { bg: 'night', cast: ['bf', 'bao'], lines: [
      ['_', 'Butterfly makes a WANTED poster. 包包 wants to read it to the crowd. He is still learning to read English. You read it first!']
    ], task: { kind: 'fixread', who: 'bao', face: 'baron', title: '📢 包包 reads the poster',
      text: 'He is green and mean. He has lots of chocs. If you see him, shout!',
      said: 'He is clean and neat. He has lots of socks. If you see him, shout!',
      fix: [['clean', 'green'], ['neat', 'mean'], ['socks', 'chocs']],
      ask: '"He sounds lovely!" says the crowd. Oh no! What did the poster say? Drag the right words onto the wrong ones.' }, then: 'poster2' },
    poster2: { bg: 'night', cast: ['bf', 'bao'], lines: [
      ['_', '"Oh! THAT man!" says the crowd. A man with a fish ball says, "He is next to the mango ice!"'],
      ['bao', { zh: '謝謝！', en: 'Thank you!' }]
    ], back: true },

    chou: { bg: 'stall', cast: ['bf', 'bao', 'chou'], lines: [
      ['bf', 'Shhh. The Baron must not hear us. Not one sound.', { mood: 'scared' }],
      ['ringer', { zh: '外婆來了！', en: '外婆 is here!' }, { play: 'ringer' }],
      ['_', 'The noise comes from the bag! All over the night market, people look round for 外婆. They sit up straight and hide their snacks.', { mood: { bf: 'shocked', bao: 'shocked' } }],
      { use: 'phone', goal: 'Find the thing that is ringing.', hint: '外婆 gave it to you.', ask: 'It will not stop! He will HEAR us!', no: { library: 'She holds up a library book. A library is quiet. The bag is not.', seed: 'The seed likes the song. It wants to hear it again.', tea: 'You cannot give a tea to a noise.', map: 'The map says, "The noise is here." Yes. She knew that.', riddles: '"What is green and loud?" says the card. Not now!', casebook: 'She writes, "It is very loud." It is still very loud.' } },
      ['_', 'They get to the stinky tofu stall. The smell is so big that it has its own rain cloud.'],
      ['_', '周老闆 cannot smell a thing. He is the happiest man in Taipei.'],
      ['chou', { zh: '要不要吃臭豆腐？', en: 'Do you want some stinky tofu?' }]
    ], task: { kind: 'reply', who: 'chou', line: { zh: '要不要吃臭豆腐？' }, title: '💬 Answer 周老闆',
      options: [{ zh: '好，我要一份！', ok: true, back: '好！馬上來！', why: '好，我要一份 means "OK, I want one!" He says, "Coming right up!"' },
        { zh: '這是你的腳嗎？', back: '不是！是豆腐！', why: '這是你的腳嗎 means "Is this your foot?" He says, "No! It is tofu!"' },
        { zh: '我要一個包子。', back: '沒有包子喔，只有豆腐。', why: '我要一個包子 means "I want a bun." He has no buns. And 包包 is looking at you.' }] },
      then: 'baron' },

    baron: { bg: 'night', cast: ['bf', 'bao', 'baron'], look: { baron: 'paintgun' }, lines: [
      ['_', 'Then they see him. The Baron is on top of the bubble tea stall with a paint gun.'],
      ['baron', 'Mwa ha ha! I will paint the WHOLE night market green! Then it will all be broccoli!', { mood: 'laugh' }],
      ['_', 'Splat! A stall goes green. Splat! A dog goes green. The dog is fine with it.'],
      ['bao', { zh: '怎麼辦？', en: 'What do we do?' }, { mood: 'scared' }],
      ['bf', 'Oh no! But I have a plan. I think.', { mood: 'scared' }]
    ], go: 'plan' },
    plan: { bg: 'night', cast: ['bf', 'bao', 'baron'], look: { baron: 'paintgun' }, lines: [],
      ask: 'What is the plan?', choose: [
        { t: '🍢 Throw the stinky tofu at him', go: 'tofu' },
        { t: '🧋 Give him a bubble tea', go: 'teaPlan', has: 'tea' },
        { t: '🪶 Tickle him', go: 'tickle' }] },
    teaPlan: { bg: 'night', cast: ['bf', 'bao', 'baron'], look: { baron: 'paintgun' }, lines: [
      { use: 'tea', goal: 'Find something that gets you a free tea.', hint: '林阿姨 gave it to you.', ask: 'I need a tea for the Baron. But I am NOT going to pay for it!', no: { phone: 'She rings 外婆. 外婆 can make him soup. It will take three hours.', seed: 'A mango tea! It will be ready when the tree is big. That is five years.', library: 'You can borrow a book. You cannot borrow a tea.', casebook: 'She writes, "Buy the Baron a tea." Then she rubs it out.' } },
      ['_', 'Butterfly gives the Baron a bubble tea.', { hot: 'baron', snd: 'pop', look: { baron: 'drink' } }],
      ['baron', 'Oh. Thank you. That is very kind.'],
      ['_', 'He had ten green teas before. This is number eleven. His tummy goes slosh.'],
      ['baron', 'Oh no. I need a wee. I need a WEE!', { mood: 'scared' }],
      ['_', 'He runs. He does not look where he runs. Plop! He falls into a bucket of fish balls.', { look: { baron: 'bucket' } }]
    ], go: 'sorry' },
    tickle: { bg: 'night', cast: ['bf', 'bao', 'baron'], look: { baron: 'paintgun' }, lines: [
      ['_', 'Butterfly flies up and tickles the Baron with her wing.', { hot: 'baron', how: 'shake' }],
      ['baron', 'Hee! Hee hee! Stop! Broccoli are not TICKLISH! Hee hee!', { mood: 'laugh' }],
      ['_', 'He laughs so much that he paints his own face green. But he is already green. So nothing happens.', { mood: { baron: 'laugh' } }],
      ['baron', 'Hee hee! Not the TUMMY!', { mood: 'laugh' }],
      ['_', 'He laughs so much that he falls off the stall. Plop! He lands in a bucket of fish balls.', { look: { baron: 'bucket' } }]
    ], go: 'sorry' },
    tofu: { bg: 'stall', cast: ['bf', 'bao', 'baron'], sound: 'ta', lines: [
      ['_', 'Butterfly throws the stinky tofu. It flies through the air. It lands on the Baron\'s nose.', { look: { baron: 'tofu' } }],
      ['baron', 'What is that SMELL?! It is worse than ME!', { mood: 'shocked' }],
      ['_', 'The Baron goes white. Then yellow. Then green again. Then he faints into a bucket of fish balls.', { look: { baron: 'bucket' } }],
      ['chou', { zh: '哈哈！我的豆腐最臭！', en: 'Ha ha! My tofu is the stinkiest!' }, { in: ['chou'], mood: 'laugh' }]
    ], go: 'sorry' },
    sorry: { way: 'fade', bg: 'stall', cast: ['bf', 'bao', 'baron'], look: { baron: 'bucket' }, lines: [
      ['bf', 'Now, Baron. You must say sorry.', { mood: 'cross' }]
    ], task: { kind: 'build', title: '✏️ The Baron says sorry', ask: 'Make the Baron say sorry.', answer: 'I am sorry I took the chocs', also: ['sorry I took the chocs', 'I am sorry I took chocs', 'sorry I took chocs', 'I took the chocs I am sorry'],
      odd: { not: '"I am NOT sorry!" says the Baron. That will not do.', cheese: 'He did not take any cheese. The cheese is cross with you.', 'I am sorry': '"Sorry for WHAT?" says Butterfly.', sorry: 'So far so good. Can he say a bit more?' }, decoys: ['not', 'cheese'] }, then: 'escape' },
    escape: { way: 'fade', bg: 'night', cast: ['bf', 'bao', 'baron'], look: { baron: 'bucket' }, lines: [
      ['baron', 'I am sorry I took the chocs. There. I said it.', { mood: 'cross' }],
      ['_', 'Then he jumps out of the bucket and onto a scooter. A fish ball is stuck on his monocle.', { look: { baron: 'scooter fishball' } }],
      ['baron', 'But I am NOT sorry about my next plan! See you in MELBOURNE! Mwa ha ha!', { mood: 'laugh' }],
      ['_', 'Zoom! He is gone.', { out: ['baron'] }],
      ['bao', { zh: '他去澳洲了！', en: 'He has gone to Australia!' }],
      ['lin', { zh: '謝謝你們！這張卡給你！', en: 'Thank you! This card is for you!' }, { in: ['lin'], lacks: 'tea' }],
      { give: 'tea' },
      ['bf', 'Then so are we. 包包, do you want to come to Melbourne?'],
      ['bao', { zh: '好！可是我要先吃一塊雞排。', en: 'Yes! But first I want a fried chicken.' }],
    ], end: { coins: 25, text: 'The Baron is heading back to Melbourne. What is his next plan?' } }
  }
});
