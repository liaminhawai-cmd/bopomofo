/* Episode 9 — Three Dinners (Melbourne). 外婆 and 外公 visit Ama and Grandad. Nobody understands anybody, so Butterfly is the translator.
   外婆 at a burger shop, Grandad at a Chinese restaurant, 外公 at a Spanish one. Each mix-up is a real one:
   beetroot and "the lot"; 湯 / 糖, and the full bowl and the empty bowl; sí / 四. */
Object.assign(CAST, {
  shane:  { n: 'Shane', e: '🧑🏼‍🍳', c: '#f9e3c8', bio: 'He makes burgers. He puts everything in them.' },
  zhang:  { n: '張小姐', zh: '張小姐', e: '👩🏻', c: '#fbdede', bio: 'She never gets an order wrong.' },
  carmen: { n: 'Carmen', e: '💃🏽', c: '#fbd7cf', bio: 'She has a very small restaurant with very small plates.' }
});
Object.assign(BG, {
  burger:  { sky: '#fdebd0', ground: '#d9c7a8', where: 'The burger shop, Melbourne' },
  yumcha:  { sky: '#f7dfc8', ground: '#b98b62', where: 'A Chinese restaurant, Melbourne' },
  landsign: { sign: { t: 'ANNE +\nWARREN', cls: 'pair', by: 'grandad' }, sky: '#cfe6ff', ground: '#d9d9d9', where: 'The airport' },
  tapas:   { sky: '#f6d3a8', ground: '#b5764e', where: 'A Spanish restaurant, Melbourne' }
});

EPISODES.push({
  id: 'ep9', needs: ['ep5'], at: { map: 'mel', pin: 'airport' }, title: 'Three Dinners', zh: '三頓晚餐', flag: '🇦🇺', wear: { bao: 'sticker' }, cover: '🍽️', color: '#f9dccb',
  noMap: true, start: 'wait',
  scenes: {
    wait: { bg: 'landsign', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'Butterfly and 包包 go to the airport. Look who is here! It is Ama and Grandad.'],
      ['bf', 'Are you going on a plane?'],
      ['bmama', 'No, darling. We are here to meet somebody.'],
      ['bf', 'Who?'],
      ['grandad', 'I can not tell you. It is a SECRET.'],
      ['_', 'Butterfly looks at his sign.'],
      ['bf', 'I think I know who it is.'],
      ['grandad', 'How? Who told you?', { mood: 'shocked' }]
    ], go: 'meet' },
    meet: { bg: 'landsign', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong'], lines: [
      ['_', 'The doors open. Out come 外婆 and 外公! 外公 has one small bag. 外婆 has six big ones.', { in: ['ama', 'agong'], look: { ama: 'sixbags', agong: 'onebag' } }],
      ['grandad', 'G\'day, Butterfly!'],
      ['agong', { hok: 'lihoo', to: 'grandad', en: 'Hello!', re: 'He says g\'day, Grandad.' }],
      ['grandad', 'Good to see you, Warren! And you, Anne!'],
      ['bmama', { es: '¡Hola! ¡Qué alegría!', en: 'Hello! What joy!' }],
      ['agong', { zh: 'ㄍㄜˊ ㄖㄢˊ ㄉㄞˋ ㄉㄜˊ！', en: 'Grandad!' }, { mood: 'laugh' }],
      ['grandad', 'What did he say? Is that a kind of soup?'],
      ['bf', 'No! He said GRANDAD!', { mood: 'laugh' }],
      ['ama', { zh: 'ㄚ ㄇㄚ！', en: 'Ama!' }, { mood: 'laugh' }],
      ['ama', { hok: 'jiapa', to: 'bmama', en: 'Have you eaten yet?' }],
      ['_', 'They all look at each other. Then they all look at Butterfly.'],
      ['bf', 'Oh no. I am going to be very busy.', { mood: 'scared' }],
      ['grandad', 'Dinner time! I say burgers.'],
      ['bmama', 'No! I am going to cook. In SPAIN we know how to eat.'],
      ['ama', { zh: '我來煮！', en: 'I will cook!' }],
      ['bf', 'Um. We can have three dinners?'],
      ['_', 'So they do. Butterfly takes 外婆 to get a burger first.']
    ], go: 'burger' },

    burger: { trip: { map: 'mel', from: 'airport', to: 'street', by: 'ute', who: ['grandad', 'bmama', 'ama', 'agong', 'bao', 'bf'], say: 'Off to dinner one!' }, bg: 'burger', cast: ['bf', 'bao', 'ama', 'shane'], lines: [
      ['_', 'Dinner one is at the burger shop. 外婆 has never had a burger. She lifts up the top and looks in.'],
      ['ama', { zh: '麵包裡面有肉。這是包子！', en: 'There is meat inside bread. This is a bun!' }],
      ['bao', { zh: '這不是包子！我也不是包子！', en: 'It is not a bun! And I am not a bun!' }, { mood: 'cross' }],
      ['ama', { zh: '這個太小了！', en: 'This is too small!' }, { mood: 'cross' }],
      ['shane', 'Is she OK? What did she say?']
    ], task: { kind: 'reply', who: 'shane', line: 'Is she OK? What did she say? 這個太小了！', title: '💬 Tell Shane in English',
      options: [{ t: 'She says it is too small.', ok: true, back: 'Too small? Nobody has ever said that!' },
        { t: 'She says it is too hot.', back: 'I can blow on it. Is that OK?' },
        { t: 'She says you are too small.', back: 'Hey! I am still growing!' }] }, then: 'lot' },
    lot: { bg: 'burger', cast: ['bf', 'bao', 'ama', 'shane'], lines: [
      ['shane', 'Does she want a burger with the lot?'],
      ['bf', { zh: '外婆，全部都要嗎？', en: '外婆, do you want all of it?' }],
      ['ama', { zh: '全部都要！', en: 'I want ALL of it!' }],
      ['_', 'So Shane puts in all of it. Egg, cheese, bacon, onion, pineapple, beetroot. Then the fish. Then the chips. Then the menu.'],
      ['_', 'The burger is as tall as 外婆. She takes one bite. Something red runs down her arm.', { mood: { bf: 'shocked', shane: 'laugh' }, feed: ['ama', '🍔'] }],
      ['ama', { zh: '流血了！', en: 'It is bleeding!' }, { mood: 'scared' }],
      ['bf', { zh: '外婆，那不是血！那是甜菜根！', en: 'It is not blood, 外婆! It is beetroot!' }]
    ], ask: '外婆 does not trust this burger. What now?', choose: [
      { t: '🥢 Give her some chopsticks', go: 'sticks' },
      { t: '👩🏻‍🍳 Let her into the kitchen', go: 'kitchen' }] },
    sticks: { bg: 'burger', cast: ['bf', 'bao', 'ama', 'shane'], lines: [
      ['_', '外婆 picks the burger to bits with her chopsticks. She puts it into nine small piles. Now it is a proper dinner.'],
      ['shane', 'That is the best thing I have ever seen.'],
      ['ama', { zh: '你也太瘦了。坐下來吃！', en: 'You are too thin as well. Sit down and eat!' }],
      ['_', 'Shane does what he is told.']
    ], go: 'tang' },
    kitchen: { bg: 'burger', cast: ['bf', 'bao', 'ama', 'shane'], lines: [
      ['_', '外婆 ties on an apron. She throws out the buns. She puts on a pot of rice.'],
      ['ama', { hok: 'kuaisun', to: 'shane', en: 'Eat it while it is hot!' }],
      ['shane', 'What did she say?', { mood: 'shocked' }],
      ['bf', 'She says you work for her now.'],
      ['shane', 'OK.']
    ], go: 'tang' },

    tang: { drive: { by: 'ute', who: ['grandad', 'bmama', 'ama', 'agong', 'bao', 'bf'] }, bg: 'yumcha', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong', 'zhang'], lines: [
      ['_', 'Dinner two is at a Chinese restaurant. Grandad wants to order in Chinese. He has been practising in the ute.'],
      ['grandad', 'I want the soup. Soup is 湯. Watch this. Ahem. 糖!'],
      ['zhang', { zh: '糖？好！', en: 'Sugar? OK!' }],
      ['_', 'She brings him a bowl of sugar.'],
      ['grandad', 'This is very dry soup.', { mood: 'shocked' }],
      ['grandad', 'I will say it louder. 糖!'],
      ['_', 'Now he has two bowls of sugar.'],
      ['bf', 'Grandad, your voice goes UP. That is 糖, sugar. Soup stays flat. Like this: 湯.']
    ], task: { kind: 'zhpick', c: '湯', title: '🍜 Soup or sugar?', ask: 'Help Grandad! Drag each word onto the right picture. Look at the tones!',
      pics: { '湯': ['🍲', 'soup'], '糖': ['🍬', 'sugar'] } }, then: 'tang2' },
    tang2: { bg: 'yumcha', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong', 'zhang'], lines: [
      { record: 'soup', who: 'grandad', ask: 'Show me how. I will say it just like you!' },
      ['grandad', { zh: '我要湯！', en: 'I want soup!' }, { play: 'soup' }],
      ['zhang', { zh: '湯！馬上來！', en: 'Soup! Coming right up!' }],
      ['_', 'Grandad drinks all his soup. He was told to always finish his dinner. An empty bowl says "Thank you".', { feed: ['grandad', '🍲', 3] }],
      ['_', 'But 外婆 sees an empty bowl. To her, an empty bowl says "I am still hungry!" So she fills it up.'],
      ['_', 'Grandad finishes it. 外婆 fills it. Grandad finishes it. 外婆 fills it.'],
      ['grandad', 'Help. I have had eleven.', { mood: 'scared' }],
      ['ama', { zh: '他好會吃！我喜歡他！', en: 'He is so good at eating! I like him!' }, { mood: 'laugh' }]
    ], ask: 'How can Butterfly save Grandad?', choose: [
      { t: '🤫 Tell him to leave a bit', go: 'leave' },
      { t: '🥣 Put his hat over the bowl', go: 'hatbowl' }] },
    leave: { bg: 'yumcha', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong', 'zhang'], lines: [
      ['bf', 'Grandad! Leave a bit in the bowl! Then she knows you are full.'],
      ['_', 'Grandad leaves one noodle. It is the hardest thing he has ever done.'],
      ['ama', { zh: '啊，爺爺吃飽了！', en: 'Ah, Grandad is full!' }]
    ], go: 'bill' },
    hatbowl: { bg: 'yumcha', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong', 'zhang'], lines: [
      ['_', 'Butterfly puts a hat over the bowl. 外婆 looks at the hat. She lifts up one side.'],
      ['_', 'In goes the soup.'],
      ['grandad', 'I give up. Pass me the spoon.', { mood: 'scared' }]
    ], go: 'bill' },
    bill: { bg: 'yumcha', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong', 'zhang'], lines: [
      ['_', 'Then the bill comes. 外公 wakes up at once. He grabs one end of it. Grandad grabs the other end.'],
      ['agong', { zh: '我請客！', en: 'This is my treat!' }, { mood: 'cross' }],
      ['grandad', 'No, no, mate. I will pay!', { mood: 'cross' }],
      ['_', 'They pull. They pull harder. Rip!', { hot: 'grandad', by: '', how: 'shake', snd: 'swish', mood: { agong: 'cross', grandad: 'cross' } }],
      ['_', 'Ama paid ten minutes ago.'],
      ['grandad', 'I do not want any more sugar soup. Can you write 湯 on my hand?']
    ], task: { kind: 'zy', c: '湯', zy: 'ㄊㄤ', w: '熱湯', m: 'soup', title: '✍️ Grandad\'s hand', ask: 'Write 湯 in ㄅㄆㄇ on Grandad\'s hand.' }, then: 'tapas' },

    tapas: { drive: { by: 'ute', who: ['grandad', 'bmama', 'ama', 'agong', 'bao', 'bf'] }, bg: 'tapas', cast: ['bf', 'bao', 'bmama', 'grandad', 'agong', 'carmen'], lines: [
      ['_', 'Dinner three is at a Spanish restaurant. Ama is so happy. She can talk Spanish all night!'],
      ['carmen', { es: '¡Hola! ¿Tienen hambre?', en: 'Hello! Are you hungry?' }],
      ['bmama', { es: '¡Sí, sí, sí!', en: 'Yes, yes, yes!' }],
      ['_', '外公 sits up. He knows that word!'],
      ['agong', { zh: '四、四、四？她要十二個！', en: 'Four, four, four? She wants twelve!' }, { mood: 'shocked' }],
      ['_', 'So 外公 helps. He holds up his fingers. Carmen brings twelve of everything.'],
      ['carmen', { es: '¿Más?', en: 'More?' }],
      ['bmama', { es: '¡Sí!', en: 'Yes!' }],
      ['_', '外公 holds up four more fingers. The plates are tiny. But there are a LOT of them.'],
      ['agong', { zh: '她為什麼一直說「四」？', en: 'Why does she keep saying "four"?' }]
    ], task: { kind: 'reply', who: 'agong', line: { zh: '她為什麼一直說「四」？' }, title: '💬 Tell 外公 what Ama means',
      options: [{ zh: '她說「好」！', ok: true, back: '啊！不是四！', why: 'Sí is Spanish for yes. It sounds just like 四! 外公 says, "Ah! It is not four!"' },
        { zh: '她很喜歡四！', back: '那我再點四個！', why: 'You said, "She likes four a lot!" He says, "Then I will order four more!"' },
        { zh: '她今年四歲！', back: '四歲？看起來不像！', why: 'You said, "She is four years old!" He says, "Four? She does not look it!"' }] }, then: 'tapas2' },
    tapas2: { bg: 'tapas', cast: ['bf', 'bao', 'bmama', 'grandad', 'agong', 'carmen'], lines: [
      ['_', 'There are forty-four plates on the table. There are plates on the chairs. There is a plate on 包包.'],
      ['grandad', 'Well, I am not finishing THAT.'],
      ['bf', 'I know who can help. Carmen, can we take it home?'],
      ['carmen', { es: '¡Sí!', en: 'Yes!' }],
      ['agong', { zh: '四！', en: 'Four!' }],
      ['_', '外公 winks. He was joking that time.', { mood: { agong: 'laugh' } }],
      ['_', 'Carmen puts all the food in a box. She puts 包包 in the box, too.', { hot: 'bao', by: 'carmen', snd: 'pop', mood: { bao: 'shocked' } }]
    ], task: { kind: 'build', title: '✏️ A sign for 包包', ask: '包包 wants a sign on him. Quick!', answer: 'I am not food. Do not eat me.', also: ['Do not eat me. I am not food.'], decoys: ['hungry'],
        odd: { hungry: 'He IS hungry. But that is not the problem.' } }, then: 'home' },

    home: { trip: { map: 'mel', from: 'street', to: 'marsh', by: 'ute', who: ['grandad', 'bmama', 'ama', 'agong', 'bao', 'bf'], say: 'Home to Bacchus Marsh!' }, bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong'], lines: [
      ['_', 'They take it all back to Bacchus Marsh. They put out one long table under the apple tree.'],
      ['_', 'There are tiny Spanish plates. There is rice. There are two bowls of sugar.'],
      { later: 'night' },
      ['_', 'Then the sun goes down. It is very dark under the tree.', { dark: true }],
      ['ama', { zh: '太暗了！我看不到誰太瘦！', en: 'It is too dark! I cannot see who is too thin!' }],
      ['_', 'She puts some rice in front of Grandad. Then she puts some rice in front of the tree.'],
      { use: 'torch', goal: 'Find something that makes light.', hint: 'You used it in the big storm.', ask: 'Oh no. 外婆 is feeding the apple tree!', no: { phone: 'She rings 外婆. 外婆 is right next to her. They have a nice chat.', sandwich: 'Now there is even MORE food. And the tree has a sandwich.', seed: 'She could plant one more tree. Then 外婆 would feed that one, too.', library: 'It is too dark to read. That is the problem.', casebook: 'She writes, "It is dark." Nobody can read it.', map: 'The map says TREE. 外婆 cannot see the map.', tea: 'The tree has a bubble tea now, too.', riddles: '"What is green and has had two dinners?" says the card. "The tree," says Butterfly.' } },
      ['_', 'Click! Now 外婆 can see them all. She looks at them one by one.', { dark: 'dusk', look: { bf: 'torch' } }],
      ['grandad', 'Hey! That is my old torch!'],
      ['ama', { hok: 'ketsiah', en: 'Eat a bit more!' }],
      ['bmama', { es: '¡Come más!', en: 'Eat some more!' }],
      ['grandad', 'Tuck in!'],
      ['bf', 'Wait. You are all saying the SAME THING!', { mood: 'shocked' }]
    ], task: { kind: 'readpick', title: '🗣️ The same thing', ask: 'What are they all telling her?', options: [{ e: '🍛', label: 'Eat more!', ok: true, why: 'Yes! In Taiwanese, in Spanish and in English.' },
        { e: '🛏️', label: 'Go to bed!', why: 'Not yet. There is too much food left.' }, { e: '🤫', label: 'Be quiet!', why: 'Nobody here is quiet.' }] }, then: 'home2' },
    home2: { bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong'], look: { bf: 'torch' }, dark: 'dusk', lines: [
      ['_', 'Four grandparents look at each other. Then they all look at Butterfly.'],
      ['ama', { zh: '太瘦了！', en: 'Too thin!' }],
      ['_', 'Ama nods. She did not need Butterfly to tell her what THAT meant.'],
      ['_', 'And Butterfly gets four dinners.']
    ], end: { coins: 30, text: 'Next time: four dinners make a lot of rubbish, and 外婆 hears a song.' } }
  }
});
Object.assign(MY_LINES, { soup: { e: '🍲', at: 'Grandad\'s best Chinese', zh: '我要湯！', en: 'I want soup!' } });
