/* Chapter 12 — The Dragon in the Night. A dragon takes 包包. It starts dark and it is meant: Butterfly said she would look after him.
   She gets a sword (Kryal Castle is a real place near Ballarat, up the road from Bacchus Marsh) and goes to fight.
   In Taiwan she hunts for him: stone dragons, a lion that is two men, a dragon fruit. The men say he is on the water, 蔡太太 says 舟 is a boat, and with both she can pick the sign.
   The dragon in Taiwan (阿水) is the wrong one, and she hurts his feelings. The one in Spain (Fuego) is cold and lonely, and 包包 is having a nice time.
   What is real: before the Dragon Boat race the eyes are painted on, and that wakes the dragon; the rice in 粽子 was for the fish; 阿水 makes rain, like all dragons there.
   Bermeo is a real fishing town with real fish tins. The rock with the steps (San Juan de Gaztelugatxe) has 241 of them and a bell you ring three times for a wish.
   Fuego speaks only Spanish ({ es, only: true }): nobody says it in English. 阿水 says it in Chinese. */
Object.assign(CAST, {
  bernie: { n: 'Great Auntie Bernie', e: '👵', c: '#d3efec', bio: 'She is Ama\'s sister. She likes every dog she has ever met.' },
  barry: { n: 'Sir Barry', e: '🛡️', c: '#e2e6ec', bio: 'A knight on Saturdays and Sundays. On Mondays he fixes taps.' },
  ashui: { n: '阿水', e: '🐉', c: '#cdeee8', bio: 'He is four hundred years old. He still can\'t find the end of his tail.' },
  fuego: { n: 'Fuego', e: '🐲', c: '#f8d9d2', bio: 'A big red dragon. He has a cave, two wings and no friends.' },
  perro1: { n: 'A dog', e: '🐕', c: '#e8d9c6', bio: 'This dog likes everybody. It likes Bernie the most.' },
  patxi: { n: 'Patxi', e: '🎣', c: '#dbe3f2', bio: 'He goes out to fish before the sun gets up.' },
  maite: { n: 'Miren', e: '🥫', c: '#f7ead0', bio: 'She sells fish in tins. She knows the name of each fish.' },
  inaki: { n: 'Iñaki', e: '🗝️', c: '#dcebe3', bio: 'He looks after the gate. He has done it for ten years. It has not run away yet.' },
  shi: { n: '獅子', e: '🦁', c: '#f8d9d2', bio: 'It has four legs. Two of them want to go left.' },
  ashun: { n: '阿順', e: '🥁', c: '#fbe0d6', bio: 'He is the front of a lion.' },
  adi: { n: '阿弟', e: '🥁', c: '#fdeec8', bio: 'He is the back of a lion. He would like to be the front.' },
  polly: { n: 'Polly', e: '☕', c: '#efe0d4', bio: 'She came from London for one week. That was six years ago.' },
  amei: { n: '阿美', e: '🍤', c: '#fbe0d6', bio: 'She came from Taiwan to try the tapas. Now she cooks them.' }
});
Object.assign(BG, {
  kitchennight: { sky: '#33405f', ground: '#6d5a50', where: 'Ama\'s kitchen, at night' },
  castle: { sky: '#a9c4d8', ground: '#8fae6c', where: 'Kryal Castle, near Ballarat' },
  dragonriver: { sky: '#bfe3f2', ground: '#93cf7a', where: 'The river, Taiwan' },
  dragonawake: { sky: '#bfe3f2', ground: '#93cf7a', where: 'The river, Taiwan' },
  bermeo: { sky: '#a9d8f0', ground: '#d8cbb6', where: 'Bermeo, Spain' },
  fruitstall: { sign: { t: '火龍果', by: 'cai' }, sky: '#ffe9bd', ground: '#d3b896', where: 'The morning market, Taoyuan' },
  dragonsigns: { sky: '#c9ecf5', ground: '#cfc6b8', where: 'The train station, Taiwan' },
  rockbridge: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The rock, near Bermeo' },
  rocksteps: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The rock, near Bermeo' },
  rockair: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The rock, near Bermeo' },
  rocktop: { sky: '#9fc8dc', ground: '#cfc2ab', where: 'The top of the rock' },
  dragoncave: { sky: '#4a3f52', ground: '#6d6072', where: 'The dragon\'s cave' }
});
Object.assign(TALK, { shi: { p: .7, r: 1, man: 1 }, ashun: { p: .7, r: 1, man: 1 }, adi: { p: .95, r: 1.05, man: 1 }, bernie: { p: 1.05, r: 1.05 }, barry: { p: .6, r: .95, man: 1 }, ashui: { p: .55, r: .85, man: 1 }, fuego: { p: .4, r: .9, man: 1 }, patxi: { p: .6, r: .95, man: 1 }, maite: { p: 1.1, r: 1.05 }, inaki: { p: .75, r: 1, man: 1 }, polly: { p: 1.2, r: 1.05 }, amei: { p: 1.3, r: 1 } });
// She says it on the first night, and it is her own voice again on the last one.
Object.assign(MY_LINES, { imhere: { e: '🫶', at: 'What Butterfly tells 包包 in the dark', zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' } });
Object.assign(NAME_DEFAULTS, { hotstuff: 'hot sauce' });

EPISODES.push({
  id: 'ep12', needs: () => ['ep6', 'ep7', 'ep8', 'ep9', 'ep10', 'ep11'].filter(isDone).length > 2, at: { map: 'mel', pin: 'marsh', who: ['grandad'] }, ends: 'mel', title: 'The Dragon in the Night', zh: '龍來了', flag: '🇪🇸', cover: '🐉', color: '#cdd6ea',
  noMap: true, start: 'night',
  scenes: {
    // ── It is taken seriously. No jokes until the castle.
    night: { later: 'night', bg: 'kitchennight', fx: 'storm', cast: ['bf', 'bao'], lines: [
      ['_', 'It is late. The wind howls. Rain hits the window.'],
      ['bao', { zh: '蝴蝶，我怕。', en: 'Butterfly, I am scared.' }, { mood: 'scared' }],
      { record: 'imhere', who: 'bf', ask: '包包 is shaking. Will you tell him?' },
      ['bf', { zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' }, { play: 'imhere' }],
      ['_', 'She tucks him into his basket. She holds his hand until he shuts his eyes.', { hot: 'bao', snd: 'pop', look: { bao: 'sleep' } }],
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
    ], task: { kind: 'readpick', title: '📜 The note', text: 'I have your dumpling. He is round. He is hot. I need him. I live in a cave by the sea. I have lots of gold. I have big wings and sharp teeth. Do NOT look for me. From, the Dragon', pics: { dumpling: '🥟', sea: '🌊', gold: '🪙', teeth: '🦷' }, pull: true, why: 'A dragon has got 包包.' }, then: 'vow' },
    vow: { bg: 'kitchennight', fx: 'storm', dark: 'dusk', cast: ['bf', 'grandad'], lines: [
      ['bf', 'I am going to find that dragon. I am going to get 包包 back.', { look: { bf: '' }, mood: 'cross' }],
      ['grandad', 'What if he will not give him back?'],
      ['bf', 'Then I will fight him.', { mood: 'cross' }],
      ['_', 'Grandad does not laugh. He gets his keys.'],
      ['grandad', 'Then you need a sword. I know a castle.'],
      ['bf', 'I wish Ama was here.'],
      ['grandad', 'Me too. She is on a trip with Great Auntie Bernie. They sent me a card.'],
      ['_', 'The card is on the fridge.', { hot: [920, 250], by: 'bf', snd: 'pop', plain: true }],
      ['_', 'It shows a big rock in the sea. The rock has a LOT of steps.', { act: 'rockcard' }]
    ], ask: '包包 likes his dinner hot. What will Butterfly take for him?', choose: [{ t: 'A bottle of hot sauce', go: 'castle', set: { hotstuff: 'hot sauce' } }, { t: 'A bag of hot chillies', go: 'castle', set: { hotstuff: 'hot chillies' } }] },
    castle: { trip: { map: 'vic', from: 'marsh', to: 'castle', by: 'ute', who: ['grandad', 'bf'], say: 'Off to get a sword!', dark: 'dawn' }, bg: 'castle', cast: ['bf', 'grandad', 'barry'], lines: [
      ['_', 'They drive all night. When the sun comes up, there is a castle.'],
      ['barry', 'Halt! Who goes there? Kids are half price.'],
      ['bf', 'I need to fight a dragon.'],
      ['barry', 'Ha ha! Good on you! We have dragons on Sundays. They are made of foam.'],
      ['bf', 'This one is real. He has my best friend.'],
      ['_', 'Sir Barry looks at her face. He stops smiling.'],
      ['barry', 'Then you had better come with me.']
    ], go: 'dress' },
    dress: { bg: 'castle', cast: ['bf', 'grandad', 'barry'], lines: [
      ['barry', 'Here you go. Pick out what a knight needs.']
    ], task: { kind: 'dress', title: '🛡️ Get ready to fight', done: 'Butterfly is a knight.', also: ['bucket', 'mop'], no: { bucket: 'That is for the mop.', mop: 'That is for the floor.' },
      ask: 'What does a knight need? Put it on her.', say: [{ t: 'The metal plate is on her chest.', on: 'armour' }, { t: 'The helmet is on her head.', on: 'helmet' }, { t: 'The shield is on her arm.', on: 'shield' }, { t: 'The sword is in her hand.', on: 'sword' }] }, then: 'sword' },
    sword: { bg: 'castle', cast: ['bf', 'grandad', 'barry'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['barry', 'That is my own sword. No one else has ever held it.'],
      ['bf', 'It is heavy.'],
      ['barry', 'Good. A sword should feel heavy.'],
      ['grandad', 'So where do dragons live?'],
      ['bf', 'Taiwan. They have one on every roof.', { mood: 'cross' }],
      ['grandad', 'Then go and find him. I will stay by the phone, in case 包包 rings.'],
      ['_', 'Grandad gives her a very long hug. The sword gets in the way a bit.', { hot: 'bf', by: 'grandad', snd: 'clang' }]
    ], go: 'temple' },

    // ── The wrong dragon
    temple: { bg: 'temple', travel: 'tw', ticket: { to: 'tw', why: 'I am looking for a dragon. There is one on every roof in Taiwan.' }, cast: ['bf', 'ama', 'agong'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['ama', { zh: '包包不見了？', en: '包包 is gone?' }, { mood: 'shocked' }],
      ['bf', { zh: '有一隻龍把他帶走了。', en: 'A dragon took him away.' }],
      ['_', 'There are six dragons on the roof of the temple. Butterfly lifts up her sword.', { look: { bf: 'helmet armour shield swordup' } }],
      ['bf', 'WHERE IS HE?', { mood: 'cross' }],
      ['agong', { zh: '他們是石頭做的。', en: 'They are made of stone.' }],
      ['agong', { zh: '我要遲到了！再見！', en: 'I am going to be late! Bye!' }],
      ['_', '外公 runs off. He does not say why.', { out: ['agong'] }],
      ['bf', 'These dragons are stone. I need a REAL one.', { look: { bf: 'helmet armour shield sword' } }],
      ['ama', { zh: '去問問大家。一定有人看過！', en: 'Go and ask everybody. Somebody must have seen one!' }]
    ], leads: { map: 'tw', ask: 'Where will I look for a dragon?', need: 2, then: 'signs', thenT: 'Follow the signs', thenPin: 'mrt',
      list: [{ id: 'drums', must: true, pin: 'park', t: 'Drums! Is it a dragon?', go: 'lion' }, { id: 'fruit', must: true, pin: 'market', t: 'A sign that says 龍', go: 'fruit' }] } },

    // Two dragons that are not dragons. Each one gives her half of the clue: on the water, and 舟.
    lion: { bg: 'twpark', cast: ['bf', 'shi'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'BOOM! BOOM! BOOM! Something big and red jumps out at Butterfly. It has a beard.', { snd: 'drum', mood: { bf: 'shocked' } }],
      ['bf', 'Dragon! Give him back!', { look: { bf: 'helmet armour shield swordup' }, mood: 'cross' }],
      ['shi', { zh: '我不是龍。我是獅子。', en: 'I am not a dragon. I am a lion.' }, { mood: 'scared' }],
      ['shi', { zh: '你在跟誰說話？我看不到！', en: 'Who are you talking to? I can not see!' }],
      ['bf', 'Did your BOTTOM just talk?', { mood: 'shocked' }],
      ['_', 'The lion takes off its head. Two men get out. They are very, very hot.', { out: ['shi'], in: ['ashun', 'adi'], look: { bf: 'helmet armour shield sword' } }],
      ['ashun', { zh: '今天是端午節！大龍在水上。', en: 'Today is the Dragon Boat Festival! The big dragon is on the water.' }],
      ['bf', { zh: '他長什麼樣子？', en: 'What does he look like?' }],
      ['adi', { zh: '我不知道。我每次都在後面。', en: 'I do not know. I am always at the back.' }]
    ], back: true },
    fruit: { bg: 'fruitstall', goods: 'veg', cast: ['bf', 'cai'], look: { bf: 'helmet armour shield sword', cai: 'longfruit' }, lines: [
      ['_', '蔡太太 has a new sign. Butterfly can read one bit of it. It says 龍!'],
      ['bf', { zh: '龍在哪裡？', en: 'Where is the dragon?' }, { look: { bf: 'helmet armour shield swordup' }, mood: 'cross' }],
      ['cai', { zh: '在這裡！一個三十塊！', en: 'Here! Thirty dollars each!' }],
      ['_', 'It is pink. It has green spikes. It is a fruit.', { mood: { bf: 'shocked' }, hot: 'cai' }],
      ['cai', { zh: '這是火龍果。它不會咬人。', en: 'This is a dragon fruit. It does not bite.' }],
      ['bf', { zh: '我要找一隻很大的龍。', en: 'I am looking for a very big dragon.' }, { look: { bf: 'helmet armour shield sword' } }],
      ['cai', { zh: '很大的龍？今天是端午節！', en: 'A very big dragon? Today is the Dragon Boat Festival!' }],
      ['cai', { zh: '找「舟」這個字。舟就是船。', en: 'Look for the word 舟. It means boat.' }]
    ], back: true },
    signs: { bg: 'dragonsigns', cast: ['bf'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'Butterfly gets to the train station. There are three signs. They ALL say 龍.'],
      ['bf', 'Not again.', { mood: 'cross' }]
    ], ask: 'Which sign will take her to the big dragon?', choose: [{ t: '龍眼', go: 'longyan' }, { t: '龍舟', go: 'river' }, { t: '龍鬚糖', go: 'longxu' }] },
    longyan: { bg: 'dragonsigns', cast: ['bf', 'hua'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'She runs down the road. 花阿姨 has a big bag of something small and round.'],
      ['hua', { zh: '要吃龍眼嗎？', en: 'Do you want a dragon eye?' }],
      ['bf', 'A dragon EYE?', { mood: 'shocked' }],
      ['_', 'It is a fruit. It is very sweet. Butterfly has six. Then she goes back to the signs.', { feed: ['bf', '🟤🟤🟤'], mood: { bf: '' } }]
    ], go: 'signs2' },
    longxu: { bg: 'dragonsigns', cast: ['bf', 'wang'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'She runs down the road. 王伯伯 has a box of something white and fluffy.'],
      ['wang', { zh: '龍鬚糖！很好吃喔！', en: 'Dragon\'s beard candy! It is so yummy!' }],
      ['_', 'She takes a bite. Now she has a beard. She goes back to the signs.', { look: { bf: 'helmet armour shield sword sweetbeard' }, mood: { bf: 'shocked' } }]
    ], go: 'signs3' },
    signs2: { bg: 'dragonsigns', cast: ['bf'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['bf', 'The dragon is on the water. So I need the one with a BOAT.']
    ], ask: 'Which sign will take her to the big dragon?', choose: [{ t: '龍舟', go: 'river' }, { t: '龍鬚糖', go: 'longxu' }] },
    signs3: { bg: 'dragonsigns', cast: ['bf'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['bf', 'The dragon is on the water. So I need the one with a BOAT.']
    ], ask: 'Which sign will take her to the big dragon?', choose: [{ t: '龍眼', go: 'longyan' }, { t: '龍舟', go: 'river' }] },
    river: { bg: 'dragonriver', cast: ['bf', 'ama', 'agong'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'There is the river. There are flags and drums. And there, on the water, is a DRAGON.'],
      ['bf', 'Found you!', { mood: 'cross' }],
      ['_', 'It is a boat. It is as long as a bus. It has the head of a dragon.'],
      ['agong', { zh: '你來了！我們要划龍舟！', en: 'You came! We are going to race the dragon boats!' }],
      ['bf', 'It has no eyes.'],
      ['agong', { zh: '畫上眼睛，龍就會醒來。', en: 'Paint the eyes on, and the dragon wakes up.' }],
      ['bf', 'Good. Then he can answer me.', { mood: 'cross' }]
    ], task: { kind: 'eyes', title: '🖌️ Wake him up', ask: 'Rub the brush round and round in each eye.' }, then: 'wake' },
    wake: { way: 'fade', bg: 'dragonawake', fx: 'gloom', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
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
      { zh: '對不起。你沒有做錯。', ok: true, back: '沒關係。你一定很想你的朋友。', why: 'You said sorry. He says, "That is OK. You must miss your friend."' },
      { zh: '你的鼻子太長了。', back: '我的鼻子？嗚嗚嗚！', why: 'You said, "Your nose is too long." Oh dear.' },
      { zh: '你的鬍子好吃嗎？', back: '不要吃我的鬍子！', why: 'You said, "Is your beard yummy?" He holds on to his beard.' }] }, then: 'clue' },
    clue: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['_', 'Butterfly shows him the note. He reads it two times.'],
      ['ashui', { zh: '有翅膀，又愛黃金？那是西班牙的龍。', en: 'Wings, and he loves gold? That is a dragon from Spain.' }],
      ['ashui', { zh: '他住在海邊的大石頭上。上面有很多樓梯。', en: 'He lives on a big rock by the sea. It has lots of steps.' }],
      ['bf', 'A rock in the sea, with lots of steps...']
    ], task: { kind: 'readpick', title: '💭 She has seen that rock!', ask: 'Where was it?', options: [{ e: '🧲', label: 'on Ama\'s fridge', ok: true, why: 'Yes! It was on the card from Ama!' }, { e: '🏪', label: 'in the 7-Eleven', why: 'No. That was a rice ball.' }, { e: '⛩️', label: 'at the temple', why: 'No. Those were stone dragons.' }] }, then: 'race0' },
    race0: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['bf', 'Ama is in Spain! She can help me! But it is so far away.', { act: 'rockcard' }],
      ['ashui', { zh: '我也要去！我會游泳！', en: 'I am coming, too! I can swim!' }, { mood: 'laugh' }],
      ['ashui', { zh: '可是我們要先比賽。', en: 'But first we have to race.' }],
      ['agong', { zh: '蝴蝶，你來打鼓！', en: 'Butterfly, you hit the drum!' }]
    ], task: { kind: 'drum', title: '🥁 The Dragon Boat race', runs: [{ by: 2, to: 16 }, { by: 5, to: 40 }], won: 'They win by a nose! It is a very long nose.' }, then: 'zongzi' },
    zongzi: { bg: 'dragonawake', cast: ['bf', 'ama', 'agong', 'ashui'], look: { bf: 'helmet armour shield' }, lines: [
      ['ama', { zh: '帶粽子去！路上吃。', en: 'Take some rice dumplings! Eat them on the way.' }],
      ['_', 'Long, long ago, a good man fell in a river. People went out in boats. They could not find him.'],
      ['_', 'So they threw in rice. The fish ate the rice. They left him alone.'],
      ['ashui', { zh: '我記得。他有很多朋友。', en: 'I remember. He had a lot of friends.' }],
      ['bf', '包包 has me.'],
      ['_', '阿水 does not fit on a plane. He does not fit in the airport. So he jumps in the river. SPLASH!']
    ], go: 'land' },

    // ── Spain. She flies. 阿水 swims all the way.
    land: { bg: 'bermeo', travel: 'es', ticket: { to: 'es', also: true, why: 'The dragon who took 包包 is in Spain. 阿水 will swim there. I will not!' }, cast: ['bf', 'ashui', 'bmama', 'bernie'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'This is Bermeo. It is a fishing town. A big wet head comes up out of the sea. It is 阿水!'],
      ['ashui', { zh: '街道太小了。我在海裡等你！', en: 'The streets are too small. I will wait for you in the sea!' }],
      ['_', 'SPLASH!', { out: ['ashui'], snd: 'duck' }],
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }, { in: ['bmama', 'bernie'] }],
      ['bernie', 'Butterfly! Why have you got a sword?'],
      ['bf', 'A dragon took 包包. He is somewhere here. I have to find him.'],
      ['_', 'Ama puts down her bag. Bernie takes off her sun hat.'],
      ['bmama', 'Then we are coming with you. We speak Spanish. You do not.'],
      ['bf', 'Then teach me some!'],
      ['bmama', 'OK. This is how you say YES.'],
      { record: 'si', who: 'bf', ask: 'How do I say YES?' },
      ['bernie', 'Good! And this is how you say THANK YOU.'],
      { record: 'gracias', who: 'bf', ask: 'How do I say THANK YOU?' },
      ['bf', 'What if I do not want it?'],
      ['bernie', 'Then you say NO, THANK YOU. I say it a lot. Ama makes fish head soup.'],
      { record: 'nogracias', who: 'bf', ask: 'How do I say NO, THANK YOU?' },
      ['bmama', 'What is wrong with my soup?', { mood: 'cross' }],
      ['bernie', 'We will not leave your side.'],
      ['bmama', 'Not for one second.']
    ], go: 'town' },
    town: { bg: 'bermeo', cast: ['bf', 'bmama', 'bernie'], look: { bf: 'helmet armour shield sword' }, task: { kind: 'walk', title: 'Bermeo' }, then: 'bridge' },
    bridge: { bg: 'rockbridge', fx: 'gloom', cast: ['bf', 'bmama', 'bernie', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'There it is. The rock from the card. There is a black hole in the side of it.'],
      ['bmama', 'I\'m right here with you. All the way to... Ooh. Look at the WATER.', { auto: true }],
      ['_', 'Splash.', { out: ['bmama'], snd: 'duck' }],
      ['bernie', 'Well! I am still here. I will not leave you for... Oh! Look at your little FACE!', { in: ['perro1'] }],
      ['_', 'There is a dog on the bridge. Bernie sits down next to it. She is not going to get up.', { look: { bernie: 'pat' } }],
      ['bf', 'Then I will go on my own.', { mood: 'scared' }],
      ['_', 'The bridge is long. The wind gets big. Whoosh! It lifts Butterfly up. She holds on with one hand.', { out: ['bernie', 'perro1'], snd: 'whoosh', mood: { bf: 'shocked' } }],
      ['_', 'Then her hand slips. But two big wet feet grab her, just in time.', { in: ['ashui'], mood: { bf: '' } }],
      ['ashui', { zh: '你不是一個人。我跟你去。', en: 'You are not on your own. I will go with you.' }]
    ], ask: 'There are 241 steps. How will they get to the top?', choose: [{ t: 'Walk up the steps', go: 'steps' }, { t: 'Fly', go: 'flyup' }] },
    steps: { bg: 'rocksteps', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['ashui', { zh: '一、二、三……我累了。', en: 'One, two, three... I am tired.' }],
      ['_', 'His front legs get to step one hundred. His back legs are still on step nine.'],
      ['bf', 'Keep going! We are nearly there! ... One of you is nearly there!']
    ], go: 'top' },
    flyup: { bg: 'rockair', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'It is hard to fly with a sword. Butterfly goes round and round and up.'],
      ['ashui', { zh: '等等我！我的尾巴打結了！', en: 'Wait for me! My tail is in a knot!' }, { mood: 'shocked' }],
      ['_', 'It is. It takes both of them to undo it.']
    ], go: 'top' },
    top: { way: 'up', bg: 'rocktop', cast: ['bf', 'ashui'], look: { bf: 'helmet armour shield sword' }, lines: [
      ['_', 'There is a bell at the top. Ring it three times. Then make a wish.'],
      ['_', 'DING. DING. DING.', { hot: [870, 252], snd: 'ding' }],
      ['bf', 'I wish that 包包 is OK.'],
      ['_', 'Somebody hears the bell. Down in the cave, something GROWLS.', { fx: 'gloom', act: 'bolt', mood: { bf: 'scared', ashui: 'scared' } }]
    ], go: 'cave' },

    // ── The cave
    cave: { way: 'down', bg: 'dragoncave', fx: 'gloom', dark: true, cast: ['bf', 'ashui', 'bao', 'fuego'], look: { bf: 'helmet armour shield swordup', fuego: 'cold' }, lines: [
      ['_', 'It is black in the cave. Water drips. Something big breathes in, and out.', { mood: { bf: 'scared' } }],
      ['_', 'Butterfly holds up her sword. She thinks of his little hand. She takes one more step.'],
      ['_', 'Then she hears 包包. He is SCREAMING.', { mood: { bf: 'shocked', ashui: 'shocked' } }],
      ['bf', 'LET HIM GO!', { mood: 'cross' }],
      { use: 'torch', now: true, goal: 'Find something that makes light.', hint: 'Grandad gave it to you.', ask: 'It is too dark! I cannot see 包包. I cannot see ANYTHING!', no: { phone: 'She rings 外婆. 外婆 can hear screaming. Now there is more screaming.', map: 'The map says, "Here be dragons." She knew that.', sandwich: 'She holds up a sandwich. Something big sniffs. It says no more, but it does say "Mmm."', library: 'She reads him a book. It is too dark to read him a book.', riddles: '"What is big and has a lot of teeth?" says the riddle book. "Not NOW!" says Butterfly.', tea: 'It gets her a free tea in Taiwan. She is in a cave in Spain.', casebook: 'She writes, "It is dark." She thinks that is what she writes.' } },
      ['bao', { zh: '哈哈哈！不要抓我的腳！好癢！', en: 'Ha ha ha! Don\'t tickle my feet!' }, { dark: false, fx: '', in: ['bao', 'fuego'], mood: { bao: 'laugh', bf: 'shocked', fuego: 'laugh' } }],
      ['_', 'He was not screaming. He was laughing. They are playing cards.'],
      ['bao', { zh: '蝴蝶！你來了！', en: 'Butterfly! You came!' }, { mood: 'laugh' }],
      ['_', 'CLANG. The sword falls on the floor. Butterfly hugs him so hard that he squeaks.', { hot: 'bao', how: 'shake', snd: 'boing', look: { bf: 'helmet armour shield', bao: 'squash' }, snd: 'bang', mood: { bf: 'laugh' } }],
      ['bf', { zh: '對不起。我放開了你的手。', en: 'I am sorry. I let go of your hand.' }, { look: { bao: '' } }],
      ['bao', { zh: '我知道你會來。', en: 'I knew you would come.' }]
    ], go: 'scared' },
    scared: { bg: 'dragoncave', cast: ['bf', 'bao', 'ashui', 'fuego'], look: { bf: 'helmet armour shield', fuego: 'bumup' }, lines: [
      ['_', 'The big red dragon is hiding in his gold. Well, his head is. His bottom is not.', { how: 'shake', hot: 'fuego' }],
      ['fuego', { es: '¡No me hagas daño, por favor!', only: true }],
      ['ashui', { zh: '他說：「請不要打我！」', en: 'He says, "Please do not hit me!"' }],
      ['_', 'Butterfly looks at him. Then she looks at the sword on the floor. He is scared of HER.', { look: { fuego: 'cold' }, mood: { fuego: 'scared' } }],
      ['bf', 'I will not hit you. But why did you take my friend?', { look: { bf: 'armour' } }],
      ['fuego', { es: 'Se apagó mi fuego. Tengo mucho frío.', only: true }],
      ['ashui', { zh: '他的火不見了。他很冷。', en: 'He has lost his fire. He is cold.' }],
      ['bao', { zh: '我是他的熱水袋。', en: 'I am his hot water bottle.' }]
    ], task: { kind: 'reply', who: 'ashui', line: { zh: '我們可以怎麼幫他？' }, title: '💬 How can they help him?', options: [
      { zh: '他要吃很辣的東西！', ok: true, back: '好辦法！', why: 'You said, "He needs very hot food!" 辣 is hot like chilli. He says, "Good idea!"' },
      { zh: '他要吃冰淇淋！', back: '不行！他會更冷！', why: 'You said, "He needs ice cream!" That would make him more cold.' },
      { zh: '他要洗冷水澡！', back: '他已經在發抖了！', why: 'You said, "He needs a cold bath!" He is shaking already.' }] }, then: 'fire' },
    fire: { bg: 'dragoncave', cast: ['bf', 'bao', 'ashui', 'fuego'], look: { bf: 'armour', fuego: 'cold' }, lines: [
      ['_', 'Butterfly looks in her bag. The {hotstuff}! It was for 包包. It is for Fuego now.', { feed: ['fuego', '🌶️🌶️🌶️'] }],
      ['_', 'One second. Two seconds. His ears go red. His nose goes red. He was red before. Now he is VERY red.', { mood: { fuego: 'shocked' }, look: { fuego: '' } }],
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
      ['_', 'Fuego cooks all the fish with one breath. The cave is warm. It smells SO good. Even Ama gets out of the sea.', { in: ['bmama'], look: { fuego: 'flame', bmama: 'towel wet' } }],
      ['_', 'Then Bernie comes in. She has nine dogs with her.', { in: ['bernie'], look: { fuego: '' } }],
      ['bmama', 'There you are! See? We never left your side.'],
      ['bernie', 'Not for one second.']
    ], go: 'last' },
    dinner2: { bg: 'bermeo', cast: ['bf', 'bao', 'fuego', 'ashui', 'bmama', 'bernie'], look: { bf: 'armour' }, lines: [
      ['_', 'Fuego lands in the square. Nobody screams. Miren gives him a bill for forty tins.', { mood: { fuego: 'shocked' } }],
      ['_', 'So he does the cooking. One breath, and it is all done. The line goes round the block.', { look: { fuego: 'flame' } }],
      ['bmama', 'There you are! See? We never left your side.', { in: ['bmama', 'bernie'], look: { bmama: 'towel wet', fuego: '' } }],
      ['bernie', 'Not for one second. This is Paco. This is Luna. This is Paco Two.']
    ], go: 'last' },
    last: { later: 'night', bg: 'bermeo', fx: 'stars', dark: 'dusk', cast: ['bf', 'bao', 'fuego', 'ashui'], look: { bf: 'armour' }, lines: [
      ['_', 'That night, the two dragons sit by the sea. One is hot and one is wet. There is a lot of steam.'],
      ['ashui', { zh: '你可以來台灣找我。', en: 'You can come and see me in Taiwan.' }],
      ['bao', { zh: '蝴蝶，我怕黑。', en: 'Butterfly, I am scared of the dark.' }],
      ['bf', { zh: '不要怕。我在這裡。', en: 'Don\'t be scared. I am here.' }],
      ['_', 'She holds his hand. This time, she holds it all night.', { look: { bao: 'sleep' } }]
    ], go: 'home' },
    home: { bg: 'marshkitchen', travel: 'eshome', ticket: { to: 'au', why: 'Time to go home! Grandad is in Australia, all on his own.', with: ['bao', 'bmama'] }, cast: ['bf', 'bao', 'grandad', 'bmama'], lines: [
      ['grandad', 'You are back! All of you! Come here!', { mood: 'laugh' }],
      ['bmama', 'What did you eat, all on your own?'],
      ['grandad', 'Apples.'],
      ['_', 'Butterfly gives him a gold tin. He opens it. He has to sit down.'],
      ['grandad', 'FISH!', { mood: 'laugh' }]
    ], end: { coins: 25, text: 'I gave Sir Barry his sword back. I did not need it.' } }
  }
});
