/* Chapter 12 — The Dragon in the Night. A dragon takes 包包. It starts dark and it is meant: Butterfly said she would look after him.
   She gets a sword (Kryal Castle is a real place near Ballarat, up the road from Bacchus Marsh) and goes to fight.
   The dragon in Taiwan (阿水) is the wrong one, and she hurts his feelings. The one in Spain (Fuego) is cold and lonely, and 包包 is having a nice time.
   What is real: before the Dragon Boat race the eyes are painted on, and that wakes the dragon; the rice in 粽子 was for the fish; 阿水 makes rain, like all dragons there.
   Bermeo is a real fishing town with real fish tins. The rock with the steps (San Juan de Gaztelugatxe) has 241 of them and a bell you ring three times for a wish.
   Fuego speaks only Spanish ({ es, only: true }): nobody says it in English. 阿水 says it in Chinese. */
Object.assign(CAST, {
  bernie: { n: 'Great Auntie Bernie', e: '👵', c: '#d3efec', bio: 'She has never met a dog that she did not like.' },
  barry: { n: 'Sir Barry', e: '🛡️', c: '#e2e6ec', bio: 'A knight on Saturdays and Sundays. On Mondays he fixes taps.' },
  ashui: { n: '阿水', e: '🐉', c: '#cdeee8', bio: 'He is four hundred years old. He still can\'t find the end of his tail.' },
  fuego: { n: 'Fuego', e: '🐲', c: '#f8d9d2', bio: 'A big red dragon. He has a cave, two wings and no friends.' },
  patxi: { n: 'Patxi', e: '🎣', c: '#dbe3f2', bio: 'He goes out to fish before the sun gets up.' },
  maite: { n: 'Maite', e: '🥫', c: '#f7ead0', bio: 'She sells fish in tins. She knows the name of each fish.' },
  inaki: { n: 'Iñaki', e: '🗝️', c: '#dcebe3', bio: 'He looks after the gate. He has done it for ten years, and it has not run away yet.' },
  polly: { n: 'Polly', e: '☕', c: '#efe0d4', bio: 'She came from London for one week. That was six years ago.' },
  amei: { n: '阿美', e: '🍤', c: '#fbe0d6', bio: 'She came from Taiwan to try the tapas. Now she cooks them.' }
});
Object.assign(BG, {
  kitchennight: { sky: '#33405f', ground: '#6d5a50', where: 'Ama\'s kitchen, at night' },
  castle: { sky: '#a9c4d8', ground: '#8fae6c', where: 'Kryal Castle, near Ballarat' },
  dragonriver: { sky: '#bfe3f2', ground: '#93cf7a', where: 'The river, Taiwan' },
  dragonawake: { sky: '#bfe3f2', ground: '#93cf7a', where: 'The river, Taiwan' },
  bermeo: { sky: '#a9d8f0', ground: '#d8cbb6', where: 'Bermeo, Spain' },
  rockbridge: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The rock, near Bermeo' },
  rocktop: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The top of the rock' },
  dragoncave: { sky: '#4a3f52', ground: '#6d6072', where: 'The dragon\'s cave' }
});
Object.assign(TALK, { bernie: { p: 1.05, r: 1.05 }, barry: { p: .6, r: .95, man: 1 }, ashui: { p: .55, r: .85, man: 1 }, fuego: { p: .4, r: .9, man: 1 }, patxi: { p: .6, r: .95, man: 1 }, maite: { p: 1.1, r: 1.05 }, inaki: { p: .75, r: 1, man: 1 }, polly: { p: 1.2, r: 1.05 }, amei: { p: 1.3, r: 1 } });
// She says it on the first night, and it is her own voice again on the last one.
Object.assign(MY_LINES, { imhere: { e: '🫶', at: 'What Butterfly tells 包包 in the dark', zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' } });
Object.assign(NAME_DEFAULTS, { hotstuff: 'hot sauce' });

EPISODES.push({
  id: 'ep12', needs: ['ep11'], at: { map: 'mel', pin: 'marsh', who: ['grandad'] }, ends: 'mel', title: 'The Dragon in the Night', zh: '龍來了', flag: '🇪🇸', cover: '🐉', color: '#cdd6ea',
  noMap: true, start: 'night',
  scenes: {
    // ── It is taken seriously. No jokes until the castle.
    night: { bg: 'kitchennight', fx: 'storm', cast: ['bf', 'bao'], lines: [
      ['_', 'It is late. The wind howls. Rain hits the window.'],
      ['bao', { zh: '蝴蝶，我怕。', en: 'Butterfly, I am scared.' }, { mood: 'scared' }],
      { record: 'imhere', who: 'bf', ask: '包包 is shaking. Will you tell him?' },
      ['bf', { zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' }, { play: 'imhere' }],
      ['_', 'She tucks him into his basket. She holds his hand until he shuts his eyes.', { look: { bao: 'sleep' } }],
      ['_', 'THUD. Something lands on the roof. Something big.', { act: 'bolt', mood: { bf: 'shocked' } }],
      ['_', 'The lights go out.', { dark: true, mood: { bf: 'scared' } }],
      ['_', 'A long, black shadow slides across the wall. It has wings.', { act: 'shadow', dark: 'dusk', mood: { bf: 'scared' } }],
      ['bao', { zh: '蝴蝶！', en: 'Butterfly!' }, { look: { bao: '' }, mood: 'scared', act: 'bolt' }],
      ['_', 'CRASH! The window flies open.', { act: 'bolt', mood: { bf: 'shocked' }, out: ['bao'], up: true }],
      ['bf', '包包? 包包!', { mood: 'scared' }],
      ['_', 'Nobody answers. There is just the rain.']
    ], go: 'after' },
    after: { bg: 'kitchennight', fx: 'storm', dark: 'dusk', cast: ['bf', 'grandad'], lines: [
      ['_', 'Grandad runs in with a torch. The basket is empty. It is still warm.', { in: ['grandad'], mood: { grandad: 'shocked' } }],
      ['bf', 'I said I was here. I said it. And I let go of his hand.', { look: { bf: 'tears' }, mood: 'scared' }],
      ['grandad', 'This is not your fault, darling. Look. There is a note on the floor.'],
      ['_', 'The note is wet. It smells of fish.']
    ], task: { kind: 'readpick', title: '📜 The note', text: 'I have your dumpling. He is round and hot, and I need him. I live in a cave by the sea with all my gold. I have big wings and sharp teeth. Do NOT look for me. From, the Dragon', pics: { dumpling: '🥟', sea: '🌊', gold: '🪙', teeth: '🦷' }, pull: true, why: 'A dragon has got 包包.' }, then: 'vow' },
    vow: { bg: 'kitchennight', fx: 'storm', dark: 'dusk', cast: ['bf', 'grandad'], lines: [
      ['bf', 'I am going to find that dragon. I am going to get 包包 back.', { look: { bf: '' }, mood: 'cross' }],
      ['grandad', 'What if he will not give him back?'],
      ['bf', 'Then I will fight him.', { mood: 'cross' }],
      ['_', 'Grandad does not laugh. He gets his keys.'],
      ['grandad', 'Then you need a sword. I know a castle.'],
      ['bf', 'I wish Ama was here.'],
      ['grandad', 'Me too. She is on a trip with Great Auntie Bernie. They sent me a card.'],
      ['_', 'The card is on the fridge. It has a big rock in the sea on it. A LOT of steps go up the rock.']
    ], ask: '包包 likes his dinner hot. What will Butterfly take for him?', choose: [{ t: 'A bottle of hot sauce', go: 'castle', set: { hotstuff: 'hot sauce' } }, { t: 'A bag of hot chillies', go: 'castle', set: { hotstuff: 'hot chillies' } }] },
    castle: { bg: 'castle', cast: ['bf', 'grandad', 'barry'], lines: [
      ['_', 'They drive all night. When the sun comes up, there is a castle.'],
      ['barry', 'Halt! Who goes there? Kids are half price.'],
      ['bf', 'I need to fight a dragon.'],
      ['barry', 'Ha ha! Good on you! We have dragons on Sundays. They are made of foam.'],
      ['bf', 'This one is real. He has my best friend.'],
      ['_', 'Sir Barry looks at her face. He stops smiling.'],
      ['barry', 'Then you had better come with me.']
    ], go: 'dress' },
    dress: { bg: 'castle', cast: ['bf', 'grandad', 'barry'], lines: [
      ['barry', 'This is what a knight wears. Do just what I say.']
    ], task: { kind: 'dress', title: '🛡️ Get ready to fight', done: 'Butterfly is a knight.', also: ['bucket', 'mop'], no: { bucket: 'That is for the mop.', mop: 'That is for the floor.' },
      say: [{ t: 'First, strap the metal plate to her chest.', on: 'armour' }, { t: 'Next, pull the helmet down on to her head.', on: 'helmet' }, { t: 'The shield goes on her left arm.', on: 'shield' }, { t: 'Last of all, she lifts up the sword.', on: 'sword' }] }, then: 'sword' },
    sword: { bg: 'castle', cast: ['bf', 'grandad', 'barry'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['barry', 'That is my own sword. I have never let anybody hold it.'],
      ['bf', 'It is heavy.'],
      ['barry', 'Good. A sword should feel heavy.'],
      ['grandad', 'So where do dragons live?'],
      ['bf', 'Taiwan. They have one on every roof.', { mood: 'cross' }]
    ], go: 'temple' },

    // ── The wrong dragon
    temple: { bg: 'temple', travel: 'tw', cast: ['bf', 'ama', 'agong'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['ama', { zh: '包包不見了？', en: '包包 is gone?' }, { mood: 'shocked' }],
      ['bf', { zh: '有一隻龍把他帶走了。', en: 'A dragon took him away.' }],
      ['_', 'There are six dragons on the roof of the temple. Butterfly lifts up her sword.', { look: { bf: 'helmet armour shield swordup' } }],
      ['bf', 'WHERE IS HE?', { mood: 'cross' }],
      ['agong', { zh: '他們是石頭做的。', en: 'They are made of stone.' }],
      ['agong', { zh: '河邊有一隻大龍。跟我來！', en: 'There is a big dragon by the river. Come with me!' }]
    ], go: 'river' },
    river: { bg: 'dragonriver', cast: ['bf', 'ama', 'agong'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'It is a boat. It is as long as a bus, and it has the head of a dragon.'],
      ['agong', { zh: '今天是端午節。我們要划龍舟！', en: 'Today is the Dragon Boat Festival. We are going to race!' }],
      ['bf', 'It has no eyes.'],
      ['agong', { zh: '畫上眼睛，龍就會醒來。', en: 'Paint the eyes on, and the dragon wakes up.' }],
      ['bf', 'Good. Then he can answer me.', { mood: 'cross' }]
    ], task: { kind: 'eyes', title: '🖌️ Wake him up', ask: 'Rub the brush round and round in each eye.' }, then: 'wake' },
    wake: { bg: 'dragonawake', fx: 'gloom', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'The sky goes dark. The water starts to spin.', { act: 'bolt', mood: { bf: 'shocked' } }],
      ['_', 'The eyes roll round. They stop on Butterfly.', { mood: { bf: 'scared' } }],
      ['_', 'A real dragon comes up out of the river. He goes on, and on, and on.', { in: ['ashui'], act: 'bolt', mood: { bf: 'shocked', ama: 'shocked' } }],
      ['bf', 'GIVE HIM BACK!', { look: { bf: 'helmet armour shield swordup' }, mood: 'cross' }],
      ['_', 'She holds the sword right under his nose. Her arm is shaking.', { mood: { bf: 'cross', ashui: 'scared' } }],
      ['ashui', { zh: '你為什麼要打我？', en: 'Why do you want to hit me?' }, { fx: '', mood: 'scared', look: { ashui: 'tears' } }]
    ], task: { kind: 'sameone', title: '🔎 Is it him?', ask: 'Does he match the note?', why: 'It was not him.',
      rows: [{ note: 'I have big wings.', zh: '我沒有翅膀。', same: false, why: '沒有 means "do not have".' }, { note: 'I live in a cave.', zh: '我住在水裡。', same: false, why: '水裡 means "in the water".' }, { note: 'I am a dragon.', zh: '我是龍。', same: true, why: '龍 is a dragon.' }, { note: 'I have sharp teeth.', zh: '我只有兩顆牙齒。', same: false, why: '兩顆 means "two".' }] }, then: 'hurt' },
    hurt: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield sword', ashui: 'tears' }, lines: [
      ['ashui', { zh: '我剛起床。你就要打我。', en: 'I just woke up. And you wanted to hit me.' }, { mood: 'scared' }],
      ['_', 'A tear runs down his nose. It is a very long nose, so it takes some time.'],
      ['bf', 'Oh.', { look: { bf: 'helmet armour shield' } }]
    ], task: { kind: 'reply', who: 'ashui', line: { zh: '我做錯了什麼？' }, title: '💬 What will she say?', options: [
      { zh: '對不起。你沒有做錯。', ok: true, back: '沒關係。你一定很想你的朋友。', why: 'You said, "Sorry. You did nothing wrong." He says, "That is OK. You must miss your friend a lot."' },
      { zh: '你的鼻子太長了。', back: '我的鼻子？嗚嗚嗚！', why: 'You said, "Your nose is too long." Oh dear.' },
      { zh: '你的鬍子好吃嗎？', back: '不要吃我的鬍子！', why: 'You said, "Is your beard yummy?" He holds on to his beard.' }] }, then: 'clue' },
    clue: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['ashui', { zh: '有翅膀，又愛黃金？那是西班牙的龍。', en: 'Wings, and he loves gold? That is a dragon from Spain.' }],
      ['ashui', { zh: '他住在海邊的大石頭上。上面有很多樓梯。', en: 'He lives on a big rock by the sea. It has lots of steps.' }],
      ['bf', 'A rock in the sea, with lots of steps...']
    ], task: { kind: 'readpick', title: '💭 She has seen that rock!', ask: 'Where was it?', options: [{ e: '🧲', label: 'on Ama\'s fridge', ok: true, why: 'Yes! It was on the card from Ama!' }, { e: '🏪', label: 'in the 7-Eleven', why: 'No. That was a rice ball.' }, { e: '⛩️', label: 'at the temple', why: 'No. Those were stone dragons.' }] }, then: 'race0' },
    race0: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['bf', 'Ama is in Spain! She can help me! But it is so far away.'],
      ['ashui', { zh: '我帶你去！我會游泳！', en: 'I will take you! I can swim!' }, { mood: 'laugh' }],
      ['ashui', { zh: '可是我們要先比賽。', en: 'But first we have to race.' }],
      ['agong', { zh: '蝴蝶，你來打鼓！', en: 'Butterfly, you hit the drum!' }]
    ], task: { kind: 'drum', title: '🥁 The Dragon Boat race', runs: [{ by: 2, to: 16 }, { by: 5, to: 40 }], won: 'They win by a nose! It is a very long nose.' }, then: 'zongzi' },
    zongzi: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['ama', { zh: '帶粽子去！路上吃。', en: 'Take some rice dumplings! Eat them on the way.' }],
      ['_', 'Long, long ago, a good man fell in a river. People raced out in boats to find him. They could not.'],
      ['_', 'So they threw in rice. Then the fish ate the rice, and left him alone.'],
      ['ashui', { zh: '我記得。他有很多朋友。', en: 'I remember. He had a lot of friends.' }],
      ['bf', '包包 has me.'],
      ['_', 'Butterfly climbs on to his back. She holds on tight.']
    ], go: 'land' },

    // ── Spain. 阿水 swims all the way.
    land: { bg: 'bermeo', travel: 'es', cast: ['bf', 'ashui', 'bmama', 'bernie'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'This is Bermeo. It is a fishing town. It is the first town 阿水 has seen in nine days.'],
      ['ashui', { zh: '街道太小了。我在海裡等你！', en: 'The streets are too small. I will wait for you in the sea!' }],
      ['_', 'SPLASH!', { out: ['ashui'], snd: 'duck' }],
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }, { in: ['bmama', 'bernie'] }],
      ['bernie', 'Butterfly! Why have you got a sword?'],
      ['bf', 'A dragon took 包包. He is somewhere here. I have to find him.'],
      ['_', 'Ama puts down her bag. Bernie takes off her sun hat.'],
      ['bmama', 'Then we are coming with you. We speak Spanish. You do not.'],
      ['bernie', 'We will not leave your side.'],
      ['bmama', 'Not for one second.']
    ], go: 'town' },
    town: { bg: 'bermeo', cast: ['bf', 'bmama', 'bernie'], look: { bf: 'helmet armour shield sword' }, task: { kind: 'walk', title: 'Bermeo' }, then: 'bridge' },
    bridge: { bg: 'rockbridge', fx: 'gloom', cast: ['bf', 'bmama', 'bernie', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'There it is. The rock from the card. There is a black hole in the side of it.'],
      ['bmama', 'I am right here with you. All the way to... Ooh. Look at that WATER.'],
      ['_', 'Splash.', { out: ['bmama'], snd: 'duck' }],
      ['bernie', 'Well! I am still here. I will not leave you for... Oh! Look at your little FACE!'],
      ['_', 'There is a dog on the bridge. Bernie sits down next to it. She is not going to get up.', { out: ['bernie'] }],
      ['bf', 'Then I will go on my own.', { mood: 'scared' }],
      ['_', 'The wind is cold. The bridge is long. Then two big wet feet slap down next to her.', { in: ['ashui'] }],
      ['ashui', { zh: '你不是一個人。我跟你去。', en: 'You are not on your own. I will go with you.' }]
    ], ask: 'There are 241 steps. How will they get to the top?', choose: [{ t: 'Walk up the steps', go: 'steps' }, { t: 'Fly', go: 'flyup' }] },
    steps: { bg: 'rockbridge', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['ashui', { zh: '一、二、三……我累了。', en: 'One, two, three... I am tired.' }],
      ['_', 'His front legs get to step one hundred. His back legs are still on step nine.'],
      ['bf', 'Keep going! We are nearly there! ... One of you is nearly there!']
    ], go: 'top' },
    flyup: { bg: 'rockbridge', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'It is hard to fly with a sword. Butterfly goes round and round and up.'],
      ['ashui', { zh: '等等我！我的尾巴打結了！', en: 'Wait for me! My tail is in a knot!' }, { mood: 'shocked' }],
      ['_', 'It is. It takes both of them to undo it.']
    ], go: 'top' },
    top: { bg: 'rocktop', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'At the top there is a bell. If you ring it three times, you can make a wish.'],
      ['_', 'DING. DING. DING.', { hot: [870, 252], snd: 'ding' }],
      ['bf', 'I wish that 包包 is OK.'],
      ['_', 'Somebody hears the bell. Down in the cave, something GROWLS.', { fx: 'gloom', act: 'bolt', mood: { bf: 'scared', ashui: 'scared' } }]
    ], go: 'cave' },

    // ── The cave
    cave: { bg: 'dragoncave', fx: 'gloom', dark: true, cast: ['bf', 'ashui', 'bao', 'fuego'], look: { bf: 'helmet armour shield swordup', fuego: 'cold' }, lines: [
      ['_', 'It is black in the cave. Water drips. Something big breathes in, and out.', { mood: { bf: 'scared' } }],
      ['_', 'Butterfly holds up her sword. She thinks of his little hand. She takes one more step.'],
      ['_', 'Then she hears 包包. He is SCREAMING.', { mood: { bf: 'shocked', ashui: 'shocked' } }],
      ['bf', 'LET HIM GO!', { mood: 'cross' }],
      ['bao', { zh: '哈哈哈！不要抓我的腳！好癢！', en: 'Ha ha ha! Don\'t tickle my feet!' }, { dark: false, fx: '', in: ['bao', 'fuego'], mood: { bao: 'laugh', bf: 'shocked', fuego: 'laugh' } }],
      ['_', 'He was not screaming. He was laughing. They are playing cards.'],
      ['bao', { zh: '蝴蝶！你來了！', en: 'Butterfly! You came!' }, { mood: 'laugh' }],
      ['_', 'CLANG. The sword falls on the floor. Butterfly hugs him so hard that he squeaks.', { look: { bf: 'helmet armour shield', bao: 'squash' }, snd: 'bang', mood: { bf: 'laugh' } }],
      ['bf', { zh: '對不起。我放開了你的手。', en: 'I am sorry. I let go of your hand.' }, { look: { bao: '' } }],
      ['bao', { zh: '我知道你會來。', en: 'I knew you would come.' }]
    ], go: 'scared' },
    scared: { bg: 'dragoncave', cast: ['bf', 'bao', 'ashui', 'fuego'], look: { bf: 'helmet armour shield', fuego: 'cold' }, lines: [
      ['_', 'The big red dragon is hiding behind his gold. All of him sticks out.', { mood: { fuego: 'scared' } }],
      ['fuego', { es: '¡No me hagas daño, por favor!', only: true }, { mood: 'scared' }],
      ['ashui', { zh: '他說：「請不要打我！」', en: 'He says, "Please do not hit me!"' }],
      ['_', 'Butterfly looks at him. Then she looks at the sword on the floor. He is scared of HER.', { mood: { fuego: 'scared' } }],
      ['bf', 'I will not hit you. But why did you take my friend?', { look: { bf: 'armour' } }],
      ['fuego', { es: 'Se apagó mi fuego. Tengo mucho frío.', only: true }],
      ['ashui', { zh: '他的火不見了。他很冷。', en: 'He has lost his fire. He is cold.' }],
      ['bao', { zh: '我是他的熱水袋。', en: 'I am his hot water bottle.' }]
    ], task: { kind: 'reply', who: 'ashui', line: { zh: '我們可以怎麼幫他？' }, title: '💬 How can they help him?', options: [
      { zh: '他要吃很辣的東西！', ok: true, back: '好辦法！', why: 'You said, "He needs to eat something very hot!" 辣 is hot like chilli. He says, "Good idea!"' },
      { zh: '他要吃冰淇淋！', back: '不行！他會更冷！', why: 'You said, "He needs ice cream!" That would make him more cold.' },
      { zh: '他要洗冷水澡！', back: '他已經在發抖了！', why: 'You said, "He needs a cold bath!" He is shaking already.' }] }, then: 'fire' },
    fire: { bg: 'dragoncave', cast: ['bf', 'bao', 'ashui', 'fuego'], look: { bf: 'armour', fuego: 'cold' }, lines: [
      ['_', 'Butterfly looks in her bag. The {hotstuff}! It was for 包包. It is for Fuego now.', { feed: ['fuego', '🌶️🌶️🌶️'] }],
      ['_', 'One second. Two seconds. His ears go red. His nose goes red. He was red before, but now he is VERY red.', { mood: { fuego: 'shocked' }, look: { fuego: '' } }],
      ['_', 'HIC!', { look: { fuego: 'flame' }, act: 'toast', mood: { fuego: 'shocked', ashui: 'scared' }, snd: 'bang' }],
      ['ashui', { zh: '我的鬍子！我的鬍子著火了！', en: 'My beard! My beard is on fire!' }, { mood: 'shocked' }],
      ['_', 'It is OK. 阿水 is a rain dragon. He rains on it.', { look: { ashui: 'wet', fuego: '' } }],
      ['fuego', { es: '¡Mi fuego! ¡Gracias! ¡Gracias!', only: true }, { mood: 'laugh' }],
      ['bf', 'I know that one! He said thank you!', { mood: 'laugh' }]
    ], go: 'gold' },
    gold: { bg: 'dragoncave', cast: ['bf', 'bao', 'ashui', 'fuego'], look: { bf: 'armour' }, lines: [
      ['_', 'Butterfly picks up a bit of his gold. It has a fish on the lid.'],
      ['bf', 'Fuego, this is not gold. This is DINNER.'],
      ['fuego', { es: '¿Pescado?', only: true }, { mood: 'shocked' }],
      ['ashui', { zh: '他有四十罐魚。他一直很餓。', en: 'He has forty tins of fish. And he has been hungry all this time.' }],
      ['bao', { zh: '他不壞。他只是一個人太久了。', en: 'He is not bad. He was just on his own for too long.' }],
      ['bf', { zh: '那我們一起吃晚飯！', en: 'Then let\'s all have dinner!' }]
    ], ask: 'Where will they have dinner?', choose: [{ t: 'In the cave, with all the tins', go: 'dinner' }, { t: 'In the town, with Ama and Bernie', go: 'dinner2' }] },
    dinner: { bg: 'dragoncave', cast: ['bf', 'bao', 'fuego', 'ashui', 'bmama', 'bernie'], look: { bf: 'armour' }, lines: [
      ['_', 'Fuego cooks all the fish with one breath. The cave is warm. It smells so good that Ama gets out of the sea.', { in: ['bmama'], look: { fuego: 'flame', bmama: 'towel wet' } }],
      ['_', 'Then Bernie comes in. She has nine dogs with her.', { in: ['bernie'], look: { fuego: '' } }],
      ['bmama', 'There you are! See? We never left your side.'],
      ['bernie', 'Not for one second.']
    ], go: 'last' },
    dinner2: { bg: 'bermeo', cast: ['bf', 'bao', 'fuego', 'ashui', 'bmama', 'bernie'], look: { bf: 'armour' }, lines: [
      ['_', 'Fuego lands in the square. Nobody screams. Maite gives him a bill for forty tins.', { mood: { fuego: 'shocked' } }],
      ['_', 'So he does the cooking. One breath, and it is all done. The line goes round the block.', { look: { fuego: 'flame' } }],
      ['bmama', 'There you are! See? We never left your side.', { in: ['bmama', 'bernie'], look: { bmama: 'towel wet', fuego: '' } }],
      ['bernie', 'Not for one second. This is Paco. This is Luna. This is Paco Two.']
    ], go: 'last' },
    last: { bg: 'bermeo', fx: 'stars', dark: 'dusk', cast: ['bf', 'bao', 'fuego', 'ashui'], look: { bf: 'armour' }, lines: [
      ['_', 'That night, the two dragons sit by the sea. One is hot and one is wet. There is a lot of steam.'],
      ['ashui', { zh: '你可以來台灣找我。', en: 'You can come and see me in Taiwan.' }],
      ['bao', { zh: '蝴蝶，我怕黑。', en: 'Butterfly, I am scared of the dark.' }],
      ['bf', { zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' }],
      ['_', 'She holds his hand. This time, she holds it all night.', { look: { bao: 'sleep' } }]
    ], go: 'home' },
    home: { bg: 'marshkitchen', travel: 'eshome', cast: ['bf', 'bao', 'grandad', 'bmama'], lines: [
      ['grandad', 'You are back! All of you! Come here!', { mood: 'laugh' }],
      ['bmama', 'What did you eat, all on your own?'],
      ['grandad', 'Apples.'],
      ['_', 'Butterfly gives him a gold tin. He opens it. He has to sit down.'],
      ['grandad', 'FISH!', { mood: 'laugh' }]
    ], end: { coins: 25, text: 'I gave Sir Barry his sword back. I did not need it.' } }
  }
});
