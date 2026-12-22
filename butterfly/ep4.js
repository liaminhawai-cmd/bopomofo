/* Episode 4 — The Ice Cream Van of Doom (Melbourne, summer)
   Mostly English, with 包包 teaching Captain Cocoa a little Chinese. */
Object.assign(CAST, {
  biscuit: { n: 'Biscuit', e: '🐶', c: '#f2e2c9', bio: 'A beagle at the airport. Sniffs every bag for food. Has never once been wrong. Very proud.' },
  officer: { n: 'Officer Jones', e: '👮🏽‍♀️', c: '#dfe6f5', bio: 'Works at the airport with Biscuit. Has heard every excuse. Has a big sticker book.' },
  gary:    { n: 'Gary', e: '🐦', c: '#eef1f4', bio: 'A seagull. Leader of the Chip Gang. Only says "Mine!" Says it a lot.' },
  kylie:   { n: 'Kylie', e: '🏊🏼‍♀️', c: '#d6f0fa', bio: 'A lifeguard at the beach. Has a whistle and uses it.' },
  bmama:   { n: 'Ama', e: '👵🏼', c: '#f6e0e6', bio: 'Butterfly\'s grandma in Bacchus Marsh. Says a little bit in Spanish. Thinks everyone is too thin. (So does 外婆.)' },
  grandad: { n: 'Grandad', e: '👴🏼', c: '#e3ecdc', bio: 'Butterfly\'s grandad in Bacchus Marsh. Has an old ute, an old torch and a lot of apple trees.' },
  ruby:    { n: 'Ruby', e: '👧🏽', c: '#fde2e2', bio: 'Six and a half. Wanted a choc ice cream. Got broccoli. Very, very cross.' }
});
Object.assign(BG, {
  beach: { sky: '#bde6ff', ground: '#f3dfa2', props: ['☀️', '🌊', '⛱️', '🐦', '🌊'], where: 'The beach, Melbourne' },
  marsh: { sky: '#cfe8ff', ground: '#c9d98f', props: ['🍎', '🌳', '🍏', '🦘', '🌳', '🍎'], where: 'Ama and Grandad\'s house, Bacchus Marsh' },
  van:   { sky: '#bde6ff', ground: '#f3dfa2', props: ['🚐', '🥦', '🍦', '🥦'], where: 'The ice cream van' }
});

EPISODES.push({
  id: 'ep4', title: 'The Ice Cream Van of Doom', zh: '可怕的冰淇淋車', flag: '🇦🇺', cover: '🍦', color: '#d4ecf7',
  start: 'customs',
  scenes: {
    customs: { travel: 'au', bg: 'airport', cast: ['bf', 'officer', 'biscuit'], lines: [
      ['_', 'Butterfly lands back in Melbourne. 包包 hides in her bag. Shh!'],
      ['_', 'Then a beagle trots up to the bag. Sniff, sniff, SNIFF!'],
      ['biscuit', 'Woof! Food! There is FOOD in that bag! I am never wrong!'],
      ['officer', 'Good dog, Biscuit. Hello, miss. Do you have any food in your bag?']
    ], task: { kind: 'reply', who: 'officer', line: 'Do you have any food in your bag?', title: '💬 Tell the truth!',
      options: [{ t: 'Yes. A dumpling. But he is my friend.', ok: true, back: 'Your friend is a dumpling? Can I see him?' },
        { t: 'No. Just socks.', back: 'Hmm. Biscuit does not bark at socks.' },
        { t: 'Food? What is food?', back: 'Nice try, miss. Is there food in the bag?' }] },
      then: 'customs2' },
    customs2: { bg: 'airport', cast: ['bf', 'bao', 'officer', 'biscuit'], lines: [
      ['bao', { zh: '你好！我是包包！', en: 'Hello! I am 包包!' }],
      ['officer', 'A talking dumpling. Well. That is a first.'],
      ['biscuit', 'I knew it! I am NEVER wrong!'],
      ['officer', 'He can come in. But he gets a sticker. Every food gets a sticker.'],
      ['_', '包包 gets a big sticker that says CHECKED. He is very proud of it.']
    ], go: 'shop' },

    shop: { bg: 'shop', cast: ['bf', 'bao', 'cocoa', 'mack'], lines: [
      ['cocoa', 'Butterfly! You are back! I kept the shop safe! From under the shelf!'],
      ['cocoa', 'Did you bring me any {snack}?'],
      ['bf', 'Sorry. I ate it.'],
      ['bf', 'Captain Cocoa, this is 包包. 包包, this is Captain Cocoa.'],
      ['bao', { zh: '你好！', en: 'Hello!' }],
      ['_', '包包 is a hot dumpling. Steam comes off him. Captain Cocoa starts to drip.'],
      ['cocoa', 'Nice to meet you. Please stand over there. Far over there.'],
      ['bao', { zh: '我教你中文！', en: 'I will teach you Chinese!' }]
    ], task: { kind: 'zhpick', c: '日', from: ['日', '月', '目'], hear: true, ask: '包包 says: the sun is why you melt! Find 日 (sun). Careful — 月 and 目 look like it.' }, then: 'shop2' },
    shop2: { bg: 'shop', cast: ['bf', 'bao', 'cocoa', 'mack'], lines: [
      ['cocoa', 'Sun! 日! That is my enemy! I will learn ALL the Chinese!'],
      ['mack', 'Butterfly! Look at the news!'],
      ['_', 'On the TV, there is a big green van at the beach. Kids wait in a long line. They look sad.'],
      ['ruby', '(on the TV) I wanted CHOC! I got BROCCOLI!'],
      ['bf', 'The Baron! He has an ice cream van! To the beach!']
    ], go: 'beach' },

    beach: { bg: 'beach', cast: ['bf', 'bao', 'cocoa'], lines: [
      ['_', 'They get to the beach. The sand is hot and the sea is cold. There are seagulls. So many seagulls!'],
      ['cocoa', 'It is SO hot. I need a hat. And shade. And a fridge.'],
      ['_', 'A lifeguard gives Captain Cocoa a tiny hat. It came off a garden gnome. It has a pointy bit on top.'],
      ['bf', 'The van is at the far end. But first we need to get past all this.']
    ], leads: { ask: 'What will you do first?', need: 3, then: 'van', thenT: 'Go to the van! 🚐',
      list: [{ id: 'gulls', t: '🐦 Deal with the seagulls', go: 'gulls' }, { id: 'flags', t: '🚩 Talk to Kylie the lifeguard', go: 'flags' }, { id: 'ruby', t: '👧🏽 Talk to Ruby', go: 'ruby' }, { id: 'sea', t: '🌊 包包 wants to see the sea', go: 'sea' }, { id: 'diary', t: '📓 Gary\'s chip diary', go: 'diary' }, { id: 'tower', t: '📣 Kylie is shouting something', go: 'tower' }] } },

    diary: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], props: ['📓', '🍟', '🐦', '🍟'], lines: [
      ['_', 'Gary is a seagull. He writes about chips in a little book.'],
      ['gary', 'Mine!'],
      ['bf', 'His chip diary has the ends of the words missing.'],
      ['cocoa', 'He pecked them off. They looked like chips.']
    ], task: { kind: 'morph', title: '📓 Fix Gary\'s chip diary', intro: 'Put the ends back. Gary may have seen the Baron!',
      items: [{ s: 'Yesterday, the gulls ___ at the chips.', base: 'peck', end: 'ed' },
        { s: 'Now Gary is ___ for more chips.', base: 'look', end: 'ing' },
        { s: 'Every day, the Baron ___ green ice cream.', base: 'sell', end: 's' },
        { s: 'Last week, Ruby ___ a green ice cream. Yuck!', base: 'lick', end: 'ed' },
        { s: 'The gulls ___ chips, not ice cream.', base: 'want', end: '' }] }, then: 'diary2' },
    diary2: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], props: ['📓', '🍟', '🐦', '🍟'], lines: [
      ['bf', 'Now I can read it! "Every day, the Baron sells green ice cream. The chocs are in the back of the van."'],
      ['gary', 'MINE!'],
      ['cocoa', 'In the BACK of the van? My friends are in there!']
    ], back: true },

    gulls: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], props: ['🐦', '🍟', '🐦', '🐦'], lines: [
      ['_', 'Gary the seagull lands. Then ten more seagulls land. This is the Chip Gang.'],
      ['gary', 'Mine!'],
      ['cocoa', 'I do not have chips. I AM a choc.'],
      ['gary', 'MINE!'],
      ['bf', 'We need to send them away. I will write a sign.']
    ], task: { kind: 'build', title: '✏️ A sign for the seagulls', ask: 'Make a sign that sends the seagulls away.', answer: 'free chips at the far end', decoys: ['no', 'here'] }, then: 'gulls2' },
    gulls2: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], lines: [
      ['_', 'Gary reads the sign. Then he reads the word "chips" again.'],
      ['gary', 'MINE!!!'],
      ['_', 'The Chip Gang flaps off to the far end. That is where the Baron\'s van is. Hee hee!']
    ], back: true },

    flags: { bg: 'beach', cast: ['bf', 'bao', 'kylie'], props: ['🚩', '🌊', '🏊', '🌊', '🚩'], lines: [
      ['kylie', 'Hey! You! Dumpling! Do not swim there!'],
      ['bao', { zh: '為什麼？', en: 'Why?' }],
      ['kylie', 'Read the sign, mate.']
    ], task: { kind: 'readpick', title: '🚩 The beach sign', text: 'Swim between the red and yellow flags. Do not swim on your own. If you need help, put your hand up.',
      ask: 'Where is the safe place to swim?', options: [{ e: '🚩🏊🚩', ok: true, why: 'Yes. Between the red and yellow flags.' }, { e: '🪨🏊', why: 'Not by the rocks. The sign says between the flags.' }, { e: '🌊🏊🌊', why: 'Not far out on your own. Between the flags.' }] },
      then: 'flags2' },
    tower: { bg: 'beach', cast: ['bf', 'cocoa', 'kylie'], props: ['📣', '🌊', '🏖️', '🌊'], lines: [
      ['_', 'Kylie is up in her tall chair. She shouts through a big megaphone. You cannot read a shout. You have to listen!'],
      ['kylie', 'Oi! Beach helpers! Listen up!']
    ], task: { kind: 'act', who: 'kylie', lang: 'en', title: '📣 Kylie\'s megaphone', intro: 'Listen to Kylie. Do what she says.',
      things: [{ id: 'hat', e: '👒' }, { id: 'chips', e: '🍟' }, { id: 'flag', e: '🚩' }, { id: 'cream', e: '🧴' }],
      spots: [{ id: 'cocoa', e: '🍫' }, { id: 'gary', e: '🐦' }, { id: 'sand', e: '🏖️' }, { id: 'ruby', e: '👧🏽' }],
      steps: [{ say: 'Put the hat on Captain Cocoa!', drag: 'hat', to: 'cocoa' }, { say: 'Give the chips to Gary!', drag: 'chips', to: 'gary' }, { say: 'Stick the red flag in the sand!', drag: 'flag', to: 'sand' }, { say: 'Give the sunscreen to Ruby!', drag: 'cream', to: 'ruby' }] }, then: 'tower2' },
    tower2: { bg: 'beach', cast: ['bf', 'cocoa', 'kylie'], lines: [
      ['kylie', 'Good on ya! Best beach helpers ever.'],
      ['cocoa', 'TWO hats! I will not melt! ...I will melt a bit less.']
    ], back: true },
    flags2: { bg: 'beach', cast: ['bf', 'bao', 'kylie'], lines: [
      ['kylie', 'Good. Between the flags. And hats on! Slip, slop, slap!'],
      ['_', 'Captain Cocoa pulls his gnome hat down. He stops melting a little bit.'],
      ['kylie', 'Oh, and that green van? It has been there all day. It smells like soup.']
    ], back: true },

    ruby: { bg: 'beach', cast: ['bf', 'ruby'], lines: [
      ['_', 'Ruby is sitting on the sand. She has an ice cream. It is green. It has a stalk.'],
      ['ruby', 'I asked for choc. I got broccoli. With SPRINKLES. This is the worst day of my life.'],
      ['bf', 'What did the man in the van look like?']
    ], task: { kind: 'type', title: '👧🏽 Ruby tells you', text: 'He was big and green. He had a monocle. He said, "Mwa ha ha." He had a long black cape.', ask: 'What colour was his cape?', a: ['black'] }, then: 'ruby2' },
    ruby2: { bg: 'beach', cast: ['bf', 'ruby'], lines: [
      ['bf', 'It is the Baron. Do not worry, Ruby. You will get a choc ice cream soon.'],
      ['ruby', 'Promise?'],
      ['bf', 'Butterfly promise.']
    ], back: true },

    sea: { bg: 'beach', cast: ['bf', 'bao'], props: ['🌊', '🐚', '🦀', '🌊'], lines: [
      ['bao', { zh: '哇！大海！', en: 'Wow! The sea!' }],
      ['_', '包包 has never seen the sea. He puts one foot in. Hiss! Steam goes up.'],
      ['bao', { zh: '海水好冷！', en: 'The sea is so cold!' }]
    ], task: { kind: 'zy', c: '海', ask: '包包 wants to write the word for sea in the sand. Write 海 in ㄅㄆㄇ.' }, then: 'sea2' },
    sea2: { bg: 'beach', cast: ['bf', 'bao'], props: ['🌊', '🐚', '🦀', '🌊'], lines: [
      ['_', 'Then a wave washes the word away. 包包 writes it again. The sea washes it away again. 包包 is very cross with the sea.']
    ], back: true },

    van: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], lines: [
      ['baron', 'Mwa ha ha! Who wants ice cream? Broccoli flavour! Broccoli with gravy! Broccoli SURPRISE!'],
      ['bf', 'What is the surprise?'],
      ['baron', 'I had a bath in it first. Mwa ha ha!'],
      ['bf', 'Baron! Stop! Kids want choc!'],
      ['baron', 'Kids will LEARN to love broccoli! It is good for them! Mwa ha ha!'],
      ['_', 'Then the Chip Gang lands on the van. All of them. And Gary.'],
      ['gary', 'MINE!'],
      ['baron', 'Get off! Shoo! These are not chips!'],
      ['bf', 'Now is our chance. Quick, a plan!']
    ], ask: 'What is the plan?', choose: [
      { t: '♨️ 包包 steams up the van windows', go: 'steam' },
      { t: '🦸 Captain Cocoa jumps on the Baron', go: 'jump' }] },
    jump: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], lines: [
      ['cocoa', 'Captain Cocoa to the rescue! HI-YAH!'],
      ['_', 'Captain Cocoa jumps. But it is VERY hot. He melts in the air. He lands as a puddle.'],
      ['cocoa', '(puddle) I meant to do that.'],
      ['bf', 'Hmm. Let\'s try something else.']
    ], go: 'van2' },
    van2: { bg: 'van', cast: ['bf', 'bao', 'baron'], lines: [], ask: 'Try again. What is the plan?', choose: [
      { t: '♨️ 包包 steams up the van windows', go: 'steam' }] },
    steam: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], sound: 'ta', lines: [
      ['bao', { zh: '看我的！', en: 'Watch me!' }],
      ['_', '包包 climbs on the van. He gets very, very hot. Steam! Steam everywhere!'],
      ['baron', 'I cannot see! My monocle is all foggy!'],
      ['_', 'The Baron drives in a circle. Then another circle. Then into a big pile of sand.'],
      ['_', 'Butterfly flies into the back of the van. She opens the freezer and looks in.'],
      ['bf', 'All of Mr Mack\'s chocs! And they are COLD! They did not melt!'],
      ['cocoa', 'My friends! You are safe!'],
      ['_', 'Butterfly reads the Baron\'s plan on the wall of the van.']
    ], task: { kind: 'readpick', title: '📋 The Baron\'s plan', text: 'Step one: get the chocs. Step two: get the van. Step three: make the ice cream green. Step four: fly back to Taiwan when the big storm comes.',
      ask: 'What will the Baron do when the storm comes?', options: [{ e: '✈️', ok: true, why: 'Yes. "Fly back to Taiwan when the big storm comes."' }, { e: '🍦', why: 'That was step three.' }, { e: '🚐', why: 'He got the van at step two.' }] },
      then: 'end' },
    end: { bg: 'beach', cast: ['bf', 'bao', 'cocoa', 'ruby'], lines: [
      ['_', 'Ruby gets the first choc ice cream. She eats it in four bites.'],
      ['ruby', 'This is the BEST day of my life!'],
      ['_', 'Then they look back at the van. The Baron is gone! His monocle is left in the sand.'],
      ['bao', { zh: '他要回台灣！', en: 'He wants to go back to Taiwan!' }],
      ['bf', 'A big storm in Taiwan... a typhoon! He wants to fly in the typhoon. But why?'],
      ['cocoa', 'I am coming this time! I will wear my hat!'],
    ], go: 'marsh' },

    marsh: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], lines: [
      ['_', 'The plane to Taiwan goes tomorrow. So today they go to see Ama and Grandad. They live in Bacchus Marsh.'],
      ['_', 'Ama and Grandad have a big garden with lots and lots of apple trees. It is very hot.'],
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }],
      ['bmama', 'Come in, come in! Get out of the sun!'],
      ['grandad', 'G\'day, Butterfly. Who are your mates?'],
      ['bf', 'This is Captain Cocoa. And this is 包包.'],
      ['grandad', 'A choc and a dumpling. Righto. Keep the choc in the shade, then.'],
      ['bmama', { es: '¡Qué calor!', en: 'It is so hot!' }],
      ['cocoa', 'I agree with this lady. I do not know what she said. But I agree.'],
      ['_', 'Grandad goes up a ladder into an apple tree. He shouts down to them.']
    ], task: { kind: 'act', who: 'grandad', lang: 'en', title: '🍎 Grandad is up the tree', intro: 'You cannot see Grandad. He is in the leaves! Listen and do what he says.',
      things: [{ id: 'red', e: '🍎' }, { id: 'green', e: '🍏' }, { id: 'pear', e: '🍐' }, { id: 'water', e: '💧' }],
      spots: [{ id: 'bucket', e: '🪣' }, { id: 'bao', e: '🥟' }, { id: 'box', e: '📦' }, { id: 'cocoa', e: '🍫' }],
      steps: [{ say: 'Put the red apple in the bucket!', drag: 'red', to: 'bucket' }, { say: 'Give the green apple to 包包!', drag: 'green', to: 'bao' }, { say: 'Put the pear in the box!', drag: 'pear', to: 'box' }, { say: 'Quick! Give the water to Captain Cocoa. He is melting!', drag: 'water', to: 'cocoa' }] },
      then: 'marsh2' },
    marsh2: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], props: ['🍎', '🪣', '🍏', '📦', '🍎'], lines: [
      ['grandad', 'Good on ya. That is a lot of apples.'],
      ['bmama', 'Now, lunch. Sit down. Look at you! You are too thin.'],
      ['bf', '外婆 says that too!'],
      ['bmama', { es: '¡A comer!', en: 'Time to eat!' }],
      { pick: 'amafood', e: '🍽️', ask: 'Ama has made lots of food. What will Butterfly have?', opts: [
        { t: 'tortilla (a Spanish egg cake)', also: { amafoodshort: 'tortilla', amafoodzh: '蛋餅' } },
        { t: 'apple pie', also: { amafoodshort: 'apple pie', amafoodzh: '蘋果派' } },
        { t: 'a sausage in bread', also: { amafoodshort: 'a sausage', amafoodzh: '香腸' } }] },
      ['_', 'Butterfly eats {amafood}. Then she eats some more. Ama keeps putting more on her plate.'],
      ['bmama', { es: '¡Muy bien!', en: 'Very good!' }],
      ['grandad', 'Now. About this Baron. He is in the paper.']
    ], task: { kind: 'readpick', title: '📰 Grandad\'s paper', text: 'A man in a green cape got on a plane to Taiwan. He had a big bag. The bag had a hole in it, and seeds fell out. He said, "Mwa ha ha."',
      ask: 'What fell out of his bag?', options: [{ e: '🌱', ok: true, why: 'Yes. Seeds fell out of the hole in his bag.' }, { e: '🍫', why: 'Not chocs. Read it again: what fell out of the hole?' }, { e: '🧦', why: 'Not socks. Read it again: what fell out of the hole?' }] },
      then: 'marsh3' },
    marsh3: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], lines: [
      ['bf', 'Seeds? What does the Baron want with seeds?'],
      ['grandad', 'Dunno. But here. Take my old torch. Typhoons are dark.'],
      { give: 'torch' },
      ['bmama', { es: '¡Cuidado, cariño!', en: 'Be careful, darling!' }],
      ['bmama', 'And say hello to 外婆 and 外公 for us.'],
      ['_', 'The next day, Grandad drives them to the airport in his old ute. Captain Cocoa sits in front of the air con the whole way.']
    ], end: { coins: 25, text: 'Next time: a typhoon in Taiwan.' } }
  }
});
