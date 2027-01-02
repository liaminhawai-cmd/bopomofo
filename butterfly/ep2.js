/* Episode 2 — 外婆's Kitchen (Taiwan)
   Mostly Chinese: bopomofo, characters, a little story in characters, and
   a conversation. One English bit (a postcard home). */
Object.assign(CAST, {
  wang: { n: '王伯伯', zh: '王伯伯', e: '🧔🏻‍♂️', c: '#dbe8f3', bio: 'He sells fish. FISH!' },
  hua:  { n: '花阿姨', zh: '花阿姨', e: '👩🏻‍🌾', c: '#f9e0ec', bio: 'She sells flowers. She knows all their names.' },
  pa:   { n: 'Airport speaker', zh: '廣播', e: '📢', c: '#e8eef6' },
  celery: { n: '老婆婆', zh: '老婆婆', e: '👵🏻', c: '#f1e6d6', bio: 'Brought her own celery from home. Do not touch the celery.' },
  cai:  { n: '蔡太太', zh: '蔡太太', e: '👵🏼', c: '#e3f2d6', bio: 'She sells vegetables. She will tell you a secret. She tells everyone.' }
});
Object.assign(BG, {
  plane:    { sky: '#bfe0ff', ground: '#e9eef3', where: 'Next to a plane, over the sea' },
  twstreet: { sky: '#ffeccc', ground: '#c9c1b6', where: '外婆\'s street, Taoyuan' },
  twair:    { sky: '#e3eefa', ground: '#cfd6de', where: 'The airport' },
  twpark:   { sky: '#e1f5d9', ground: '#b8d99a', where: 'The little park, Taoyuan' }
});
ZY_EXTRA['做'] = 'ㄗㄨㄛˋ'; ZY_EXTRA['夜'] = 'ㄧㄝˋ'; ZY_EXTRA['市'] = 'ㄕˋ'; ZY_EXTRA['買'] = 'ㄇㄞˇ'; ZY_EXTRA['杯'] = 'ㄅㄟ'; ZY_EXTRA['兩'] = 'ㄌㄧㄤˇ'; ZY_EXTRA['條'] = 'ㄊㄧㄠˊ';

EPISODES.push({
  id: 'ep2', title: '外婆\'s Kitchen', zh: '外婆的廚房', flag: '🇹🇼', cover: '🥟', color: '#fde3cf',
  start: 'fly',
  scenes: {
    fly: { ticket: { to: 'tw', why: 'The Baron is on his way to Taiwan! I must catch him.', wait: ['The man looks at the ticket. "The next plane to Taiwan goes on FRIDAY," he says.', 'Friday? I can\'t wait until Friday! I have wings. I will fly there on my own!'] }, bg: 'sky', cast: ['bf'], lines: [
      ['_', 'Butterfly flaps and flaps over the sea.'],
      ['_', 'It is a long way to Taiwan. Her wings get sore.'],
      ['bf', 'I need a rest. Look! A plane!'],
      { use: 'library', goal: 'Find something to read.', hint: 'Captain Cocoa gave them to you.', ask: 'This trip is SO long. I am so bored that my wings are asleep!', no: { map: 'The map says SEA. Then it says more SEA.', casebook: 'She writes, "I am bored." Now she is bored and she has a pencil.', riddles: 'She did this one. It was green. It is always green.', stickers: 'She counts all the stickers. That took four seconds.' } },
      ['_', 'She lands on the wing of a plane. She peeks in the window at seat 7B.'],
      ['baron', 'Mwa ha ha. Soon all of Taiwan will be broccoli. Now, my snack.', { mood: 'laugh' }],
      ['_', 'It is the Baron! He is eating a big bowl of broccoli for fun.', { in: ['baron'], feed: ['baron', '🥦🥦🥦'] }]
    ], ask: 'What will Butterfly do?', choose: [
      { t: '😝 Pull a silly face at the window', go: 'face' },
      { t: '✊ Knock on the window', go: 'knock' }] },
    face: { bg: 'plane', cast: ['bf', 'baron'], lines: [
      ['_', 'Butterfly sticks out her tongue and crosses her eyes. It is the silliest face in the world.', { mood: { baron: 'shocked' }, hot: [547, 250], snd: 'boing' }],
      ['baron', 'AAAH! A face! On the WING!', { mood: 'shocked' }],
      ['_', 'The Baron jumps. The broccoli goes up. It lands on his head.', { look: { baron: 'floret' } }],
      ['baron', 'My monocle! My snack! My DIGNITY!', { mood: 'cross' }],
      ['bf', 'Stop, Baron! Give back the chocs!'],
      ['baron', 'Never! You cannot catch me. I am on a plane and you are a bug!', { mood: 'laugh' }],
      ['bf', 'I am NOT a bug!', { mood: 'cross' }]
    ], go: 'airport' },
    knock: { bg: 'plane', cast: ['bf', 'baron'], lines: [
      ['_', 'Butterfly knocks on the window. Knock, knock, knock!', { hot: [547, 250], snd: 'knock' }],
      ['baron', 'Who is there?'],
      ['bf', 'Butterfly!'],
      ['baron', 'Butterfly who?'],
      ['bf', 'Butter-FINGERS! Look down!'],
      ['_', 'The Baron looks at his fingers. His bowl tips over. Broccoli in his lap. Squish.', { mood: { baron: 'shocked', bf: 'laugh' } }],
      ['bf', 'Give back Mr Mack\'s chocs!'],
      ['baron', 'Never! When this plane lands, I will be gone. Mwa ha ha!', { mood: 'cross' }]
    ], go: 'airport' },
    airport: { travel: 'tw', bg: 'twair', life: 'celery', cast: ['bf', 'pa'], lines: [
      ['_', 'The plane lands in Taiwan. Butterfly waits at the door of the plane. She will grab the Baron!'],
      ['pa', { zh: '歡迎來到台灣！', en: 'Welcome to Taiwan!' }],
      ['pa', 'Welcome to Taiwan!'],
      ['_', 'People get off the plane. A man with a bag. A kid with a big hat. A granny. But no Baron!'],
      ['bf', 'Where is he? He did not get off!', { mood: 'shocked' }],
      ['_', 'Then Butterfly looks at the bags going round and round. One bag has a green stalk sticking out of the top.'],
      ['bf', 'Got you, Baron!', { mood: 'laugh' }],
      ['_', 'She grabs the stalk and pulls. It is not the Baron. It is celery!'],
      ['celery', { zh: '那是我的菜！', en: 'That is my vegetable!' }, { in: ['celery'], mood: 'cross' }],
      ['bf', { zh: '不好意思，婆婆！', en: 'Sorry, Granny!' }],
      ['_', 'Then a scooter zooms past the window. Beep, beep! A green man is on it, with his bag of chocs.', { in: ['baron'], look: { baron: 'scooter' } }],
      ['baron', 'Bye bye, little bug! Mwa ha ha!', { mood: 'laugh' }],
      ['bf', 'Oh no. He got away. I will find him. But first... 外婆!', { out: ['baron'], mood: 'cross' }]
    ], go: 'land' },
    land: { bg: 'twstreet', cast: ['bf'], lines: [
      ['_', 'It is hot and sticky in Taiwan. Scooters zoom past. Beep, beep!', { act: 'scooters' }],
      ['_', { zh: 'Butterfly飛到外婆家。', en: 'Butterfly flies to 外婆\'s house.' }],
      { map: 'tw', to: 'house', ask: 'Where is 外婆? Fly to 外婆家!' },
      ['ama', { hok: 'jiapa', en: 'Have you eaten yet?' }, { in: ['ama'] }],
      ['bf', { zh: '外婆！我還沒吃！', en: '外婆! I have not eaten yet!' }],
      ['ama', { hok: 'kinlai' }],
      ['ama', { zh: '太瘦了！', en: 'Too thin!' }],
      ['_', '外婆 thinks that everyone is too thin. She thinks the fridge is too thin.'],
      ['bf', { zh: '外婆，我看到一個綠色的人！', en: '外婆, I saw a green man!' }],
      ['ama', { zh: '先吃飯！', en: 'Eat first!' }]
    ], go: 'table' },

    table: { bg: 'amahouse', cast: ['bf', 'ama'], lines: [
      ['_', { zh: '外婆做了很多菜。', en: '外婆 made lots of food.' }],
      ['bf', { zh: '哇！好多菜！', en: 'Wow! That is a LOT of food!' }]
    ], task: { kind: 'zhstory', title: '📖 外婆\'s table',
      text: '外婆做了很多菜。有一條大魚，有三個小包子，還有一杯水。', 
      ask: { zh: '哪一個是大的？' }, options: [{ e: '🐟', ok: true, why: '大魚 is a big fish. It is so big that it needs its own chair.' },
        { e: '🥟', why: '小包子 are LITTLE buns. Do not say that to a bun.' }, { e: '🥤', why: '一杯水 is a cup of water. Just a cup. Not a big one.' }] },
      then: 'bao' },

    bao: { bg: 'amahouse', cast: ['bf', 'ama', 'bao'], lines: [
      ['_', 'Butterfly picks up a bun with her chopsticks. Then the bun talks!', { in: ['bao'] }],
      ['bao', { zh: '不要吃我！', en: 'Don\'t eat me!' }, { mood: 'scared' }],
      ['bf', { zh: '啊！包子會講話！', en: 'Ah! The bun can talk!' }, { mood: 'shocked' }],
      ['bao', { zh: '我不是包子。我是包包！', en: 'I am not a bun. I am 包包!' }, { mood: 'cross' }],
      ['_', '包包 is a soup dumpling. He jumped out of the steamer and never went back.'],
      ['bao', { zh: '我看到一個綠色的人！', en: 'I saw a green man!' }],
      ['bf', { zh: '綠色的人！他在哪裡？', en: 'The green man! Where is he?' }, { mood: 'shocked' }],
      ['bao', { zh: '在市場！', en: 'At the market!' }],
      ['ama', { zh: '好啊，去市場。幫外婆買東西。', en: 'Good, go to the market. Buy things for 外婆.' }],
      ['ama', { zh: '也去公園找外公。他忘了吃飯。', en: 'Find 外公 in the park, too. He forgot to eat.' }],
      ['_', '外婆 gives Butterfly a list. It is in Chinese.']
    ], go: 'help' },

    help: { bg: 'amahouse', cast: ['bf', 'bao'], lines: [
      ['_', 'But before they go, 外婆 calls from the kitchen. She is cooking. You cannot see her, but you can hear her!'],
      ['ama', { hok: 'kinlai' }],
      ['ama', { zh: 'Butterfly，來幫忙！', en: 'Butterfly, come and help me!' }]
    ], task: { kind: 'act', who: 'ama', lang: 'zh', title: '👂 外婆 is calling from the kitchen', intro: 'Listen to 外婆. Do what she says.',
      things: [{ id: 'bowl', e: '🥣' }, { id: 'cup', e: '🥤' }, { id: 'tea', e: '🫖' }, { id: 'sticks', e: '🥢' }],
      spots: [{ id: 'table', e: 'table' }, { id: 'bao', e: '🥟' }, { id: 'door', e: '🚪' }],
      steps: [{ say: '把碗放在桌子上。', drag: 'bowl', to: 'table' }, { say: '給包包一杯水。', drag: 'cup', to: 'bao' }, { say: '把茶放在門口，外公要回來了。', drag: 'tea', to: 'door' }] }, then: 'market' },

    market: { bg: 'market', cast: ['bf', 'bao'], lines: [
      { map: 'tw', to: 'market', ask: '外婆 needs a fish. Go to the market!' },
      ['_', 'Butterfly and 包包 go to the morning market. It is loud and busy. It smells of fish and flowers.'],
      ['bao', { zh: '人好多喔！', en: 'So many people!' }],
      ['_', { zh: '外婆要一條魚跟一些花。', en: '外婆 wants a fish and some flowers.' }],
      ['bf', 'A fish, some flowers... and 外公 is in the park. Let\'s go!']
    ], leads: { map: 'stalls', then: 'truck', thenPin: 'gate',
      // A shopping list, in any order. 蔡太太 is there all the time, but nobody says that she is the one who saw him.
      walk: { ask: 'Who saw the green man?', go: 'We have it all. Back to 外婆!', sign: 'The way out', todo: 1, miss: [['fish', ['bao', { zh: '我們還沒買魚！', en: 'We did not get the fish yet!' }]], ['flower', ['bao', { zh: '我們還沒買花！', en: 'We did not get the flowers yet!' }]], ['agong', ['bao', { zh: '外公呢？', en: 'Where is 外公?' }]], ['cai', ['bf', 'But where did the green man go? Somebody here must know!']]] },
      list: [{ id: 'fish', pin: 'fish', who: 'wang', t: 'The fish stall', go: 'fish', clue: { e: '🐟', t: '外婆 wants a fish.' } }, { id: 'flower', pin: 'flower', who: 'hua', t: 'The flower stall', go: 'flower', clue: { e: '💐', t: '外婆 wants some flowers.' } }, { id: 'agong', pin: 'park', who: 'agong', t: 'The park', go: 'agong', clue: { e: '👴🏻', t: '外公 is in the park. He forgot to eat.' } }, { id: 'cai', pin: 'cai', who: 'cai', t: 'The vegetable stall', go: 'cai', clue: { e: '❓', t: 'A green man was here. Who saw him?' } }, { id: 'card', pin: 'post', t: 'Post a card to Captain Cocoa', go: 'card' }] } },

    fish: { bg: 'market', cast: ['bf', 'bao', 'wang'], goods: 'fish', lines: [
      ['wang', { zh: '魚喔！魚喔！好便宜喔！', en: 'Fish! Fish! Cheap fish!' }],
      ['_', '王伯伯 shouts very loud. A fish on the table winks at Butterfly.'],
      ['bf', 'Did that fish just wink?', { mood: 'shocked' }],
      ['wang', { zh: '要買什麼？', en: 'What would you like?' }]
    ], task: { kind: 'zy', c: '魚', ask: 'Write 外婆\'s order in ㄅㄆㄇ so 王伯伯 can read it.' }, then: 'fish2' },
    fish2: { bg: 'market', cast: ['bf', 'bao', 'wang'], goods: 'fish', lines: [
      ['wang', { zh: '好！一條大魚！', en: 'Good! One big fish!' }],
      ['_', 'He wraps it up. The fish winks again. 包包 winks back.'],
      ['bao', { zh: '他是我的朋友。不要吃他！', en: 'He is my friend. Don\'t eat him!' }, { mood: 'cross' }],
      ['_', 'So Butterfly puts the fish in a bucket of water. Now he is a pet, not a dinner.', { look: { bf: 'fishbucket' } }],
      { pick: 'fish', e: '🐟', ask: 'The fish needs a name!', opts: [{ zh: '嘟嘟' }, { zh: '泡泡' }, { zh: '胖胖' }] },
      ['bao', { zh: '{fish}，你好！', en: 'Hello, {fish}!' }],
      ['_', '{fish} winks. 包包 winks back.']
    ], back: true },

    flower: { bg: 'market', cast: ['bf', 'bao', 'hua'], goods: 'flowers', lines: [
      ['hua', { zh: '早安！', en: 'Good morning!' }],
      ['bf', { zh: '阿姨早安！', en: 'Good morning, Auntie!' }],
      ['_', '花阿姨 talks to all her flowers. "Good morning, Rose. Good morning, Lily."'],
      ['bf', { zh: '外婆要去廟裡，要買花。', en: '外婆 is going to the temple. She needs flowers.' }]
    ], task: { kind: 'zhpick', c: '花', pics: { '花': ['🌸'], '草': ['🌿'], '樹': ['🌳'] }, ask: 'The wind blew 花阿姨\'s signs off! Drag each sign back.' }, then: 'flower2' },
    flower2: { bg: 'market', cast: ['bf', 'bao', 'hua'], goods: 'flowers', lines: [
      ['hua', { zh: '你好棒！', en: 'You are great!' }],
      ['_', 'She gives Butterfly a big bunch of flowers. 包包 sneezes. Achoo!', { look: { bf: 'flowers' }, act: 'sneeze' }],
      ['bao', { zh: '我不喜歡花啦！', en: 'I don\'t like flowers!' }, { mood: 'cross' }]
    ], back: true },

    agong: { bg: 'twpark', cast: ['bf', 'bao', 'agong'], lines: [
      ['_', '外公 sits under a big mango tree. He is playing chess, but there is no one with him.'],
      ['agong', { hok: 'lihoo' }],
      ['agong', { zh: '我在等我的朋友。他……', en: 'I am waiting for my friend. He...' }],
      ['_', '外公 falls asleep as he is talking. Zzzz.', { look: { agong: 'sleep' } }],
      ['bao', 'Zzzz?'],
      { tap: 'agong', how: 'poke', ask: '包包 gets out a chopstick. Tap 外公 to poke him!' },
      ['_', '外公 wakes up in the middle of a word.', { look: { agong: '' } }],
      ['agong', { zh: '……是一棵樹。你會寫「木」嗎？', en: '...is a tree. Can you write 木?' }]
    ], task: { kind: 'hanzi', c: '木', on: 'dirt', show: true, ask: '外公 wants to see you write 木 (tree) in the dirt.' }, then: 'agong2' },
    agong2: { bg: 'twpark', cast: ['bf', 'bao', 'agong'], lines: [
      ['agong', { hok: 'khiau' }],
      ['agong', { zh: '讚喔！兩個木是「林」。三個木是「森」！', en: 'Very good! Two 木 make 林 (woods). Three 木 make 森 (forest)!' }],
      ['bf', { zh: '外公，你有看到綠色的人嗎？', en: '外公, did you see a green man?' }],
      ['agong', { zh: '綠色的人？我看到……', en: 'A green man? I saw...' }],
      ['_', '外公 is asleep again. A mango falls on his head. He does not wake up.', { hot: 'agong', snd: 'boing', look: { agong: 'sleep mango' } }],
      ['_', 'Butterfly eats the mango. It is so sweet! She keeps the seed in her bag.', { look: { agong: 'sleep' }, feed: ['bf', '🥭', 3] }],
      { give: 'seed' },
      ['bao', { zh: '種下去，會長大喔！', en: 'Plant it and it will grow!' }]
    ], back: true },

    card: { bg: 'twstreet', cast: ['bf', 'bao'], lines: [
      ['bf', 'I will send a postcard to Captain Cocoa. He will be worried.'],
      ['bao', { zh: 'Captain Cocoa是誰？', en: 'Who is Cocoa?' }],
      ['bf', 'A choc bar with a cape. You would like him. He melts a lot.'],
      ['bf', 'I cannot think AND write. I will say it. You write it!']
    ], task: { kind: 'build', hear: 'bf', title: '✉️ A postcard home', ask: 'Write what Butterfly says.', answer: 'I am in Taiwan with 外婆 . Do not melt', say: 'I am in Taiwan with 外婆. Do not melt!', decoys: ['an', 'on', 'wish', 'meet'] }, then: 'card2' },
    card2: { bg: 'twstreet', cast: ['bf', 'bao'], lines: [
      ['_', 'Butterfly sends the card. It takes a week to get to Melbourne. Captain Cocoa reads it under the shelf. "I will try," he says.']
    ], back: true },

    cai: { bg: 'market', cast: ['bf', 'bao', 'cai'], goods: 'veg', lines: [
      ['_', '蔡太太 sells vegetables. She knows everything that happens in the market.'],
      ['cai', { zh: '你們在找綠色的人喔？', en: 'Are you looking for the green man?' }],
      ['_', 'She shows them her notebook. 蔡太太 writes everything down.']
    ], task: { kind: 'zhstory', title: '📖 蔡太太\'s notebook',
      text: '今天早上，一個綠色的大人來了。他買了很多菜。他說：「我要去夜市！」', pics: { '早上': '🌅', '人': '🧍', '菜': '🥬', '夜市': '🏮' }, why: '我要去夜市 means "I am going to the night market!"' },
      then: 'cai2' },
    cai2: { bg: 'market', cast: ['bf', 'bao', 'cai'], goods: 'veg', lines: [
      ['bf', 'He is going to the night market! We must go, too!']
    ], back: true },

    truck: { bg: 'twstreet', bag: 'rubbish', cast: ['bf', 'bao', 'ama'], sound: 'maiden', lines: [
      { map: 'tw', to: 'house', ask: 'The bags are full. Time to go back to 外婆.' },
      ['_', 'They walk back to 外婆\'s house. Then they hear a song. Da-da-da-da-da!'],
      ['bao', { zh: '垃圾車來了！', en: 'The rubbish truck is coming!' }, { mood: 'shocked' }],
      ['_', 'In Taiwan, the rubbish truck plays a song. When it comes, everyone runs out with a bag of rubbish.'],
      ['ama', { hok: 'kinlai' }]
    ], ask: 'What will you do?', choose: [
      { t: 'Grab 外婆\'s rubbish bag and run!', pic: 'rubbish', go: 'runbag' },
      { t: '🙈 Hide under the table', go: 'hide' }] },
    runbag: { bg: 'twstreet', bag: 'rubbish', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', 'Butterfly grabs the bag and runs. 包包 runs too. 外婆 runs too, in her thongs. Flip! Flop!', { look: { bf: 'rubbish1', ama: 'flipflops' } }],
      ['_', 'They throw the bag in the truck just in time.', { look: { bf: '' } }],
      ['ama', { hok: 'kuaisun' }],
      ['ama', { zh: '再吃一碗！', en: 'Eat another bowl!' }]
    ], go: 'night' },
    hide: { bg: 'amahouse', bag: 'rubbish', cast: ['bf', 'bao', 'ama'], lines: [
      ['_', 'Butterfly hides under the table. 外婆 finds her in one second.', { mood: { bf: 'shocked' } }],
      ['ama', { zh: '出來！', en: 'Come out!' }],
      ['_', '外婆 runs to the truck with the bag and with Butterfly. Flip! Flop! She throws in the bag, but not Butterfly. Phew!']
    ], go: 'night' },

    night: { bg: 'amahouse', cast: ['bf', 'bao', 'ama'], lines: [
      ['ama', { zh: '我有一個空的花盆。', en: 'I have an empty pot.' }],
      { use: 'seed', goal: 'Find something to plant in the pot.', hint: 'It is small. One day it will be a tree.', ask: 'That pot has nothing in it. It looks sad.', no: { map: 'She puts the map in the pot. 外婆 waters it. Now there is a lake in Melbourne.', casebook: 'She puts the case book in the pot. Not one leaf. Just clues.', riddles: 'She plants the riddle book. "Hmph," says the pot.', library: 'She plants a library book. No more books come up.' } },
      ['_', 'A little green bit pops up. It has one leaf.', { look: { bf: 'pot' } }],
      ['bf', { zh: '外婆，他要去夜市！我們也要去！', en: '外婆, he is going to the night market! We must go, too!' }, { look: { bf: 'fishbucket' } }],
      ['ama', { zh: '晚上去夜市，要先吃飽！', en: 'If you go to the night market tonight, eat first!' }],
      ['bao', { zh: '我們去夜市！', en: 'We go to the night market!' }],
      ['ama', { zh: '魚呢？', en: 'Where is the fish?' }],
      ['bf', { zh: '魚在水桶裡。牠是我們的朋友，不要煮牠！', en: 'The fish is in the bucket. He is our friend. Do not cook him!' }, { mood: 'scared' }],
      ['ama', { zh: '好啦，不吃{fish}。吃豆腐。', en: 'OK, we won\'t eat {fish}. We\'ll eat tofu.' }],
      ['ama', { zh: '這支手機給你。要打給外婆喔！', en: 'This phone is for you. Ring 外婆!' }],
      ['bf', { zh: '謝謝外婆！', en: 'Thank you, 外婆!' }],
      { give: 'phone' },
      ['bf', 'It has no ring! How will I know that 外婆 is on the phone?'],
      { record: 'ringer', who: 'bao', ask: 'Butterfly can make the ring! Read this to the phone, nice and loud.' },
      ['bao', { zh: '好大聲！', en: 'So loud!' }, { ifMine: 'ringer', mood: 'shocked' }]
    ], end: { coins: 20, text: 'Tonight: the night market.' } }
  }
});
