/* Episode 4 — The Ice Cream Van of Doom (Melbourne, summer)
   Mostly English, with 包包 teaching Captain Cocoa a little Chinese. */
Object.assign(CAST, {
  biscuit: { n: 'Biscuit', e: '🐶', c: '#f2e2c9', bio: 'A beagle. He is never wrong. Ask him.' },
  officer: { n: 'Officer Jones', e: '👮🏽‍♀️', c: '#dfe6f5', bio: 'She works with Biscuit. Every food gets a sticker.' },
  gary:    { n: 'Gary', e: '🐦', c: '#eef1f4', bio: 'MINE!' },
  kylie:   { n: 'Kylie', e: '🏊🏼‍♀️', c: '#d6f0fa', bio: 'A lifeguard. Hats on!' },
  bmama:   { n: 'Ama', e: '👵🏼', c: '#f6e0e6', bio: 'Butterfly\'s grandma in Bacchus Marsh. Have some more.' },
  grandad: { n: 'Grandad', e: '👴🏼', c: '#e3ecdc', bio: 'He has an old ute, an old torch and a LOT of apples.' },
  ruby:    { n: 'Ruby', e: '👧🏽', c: '#fde2e2', bio: 'She is six and a half. She wanted CHOC.' }
});
Object.assign(BG, {
  beach: { sky: '#bde6ff', ground: '#f3dfa2', where: 'St Kilda Beach, Melbourne' },
  kildapier: { sky: '#bde6ff', ground: '#f3dfa2', where: 'St Kilda Pier, Melbourne' },
  lunapark: { sky: '#bde6ff', ground: '#d9d2c4', where: 'Luna Park, St Kilda' },
  marsh: { sky: '#cfe8ff', ground: '#c9d98f', where: 'Ama and Grandad\'s house, Bacchus Marsh' },
  van:   { sky: '#bde6ff', ground: '#f3dfa2', where: 'The ice cream van' }
});

EPISODES.push({
  id: 'ep4', title: 'The Ice Cream Van of Doom', zh: '可怕的冰淇淋車', flag: '🇦🇺', wear: { bao: 'sticker' }, cover: '🍦', color: '#d4ecf7',
  start: 'customs',
  scenes: {
    customs: { travel: 'au', ticket: { to: 'au', why: { zh: '男爵去澳洲了！', en: 'The Baron has gone to Australia!' }, with: ['bao'] }, bg: 'airport', cast: ['bf', 'officer', 'biscuit'], lines: [
      ['_', 'Butterfly lands back in Melbourne. 包包 hides in her bag. Shh!'],
      ['_', 'Then a beagle trots up to the bag. Sniff, sniff, SNIFF!'],
      ['biscuit', 'Woof! Food! There is FOOD in that bag! I am never wrong!', { mood: 'shocked' }],
      ['officer', 'Good dog, Biscuit. Hello, miss. Do you have any food in your bag?']
    ], task: { kind: 'reply', who: 'officer', line: 'Do you have any food in your bag?', title: '💬 Tell the truth!',
      options: [{ t: 'Yes. A dumpling. But he is my friend.', ok: true, back: 'Your friend is a dumpling? Can I see him?' },
        { t: 'No. Just socks.', back: 'Hmm. Biscuit does not bark at socks.' },
        { t: 'Food? What is food?', back: 'Nice try, miss. Is there food in the bag?' }] },
      then: 'customs2' },
    customs2: { bg: 'airport', cast: ['bf', 'bao', 'officer', 'biscuit'], look: { bao: '' }, lines: [
      ['bao', { zh: '你好！我是包包！', en: 'Hello! I am 包包!' }],
      ['officer', 'A talking dumpling. Well. That is a first.'],
      ['biscuit', 'I knew it! I am NEVER wrong!', { mood: 'laugh' }],
      ['officer', 'He can come in. But he gets a sticker. Every food gets a sticker.'],
      ['_', '包包 gets a big sticker that says CHECKED. He is very proud of it.', { hot: 'bao', snd: 'pop', look: { bao: 'sticker' } }]
    ], go: 'shop' },

    shop: { bg: 'shop', bare: true, cast: ['bf', 'bao', 'cocoa', 'mack'], lines: [
      { map: 'mel', from: 'airport', to: 'shop', ask: 'Back in Melbourne! Captain Cocoa is at the choc shop. I bet he is under the shelf.' },
      ['_', 'Butterfly opens the shop door.'],
      ['alarm', 'Stop! Put the chocs back!', { play: 'alarm' }],
      ['cocoa', 'Butterfly! You are back! I kept the shop safe! From under the shelf!'],
      ['cocoa', 'And the alarm is so good! It has stopped Mr Mack six times!'],
      ['mack', 'Seven.'],
      ['cocoa', 'Did you bring me any {snack}?'],
      ['bf', 'Sorry. I ate it.'],
      ['bf', 'Captain Cocoa, this is 包包. 包包, this is Captain Cocoa.'],
      ['bao', { zh: '你好！', en: 'Hello!' }],
      ['_', '包包 is a hot dumpling. Steam comes off him. Captain Cocoa starts to drip.', { mood: { cocoa: 'scared' } }],
      ['cocoa', 'Nice to meet you. Please stand over there. Far over there.', { mood: 'scared' }],
      ['bao', { zh: '我教你講中文！', en: 'I will teach you Chinese!' }]
    ], task: { kind: 'zhpick', c: '日', pics: { '日': ['☀️'], '月': ['🌙'], '目': ['👁️'] }, ask: '包包 made some cards for Captain Cocoa. They all look the same to him! Drag each one to its picture.' }, then: 'shop2' },
    shop2: { bg: 'shop', bare: true, cast: ['bf', 'bao', 'cocoa', 'mack'], lines: [
      ['cocoa', 'Sun! 日! That is my enemy! I will learn ALL the Chinese!', { mood: 'cross' }],
      ['cocoa', 'What is the Chinese for "Do not eat me"? I need that one a lot.'],
      ['bao', { zh: '不要吃我！', en: 'Do not eat me!' }],
      ['cocoa', 'Too hard! But my cape has a button. You say it, and the button can say it for me.'],
      { record: 'button', who: 'cocoa', ask: 'Read this to my button. Say it like you mean it!' },
      ['cocoa', 'Now nobody will eat me. Ever!', { ifMine: 'button' }],
      ['mack', 'Butterfly! Look at the news!'],
      ['_', 'On the TV, there is a big green van at St Kilda Beach. Kids wait in a long line. They look sad.'],
      ['ruby', '(on the TV) I wanted CHOC! I got BROCCOLI!', { mood: 'cross' }],
      ['bf', 'The Baron! He has an ice cream van! Let\'s go!', { mood: 'shocked' }]
    ], go: 'luna' },

    luna: { bg: 'lunapark', cast: ['bf', 'bao', 'cocoa'], lines: [
      { map: 'mel', to: 'beach', ask: 'The Baron is in that van. Go to St Kilda Beach!' },
      ['_', 'They go past Luna Park. The gate is a GIANT face. You walk in the mouth.'],
      ['bao', { zh: '它看起來好餓！', en: 'It looks so hungry!' }],
      ['cocoa', 'NO. I am not going in a mouth. I am CHOC!', { mood: 'scared' }],
      ['bf', 'We are not going in. The beach is just over there.'],
      ['_', 'Captain Cocoa walks past on his toes. He does not look at the face. The face looks at him.']
    ], go: 'beach' },

    beach: { bg: 'beach', cast: ['bf', 'bao', 'cocoa'], lines: [
      ['_', 'They get to the beach. The sand is hot and the sea is cold. There are seagulls. So many seagulls!'],
      ['cocoa', 'It is SO hot. I need a hat. And shade. And a fridge.', { mood: 'scared' }],
      ['_', 'A lifeguard gives Captain Cocoa a tiny hat. It came off a garden gnome. It has a pointy bit on top.', { look: { cocoa: 'hat' } }],
      ['bf', 'Where is the van? It was here on TV!'],
      ['bf', 'The Baron must have hidden it. But where do you hide a VAN?']
    ], leads: { map: 'beach', then: 'van', thenPin: 'van',
      // The van is one of the huts. She can knock on any door, at any time. If she tells him what is odd, she has found him.
      walk: { ask: 'Where is the van?', peek: 'Knock, knock!', look: ['h0', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h8', 'h9'], doubt: [['_', 'Knock, knock!'], ['_', '"There is nobody in here!" says the hut.']], bye: 'Oh. OK. Bye!', tell: 'Huts do not talk. And huts do not have wheels!', found: [['_', '"Oh, broccoli," says the hut.']] },
      list: [{ id: 'gulls', pin: 'gulls', t: 'Too many seagulls!', go: 'gulls', clue: { who: 'gary', t: 'The gulls sat on a hut. The hut yelled at them!' } }, { id: 'flags', pin: 'flags', who: 'kylie', t: 'Talk to Kylie', go: 'flags', clue: { e: '<svg viewBox="0 0 60 50"><text x="30" y="42" text-anchor="middle" font-size="44" font-weight="700" font-family="Fredoka,sans-serif" fill="#3b2a3d">10</text></svg>', t: 'There are ten huts. Yesterday there were nine.' } }, { id: 'ruby', pin: 'ruby', who: 'ruby', t: 'Talk to Ruby', go: 'ruby', clue: { e: '🍦', t: 'The Baron drove up to the huts.' } }, { id: 'sea', pin: 'sea', who: 'bao', t: '包包 wants to see the sea', go: 'sea' }, { id: 'diary', pin: 'diary', who: 'gary', t: 'Gary\'s chip book', go: 'diary', clue: { e: '<svg viewBox="0 0 60 54"><path d="M10 42 V22 L30 5 L50 22 V42Z" fill="#a6d694" stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round"/><circle cx="19" cy="44" r="7" fill="#3b2a3d"/><circle cx="41" cy="44" r="7" fill="#3b2a3d"/></svg>', t: 'Gary drew a hut. It has wheels!' } }, { id: 'tower', pin: 'tower', t: 'Someone is shouting', go: 'tower', clue: { e: '<svg viewBox="0 0 60 54"><path d="M30 4 Q52 30 46 40 Q40 52 30 52 Q20 52 14 40 Q8 30 30 4Z" fill="#58a64e" stroke="#3b2a3d" stroke-width="4"/></svg>', t: 'Look for green drips on the sand.' } }] } },

    diary: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], look: { cocoa: 'hat' }, lines: [
      ['_', 'This is Gary. He is a seagull. He writes about chips in a little book.'],
      ['gary', 'Mine!'],
      ['bf', 'Oh no! His chip diary has the ends of the words missing.'],
      ['cocoa', 'He pecked them off. They looked like chips.']
    ], task: { kind: 'morph', title: '📓 Fix Gary\'s chip diary', intro: 'Put the ends back. Gary may have seen the Baron!',
      items: [{ s: 'Yesterday, the gulls ___ at the chips.', base: 'peck', end: 'ed' },
        { s: 'Now Gary is ___ for more chips.', base: 'look', end: 'ing' },
        { s: 'Every day, the Baron ___ green ice cream.', base: 'sell', end: 's' },
        { s: 'Last week, Ruby ___ a green ice cream. Yuck!', base: 'lick', end: 'ed' },
        { s: 'The gulls ___ chips, not ice cream.', base: 'want', end: '', also: ['ed'] }] }, then: 'diary2' },
    diary2: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], look: { cocoa: 'hat' }, lines: [
      ['bf', 'Now I can read it! "Every day, the Baron sells green ice cream. The chocs are in the back of the van."'],
      ['gary', 'MINE!'],
      ['cocoa', 'In the BACK of the van? My friends are in there!', { mood: 'shocked' }],
      ['bf', 'Gary drew something, too. It is a hut. It has wheels!']
    ], back: true },

    gulls: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], look: { cocoa: 'hat' }, lines: [
      ['_', 'Gary the seagull lands. Then ten more seagulls land. This is the Chip Gang.'],
      ['gary', 'Mine!'],
      ['cocoa', 'I do not have chips. I AM a choc.', { mood: 'scared' }],
      ['gary', 'MINE!'],
      ['bf', 'We need to send them away. I will write a sign.']
    ], task: { kind: 'build', title: '✏️ A sign for the seagulls', ask: 'Make a sign that sends the seagulls away.', answer: 'free chips at the far end', also: ['chips at the far end', 'chips free at the far end', 'free chips at far end', 'free chips the far end', 'free chips at the end', 'at the far end free chips'],
      odd: { no: 'Seagulls do not know the word "no". They just see CHIPS.', here: 'Free chips HERE? Now there are ten more seagulls.' }, decoys: ['no', 'here'] }, then: 'gulls2' },
    gulls2: { bg: 'beach', cast: ['bf', 'cocoa', 'gary'], look: { cocoa: 'hat' }, lines: [
      ['_', 'Gary reads the sign. Then he reads the word "chips" again.'],
      ['gary', 'MINE!!!', { mood: 'laugh' }],
      ['_', 'The Chip Gang flaps off to the far end. They sit on one of the huts.'],
      ['_', '"Shoo! Get off my roof!" yells the hut.'],
      ['bf', 'Huh? Did that hut just yell?', { mood: 'shocked' }]
    ], back: true },

    flags: { bg: 'beach', cast: ['bf', 'bao', 'kylie'], lines: [
      ['kylie', 'Hey! You! Dumpling! Do not swim there!', { mood: 'cross' }],
      ['bao', { zh: '為什麼？', en: 'Why?' }],
      ['kylie', 'Read the sign, mate.']
    ], task: { kind: 'readpick', title: '🚩 The beach sign', text: 'Swim between the red and yellow flags. Do not swim on your own. If you need help, put your hand up.', pics: { swim: '🏊', red: '🔴', yellow: '🟡', hand: '✋' }, pull: true, why: 'So 包包 must swim between the flags.' },
      then: 'flags2' },
    tower: { bg: 'beach', cast: ['bf', 'cocoa', 'kylie'], look: { cocoa: 'hat' }, lines: [
      ['_', 'Kylie is up in her tall chair. She shouts into her big megaphone. It just goes QUACK.'],
      ['kylie', 'Oh, not again. Oi! Beach helpers! Can you read?']
    ], task: { kind: 'act', who: 'kylie', lang: 'en', read: true, title: '🪧 Kylie\'s signs', intro: 'Kylie holds up a sign. Do what it says.',
      things: [{ id: 'hat', e: '👒' }, { id: 'chips', e: '🍟' }, { id: 'flag', e: '🚩' }, { id: 'cream', e: '🧴' }],
      spots: [{ id: 'cocoa' }, { id: 'gary' }, { id: 'sand', e: '🏖️' }, { id: 'ruby' }],
      steps: [{ say: 'Put the hat on Captain Cocoa!', drag: 'hat', to: 'cocoa' }, { say: 'Give the chips to Gary!', drag: 'chips', to: 'gary' }, { say: 'Stick the red flag in the sand!', drag: 'flag', to: 'sand' }, { say: 'Give the sunscreen to Ruby!', drag: 'cream', to: 'ruby' }] }, then: 'tower2' },
    tower2: { bg: 'beach', cast: ['bf', 'cocoa', 'kylie'], look: { cocoa: 'hat' }, lines: [
      ['kylie', 'Good on ya! Best beach helpers ever.'],
      ['cocoa', 'TWO hats! I will not melt! ...I will melt a bit less.', { mood: 'laugh' }],
      ['kylie', 'Oi! Who left green drips all over my sand?', { mood: 'cross' }]
    ], back: true },
    flags2: { bg: 'beach', look: { cocoa: 'hat' }, cast: ['bf', 'bao', 'cocoa', 'kylie'], lines: [
      ['kylie', 'Good. Between the flags. And hats on! Slip, slop, slap!'],
      ['_', 'Captain Cocoa pulls his gnome hat down. He stops melting a little bit.'],
      ['kylie', 'Oh, and my huts are odd. I have nine huts. Today there are TEN.']
    ], back: true },

    ruby: { bg: 'beach', cast: ['bf', 'ruby'], look: { ruby: 'cone' }, lines: [
      ['_', 'Ruby is sitting on the sand. She has an ice cream. It is green. It has a stalk.'],
      ['ruby', 'I asked for choc. I got broccoli. With SPRINKLES. This is the worst day of my life.', { mood: 'cross' }],
      ['bf', 'What did the man in the van look like?']
    ], task: { kind: 'type', title: '💬 Ruby tells you', text: 'He was big and green. He had a monocle. He said, "Mwa ha ha." He had a long black cape.', ask: 'What colour was his cape?', a: ['black'] }, then: 'ruby2' },
    ruby2: { bg: 'beach', cast: ['bf', 'ruby'], look: { ruby: 'cone' }, lines: [
      ['bf', 'It is the Baron. Do not worry, Ruby. You will get a choc ice cream soon.'],
      ['ruby', 'Promise?'],
      ['bf', 'Butterfly promise. Where did he go?'],
      ['ruby', 'He drove up to the huts. He said, "They will NEVER find me!"']
    ], back: true },

    sea: { bg: 'kildapier', cast: ['bf', 'bao'], lines: [
      ['bao', { zh: '哇！是海耶！', en: 'Wow! The sea!' }],
      ['_', '包包 has never seen the sea. He puts one foot in. Hiss! Steam goes up.'],
      ['bao', { zh: '海水好冰！', en: 'The sea is so cold!' }, { mood: 'shocked' }]
    ], task: { kind: 'zy', c: '海', ask: '包包 wants to write the word for sea in the sand. Write 海 in ㄅㄆㄇ.' }, then: 'sea2' },
    sea2: { bg: 'kildapier', cast: ['bf', 'bao'], lines: [
      ['_', 'Then a wave washes the word away. 包包 writes it again. The sea washes it away again. 包包 is very cross with the sea.', { act: 'bigwave', mood: { bao: 'cross' } }]
    ], back: true },

    van: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], look: { cocoa: 'hat' }, lines: [
      ['baron', 'Mwa ha ha! Who wants ice cream? Broccoli flavour! Broccoli with gravy! Broccoli SURPRISE!', { mood: 'laugh' }],
      ['bf', 'What is the surprise?'],
      ['baron', 'I had a bath in it first. Mwa ha ha!', { mood: 'laugh' }],
      ['bf', 'Baron! Stop! Kids want choc!', { mood: 'cross' }],
      ['baron', 'Kids will LEARN to love broccoli! It is good for them! Mwa ha ha!'],
      ['_', 'Then lots of seagulls land on the van. It is the Chip Gang! And the boss, Gary.', { in: ['gary'] }],
      ['_', 'Gary looks at Captain Cocoa. Gary licks his beak.', { mood: { cocoa: 'scared' } }],
      ['button', { zh: '不要吃我！', en: 'Do not eat me!' }, { play: 'button' }],
      ['_', 'Gary does not speak Chinese.'],
      ['gary', 'MINE!'],
      ['baron', 'Get off! Shoo! These are not chips!', { mood: 'cross' }],
      ['bf', 'Now is our chance. Quick, a plan!']
    ], ask: 'What is the plan?', choose: [
      { t: '♨️ 包包 steams up the van windows', go: 'steam' },
      { t: '🦸 Captain Cocoa jumps on the Baron', go: 'jump' }] },
    jump: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], look: { cocoa: 'hat' }, lines: [
      ['cocoa', 'Captain Cocoa to the rescue! HI-YAH!'],
      ['_', 'Captain Cocoa jumps. But it is VERY hot. He melts in the air. Splat! He lands all over the van window.', { look: { cocoa: 'puddle' } }],
      ['baron', 'I cannot see! It is all CHOC! Where are the wipers?', { mood: 'shocked' }],
      ['_', 'Swish, swish! Now there is choc on ALL of the window.'],
      ['_', 'The Baron drives in a circle. Then another circle. Then into a big pile of sand.'],
      ['cocoa', '(puddle) I meant to do that.'],
      ['_', 'Butterfly scoops him up. He needs a freezer, quick! There is one in the van.', { hot: 'cocoa', snd: 'swish' }]
    ], go: 'freezer' },
    steam: { bg: 'van', cast: ['bf', 'bao', 'cocoa', 'baron'], sound: 'ta', look: { cocoa: 'hat' }, lines: [
      ['bao', { zh: '看我的！', en: 'Watch me!' }],
      ['_', '包包 climbs on the van. He gets very, very hot. Steam! Steam everywhere!'],
      ['baron', 'I cannot see! My monocle is all foggy!', { mood: 'shocked' }],
      ['_', 'The Baron drives in a circle. Then another circle. Then into a big pile of sand.']
    ], go: 'freezer' },
    freezer: { bg: 'van', cast: ['bf', 'bao', 'baron'], look: { cocoa: 'hat' }, lines: [
      ['_', 'Butterfly flies into the back of the van. She opens the freezer and looks in.', { hot: [800, 370], snd: 'door' }],
      ['bf', 'All of Mr Mack\'s chocs! And they are COLD! They did not melt!', { mood: 'shocked' }],
      ['cocoa', 'My friends! You are safe!', { in: ['cocoa'], mood: 'laugh' }],
      ['_', 'Butterfly reads the Baron\'s plan on the wall of the van.']
    ], task: { kind: 'readpick', title: '📋 The Baron\'s plan', text: 'Step one: get the chocs. Step two: get the van. Step three: make the ice cream green. Step four: fly back to Taiwan when the big storm comes.', 
      ask: 'What will he do when the big storm comes?', options: [{ e: '✈️', ok: true, why: 'Yes! He will fly back to Taiwan.' },
        { e: '🍦', why: 'That was step three. He did that one. You could smell it.' }, { e: '🚐', why: 'That was step two. The van is stuck in the sand now.' }] },
      then: 'end' },
    end: { bg: 'beach', cast: ['bf', 'bao', 'cocoa', 'ruby'], look: { cocoa: 'hat' }, lines: [
      ['_', 'Ruby gets the first choc ice cream. She eats it in four bites.', { feed: ['ruby', '🍦', 4] }],
      ['ruby', 'This is the BEST day of my life!', { mood: 'laugh' }],
      ['_', 'Then they look back at the van. The Baron is gone! His monocle is left in the sand.', { look: { bao: 'sticker monocle' } }],
      ['bao', { zh: '他要回台灣了！', en: 'He wants to go back to Taiwan!' }],
      ['bf', 'A big storm in Taiwan... a typhoon! He wants to fly in the typhoon. But why?'],
      ['cocoa', 'I am coming this time! I will wear my hat!'],
      ['_', 'Ring, ring! It is the phone in the Baron\'s van. Butterfly picks it up.', { call: 'grandad' }],
      ['grandad', 'Is that the ice cream van? I want my money back. That was NOT mint.', { mood: 'cross' }],
      ['bf', 'Grandad?', { mood: 'shocked' }],
      ['grandad', 'Butterfly! Is that green bloke with you? He is in my paper! Come and see!'],
      ['bf', 'The Baron is in the paper? We are on our way!', { call: '' }]
    ], go: 'marsh' },

    marsh: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], look: { cocoa: 'hat' }, lines: [
      { map: 'mel', to: 'marsh', ask: 'Grandad knows something about the Baron! He and Ama live in Bacchus Marsh.' },
      ['_', 'Ama and Grandad have a big garden with lots and lots of apple trees. It is very hot.'],
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }],
      ['bmama', 'Come in, come in! Get out of the sun!'],
      ['grandad', 'G\'day, Butterfly!'],
      ['_', 'He looks at Captain Cocoa. Then he looks at 包包.'],
      ['bf', 'This is Captain Cocoa. And this is 包包.'],
      ['grandad', 'A choc and a dumpling. Righto. Keep the choc in the shade, then.'],
      ['bmama', { es: '¡Qué calor!', en: 'It is so hot!' }],
      ['cocoa', 'I agree with this lady. I do not know what she said. But I agree.'],
      ['_', 'Grandad goes up a ladder into an apple tree. He shouts, "Mmmf mmf!" His mouth is full of apple. So he drops down a note.', { out: ['grandad'] }]
    ], task: { kind: 'act', who: 'grandad', lang: 'en', read: true, title: '🍎 Grandad is up the tree', intro: 'A note drops out of the tree. Do what it says.',
      things: [{ id: 'red', e: '🍎' }, { id: 'green', e: '🍏' }, { id: 'pear', e: '🍐' }, { id: 'water', e: '💧' }],
      spots: [{ id: 'bucket', e: '🪣' }, { id: 'bao' }, { id: 'box', e: '📦' }, { id: 'cocoa' }],
      steps: [{ say: 'Put the red apple in the bucket!', drag: 'red', to: 'bucket' }, { say: 'Give the green apple to 包包!', drag: 'green', to: 'bao' }, { say: 'Put the pear in the box!', drag: 'pear', to: 'box' }, { say: 'Quick! Give the water to Captain Cocoa. He is about to melt!', drag: 'water', to: 'cocoa' }] },
      then: 'marsh2' },
    marsh2: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], look: { cocoa: 'hat' }, lines: [
      ['grandad', 'Good on ya. That is a lot of apples.'],
      ['bmama', 'Now, lunch. Sit down, sit down. Not on the apples, dumpling.'],
      ['bmama', { es: '¡A comer!', en: 'Time to eat!' }],
      { pick: 'amafood', e: '🍽️', ask: 'Ama has made lots of food. What will Butterfly have?', opts: [
        { t: 'tortilla (a Spanish egg cake)', also: { amafoodshort: 'tortilla', amafoodzh: '蛋餅' } },
        { t: 'apple pie', also: { amafoodshort: 'apple pie', amafoodzh: '蘋果派' } },
        { t: 'a sausage in bread', also: { amafoodshort: 'a sausage', amafoodzh: '香腸' } }] },
      ['_', 'Butterfly eats {amafood}. It is so good that she licks the plate. 包包 licks his plate too.'],
      ['bmama', { es: '¡Muy bien!', en: 'Very good!' }],
      ['grandad', 'Now. That green bloke. Here he is, on page one.']
    ], task: { kind: 'readpick', title: '📰 Grandad\'s paper', text: 'A green man in a black cape got a ticket to Taiwan. He had a big bag. The bag had a hole in it, and seeds fell out. He said, "Mwa ha ha."', 
      ask: 'What fell out of his bag?', options: [{ e: '🌱', ok: true, why: 'Yes! Seeds fell out of the hole in his bag.' },
        { e: '🍫', why: 'Not chocs. We got the chocs back. Captain Cocoa counted them twice.' }, { e: '🧦', why: 'Not socks. He is very careful with his socks now.' }] },
      then: 'marsh3' },
    marsh3: { bg: 'marsh', cast: ['bf', 'bao', 'cocoa', 'bmama', 'grandad'], look: { cocoa: 'hat' }, lines: [
      ['bf', 'Seeds? What does the Baron want with seeds?'],
      ['grandad', 'Dunno. But here. Take my old torch. Typhoons are dark.'],
      ['bf', 'Thank you, Grandad!'],
      { give: 'torch' },
      ['bmama', { es: '¡Cuidado, cariño!', en: 'Be careful, darling!' }],
      ['bmama', 'And say hello to Anne and Warren for us.'],
      ['bf', 'Anne and Warren? Oh! 外婆 and 外公!']
    ], go: 'utedrive' },
    utedrive: { later: 'nextday', bg: 'drive', cast: ['bf', 'bao', 'cocoa', 'grandad'], look: { cocoa: 'hat' }, ride: { car: 'ute', road: 'bush', seats: ['grandad', 'cocoa', 'bao', 'bf'] }, lines: [
      ['bf', 'It is the next day. The Baron has gone to Taiwan. We must get the next plane!'],
      ['_', 'Grandad drives them to the airport in his old ute. Captain Cocoa sits in front of the air con the whole way.'],
      ['cocoa', 'Are we there yet? Are we there yet? Are we there yet?'],
      { use: 'riddles', goal: 'Find something that will make him think.', hint: 'Granny Smith gave it to you.', ask: 'He has said it ninety times! He needs something else to think about.', no: { map: '"We are HERE," says Butterfly. "Is here there?" says Captain Cocoa.', phone: 'She rings 外婆. Captain Cocoa asks 外婆 if we are there yet.', torch: 'Click! Now he can SEE that we are not there yet.', library: 'He reads a book. It takes him one minute. "Are we there yet?"', tea: 'A hot tea, next to a choc? No. NO.', seed: 'He looks at the seed. "Is IT there yet?"', casebook: 'He writes in the case book. He writes, "Are we there yet?"' } },
      ['cocoa', 'That was fun! ... Are we there yet?']
    ], go: 'depart' },
    depart: { trip: { map: 'mel', from: 'marsh', to: 'airport', by: 'ute', who: ['grandad', 'cocoa', 'bao', 'bf'], say: 'To the airport!' }, bg: 'airport', cast: ['bf', 'bao', 'cocoa'], look: { cocoa: 'hat' }, lines: [
      ['_', 'They are there. But the airport is very quiet. The airport speaker has lost her voice! She says everything twice, so it ran out twice as fast.'],
      ['bf', 'Then how will people know which plane to get on?'],
      { record: 'plane', who: 'bf', ask: 'I can help! I will read it in my best airport voice.' },
      ['pa', 'Thank you. Thank you.', { ifMine: 'plane' }]
    ], end: { coins: 25, text: 'Next time: a typhoon in Taiwan.' } }
  }
});
