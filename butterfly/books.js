/* ============================================================================
   The Library: short phonics readers, English and Chinese.
   Each book: a few pages (picture + one sentence), then a couple of questions.
   English books each lean on one spelling pattern (focus). Chinese books use
   only basic characters; ㄅㄆㄇ shows beside every character.
   Question shapes:
     { ask, options: [{ e, label?, ok?, why? }] }   — tap the right one
     { ask, type: ['answer', ...] }                  — type the word
   ========================================================================== */
window.BOOKS = [
  { id: 'b-sh', lang: 'en', focus: 'sh', title: 'Fish on a Dish', cover: '🐟', pages: [
    { pic: '🐟⛵', t: 'A fish is on a ship.' },
    { pic: '🐟✨', t: 'The fish has a wish.' },
    { pic: '🐟💦', t: 'Swish! The fish jumps up.' },
    { pic: '🐟🍽️', t: 'Splash! It lands on a dish.' },
    { pic: '🤫🐈', t: 'Shh! Do not tell the cat.' }],
    quiz: [{ ask: 'Where did the fish land?', options: [{ e: '🍽️', ok: true }, { e: '⛵', why: 'The fish was on the ship at the start. Where did it land?' }, { e: '🐈', why: 'Shh! Not on the cat.' }] },
           { ask: 'Do not tell the...', type: ['cat'] }] },

  { id: 'b-ch', lang: 'en', focus: 'ch', title: 'Chip the Chick', cover: '🐥', pages: [
    { pic: '🐥', t: 'Chip is a chick.' },
    { pic: '🐥🍟', t: 'Chip has chips for lunch.' },
    { pic: '😋', t: 'Munch, munch, chomp, chomp.' },
    { pic: '🐥🪑', t: 'Then Chip sits on a bench.' },
    { pic: '💤', t: 'Chip has a nap. Much munching is hard work.' }],
    quiz: [{ ask: 'What did Chip have for lunch?', options: [{ e: '🍟', ok: true }, { e: '🧀', why: 'Not cheese. Read page 2 again.' }, { e: '🍎', why: 'Not an apple. Read page 2 again.' }] },
           { ask: 'Chip sat on a b...', type: ['bench'] }] },

  { id: 'b-th', lang: 'en', focus: 'th', title: 'Seth and the Moth', cover: '🦋', pages: [
    { pic: '🧒', t: 'This is Seth. Seth is thin.' },
    { pic: '🦋🧒', t: 'A moth lands on his cloth hat.' },
    { pic: '🛁', t: 'Seth gets in the bath.' },
    { pic: '🛁🦋', t: 'The moth gets in the bath with him!' },
    { pic: '😄', t: 'Seth and the moth think that is fun.' }],
    quiz: [{ ask: 'What landed on Seth\'s hat?', options: [{ e: '🦋', ok: true }, { e: '🐟', why: 'No fish in this book.' }, { e: '🐕', why: 'No dog in this book.' }] },
           { ask: 'Seth is not fat. Seth is...', type: ['thin'] }] },

  { id: 'b-ck', lang: 'en', focus: 'ck', title: 'Jack and the Duck', cover: '🦆', pages: [
    { pic: '🧦', t: 'Jack has a red sock.' },
    { pic: '🦆🧦', t: 'A duck pecks at the sock.' },
    { pic: '🦆', t: 'Quack! Quack!' },
    { pic: '🦆💨', t: 'The duck runs off with the sock.' },
    { pic: '🦶', t: 'Now Jack is stuck with one sock.' }],
    quiz: [{ ask: 'What did the duck take?', options: [{ e: '🧦', ok: true }, { e: '🔒', why: 'A lock? No. Read page 4.' }, { e: '📦', why: 'A box? No. Read page 4.' }] },
           { ask: 'What says "quack"?', type: ['duck', 'a duck', 'the duck'] }] },

  { id: 'b-ng', lang: 'en', focus: 'ng', title: 'The King Can Sing', cover: '👑', pages: [
    { pic: '👑🎵', t: 'The king can sing.' },
    { pic: '🎶', t: 'He sings a long, long song.' },
    { pic: '🔔', t: 'Ding dong! The bell rings.' },
    { pic: '👑🛝', t: 'The king sings on a swing.' },
    { pic: '💥', t: 'Bang! He falls off the swing. He still sings.' }],
    quiz: [{ ask: 'What did the king fall off?', options: [{ e: '🛝', label: 'swing', ok: true }, { e: '🛏️', why: 'Not a bed. Read page 5.' }, { e: '🐴', why: 'Not a horse. Read page 5.' }] },
           { ask: 'The king can...', type: ['sing'] }] },

  { id: 'b-ee', lang: 'en', focus: 'ee', title: 'Sheep in a Jeep', cover: '🐑', pages: [
    { pic: '🐑🐑🐑', t: 'Three sheep get in a jeep.' },
    { pic: '🚙', t: 'Beep beep! Off they go.' },
    { pic: '⛰️', t: 'The jeep goes up a steep hill.' },
    { pic: '🐑💤', t: 'The sheep need to sleep.' },
    { pic: '🚙💤', t: 'Zzz. The jeep has a sleep too.' }],
    quiz: [{ ask: 'How many sheep?', options: [{ e: '1️⃣', why: 'Read page 1 again.' }, { e: '3️⃣', ok: true }, { e: '5️⃣', why: 'Read page 1 again.' }] },
           { ask: 'The sheep got in a...', type: ['jeep'] }] },

  { id: 'b-oo', lang: 'en', focus: 'oo', title: 'Food for the Moon', cover: '🌙', pages: [
    { pic: '👩‍🍳🥄', t: 'A cook has a big spoon.' },
    { pic: '🍲', t: 'She cooks food for the moon.' },
    { pic: '🚀', t: 'Zoom! Up goes the food.' },
    { pic: '🌙😋', t: 'The moon eats it all up. Soon it is full.' },
    { pic: '🌕', t: 'That is why the moon is round.' }],
    quiz: [{ ask: 'What did the cook have?', options: [{ e: '🥄', ok: true }, { e: '🧹', why: 'A broom? No. Read page 1.' }, { e: '🥾', why: 'A boot? No. Read page 1.' }] },
           { ask: 'Who ate the food?', options: [{ e: '🌙', ok: true }, { e: '👩‍🍳', why: 'The cook made it. Who ate it?' }, { e: '🐕', why: 'No dog in this book.' }] }] },

  { id: 'b-ai', lang: 'en', focus: 'ai', title: 'Snail in the Rain', cover: '🐌', pages: [
    { pic: '🐌🌧️', t: 'A snail is out in the rain.' },
    { pic: '🐌🪣', t: 'It has a pail on its tail.' },
    { pic: '🪣💧', t: 'The rain fills up the pail.' },
    { pic: '🐌⛵', t: 'The snail sails in the pail.' },
    { pic: '🐌🚂', t: 'Then the snail gets on a train. It is late.' }],
    quiz: [{ ask: 'What did the snail get on at the end?', options: [{ e: '🚂', ok: true }, { e: '⛵', why: 'It sailed, but at the END it got on...?' }, { e: '🚕', why: 'Not a taxi. Read the last page.' }] },
           { ask: 'It is wet. It is the...', type: ['rain'] }] },

  { id: 'b-oa', lang: 'en', focus: 'oa', title: 'The Goat in a Coat', cover: '🐐', pages: [
    { pic: '🐐🧥', t: 'A goat has a coat.' },
    { pic: '🐐🚤', t: 'The goat gets in a boat.' },
    { pic: '🚤🌊', t: 'The boat floats on the sea.' },
    { pic: '🐐🍞', t: 'The goat eats toast in the boat.' },
    { pic: '🐐😋', t: 'Then the goat eats the coat!' }],
    quiz: [{ ask: 'What did the goat eat first?', options: [{ e: '🍞', ok: true }, { e: '🧥', why: 'The coat was last! What was first?' }, { e: '🐟', why: 'No fish. Read page 4.' }] },
           { ask: 'What did the goat eat at the end?', options: [{ e: '🧥', ok: true }, { e: '🍞', why: 'The toast was first. What was at the end?' }, { e: '🚤', why: 'Not the boat! Read the last page.' }] }] },

  { id: 'b-ar', lang: 'en', focus: 'ar', title: 'A Shark in the Park', cover: '🦈', pages: [
    { pic: '🦈🌳', t: 'A shark is in the park.' },
    { pic: '🌑', t: 'It is dark.' },
    { pic: '🐕💬', t: 'A dog barks at the shark. Bark! Bark!' },
    { pic: '🦈🚗', t: 'The shark gets in a car.' },
    { pic: '🚗💨', t: 'It drives far, far away. Sharks are bad at parks.' }],
    quiz: [{ ask: 'Who barked?', options: [{ e: '🐕', ok: true }, { e: '🦈', why: 'Sharks do not bark! Read page 3.' }, { e: '🐈', why: 'No cat in this book.' }] },
           { ask: 'It is not light. It is...', type: ['dark'] }] },

  /* ---------- Chinese ---------- */
  { id: 'z-fish', lang: 'zh', title: '大魚小魚', en: 'Big Fish, Little Fish', cover: '🐟', pages: [
    { pic: '🐋', t: '大魚在水裡。' },
    { pic: '🐟', t: '小魚也在水裡。' },
    { pic: '🐋😮', t: '大魚說：「我要吃你！」' },
    { pic: '🐟💨', t: '小魚快快走了。' },
    { pic: '🐋😢', t: '大魚沒有吃到。' }],
    quiz: [{ ask: 'What did the big fish want to do?', options: [{ e: '😋', label: 'eat', ok: true }, { e: '😴', label: 'sleep', why: '我要吃你 — I want to EAT you.' }, { e: '🎵', label: 'sing', why: '我要吃你 — I want to EAT you.' }] },
           { ask: 'Did the big fish eat the little fish?', options: [{ e: '👍', label: 'yes', why: '沒有吃到 — it did NOT get to eat it.' }, { e: '👎', label: 'no', ok: true }] }] },

  { id: 'z-cat', lang: 'zh', title: '我的貓', en: 'My Cat', cover: '🐈', pages: [
    { pic: '🐈', t: '我有一隻貓。' },
    { pic: '🐈‍⬛', t: '我的貓是黑色的。' },
    { pic: '🚪💤', t: '牠喜歡在門口睡覺。' },
    { pic: '☀️🐟', t: '早上，牠吃魚。' },
    { pic: '🌙', t: '晚上，牠看月亮。' }],
    quiz: [{ ask: 'What colour is the cat?', options: [{ e: '⬛', label: 'black', ok: true }, { e: '⬜', label: 'white', why: '黑色 is black. 白色 is white.' }, { e: '🟧', label: 'orange', why: 'Read page 2: 黑色.' }] },
           { ask: 'When does the cat eat fish?', options: [{ e: '☀️', label: 'morning', ok: true }, { e: '🌙', label: 'night', why: '晚上 (night) it looks at the moon. 早上 (morning) it eats fish.' }] }] },

  { id: 'z-rain', lang: 'zh', title: '下雨了', en: 'It\'s Raining', cover: '🌧️', pages: [
    { pic: '☁️☁️', t: '天上有很多雲。' },
    { pic: '🌧️', t: '下雨了！' },
    { pic: '🐕😠', t: '小狗不喜歡雨。' },
    { pic: '🐦😠', t: '小鳥也不喜歡雨。' },
    { pic: '🧒😄', t: '我喜歡雨！我在雨中跑。' }],
    quiz: [{ ask: 'Who LIKES the rain?', options: [{ e: '🧒', ok: true }, { e: '🐕', why: '小狗不喜歡雨 — the little dog does NOT like rain.' }, { e: '🐦', why: '小鳥也不喜歡 — the bird does not like it either.' }] }] },

  { id: 'z-flower', lang: 'zh', title: '紅花黃花', en: 'Red Flowers, Yellow Flowers', cover: '🌺', pages: [
    { pic: '⛰️🌸', t: '山上有花。' },
    { pic: '🌹🌻', t: '有紅花，也有黃花。' },
    { pic: '👩🌹', t: '媽媽喜歡紅花。' },
    { pic: '👨🌻', t: '爸爸喜歡黃花。' },
    { pic: '🧒😋', t: '我喜歡吃花！' }],
    quiz: [{ ask: 'Which flowers does Mum like?', options: [{ e: '🌹', label: 'red', ok: true }, { e: '🌻', label: 'yellow', why: '媽媽喜歡紅花 — red. Dad likes yellow.' }] },
           { ask: 'What does "I" like to do with flowers?', options: [{ e: '😋', label: 'eat them', ok: true }, { e: '👃', label: 'smell them', why: '我喜歡吃花 — I like to EAT flowers! Silly.' }, { e: '🎨', label: 'paint them', why: 'Read the last page: 吃.' }] }] },

  { id: 'z-bird', lang: 'zh', title: '一二三', en: 'One, Two, Three', cover: '🐦', pages: [
    { pic: '🌳🐦', t: '一隻鳥在樹上。' },
    { pic: '🌳🐦🐦', t: '兩隻鳥在樹上。' },
    { pic: '🌳🐦🐦🐦', t: '三隻鳥在樹上。' },
    { pic: '🐈', t: '一隻貓來了！' },
    { pic: '💨', t: '鳥都飛走了。' }],
    quiz: [{ ask: 'Who came?', options: [{ e: '🐈', ok: true }, { e: '🐕', why: '貓 is cat. 狗 is dog.' }, { e: '🐟', why: '貓 is cat. 魚 is fish.' }] },
           { ask: 'What did the birds do?', options: [{ e: '💨', label: 'flew away', ok: true }, { e: '💤', label: 'slept', why: '飛走了 — flew away.' }, { e: '🎵', label: 'sang', why: '飛走了 — flew away.' }] }] },

  { id: 'z-ama', lang: 'zh', title: '外婆的家', en: 'Waipo\'s House', cover: '🏡', pages: [
    { pic: '⛰️🏡', t: '外婆的家在山下。' },
    { pic: '🐕', t: '家裡有一隻狗。' },
    { pic: '🐕‍🦺', t: '狗的名字是小黑。' },
    { pic: '🐕🥟', t: '小黑喜歡吃包子。' },
    { pic: '👵🏻☝️', t: '外婆說：「小黑，不可以！」' }],
    quiz: [{ ask: 'What is the dog\'s name?', options: [{ e: '', label: '小黑', ok: true }, { e: '', label: '小白', why: 'Read page 3 again: 小黑.' }, { e: '', label: '小花', why: 'Read page 3 again: 小黑.' }] },
           { ask: 'Where is Waipo\'s house?', options: [{ e: '⛰️', label: 'below a mountain', ok: true }, { e: '🌊', label: 'by the sea', why: '山下 — at the bottom of the mountain.' }, { e: '🏙️', label: 'in the city', why: '山下 — at the bottom of the mountain.' }] }] }
];
Object.assign(ZY_EXTRA, { '牠': 'ㄊㄚ', '都': 'ㄉㄡ', '到': 'ㄉㄠˋ', '亮': 'ㄌㄧㄤˋ', '兩': 'ㄌㄧㄤˇ' });

/* ---------- More books ---------- */
BOOKS.push(
  { id: 'b-wh', lang: 'en', focus: 'wh', title: 'Which Way, Whale?', cover: '🐋', pages: [
    { pic: '🐋', t: 'A whale is in the sea.' },
    { pic: '🐋❓', t: 'Which way is the ship? asks the whale.' },
    { pic: '🐋💨', t: 'Whoosh! The whale swims fast.' },
    { pic: '🐋🚢', t: 'When it gets to the ship, it stops.' },
    { pic: '🐋💋🚢', t: 'The whale gives the ship a big wet kiss. Yuck!' }],
    quiz: [{ ask: 'What did the whale kiss?', options: [{ e: '🚢', ok: true }, { e: '🐟', why: 'Not a fish. Read the last page.' }, { e: '🏝️', why: 'Not an island. Read the last page.' }] },
           { ask: 'What did the whale say? "___ way is the ship?"', type: ['which'] }] },

  { id: 'b-ay', lang: 'en', focus: 'ay', title: 'Play Day', cover: '🌾', pages: [
    { pic: '☀️', t: 'Today is play day.' },
    { pic: '🧒🧒🌾', t: 'Kay and Jay play in the hay.' },
    { pic: '🐕', t: 'May I play? says a stray dog.' },
    { pic: '👍', t: 'Yes, you may!' },
    { pic: '🧒🐕🧒', t: 'They play all day. The dog stays.' }],
    quiz: [{ ask: 'Where do Kay and Jay play?', options: [{ e: '🌾', label: 'hay', ok: true }, { e: '🏖️', label: 'sand', why: 'Read page 2: in the hay.' }, { e: '🏫', label: 'school', why: 'Read page 2: in the hay.' }] },
           { ask: 'They play all...', type: ['day'] }] },

  { id: 'b-ow', lang: 'en', focus: 'ow', title: 'The Cow and the Owl', cover: '🦉', pages: [
    { pic: '🐄🏘️', t: 'A cow is in town.' },
    { pic: '🦉🐄', t: 'Now an owl lands on the cow.' },
    { pic: '🐄😮', t: 'Wow! says the cow.' },
    { pic: '🦉', t: 'How now? says the owl.' },
    { pic: '🐄🦉👑', t: 'The cow and the owl go to see the clown. The end.' }],
    quiz: [{ ask: 'What landed on the cow?', options: [{ e: '🦉', ok: true }, { e: '🐦', why: 'Not just any bird. Read page 2.' }, { e: '🐝', why: 'Not a bee. Read page 2.' }] },
           { ask: '"Wow!" says the...', type: ['cow'] }] },

  { id: 'b-ir', lang: 'en', focus: 'er ir ur', title: 'The Bird\'s Purple Shirt', cover: '🐦', pages: [
    { pic: '🐦👕', t: 'A bird has a purple shirt.' },
    { pic: '🐦💜', t: 'It is her best shirt.' },
    { pic: '🐦🌀', t: 'She does a twirl. And another twirl.' },
    { pic: '🐦🟫', t: 'Oops! She gets dirt on her shirt.' },
    { pic: '🐦😊', t: 'Now it is purple and brown. She still likes it.' }],
    quiz: [{ ask: 'What colour was the shirt at first?', options: [{ e: '🟪', ok: true }, { e: '🟥', why: 'Read page 1: purple.' }, { e: '🟩', why: 'Read page 1: purple.' }] },
           { ask: 'What got on the shirt?', options: [{ e: '🟫', label: 'dirt', ok: true }, { e: '💧', label: 'water', why: 'Read page 4.' }, { e: '🍓', label: 'jam', why: 'Read page 4.' }] }] },

  { id: 'b-igh', lang: 'en', focus: 'igh', title: 'A Fright in the Night', cover: '🌃', pages: [
    { pic: '🌃', t: 'It is night. I switch on my light.' },
    { pic: '👻❓', t: 'Is that a ghost? I get a fright!' },
    { pic: '🐕', t: 'No. It is my dog. His name is Bright.' },
    { pic: '🐕🧦', t: 'Bright has my sock. He holds it tight.' },
    { pic: '😴', t: 'Good night, Bright. You can keep the sock.' }],
    quiz: [{ ask: 'Who was it?', options: [{ e: '🐕', ok: true }, { e: '👻', why: 'It was not a ghost. Read page 3.' }, { e: '🦇', why: 'Not a bat. Read page 3.' }] },
           { ask: 'It is not day. It is...', type: ['night'] }] },

  { id: 'b-ea', lang: 'en', focus: 'ea', title: 'Tea at the Beach', cover: '🦭', pages: [
    { pic: '👩🍵', t: 'Jean has a cup of tea.' },
    { pic: '🏖️', t: 'She sits on a seat at the beach.' },
    { pic: '🦭', t: 'A seal pops up out of the sea.' },
    { pic: '🦭🍵', t: 'The seal wants tea too!' },
    { pic: '👩🦭', t: 'Jean and the seal have tea and eat peas. A neat meal.' }],
    quiz: [{ ask: 'Who popped up?', options: [{ e: '🦭', ok: true }, { e: '🐟', why: 'Not a fish. Read page 3.' }, { e: '🦀', why: 'Not a crab. Read page 3.' }] },
           { ask: 'Jean has a cup of...', type: ['tea'] }] },

  { id: 'b-oy', lang: 'en', focus: 'oi oy', title: 'Roy\'s Noisy Toy', cover: '🤖', pages: [
    { pic: '👦🤖', t: 'Roy has a toy.' },
    { pic: '🤖🔊', t: 'It makes a lot of noise.' },
    { pic: '🤖⬆️', t: 'Boing! Boing! The toy jumps.' },
    { pic: '🤖🟫', t: 'It jumps into the soil.' },
    { pic: '👦😄', t: 'Now Roy has a muddy toy. He is full of joy.' }],
    quiz: [{ ask: 'What does the toy do?', options: [{ e: '⬆️', label: 'jumps', ok: true }, { e: '💤', label: 'sleeps', why: 'Boing! Read page 3.' }, { e: '😋', label: 'eats', why: 'Boing! Read page 3.' }] },
           { ask: 'Roy has a...', type: ['toy'] }] },

  { id: 'b-qu', lang: 'en', focus: 'qu x', title: 'The Queen\'s Box', cover: '👑', pages: [
    { pic: '👑📦', t: 'The queen has a big box.' },
    { pic: '📦🦊', t: 'In the box is a fox.' },
    { pic: '🦊💨', t: 'The fox is quick. It jumps out!' },
    { pic: '👑😱', t: 'The queen has to quit her tea and run.' },
    { pic: '🦊🍵', t: 'Now the fox has the tea. And six cakes.' }],
    quiz: [{ ask: 'What was in the box?', options: [{ e: '🦊', ok: true }, { e: '🦆', why: 'Not a duck. Read page 2.' }, { e: '🐈', why: 'Not a cat. Read page 2.' }] },
           { ask: 'The fox is very...', type: ['quick', 'fast'] }] },

  { id: 'b-cocoa', lang: 'en', focus: 'mix', title: 'Captain Cocoa Gets a Hat', cover: '🍫', pages: [
    { pic: '🍫☀️', t: 'Captain Cocoa is hot. He is melting.' },
    { pic: '🍫🎩', t: 'He needs a hat. He gets a big black hat.' },
    { pic: '🍫🍒', t: 'It has a cherry on top.' },
    { pic: '🍫😎', t: 'Now Cocoa is cool. He is not melting.' },
    { pic: '🐦🍒', t: 'Then a bird eats the cherry. Cocoa is sad. But he is still cool.' }],
    quiz: [{ ask: 'What was on top of the hat?', options: [{ e: '🍒', ok: true }, { e: '🍓', why: 'Not a strawberry. Read page 3.' }, { e: '🍌', why: 'Not a banana. Read page 3.' }] },
           { ask: 'Who ate it?', options: [{ e: '🐦', ok: true }, { e: '🍫', why: 'Cocoa did not eat it. Read the last page.' }, { e: '🐕', why: 'No dog. Read the last page.' }] }] },

  { id: 'b-bao', lang: 'en', focus: 'mix', title: 'Bao Bao at the Beach', cover: '🥟', pages: [
    { pic: '🥟🏖️', t: 'Bao Bao is at the beach.' },
    { pic: '🦀', t: 'He sees a crab.' },
    { pic: '🦀🥟', t: 'The crab pinches his toe.' },
    { pic: '🥟😫', t: 'Ouch! yells Bao Bao. Steam comes out of his top.' },
    { pic: '🥟🦀', t: 'Then the crab says sorry. Now they are best friends.' }],
    quiz: [{ ask: 'What pinched Bao Bao?', options: [{ e: '🦀', ok: true }, { e: '🐟', why: 'Read page 3.' }, { e: '🐦', why: 'Read page 3.' }] },
           { ask: 'What did Bao Bao yell?', type: ['ouch'] }] },

  /* ---------- More Chinese ---------- */
  { id: 'z-home', lang: 'zh', title: '我的家', en: 'My Family', cover: '👨‍👩‍👧‍👦', pages: [
    { pic: '🏠', t: '我家有五個人。' },
    { pic: '👨👩', t: '有爸爸、媽媽，' },
    { pic: '👦🧒👧', t: '還有哥哥、我和妹妹。' },
    { pic: '👦➕👧➖', t: '哥哥很大，妹妹很小。' },
    { pic: '🐟😋', t: '我們都喜歡吃魚。' }],
    quiz: [{ ask: 'How many people are in the family?', options: [{ e: '5️⃣', ok: true }, { e: '3️⃣', why: '五個人 — five people.' }, { e: '4️⃣', why: '五個人 — five people.' }] },
           { ask: 'Who is little?', options: [{ e: '👧', label: 'little sister', ok: true }, { e: '👦', label: 'big brother', why: '哥哥很大 — big brother is big.' }, { e: '👨', label: 'Dad', why: '妹妹很小 — little sister is little.' }] }] },

  { id: 'z-cow', lang: 'zh', title: '小牛', en: 'The Little Cow', cover: '🐮', pages: [
    { pic: '🐮🌾', t: '小牛在田裡。' },
    { pic: '🐮🌿', t: '小牛想吃草。' },
    { pic: '⛰️🌿', t: '草在山上。' },
    { pic: '🐮⛰️', t: '小牛走上山。' },
    { pic: '🐮😋', t: '小牛吃了很多草，好飽！' }],
    quiz: [{ ask: 'What does the little cow want to eat?', options: [{ e: '🌿', label: 'grass', ok: true }, { e: '🐟', label: 'fish', why: '想吃草 — wants to eat grass.' }, { e: '🍚', label: 'rice', why: '想吃草 — wants to eat grass.' }] },
           { ask: 'Where was the grass?', options: [{ e: '⛰️', label: 'on the mountain', ok: true }, { e: '🌊', label: 'in the sea', why: '草在山上 — on the mountain.' }] }] },

  { id: 'z-sun', lang: 'zh', title: '早安，晚安', en: 'Good Morning, Good Night', cover: '🌅', pages: [
    { pic: '🌅', t: '早上，日出來了。' },
    { pic: '🧒☀️', t: '我說：「早安！」' },
    { pic: '🌙', t: '晚上，月亮出來了。' },
    { pic: '🧒🌙', t: '我說：「晚安！」' },
    { pic: '🛏️💤', t: '我去睡覺了。' }],
    quiz: [{ ask: 'When do you say 早安?', options: [{ e: '☀️', label: 'morning', ok: true }, { e: '🌙', label: 'night', why: '早上 (morning) → 早安. 晚上 (night) → 晚安.' }] },
           { ask: 'What comes out at night?', options: [{ e: '🌙', ok: true }, { e: '☀️', why: '晚上，月亮出來了 — the moon.' }] }] },

  { id: 'z-bao', lang: 'zh', title: '包包去學校', en: 'Bao Bao Goes to School', cover: '🥟', pages: [
    { pic: '🥟🏫', t: '包包去學校。' },
    { pic: '👩‍🏫', t: '老師說：「你好！」' },
    { pic: '👧👦👀', t: '同學看包包。' },
    { pic: '👧👦😋', t: '同學說：「好香！」' },
    { pic: '🥟💨🏠', t: '包包快快跑回家！' }],
    quiz: [{ ask: 'What did the other kids say?', options: [{ e: '😋', label: 'Smells good!', ok: true }, { e: '😠', label: 'Go away!', why: '好香 — smells good! (Too good. Run, Bao Bao!)' }, { e: '👋', label: 'Bye!', why: '好香 — smells good!' }] },
           { ask: 'What did Bao Bao do at the end?', options: [{ e: '🏃', label: 'ran home', ok: true }, { e: '💤', label: 'slept', why: '跑回家 — ran home.' }, { e: '📖', label: 'read a book', why: '跑回家 — ran home.' }] }] },

  { id: 'z-hand', lang: 'zh', title: '手和口', en: 'Hands and Mouth', cover: '✋', pages: [
    { pic: '🙌', t: '我有兩隻手。' },
    { pic: '👄', t: '我有一個口。' },
    { pic: '✍️', t: '手可以寫字。' },
    { pic: '🗣️', t: '口可以說話。' },
    { pic: '😋', t: '口也可以吃東西！' }],
    quiz: [{ ask: 'What can hands do?', options: [{ e: '✍️', label: 'write', ok: true }, { e: '🗣️', label: 'talk', why: '口可以說話 — the MOUTH talks. 手可以寫字 — hands write.' }, { e: '👀', label: 'see', why: '手可以寫字 — hands write.' }] },
           { ask: 'How many hands?', options: [{ e: '2️⃣', ok: true }, { e: '1️⃣', why: '兩隻手 — two hands.' }, { e: '5️⃣', why: '兩隻手 — two hands.' }] }] },

  { id: 'z-sky', lang: 'zh', title: '天上有什麼？', en: 'What Is in the Sky?', cover: '☁️', pages: [
    { pic: '☀️', t: '天上有日。' },
    { pic: '🌙', t: '天上有月。' },
    { pic: '⭐⭐', t: '天上有星星。' },
    { pic: '☁️', t: '天上有雲。' },
    { pic: '🦋', t: '天上還有一隻……蝴蝶！' }],
    quiz: [{ ask: 'What was in the sky at the very end?', options: [{ e: '🦋', ok: true }, { e: '🐦', why: '蝴蝶 — a butterfly! Who could that be?' }, { e: '✈️', why: '蝴蝶 — a butterfly!' }] },
           { ask: 'Which one is 星星?', options: [{ e: '⭐', ok: true }, { e: '☁️', why: '☁️ is 雲.' }, { e: '☀️', why: '☀️ is 日.' }] }] }
);
Object.assign(ZY_EXTRA, { '話': 'ㄏㄨㄚˋ', '回': 'ㄏㄨㄟˊ', '香': 'ㄒㄧㄤ', '蝴': 'ㄏㄨˊ', '蝶': 'ㄉㄧㄝˊ' });
