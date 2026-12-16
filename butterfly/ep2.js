/* Episode 2 — Ah-ma's Kitchen (Taiwan)
   Mostly Chinese: bopomofo, characters, a little story in characters, and
   a conversation. One English bit (a postcard home). */
Object.assign(CAST, {
  wang: { n: 'Uncle Wang', zh: '王伯伯', e: '🧔🏻‍♂️', c: '#dbe8f3', bio: 'Sells fish at the morning market. Shouts the price of everything, even when nobody asks.' },
  hua:  { n: 'Auntie Hua', zh: '花阿姨', e: '👩🏻‍🌾', c: '#f9e0ec', bio: 'Sells flowers. Talks to every flower by name. The flowers do not answer. Yet.' },
  cai:  { n: 'Mrs Tsai', zh: '蔡太太', e: '👵🏼', c: '#e3f2d6', bio: 'Sells vegetables. Knows everything that happens in the market. Tells everyone.' }
});
Object.assign(BG, {
  plane:    { sky: '#bfe0ff', ground: '#e9eef3', props: ['☁️', '🪟', '✈️', '☁️'], where: 'Next to a plane, over the sea' },
  twstreet: { sky: '#ffeccc', ground: '#c9c1b6', props: ['🛵', '🏮', '🛵', '🏪', '🛵'], where: 'Ah-ma\'s street, Taiwan' },
  twpark:   { sky: '#e1f5d9', ground: '#b8d99a', props: ['🌳', '🥭', '🌳', '♟️'], where: 'The little park, Taiwan' }
});
ZY_EXTRA['做'] = 'ㄗㄨㄛˋ'; ZY_EXTRA['夜'] = 'ㄧㄝˋ'; ZY_EXTRA['市'] = 'ㄕˋ'; ZY_EXTRA['買'] = 'ㄇㄞˇ'; ZY_EXTRA['杯'] = 'ㄅㄟ'; ZY_EXTRA['兩'] = 'ㄌㄧㄤˇ'; ZY_EXTRA['條'] = 'ㄊㄧㄠˊ';

EPISODES.push({
  id: 'ep2', title: 'Ah-ma\'s Kitchen', zh: '阿嬤的廚房', flag: '🇹🇼', cover: '🥟', color: '#fde3cf',
  start: 'fly',
  scenes: {
    fly: { bg: 'sky', cast: ['bf'], lines: [
      ['_', 'Butterfly flaps and flaps over the sea.'],
      ['_', 'It is a long way to Taiwan. Her wings get sore.'],
      ['bf', 'I need a rest. Look! A plane!'],
      ['_', 'She lands on the wing of a plane. She peeks in the window at seat 7B.'],
      ['baron', 'Mwa ha ha. Soon all of Taiwan will be broccoli. Now, my snack.'],
      ['_', 'It is the Baron! He is eating a big bowl of broccoli for fun.']
    ], ask: 'What will Butterfly do?', choose: [
      { t: '😝 Pull a silly face at the window', go: 'face' },
      { t: '✊ Knock on the window', go: 'knock' }] },
    face: { bg: 'plane', cast: ['bf', 'baron'], lines: [
      ['_', 'Butterfly sticks out her tongue and crosses her eyes. It is the silliest face in the world.'],
      ['baron', 'AAAH! A face! On the WING!'],
      ['_', 'The Baron jumps. The broccoli goes up. It lands on his head.'],
      ['baron', 'My monocle! My snack! My DIGNITY!']
    ], go: 'land' },
    knock: { bg: 'plane', cast: ['bf', 'baron'], lines: [
      ['_', 'Butterfly knocks on the window. Knock, knock, knock!'],
      ['baron', 'Who is there?'],
      ['bf', 'Butterfly!'],
      ['baron', 'Butterfly who?'],
      ['bf', 'Butterfly... is going to STOP you!'],
      ['_', 'The Baron is so cross, he sits on his broccoli. Squish.']
    ], go: 'land' },
    land: { bg: 'twstreet', cast: ['bf'], lines: [
      ['_', 'Butterfly lands in Taiwan. It is hot and sticky. Scooters zoom past. Beep, beep!'],
      ['_', 'Butterfly flies down a little street to Ah-ma\'s house.'],
      ['ama', { hok: 'jiapa', en: 'Have you eaten yet?' }],
      ['bf', { zh: '阿嬤！我還沒吃！', en: 'Ah-ma! I have not eaten yet!' }],
      ['ama', { zh: '太瘦了！快來吃！', en: 'Too thin! Come and eat, quick!' }],
      ['_', 'Ah-ma thinks that everyone is too thin. She thinks the fridge is too thin.']
    ], go: 'table' },

    table: { bg: 'amahouse', cast: ['bf', 'ama'], lines: [
      ['_', 'Ah-ma has made a LOT of food.']
    ], task: { kind: 'zhstory', title: '📖 Ah-ma\'s table',
      text: '阿嬤做了很多菜。有一條大魚，有三個小包子，還有一杯水。',
      ask: { zh: '什麼是大的？' },
      options: [{ e: '🐟', ok: true, why: '大魚 — a big fish.' }, { e: '🥟', why: '小包子 — the buns are 小, little.' }, { e: '💧', why: '一杯水 is a cup of water. Not big.' }] },
      then: 'bao' },

    bao: { bg: 'amahouse', cast: ['bf', 'ama', 'bao'], lines: [
      ['_', 'Butterfly picks up a bun with her chopsticks. Then the bun talks!'],
      ['bao', { zh: '不要吃我！', en: 'Don\'t eat me!' }],
      ['bf', 'AAAH! A talking bun!'],
      ['bao', { zh: '我不是包子。我是包包！', en: 'I am not a bun. I am Bao Bao!' }],
      ['_', 'Bao Bao is a soup dumpling. He jumped out of the steamer and never went back.'],
      ['bao', { zh: '我看到一個綠色的人！', en: 'I saw a green man!' }],
      ['bf', 'The Baron! Where?'],
      ['bao', { zh: '在市場！', en: 'At the market!' }],
      ['ama', { zh: '好啊，去市場。幫阿嬤買東西。', en: 'Good, go to the market. Buy things for Ah-ma.' }],
      ['_', 'Ah-ma gives Butterfly a list. It is in Chinese.']
    ], go: 'market' },

    market: { bg: 'market', cast: ['bf', 'bao'], lines: [
      ['_', 'Butterfly and Bao Bao go to the morning market. It is loud and busy. It smells of fish and flowers.'],
      ['bao', { zh: '好多人！', en: 'So many people!' }],
      ['bf', 'Ah-ma\'s list says: fish, flowers, and ask Ah-gong. Let\'s go!']
    ], leads: { ask: 'Where will you go first?', need: 3, then: 'cai', thenT: 'Ask Mrs Tsai about the green man ▸',
      list: [{ id: 'fish', t: '🐟 The fish stall', go: 'fish' }, { id: 'flower', t: '🌸 The flower stall', go: 'flower' }, { id: 'agong', t: '👴🏻 Find Ah-gong in the park', go: 'agong' }, { id: 'card', t: '✉️ Send a postcard to Captain Cocoa', go: 'card' }] } },

    fish: { bg: 'market', cast: ['bf', 'bao', 'wang'], props: ['🐟', '🐠', '🦐', '🐟', '🦑'], lines: [
      ['wang', { zh: '魚！魚！便宜的魚！', en: 'Fish! Fish! Cheap fish!' }],
      ['_', 'Uncle Wang shouts very loud. A fish on the table winks at Butterfly.'],
      ['bf', 'Did that fish just wink?'],
      ['wang', { zh: '你要什麼？', en: 'What do you want?' }]
    ], task: { kind: 'zy', c: '魚', ask: 'Write Ah-ma\'s order in ㄅㄆㄇ so Uncle Wang can read it.' }, then: 'fish2' },
    fish2: { bg: 'market', cast: ['bf', 'bao', 'wang'], props: ['🐟', '🐠', '🦐', '🐟', '🦑'], lines: [
      ['wang', { zh: '好！一條大魚！', en: 'Good! One big fish!' }],
      ['_', 'He wraps it up. The fish winks again. Bao Bao winks back.'],
      ['bao', { zh: '他是我的朋友。', en: 'He is my friend.' }]
    ], back: true },

    flower: { bg: 'market', cast: ['bf', 'bao', 'hua'], props: ['🌸', '🌻', '🌷', '🌹', '🌼'], lines: [
      ['hua', { zh: '早安！你好！', en: 'Good morning! Hello!' }],
      ['_', 'Auntie Hua talks to all her flowers. "Good morning, Rose. Good morning, Lily."'],
      ['bf', 'Ah-ma needs flowers for the temple.']
    ], task: { kind: 'zhpick', c: '花', from: ['花', '草', '樹'], ask: 'Auntie Hua has three signs. Which one says flower?' }, then: 'flower2' },
    flower2: { bg: 'market', cast: ['bf', 'bao', 'hua'], props: ['🌸', '🌻', '🌷', '🌹', '🌼'], lines: [
      ['hua', { zh: '你很好！', en: 'You are very good!' }],
      ['_', 'She gives Butterfly a big bunch of flowers. Bao Bao sneezes. Achoo!'],
      ['bao', { zh: '我不喜歡花！', en: 'I don\'t like flowers!' }]
    ], back: true },

    agong: { bg: 'twpark', cast: ['bf', 'bao', 'agong'], lines: [
      ['_', 'Ah-gong sits under a big mango tree. He is playing chess, but there is no one with him.'],
      ['agong', { zh: '我在等我的朋友。他……', en: 'I am waiting for my friend. He...' }],
      ['_', 'Ah-gong falls asleep as he is talking. Zzzz.'],
      ['bao', 'Zzzz?'],
      ['bf', 'A fruit tree! That means it is time for Chinese.'],
      ['_', 'Ah-gong wakes up.'],
      ['agong', { zh: '……是一棵樹。你會寫「木」嗎？', en: '...is a tree. Can you write 木?' }]
    ], task: { kind: 'hanzi', c: '木', show: true, ask: 'Ah-gong wants to see you write 木 (tree) in the dirt.' }, then: 'agong2' },
    agong2: { bg: 'twpark', cast: ['bf', 'bao', 'agong'], lines: [
      ['agong', { zh: '很好！兩個木是「林」。三個木是「森」！', en: 'Very good! Two 木 make 林 (woods). Three 木 make 森 (forest)!' }],
      ['bf', 'Ah-gong, did you see a green man?'],
      ['agong', { zh: '綠色的人？我看到……', en: 'A green man? I saw...' }],
      ['_', 'Ah-gong is asleep again. A mango falls on his head. He does not wake up.'],
      ['_', 'Butterfly eats the mango. It is so sweet! She keeps the seed in her bag.'],
      { give: 'seed' },
      ['bao', { zh: '種下去，它會長大！', en: 'Plant it and it will grow!' }]
    ], back: true },

    card: { bg: 'twstreet', cast: ['bf', 'bao'], lines: [
      ['bf', 'I will send a postcard to Captain Cocoa. He will be worried.'],
      ['bao', { zh: '可可是誰？', en: 'Who is Cocoa?' }],
      ['bf', 'A choc bar with a cape. You would like him. He melts a lot.']
    ], task: { kind: 'build', title: '✉️ A postcard home', ask: 'Make the postcard say: I am in Taiwan with Ah-ma.', answer: 'I am in Taiwan with Ah-ma', decoys: ['the', 'fish'] }, then: 'card2' },
    card2: { bg: 'twstreet', cast: ['bf', 'bao'], lines: [
      ['_', 'Butterfly sends the card. Back in Melbourne, Captain Cocoa is still under the shelf.']
    ], back: true },

    cai: { bg: 'market', cast: ['bf', 'bao', 'cai'], props: ['🥬', '🥕', '🌽', '🥦', '🍆'], lines: [
      ['_', 'Mrs Tsai sells vegetables. She knows everything that happens in the market.'],
      ['cai', { zh: '你們找綠色的人嗎？', en: 'Are you looking for the green man?' }],
      ['_', 'She shows them her notebook. Mrs Tsai writes everything down.']
    ], task: { kind: 'zhstory', title: '📖 Mrs Tsai\'s notebook',
      text: '今天早上，一個綠色的大人來了。他買了很多菜。他說：「我要去夜市！」',
      ask: 'Where is the green man going? (Read the ㄅㄆㄇ: ㄧㄝˋ ㄕˋ)',
      options: [{ e: '🏮', ok: true, why: '夜市 — the night market!' }, { e: '🏫', why: 'School is 學校. It does not say that.' }, { e: '🌊', why: 'The sea is 海. It does not say that.' }] },
      then: 'truck' },

    truck: { bg: 'twstreet', cast: ['bf', 'bao', 'ama'], sound: 'elise', lines: [
      ['_', 'They walk back to Ah-ma\'s house. Then they hear a song. Da-da-da-da-da!'],
      ['bao', { zh: '垃圾車來了！', en: 'The rubbish truck is coming!' }],
      ['_', 'In Taiwan, the rubbish truck plays a song. When it comes, everyone runs out with a bag of rubbish.'],
      ['ama', { zh: '快！快！', en: 'Quick! Quick!' }]
    ], ask: 'What will you do?', choose: [
      { t: '🗑️ Grab Ah-ma\'s rubbish bag and run!', go: 'runbag' },
      { t: '🙈 Hide under the table', go: 'hide' }] },
    runbag: { bg: 'twstreet', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', 'Butterfly grabs the bag and runs. Bao Bao runs too. Ah-ma runs too, in her slippers.'],
      ['_', 'They throw the bag in the truck just in time.'],
      ['ama', { zh: '你真好！再吃一碗！', en: 'You are so good! Eat another bowl!' }]
    ], go: 'night' },
    hide: { bg: 'amahouse', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', 'Butterfly hides under the table. Ah-ma finds her in one second.'],
      ['ama', { zh: '出來！', en: 'Come out!' }],
      ['_', 'Ah-ma runs to the truck with the bag and with Butterfly. She throws in the bag, but not Butterfly. Phew!']
    ], go: 'night' },

    night: { bg: 'amahouse', cast: ['bf', 'bao', 'ama'], lines: [
      ['bf', 'Ah-ma, the Baron is going to the night market. We must go too!'],
      ['ama', { zh: '晚上去夜市，要先吃飽！', en: 'If you go to the night market tonight, eat first!' }],
      ['bao', { zh: '我們去夜市！', en: 'We go to the night market!' }],
      ['ama', { zh: '這個手機給你。要打電話給阿嬤喔！', en: 'This phone is for you. Ring Ah-ma!' }],
      { give: 'phone' },
    ], end: { coins: 20, text: 'Tonight: the night market.' } }
  }
});
