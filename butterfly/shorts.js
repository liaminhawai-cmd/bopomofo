/* Short adventures: a few minutes each, in any order, from the map (free.js). They change nothing in the big story.
   needs: what has to be done first (people she has met, things she has seen). at: where on the map, and who is standing there. */
Object.assign(BG, {
  platform: { sky: '#e6eef5', ground: '#dfe3ea', where: 'The MRT station, Taipei' },
  tea: { sky: '#ffe2b0', ground: '#d3c0a4', where: 'The bubble tea shop, Taipei' },
  stairtop: { sky: '#bfe4fa', ground: '#d3c0a4', where: 'Up in the street, Taipei' },
  sanxia:   { sky: '#ffeccc', ground: '#c9c1b6', where: 'Sanxia Old Street 三峽老街' },
  hornshop: { sky: '#ffeccc', ground: '#c9c1b6', where: 'Sanxia 三峽' },
  sanxiatemple: { sky: '#ffe7c7', ground: '#c8a27a', where: 'The temple in Sanxia 三峽' },
  parkgate: { sky: '#d6f0ff', ground: '#bfe3a5', where: 'The park gate, Melbourne' },
  sheep:    { sky: '#cfe8ff', ground: '#c9d98f', where: 'Grandad\'s sheep, Bacchus Marsh' },
  hotsocks: { sign: { t: 'HOT SOCKS' }, sky: '#fde9d9', ground: '#e8c9a8', where: 'The choc shop, Melbourne' },
  hotchocs: { sign: { t: 'HOT CHOCS' }, sky: '#fde9d9', ground: '#e8c9a8', where: 'The choc shop, Melbourne' }
});
Object.assign(CAST, {
  family:   { n: '外婆\'s family', zh: '外婆的家人', e: '👨‍👩‍👧', c: '#ffe3c2' },
  horn:     { n: '牛角阿姨', zh: '牛角阿姨', e: '👩🏻‍🍳', c: '#f6dcb8', bio: 'She bakes horns all day. Nobody has ever run at her.' },
  chess:    { n: '象棋', zh: '象棋', e: '♟️', c: '#dcefd2', bio: 'Chess, the way 外公 plays it. The pieces are round and have words on them.' },
  chessbao: { n: '包包', zh: '包包', e: '🥟', c: '#f4eee2', bio: 'He is NOT a chess piece.' }
});
const SHORT = o => Object.assign(o, { short: true, noMap: true });
const shortWear = e => Object.defineProperty(e, 'wear', { get: () => FREE.wear });

EPISODES.push(...[
  /* 外婆 takes them to see her family in 三峽: the old brick street, and its horn-shaped buns (牛角). */
  SHORT({ id: 'horns', title: 'Gold Horns', zh: '金牛角', flag: '🇹🇼', cover: '🥐', color: '#f6dcb8', needs: ['ep8'], at: { map: 'tw', pin: 'house', who: ['ama'] }, start: 'bus',
    scenes: {
      bus: { bg: 'twstreet', cast: ['bf', 'bao', 'ama'], lines: [
        ['ama', { zh: '走，我們去三峽！我的家人都住在那裡。', en: 'Come on, we are going to Sanxia! All my family lives there.' }],
        ['_', '外婆 has two big bags of food for them. She thinks they may be too thin.'],
        ['_', 'They get on the bus.']
      ], go: 'old' },
      old: { drive: { by: 'bus', road: 'twstreet', who: ['ama', 'bao', 'bf'] }, bg: 'sanxia', cast: ['bf', 'bao', 'ama'], lines: [
        ['_', 'This is the old street. The shops are made of red bricks. They are more than a hundred years old.'],
        ['_', 'All of 外婆\'s family comes out to say hello. They look at Butterfly from top to toe.'],
        ['family', { zh: '太瘦了！', en: 'Too thin!' }],
        ['bf', 'Oh. So THAT is where she gets it from.']
      ], go: 'buns' },
      buns: { bg: 'hornshop', cast: ['bf', 'bao', 'ama', 'horn'], lines: [
        ['_', 'There is a shop that sells gold horns. They are as big as 包包.'],
        ['bf', { zh: '這是牛的角嗎？', en: 'Did these come off a cow?' }],
        ['bao', { zh: '牛角麵包裡面沒有牛。', en: 'There is no cow in a cow horn bun.' }],
        ['horn', { zh: '你要幾個？', en: 'How many do you want?' }]
      ], task: { kind: 'reply', who: 'horn', line: { zh: '你要幾個？' }, title: '💬 Get some horns',
        options: [{ zh: '我要兩個！', ok: true, back: '好！小心，很燙！', why: '兩個 means two of them. She says, "OK! Careful, they are hot!"' },
          { zh: '我今年七歲！', back: '好棒！可是你要幾個牛角？', why: 'You told her how old you are. She says, "Great! But how many horns do you want?"' },
          { zh: '我不是牛！', back: '我知道！你要幾個？', why: 'You said, "I am not a cow!" She says, "I know! How many do you want?"' }] }, then: 'two' },
      two: { bg: 'hornshop', cast: ['bf', 'bao', 'ama', 'horn'], lines: [
        ['bf', 'Two horns! What can you do with two horns?']
      ], ask: 'What will you do with them?', choose: [{ t: '🐂 Put them on 包包', go: 'bull' }, { t: '😋 Eat them', go: 'eat' }] },
      bull: { bg: 'sanxia', cast: ['bf', 'bao', 'ama'], look: { bao: 'horns' }, lines: [
        ['bao', { zh: '我是牛！', en: 'I am a bull!' }],
        ['_', '包包 stamps his foot. He puts his head down. He runs at 外婆 as fast as he can.', { hot: 'ama', by: 'bao', snd: 'boing' }],
        ['_', 'Boing! 外婆 did not feel a thing. 包包 is on his back in a flower pot.']
      ], go: 'home' },
      eat: { bg: 'sanxia', cast: ['bf', 'bao', 'ama'], lines: [
        ['_', 'Butterfly starts at one end. 包包 starts at the other end. Crunch, crunch, crunch.'],
        ['_', 'They meet in the middle. There is one bite left. They both look at it.'],
        ['_', '外婆 eats it.']
      ], go: 'home' },
      home: { bg: 'sanxiatemple', cast: ['bf', 'bao', 'ama'], lines: [
        ['_', 'They say goodbye at the old temple. 外婆 gave her family two bags of food.'],
        ['_', 'Her family gives her five bags back.'],
        ['ama', { zh: '他們說我太瘦了！', en: 'They said I am too thin!' }, { mood: 'shocked' }]
      ], end: { coins: 10, text: 'It is a very full bus home.' } }
    } }),
  /* 外公 and 王伯伯 play chess. It is a very slow game. */
  SHORT({ id: 'chess', title: 'A Very Long Think', zh: '想很久', flag: '🇹🇼', cover: '♟️', color: '#dcefd2', needs: ['ep2'], at: { map: 'tw', pin: 'agong', who: ['wang'] }, start: 'board',
    scenes: {
      board: { bg: 'twpark', cast: ['bf', 'bao', 'wang', 'chess', 'agong'], look: { agong: 'sleep' }, lines: [
        ['_', '外公 and 王伯伯 are playing chess in the park. It is 外公\'s turn.'],
        ['wang', { zh: '他想了三個小時。', en: 'He has been thinking for three hours.' }],
        ['_', 'Butterfly looks at 外公. His eyes are shut. His mouth is open.'],
        ['bf', { zh: '噓……他沒有在想。', en: 'Shh. He is not thinking.' }],
        ['wang', { zh: '他一定在想很厲害的一步！', en: 'He must be thinking of a very good move!' }, { mood: 'scared' }]
      ], ask: 'What will you do?', choose: [{ t: 'Wake 外公 up', go: 'wake' }, { t: 'Play for him', go: 'play' }] },
      wake: { bg: 'twpark', cast: ['bf', 'bao', 'wang', 'chess', 'agong'], look: { agong: 'sleep' }, lines: [
        ['bf', { zh: '外公，起床！', en: '外公, wake up!' }],
        ['_', 'He does not wake up. Butterfly claps. A dog barks. A band goes past with a drum.', { act: 'band' }],
        ['_', '外公 smiles in his sleep. He likes the drum.'],
        ['_', '包包 climbs up on the table to yell in his ear. The table is wet.', { hot: 'agong', by: 'bao', how: 'shake', snd: 'splash' }]
      ], go: 'squelch' },
      play: { bg: 'twpark', cast: ['bf', 'bao', 'wang', 'chess', 'agong'], look: { agong: 'sleep' }, lines: [
        ['bf', { zh: '我不會下這種棋。', en: 'I do not know how to play this kind of chess.' }],
        ['bao', { zh: '我會！我很厲害！', en: 'I do! I am very good!' }],
        ['_', '包包 climbs up on the table to have a look. The table is wet.']
      ], go: 'squelch' },
      squelch: { bg: 'twpark', cast: ['bf', 'wang', 'chessbao', 'agong'], look: { agong: 'sleep' }, lines: [
        ['_', 'SQUELCH! 包包 sits down on the chess board. Now all the chess is stuck to his bum.'],
        ['wang', { zh: '這一步我沒看過。', en: 'I have never seen that move before.' }, { mood: 'shocked' }],
        ['bf', { zh: '快點！外公要醒了！', en: 'Quick! 外公 is waking up!' }]
      ], task: { kind: 'zhpick', c: '馬', title: '♟️ Put the chess back', ask: 'Each round piece has one word on it. Drag it to where it goes.', pics: { '馬': ['🐴', 'horse'], '象': ['🐘', 'elephant'], '車': ['🚗', 'car'], '兵': ['💂', 'soldier'] } }, then: 'turn' },
      turn: { bg: 'twpark', cast: ['bf', 'bao', 'wang', 'chess', 'agong'], look: { agong: 'sleep' }, lines: [
        ['_', '外公 opens one eye. He picks up the horse. He moves it one step.', { look: { agong: '' } }],
        ['_', 'He looks very happy. Now it is 王伯伯\'s turn.'],
        ['_', '王伯伯 looks at the board. He looks at it for a long time. He looks at it for a very, very long time.'],
        ['bf', '王伯伯?'],
        ['_', 'Zzzzz.', { look: { wang: 'sleep' } }]
      ], end: { coins: 10, text: 'It will be a long game.' } }
    } }),

  /* Who ate 廟婆婆's fish? The cat knows. */
  SHORT({ id: 'fishy', title: 'The Cat Knows', zh: '麻糬知道', flag: '🇹🇼', cover: '🐟', color: '#ffe3c2', needs: ['ep2'], at: { map: 'tw', pin: 'temple', who: ['mochi'] }, start: 'plate',
    scenes: {
      plate: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
        ['_', '廟婆婆 looks after the temple. Today she had a big fish for lunch. She went to get her chopsticks.'],
        ['_', 'Now there is just a plate.'],
        ['keeper', { zh: '我的魚呢？', en: 'Where is my fish?' }, { mood: 'shocked' }],
        ['bf', 'A crime! We must ask 麻糬. That cat knows everything.'],
        ['bf', { zh: '麻糬，誰吃了魚？', en: '麻糬, who ate the fish?' }],
        ['_', '麻糬 takes a long look at 包包.'],
        ['bao', { zh: '不是我！', en: 'It was not me!' }, { mood: 'scared' }]
      ], ask: 'Where will you look for clues?', choose: [{ t: 'Smell 包包', go: 'smell' }, { t: 'Look at the floor', go: 'floor' }] },
      smell: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
        ['_', 'Butterfly has a good long sniff. 包包 smells of pork.', { hot: [180, 430], snd: 'sniff' }],
        ['bao', { zh: '我本來就是這個味道！', en: 'I always smell like this!' }, { mood: 'cross' }],
        ['_', 'Then she sniffs the air. There is a fish smell, too. It is behind her. It is getting smaller.']
      ], go: 'clues' },
      floor: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
        ['_', 'There are wet prints on the floor. They are small and round, with four little toes.'],
        ['_', 'Butterfly looks at 包包\'s feet. He has shoes on.', { hot: 'bao', how: 'poke' }],
        ['bao', { zh: '看吧！', en: 'See!' }]
      ], go: 'clues' },
      clues: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
        { use: 'casebook', now: true, goal: 'Find something to write the clues in.', hint: 'Pip gave it to you.', ask: 'That is a lot of clues. I will mix them all up!', no: { phone: 'She rings 外婆. 外婆 says 包包 did it. She did not even ask what it was.', map: 'She writes the clues on the map. Now the park has a long tail.', library: 'She can not write in that. It is a library book!', torch: 'Click! 麻糬 runs after the light. 麻糬 is no help at all.', sandwich: 'It is gone. She only looked away for one second. There are crumbs on 麻糬.' } },
        ['bf', 'I will write it all down.']
      ], task: { kind: 'readpick', title: '📒 Who took the fish?', text: 'The robber has soft feet. The robber can jump up on a table. The robber has a long tail. The robber is not sorry.',
        ask: 'Who is it?', options: [{ e: '🐈', ok: true, why: 'It was 麻糬 all along!' }, { e: '🐟', why: 'The fish did not eat the fish.' }, { e: '🥟', why: '包包 has no tail. He turns round to show you.' }] }, then: 'gulp' },
      gulp: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
        ['_', 'They all look at 麻糬. 麻糬 looks at the sky. There is a tail in the wrong place.', { hot: 'mochi', snd: 'duck', look: { mochi: 'fishtail' } }],
        ['keeper', { zh: '麻糬！', en: '麻糬!' }, { mood: 'cross' }],
        ['_', 'Slurp. There is no tail now.', { look: { mochi: '' } }],
        ['bf', 'Well, I did ask who ate the fish. And 麻糬 DID know.', { mood: 'laugh' }]
      ], end: { coins: 10, text: 'Case closed. Burp.' } }
    } }),

  /* Kenji has had eleven bubble teas. */
  SHORT({ id: 'eleven', title: 'Eleven Bubble Teas', zh: '十一杯珍珠奶茶', flag: '🇹🇼', cover: '🚽', color: '#e1eaf9', needs: ['ep3'], at: { map: 'tw', pin: 'mrt', who: ['kenji'] }, start: 'hop',
    scenes: {
      hop: { bg: 'platform', cast: ['bf', 'bao', 'yuki', 'kenji'], look: { kenji: 'hop' }, lines: [
        ['_', 'Yuki and Kenji are at the MRT. Kenji hops on one leg. Then he hops on the other leg.'],
        ['bf', 'Is that a dance?'],
        ['kenji', 'No. I had eleven bubble teas.', { mood: 'scared' }],
        ['yuki', 'Wait! I need a photo of that.', { mood: 'laugh' }],
        ['kenji', 'I need the TOILET!', { mood: 'scared' }]
      ], task: { kind: 'zhpick', c: '所', title: '🚽 Quick! Read the signs', ask: 'There are signs all over the place. Which one does Kenji need? Match them all up!', pics: { '廁所': ['🚽', 'toilet'], '出口': ['🚪', 'way out'], '公車': ['🚌', 'bus'], '電話': ['☎️', 'phone'] } }, then: 'line' },
      line: { bg: 'stairtop', cast: ['bf', 'bao', 'yuki', 'kenji'], look: { kenji: 'wig' }, lines: [
        ['_', 'Kenji runs up the stairs and out to the street. There is a very long line of people.'],
        ['kenji', 'That must be it!', { mood: 'scared' }],
        ['_', 'He waits for ten minutes. He tries to think of dry things.'],
        ['kenji', 'Sand. Toast. Sand. Toast. Sand.', { mood: 'scared', look: { kenji: 'hop' } }],
        { use: 'riddles', now: true, goal: 'Find something that will make him think.', hint: 'Granny Smith gave it to you.', ask: 'Poor Kenji! He needs something else to think about.', no: { library: 'She reads him a book about a duck. The duck is in a pond. Kenji hops faster.', tea: 'She holds up the bubble tea card. Kenji shuts his eyes. He cannot look at it.', phone: 'She rings 外婆. 外婆 is doing the dishes. He can hear the water. Drip. Drip.', map: 'He looks at the map. He sees the sea. He gives it back.', sandwich: 'He eats it. Now he needs a drink. NO! No, he does not!', torch: 'Click! Now they can all see how fast he is hopping.', casebook: 'She writes, "Kenji had eleven bubble teas." He does not want to read that.' } },
        ['bf', 'What gets wetter and wetter as it dries you?'],
        ['kenji', 'A towel. No! Not a WET one!', { mood: 'cross' }],
        ['_', 'The line goes round the corner. At last he gets to the front.']
      ], go: 'front' },
      front: { bg: 'tea', cast: ['bf', 'bao', 'yuki', 'kenji', 'lin'], look: { kenji: 'wig' }, lines: [
        ['lin', { zh: '大杯還是小杯？', en: 'A big cup or a small cup?' }, { mood: { kenji: 'shocked' } }],
        ['bf', 'Oh no. This is the line for bubble tea.', { mood: 'shocked' }]
      ], ask: 'What will Kenji do?', choose: [{ t: 'Get a tea. He did wait for it.', go: 'twelve' }, { t: 'RUN!', go: 'run' }] },
      twelve: { bg: 'tea', cast: ['bf', 'bao', 'yuki', 'kenji', 'lin'], look: { kenji: 'wig' }, lines: [
        ['kenji', 'A big one, please.'],
        { use: 'tea', now: true, goal: 'Find something that gets him a free tea.', hint: '林阿姨 gave it to you.', ask: 'He has no coins left. He spent them all on the other eleven!', no: { phone: 'She rings 外婆. 外婆 says he has had too much tea. She is right.', map: '林阿姨 does not take maps.', library: '林阿姨 does not take books.', sandwich: 'A sandwich for a tea? 林阿姨 thinks about it. Then she shakes her head.', riddles: '"What has a cup but no hands?" The line says, "HURRY UP!"', torch: 'Click! 林阿姨 cannot see. She drops the cup.', casebook: 'She writes, "He has no coins." 林阿姨 reads it. It is very sad. It is still not a coin.' } },
        ['_', 'That is number twelve. He does not even hop now. He just stands very, very still.', { mood: { kenji: 'scared' }, look: { kenji: 'still' } }]
      ], go: 'door' },
      run: { bg: 'stairtop', cast: ['bf', 'bao', 'yuki', 'kenji'], look: { kenji: 'xrun' }, lines: [
        ['_', 'Kenji runs. But he has to run with his legs crossed.', { mood: { kenji: 'scared' } }],
        ['_', 'He looks like a crab that is late for work.'],
        ['yuki', 'Wait! Do that again!', { mood: 'laugh' }]
      ], go: 'door' },
      door: { bg: 'platform', cast: ['bf', 'bao', 'yuki', 'kenji'], look: { kenji: 'hop' }, lines: [
        ['_', 'They go back down the stairs to the trains.'],
        ['bf', 'Look! That little door says 廁所! There is no line at all!'],
        ['_', 'ZOOM!', { out: ['kenji'] }],
        ['_', 'One train goes past. Two trains go past. Three trains go past.'],
        ['_', 'The door opens. Kenji comes out. He looks like a new man.', { in: ['kenji'], look: { kenji: '' }, mood: { kenji: 'laugh' } }],
        ['kenji', 'Ahhh! Now I am thirsty.']
      ], end: { coins: 10, text: 'Oh no.' } }
    } }),

  /* Mr Mack got a man to paint him a sign. */
  SHORT({ id: 'socks', title: 'Hot Socks', zh: '熱襪子', flag: '🇦🇺', cover: '🧦', color: '#fde9d9', needs: ['ep5'], at: { map: 'mel', pin: 'shop', who: ['mack'] }, start: 'cold',
    scenes: {
      cold: { bg: 'shop', cast: ['bf', 'mack', 'cocoa', 'gaz'], lines: [
        ['_', 'It is a cold day in Melbourne. Mr Mack has a new thing to sell. He got a man to paint him a big sign.'],
        ['mack', 'That sign will bring them in.'],
        ['cocoa', 'My name is not on it.', { mood: 'cross' }],
        ['_', 'It does bring them in. The line goes out of the door and round the block.'],
        ['gaz', 'G\'day! One pair, please, mate.', { in: ['gaz'] }],
        ['mack', 'One PAIR? A pair of what?', { mood: 'shocked' }],
        ['_', 'Gaz takes off his shoes. All the people in the line take off their shoes.'],
        ['bf', 'Mr Mack? Have you read your sign?']
      ], go: 'sign' },
      sign: { bg: 'hotsocks', cast: ['bf', 'mack', 'gaz'], lines: [
        ['_', 'They go out and look up.'],
        ['mack', 'CHOCS! I said CHOCS!', { mood: 'cross' }]
      ], ask: 'The line is still there. They all have cold feet. What now?', choose: [{ t: 'Sell them hot socks', go: 'oven' }, { t: 'Send them home', go: 'nohome' }] },
      oven: { bg: 'hotsocks', cast: ['bf', 'mack', 'gaz'], lines: [
        ['_', 'Mr Mack has one pair of socks. He has them on. He puts them in the oven. Ding!'],
        ['gaz', 'Ooh! Toasty!', { mood: 'laugh' }],
        ['_', 'Now the shop smells of hot feet. No one wants to buy a choc.'],
        ['mack', 'I need a new sign.', { mood: 'cross' }]
      ], go: 'fix' },
      nohome: { bg: 'hotsocks', cast: ['bf', 'mack', 'gaz'], lines: [
        ['mack', 'No socks! Go home!', { mood: 'cross' }],
        ['_', 'They do not go home. The sign says HOT SOCKS. It is a very big sign.'],
        ['gaz', 'I can wait, mate. No worries.'],
        ['mack', 'I need a new sign.']
      ], go: 'fix' },
      fix: { bg: 'hotsocks', cast: ['bf', 'mack', 'gaz'], lines: [
        ['bf', 'I can paint one! I am a very good speller.']
      ], task: { kind: 'build', title: '✏️ A new sign for Mr Mack', ask: 'Tell them what he has got. It is hot, and you drink it.', answer: 'hot chocs to drink on a cold day', also: ['hot chocs to drink', 'hot chocs on a cold day', 'hot chocs', 'drink hot chocs on a cold day', 'on a cold day drink hot chocs', 'drink hot chocs'],
        odd: { socks: 'Drink SOCKS? Mr Mack puts his head in his hands.', shop: 'Mr Mack has one shop. He does not want to sell it.' }, decoys: ['socks', 'shop'] }, then: 'last' },
      last: { way: 'fade', bg: 'hotchocs', cast: ['bf', 'mack', 'gaz', 'cocoa'], lines: [
        ['_', 'Now the line is twice as long. They all want a hot choc.'],
        ['mack', 'That is more like it.'],
        ['cocoa', 'How do you make a hot choc?', { in: ['cocoa'] }],
        ['mack', 'Do not ask.', { mood: { cocoa: 'shocked' } }],
        ['gaz', 'Can I have mine in a sock?']
      ], end: { coins: 10, text: 'Mr Mack is still thinking about it.' } }
    } }),

  /* Goldie found a stick. */
  SHORT({ id: 'stick', title: 'The Best Stick', zh: '最棒的棍子', flag: '🇦🇺', cover: '🦮', color: '#f6e3b0', needs: ['ep5'], at: { map: 'mel', pin: 'park', who: ['goldie'] }, start: 'bonk',
    scenes: {
      bonk: { bg: 'parkgate', cast: ['bf', 'goldie', 'tiny'], look: { goldie: 'stick' }, lines: [
        ['goldie', 'HI! HI! I found a STICK!', { mood: 'laugh' }],
        ['_', 'It is the longest stick in Melbourne. Goldie wants to take it home. He runs at the gate.', { act: 'goldready' }],
        ['_', 'BONK.', { mood: { goldie: 'shocked' }, act: 'goldbonk' }],
        ['_', 'He goes back a bit. He runs at the gate much faster.', { act: 'goldreadybig' }],
        ['_', 'BONK!', { mood: { goldie: 'shocked' }, act: 'goldbigbonk' }],
        ['goldie', 'The gate is broken!'],
        ['tiny', 'The gate is fine. Turn your HEAD.', { mood: 'cross' }],
        ['_', 'Goldie turns his head. He turns the rest of him, too. Now he is running into the park.', { act: 'goldturn' }]
      ], ask: 'How will you help?', choose: [{ t: 'Push Goldie from behind', go: 'push' }, { t: 'Throw a ball over the gate', go: 'ball' }] },
      push: { bg: 'parkgate', cast: ['bf', 'goldie', 'tiny'], look: { goldie: 'stick' }, lines: [
        ['_', 'Butterfly pushes. Tiny pushes. Goldie thinks it is a hug.', { act: 'goldpush' }],
        ['goldie', 'I love you, too!', { mood: 'laugh', act: 'goldhug' }],
        ['_', 'BONK.', { mood: { goldie: 'shocked' }, act: 'goldbonk' }]
      ], go: 'tag' },
      ball: { bg: 'parkgate', cast: ['bf', 'goldie', 'tiny'], look: { goldie: 'stick' }, lines: [
        ['_', 'Butterfly throws a ball over the gate. Goldie looks at the ball. He looks at his stick. It is the best day of his life.', { act: 'goldball' }],
        ['_', 'He runs at the ball. He does not let go of the stick.', { act: 'goldready' }],
        ['_', 'BONK.', { mood: { goldie: 'shocked' }, act: 'goldbigbonk' }]
      ], go: 'tag' },
      tag: { bg: 'parkgate', cast: ['bf', 'goldie', 'tiny'], look: { goldie: 'stick' }, lines: [
        ['bf', 'Wait. There is a tag on the end of your stick.']
      ], task: { kind: 'readpick', title: '🏷️ The tag on the stick', text: 'This is not a stick. It is a very young tree. Please put it back in the hole. Then give it a drink.',
        ask: 'What must Goldie do with it?', options: [{ e: '🕳️', ok: true, why: 'Back in the hole it goes!' }, { e: '🔥', why: 'You can not burn it! It is only a baby!' }, { e: '🍽️', why: 'Goldie has a little bite. It does not say that, Goldie.' }] }, then: 'hole' },
      hole: { bg: 'park', cast: ['bf', 'goldie', 'tiny'], lines: [
        ['_', 'Goldie puts the tree back in its hole. He pats the mud down with his bum.'],
        ['bf', 'Now it needs a drink. I will go and get some water.'],
        ['goldie', 'I gave it a drink!'],
        ['tiny', 'With WHAT?'],
        ['_', 'Goldie looks at the ducks.'],
        ['goldie', 'HI! HI! I found a LEAF!', { mood: 'laugh' }]
      ], end: { coins: 10, text: 'It is the best leaf in Melbourne.' } }
    } }),

  /* Grandad has to count his sheep. */
  SHORT({ id: 'count', title: 'Ten Sheep', zh: '十隻羊', flag: '🇦🇺', cover: '🐑', color: '#e8eec4', needs: ['ep5'], at: { map: 'mel', pin: 'marsh', who: ['grandad'] }, start: 'seven',
    scenes: {
      seven: { bg: 'sheep', cast: ['bf', 'bao', 'grandad'], lines: [
        ['grandad', 'I have to count the sheep. I start every day. I never get to the end.'],
        ['bf', 'Why not?'],
        ['grandad', 'I will show you. One. Two. Three. Four...'],
        ['_', 'Zzzzz.', { look: { grandad: 'sleep' } }],
        ['_', 'Butterfly picks up his sheep book.']
      ], task: { kind: 'type', title: '🐑 Grandad\'s sheep book', text: 'I have ten sheep. Three are in the shed. Two are on the roof. Do not ask. The rest are on the grass.', ask: 'How many must be on the grass?', a: ['five', '5'] }, then: 'who' },
      who: { bg: 'sheep', cast: ['bf', 'bao', 'grandad'], look: { grandad: 'sleep' }, lines: [
        ['bf', 'So I just have to count to five. Easy! One. Two...'],
        ['_', 'The sun is warm. The grass is soft. One of the sheep is humming.'],
        ['bf', 'Oh no. I need some help.', { mood: 'scared' }]
      ], ask: 'Who can count sheep and stay awake?', choose: [{ t: 'Ask 包包', go: 'askbao' }, { t: 'Ring 外公', go: 'ring' }] },
      askbao: { bg: 'sheep', cast: ['bf', 'bao', 'grandad'], look: { grandad: 'sleep' }, lines: [
        ['bao', { zh: '一、二、三……', en: 'One, two, three...' }],
        ['_', 'Zzzzz.', { look: { bao: 'sleep' } }],
        ['bf', '包包! You got to THREE!']
      ], go: 'baa' },
      ring: { bg: 'sheep', cast: ['bf', 'bao', 'grandad'], look: { grandad: 'sleep' }, lines: [
        ['_', 'Butterfly rings 外公. She tells him it is about sheep.', { call: 'agong', dial: true }],
        ['_', 'He is asleep before she can say how many.'],
        ['_', 'She turns round to tell 包包. Zzzzz.', { hot: 'bao', how: 'shake', snd: 'boing', call: '', look: { bao: 'sleep' } }]
      ], go: 'baa' },
      baa: { bg: 'sheep', cast: ['bf', 'bao', 'grandad'], look: { grandad: 'sleep', bao: 'sleep' }, lines: [
        ['bf', 'I will do it on my own! One. Two. Thr...'],
        ['_', 'Zzzzz.', { look: { bf: 'sleep' } }],
        ['_', 'It goes very quiet. The sheep all stop eating. They come over to have a look.'],
        ['_', 'The biggest sheep looks at Grandad. It looks at 包包. It looks at Butterfly.'],
        ['_', 'Baa. Baa. Baa.'],
        ['_', 'Three. They are all here.']
      ], end: { coins: 10, text: 'The sheep can go to bed now.' } }
    } }),

  /* 外公 writes English in ㄅㄆㄇ. Grandad writes Chinese in English letters. Neither can read it, so they both need Butterfly (code.js). */
  SHORT({ id: 'mangocode', title: 'The Mango Code', zh: '芒果密碼', flag: '🇦🇺', cover: '🕵️', color: '#ffe3b0', needs: ['ep10'], at: { map: 'mel', pin: 'marsh', who: ['grandad'] }, start: 'ding',
    scenes: {
      ding: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['_', 'Ding! 外公 has sent a message to Grandad\'s phone.'],
        ['grandad', 'Is it Chinese?'],
        ['bao', { zh: '這不是中文！', en: 'This is not Chinese!' }],
        ['_', 'Grandad turns the phone upside down. It does not help.', { hot: 'grandad', how: 'shake', snd: 'swish' }],
        ['bf', 'Wait. It is in ㄅㄆㄇ. But the words are ENGLISH! We have to say it out loud.']
      ], task: { kind: 'code', from: 'agong', title: '🕵️ 外公\'s code', intro: 'Say it out loud. What English words can you hear?', skill: 'en:read',
        words: [['ㄏㄜ ㄌㄡ', 'Hello'], ['ㄇㄞ', 'my'], ['ㄇㄤ ㄍㄡ', 'mango'], ['ㄍㄡ', 'go'], ['ㄅㄞ ㄅㄞ', 'bye bye']], decoys: ['me', 'monkey', 'boy'], say: 'Hello! My mango go bye bye!' }, then: 'gone' },
      gone: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['grandad', 'His mango has gone? Who took it?', { mood: 'shocked' }],
        ['bao', { zh: '不是我！我在這裡！', en: 'It was not me! I am here!' }, { mood: 'scared' }]
      ], ask: 'How will they find out more?', choose: [{ t: 'Ring 外公', go: 'ring' }, { t: 'Send him a message', go: 'write' }] },
      ring: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['_', 'Butterfly rings 外公.', { call: 'agong', dial: true }],
        ['_', 'Zzzzz. Squelch. Zzzzz.'],
        ['bf', 'He has gone back to sleep on the sofa.', { call: '' }],
        ['grandad', 'Then I will send him a message. He can read it when he wakes up.']
      ], go: 'write' },
      write: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['grandad', 'You have to say hello first. I know some Chinese. I wrote it down the way it sounds.'],
        ['_', 'He shows Butterfly. It says: whỳ gong! něe hǒw mah?'],
        ['bao', { zh: '這也不是中文！', en: 'This is not Chinese either!' }, { mood: 'shocked' }]
      ], task: { kind: 'code', from: 'grandad', to: 'zh', title: '🕵️ Grandad\'s code', intro: 'Say it out loud. What Chinese words can you hear?', skill: 'zy:read',
        words: [['whỳ gong', '外公'], ['něe hǒw', '你好'], ['mah', '嗎']], decoys: ['外婆', '好吃', '牛'], say: '外公！你好嗎？' }, then: 'wait' },
      wait: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['_', 'Butterfly sends it. They wait. Grandad eats an apple. 包包 eats the rest of the apple.'],
        ['_', 'Ding!']
      ], task: { kind: 'code', from: 'agong', title: '🕵️ 外公\'s next code', intro: 'Say it out loud. What English words can you hear?', skill: 'en:read',
        words: [['ㄋㄡ', 'No'], ['ㄇㄞ', 'my'], ['ㄇㄤ ㄍㄡ', 'mango'], ['ㄙㄡ ㄈㄚ', 'sofa']], decoys: ['new', 'may', 'soap'], say: 'No! My mango! Sofa!' }, then: 'photo' },
      photo: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['grandad', 'What is a mango sofa?'],
        ['_', 'Ding! Now there is a photo. It is the back of 外公\'s trousers. They are very yellow.'],
        ['bf', 'Nobody took his mango. He SAT on it!', { mood: 'laugh' }],
        ['_', 'Then the phone rings. It is 外婆. She is not happy.'],
        ['ama', { zh: '我的沙發為什麼是黃色的？', en: 'Why is my sofa yellow?' }, { call: 'ama', mood: 'cross' }],
        ['_', 'Ding! One last message from 外公: ㄅ⁠ㄞ ㄅ⁠ㄞ⁠！', { call: '' }],
        ['grandad', 'Ha! I can read that one on my own.', { mood: 'laugh' }]
      ], end: { coins: 10, text: 'ㄅㄞ ㄅㄞ！' } }
    } })
  ,
  /* Butterfly takes Grandad to Taiwan to play chess with 外公. His tones are wrong. Real pairs: 臭/醜, 象棋/香氣, 眼鏡/眼睛, 水餃/睡覺. */
  SHORT({ id: 'grandadtones', title: 'Grandad Wants to Play', zh: '我要下棋！', flag: '🇹🇼', cover: '♟️', color: '#ffd9e4', needs: ['ep10'], at: { map: 'mel', pin: 'marsh', who: ['grandad'] }, ends: 'tw', start: 'nobody',
    scenes: {
      nobody: { bg: 'marsh', cast: ['bf', 'bao', 'grandad'], lines: [
        ['_', 'Grandad sits on his own with a chess board. He looks sad.'],
        ['grandad', 'I want to play chess. But Ama will not play with me. She says I hum.'],
        ['bf', 'Do you hum?'],
        ['grandad', 'No.'],
        ['_', 'He hums.'],
        ['bf', { zh: '包包，你要玩嗎？', en: '包包, do you want to play?' }],
        ['bao', { zh: '我很忙。', en: 'I am very busy.' }],
        ['_', '包包 is not busy. He is looking at a leaf.'],
        ['bf', '外公 plays chess! He plays in the park all day long.'],
        ['grandad', 'Warren does? But he is in Taiwan. That is a long way to go for one game.'],
        ['_', 'Grandad thinks. He hums. He looks at the board. Then he gets up.'],
        ['grandad', 'Two games, then. Let me get my hat!', { mood: 'laugh' }],
        ['grandad', 'I will ask him in Chinese. What is chess in Chinese?'],
        ['bf', { zh: '象棋。', en: 'Chess.' }],
        ['_', 'Grandad says it all the way to Taiwan. He says it a bit wrong. Then he says it a bit more wrong.']
      ], go: 'smell' },
      smell: { bg: 'twpark', travel: 'tw', ticket: { to: 'tw', why: 'Grandad wants to play chess with 外公. 外公 is in Taiwan.', with: ['bao', 'grandad'] }, cast: ['bf', 'bao', 'grandad', 'chess', 'agong'], lines: [
        ['grandad', 'There he is! Shh. Do not help me. I will ask him in Chinese.'],
        ['grandad', { zh: '我要香氣！', en: 'I want a nice smell!' }],
        ['agong', { zh: '香氣？好！跟我來！', en: 'A nice smell? OK! Come with me!' }],
        ['_', '外公 gets up. He walks away from the chess board.'],
        ['grandad', 'Where is Warren going? The chess is right HERE!', { mood: 'shocked' }]
      ], go: 'stall' },
      stall: { trip: { map: 'tw', from: 'agong', to: 'night', by: 'walk', who: ['agong', 'grandad', 'bao', 'bf'], say: 'Sniff, sniff!', dark: true }, bg: 'stall', cast: ['bf', 'bao', 'grandad', 'agong', 'chou'], lines: [
        ['_', '外公 takes them to the best smell in Taiwan. It is a long walk. It gets dark. Then he stops and takes a big sniff.'],
        ['agong', { zh: '好香喔！', en: 'It smells so good!' }, { mood: 'laugh' }],
        ['_', 'Grandad takes a big sniff, too. His hat falls off.', { mood: { grandad: 'shocked' }, look: { grandad: 'hatoff' } }],
        ['_', 'He puts it back on, over his nose.', { mood: { grandad: 'shocked' }, look: { grandad: 'hatnose' } }],
        ['grandad', 'What IS that? It smells like a wet sheep in a boot! I must tell the man.'],
        ['grandad', { zh: '好醜！好醜！', en: 'So ugly! So ugly!' }],
        ['chou', { zh: '醜？我的豆腐不醜！', en: 'Ugly? My tofu is not ugly!' }, { mood: 'shocked' }],
        ['_', '周老闆 puts a flower on the tofu.'],
        ['bf', 'Grandad! You said it is UGLY! It is the same sound, but the tone is wrong.', { mood: { bf: 'laugh' } }]
      ], task: { kind: 'tone', who: 'grandad', title: '🗣️ Help Grandad say it', want: '臭', en: 'stinky', e: '🤢', said: '醜', saidEn: 'ugly', saidE: '👹', zy: ['ㄔㄡˋ'], was: ['ㄔㄡˇ'],
        still: 'That is still ugly. 周老闆 puts one more flower on the tofu.', huh: '周老闆 shakes his head. That is not it.' }, then: 'stinky' },
      stinky: { bg: 'stall', cast: ['bf', 'bao', 'grandad', 'agong', 'chou'], look: { grandad: 'hatnose' }, lines: [
        ['grandad', { zh: '好臭！', en: 'So stinky!' }],
        ['chou', { zh: '臭？謝謝！', en: 'Stinky? Thank you!' }, { mood: 'laugh' }],
        ['_', 'He gives Grandad a very big plate of it.'],
        ['grandad', 'Oh no. He is looking at me. How do I eat it?', { mood: 'scared', look: { grandad: '' } }]
      ], ask: 'What will you tell him?', choose: [{ t: 'Hold your nose!', go: 'nose' }, { t: 'Eat it with the pickles!', go: 'pickles' }] },
      nose: { bg: 'stall', cast: ['bf', 'bao', 'grandad', 'agong', 'chou'], lines: [
        ['_', 'Grandad holds his nose with one hand. He holds his chopsticks with the other hand. Now he has no hand for the plate.'],
        ['_', '包包 holds the plate. 包包 has no one to hold his nose.', { mood: { bao: 'scared' } }]
      ], go: 'yum' },
      pickles: { bg: 'stall', cast: ['bf', 'bao', 'grandad', 'agong', 'chou'], lines: [
        ['agong', { zh: '要跟泡菜一起吃。', en: 'You have to eat it with the pickles.' }],
        ['_', 'Grandad eats all the pickles. Then he looks at the plate. The tofu is still there.', { mood: { grandad: 'scared' } }]
      ], go: 'yum' },
      yum: { bg: 'stall', cast: ['bf', 'bao', 'grandad', 'agong', 'chou'], lines: [
        ['_', 'Crunch. Grandad stops. He looks at the tofu. He looks at it for a long time.'],
        ['grandad', 'It smells like feet. But it tastes like CHIPS!', { mood: 'laugh' }],
        ['_', 'He eats four plates. Now Grandad smells, too.'],
        ['grandad', 'That was good. But I still want to play chess! Why did he take me here?'],
        ['bf', 'You asked for a nice smell! Let me help you.', { mood: 'laugh' }]
      ], task: { kind: 'tone', who: 'grandad', title: '🗣️ Now ask for chess', want: '象棋', en: 'chess', e: '♟️', said: '香氣', saidEn: 'nice smell', saidE: '👃', zy: ['ㄒㄧㄤˋ', 'ㄑㄧˊ'], was: ['ㄒㄧㄤ', 'ㄑㄧˋ'],
        still: 'That is still a nice smell. 周老闆 gets a fifth plate.', huh: '外公 does not know that word. He takes one more sniff.' }, then: 'board' },
      board: { trip: { map: 'tw', from: 'night', to: 'house', by: 'walk', who: ['agong', 'grandad', 'bao', 'bf'], say: 'Home to 外婆!' }, bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { grandad: 'hatglasses' }, lines: [
        ['_', 'At last! 外公 takes them home and gets out the chess. 外婆 opens all the windows.'],
        ['grandad', 'The words on these are very small. Where are my reading glasses?'],
        ['grandad', { zh: '我的眼睛不見了！', en: 'My eyes are gone!' }],
        ['ama', { zh: 'ㄍㄜˊ ㄖㄢˊ ㄉㄞˋ ㄉㄜˊ，你的眼睛在這裡！', en: 'Grandad, your eyes are here!' }, { mood: 'shocked' }],
        ['_', '外婆 taps him on the nose. 外公 looks under the table.', { hot: 'agong', by: 'ama', snd: 'pop' }]
      ], task: { kind: 'tone', who: 'grandad', title: '🗣️ What has he lost?', want: '眼鏡', en: 'glasses', e: '👓', said: '眼睛', saidEn: 'eyes', saidE: '👀', zy: ['ㄧㄢˇ', 'ㄐㄧㄥˋ'], was: ['ㄧㄢˇ', 'ㄐㄧㄥ'],
        still: 'That is still eyes. 外公 looks for them in the soup pot.', huh: '外婆 shakes her head. That is not it.' }, then: 'hat' },
      hat: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { grandad: 'hatglasses' }, lines: [
        ['grandad', { zh: '我的眼鏡不見了！', en: 'My glasses are gone!' }],
        ['ama', { zh: '在你的帽子上！', en: 'They are on your hat!' }, { mood: 'laugh' }],
        ['_', 'Grandad puts his hand up. So they are.', { hot: 'grandad', snd: 'pop', look: { grandad: 'hatglasses gethat' } }]
      ], go: 'sets' },
      sets: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { grandad: 'reading' }, lines: [
        ['grandad', 'Now I can see! Wait. This is not MY chess. Where is the horse with the long face?', { mood: 'shocked' }],
        ['_', 'Grandad gets his own chess out of his hat. 外公 picks up the horse. He looks at the bottom of it.', { look: { chess: 'west' } }],
        ['agong', { zh: '字呢？', en: 'Where are the words?' }, { mood: 'shocked' }],
        ['grandad', 'I want to play MY chess, Warren.', { mood: 'cross' }],
        ['agong', { zh: '我要下我的棋！', en: 'I want to play MY chess!' }, { mood: 'cross' }],
        ['bf', 'Hang on. Some of them are the same!']
      ], task: { kind: 'zhpick', c: '馬', title: '♟️ Which ones are the same?', ask: '外公\'s chess has words. Drag each word to the same piece in Grandad\'s chess.', pics: { '馬': [() => chessPic('en', 'horse'), 'horse'], '兵': [() => chessPic('en', 'pawn'), 'soldier'], '車': [() => chessPic('en', 'castle'), 'castle'], '將': [() => chessPic('en', 'king'), 'king'] } }, then: 'west' },
      west: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { chess: 'west', grandad: 'reading' }, lines: [
        ['agong', { zh: '好！客人先！', en: 'OK! Guests first!' }],
        ['_', 'So they play Grandad\'s chess. 外公 does not know how. Butterfly helps him.']
      ], task: { kind: 'chess', title: '♟️ Help 外公 play', set: 'en', foe: 'Grandad', ask: 'You are purple. Get the white piece!', why: 'You got them all!', rounds: [
        { size: [5, 5], me: ['castle', 1, 4], food: ['pawn', 1, 1], rule: 'A castle goes in a straight line. It can go a long way.', dots: true },
        { size: [5, 5], me: ['castle', 0, 4], food: ['pawn', 3, 1], rest: [['pawn', 2, 4]], rule: 'A castle goes in a straight line. This time you need two moves. Do not stop where the pawn can take you!' },
        { size: [5, 5], me: ['horse', 1, 4], food: ['castle', 2, 2], rest: [['pawn', 1, 3]], rule: 'A horse hops. It goes two steps, then one step to the side.', dots: true }] }, then: 'eatit' },
      eatit: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { chess: 'west', grandad: 'reading' }, lines: [
        ['agong', { zh: '吃！', en: 'Eat!' }, { mood: 'laugh' }],
        ['grandad', 'EAT? Warren is going to eat my castle?', { mood: 'shocked' }],
        ['bf', 'No! In Chinese, you do not TAKE the other pieces. You EAT them.'],
        ['_', '包包 gets down off the table.', { mood: { bao: 'scared' } }]
      ], go: 'east' },
      east: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { grandad: 'reading' }, lines: [
        ['agong', { zh: '換我的棋！', en: 'Now it is time for my chess!' }],
        ['_', 'Now Grandad does not know how to play. Butterfly helps him, too.']
      ], task: { kind: 'chess', title: '♟️ Help Grandad play', set: 'zh', foe: '外公', ask: 'You are red. Eat the black piece!', why: 'You ate them all!', rounds: [
        { size: [5, 4], me: ['兵', 2, 3], food: ['馬', 2, 1], rule: '兵 is a soldier. It goes up, one step at a time.', dots: true },
        { size: [5, 4], me: ['車', 0, 3], food: ['卒', 3, 0], rule: '車 goes just like a castle.' },
        { size: [5, 4], me: ['馬', 1, 3], food: ['車', 2, 1], rule: '馬 hops just like a horse.', dots: true }] }, then: 'winning' },
      winning: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'chess', 'agong', 'ama'], look: { grandad: 'reading' }, lines: [
        ['grandad', { zh: '吃！', en: 'Eat!' }, { mood: 'laugh' }],
        ['_', 'They play and play. Grandad hums. 外公 hums, too. Grandad is winning!'],
        ['grandad', 'I can smell dumplings! Shh. I will ask for some.'],
        ['grandad', { zh: '我要睡覺！', en: 'I want to sleep!' }],
        ['agong', { zh: '好！不玩了！大家去睡覺！', en: 'Good! No more chess! Everyone go to sleep!' }, { mood: 'laugh' }],
        ['_', '外公 puts out the light, very fast. 外婆 puts the dumplings away.', { dark: 'dusk' }],
        ['grandad', 'No! I was WINNING! And where are my dumplings going?', { mood: 'shocked' }]
      ], task: { kind: 'tone', who: 'grandad', title: '🗣️ Save the dumplings!', want: '水餃', en: 'dumplings', e: '🥟', said: '睡覺', saidEn: 'sleep', saidE: '😴', zy: ['ㄕㄨㄟˇ', 'ㄐㄧㄠˇ'], was: ['ㄕㄨㄟˋ', 'ㄐㄧㄠˋ'],
        still: 'That is still sleep. 外公 gets Grandad a pillow.', huh: '外婆 does not know that word. The dumplings go in the fridge.' }, then: 'eat' },
      eat: { bg: 'amahouse', cast: ['bf', 'bao', 'grandad', 'agong', 'ama'], lines: [
        { record: 'wantdumplings', who: 'grandad', ask: 'You say it for me. Then I will say it just like you!' },
        ['grandad', { zh: '我要水餃！', en: 'I want dumplings!' }, { play: 'wantdumplings' }],
        ['ama', { zh: '水餃！好！', en: 'Dumplings! Good!' }, { mood: 'laugh' }],
        ['_', 'Grandad eats twenty dumplings. He asks for more, just so he can say it again.'],
        ['bao', { zh: '別看我！我不是水餃！', en: 'Do not look at me! I am not that sort of dumpling!' }, { mood: 'scared' }]
      ], go: 'night' },
      night: { later: 'late', bg: 'amahouse', dark: 'dusk', cast: ['bf', 'bao', 'grandad', 'agong', 'ama'], look: { agong: 'sleep' }, lines: [
        ['_', 'Now it is late. Grandad is very full. This time, he DOES want to go to bed.'],
        ['grandad', 'I know this one. I do not need any help at all.'],
        ['grandad', { zh: '我要水餃！', en: 'I want dumplings!' }, { play: 'wantdumplings' }],
        ['ama', { zh: '你還要吃？好！', en: 'You want to eat more? Good!' }, { mood: 'laugh' }],
        ['_', '外婆 gets out her biggest pot.'],
        ['grandad', 'That is a very big pot. Butterfly, is that my bed?', { mood: 'shocked' }]
      ], ask: 'What will Butterfly do?', choose: [{ t: 'Tell 外婆 he wants to sleep', go: 'bed' }, { t: 'Say nothing', go: 'more' }] },
      bed: { bg: 'amahouse', dark: 'dusk', cast: ['bf', 'bao', 'grandad', 'ama'], lines: [
        ['bf', { zh: '外婆，他要睡覺！', en: '外婆, he wants to sleep!' }],
        ['ama', { zh: '好。那我們吃！', en: 'OK. Then WE will eat!' }],
        ['_', 'Grandad gets a bed. 包包 gets a seat a long way from the pot.']
      ], end: { coins: 10, text: '晚安！' } },
      more: { bg: 'amahouse', dark: 'dusk', cast: ['bf', 'bao', 'grandad', 'ama'], lines: [
        ['_', 'Plop, plop, plop. Thirty dumplings go in the pot. Thirty dumplings come out.'],
        ['ama', { zh: '多吃一點！', en: 'Eat more!' }],
        ['_', 'Grandad eats them. He falls asleep with the last one still on his chopsticks.', { look: { grandad: 'sleep' } }]
      ], end: { coins: 10, text: '晚安！' } }
    } })
].map(shortWear));
Object.assign(MY_LINES, { wantdumplings: { e: '🥟', at: 'Grandad Wants to Play', zh: '我要水餃！', en: 'I want dumplings!' } });
