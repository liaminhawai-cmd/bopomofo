/* Episode 1 — The Choc Shop Robber (Melbourne)
   Mostly English reading. One bit of Chinese at the end.
   Captions use digraph words and a few tricky words; keep lines short. */
EPISODES.push({
  id: 'ep1', title: 'The Choc Shop Robber', zh: '巧克力小偷', flag: '🇦🇺', cover: '🍫', color: '#f3d9c4',
  start: 'open',
  scenes: {
    open: { bg: 'shop', stock: true, cast: ['mack'], lines: [
      ['_', 'Mr Mack has a shop at the top of a hill.'],
      ['_', 'It is a choc shop. It has lots and lots of chocs.'],
      ['mack', 'Help! HELP! My chocs! They are all gone!', { bare: true, mood: 'shocked' }],
      ['_', 'Mr Mack loves his chocs more than his own kids. He has no kids.'],
      ['mack', 'The shelf is bare! Not one choc! Not one chip!', { mood: 'scared' }],
      ['_', 'Then a little voice yells from under the shelf.']
    ], go: 'cocoa' },

    cocoa: { bg: 'shop', bare: true, cast: ['mack', 'cocoa'], lines: [
      ['cocoa', 'Do not panic! I am CAPTAIN COCOA!', { mood: 'scared' }],
      ['_', 'Captain Cocoa is a choc bar. He has a cape. He thinks he is a hero.'],
      ['cocoa', 'I will catch the robber! I will... um...'],
      ['cocoa', 'I will hide back under the shelf. Bye!', { mood: 'scared' }],
      ['mack', 'Oh no. We need real help.'],
      ['_', 'Then something flaps in the window. Flap, flap, flap!', { in: ['bf'] }],
      ['bf', 'Hi! I am Butterfly. I can fly, and I can help!'],
      ['mack', 'A butterfly? Can you fly AND help?', { mood: 'shocked' }],
      ['bf', 'I can fly. I can speak English and Chinese. And I am VERY good at clues.'],
      ['mack', 'Then I will pay you for every clue. Put the clues in your bag.'],
      ['mack', 'And here is a piggy bank. The coins go in the slot.'],
      { give: 'wallet' },
      ['cocoa', 'And take my talking pen! Tap it, then tap a word. It reads the word out loud. It can read a line, too!'],
      ['cocoa', 'But look, it has a coin slot. It will not talk until you feed it!'],
      { give: 'pen' },
      ['mack', 'You will need my map, too. It is the only one I have. Do not let the dogs eat it.'],
      { give: 'map' },
      ['mack', 'Now look at this! The robber left a note.']
    ], go: 'note1' },

    note1: { bg: 'shop', bare: true, cast: ['mack', 'cocoa', 'bf'], lines: [],
      task: { kind: 'readpick', title: '📜 The robber\'s note',
        text: 'Ha ha! I got the chocs. Next I will get the cheese. Then I will get the dog. From, the Big Green Boss.', 
        ask: 'What will he get NEXT?', options: [{ e: '🧀', ok: true, why: 'Yes! The chocs are gone. The cheese is NEXT!' },
          { e: '🐕', why: 'It says THEN the dog. The dog can relax for a bit.' }, { e: '🍫', why: 'He got the chocs already. The shelf is very empty.' }] },
      then: 'hub' },

    hub: { bg: 'street', cast: ['bf'], lines: [
      ['bf', 'The cheese is next. But who is the Big Green Boss?'],
      ['_', 'A little voice comes from inside Butterfly\'s bag. It is Captain Cocoa. He is hiding in there now.'],
      { catch: 'Ask the dogs!', who: 'cocoa', ask: 'What did he say?', not: [['Pack the socks!', 'Butterfly packs some socks. "No! Not SOCKS!" says the bag.'], ['Catch the frogs!', 'Butterfly looks for a frog. "No! Not FROGS!" says the bag.']] },
      ['cocoa', 'Yes! Dogs know things!'],
      ['bf', 'Let\'s ask around town.']
    ], leads: { map: 'mel', ask: 'Who will you ask first?', need: 2, then: 'goCheese', thenT: 'The cheese shop', thenPin: 'cheese',
      list: [{ id: 'pip', pin: 'street', who: 'pip', t: 'Ask Detective Pip', go: 'pip' }, { id: 'granny', pin: 'park', who: 'granny', t: 'Ask Granny Smith', go: 'granny' }, { id: 'goldie', pin: 'pond', who: 'goldie', t: 'Ask Goldie', go: 'goldie' }] } },

    pip: { bg: 'street', cast: ['bf', 'pip'], lines: [
      ['_', 'Detective Pip is a sausage dog. He is long. He is VERY long.'],
      ['pip', 'Sniff sniff. I am on the case.'],
      ['pip', 'I found a footprint. It is big. It is green. It smells like... soup?'],
      ['bf', 'Green soup? Yuck.'],
      ['pip', 'Write it in my case book. Detectives must write it all down.']
    ], task: { kind: 'build', ask: 'Write Pip\'s clue in his case book.', answer: 'the robber is green', also: ['a robber is green'], odd: { red: 'Red? Then who left all that green paint?' }, decoys: ['red', 'a'], say: 'The robber is green.' }, then: 'pip2' },
    pip2: { bg: 'street', cast: ['bf', 'pip'], lines: [
      ['pip', 'Good. The robber is green. That is clue one.'],
      ['pip', 'Keep the case book. A detective must write down new words.'],
      ['pip', 'And every case needs a name. What will we call this one?'],
      { pick: 'caseName', e: '🕵️', ask: 'Name the case!', opts: ['The Case of the Missing Chocs', 'The Green Robber Case', 'The Big Choc Mess'] },
      ['pip', '"{caseName}." Good name. I will write it on the front.'],
      { give: 'casebook' },
      ['pip', 'Now I need a nap. Detective work is hard.'],
      ['_', 'Pip falls asleep. His head sleeps first. His bum sleeps a bit after.', { look: { pip: 'sleep' } }]
    ], back: true },

    granny: { bg: 'park', cast: ['bf', 'granny'], lines: [
      ['_', 'Granny Smith is a green apple. She sits on a bench and frowns at the ducks.'],
      ['granny', 'Hmph. A butterfly. What do you want?', { mood: 'cross' }],
      ['bf', 'Do you know the Big Green Boss?'],
      ['granny', 'I might. But first you must answer my riddle. Then I will tell you.']
    ], task: { kind: 'type', title: '🍏 Granny Smith\'s riddle', text: 'I am green. I am little and round. I live in a pod. I roll off your plate. What am I?', ask: 'Type the answer.', a: ['peas', 'pea', 'a pea', 'green peas', 'beans', 'bean', 'a bean', 'green beans', 'green bean', 'broad beans', 'broad bean', 'edamame'] }, then: 'granny2' },
    granny2: { bg: 'park', cast: ['bf', 'granny'], lines: [
      ['granny', 'Hmph. Not bad.'],
      ['granny', 'Something green has been in town. Something a bit like that, but bossy. With a stalk.'],
      ['granny', 'It went past me this morning with a big sack. It said "Mwa ha ha" a lot.'],
      ['bf', 'Thank you, Granny Smith!'],
      ['granny', 'Take my riddle book. Do one riddle a day. Do NOT skip to the end. Hmph.'],
      { give: 'riddles' },
      ['granny', 'Now go. The ducks need frowning at.']
    ], back: true },

    goldie: { bg: 'park', cast: ['bf', 'goldie'], lines: [
      ['_', 'Goldie is a golden retriever. She is the happiest dog in Melbourne.'],
      ['goldie', 'HI! HI! Hi Butterfly! Hi!', { mood: 'laugh' }]
    ], task: { kind: 'reply', who: 'goldie', line: 'I saw a big green man! He had a sack! Do you want to play fetch?',
      options: [{ t: 'Yes! But first, where did the green man go?', ok: true, back: 'Oh! I know that! I can tell you!' },
        { t: 'Was it Mr Mack?', back: 'No! Mr Mack is not green. This man was VERY green.' },
        { t: 'Yes! Let\'s play fetch all day!', back: 'Yay! But the green man will get away. Do you want to ask me where he went?' }] },
      then: 'goldie2' },
    goldie2: { bg: 'park', cast: ['bf', 'goldie'], lines: [
      ['goldie', 'He went to the CHEESE SHOP!'],
      ['bf', 'How do you know?'],
      ['goldie', 'I followed him! He dropped some cheese! I ate the clue!'],
      ['bf', 'Thank you, Goldie!'],
      ['goldie', 'You are welcome! I love you! I love sticks! Bye!', { mood: 'laugh' }]
    ], back: true },

    goCheese: { bg: 'street', cast: ['bf', 'cocoa'], lines: [
      ['bf', 'The robber is green. And he wants the cheese. He must be at the cheese shop! Let\'s go!'],
      ['cocoa', 'Then we must rush! How will we get there?']
    ], ask: 'How will you get to the cheese shop?', choose: [
      { t: '🦋 Fly there with Captain Cocoa', go: 'fly' },
      { t: '🚕 Hop in Gaz\'s taxi', go: 'taxi' }] },
    fly: { way: 'up', bg: 'sky', cast: ['bf', 'cocoa'], lines: [
      ['_', 'Butterfly flaps up high. Captain Cocoa hangs on to her feet.'],
      ['cocoa', 'This is fine. This is FINE. I am a hero. Heroes fly.', { mood: 'scared' }],
      ['_', 'But the sun is hot. It is very, very hot.'],
      ['cocoa', 'Um. Butterfly? I am getting a bit... drippy.'],
      ['_', 'Drip, drip, drip! Captain Cocoa lands in the cheese shop as a puddle.', { look: { cocoa: 'puddle' } }],
      ['cocoa', 'I am fine! Put me in the fridge for a bit!']
    ], go: 'shop2' },
    taxi: { bg: 'taxi', cast: ['bf', 'cocoa', 'gaz'], ride: { car: 'taxi', road: 'town', seats: ['gaz', null, 'cocoa', 'bf'], parked: true }, lines: [
      ['gaz', 'G\'day! Where to?'],
      ['bf', 'The cheese shop, please! Quick!'],
      ['gaz', 'No worries!', { go: 'go' }],
      ['_', 'Gaz drives very fast. Gaz drives on the footpath.', { go: 'fast' }],
      ['cocoa', 'Is that a CAR WASH?', { mood: 'shocked' }],
      ['gaz', 'No worries!', { go: 'wash' }],
      ['cocoa', 'MANY WORRIES!', { mood: 'scared' }],
      ['_', 'They get there in one minute. They are very clean.', { go: 'stop' }]
    ], go: 'shop2' },

    shop2: { at: ['mel', 'cheese'], bg: 'cheese', cast: ['bf', 'cocoa', 'baron'], look: { baron: 'sack' }, lines: [
      ['_', 'There is a man in the cheese shop. He has a big sack of cheese.', { hot: 'baron', how: 'unmask', snd: 'swish' }],
      ['baron', 'Mwa ha ha! I am BARON VON BROCCOLI!', { look: { baron: '' } }],
      ['_', 'He is not a man. He is a big broccoli with a monocle on his eye.'],
      ['baron', 'I will turn every choc in the land into BROCCOLI! And the cheese! And the DOGS!', { mood: 'laugh' }],
      ['cocoa', 'Not the chocs! Not ME!', { mood: 'scared' }],
      ['_', 'Captain Cocoa faints.', { hot: 'cocoa', how: 'shake', snd: 'swish', look: { cocoa: 'faint' } }],
      ['bf', 'Stop right there, Baron!', { mood: 'cross' }],
      ['baron', 'Never! I have a plane to catch!', { mood: 'cross' }],
      ['_', 'The Baron runs. He drops a bag tag on the floor.', { out: ['baron'], look: { cocoa: '' } }]
    ], go: 'tag' },

    tag: { bg: 'cheese', cast: ['bf', 'cocoa'], lines: [],
      task: { kind: 'readpick', title: '🏷️ The bag tag', text: 'Baron von Broccoli. Fly to Taipei, Taiwan. Seat 7B. Pack: a net, green paint, and ten socks.', pics: { fly: '✈️', seat: '💺', net: '🥅', paint: '🎨', socks: '🧦' }, pull: true, why: 'So that is what is in his bag!' },
      then: 'tag2' },
    tag2: { bg: 'cheese', cast: ['bf', 'cocoa'], lines: [
      ['bf', 'A net, green paint and ten socks. Why ten socks?'],
      ['cocoa', '(waking up) Maybe he has ten feet.'],
      ['bf', 'And look! There is Chinese on the back of the tag.'],
      ['bf', 'I have 外公\'s old translator. It knows every word. It does not know what year it is.'],
      { give: 'trans' },
      ['cocoa', 'It has a coin slot, too! Does nothing work for free?']
    ], task: { kind: 'zyread', c: '小', ask: 'The tag says 小心 (be careful). How do you say 小? Write it in ㄅㄆㄇ.' }, then: 'call' },

    call: { bg: 'cheese', cast: ['bf', 'cocoa'], lines: [
      ['bf', 'He is going to Taiwan! That is where my 外婆 lives!', { mood: 'shocked' }],
      ['_', 'There is a phone in the cheese shop. Butterfly rings 外婆.', { call: 'ama', dial: true }],
      ['ama', { hok: 'jiapa', en: 'Have you eaten yet?' }],
      ['bf', '外婆 always says that first.'],
      ['ama', { zh: '你什麼時候要來？', en: 'When are you coming?' }]
    ], task: { kind: 'reply', who: 'ama', line: { zh: '你什麼時候要來？' }, title: '💬 Answer 外婆',
      options: [{ zh: '我明天來！', ok: true, back: '太好了！', why: '我明天來 means "I am coming tomorrow!" 外婆 says, "Great!"' },
        { zh: '我很好！', back: '很好，可是你什麼時候要來？', why: '我很好 means "I am very well!" But 外婆 asked WHEN you are coming.' },
        { zh: '我不吃。', back: '不吃？你太瘦了！', why: '我不吃 means "I won\'t eat." Never say that to 外婆.' }] },
      then: 'pack' },
    pack: { bg: 'airport', cast: ['bf', 'cocoa'], lines: [
      { map: 'mel', to: 'airport', ask: 'We must catch the Baron. Quick, to the airport!' },
      ['_', 'Ring, ring! It is the phone on the airport wall. It is 外婆 again. No one knows how she does it.', { call: 'ama' }],
      ['ama', { hok: 'kinlai' }],
      ['ama', { zh: '來吃飯！', en: 'Come and eat!' }],
      ['bf', 'The plane has gone, and the Baron is on it! I must get the next one! Captain Cocoa, you go back and look after the shop.', { call: '' }],
      ['cocoa', 'Yes! I will guard it with my life! From under the shelf!'],
      ['cocoa', 'But what if a robber comes? I need an alarm. A LOUD one.', { mood: 'scared' }],
      { record: 'alarm', who: 'cocoa', ask: 'Will you be my alarm? Read this in a big, loud voice!' },
      ['cocoa', 'Perfect. I am scared already.', { ifMine: 'alarm', mood: 'scared' }],
      ['cocoa', 'Take my library books. It is a long way. You will need something to read.'],
      { give: 'library' },
      ['_', 'Butterfly gets some things at the airport shop. She gets socks, a toothbrush and a snack for the trip.'],
      ['bf', 'Next stop: Taiwan! 台灣，我來了！'],
    ], end: { coins: 20, text: 'The Baron is off to Taiwan. So is Butterfly.' } }
  }
});
