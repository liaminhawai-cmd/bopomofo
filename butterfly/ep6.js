/* Episode 6 — The Note in the Bottle (Lakes Entrance, Victoria). A short one.
   Mostly English. The note is from China, so it is in simplified characters: Butterfly and 包包 think the sea washed bits off.
   Simplified characters are only ever shown as pictures to match (zhpick), never as something to read aloud.
   Sets up chapter 7: 小龍's very long wall, and 外公 who thinks everybody will understand his Taiwanese. */
Object.assign(CAST, {
  kev: { n: 'Kev', e: '🦤', c: '#e6eff5', bio: 'A pelican. Yes, he can fit that in his beak.' }
});
Object.assign(BG, {
  drive: { sky: '#cfe8ff', ground: '#c9d98f', where: 'On the road, Victoria' },
  lookout: { sky: '#bde6ff', ground: '#8fae9a', where: 'Lakes Entrance, Victoria' },
  lakes: { sky: '#bde6ff', ground: '#f3dfa2', where: 'Lakes Entrance, Victoria' },
  laketown: { sky: '#bde6ff', ground: '#8fae9a', where: 'Lakes Entrance, Victoria' },
  pelicans: { sky: '#bde6ff', ground: '#8fae9a', where: 'The jetty, Lakes Entrance' },
  avenue: { sky: '#cfe8ff', ground: '#c9d98f', where: 'The Avenue of Honour, Bacchus Marsh' },
  bigapple: { sky: '#cfe8ff', ground: '#c9d98f', where: 'The Big Apple, Bacchus Marsh' },
  lakebridge: { sky: '#bde6ff', ground: '#8fae9a', where: 'The footbridge, Lakes Entrance' }
});

EPISODES.push({
  id: 'ep6', at: { map: 'mel', pin: 'marsh', who: ['bmama', 'grandad'] }, title: 'The Note in the Bottle', zh: '瓶子裡的信', flag: '🇦🇺', wear: { bao: 'sticker' }, cover: '🍾', color: '#d3eef0',
  noMap: true, start: 'pack',
  scenes: {
    pack: { bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'It is a hot day. Ama and Grandad are packing the old ute.'],
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }],
      ['bmama', 'Quick, get in! We are going to the beach at Lakes Entrance!'],
      ['grandad', 'It is a long drive. It takes more than four hours.'],
      ['_', 'Ama packs one bag of clothes. Then she packs six bags of food.']
    ], go: 'avenue' },
    avenue: { trip: { map: 'vic', from: 'marsh', to: 'avenue', by: 'ute', who: ['grandad', 'bmama', 'bao', 'bf'], say: 'Off to Lakes Entrance!' }, bg: 'avenue', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'They stop on a long road with big old trees. The trees make a green tunnel.'],
      ['bmama', 'They planted these trees after a big war. There is one tree for everybody from here who went to it.'],
      ['_', 'Nobody says a thing. Even Grandad.']
    ], go: 'apple' },
    apple: { drive: { by: 'ute', road: 'bush', who: ['grandad', 'bmama', 'bao', 'bf'] }, bg: 'bigapple', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'Then they stop at an apple. It is as big as a house.'],
      ['_', '包包 opens his mouth as wide as he can.'],
      ['grandad', 'You cannot eat that one, mate. I have tried.']
    ], go: 'drive' },
    drive: { bg: 'drive', cast: ['bf', 'bao', 'bmama', 'grandad'], ride: { car: 'ute', road: 'bush', seats: ['grandad', 'bmama', 'bao', 'bf'] }, lines: [
      ['grandad', 'Are we there yet?'],
      ['bmama', 'We are still in Bacchus Marsh.'],
      ['_', 'They drive past a hill. They drive past a lot of sheep. They drive past more sheep.'],
      ['grandad', 'Are we there yet?'],
      ['bmama', 'YOU are driving!', { mood: 'cross' }],
      ['bao', { zh: '我們到了嗎？', en: 'Are we there yet?' }],
      ['grandad', 'What did the dumpling say?']
    ], task: { kind: 'reply', who: 'grandad', line: 'What did the dumpling say? 我們到了嗎？', title: '💬 Tell Grandad in English',
      options: [{ t: 'He said, "Are we there yet?"', ok: true, back: 'Good question. Are we?' },
        { t: 'He said, "I like your ute."', back: 'Really? He did not look at the ute.' },
        { t: 'He said, "Can I drive?"', back: 'He cannot reach the pedals, mate.' }] },
      then: 'drive2' },
    drive2: { bg: 'drive', cast: ['bf', 'bao', 'bmama', 'grandad'], ride: { car: 'ute', road: 'bush', seats: ['grandad', 'bmama', 'bao', 'bf'] }, lines: [
      ['_', 'Ama hands out sandwiches. Nobody asked for one. Everybody gets two.', { feed: ['bao', '🥪🥪'] }],
      ['bmama', { es: '¡A comer!', en: 'Time to eat!' }],
      { give: 'sandwich' },
      ['_', 'That is one bag of food gone. There are five to go.']
    ], go: 'lookout' },
    // The view first, then down to the sand.
    lookout: { trip: { map: 'vic', from: 'apple', to: 'lookout', by: 'ute', who: ['grandad', 'bmama', 'bao', 'bf'], say: 'More than four hours later...' }, bg: 'lookout', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'At last! They stop at the top of a hill. There is a lake on this side and the sea on that side.'],
      ['grandad', 'Are we there yet?'],
      ['bmama', 'YES!', { mood: 'laugh' }],
      ['grandad', 'Good. Then I can have a nap.']
    ], go: 'town' },
    // The beach is on the other side of the water: you walk over the footbridge.
    town: { drive: { by: 'ute', road: 'bush', who: ['grandad', 'bmama', 'bao', 'bf'] }, bg: 'laketown', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'They drive down into the town. It has boats. It has more boats. It has fish and chips.']
    ], go: 'jetty' },
    jetty: { bg: 'pelicans', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'Lakes Entrance has a lot of pelicans. They all look the other way. They are NOT looking at the chips. No, no.']
    ], go: 'bridge' },
    bridge: { bg: 'lakebridge', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'The beach is over the water, so they walk across a long bridge. Grandad has all five bags of food.'],
      ['_', 'A pelican walks behind him. It can smell cheese.']
    ], go: 'lakes' },

    lakes: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'They run down to the beach. It is so long that Butterfly cannot see the end of it.'],
      ['_', 'Grandad falls asleep before he can sit down. Ama puts one toe in the sea.', { look: { grandad: 'sleep' } }],
      ['bmama', { es: '¡Qué fría!', en: 'It is so cold!' }, { mood: 'shocked' }]
    ], ask: 'What will Butterfly do first?', choose: [
      { t: '🏰 Make a sandcastle', go: 'castle' },
      { t: '🐚 Look for shells', go: 'shells' }] },
    castle: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad'], look: { grandad: 'sleep' }, lines: [
      ['_', 'Butterfly makes a big sandcastle. 包包 sits on top of it.'],
      ['bao', { zh: '我是國王！', en: 'I am the king!' }, { mood: 'laugh' }],
      ['_', 'She gives the king three shells. One is pink. One is black. One has legs.'],
      ['_', 'Then a wave comes. Splash! Now he is the king of a puddle.', { act: 'bigwave', mood: { bao: 'cross', bf: 'laugh' } }]
    ], go: 'kev' },
    shells: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad'], look: { grandad: 'sleep' }, lines: [
      ['_', 'Butterfly finds a pink shell. Then she finds a black shell. Then she finds a shell with legs.'],
      ['_', 'The shell with legs walks up to 包包. It has pinchers.'],
      ['bao', { zh: '不要夾我！', en: 'Do not pinch me!' }, { mood: 'scared' }]
    ], go: 'kev' },

    kev: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], look: { grandad: 'sleep' }, lines: [
      ['_', 'A pelican walks up the beach. His beak is very, very full.', { in: ['kev'] }],
      ['kev', 'Mmf.'],
      ['bf', 'Hello! What have you got in there?'],
      ['kev', 'Mmmmf mmf.'],
      ['_', 'Something in his beak goes clink.'],
      { use: 'sandwich', goal: 'Find something a hungry bird would like.', hint: 'It has cheese in it.', ask: 'He will NOT open his beak! What would make him open it?', no: { torch: 'Click! She lights up his beak. It is a very nice beak. It is still shut.', phone: 'She rings 外婆. 外婆 says the bird is too thin.', riddles: '"What has a big beak and will not open it?" says the card. Kev nods.', library: 'Kev looks at the library card. He has no books to give back.', seed: 'Kev does not eat seeds. He looks at Butterfly. He may eat bugs.', tea: 'Kev drinks the tea with a straw. His beak stays shut.', map: 'Kev looks at the map. He points to the sea with his foot.', voice: 'Butterfly sings to him. Kev hums. You can hum with your beak shut.' } }
    ], go: 'sandwich' },
    sandwich: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], look: { grandad: 'sleep' }, lines: [
      ['_', 'Butterfly holds up a cheese sandwich. The pelican looks at it. He opens his beak as wide as he can.'],
      ['_', 'In goes the sandwich. Out come a fish, a wet sock, a green bottle and some keys.'],
      ['kev', 'More, please.'],
      ['bmama', 'At last! Somebody who likes to eat!', { mood: 'laugh' }]
    ], go: 'swap' },
    // What he says he wants is the clue. The other shell is the funny one.
    swap: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], look: { grandad: 'sleep' }, lines: [
      ['_', 'Butterfly picks up the green bottle. Kev holds on to the other end.', { hot: 'kev', how: 'shake' }],
      ['kev', 'That is my best bottle! I will swap it for a shell.'],
      ['kev', 'I want a pink one. And NO LEGS. Legs tickle.']
    ], ask: 'Which shell will you give him?', choose: [
      { t: '🐚 The pink shell', go: 'pink' },
      { t: '🐚 The shell with legs', go: 'legs' }] },
    pink: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], look: { grandad: 'sleep' }, lines: [
      ['kev', 'Ooh! It goes with my beak.'],
      ['_', 'He puts it away with the fish and the wet sock. Then he lets go of the bottle.']
    ], go: 'bottle' },
    legs: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], look: { grandad: 'sleep' }, lines: [
      ['_', 'The shell walks into his beak. It walks all the way round.'],
      ['kev', 'Hee hee! HEE HEE HEE! Get it OUT!', { mood: 'laugh' }],
      ['_', 'He kicks. He flaps. The bottle flies up in the air and lands on Grandad. Grandad wakes up.', { look: { grandad: '' }, mood: { grandad: 'shocked', kev: 'laugh' } }]
    ], go: 'bottle' },
    bottle: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], lines: [
      ['grandad', 'Those are the keys to my UTE!', { mood: 'shocked' }],
      ['kev', 'They were on the sand.'],
      ['grandad', 'They were in my POCKET!', { mood: 'cross' }],
      ['bf', 'Look! There is a note in the bottle!'],
      ['_', 'She pulls the cork. Pop! The note is in Chinese. But it looks a bit odd.'],
      ['bao', { zh: '這些字壞掉了！', en: 'These characters are broken!' }, { mood: 'shocked' }],
      ['bf', 'I think the sea washed bits of them off! I can fix it.']
    ], task: { kind: 'zhpick', c: '龍', title: '🧩 Fix the note', ask: 'Each broken character has bits missing. Drag the whole one onto it.',
      pics: { '龍': ['龙', 'dragon'], '長': ['长', 'long'], '來': ['来', 'come'], '過': ['过', 'pass'], '牆': ['墙', 'wall'] } }, then: 'bottle2' },
    bottle2: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], lines: [
      ['bmama', 'Clever girl! What does it say?'],
      ['bf', 'I put all the ㄅㄆㄇ in. Now I can read it. It is from a kid!', { mood: 'laugh' }]
    ], task: { kind: 'zhstory', title: '📜 The note, all fixed', text: '你好！我叫小龍。我家後面有一道牆，很長很長。過年來我家玩！',
      ask: 'What is behind 小龍\'s house?', options: [{ e: '🧱', label: 'a very long wall', ok: true, why: '一道牆，很長很長 means "a wall. It is very, very long."' },
        { e: '🐕', label: 'a very long dog', why: 'Pip would like that! But 牆 is a wall.' }, { e: '🌳', label: 'a very old tree', why: '長 means long, and 牆 is a wall.' }] }, then: 'bottle3' },
    bottle3: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], lines: [
      ['grandad', 'A long wall? I have a long fence. It goes all the way to the shed.'],
      ['bmama', 'And what is the last bit? I cannot read Chinese, darling.']
    ], task: { kind: 'build', title: '✏️ Tell Ama in English', ask: 'The last bit says 過年來我家玩！ Write it for Ama.', answer: 'come and play at my house for New Year', say: 'Come and play at my house for New Year!', also: ['come play at my house for New Year', 'come and play at my house New Year', 'for New Year come and play at my house', 'come for New Year and play at my house'],
      odd: { wall: 'A wall can not come and play. It is very busy being a wall.', eat: '"Eat? YES!" says Ama. But 玩 is not eat. 玩 is what you do with toys.' }, decoys: ['wall', 'eat'] }, then: 'call' },
    call: { bg: 'lakes', cast: ['bf', 'bao', 'bmama', 'grandad', 'kev'], lines: [
      ['bmama', 'New Year? But we just had New Year!'],
      ['bf', 'Not that one. Chinese New Year! It has dumplings and red packets and LOTS of bangs.'],
      ['bao', { zh: '我不喜歡餃子那一段。', en: 'I do not like the bit about the dumplings.' }],
      { use: 'phone', now: true, goal: 'Find something that can show him the note.', hint: 'It was 外婆\'s.', ask: 'But where does 小龍 live? 外公 may know. He is all the way in Taiwan!', no: { map: 'She looks for 小龍 on the map. He is not in Melbourne. He is not on the back, either.', torch: 'Click! She lights up the note. It is a very bright note. It still does not say where.', sandwich: 'Kev looks at the sandwich. Kev does not know where 小龍 lives. He takes the sandwich.', library: 'She looks for a book about him. He is just a kid. Nobody has written it yet.', casebook: 'She writes, "Where is 小龍?" That is a good question. The book does not know.' } },
      ['_', 'Butterfly sends a photo of the note to 外公 in Taiwan. He rings her back.', { call: 'agong' }],
      ['agong', { zh: '誰把這個字吃掉了？', en: 'Who ate this character?' }, { mood: 'shocked' }],
      ['_', '外公 turns his phone upside down. It does not help.'],
      ['agong', { zh: '小龍住在中國。我帶你去！', en: '小龍 lives in China. I will take you!' }],
      ['agong', { zh: '我會講台語，大家都聽得懂！', en: 'I speak Taiwanese. Everybody will understand me!' }],
      ['bao', { zh: '……', en: '...' }],
      ['bmama', 'China! That is a long way. Take some sandwiches.'],
      ['_', 'Ama gives them five bags of sandwiches. Kev looks at the bags. Then he looks at Butterfly.'],
      ['kev', 'I could come too.']
    ], end: { coins: 20, text: '外公 is packing for China. He is at 外婆\'s house in Taiwan.' } }
  }
});
