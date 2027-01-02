/* Episode 11 — Everybody Speaks English. Dusty comes from Texas to stay with Ama and Grandad, and turns up in Mr Mack's shop. Dusty and Grandad both speak English, and still get it wrong:
   restroom, bathroom, jelly, trolley, thongs, torch, bin. Nobody says what a word means before it goes wrong.
   Dusty is one real person's voice (REAL in voices.js). The trolley scenes have no recordings: they are just for reading. Never "he" or "she": just Dusty. */
Object.assign(CAST, {
  dusty: { n: 'Dusty', e: '🤠', c: '#f7e0c4', bio: 'From Texas. The hat is not big. You should see the one at home.' },
  trish: { n: 'Trish', e: '👩🏽‍✈️', c: '#d6ecdc', bio: 'She drives the tram. She rings the bell a lot. She does not need to.' }
});
Object.assign(BG, {
  marshdunny:   { sky: '#cfe8ff', ground: '#c9d98f', where: 'Ama and Grandad\'s house, Bacchus Marsh' },
  marshlamp:    { sky: '#cfe8ff', ground: '#c9d98f', where: 'Ama and Grandad\'s house, Bacchus Marsh' },
  marshroom:    { sky: '#f3e3c8', ground: '#b98a5e', where: 'Ama and Grandad\'s house' },
  marshbath:    { sky: '#dff1f1', ground: '#e8eef0', where: 'The bathroom' },
  marshkitchen: { sky: '#fbeccb', ground: '#c99d74', where: 'Ama\'s kitchen' },
  tramshops:    { sky: '#bfe4fa', ground: '#77757f', where: 'The big shops, Melbourne' },
  tramstop:     { sky: '#bfe4fa', ground: '#77757f', where: 'The big shops, Melbourne' },
  trammilk:     { sky: '#bfe4fa', ground: '#77757f', where: 'The big shops, Melbourne' },
  tramfull:     { sky: '#bfe4fa', ground: '#77757f', where: 'The big shops, Melbourne' },
  sockday:      { sky: '#d6f0ff', ground: '#cdd382', where: 'Ama and Grandad\'s house' },
  bingate:      { sky: '#cfe8ff', ground: '#c9d98f', where: 'The front gate' },
  binbanana:    { sky: '#cfe8ff', ground: '#c9d98f', where: 'The front gate' },
  bintruck:     { sky: '#cfe8ff', ground: '#c9d98f', where: 'Bacchus Marsh' }
});
SOUNDS.beep = () => tune([84, 0, 0, 84, 0, 0, 84], 0.2);

EPISODES.push({
  id: 'ep11', needs: ['ep5'], at: { map: 'mel', pin: 'shop', who: ['mack'] }, title: 'Dusty\'s Big Hat', zh: '大帽子', flag: '🇦🇺', wear: { bao: 'sticker' }, cover: '🤠', color: '#f7e0c4',
  noMap: true, start: 'hat',
  scenes: {
    hat: { bg: 'shop', cast: ['bf', 'bao', 'mack', 'cocoa', 'dusty'], lines: [
      ['mack', 'Butterfly! Shh. There is a HAT in my shop.'],
      ['bf', 'Did somebody leave it here?'],
      ['mack', 'No. It is walking.', { mood: 'scared' }],
      ['cocoa', 'I came home to get away from Anne\'s chopsticks. And now THIS!', { mood: 'scared' }],
      ['_', 'A very big hat goes past the chocs. It goes past the mints. Then it turns round. Dusty is under it.', { in: ['dusty'], mood: { bf: 'shocked', mack: 'shocked' } }],
      ['dusty', 'Howdy! I am Dusty. I\'m from Texas!'],
      ['cocoa', 'Is that hat here to take my JOB?', { mood: 'cross' }],
      ['mack', 'You have not got a job.'],
      ['_', 'Captain Cocoa gets back under the shelf.', { out: ['cocoa'] }],
      ['bao', { zh: '好大的帽子！', en: 'What a big hat!' }, { mood: 'shocked' }],
      ['bf', { zh: '比你還大！', en: 'It is bigger than you!' }],
      ['_', '包包 wants to draw the hat in his book. It will not fit on the page.']
    ], task: { kind: 'hanzi', c: '大', on: 'book', show: true, title: '✍️ The big hat', ask: 'Write 大 (big) next to his picture.' }, then: 'lost' },
    // Why Dusty is here, and why they all go to Bacchus Marsh.
    lost: { bg: 'shop', cast: ['bf', 'bao', 'mack', 'dusty', 'grandad'], lines: [
      ['bf', 'Are you lost?'],
      ['dusty', 'I think so. I came to stay with my cousins. They have ten sheep and an apple tree.'],
      ['bf', 'That is Ama and Grandad! Do they know you are here?'],
      ['dusty', 'Yep! I sent a letter. I said I would come in the fall.'],
      ['_', 'BANG! The door flies open. It is Grandad. He has a bandage in each hand.', { in: ['grandad'], look: { grandad: 'bandages' }, snd: 'bang', mood: { bf: 'shocked', mack: 'shocked' } }],
      ['grandad', 'Dusty! I got your letter! Are you OK? Which leg is it?', { mood: 'scared' }],
      ['dusty', 'Which leg is what?', { mood: 'shocked' }],
      ['grandad', 'You said you had a FALL!'],
      ['dusty', 'I said I would come IN the fall. When the leaves come down!'],
      ['grandad', 'That is AUTUMN, mate.'],
      ['_', 'Grandad looks at his bandages. He looks a bit sad.'],
      ['grandad', 'Well, hop in the ute. Ama has made lunch.', { look: { grandad: '' } }]
    ], go: 'ute' },
    ute: { bg: 'drive', cast: ['bf', 'bao', 'grandad', 'dusty'], ride: { car: 'ute', road: 'bush', seats: ['grandad', 'dusty', 'bao', 'bf'] }, lines: [
      ['_', 'They drive to Bacchus Marsh. Grandad looks out of the side window. All he can see is hat.'],
      ['bf', 'Dusty speaks English. Grandad speaks English. So I can have a day off!', { mood: 'laugh' }]
    ], go: 'gate2' },
    gate2: { trip: { map: 'mel', from: 'shop', to: 'marsh', by: 'ute', who: ['grandad', 'dusty', 'bao', 'bf'], say: 'Off to Bacchus Marsh!' }, bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['bmama', { es: '¡Hola, cariño!', en: 'Hello, darling!' }],
      ['dusty', 'That was a long trip. May I please use the restroom?', { look: { dusty: 'wig' } }],
      ['grandad', 'A rest room? Righto. Come with me, mate.']
    ], go: 'rest' },

    rest: { bg: 'marshroom', cast: ['bf', 'grandad', 'dusty'], look: { dusty: 'wig' }, lines: [
      ['_', 'Grandad shows Dusty his best chair. He tucks a rug round Dusty\'s legs.', { look: { dusty: 'rug wig' } }],
      ['grandad', 'There. Have a good rest.'],
      ['dusty', 'This is a very nice chair. But I need the BATHROOM.', { mood: 'scared', look: { dusty: 'hop' } }],
      ['grandad', 'The BATH room! Why did you not say so?']
    ], go: 'bath' },
    bath: { bg: 'marshbath', cast: ['bf', 'grandad', 'dusty'], look: { dusty: 'hop' }, lines: [
      ['_', 'Grandad runs a hot bath. He puts in lots of bubbles. He puts in a duck.', { hot: [890, 300], snd: 'duck' }],
      ['dusty', 'I do not want a bath! I have to GO!', { mood: 'scared' }],
      ['grandad', 'Go? But you just got here!', { mood: 'shocked' }],
      ['_', 'Dusty hops on one leg. Then Dusty hops on the other leg.', { mood: { dusty: 'scared' } }]
    ], task: { kind: 'reply', who: 'grandad', line: 'What is all the hopping for?', title: '💬 Help Dusty! Quick!',
      options: [{ t: 'Dusty needs the toilet.', ok: true, back: 'The TOILET! It is out the back, mate. RUN!' },
        { t: 'Dusty needs a bigger duck.', back: 'That is the biggest duck I have.' },
        { t: 'Dusty needs to dance.', back: 'Me too! But not next to the bath.' }] }, then: 'loo' },
    loo: { bg: 'marshdunny', cast: ['bf', 'bao', 'grandad', 'dusty'], look: { dusty: 'xrun' }, lines: [
      ['_', 'Dusty runs. The door goes BANG. Then it is quiet for a long, long time.', { out: ['dusty'], hot: [940, 390], snd: 'bang', by: '' }],
      ['dusty', 'Phew! But there is a big spider in there. It has a bigger hat than me.', { in: ['dusty'], look: { dusty: '' } }],
      ['grandad', 'That is just Bruce.'],
      ['_', '包包 makes signs for the whole house. Now nobody will get it wrong.']
    ], task: { kind: 'zhpick', c: '所', title: '🪧 Signs for the house', ask: 'Drag each word onto the right picture. One word is not for the house.', zy: true, bare: '椅', spare: '帽子',
      pics: { '廁所': ['🚽', 'toilet'], '浴缸': ['🛁', 'bath'], '椅子': ['🪑', 'chair'], '廚房': ['🍳', 'kitchen'] } }, then: 'chair' },
    chair: { bg: 'marsh', cast: ['bf', 'bao', 'grandad', 'dusty'], lines: [
      ['_', 'One sign has no ㄅㄆㄇ on it. It is the one for the chair.']
    ], task: { kind: 'zy', c: '椅', zy: 'ㄧˇ', w: '椅子', m: 'chair', title: '🪑 The chair sign', ask: 'Write 椅 in ㄅㄆㄇ.' }, then: 'signs' },
    signs: { bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['dusty', 'Those are very nice signs. What do they say?'],
      ['_', '包包 did not think of that.', { mood: { bao: 'shocked' } }],
      ['bao', { zh: '我教你！', en: 'I will teach you!' }],
      { record: 'wheretoilet', who: 'dusty', ask: 'Teach me how to ask for the toilet. You say it, and I will learn it!' },
      ['bmama', { es: '¡A comer!', en: 'Time to eat!' }]
    ], go: 'lunch' },

    lunch: { bg: 'marshkitchen', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['bmama', 'What do you like for lunch, darling?'],
      ['dusty', 'I would love a peanut butter and jelly sandwich!'],
      ['_', 'Ama looks at Grandad. Grandad looks at Ama. Then Ama gets the jelly out of the fridge.', { hot: [885, 220], snd: 'door', by: 'bmama' }],
      ['_', 'It is green. It wobbles. She puts it on the bread and shuts the lid.', { look: { dusty: 'jellysand' } }],
      ['bao', { zh: '它在動！', en: 'It is moving!' }, { mood: 'scared' }],
      ['bf', { zh: '不要怕，這是果凍。', en: 'Don\'t be scared. This is jelly.' }],
      ['grandad', 'Tuck in!'],
      ['_', 'Dusty takes one bite. The jelly shoots out of the back. It lands on Grandad.', { act: 'jellyshot', look: { dusty: '', grandad: 'jellyhead' }, mood: { grandad: 'shocked', dusty: 'shocked' } }],
      ['dusty', 'That is not jelly! That\'s JELL-O!'],
      ['grandad', 'Jell-WHO?', { mood: 'cross' }]
    ], ask: 'Dusty is still hungry. What will you give Dusty?', choose: [
      { t: '🍓 The jam', go: 'jam', set: { jellyend: 'Dusty has six jam sandwiches for the beach. Dusty still calls them jelly.' } },
      { t: '🥄 A spoon for the jelly', go: 'spoon', set: { jellyend: 'Dusty has a spoon, too. Grandad keeps his hat a long way away from it.' } }] },
    jam: { bg: 'marshkitchen', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['_', 'Butterfly gets the red jam and spreads it on the bread.', { hot: [632, 215], snd: 'pop' }],
      ['dusty', 'JELLY! Now THAT is jelly!', { mood: 'laugh' }],
      ['bmama', 'That is jam, darling.'],
      ['_', 'Dusty eats four jam sandwiches. Dusty calls every one of them jelly.', { feed: ['dusty', '🥪🥪🥪🥪'] }],
      ['bao', { zh: '這是果醬！', en: 'This is jam!' }]
    ], task: { kind: 'type', title: '✏️ The jar', ask: 'There is no word on the jar. What is in it? Write it on.', a: ['jam'], coins: 5 }, then: 'milk' },
    spoon: { bg: 'marshkitchen', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], look: { grandad: 'jellyhead' }, lines: [
      ['_', 'Dusty gets the spoon. There is no jelly left on the plate.'],
      ['_', 'So Dusty eats it off Grandad.', { look: { grandad: '' }, mood: { grandad: 'shocked' } }],
      ['dusty', 'It is not bad! It just needs salt.'],
      ['grandad', 'That is my hat you can taste.']
    ], go: 'milk' },

    milk: { bg: 'marshkitchen', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['_', 'After lunch, Dusty drinks all the milk in the house. Then Dusty drinks all the milk in the shop.'],
      ['_', 'So Grandad drives them to the BIG shops, in Melbourne.']
    ], go: 'shops' },
    shops: { trip: { map: 'mel', from: 'marsh', to: 'street', by: 'ute', who: ['grandad', 'dusty', 'bao', 'bf'], say: 'Off to the big shops!' }, bg: 'tramshops', cast: ['bf', 'bao', 'grandad', 'dusty'], lines: [
      ['grandad', 'We need a lot of milk. Can you get me a trolley, mate?'],
      ['dusty', 'A trolley? To get milk? Yes, sir!'],
      ['_', 'Dusty runs off. Dusty is gone for a long time.', { out: ['dusty'] }]
    ], task: { kind: 'readpick', title: '🛒 The big shops', ask: 'Why did Grandad drive to the big shops?', options: [{ e: '🥛', label: 'to get milk', ok: true, why: 'Yes! Dusty drank all the rest.' },
        { e: '🚋', label: 'to go on a tram', why: 'No. He wants a trolley, not a trip.' }, { e: '👒', label: 'to get a hat', why: 'He has a hat. It has had jelly on it, but he has one.' }] }, then: 'tram' },
    tram: { bg: 'tramstop', cast: ['bf', 'bao', 'grandad', 'dusty', 'trish'], lines: [
      ['_', 'Ding ding! A tram stops at the shops. Dusty hops off.', { hot: [385, 320], snd: 'ding', by: '', mood: { grandad: 'shocked', bao: 'shocked' } }],
      ['dusty', 'I got you a trolley! It is a BIG one!', { mood: 'laugh' }],
      ['grandad', 'That is a TRAM!', { mood: 'shocked' }],
      ['trish', 'Are you the man with no milk?'],
      ['_', 'Grandad goes to get a trolley. One of the wheels squeaks.', { look: { grandad: 'trolley' }, mood: { grandad: 'cross' } }],
      ['dusty', 'That is not a trolley! That is a SHOPPING CART!', { mood: 'laugh' }],
      ['bao', { zh: '這是電車！', en: 'And this is a tram!' }]
    ], ask: 'Now they have a trolley and a tram. What will you do?', choose: [
      { t: '🥛 Fill the tram with milk', go: 'milktram' },
      { t: '🔔 Ring the bell on the tram', go: 'belltram' }] },
    milktram: { way: 'fade', bg: 'trammilk', cast: ['bf', 'bao', 'grandad', 'dusty', 'trish'], look: { grandad: 'trolleypeas' }, lines: [
      ['_', 'They get all the milk in the shop. It all fits in the tram.'],
      ['trish', 'Who is going to pay for the milk\'s tickets?'],
      ['_', 'Grandad looks at his trolley. There is one bag of peas in it.', { mood: { grandad: 'shocked' } }],
      ['_', 'Then it is time to go home. All the milk goes in the ute.']
    ], go: 'thongs' },
    belltram: { way: 'fade', bg: 'tramfull', cast: ['bf', 'bao', 'grandad', 'dusty', 'trish'], look: { grandad: 'trolley' }, lines: [
      ['_', 'Ding ding! Everybody runs out of the shop. They all get on the tram.', { act: 'tramrun', hot: [385, 320], snd: 'ding' }],
      ['trish', 'But I am not going yet!', { mood: 'shocked' }],
      ['_', 'Now there is nobody in the shop. Grandad gets all the milk. He is very happy.', { mood: { grandad: 'laugh' } }],
      ['_', 'Then it is time to go home. All the milk goes in the ute.']
    ], go: 'thongs' },

    thongs: { trip: { map: 'mel', from: 'street', to: 'marsh', by: 'ute', who: ['grandad', 'dusty', 'bao', 'bf'], say: 'Home to Bacchus Marsh!' }, bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['grandad', 'We are off to the beach tomorrow. You will need your thongs, mate.'],
      ['dusty', 'My... my THONGS? At the BEACH?', { mood: 'shocked' }],
      ['grandad', 'Too right. The sand gets hot. I wear mine to the shops!'],
      ['_', 'Dusty goes red. Dusty goes inside. Dusty comes back out.', { out: ['dusty'] }],
      ['_', 'Dusty has undies on. They are on top of the jeans.', { in: ['dusty'], look: { dusty: 'undies' }, mood: { grandad: 'shocked', bf: 'laugh' } }],
      ['grandad', 'On your FEET, mate!', { mood: 'shocked' }],
      ['_', 'Dusty looks at the undies. Dusty looks at both feet.'],
      ['dusty', 'I do not think they will fit.', { mood: 'scared' }],
      ['_', 'Butterfly runs and gets Grandad\'s old thongs. Flip! Flop!', { look: { bf: 'flipflops' } }],
      ['dusty', 'Oh! Those are FLIP-FLOPS!', { mood: 'laugh' }],
      ['bao', { zh: '這是拖鞋！', en: 'These are thongs!' }],
      ['_', '包包 has seen where Dusty puts undies. So he puts a thong on his head.', { look: { bao: 'thonghead', bf: '' } }],
      ['bao', { zh: '是這樣嗎？', en: 'Like this?' }]
    ], task: { kind: 'build', zh: true, title: '🩴 Help 包包', ask: 'Tell 包包 where thongs go, in Chinese.', answer: '拖鞋 穿 在 腳 上', also: ['拖鞋 在 腳 上', '拖鞋 在 腳 上 穿', '拖鞋 腳 上 穿', '拖鞋 穿 腳 上', '在 腳 上 穿 拖鞋', '腳 上 穿 拖鞋', '穿 拖鞋 在 腳 上', '在 腳 上 拖鞋 穿', '腳 上 拖鞋 穿', '穿 在 腳 上 拖鞋', '穿 在 腳 上'], decoys: ['頭', '手'], say: '拖鞋穿在腳上！',
        odd: { '頭': 'He pats his head. "Yes! It is on my head!"', '手': 'He puts it on his hand. Now it is a very small bat.' } }, then: 'bin' },

    bin: { later: 'night', bg: 'marshroom', cast: ['grandad', 'dusty'], look: { dusty: 'clothes' }, dark: 'dusk', lines: [
      ['_', 'That night, Butterfly is in bed. Dusty is still up. Dusty has a LOT of clothes.'],
      ['dusty', 'Do you have a bin for my clothes?'],
      ['grandad', 'A BIN? For your CLOTHES?', { mood: 'shocked' }],
      ['dusty', 'Yep! At home, all my clothes are in a bin.', { mood: 'laugh' }],
      ['_', 'Grandad looks at Dusty. He thinks for a bit.'],
      ['grandad', 'I guess that is why you are Dusty.']
    ], go: 'binout' },
    binout: { bg: 'bingate', cast: ['grandad', 'dusty'], dark: 'dusk', lines: [
      ['_', 'They go out to the big bin by the gate. In go the socks. In go the shirts. In go the jeans.'],
      ['_', 'Grandad wants to help. So in goes his old banana skin.']
    ], go: 'banana' },
    banana: { way: 'fade', bg: 'binbanana', cast: ['grandad', 'dusty'], dark: 'dusk', lines: [
      ['dusty', 'Why is there a banana on my pants?', { mood: 'shocked' }],
      ['grandad', 'Where else would I put it?']
    ], go: 'dark' },

    dark: { later: 'late', bg: 'marshlamp', cast: ['bf', 'bmama', 'grandad', 'dusty'], lines: [
      ['_', 'Dusty gets up very early to feed the sheep. It is still dark. Grandad puts the outside light on. Pop! It goes out.', { hot: [300, 362], by: '', dim: true, snd: 'pop' }],
      ['grandad', 'Bother. Can you get me a torch, mate?', { dark: true }],
      ['dusty', 'A torch? Yes, sir! I will go and make one!'],
      ['_', 'Dusty is gone for a long time. Then there is a lot of light.', { out: ['dusty'] }],
      ['dusty', 'Here is your torch!', { in: ['dusty'], look: { dusty: 'firestick' }, dark: 'dusk', mood: { dusty: 'laugh', grandad: 'shocked', bf: 'shocked' } }],
      ['grandad', 'That is a STICK! It is on FIRE!', { mood: 'scared' }],
      ['_', 'Ama runs out with a bucket. SPLASH! She gets the fire. She gets Grandad, too.', { in: ['bmama'], look: { dusty: '', grandad: 'wet' }, dark: true, mood: { grandad: 'shocked' } }],
      { use: 'torch', goal: 'Find something that makes light.', hint: 'It was Grandad\'s.', ask: 'I cannot see a thing. But I can hear Grandad. Drip. Drip. Drip.', no: {
        phone: 'The phone lights up one wet eyebrow. It is not a happy eyebrow.',
        map: 'She holds up the map in the dark. It could be a map. It could be a sock.',
        casebook: 'She writes, "It is dark." She thinks she writes it. She cannot see.',
        riddles: '"What gets wetter and wetter?" says the card. "ME," says Grandad.',
        library: 'She has a book about the sun. It does not help.',
        tea: 'Grandad has had enough things to drink today.',
        sandwich: 'It is too dark to eat it. She bites the bag.',
        seed: 'Grandad is so wet that the seed starts to grow.',
        voice: 'She yells, "LIGHT!" The light does not come on.' } },
      ['_', 'Click! Now they can see. Grandad is standing in a very small lake.', { dark: false, look: { bf: 'torch', grandad: 'wet' } }],
      ['dusty', 'That is not a torch! That is a FLASHLIGHT!', { mood: 'laugh' }],
      ['bf', 'Dusty, where are all your clothes?'],
      ['dusty', 'In the bin! Grandad helped me!'],
      ['bf', 'In the BIN?', { mood: 'shocked' }],
      ['grandad', 'Yep. It is bin day.'],
      ['_', 'Then something goes BEEP. BEEP. BEEP.', { mood: { bf: 'scared' } }]
    ], go: 'truck' },

    truck: { bg: 'bintruck', cast: ['bf', 'bao', 'grandad', 'dusty'], sound: 'beep', lines: [
      ['_', 'It is the bin truck. A long arm comes out. It grabs the bin. Up, up, up!'],
      ['dusty', 'STOP! That truck has my PANTS!', { mood: 'shocked', auto: true }],
      ['grandad', 'But you put them in the bin!'],
      ['dusty', 'That is not a bin! That is a TRASH CAN!', { mood: 'shocked', auto: true }]
    ], ask: 'Quick! The bin is going up! What will you do?', choose: [
      { t: '🏃 Run and grab the bin', go: 'grab' },
      { t: '📱 Ring the number on Nev\'s card', go: 'nevstop' }] },
    grab: { bg: 'bintruck', cast: ['bf', 'bao', 'grandad', 'dusty'], lines: [
      ['_', 'Dusty grabs the bin. Grandad grabs Dusty. 包包 grabs Grandad.'],
      ['_', 'Up go all three of them. The driver looks out of his window.', { mood: { dusty: 'scared', grandad: 'scared', bao: 'scared' } }],
      ['_', 'He has seen a lot of rubbish. He has not seen any that waves.'],
      ['bf', { zh: '包包，快下來！', en: '包包, get down, quick!' }, { mood: 'shocked' }],
      ['_', 'He stops the arm. The bin tips over.']
    ], go: 'socks' },
    nevstop: { bg: 'icestreet', cast: ['bf', 'bao', 'grandad', 'dusty', 'nev'], sound: 'icecream', lines: [
      ['_', 'Ding-a-ling-a-ling! Nev\'s van comes round the corner. It stops in front of the bin truck.'],
      () => ['nev', isDone('ep10') ? 'Is it the lady with the fish heads? I have shut the window!' : 'Is it the man with the broccoli? I have shut the window!', { mood: 'scared' }],   // the last bad day he had
      ['bf', 'No! We just need to stop that truck!'],
      ['_', 'The driver of the bin truck gets out. He wants a cone with nuts. The bin tips over.']
    ], go: 'socks' },
    socks: { way: 'fade', bg: 'sockday', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['bao', { zh: '下襪子了！', en: 'It is raining socks!' }, { mood: 'laugh' }],
      ['bf', { zh: '我們要雨傘！', en: 'We need an umbrella!' }, { mood: 'laugh' }],
      ['_', 'There are socks in the apple tree. There is a sock on Grandad. A shirt lands on a sheep.', { look: { grandad: 'sockhead' } }],
      ['_', 'The shirt looks good on the sheep. Dusty lets the sheep keep it.', { look: { grandad: '' } }],
      ['bmama', 'Put the rest in this, darling.'],
      ['_', 'Ama gives Dusty a big black bag. Dusty goes round the back with it.', { look: { dusty: 'blackbag' } }],
      ['_', 'Then Dusty yells. It is a very long yell.', { out: ['dusty'] }],
      ['grandad', 'Was that English?', { mood: 'shocked' }],
      ['bf', 'So much for my day off.']
    ], task: { kind: 'readpick', title: '💬 What did Dusty say?', text: 'Hey! I need a flashlight for the restroom! Bruce is in there! And who put my jelly in the trash?',
      drag: 'What would Grandad call it? Drag his words onto Dusty\'s words. One word does not belong.', words: true, spare: 'trolley', pics: { flashlight: 'torch', restroom: 'toilet', jelly: 'jam', trash: 'bin' }, why: 'Grandad runs off to get a torch. He says sorry about the jam.' }, then: 'list' },
    list: { bg: 'sockday', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['_', 'Dusty comes back. Dusty sits down and writes a list.', { look: { dusty: '' } }]
    ], task: { kind: 'readpick', title: '📝 Dusty\'s list', text: 'Toilet. It is not a chair. Jam. It does not wobble. Trolley. It is not a TRAM. Thongs. They go on your FEET. Torch. It is NOT on fire. Bin. It is NOT for socks.',
      pics: { toilet: '🚽', jam: '🍓', trolley: '🛒', thongs: '🩴', torch: '🔦', bin: '🗑️' }, pull: true, why: 'Now Dusty can speak English in two ways!' }, then: 'last' },
    last: { bg: 'marsh', cast: ['bf', 'bao', 'bmama', 'grandad', 'dusty'], lines: [
      ['_', 'Then it is time for the beach. Dusty has thongs on. They are on Dusty\'s feet.', { look: { dusty: 'flipflops' } }],
      ['_', '{jellyend}'],
      ['dusty', 'G\'day, mate! I have been to the toilet, and I have a torch!'],
      ['dusty', { zh: '廁所在哪裡？', en: 'Where is the toilet?' }, { play: 'wheretoilet' }],
      ['bao', { zh: '你剛剛去過了！', en: 'You just went!' }, { mood: 'laugh' }],
      ['grandad', 'Good on ya! And where are your clothes?'],
      ['dusty', 'Do not worry. They are not in a bin. They are in a BAG.'],
      ['dusty', 'I put it by the gate.'],
      ['_', 'BEEP. BEEP. BEEP.', { mood: { bf: 'shocked', bao: 'shocked', grandad: 'shocked', dusty: 'shocked' } }]
    ], end: { coins: 30, text: 'What would YOU call it: a torch or a flashlight? Jam or jelly?' } }
  }
});
Object.assign(MY_LINES, { wheretoilet: { e: '🤠', at: 'Dusty\'s first Chinese', zh: '廁所在哪裡？', en: 'Where is the toilet?' } });
