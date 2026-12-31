/* Episode 10 — The Song in the Street. In Australia the truck that sings has ice cream. In Taiwan the truck that sings has rubbish.
   外婆 runs out to the ice cream van with her rubbish. Grandad laughs at her. Then he goes to Taiwan. */
Object.assign(CAST, {
  nev:   { n: 'Nev', e: '👨🏼', c: '#fde3ee', bio: 'He drives the ice cream van. He hears one song all day. He hums it when he sleeps.' },
  huang: { n: '黃大哥', zh: '黃大哥', e: '👨🏻', c: '#fdeebc', bio: 'He drives the rubbish truck. He knows what you had for dinner.' }
});
Object.assign(BG, {
  icestreet: { sky: '#cfe8ff', ground: '#c9d98f', where: 'Bacchus Marsh' }
});
// Greensleeves, which is what ice cream vans play in Australia.
SOUNDS.icecream = () => tune([81, 84, 0, 86, 88, 0, 89, 88, 86, 0, 83, 79, 0, 81, 83, 84, 0, 81, 81, 0, 80, 81, 83, 0, 80, 76], 0.2);

EPISODES.push({
  id: 'ep10', ends: 'tw', title: 'The Song in the Street', zh: '街上的歌', flag: '🎵', wear: { bao: 'sticker' }, cover: '🍦', color: '#fde3ee',
  noMap: true, start: 'bins',
  scenes: {
    bins: { later: 'nextday', bg: 'marsh', bag: 'rubbish', cast: ['bf', 'bao', 'grandad', 'ama', 'agong'], look: { agong: 'sleep' }, lines: [
      ['_', 'It is the next day. The bin is full. The lid will not shut.'],
      ['_', '外婆 ties up two big bags. Then she stands at the gate with them.', { look: { ama: 'rubbish' } }],
      ['ama', { zh: '我在等垃圾車。', en: 'I am waiting for the rubbish truck.' }],
      ['_', 'She waits all morning. She waits all afternoon. She will not sit down.'],
      ['bf', { zh: '外婆，今天沒有垃圾車。', en: '外婆, there is no rubbish truck today.' }],
      ['ama', { zh: '沒關係，我等。', en: 'That is OK. I will wait.' }],
      ['grandad', 'The bin truck comes on Monday, Anne. Today is Friday.']
    ], task: { kind: 'readpick', title: '🗑️ Bin day', ask: 'When can 外婆 put out the rubbish?', options: [{ e: '🗓️', label: 'Monday', ok: true, why: 'Yes. That is a long time to stand at a gate.' },
        { e: '🗓️', label: 'Friday', why: 'Friday is today. No truck comes today.' }, { e: '🌙', label: 'Tonight', why: 'In Taiwan, yes! But not here.' }] }, then: 'nevvan' },

    nevvan: { bg: 'icestreet', bag: 'rubbish', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], look: { ama: 'rubbish flipflops' }, sound: 'icecream', lines: [
      ['_', 'Then a song comes down the street. Ding-a-ling-a-ling!'],
      ['ama', { zh: '來了！來了！', en: 'It is here! It is here!' }, { mood: 'laugh' }],
      ['_', '外婆 runs out of the gate in her thongs. Flip! Flop! She is very fast when she has rubbish.'],
      ['_', 'One bag goes in the window of the van. Two bags go in the window of the van.', { act: 'vanbags', look: { ama: 'flipflops' }, mood: { nev: 'shocked' } }],
      ['nev', 'Hey! HEY! There is a fish head in my sprinkles!', { act: 'vanbags', mood: 'shocked' }],
      ['ama', { zh: '謝謝！你今天好早！', en: 'Thank you! You are early today!' }, { act: 'vanbags' }]
    ], task: { kind: 'reply', who: 'nev', line: 'What did she say to me? 謝謝！你今天好早！', title: '💬 Tell Nev in English',
      options: [{ t: 'She says thank you. You are early today.', ok: true, back: 'Early for WHAT?' },
        { t: 'She says thank you. You are very late today.', back: 'Late? I drove as fast as I could!' },
        { t: 'She says sorry. It was a very old fish.', back: 'She does not LOOK sorry. She is waving.' }] }, then: 'tellvan' },
    tellvan: { bg: 'icestreet', act: 'vanbags', bag: 'rubbish', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], lines: [
      ['ama', { zh: '等一下！我還有三包！', en: 'Wait! I have three more bags!' }],
      ['nev', 'Three MORE?', { mood: 'shocked' }]
    ], task: { kind: 'build', zh: true, title: '🛑 Stop 外婆!', ask: 'Tell 外婆 about the van, in Chinese.', answer: '這 是 冰淇淋車', also: ['這 不是 垃圾車'], decoys: ['不是', '垃圾車'], say: '這是冰淇淋車！',
        odd: { '這 是 垃圾車': '外婆 nods. She goes to get the three bags.', '這 不是 冰淇淋車': 'Nev looks at his van. He looks at his cones. "It is so!"' } }, then: 'nevvan2' },
    nevvan2: { bg: 'icestreet', act: 'vanbags', bag: 'rubbish', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], lines: [
      ['ama', { zh: '可是它會唱歌！', en: 'But it sings!' }, { mood: 'shocked' }],
      ['bf', 'In Taiwan, the rubbish truck plays a song. When you hear it, you run out with your bag.'],
      ['nev', 'A rubbish truck that SINGS? Ha ha ha!', { mood: 'laugh' }],
      ['grandad', 'Ha! Who would mix up THOSE two?', { mood: 'laugh' }]
    ], ask: 'Nev is still picking bits out of the sprinkles. What now?', choose: [
      { t: '🧽 Help him clean the van', go: 'clean' },
      { t: '🍦 Buy an ice cream to say sorry', go: 'cone' }] },
    clean: { bg: 'icestreet', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], lines: [
      ['_', '外婆 cleans the window. She cleans the van. She cleans all the cones.'],
      ['_', 'Then there is nothing left to clean. So she cleans Nev.', { hot: 'nev', by: 'ama', how: 'shake', snd: 'swish' }],
      ['nev', 'I have never been this clean. Here. Have a cone.']
    ], go: 'nevcard' },
    cone: { bg: 'icestreet', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], lines: [
      ['bf', 'One cone, please. The kind with no fish.'],
      ['_', 'Nev looks in three tubs. He finds one with no fish.'],
      ['nev', 'Here you go. This one is for your gran.']
    ], go: 'nevcard' },
    nevcard: { bg: 'icestreet', cast: ['bf', 'bao', 'grandad', 'ama', 'nev'], lines: [
      ['_', '外婆 has one lick. Then she has the whole thing in four bites.', { feed: ['ama', '🍦', 5] }],
      ['ama', { zh: '澳洲的垃圾車真好！', en: 'The rubbish trucks in Australia are so good!' }, { mood: 'laugh' }],
      ['bf', { zh: '外婆，那不是垃圾車啦！', en: 'No, 外婆! It is STILL not a rubbish truck!' }],
      { pick: 'flav', e: '🍦', ask: 'Nev has one more cone. It is for Butterfly. What kind will she have?', opts: [{ t: 'mango' }, { t: 'mint' }, { t: 'peanut' }] },
      ['_', 'She gets {flav}. She looks for fish. There is no fish.'],
      ['_', 'Nev gives Butterfly a card with his number on it.'],
      ['nev', 'Next time, ring me first. I will shut the window.'],
    ], go: 'left' },
    // Why they all go to Taiwan: somebody was left behind.
    left: { later: 'nextday', bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad'], lines: [
      ['_', 'The next day, 外婆 flies home. She has six bags and a pie. When she lands, she counts them. Six bags. One pie.'],
      ['_', 'Ring, ring! It is 外婆.', { call: 'ama' }],
      ['ama', { zh: '我少了一個東西。', en: 'One of my things is missing.' }],
      ['ama', { zh: '外公呢？', en: 'Where is 外公?' }, { mood: 'shocked' }],
      ['_', 'They all look at the apple tree. 外公 is under it. He is fast asleep.', { hot: 'agong', how: 'shake', snd: 'boing', call: '', in: ['agong'], look: { agong: 'sleep' } }],
      ['bf', { zh: '外婆，他在睡覺。', en: '外婆, he is asleep.' }],
      ['grandad', 'We had better take him back.'],
      ['bmama', 'We will ALL take him back. I want to see Anne.']
    ], go: 'hot' },

    hot: { travel: 'tw', ticket: { to: 'tw', why: '外公 has to go home. 外婆 is in Taiwan, and she is not happy.', with: ['bao', 'bmama', 'grandad', 'agong'] }, bg: 'amahouse', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong'], look: { agong: 'sleep' }, lines: [
      ['_', 'They take 外公 home to Taiwan. He sleeps in the car. He sleeps on the plane. He sleeps in the taxi.'],
      ['ama', { zh: '才兩天，你就變瘦了！', en: 'Only two days, and you got thinner!' }],
      ['_', 'It is very, very hot in Taiwan. Drip, drip, goes Grandad\'s beard.'],
      ['bmama', { es: '¡Qué calor!', en: 'It is so hot!' }],
      ['grandad', 'I could eat ten ice creams. I could SIT on ten ice creams.'],
      ['_', 'Grandad goes out to sit in the shade. Butterfly and 包包 go with him.']
    ], go: 'song' },
    song: { bg: 'twstreet', bag: 'rubbish', cast: ['bf', 'bao', 'grandad'], sound: 'maiden', lines: [
      ['_', 'Then a song comes down the street. Da-da-da-da-da!'],
      ['grandad', 'Do you hear that? ICE CREAM!', { mood: 'laugh' }],
      ['bf', 'Grandad! WAIT!', { mood: 'shocked' }],
      ['_', 'He does not wait. He runs down the street with his coins in his hat.']
    ], go: 'queue' },
    queue: { bg: 'truck', cast: ['bf', 'bao', 'grandad', 'huang'], lines: [
      ['_', 'All the neighbours are there in a line. Grandad gets in the line, too.'],
      ['grandad', 'They all have such big bags! They must buy a LOT of ice cream.'],
      ['_', 'He gets to the front. He holds out his hat.'],
      ['grandad', 'Two choc ones, please, mate.'],
      ['_', '黃大哥 looks at the hat. He looks in the hat. Then he looks at Grandad.'],
      { catch: '你的垃圾呢？', who: 'huang', ask: 'What did 黃大哥 say?', yes: 'Yes! He wants to know where the rubbish is.', not: [['你的帽子呢？', 'Grandad holds up his hat. "Here it is, mate." 黃大哥 shakes his head.'], ['你的椅子呢？', 'Grandad looks behind him for a chair. 黃大哥 shakes his head.']] },
      ['bf', 'Grandad, he says, "Where is your rubbish?"'],
      ['grandad', 'My RUBBISH? What do they put in the ice cream here?', { mood: 'shocked' }]
    ], go: 'queue2' },
    queue2: { bg: 'truck', cast: ['bf', 'bao', 'grandad', 'ama', 'huang'], lines: [
      ['_', 'Grandad puts his head in the back of the truck to look for the choc.'],
      ['_', 'He takes his head out of the back of the truck.', { mood: { grandad: 'shocked' } }],
      ['grandad', 'That is NOT choc.', { mood: 'scared' }],
      ['bf', 'Ha! Who would mix up THOSE two?', { mood: 'laugh' }],
      ['_', '外婆 does not laugh. She gives him a pat on the arm.', { hot: 'grandad', by: 'ama', snd: 'pop' }],
      ['ama', { zh: '我懂，ㄍㄜˊ ㄖㄢˊ ㄉㄞˋ ㄉㄜˊ。', en: 'I understand, Grandad.' }],
      { use: 'casebook', now: true, goal: 'Find a book you can draw the trucks in.', hint: 'Pip gave it to you.', ask: 'Poor Grandad! He says he will never know one truck from another.', no: {
        torch: 'She lights up the back of the truck. Grandad did not want to see that again.',
        phone: 'She rings 外婆. 外婆 is right there. The song is on the phone AND in the street.',
        map: 'The map shows the street. It does not show what is in the truck.',
        tea: 'Grandad drinks a bubble tea. He looks in the cup for ice cream. He finds black balls.',
        sandwich: 'He eats the sandwich. He gives the crust to the truck.',
        seed: 'A tree takes five years. The next truck comes tomorrow.',
        riddles: '"What sings and smells?" says the card. "Grandad," says Butterfly.',
        library: 'She has a book about a truck. The truck in the book does not sing.',
        voice: 'Butterfly sings the truck song. Six people run out with bags.' } },
      ['_', 'She draws four trucks in her book. Then she writes the words. Every word ends with 車.']
    ], task: { kind: 'zhpick', c: '車', title: '🚛 Four trucks for Grandad', ask: 'Drag each word onto the right picture. One word is not on the page.', zy: true, bare: '車', spare: '火車',
      pics: { '垃圾車': ['🚛', 'rubbish truck'], '冰淇淋車': ['🍦', 'ice cream van'], '消防車': ['🚒', 'fire truck'], '公車': ['🚌', 'bus'] } }, then: 'che' },
    che: { bg: 'truck', cast: ['bf', 'bao', 'grandad', 'ama', 'huang'], lines: [
      ['bao', { zh: '我看不懂這個字。', en: 'I cannot read this word.' }],
      ['_', '包包 has his finger on 車. He has choc on his finger. Now 車 has choc on it, too.']
    ], task: { kind: 'zy', c: '車', zy: 'ㄔㄜ', w: '火車', m: 'car, truck', title: '✍️ Help 包包 read it', ask: 'Write the ㄅㄆㄇ for 車 next to it.' }, then: 'ready' },

    ready: { later: 'night', bg: 'amahouse', dark: 'dusk', bag: 'rubbish', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'agong'], look: { agong: 'sleep' }, lines: [
      ['_', 'The next night, Grandad is ready. He has a big bag of rubbish. He has been holding it since lunch.', { look: { grandad: 'rubbish1' } }],
      ['grandad', 'When it comes, I want to yell it to the whole street. How do I say it?'],
      { record: 'truckyell', who: 'grandad', ask: 'You yell it first. Then I will yell it just like you!' },
      ['_', '外婆 has been busy, too. She has been talking to all the neighbours.'],
      ['_', 'Grandad writes 垃圾車來了 on his arm. He gets three words done. Then he runs out of arm.']
    ], task: { kind: 'hanzi', c: '來', on: 'arm', show: true, title: '✍️ Grandad\'s other arm', ask: 'Write 來 (come) on his other arm.' }, then: 'spoons' },
    spoons: { bg: 'truck', dark: 'dusk', bag: 'rubbish', cast: ['bf', 'bao', 'grandad', 'ama', 'huang'], look: { grandad: 'rubbish1' }, sound: 'maiden', lines: [
      ['_', 'Da-da-da-da-da! Grandad runs out with his bag.'],
      ['grandad', { zh: '垃圾車來了！', en: 'The rubbish truck is here!' }, { play: 'truckyell' }],
      ['_', 'All the doors open. All the neighbours run out. They have bags. And they have spoons.', { act: 'spoons' }],
      ['bf', { zh: '為什麼大家都拿湯匙？', en: 'Why do they all have SPOONS?' }, { mood: 'shocked' }],
      ['ama', { zh: '我說，澳洲的垃圾車有冰淇淋！', en: 'I told them the rubbish trucks in Australia have ice cream!' }, { mood: 'laugh' }],
      ['huang', { zh: '我只有垃圾！', en: 'I only have rubbish!' }, { mood: 'scared' }],
      ['_', 'Twenty neighbours look at him. Twenty spoons go up in the air.']
    ], ask: 'Quick! They all want ice cream! What will you do?', choose: [
      { t: '🏪 Run to the 7-Eleven', go: 'shoprun' },
      { t: '📱 Ring the number on Nev\'s card', go: 'nevring' }] },
    shoprun: { bg: 'seven', cast: ['bf', 'bao', 'grandad', 'chen'], lines: [
      ['_', 'Butterfly runs to the shop. Grandad runs after her. Twenty neighbours run after Grandad.', { act: 'spoons' }],
      ['chen', { zh: '歡迎光臨～～～♪', en: 'Welcome~~~' }],
      ['_', 'He sings it for every one of them. By number twelve he has to sit down.', { mood: { chen: 'scared' } }],
      ['grandad', 'Twenty choc ones, please, mate!'],
      ['_', 'This time, he gets them.']
    ], go: 'icebox' },
    nevring: { bg: 'truck', dark: 'dusk', cast: ['bf', 'bao', 'grandad', 'ama', 'huang'], sound: 'icecream', lines: [
      ['_', 'Nev cannot come. He is in Australia, and the van is not a boat. But he can play his song down the phone.'],
      ['_', 'Ding-a-ling-a-ling! The whole street goes quiet.'],
      ['_', 'Then the neighbours all run home. They come back with MORE rubbish.', { act: 'neighbours', mood: { huang: 'shocked', bf: 'laugh' } }],
      ['bf', 'I should have thought about that.'],
      ['_', '黃大哥 fills up his truck. Then he goes to the shop and gets twenty ice creams. He needs one, too.']
    ], go: 'icebox' },
    icebox: { later: 'nextnight', bg: 'truck', dark: 'dusk', bag: 'rubbish', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'huang'], look: { grandad: 'rubbish1', huang: 'icebox' }, lines: [
      ['_', 'The next night, 黃大哥 has a big blue icebox next to him in the truck.'],
      ['huang', { zh: '垃圾丟後面，冰淇淋在前面！', en: 'Rubbish goes in the back. Ice cream is in the front!' }, { mood: 'laugh' }],
      ['bf', 'I will make a sign for Grandad. In English. We do not want him to look in the back again.']
    ], task: { kind: 'build', title: '✏️ A sign for the truck', ask: 'What goes where?', answer: 'Rubbish in the back. Ice cream in the front.', also: ['Ice cream in the front. Rubbish in the back.'],
        odd: { 'Rubbish in the front. Ice cream in the back.': 'Ice cream in the BACK? With the fish heads? Yuck!', 'Ice cream in the back. Rubbish in the front.': 'Ice cream in the BACK? With the fish heads? Yuck!' } }, then: 'last' },
    last: { bg: 'truck', dark: 'dusk', bag: 'rubbish', cast: ['bf', 'bao', 'bmama', 'grandad', 'ama', 'huang'], look: { grandad: 'rubbish1', huang: 'icebox' }, lines: [
      ['_', 'Grandad puts his bag in the back. He goes round to the front. He gets a choc one.', { look: { grandad: '' } }],
      ['_', 'There is a {flav} one for Butterfly. 外婆 told him to get it.'],
      ['bf', { zh: '謝謝！外婆最好了！', en: 'Thank you! 外婆 is the best!' }, { mood: 'laugh' }],
      ['grandad', 'See? I TOLD you it was an ice cream truck.', { mood: 'laugh' }]
    ], end: { coins: 30, text: 'Listen! Is that a song in YOUR street? Better take a bag AND a spoon.' } }
  }
});
Object.assign(MY_LINES, { truckyell: { e: '🚛', at: 'Grandad\'s truck yell', zh: '垃圾車來了！', en: 'The rubbish truck is here!' } });
