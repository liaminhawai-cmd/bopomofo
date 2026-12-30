/* Episode 8 — 小龍 Goes to Taiwan. The mix-ups go the other way: he can talk to everybody, but
   ㄅㄆㄇ looks like fish bones, he cannot read his own name (龙 at home, 龍 here), a pineapple is not a 菠蘿, and he claps for the rubbish truck. (The ice cream mix-up is chapter 10.) */
Object.assign(BG, {
  truck: { sky: '#ffd9a8', ground: '#c9d2bf', where: '外婆\'s street, Taoyuan' },
  namesign: { sign: { t: '小龍', by: 'agong' }, sky: '#cfe6ff', ground: '#d9d9d9', where: 'The airport' }
});

EPISODES.push({
  id: 'ep8', title: '小龍 Goes to Taiwan', zh: '小龍來台灣', flag: '🇹🇼', wear: { bao: 'sticker' }, cover: '🚛', color: '#fbe3bd',
  noMap: true, start: 'land',
  scenes: {
    land: { travel: 'home', ticket: { to: 'tw', why: { zh: '小龍要去台灣玩！', en: '小龍 is going on a trip to Taiwan!' }, with: ['bao', 'agong', 'long'] }, bg: 'twair', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', '小龍 has never been on a plane before. He asked for the window. 外公 asked for the pillow.'],
      ['pa', 'This is your plane. Hold on to your hat!', { play: 'plane' }],
      ['_', 'That is Butterfly\'s voice! Now all the airports want it. Every man here holds on to his hat.'],
      ['agong', { zh: '回家了！大家都聽得懂我講話！', en: 'Home! Everybody understands me!' }],
      ['_', '外公 says hello to a man. He says hello to a shop. He says hello to a bin.'],
      ['agong', { hok: 'lihoo', to: 'bin', en: 'Hello!' }],
      ['long', { zh: '這些字旁邊怎麼有魚骨頭？', en: 'Why are there fish bones next to the words?' }],
      ['bf', 'Fish bones? Oh! That is ㄅㄆㄇ! It tells you how to say the word.'],
      ['long', { zh: '我們用ABC。', en: 'We use ABC.' }],
      ['bf', { zh: '我教你！先寫「魚」！', en: 'I will teach you! First, write fish!' }]
    ], task: { kind: 'zyread', c: '魚', title: '🐟 Teach 小龍 the fish bones', ask: 'Show him how to write 魚 in ㄅㄆㄇ.' }, then: 'land2' },
    land2: { bg: 'twair', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['long', { zh: '好好玩！魚骨頭會講話！', en: 'This is fun! The fish bones can talk!' }, { mood: 'laugh' }],
      ['_', 'He reads every sign in the airport. It takes two hours. He reads one that says "Do not stand here" while he stands there.'],
      ['_', 'Then there are no signs left. So he starts again from the first one.'],
      { use: 'library', goal: 'Find him something with lots and lots of words.', hint: 'They came from Captain Cocoa.', ask: 'We will be here all NIGHT! He just wants to read, and read, and read.', no: { map: 'He reads the map. It says PARK. It says POND. No fish bones at all!', casebook: 'He reads all the clues. Then he looks under a seat for the Baron.', riddles: 'He looks at the riddle book. It has an apple with a frown on it. No fish bones.', torch: 'He reads the torch. It says ON.', phone: 'He reads the phone. One, two, three. Then he runs out of numbers.', sandwich: 'He reads the sandwich. It says cheese.', tea: 'He reads the tea card nine times. It is a very small card.' } },
      ['_', 'He likes the book so much that he walks into a door.']
    ], go: 'name' },
    name: { bg: 'namesign', cast: ['bf', 'bao', 'long', 'agong'], lines: [
      ['_', '外公 has always wanted to hold up a sign at the airport. So he runs on ahead.', { out: ['agong'] }],
      ['_', 'Now he stands at the door with his sign. 小龍 walks right past him.', { in: ['agong'] }],
      ['_', '外公 runs round to the front. He holds the sign up higher. 小龍 walks past him again.'],
      ['long', { zh: '他在等誰？', en: 'Who is he waiting for?' }],
      ['bf', { zh: '就是你啊！這是你的名字！', en: 'YOU! That is your name!' }, { mood: 'laugh' }],
      ['long', { zh: '我的名字沒有這麼多筆！', en: 'My name does not have this many lines!' }, { mood: 'shocked' }],
      ['_', '小龍 counts. At home, his dragon has 5 lines. Here it has 16.']
    ], task: { kind: 'zhpick', c: '龍', back: true, title: '🐉 Too many lines', ask: '小龍 cannot read the words here. Drag the one he knows onto each word.',
      pics: { '龙': ['龍', 'dragon'], '车': ['車', 'car'], '门': ['門', 'door'], '飞': ['飛', 'fly'] } }, then: 'name2' },
    name2: { bg: 'namesign', cast: ['bf', 'bao', 'long', 'agong'], lines: [
      ['_', '小龍 writes his name the Taiwan way. He starts before lunch. He ends after lunch.'],
      ['_', '外公 goes home first. He must tell 外婆 to cook a lot.', { out: ['agong'] }]
    ], go: 'fruit' },

    fruit: { trip: { map: 'tw', from: 'airport', to: 'market', by: 'bus', who: ['long', 'bao', 'bf'], say: 'Off to the market!' }, bg: 'market', goods: 'pine', cast: ['bf', 'bao', 'long', 'cai'], lines: [
      ['_', 'They go to the market. 小龍 wants some pineapple.'],
      ['long', { zh: '我要菠蘿！', en: 'I want pineapple!' }],
      ['cai', { zh: '菠蘿？去麵包店買！', en: 'Pineapple? Go to the bread shop!' }, { mood: 'shocked' }],
      ['_', 'That is odd. But 小龍 goes to the bread shop. He comes back with a bun. He looks inside it.', { in: ['long'] }],
      ['long', { zh: '裡面沒有菠蘿！', en: 'There is no pineapple in it!' }, { mood: 'shocked' }],
      ['bao', { zh: '菠蘿麵包裡面沒有菠蘿。', en: 'There is no pineapple in a pineapple bun.' }],
      ['bf', 'It just LOOKS like a pineapple. The fruit has another name here. It is 鳳梨!'],
      ['cai', { zh: '小朋友，你要什麼？', en: 'What would you like, kids?' }]
    ], task: { kind: 'reply', who: 'cai', line: { zh: '小朋友，你要什麼？' }, title: '💬 Get 小龍 a real pineapple',
      options: [{ zh: '我要買鳳梨！', ok: true, back: '鳳梨！很甜喔！', why: 'In Taiwan the fruit is 鳳梨. She says, "Pineapple! It is very sweet!"' },
        { zh: '我要買菠蘿！', back: '麵包店在那邊！', why: 'She says, "The bread shop is over there!" Now 小龍 has two buns.' },
        { zh: '我要買魚骨頭！', back: '魚骨頭？給貓吃嗎？', why: 'You asked for fish bones! She says, "Is it for a cat?"' }] }, then: 'fruit2' },
    fruit2: { bg: 'market', goods: 'pine', cast: ['bf', 'bao', 'long', 'cai'], lines: [
      ['cai', { zh: '告訴你一個祕密……鳳梨很刺！', en: 'I will tell you a secret... pineapples are prickly!' }],
      ['long', { zh: '我知道。我抱著它了。', en: 'I know. I am hugging it.' }]
    ], go: 'dinner' },

    dinner: { bg: 'amahouse', cast: ['bf', 'bao', 'agong', 'long', 'ama'], lines: [
      ['_', '外婆 is waiting at home. She looks at 小龍 from top to toe.'],
      ['ama', { hok: 'jiapa', to: 'long', en: 'Have you eaten yet?', re: '小龍，你吃飽了沒？' }],
      ['long', { zh: '聽不懂！', en: 'I do not understand!' }],
      ['_', '外公 puts a hand on his arm.'],
      ['agong', { zh: '我知道你的感覺。', en: 'I know how you feel.' }],
      ['ama', { zh: '太瘦了！多吃一點！', en: 'Too thin! Eat a bit more!' }],
      ['_', '小龍 eats one bowl. He eats two bowls. He eats five bowls. Then he holds up his bowl.', { feed: ['long', '🍚🍚🍚🍚🍚'] }],
      ['long', { zh: '還有嗎？', en: 'Is there any more?' }],
      ['_', 'Nobody has ever asked 外婆 that. She has to sit down.', { mood: { ama: 'shocked' } }],
      ['ama', { zh: '好孩子！', en: 'What a good boy!' }]
    ], go: 'truck' },

    truck: { bg: 'truck', bag: 'rubbish', cast: ['bf', 'bao', 'long', 'ama'], sound: 'maiden', lines: [
      ['_', 'After dinner they hear a song in the street. Da-da-da-da-da! Butterfly knows that song. 小龍 does not.'],
      ['long', { zh: '有人在開演唱會！', en: 'Somebody is having a concert!' }, { mood: 'laugh' }],
      ['_', 'He puts on his good shirt and runs out. A big yellow truck comes. All the neighbours are there in a line.'],
      ['_', 'They all have bags. 小龍 has a flower to throw.'],
      ['long', { zh: '再唱一次！', en: 'Sing it again!' }],
      ['ama', { zh: '那是垃圾車！', en: 'That is the rubbish truck!' }, { mood: 'laugh' }],
      ['_', '小龍 looks into the back of the truck. He throws in the flower. It needs it more than he does.', { mood: { long: 'shocked' } }],
      ['ama', { zh: '來，幫我丟垃圾！', en: 'Come on, help me throw out the rubbish!' }]
    ], task: { kind: 'act', who: 'ama', lang: 'zh', title: '🚛 Quick, before the truck goes!', intro: '外婆 tells you what goes where. Listen!',
      things: [{ id: 'banana', e: '🍌' }, { id: 'bottle', e: '🍾' }, { id: 'paper', e: '📰' }, { id: 'sock', e: '🧦' }],
      spots: [{ id: 'red', e: '🟥' }, { id: 'blue', e: '🟦' }, { id: 'green', e: '🟩' }],
      steps: [{ say: '香蕉丟綠色的！', drag: 'banana', to: 'green' }, { say: '瓶子丟藍色的！', drag: 'bottle', to: 'blue' }, { say: '襪子丟紅色的！', drag: 'sock', to: 'red' }] }, then: 'truck2' },
    truck2: { bg: 'truck', cast: ['bf', 'bao', 'long', 'ama'], lines: [
      ['_', 'The truck drives off with its pretty tune. 小龍 claps and claps. It does not come back.']
    ], ask: 'How will you cheer him up?', choose: [
      { t: '🍦 Get him a choc ice cream', go: 'ice' },
      { t: '🍦 Get him a pineapple ice cream', go: 'pine' },
      { t: '🎵 Teach him a rubbish dance', go: 'dance' }] },
    ice: { bg: 'seven', cast: ['bf', 'bao', 'long', 'chen'], lines: [
      ['chen', { zh: '歡迎光臨～～～♪', en: 'Welcome~~~' }],
      ['long', { zh: '他也會唱歌！他也是垃圾車嗎？', en: 'He sings too! Is he a rubbish truck, too?' }],
      ['_', '陳先生 stops singing for the first time in nine years. Then 小龍 buys four ice creams, and he starts again.'],
      ['long', { zh: '巧克力的！', en: 'A choc one!' }, { mood: 'laugh' }],
      ['_', 'He claps for the ice cream, too.']
    ], go: 'post' },
    pine: { bg: 'seven', cast: ['bf', 'bao', 'long', 'chen'], lines: [
      ['chen', { zh: '歡迎光臨～～～♪', en: 'Welcome~~~' }],
      ['long', { zh: '他也會唱歌！他也是垃圾車嗎？', en: 'He sings too! Is he a rubbish truck, too?' }],
      ['_', '小龍 gets his ice cream. He does not lick it. He looks inside it first.'],
      ['long', { zh: '裡面真的有鳳梨！', en: 'There really is pineapple in it!' }, { mood: 'laugh' }],
      ['_', 'The bun had no pineapple in it. This is the best ice cream in the world.']
    ], go: 'post' },
    dance: { bg: 'truck', bag: 'rubbish', cast: ['bf', 'bao', 'long', 'ama'], lines: [
      ['_', 'Butterfly holds up a bag. She spins. She throws it. She misses.', { hot: 'bf', how: 'spin', snd: 'swish' }],
      ['long', { zh: '我也要跳！', en: 'I want to dance, too!' }],
      { later: 'night' },
      ['_', 'The next night, all the neighbours do it. The rubbish man says it is the best street in Taiwan.', { dark: 'dusk' }]
    ], go: 'post' },

    post: { later: 'nextday', bg: 'amahouse', cast: ['bf', 'bao', 'agong', 'long', 'ama'], lines: [
      ['_', 'Then it is time for 小龍 to go home. He has a pineapple, six buns and a bag of 外婆\'s fish.'],
      ['long', { zh: '我會再寫信給你！', en: 'I will write to you again!' }],
      ['bf', { zh: '好，可是不要丟馬桶喔！', en: 'OK. But NOT in the toilet!' }, { mood: 'cross' }],
      ['bf', 'I will put a note in your bag. You can read it on the plane.']
    ], task: { kind: 'ownline', name: 'longnote', title: '💌 A note for 小龍', ask: 'What will Butterfly\'s note say? You are the writer!', where: 'bag', coins: 12 }, then: 'post2' },
    post2: { bg: 'amahouse', cast: ['bf', 'bao', 'agong', 'long', 'ama'], lines: [
      ['_', 'He does not wait for the plane. He reads it at the door: “{longnote}”'],
      ['long', { zh: '謝謝你，Butterfly！', en: 'Thank you, Butterfly!' }],
      ['_', 'He has a new card for 外公. It says 愛. This time he put the heart in.'],
      ['_', 'He hugs everybody. He is still holding the pineapple.', { out: ['long'] }],
      ['agong', { zh: '好痛！', en: 'Ouch!' }, { mood: 'shocked' }],
      ['_', 'The house is very quiet. 外婆 looks at all the food. There is nobody to eat it.'],
      ['ama', { zh: '我們去澳洲！那裡的人都太瘦了！', en: 'Let us go to Australia! They are all too thin there!' }]
    ], end: { coins: 25, text: '小龍 can read all the fish bones now.' } }
  }
});
