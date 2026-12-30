/* Episode 5 — Typhoon Day (Taiwan). Season finale.
   Mostly Chinese; one English read-aloud and one English sentence. */
Object.assign(CAST, {
  keeper: { n: '廟婆婆', zh: '廟婆婆', e: '👵🏻', c: '#ffe3c2', bio: 'She looks after the temple. This is her hundredth typhoon.' }
});
Object.assign(BG, {
  amagarden: { sky: '#e1f5d9', ground: '#b8d99a', where: '外婆\'s garden, Taoyuan' },
  storm: { sky: '#7c8ea3', ground: '#5d6f61', where: 'A hill in the typhoon', dark: true },
  cabin: { sky: '#e8eef4', ground: '#7f93b3', where: 'On the plane' },
  cabinstorm: { sky: '#cfd6e0', ground: '#6b7c99', where: 'On the plane' },
  rainy: { sky: '#a9b7c6', ground: '#8f9a8a', where: '外婆\'s street, Taoyuan' }
});
Object.assign(ZY_EXTRA, { '颱': 'ㄊㄞˊ', '用': 'ㄩㄥˋ', '學': 'ㄒㄩㄝˊ', '謝': 'ㄒㄧㄝˋ', '邊': 'ㄅㄧㄢ', '心': 'ㄒㄧㄣ', '廟': 'ㄇㄧㄠˋ', '婆': 'ㄆㄛˊ', '朋': 'ㄆㄥˊ' });

EPISODES.push({
  id: 'ep5', title: 'Typhoon Day', zh: '颱風天', flag: '🇹🇼', wear: { bao: 'sticker' }, cover: '🌀', color: '#cfdcea',
  start: 'plane',
  scenes: {
    plane: { ticket: { to: 'tw', with: ['bao', 'cocoa'], seat: true, why: 'The Baron is in Taiwan. He has a plan, and a storm is coming! Captain Cocoa wants to hold my hand on the plane.' }, bg: 'cabin', cast: ['bf', 'bao', 'cocoa'], look: { cocoa: 'hat' }, lines: [
      ['_', 'This time they go on a real plane. Captain Cocoa has a seat. 包包 has a seat. Butterfly has wings, but she gets a seat too.'],
      ['pa', 'This is your plane. Hold on to your hat!', { play: 'plane' }],
      ['cocoa', 'How do they know about my hat?']
    ], go: 'bumps' },
    bumps: { way: 'fade', bg: 'cabinstorm', cast: ['bf', 'bao', 'cocoa'], look: { cocoa: 'hat' }, lines: [
      ['_', 'The plane bumps and shakes. The sky gets dark.'],
      ['cocoa', 'Is this plane meant to go up and down like this?', { mood: 'scared' }],
      ['pa', 'This is your plane. Hold on to your hat! This is your plane. Hold on to your hat!', { play: 'plane', twice: true }],
      ['cocoa', 'I AM holding on to it!', { mood: 'scared' }],
      ['bao', { zh: '颱風快來了！', en: 'The typhoon is coming soon!' }],
      ['_', 'They land in Taiwan. It is raining. The rain is so big that it goes sideways!']
    ], go: 'news' },
    news: { travel: 'tw', bg: 'amahouse', cast: ['bf', 'bao', 'cocoa', 'ama'], look: { cocoa: 'hat' }, lines: [
      { map: 'tw', rain: true, to: 'house', ask: 'The rain goes sideways! Run to 外婆家!' },
      ['ama', { hok: 'kinlai', en: 'Come here quickly!' }],
      ['_', '外婆 pulls them all inside. Then she turns on the TV news.']
    ], task: { kind: 'zhstory', title: '📺 The news', text: '明天有颱風。風很大，雨也很大。小朋友不用上課！', 
      ask: 'Where will the kids be tomorrow?', options: [{ e: '🏠', label: 'at home', ok: true, why: '不用上課 means "no school!" They can stay home.' },
        { e: '🏫', label: 'at school', why: '不用上課 means NO school. The teachers are happy, too.' }, { e: '🏖️', label: 'at the beach', why: '風很大 means the wind is big. The beach is not AT the beach any more.' }] },
      then: 'news2' },
    news2: { bg: 'amahouse', cast: ['bf', 'bao', 'cocoa', 'ama'], look: { cocoa: 'hat' }, lines: [
      ['bao', { zh: '颱風假！耶！', en: 'Typhoon holiday! Yay!' }, { mood: 'laugh' }],
      ['bf', { zh: '外婆，Ama給我吃了{amafoodzh}！', en: '外婆, Ama gave me {amafoodshort}!' }],
      ['ama', { hok: 'ketsiah', en: 'Eat a bit more!' }],
      ['ama', { zh: '不夠！你太瘦了！再吃一碗飯！', en: 'Not enough! You are too thin! Eat one more bowl of rice!' }],
      ['_', 'In Taiwan, when a big typhoon comes, there is no school. Kids love it. Grown-ups buy lots and lots of noodles.'],
      ['ama', { zh: '去買東西！水、泡麵、蠟燭！', en: 'Go and buy things! Water, noodles, candles!' }],
      ['cocoa', 'And we must find the Baron. He wants to fly in the storm. But why?']
    ], leads: { map: 'tw', rain: true, ask: 'There is lots to do before the typhoon. Where first?', need: 3, then: 'look', thenT: 'What do we know?', thenPin: 'house',
      list: [{ id: 'seven', pin: 'seven', t: 'The 7-Eleven', go: 'seven' }, { id: 'temple', must: true, pin: 'temple', t: 'The temple', go: 'temple' }, { id: 'agong', pin: 'agong', who: 'agong', t: 'Help 外公', go: 'agong' }, { id: 'cocoa', pin: 'lesson', who: 'cocoa', t: 'Captain Cocoa wants a lesson', go: 'lesson' }, { id: 'note', pin: 'window', t: 'Something hits the window', go: 'note' }] } },

    note: { bg: 'rainy', cast: ['bf', 'bao', 'cocoa'], look: { cocoa: 'hat' }, lines: [
      ['_', 'They run out into the rain. Splat! A wet note sticks to Captain Cocoa\'s face. It has a green thumb print.', { hot: 'cocoa', how: 'shake', snd: 'swish', look: { cocoa: 'hat note' } }],
      ['cocoa', 'Get it off! Get it off!', { mood: 'shocked' }],
      ['_', 'The rain has broken it into little bits.', { look: { cocoa: 'hat' } }]
    ], task: { kind: 'radicals', title: '🧩 The wet note', intro: 'Drag each piece to its place.',
      chars: [{ c: '我', parts: [['我-left', 0, 3], ['戈', 4, 6]] }, { c: '在', parts: [['在-top', 0, 2], ['土', 3, 5]] }, { c: '森', parts: [['木', 0, 3], ['木', 4, 7], ['木', 8, 11]] }, { c: '林', parts: [['木', 0, 3], ['木', 4, 7]] }],
      extra: ['口', '人'], meaning: 'I am in the forest.' }, then: 'note2' },
    note2: { bg: 'rainy', cast: ['bf', 'bao', 'cocoa'], lines: [
      ['bao', { zh: '森林？這裡沒有森林！', en: 'A forest? There is no forest here!' }],
      ['bf', 'There are lots of trees on the hill. Maybe that is his forest.']
    ], back: true },

    seven: { bg: 'seven', cast: ['bf', 'bao', 'chen'], lines: [
      ['_', 'The 7-Eleven is FULL. Everyone in town is buying noodles.'],
      ['chen', { zh: '歡迎光臨～～～♪', en: 'Welcome~~~ (he sings it. Badly.)' }],
      ['_', '陳先生 sings all the time. "Here is your change! Have a nice day! The typhoon is coming!"'],
      ['door', { zh: '歡迎光臨！', en: 'Welcome!' }, { play: 'door', ifMine: 'door' }],
      ['bf', '外婆 says get water. There are three signs on the shelf.']
    ], task: { kind: 'zhpick', c: '水', pics: { '水': ['💧'], '火': ['🔥'], '木': ['🪵'] }, ask: 'Everyone was in a rush, and the signs fell off the shelf. Drag them back, then get the water!' }, then: 'seven2' },
    seven2: { bg: 'seven', cast: ['bf', 'bao', 'chen'], lines: [
      ['chen', { zh: '謝謝～～下次再來～～♪', en: 'Thank you~~ come again~~' }],
      ['bf', { zh: '謝謝！掰掰！', en: 'Thank you! Bye!' }],
      ['_', '包包 buys a tea egg. Captain Cocoa hides in the fridge. It is the best part of his day.']
    ], back: true },

    temple: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
      ['_', 'The temple is red and gold. Smoke goes up from the incense. A cat sits on the step.'],
      ['_', 'This is 麻糬. 麻糬 sees everything. 麻糬 says nothing.'],
      ['bf', { zh: '你好！', en: 'Hello!' }],
      ['_', 'The cat looks at Butterfly. It is not that kind of cat.'],
      ['keeper', { zh: '颱風來了，要小心！', en: 'The typhoon is coming. Be careful!' }]
    ], task: { kind: 'reply', who: 'keeper', line: { zh: '颱風來了，要小心！' }, title: '💬 Answer the 廟婆婆',
      options: [{ zh: '好，謝謝！', ok: true, back: '不客氣！快回家！', why: '好，謝謝 means "OK, thank you!" She says, "You are welcome! Go home quickly!"' },
        { zh: '我要去海邊！', back: '颱風天不能去海邊！', why: '我要去海邊 means "I want to go to the beach!" She says, "Not in a typhoon!"' },
        { zh: '我不要。', back: '蛤？你不要小心？', why: '我不要 means "I don\'t want to." She says, "Huh? You don\'t want to be careful?"' }] },
      then: 'temple2' },
    temple2: { bg: 'temple', cast: ['bf', 'bao', 'keeper', 'mochi'], lines: [
      ['_', '麻糬 gets up. 麻糬 walks to the roof. 麻糬 looks at the hill. Then 麻糬 looks at Butterfly.', { hot: 'mochi', snd: 'boing' }],
      ['bf', '麻糬 wants us to look at the hill!'],
      ['_', 'Up on the hill, there is something big and green. It looks like a kite.'],
      ['keeper', { zh: '那隻貓很聰明。', en: 'That cat is very clever.' }]
    ], back: true },

    agong: { bg: 'rainy', cast: ['bf', 'agong'], look: { agong: 'sleep' }, lines: [
      ['_', '外公 is putting tape on the windows. He is also asleep. He is very good at both.'],
      ['agong', { hok: 'lohhoo' }, { look: { agong: '' } }],
      ['agong', { zh: '幫我寫一個字：「門」。我們要關門。', en: 'Help me write a character: 門 (door). We need to shut the door.' }]
    ], task: { kind: 'hanzi', c: '門', show: true, ask: 'Write 門 (door) on the sign for 外公.' }, then: 'agong2' },
    agong2: { bg: 'rainy', cast: ['bf', 'agong'], lines: [
      ['agong', { hok: 'tosia' }],
      ['agong', { zh: '門關好了。現在……', en: 'The door is shut. Now...' }],
      ['agong', { hok: 'behkhun' }],
      ['_', '外公 is asleep again. The typhoon cannot wake him up. Nothing can.', { look: { agong: 'sleep' } }]
    ], back: true },

    lesson: { bg: 'amahouse', cast: ['bao', 'cocoa'], lines: [
      ['cocoa', '包包! Teach me the Chinese for this weather!'],
      ['bao', { zh: '雨！', en: 'Rain!' }],
      ['cocoa', 'Yǔ! I got it! Wait. How do I write it in those little symbols?']
    ], task: { kind: 'zyread', c: '雨', ask: 'Help Captain Cocoa. How do you say 雨? Write it in ㄅㄆㄇ.' }, then: 'lesson2' },
    lesson2: { bg: 'amahouse', cast: ['bao', 'cocoa'], lines: [
      ['cocoa', 'I am learning Chinese! Soon I will be a hero in TWO languages!'],
      ['bao', { zh: '你還是會融化。', en: 'You will still melt.' }]
    ], back: true },

    look: { bg: 'amahouse', cast: ['bf', 'bao', 'cocoa', 'ama'], look: { cocoa: 'hat' }, lines: [
      ['bf', 'Where IS the Baron? We have found out so many things!'],
      { use: 'casebook', goal: 'Find the book with all the clues in it.', hint: 'Pip gave it to you.', ask: 'Oh no! I cannot remember them all!', no: { map: 'The map has every place in town on it. That is the problem.', library: 'She looks for a book called "Where Is the Baron?" Nobody has written it.', torch: 'She shines it in her ear. No clues fall out.', phone: 'She rings 外公. He cannot remember why he picked up the phone.', riddles: '"What is green and hides?" says the card. YES. We KNOW.', seed: 'The seed remembers nothing. It is a seed.' } },
      // She works out where from the clues. Nobody says it.
      { map: 'tw', rain: true, to: 'hill', ask: 'Seeds. A big storm. Something green, up high. Where IS he?', again: 'Where does the wind blow the most? Think of the cat!', wrong: {
        temple: '麻糬 looks at you. Then 麻糬 goes back to sleep.',
        market: 'Something green rolls past! It is a cabbage.',
        park: 'Something green jumps out! It is a frog. The frog loves this weather.',
        seven: '陳先生 sings, "He is not he-e-e-ere!"',
        post: 'A letter flies past. Then the letter box flies past.',
        mrt: 'The lady from the train is here. 包包 hides his snack.',
        night: 'The night market is shut. There is one fish ball on the ground. 包包 eats it.',
        agong: '外公 is asleep on the stairs. He was on his way up.',
        airport: 'No planes today. A duck wants to fly. It goes backwards.',
        house: '外婆 looks under the table. No Baron. But she gives you a snack.' } }
    ], go: 'kite' },
    kite: { bg: 'storm', dark: true, cast: ['bf', 'bao', 'cocoa', 'baron'], look: { cocoa: 'hat' }, lines: [
      ['_', 'They run up the hill. The wind is so strong. Captain Cocoa holds on to his hat.'],
      ['_', 'The wind is so loud! Captain Cocoa has to shout.'],
      { catch: 'I see a duck!', who: 'cocoa', ask: 'What did he shout?', yes: 'Yes! A duck flies past. It is going backwards.', not: [['I see a truck!', '"A truck?" shouts Butterfly. "NO! Not a TRUCK!"'], ['My feet are stuck!', 'Butterfly pulls his feet. "NO! I am not STUCK!"']] },
      ['cocoa', 'And it is so dark! I cannot see my own nose! Do I have a nose?', { mood: 'scared' }],
      { use: 'torch', goal: 'Find something that makes light.', hint: 'Grandad gave it to you.', ask: 'Hang on, Captain Cocoa. I will find your nose!', no: { phone: 'The phone lights up one little thing. It is Captain Cocoa\'s nose! But that is all.', map: 'The map blows onto her face. Now it is even darker.', riddles: 'The wind takes the card. The duck brings it back.', casebook: 'She writes in the dark. She writes on 包包.', library: 'She cannot read in the dark. She cannot even find the book.', tea: 'She feels in the dark for his nose. That was his ear.' } },
      ['_', 'Click! Now she can see. Captain Cocoa has a nose. He is very happy.', { look: { bf: 'torch' }, dark: false }],
      ['_', 'At the top is the Baron. He has a giant broccoli kite, and it is full of seeds.', { in: ['baron'], act: 'kite' }],
      ['_', 'The kite has a long tail. The tail is made of socks. Nine socks.', { act: 'kite' }],
      ['bf', 'Nine! He lost the last one {sockspot}!', { act: 'kite' }],
      ['cocoa', 'So he does NOT have ten feet.', { act: 'kite' }],
      ['baron', 'Mwa ha ha! When the typhoon blows, my kite will fly over ALL of Taiwan!', { mood: 'laugh', act: 'kite' }],
      ['baron', 'The seeds will fall everywhere! Broccoli in every street! Broccoli in every bowl! BROCCOLI FOR ALL!', { mood: 'laugh', act: 'kite' }],
      ['bao', { zh: '不要！', en: 'No!' }, { mood: 'scared', act: 'kite' }]
    ], ask: 'What will you do?', choose: [
      { t: '🦋 Fly up to the kite', go: 'flyup' },
      { t: '🧦 Climb up the sock tail', go: 'climb' }] },
    flyup: { bg: 'storm', cast: ['bf', 'bao', 'cocoa', 'baron'], act: 'kite', look: { cocoa: 'hat' }, lines: [
      ['bf', 'Please stop, typhoon!', { mood: 'scared' }],
      ['_', 'The typhoon does not stop. A bucket flies past. Then a chair flies past. Then the duck flies past and waves.', { act: 'kiteblow' }],
      ['_', 'So Butterfly flies past the duck. She flaps and flaps as hard as she can. She is up at the kite!', { act: 'kiteup' }]
    ], go: 'cut' },
    climb: { bg: 'storm', cast: ['bf', 'bao', 'cocoa', 'baron'], act: 'kite', look: { cocoa: 'hat' }, lines: [
      ['_', 'Butterfly climbs up the socks. One sock. Two socks. Three socks.', { act: 'sock3' }],
      ['_', 'Sock four smells of stinky tofu. After that she climbs much faster.', { act: 'sock7' }],
      ['baron', 'Get off my socks! I have not washed them!', { mood: 'cross', act: 'sock7' }],
      ['bf', 'I KNOW!', { mood: 'cross', act: 'sock7' }],
      ['_', 'Eight socks. Nine socks. She is up at the kite!', { act: 'sock9' }]
    ], go: 'cut' },
    cut: { bg: 'storm', cast: ['bf', 'bao', 'cocoa', 'baron'], sound: 'ta', act: 'kitetop', look: { cocoa: 'hat' }, lines: [
      ['_', 'Captain Cocoa throws her his gnome hat. The pointy bit on top is very sharp!', { look: { cocoa: '', bf: 'hat' } }],
      ['_', 'The Baron\'s kite has three strings. He put a tag on each one, so he would not get mixed up. How kind of him!']
    ], task: { kind: 'tags', title: '✂️ Cut the right string', ask: 'It is dark! Move the torch to read the tags. Then drag the pointy hat to the string that will stop the kite.',
      tags: [{ t: 'This string holds the kite.', ok: true },
        { t: 'This string holds up my pants.', back: 'Snip! His pants fall down. He has broccoli on his undies. But he still has the kite!' },
        { t: 'This string holds my snack.', back: 'Snip! "My SNACK!" yells the Baron. But he still has the kite!' }] }, then: 'cut2' },
    cut2: { bg: 'storm', cast: ['bf', 'bao', 'cocoa', 'baron'], act: 'kitetop', lines: [
      ['baron', 'My kite! Come back!', { mood: 'shocked' }],
      ['_', 'The kite flies away. With the Baron still holding on! Wheeeee!', { out: ['baron'], up: true, act: 'kiteoff' }],
      ['_', 'It flies over the hill, over the temple and over the 7-Eleven. Then it drops into 外婆\'s back garden.', { act: '' }]
    ], go: 'ama' },
    ama: { bg: 'amahouse', cast: ['bf', 'bao', 'cocoa', 'ama', 'baron'], lines: [
      { map: 'tw', to: 'house', ask: 'Look where he fell! That is 外婆\'s garden. Run back to 外婆家!' },
      ['_', 'They run back. The Baron is in 外婆\'s garden. 外婆 is looking at him.'],
      ['ama', { hok: 'jiapa', to: 'baron', en: 'Have you eaten yet?', re: 'Baron, she wants to know if you have eaten.' }],
      ['baron', 'What? Eaten? I... no. I have not.', { mood: 'shocked' }],
      ['ama', { hok: 'jiapa', to: 'baron', re: '他還沒吃！' }],
      ['ama', { zh: '太瘦了！進來吃飯！', en: 'Too thin! Come in and eat!' }],
      ['_', '外婆 feeds the Baron rice and soup and fish. She gives him dumplings, but not 包包. Then she gives him more rice.'],
      ['_', 'Then 外婆 looks at Captain Cocoa. She picks up her chopsticks.', { mood: { cocoa: 'scared' } }],
      ['button', { zh: '不要吃我！', en: 'Do not eat me!' }, { play: 'button' }],
      ['ama', { zh: '好，好，不吃你。', en: 'OK, OK, I won\'t eat you.' }],
      ['cocoa', 'It works! It WORKS! She speaks button!', { mood: 'laugh' }],
      ['baron', 'I... am so full... I cannot be evil when I am this full...', { mood: 'scared' }],
      ['ama', { hok: 'ketsiah', to: 'baron', re: '他吃飽了！' }],
    ], go: 'speech' },
    speech: { bg: 'amahouse', cast: ['bf', 'bao', 'cocoa', 'ama', 'baron'], lines: [
      ['_', 'The typhoon goes away. The sun comes out. The Baron stands up. He wants to say something.'],
      ['baron', 'Ahem. I am sorry. I will not make the chocs green.'],
      ['baron', 'And the dogs can stay dogs.'],
      ['ama', { zh: '還有呢？', en: 'And what else?' }],
      ['baron', 'And I will grow food for 外婆. A LOT of food. Please do not feed me again today.']
    ], go: 'garden' },
    garden: { bg: 'amagarden', cast: ['bf', 'bao', 'cocoa', 'ama', 'agong', 'baron'], look: { agong: 'sleep' }, lines: [
      ['_', 'And so the Baron plants his seeds in 外婆\'s garden. Broccoli. Lots of it.'],
      ['ama', { hok: 'hoo' }],
      ['ama', { zh: '我喜歡綠色的菜！', en: 'I like green vegetables!' }],
      ['_', '外婆 is the only person in the world who is happy about the broccoli. But she is very happy.'],
      ['cocoa', 'I did it! I saved the day! Well, the hat did. And Anne.', { mood: 'laugh' }],
      ['bao', { zh: '還有Butterfly！', en: 'And Butterfly!' }],
      ['_', 'Then 外公 wakes up. He looks at the Baron.', { look: { agong: '' } }],
      ['agong', { zh: '我看到一個綠色的人！', en: 'I saw a green man!' }],
      ['bf', { zh: '外公，我們知道了！', en: 'WE KNOW, 外公!' }, { mood: 'cross' }],
      ['bf', 'And {fish} swam in his bucket the whole time. He loved the typhoon.'],
      ['_', 'Butterfly gets out her journal. Case closed: {caseName}! It just needs a last line.']
    ], task: { kind: 'ownline', name: 'lastline', title: '📔 Butterfly\'s journal', ask: 'What will the last line say? You are the writer. Write what you like!' }, then: 'fin' },
    fin: { bg: 'amagarden', cast: ['bf', 'bao', 'cocoa', 'ama', 'agong', 'baron'], lines: [
      ['bf', 'The Baron is not bad now. Captain Cocoa is a hero. 包包 has a sticker. And 外婆 has broccoli.'],
      ['_', 'And the last line of the journal says: “{lastline}”'],
      ['bf', { zh: '我們下次再見！', en: 'See you next time!' }],
      ['_', 'The end. For now!']
    ], end: { coins: 30, text: 'No more robbers! Now Butterfly can go where she likes.' } }
  }
});
