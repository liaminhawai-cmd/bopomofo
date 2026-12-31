/* Helping: numbers she can pick up and carry. Four places (PLACES in help.js): Grandad's garden (here), Mr Mack's shop and two kitchens (help.js).
   She can come in at any time (the apron in the bag, the map, the last page) and go when she likes. Nothing has to be finished.
   It lies over the story like the memory bubble, so the story under it does not move.
   Things are moved by hand: [data-m] is picked up and dropped (a tap sends it by itself), [data-g] is tapped or swept over, [data-s] is slid.
   Butterfly flies along with whatever is moving, and in the garden she walks where the finger goes.
   The garden has ten beds. Grandad asks for something in a different one each time (gNext). Every job in a bed can be picked from the start, easy or hard:
     grow     the first thing: one bed gets bigger and bigger. How many more each time? The numbers line up under it (3, 5, 7 ...), and soon she says the next one before the holes are dug
     sq       beds that should be square and are not: put some in, take some off, or just move them
     round    a fence all round a bed: saw bits off a long plank, put them on the sides, then pull them off and lay them in one straight line. Each bit shows how long it is. She adds them up, the game does not
     pat      patterns: carry one on, or pull the bed until the pattern finishes (and two patterns that must finish at the same place)
     tri      triangle tiles: no two of the same colour may touch. Big ones take 4, 9, 16, just like the squares
     fence    adding lengths, sawing a bit off (taking away), and all the same plank (what goes into 12)
     path     rows of tiles (times), with a pond in the way
     carrots  put 12 carrots in even rows: which ways are there? 7 has only one
     sit      a sheep sits on the corner of a square, and what is left turns into rows
     plot     her own. The fence and the squares are counted for her. Grandad has some wishes
   A wrong number costs nothing: it is built just as she said, and something silly happens. She can always tap to count.
   S.garden = { done: { 'fence:0': 1 }, ways: { 12: [1, 2] }, plot: 'cells', wish: n, hi: 1 } */
// All the squares of a bed, w by h
const gGrid = (w, h, x0 = 0, y0 = 0) => Array.from({ length: w * h }, (_, i) => [x0 + i % w, y0 + Math.floor(i / w)]);
// at(n): the squares in the bed when it has grown to size n. each: what the pattern is. blind: from this time on she says it before she sees the holes.
const BEDS = {
  grow: { n: 'The flower bed', jobs: [
    { to: 6, blind: 4, w: 6, h: 6, each: '2 more than last time', at: n => gGrid(n, n), say: 'Here is my new flower bed. It has one flower. It looks silly. Make it bigger! How many more do I need?',
      mid: ['4 flowers! It still looks silly. Go round it again.', '9! Now a bee has come. He has told his mates.', '16! Ama can see it from the kitchen. She says stop.', '25! We will not stop.'], win: '36 flowers! I can not see my house.' },
    { to: 6, blind: 4, w: 7, h: 2, crop: '🍅', each: 'the same as last time', at: n => gGrid(n + 1, 2), say: 'The tomatoes want to be longer. They told me. There are 4. Make the bed one longer! How many more do I need?',
      mid: ['They like it. They want to be longer still.', 'Longer! One of them has gone red.', 'All of them have gone red.', 'They say that is nearly it.'], win: 'Now they want to be soup. They did not think this through.' },
    { to: 6, blind: 4, w: 6, h: 3, crop: '🫛', each: 'the same as last time', at: n => gGrid(n, 3), say: 'This one is for beans. It is 3 high. Make it longer! How many more do I need?',
      mid: ['It is a bit longer. The beans want more.', 'Longer! It is nearly at the shed.', 'It is at the shed. The shed can move.', 'Longer! Do not look at the shed.'], win: 'That will do. Has anybody seen my shed?' },
    { to: 5, blind: 3, w: 5, h: 5, crop: '🌽', each: 'the same as last time', at: n => gGrid(5, n), say: 'The corn wants to be taller. I said, "Then stand up!" It is 5 across. Put in one more row. How many is that?',
      mid: ['The corn can see over the bin now.', 'Taller! It can see the road.', 'It can see Nev. Nev waved.'], win: 'It can see the sea! There is no sea here. That corn tells fibs.' },
    { to: 6, blind: 4, w: 6, h: 6, each: '1 more than last time', at: n => Array.from({ length: n }, (_, x) => Array.from({ length: x + 1 }, (_, k) => [x, 5 - k])).flat(), say: 'I want flowers that go up like steps. Put in the next step. How many more is that?',
      mid: ['A snail went up it. He is very proud.', 'One more step! The snail wants to go higher.', 'Up and up! The snail has to stop for a snack.', 'Nearly at the top! The snail will not look down.'], win: 'He got to the top! Now he wants to be picked up.' },
    { to: 5, blind: 4, w: 9, h: 9, each: 'the same as last time', at: n => [[4, 4], ...Array.from({ length: n - 1 }, (_, k) => [[5 + k, 4], [3 - k, 4], [4, 5 + k], [4, 3 - k]]).flat()], say: 'This bed is a star. Make each arm one longer. How many more flowers is that?',
      mid: ['It looks like a plus. I did this at school. I was not good at it.', 'It is getting big! The bees use it to land.', 'Bigger! Now a plane wants to land.'], win: 'What a star! I mean the bed. You are not bad, too.' },
    { to: 4, w: 7, h: 7, each: '8 more than last time', at: n => gGrid(2 * n - 1, 2 * n - 1, 4 - n, 4 - n), say: 'This time go ALL the way round the flower. How many more do I need?',
      mid: ['Brenda walks round it. She is looking for the door.', 'Again! Brenda has gone round 9 times. She has to sit down.'], win: '49 flowers! Brenda has a map now.' },
    { to: 5, blind: 3, w: 10, h: 5, crop: '🎃', each: 'the same as last time', at: n => gGrid(10, n), say: 'Ama asked for a pumpkin. I put in 10. She said, "One is fine." So put in one more row!',
      mid: ['Ama has seen it. She has sat down.', 'I will tell her it is just the one, but a lot.', 'There are pumpkins on the roof. I do not know how.'], win: '50! It is pumpkin soup until you are nine.' } ] },
  round: { n: 'Round the beds', jobs: [
    { at: gGrid(3, 2), say: 'Brenda likes this bed. Put a fence all the way round it, so she can not get in!', win: 'She can not get in! She looks at the bed. She looks at me.' },
    { at: gGrid(6, 1), say: 'This bed has 6 squares, just like the last one. Will it need just as much fence?', win: '6 squares, but a lot more fence! It is long and thin. Like my uncle.' },
    { at: gGrid(4, 4), say: 'Now a big square one. Brenda is watching you do it.', win: 'She has gone to get a ladder.' },
    { at: gGrid(5, 4), say: 'This is the best bed. I put my best beans in it.', win: 'My beans are safe! I sang to them. They did not like it.' },
    { at: gGrid(5, 4).filter(([x, y]) => x < 3 || y > 1), say: 'Oh no! Brenda ate a corner off the best bed. Now it is smaller. Will it need less fence?', win: 'It is just as much as before! She ate all that, and I do not save one bit.' }] },
  sq: { n: 'Not square!', jobs: [
    { at: gGrid(3, 2), more: true, say: 'I told my mates I have a square bed. This is it. It is not square! Put some more in, quick!', win: 'They came to see it. They stayed for 4 hours.' },
    { at: gGrid(5, 3), less: true, say: 'This bed sticks out. I fall over it each day. Take some off and make it square.', win: 'Now I can walk past it! I fell over the hose.' },
    { at: gGrid(4, 1, 1, 1), say: 'I have no more flowers. But I want this one to be square. Can you just move them?', win: 'Same flowers, new shape! They look a bit dizzy.' },
    { at: gGrid(4, 4).filter(([x, y]) => x < 2 || y > 1), more: true, say: 'Brenda had a bite of my square. She says it was like that. Fix it up!', win: 'Good as new! Brenda has a petal on her nose.' },
    { at: gGrid(4, 3), more: true, less: true, say: 'This one is so close! Put some in or take some off. I do not mind. Just make it square.', win: 'That is what I call a square. I do not know what my mates call it.' },
    { at: gGrid(8, 2), say: 'This is two long rows, and I have no more flowers. Can you move them and make a square?', win: 'I had a square all this time! It was just lying down.' },
    { at: [...gGrid(3, 2, 1, 0), [0, 1], [4, 1], [2, 2], [3, 3]], less: true, say: 'I did this one in the dark. Can it be a square? Take off as few as you can.', few: 1, win: 'Just one left over! I will put it in my hat.' },
    { at: gGrid(5, 5).filter(c => !['1,1', '4,0', '2,3'].includes(c.join())), more: true, say: 'A mole has moved in. He made some holes. Fill them up, but say sorry to the mole.', win: 'The mole has popped up in Ama\'s slipper. She is fine. The mole is not.' }] },
  pat: { n: 'Patterns', jobs: [
    { row: 'pb', len: 8, given: 3, say: 'Pink, blue, pink, blue. I got this far and then I had a nap. Can you do the rest?', q: 'How many pink ones are there?', a: 4, sum: '4 pink + 4 blue = 8', win: 'It is so neat! I may have to comb my hair.' },
    { row: 'ybb', len: 9, given: 4, say: 'Yellow, blue, blue. Then it starts again. Fill in the rest!', q: 'How many times does the pattern go?', a: 3, sum: '3 × 3 = 9', win: 'Yellow, blue, blue! I am going to sing it to Ama. She will be so happy.' },
    { pull: ['pyb'], len: 7, say: 'Pink, yellow, blue. But my bed stops in the middle! Pull the end until the pattern can finish.', win: 'It finishes! I could not sleep last night. That was why.' },
    { row: 'ppgg', len: 12, given: 5, say: 'Two pink, two green. Then it starts again. Off you go!', q: 'How many times does the pattern go?', a: 3, sum: '3 × 4 = 12', win: 'Brenda ate one pink one. So now she has to stand there and be pink.' },
    { pull: ['pbby'], len: 6, times: 3, say: 'Pink, blue, blue, yellow. I want it to go 3 times. How long does the bed have to be? Pull it!', win: 'Three times! One for me, one for Ama, and one for Brenda to eat.' },
    { board: [4, 3], cols: 'yv', say: 'Yellow and purple. The same colour can not go side by side, or up and down. They do not get on.', q: 'How many yellow ones are there?', a: 6, sum: '6 yellow + 6 purple = 12', win: 'No fights! It looks like the board 外公 has a nap on.' },
    { pull: ['pb', 'yyg'], len: 5, say: 'Two rows! The top one is pink, blue. The other one is yellow, yellow, green. Make them BOTH finish at the end of the bed.', win: 'They both finish! I did not think it could be done. I had a bet with the shed.' },
    { pull: ['pby', 'vvgg'], len: 7, say: 'One row goes in 3s. One goes in 4s. Can they both finish in the same place? Ama says no.', win: 'They CAN! I am going to go and tell Ama. I may be some time.' }] },
  tri: { n: 'Triangle tiles', jobs: [
    { tri: 'strip', n: 5, cols: 'pb', say: 'The shop sent me triangles. I did not ask for triangles. The same colour can not touch side to side.', q: 'How many tiles point UP?', a: 3, sum: '3 up + 2 down = 5', win: 'I did not know I liked triangles! I do now.' },
    { tri: 'big', n: 2, cols: 'yb', say: 'Little triangles can make a big one! The same colour can not touch side to side.', q: 'How many tiles did it take?', a: 4, sum: '1 + 3 = 4', win: 'It looks like a slice of pizza. Now I want pizza.' },
    { tri: 'big', n: 3, cols: 'pg', say: 'Now a bigger one! It has 3 rows. The same colour can not touch.', q: 'How many tiles did it take?', a: 9, sum: '1 + 3 + 5 = 9', win: '1, then 3, then 5. Hang on. Have I seen that before?' },
    { tri: 'hex', cols: 'yv', say: 'This one goes round and round. Will the colours work all the way round?', q: 'How many yellow ones are there?', a: 3, sum: '3 yellow + 3 purple = 6', win: 'It works! It is like an umbrella that is no good at all.' },
    { tri: 'big', n: 4, cols: 'ob', say: '4 rows this time! Little one took 4. The next one took 9. How many will this one take?', q: 'How many tiles did it take?', a: 16, sum: '1 + 3 + 5 + 7 = 16', win: '4, 9, 16! Those are the numbers from my SQUARE beds! What are they doing in here?' },
    { tri: 'cut', w: 3, h: 2, cols: 'pb', say: 'I cut 6 square tiles in half. I sat on them, but it was very neat. The same colour can not touch.', q: 'How many triangles is that?', a: 12, sum: '6 + 6 = 12', win: 'Every tile is two now! I should sit on my coins.' },
    { tri: 'star', cols: 'yo', say: 'A star! The same colour can not touch side to side.', q: 'How many tiles are in the star?', a: 12, sum: '6 + 6 = 12', win: 'It is lovely. A plane just waved at it.' }] },
  fence: { n: 'The fence', jobs: [
    { gap: 5, have: [2, 3, 1, 4], say: 'The gap is 5 long. Brenda gets out of it each night. She comes back with chips.', win: 'It fits! Brenda looks at it. She looks at you. She is cross.' },
    { gap: 8, have: [5, 4, 3, 3, 2], say: 'This gap is 8 long. I had a plank for it. Brenda had it for lunch.', win: 'Good as gold! Now I can have a nap.' },
    { gap: 10, up: [6], have: [1, 2, 3, 3, 5], say: 'This one has to be 10. I put up 6, and then I had to have a lie down.', win: 'I did most of that. You just helped at the end.' },
    { gap: 9, have: [2, 2, 2, 2, 3, 2], say: 'The shop only had 2s. And one 3. Can you make 9?', win: 'Look at that! It is only a bit wonky.' },
    { saw: 10, gaps: [7], line: true, say: 'My plank is 10. The gap is 7. Slide the saw along and let go.', win: 'Snip! The bit on the end fell on my foot. It is fine. I have another one.' },
    { saw: 9, gaps: [4, 5], say: 'Two gaps, and just one plank! One is 4 and one is 5. I can only saw one time. My arm is old.', win: 'One saw, two gaps! You are a clever duck.' },
    { gap: 20, have: [9, 8, 7, 6, 5, 4, 3], say: 'This is the big one. 20! Pick any planks you like.', win: 'That is the best fence in Bacchus Marsh. The sheep next door want one.' },
    { gap: 12, same: [1, 2, 3, 4, 5, 6], say: 'This gap is 12. I want planks that are all the same. It looks smart.', win: 'Very smart! I might put on a tie.' }] },
  path: { n: 'The path', jobs: [
    { r: 2, c: 3, say: 'I want a path. 2 rows, with 3 tiles in each row. How many will I get?', win: 'Now I can walk to the shed with clean feet.' },
    { r: 2, c: 5, say: 'This path goes to the loo. It has to be good. 2 rows of 5.', win: 'Just in time!' },
    { r: 3, c: 4, say: 'This one is for the bins. 3 rows of 4.', win: 'The bins have never looked so posh.' },
    { r: 4, c: 3, say: 'Now I need 4 rows of 3. That is a new job. I think. Is it?', win: 'Hang on. That is the bin path! I had the plan on its side.' },
    { r: 3, c: 5, pond: [2, 1, 1, 1], say: '3 rows of 5. But there is a frog on one square. He was here first.', win: 'The frog says it is lovely. He says it all night.' },
    { r: 4, c: 5, pond: [1, 1, 2, 2], say: '4 rows of 5, but the pond is in the way. No tiles in the pond! I did that last time.', win: 'It goes all the way round. The ducks do laps.' },
    { r: 4, c: 10, say: 'Ama wants to dance out here. 4 rows of 10!', win: 'She has got her red shoes on. I am going to hide.' },
    { r: 6, c: 6, pond: [1, 1, 4, 4], say: 'I went and dug a big pond. Now I just want one row of tiles all the way round it.', win: 'It is a very small path round a very big mistake.' }] },
  carrots: { n: 'The carrots', jobs: [6, 10, 7, 12, 9, 16, 13, 24].map((n, i) => ({ n, say: ['I have 6 carrots. Put them in rows. Every row must be the same, or they fight.', '10 carrots! The same in every row, please.', '7 carrots. I have been at this since Monday.', '12 carrots. My dad had his in rows. I just want them to stay put.', '9 carrots. They want to look good for the show.', '16 carrots. There is more than one way to do it, you know.', '13 carrots. Good luck, mate.', '24 carrots! I sat on the seed bag.'][i],
    all: ['That is every way there is!', 'That is all of them. Now nobody move.', '7 will only stand in one long line. What a grump.', 'You found them all! 12 is a good, kind number.', 'All done! And one of them is a square. How posh.', 'You found them all! The carrots are dizzy.', 'One long line, and that is that. 13 is just like 7. Grumpy.', 'You found them ALL! I am going to need a bigger soup pot.'][i] })) },
  sit: { n: 'Brenda\'s corner', jobs: [
    { big: 3, sit: 1, say: 'Oh no. Brenda sat on the corner. Now it is not a square. Pick up the odd bit and put it on the end.', win: 'Nice and neat! And Brenda can stay there.' },
    { big: 4, sit: 2, say: 'Brenda has got bigger. She sat on 4! Move the odd bit to the end.', win: 'You can not even tell that there was a sheep.' },
    { big: 5, sit: 3, say: 'Brenda has been at the chips again. Move the odd bit to the end.', win: 'It is still 2 rows! It just gets longer and longer.' },
    { big: 5, sit: 1, say: 'She was only on one this time. She is being good. Move the odd bit.', win: 'One less than a square, and it makes neat rows. Well, I never!' }] },
  plot: { n: 'My plot' }
};
// Grandad's wishes for her own plot. q: how many squares, f: how long the fence is. Any shape that fits is right.
const WISHES = [
  { q: 6, say: 'I would like 6 squares. Any shape you like.' }, { f: 8, say: 'I have got 8 bits of fence. Can you make a garden that uses all 8?' }, { f: 12, say: 'Now I have 12 bits of fence. Use them all!' },
  { q: 9, f: 12, say: 'Can you fit 9 squares in the same 12 bits of fence?' }, { q: 5, f: 12, say: 'And can you use 12 bits of fence, but with only 5 squares?' }, { q: 4, f: 10, say: '4 squares, and 10 bits of fence.' },
  { q: 12, f: 14, say: '12 squares, and 14 bits of fence. That is all I have got.' }, { q: 12, f: 16, say: '12 squares again. But now I have 16 bits of fence, and I want to use them up.' }, { same: true, say: 'As many carrots as flowers, please. At least 4 of each. Or they will talk.' }, { q: 16, f: 16, say: '16 squares and 16 bits of fence. Try that one!' }];
const PLOT_W = 10, PLOT_H = 6, PLOT_TOOLS = { p: 'Path', c: 'Carrot', f: 'Flower', w: 'Pond', s: 'Brenda', '.': 'Grass' };
function gSave() {
  S.garden = Object.assign({ done: {}, ways: {}, plot: '.'.repeat(PLOT_W * PLOT_H), wish: 0 }, S.garden); const D = S.garden.done;
  for (let i = 4; i < 8; i++) if (D['square:' + i]) { D['sit:' + (i - 4)] = 1; delete D['square:' + i]; }   // these were in one bed with the growing square for a day
}
const wishMet = (w, p) => { const m = plotCount(p); return w.same ? m.c === m.f && m.c >= 4 : (!w.q || m.q === w.q) && (!w.f || m.fence === w.f); };
function plotCount(p) {
  const on = (x, y) => x >= 0 && y >= 0 && x < PLOT_W && y < PLOT_H && p[y * PLOT_W + x] !== '.'; let q = 0, fence = 0, c = 0, f = 0;
  for (let y = 0; y < PLOT_H; y++) for (let x = 0; x < PLOT_W; x++) if (on(x, y)) { q++; const k = p[y * PLOT_W + x]; if (k === 'c') c++; if (k === 'f') f++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (!on(x + a, y + b)) fence++; }); }
  return { q, fence, c, f };
}

/* ---------- Drawing. Every picture is 1000 × 640 ---------- */
const G_INK = '#3b2a3d', gR = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`, gC = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,
  gT = (x, y, t, s = 34, f = G_INK, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" ${o}>${t}</text>`;
const sheepArt = (x, y, s = 1, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="31" rx="44" ry="7" fill="rgba(40,60,30,.2)"/><g class="${cls}"><path d="M-20 0 V26 M20 0 V26 M-8 4 V28 M10 4 V28" stroke="${G_INK}" stroke-width="7" stroke-linecap="round"/>${gC(-45, -12, 9, '#fffaf0', `stroke="${G_INK}" stroke-width="3"`)}<path d="M-38 6 Q-50 -6 -38 -18 Q-40 -36 -22 -38 Q-12 -52 4 -44 Q22 -50 30 -36 Q48 -30 42 -12 Q48 6 30 10 Q20 20 6 14 Q-8 22 -20 13 Q-34 16 -38 6Z" fill="#fffaf0" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-26 2 q6 6 12 0 M-18 -22 q6 -7 12 0 M4 -8 q6 6 12 0 M8 -30 q6 -6 12 0" fill="none" stroke="#dccfbd" stroke-width="3" stroke-linecap="round"/><path d="M34 -34 Q20 -40 18 -28 Q26 -22 36 -26Z M54 -36 Q68 -40 68 -28 Q60 -22 52 -26Z" fill="#4a4048" stroke="${G_INK}" stroke-width="2"/><path d="M31 -34 Q44 -48 57 -34 Q60 -12 50 -4 Q44 0 38 -4 Q28 -12 31 -34Z" fill="#5d525c" stroke="${G_INK}" stroke-width="2.5"/><path d="M31 -34 Q32 -50 44 -48 Q58 -50 57 -34 Q50 -40 44 -36 Q38 -40 31 -34Z" fill="#fffaf0" stroke="${G_INK}" stroke-width="2"/>${gC(38, -25, 5, '#fff')}${gC(51, -25, 5, '#fff')}${gC(39.5, -24, 2.6, G_INK)}${gC(52.5, -24, 2.6, G_INK)}<path d="M40 -11 q5 5 10 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g>`;
const plankArt = (x, y, w, t, o = '', fill = '#d9a066') => `<g ${o}>${gR(x + 1.5, y, w - 3, 44, fill, 6, `stroke="${G_INK}" stroke-width="3"`)}${gT(x + w / 2, y + 33, t, 30)}</g>`;
// A bit of fence, standing up: one paling for each metre, so she can count them.
const fenceArt = (x, y, n, U, t, o = '', fill = '#e3b27c') => `<g ${o}>${Array.from({ length: n }, (_, i) => `<path d="M${x + i * U + U * .14} ${y} V${y - 118} L${x + i * U + U * .5} ${y - 142} L${x + (i + 1) * U - U * .14} ${y - 118} V${y} Z" fill="${fill}" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}${gR(x + 3, y - 92, n * U - 6, 38, '#c98d52', 6, `stroke="${G_INK}" stroke-width="3"`)}${gT(x + n * U / 2, y - 62, t, 30, '#fff')}</g>`;
const LAYER = ['#ffd45e', '#f59ab8', '#8fd0ea', '#c3a1ea', '#f7a56b', '#9fd98b'];
const flowerArt = (x, y, u, f = '#f59ab8') => `<g transform="translate(${x + u / 2} ${y + u / 2}) scale(${u / 60})"><path d="M0 6 Q-26 4 -25 24 Q-6 26 0 6 Q26 4 25 24 Q6 26 0 6Z" fill="#5fae5a" stroke="${G_INK}" stroke-width="1.5" stroke-linejoin="round"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-13" r="10.5" fill="${f}" stroke="${G_INK}" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-16" rx="4" ry="3" fill="#fff" opacity=".45" transform="rotate(${a})"/>`).join('')}${gC(0, 0, 8, '#ffe9a0', `stroke="${G_INK}" stroke-width="1.5"`)}${gC(-2, -2, 2.4, '#fff', 'opacity=".8"')}</g>`;
const carrotArt = (x, y, u, bit) => `<g transform="translate(${x + u / 2} ${y + u / 2}) scale(${u / 60})"><path d="M0 -6 Q-13 -26 -16 -16 M0 -6 Q0 -28 0 -24 M0 -6 Q13 -26 16 -16" stroke="#4fa05a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${bit ? 'M-12 -6 Q0 -12 12 -6 L8 6 L3 2 L-2 8 L-7 3 Z' : 'M-12 -6 Q0 -12 12 -6 L2 24 Q0 27 -2 24 Z'}" fill="#f28c3a" stroke="${G_INK}" stroke-width="2" stroke-linejoin="round"/></g>`;
const cellArt = (k, x, y, u, bit) => k === 'p' ? gR(x + 2, y + 2, u - 4, u - 4, '#d8cfc4', 5, `stroke="#8d8278" stroke-width="2.5"`) + gR(x + u * .16, y + u * .16, u * .4, u * .12, '#fff', 3, 'opacity=".5"') : k === 'w' ? gR(x, y, u, u, '#7cc4ea') + `<path d="M${x + u * .2} ${y + u * .5} q${u * .15} ${-u * .12} ${u * .3} 0 t${u * .3} 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`
  : k === '.' ? '' : gR(x, y, u, u, k === 's' ? '#a8d67f' : '#a5744a') + (k === 'c' ? carrotArt(x, y, u, bit) : k === 'f' ? flowerArt(x, y, u) : sheepArt(x + u * .46, y + u * .56, u / 100));
const WIDE = (y, f) => gR(-900, y, 2800, 2600, f);
/* The ground under every job. The picture is 1000 × 640, but on a tall or a wide screen more of it shows: so there is a hedge and a shed above (y < 0), a hedge below, and trees at both sides.
   Nothing here can be tapped, so it stays pale and round the edges. */
const G_BUSH = (x, y, s, f = '#6fb35c') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 6 Q-60 -18 -36 -28 Q-30 -52 -4 -46 Q22 -56 34 -32 Q58 -24 46 6Z" fill="${f}"/><path d="M-30 -14 q8 -10 18 -4 M4 -30 q10 -8 18 2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".25"/></g>`;
const G_TREE = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="46" ry="9" fill="rgba(40,60,30,.18)"/>${gR(-9, -46, 18, 48, '#8d6545', 5)}${gC(0, -86, 48, '#5c9e4e')}${gC(-26, -66, 30, '#5c9e4e')}${gC(28, -68, 30, '#5c9e4e')}${gC(-10, -98, 26, '#79ba66')}${[[-24, -74], [14, -104], [26, -66], [-2, -62]].map(q => gC(q[0], q[1], 6, '#e5575d')).join('')}</g>`;
const LAWN = WIDE(-900, '#a8d67f') + Array.from({ length: 12 }, (_, i) => gR(-900 + i * 240, -900, 120, 2600, '#b1dd89')).join('')
  + gR(-900, -160, 2800, 34, '#8cc063') + Array.from({ length: 34 }, (_, i) => G_BUSH(-860 + i * 82, -128 - (i % 2) * 8, 1.15, i % 3 ? '#6fb35c' : '#62a552')).join('')
  + `<g transform="translate(800 -34)"><ellipse cx="0" cy="2" rx="96" ry="9" fill="rgba(40,60,30,.18)"/>${gR(-80, -84, 160, 84, '#c9694f', 3, `stroke="${G_INK}" stroke-width="3"`)}<path d="M-96 -80 L0 -136 L96 -80Z" fill="#7a5236" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>${gR(-26, -58, 52, 58, '#fff3e0', 2, `stroke="${G_INK}" stroke-width="3"`)}<path d="M-26 -58 L26 0 M26 -58 L-26 0" stroke="#c9694f" stroke-width="5"/></g>` + G_TREE(150, -30, .95) + G_TREE(300, -52, .7) + G_TREE(-120, 210, 1.2) + G_TREE(-190, 520, 1.4) + G_TREE(1130, 250, 1.3) + G_TREE(1190, 560, 1.2)
  + Array.from({ length: 34 }, (_, i) => G_BUSH(-860 + i * 82, 800 + (i % 2) * 12, 1.4, i % 3 ? '#6fb35c' : '#62a552')).join('') + WIDE(800, '#62a552')
  + [[60, 90], [930, 60], [500, 612], [30, 540], [962, 520], [700, 24], [250, 700], [820, 690], [-60, 330], [1060, 420]].map(([x, y]) => `<path d="M${x} ${y} l-8 -18 M${x} ${y} l0 -22 M${x} ${y} l8 -18" stroke="#7fb45c" stroke-width="5" stroke-linecap="round"/>`).join('')
  + [[24, 40, '#fff'], [980, 130, '#ffd45e'], [968, 610, '#fff'], [22, 630, '#ffd45e'], [440, 690, '#f9b8cc'], [620, 720, '#fff'], [380, -30, '#ffd45e'], [560, -20, '#fff'], [-70, 90, '#f9b8cc'], [1080, 90, '#fff']].map(([x, y, f]) => [0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="${y - 6}" r="4.6" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`).join('') + gC(x, y, 3.4, f === '#ffd45e' ? '#fff' : '#ffc93c')).join('');
const G_SKY = WIDE(-900, '#cdeaf7') + gC(860, -40, 44, '#ffe27a') + [[180, 40, 1], [620, -20, 1.3], [420, -170, 1], [1060, 110, 1.1], [-120, 120, 1.2]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-60 16 Q-76 -8 -48 -14 Q-40 -42 -8 -32 Q14 -50 34 -26 Q66 -26 60 4 Q60 16 44 16Z" fill="#fff"/>`).join('') + `<path d="M-900 330 Q-500 90 -160 210 T420 170 T900 190 T1400 150 T1900 260 V900 H-900Z" fill="#bfe0a0"/>`;

/* ---------- The page ---------- */
function openGarden(bed, ask) {   // ask: she asks for a job first (ASK in people.js), the first time
  if (G_box()) return; closeBag(); closePanel(); if (memOff) memOff(); if (penStop) penStop(); stopVox(); gSave();
  const pic = h('div', { class: 'gpic noruby' }), inner = h('div', { class: 'gin' }), side = h('div', { class: 'gside' }, inner), foot = h('div', { class: 'gfoot' });
  const box = h('div', { id: 'garden', role: 'dialog', 'aria-label': 'Grandad\'s garden' }, pic, side, foot); GD = { pic, inner, side, foot };
  document.documentElement.classList.add('ingarden'); document.body.append(box); gFit(); addEventListener('resize', gFit); document.addEventListener('keydown', gKey);
  pic.append(h('div', { class: 'glay' }), h('div', { class: 'gover', html: `<svg viewBox="0 0 1000 640"><g class="gsheep"></g><g class="gheld"></g><g class="gbf"><svg x="-48" y="-128" width="96" height="128" viewBox="${ART.bf.v}">${ART.bf.art}</svg><g class="gcarry"></g></g></svg>` }));
  pic.addEventListener('pointerdown', gDown); gBf(90, 600);
  if (ask && ASK[bed] && !(S.asked || {})[bed]) return gAsk(bed, 0);
  gStart(bed);
}
// "Can I earn some pocket money?"
function gAsk(bed, i) {
  if (i >= ASK[bed].length) { (S.asked = S.asked || {})[bed] = 1; save(); return gStart(bed); }
  const [who, t] = ASK[bed][i], l = BEDS[bed] && BEDS[bed].who || 'grandad'; gClear(); GD.who = l; GD.foot.replaceChildren(gBtn('◂', closeGarden, 'gbye')); gBf(330, 520); gDraw(gWho(l, 640, 570, 400), bed === 'garden' ? LAWN : WIDE(-900, '#f6e6cb') + WIDE(470, '#d9b98a'));
  // The first time she says it, she says it out loud (myvoice.js). After that it is her voice.
  const say = who === 'bf' && sayingIn(HAN.test(t) ? { zh: t } : t), m = say && !say.at && mayAsk(say.id) && myLine(say.id), again = () => gAsk(bed, i);
  if (m) return gSay(m.zh || m.t, [h('div', { class: 'small' }, askFor(say.id).ask), recorder(say.id, async b => { await myDB.put(say.id, b); earn(5, 'Recorded her voice: ' + (m.zh || m.t)); keptVoice(say.id); again(); }, () => { skipVoice(say.id); again(); }, true)], who, true);
  gSay(t, [h('div', { class: 'btns' }, gBtn('▸', () => gAsk(bed, i + 1), 'go nextb'))], who);
  if (say && !say.at && (S.myVoice || {})[say.id]) myDB.get(say.id).then(b => { if (b && G_box()) myPlay(b); });
}
function gStart(bed) {
  BEDS[bed] && BEDS[bed].bye ? gBed(bed) : S.garden.hi ? BEDS[bed] ? gBed(bed) : gCount('grow') ? gHome() : gBed('grow') : gHello(0);
}
let GD = {};
const G_box = () => document.getElementById('garden');
function closeGarden() { const b = G_box(); if (!b) return; b.remove(); document.documentElement.classList.remove('ingarden'); removeEventListener('resize', gFit); document.removeEventListener('keydown', gKey); clearTimeout(GD.t); if (penStop) penStop(); stopVox(); if (window.speechSynthesis) speechSynthesis.cancel(); GD = {}; }
function gFit() { const b = G_box(); if (!b) return; b.style.top = $('top').getBoundingClientRect().bottom + 'px'; if (GD.side) fitTo(GD.side, [GD.inner], .45); }
function gKey(e) { if (e.key === 'Escape' && !penOn && !transOn && $('panel').classList.contains('hidden')) return closeGarden(); if (GD.key) GD.key(e.key); }
/* Moving things by hand */
const gPt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(GD.pic.querySelector('.gover svg').getScreenCTM().inverse()); return { x: p.x, y: p.y }; };
function gBf(x, y, ms = 0, carry) {
  const b = GD.pic.querySelector('.gbf'); b.style.transition = ms && !window.__fast ? `transform ${ms}ms ease-in-out` : 'none'; b.style.transform = `translate(${x}px, ${y}px)`; GD.at = { x, y }; if (carry !== undefined) b.querySelector('.gcarry').innerHTML = carry;
}
function gDown(e) {
  if (penOn || transOn || GD.busy) return; const at = q => { const el = document.elementFromPoint(q.clientX, q.clientY); return el && el.closest('[data-m],[data-g],[data-s]'); }, el = e.target.closest('[data-m],[data-g],[data-s]'), D = el ? el.dataset : {}, p0 = gPt(e); e.preventDefault();
  let far = 0, last = null, move = null, up = null;
  if (GD.walk) { const go = (p, ms) => { gBf(p.x, p.y + 20, ms); GD.walk(p); }; go(p0, Math.hypot(p0.x - GD.at.x, p0.y - GD.at.y) * 1.6); const t = Date.now() + Math.hypot(p0.x - GD.at.x, p0.y - GD.at.y); move = p => go(p, 110); up = (p, ev) => { const z = at(ev); if (z && z.dataset.g) gLater(() => GD.tap && GD.tap(z.dataset.g), Math.max(150, t - Date.now() + 300)); }; }
  else if (D.m !== undefined && GD.drop) {
    const held = GD.pic.querySelector('.gheld'), g = el.cloneNode(true); g.removeAttribute('data-m'); held.replaceChildren(g); el.style.opacity = .25; pop(500);
    move = p => { held.style.transform = `translate(${p.x - p0.x}px, ${p.y - p0.y - 14}px)`; gBf(p.x, p.y - 26); }; move(p0);
    up = p => { held.replaceChildren(); held.style.transform = ''; el.style.opacity = ''; if (GD.drop) GD.drop(D.m, far > 16 ? p : null); };
  } else if (D.s !== undefined && GD.slide) { move = p => GD.slide(p); up = p => GD.slide(p, true); GD.slide(p0); }
  else if (D.g !== undefined && GD.tap) { last = D.g; GD.tap(D.g); move = (p, ev) => { const z = at(ev); if (GD.drag && z && z.dataset.g !== undefined && z.dataset.g !== last) GD.drag(last = z.dataset.g); }; }
  if (!move) return;
  const mv = ev => { if (ev.pointerId !== e.pointerId || !G_box()) return; const p = gPt(ev); far = Math.max(far, Math.hypot(p.x - p0.x, p.y - p0.y)); move(p, ev); };
  const end = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); if (G_box() && up) up(gPt(ev), ev); };
  addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
}
const gClear = () => { clearTimeout(GD.t); GD.key = GD.drag = GD.tap = GD.drop = GD.slide = GD.walk = null; GD.busy = false; GD.pic.querySelector('.gsheep').innerHTML = ''; GD.pic.querySelector('.gheld').replaceChildren(); };
const gDraw = (art, bg = LAWN) => { GD.pic.firstChild.innerHTML = `<svg viewBox="0 0 1000 640">${bg}${art}</svg>`; };
// Somebody says something, and under it what she can do.
function gSay(text, ctl = [], who, free) {
  who = who || GD.who || 'grandad'; const zh = CJK.test(text);
  const line = h('div', { class: 'line' }, text), pen = h('button', { class: 'mini', onclick: () => { if (free || spend(CFG.readCost, 'Garden line read aloud')) { talker = who; penSays(line, text, zh, 1); } } }); penLabel(pen, free ? 0 : CFG.readCost);
  GD.inner.replaceChildren(h('div', { class: 'gline' }, who === '_' ? null : faceOf(who), h('div', {}, line, pen)), ...ctl.filter(Boolean)); gFit(); requestAnimationFrame(gFit);
}
const gLater = (f, ms) => { clearTimeout(GD.t); GD.t = setTimeout(() => { if (G_box()) f(); }, window.__fast ? 0 : ms); };
const gL = (en, zh) => GD.job && (BEDS[GD.job.b] || {}).zh ? zh : en;   // the buttons, where all the talk is Chinese
const gBtn = (t, f, cls = '') => h('button', { class: cls, onclick: f }, t);
const HELLO = [['grandad', 'I want a new garden. The sheep ate the old one.'], ['bf', 'All of it?'], ['grandad', 'They ate the plan, too. And the pen.'], ['bf', 'What did the old garden look like?'], ['grandad', 'Lunch.']];
function gHello(i) {
  if (i >= HELLO.length) { S.garden.hi = 1; save(); return gBed('grow'); }
  gClear(); GD.who = 'grandad'; GD.foot.replaceChildren(); gBf(90, 600); gDraw(gR(110, 330, 780, 210, '#a5744a', 30) + [180, 320, 470, 610, 760].map((x, k) => `<path d="M${x} 440 l${k % 2 ? 6 : -6} -40" stroke="#4fa05a" stroke-width="8" stroke-linecap="round"/>`).join('') + sheepArt(300, 270, 1.7, 'gchew') + sheepArt(640, 300, 2.1, 'gchew late'));
  gSay(HELLO[i][1], [h('div', { class: 'btns' }, gBtn('▸', () => gHello(i + 1), 'go nextb'))], HELLO[i][0]);
}
const G_ORDER = ['grow', 'pat', 'round', 'sq', 'tri', 'fence', 'path', 'carrots', 'sit'];
// What Grandad wants next: the first job of every bed, then the second of every bed ... Never the same bed two times running, if he can help it.
function gNext(not) { const l = []; for (let i = 0; i < 12; i++) G_ORDER.forEach(b => { if (BEDS[b].jobs[i] && !gDone(b, i)) l.push([b, i]); }); return l.find(x => x[0] !== not) || l[0]; }
const gDone = (b, i) => !!S.garden.done[b + ':' + i], gCount = b => BEDS[b].jobs.filter((_, i) => gDone(b, i)).length;
const G_IDLE = ['Where will we start? You go first. I will point.', 'Good to see you, mate. What will we fix?', 'It is looking good! Brenda hates it.', 'I will just sit here and point.', 'Look at it! I might ask the neighbours round. Not to stay.'];
/* The whole garden. What she has done is there to see. */
function gHome() {
  gClear(); GD.who = 'grandad'; const f = gCount('fence'), all = G_ORDER.reduce((a, b) => a + gCount(b), 0), sign = (x, y, t) => gR(x - 112, y - 34, 224, 46, '#fffaf0', 12, `stroke="${G_INK}" stroke-width="4"`) + gT(x, y, t, 29);
  const seg = BEDS.fence.jobs.map((_, i) => gDone('fence', i) ? fenceArt(48 + i * 40, 168, 2, 20, '') : `<path d="M${52 + i * 40} 168 V130" stroke="#a5744a" stroke-width="8"/>`).join(''), hole = BEDS.fence.jobs.findIndex((_, i) => !gDone('fence', i));
  const rn = gCount('round'), rnd = gR(690, 66, 220, 100, '#a5744a', 6) + [0, 1, 2, 3].map(k => flowerArt(706 + k * 50, 92, 46, LAYER[k])).join('') + [[684, 58, 232, 16], [902, 58, 16, 116], [684, 158, 232, 16], [682, 58, 16, 116], [684, 58, 232, 16]].map((r, k) => k < rn ? gR(...r, '#e3b27c', 5, `stroke="${G_INK}" stroke-width="3"`) : '').join('');
  const path = BEDS.path.jobs.map((_, i) => [0, 1, 2, 3].map(k => { const x = 278 + (i % 4) * 52 + (k % 2) * 26, y = 270 + Math.floor(i / 4) * 56 + Math.floor(k / 2) * 26; return gDone('path', i) ? cellArt('p', x, y, 26) : gR(x + 2, y + 2, 22, 22, '#b98a5e', 4); }).join('')).join('');
  const car = BEDS.carrots.jobs.map((_, i) => { const x = 516 + (i % 4) * 53, y = 264 + Math.floor(i / 4) * 62; return gR(x, y, 50, 56, '#a5744a', 8) + (gDone('carrots', i) ? carrotArt(x, y, 50) : ''); }).join('');
  const k = Math.min(6, 1 + gCount('grow')), u = 132 / k, sq = gR(30, 254, 212, 144, '#a5744a', 10) + Array.from({ length: k * k }, (_, i) => flowerArt(70 + (i % k) * u, 260 + Math.floor(i / k) * u, u, LAYER[Math.max(i % k, Math.floor(i / k)) % 6])).join('');
  const sit = gR(754, 254, 212, 144, '#a5744a', 10) + [0, 1, 2, 3].map(i => { const x = 762 + (i % 2) * 66, y = 262 + Math.floor(i / 2) * 66; return gDone('sit', i) ? flowerArt(x, y, 60) : gR(x + 6, y + 6, 48, 48, '#b98a5e', 6); }).join('') + sheepArt(920, 330, .9, 'gsnore');
  const pats = BEDS.pat.jobs.map((_, i) => { const x = 398 + (i % 4) * 60, y = 40 + Math.floor(i / 4) * 66; return gR(x, y, 54, 58, '#a5744a', 6) + (gDone('pat', i) ? [0, 1, 2, 3].map(k => flowerArt(x + 2 + (k % 2) * 25, y + 4 + Math.floor(k / 2) * 25, 25, LAYER[1 + (k + (k >> 1)) % 2])).join('') : ''); }).join('');
  const tris = BEDS.tri.jobs.map((_, i) => { const x = 706 + i * 33, f = gDone('tri', i) ? LAYER[1 + i % 2] : '#b98a5e'; return `<path d="${i % 2 ? `M${x} 510 h66 l-33 60 Z` : `M${x} 570 h66 l-33 -60 Z`}" fill="${f}" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>`; }).join('');
  const want = gNext(), at = { grow: [234, 262], round: [930, 60], sq: [292, 468], fence: [362, 60], pat: [636, 60], tri: [962, 468], path: [488, 262], carrots: [734, 262], sit: [964, 262] };
  const sqs = BEDS.sq.jobs.map((_, i) => { const x = 40 + (i % 4) * 64, y = 462 + Math.floor(i / 4) * 64; return gDone('sq', i) ? gR(x + 4, y + 4, 52, 52, '#a5744a') + [0, 1, 2, 3].map(k => flowerArt(x + 4 + (k % 2) * 26, y + 4 + Math.floor(k / 2) * 26, 26, LAYER[2])).join('') : gR(x + 2, y + 14, 56, 28, '#a5744a') + [0, 1].map(k => flowerArt(x + 3 + k * 27, y + 15, 26)).join(''); }).join('');
  const p = S.garden.plot, mine = gR(330, 456, 340, 156, '#8cc063', 12, `stroke="${G_INK}" stroke-width="3" stroke-dasharray="12 9"`) + [...p].map((c, i) => cellArt(c, 375 + (i % PLOT_W) * 25, 459 + Math.floor(i / PLOT_W) * 25, 25)).join('');
  const zone = (id, x, y, w, d, art) => `<g data-g="${id}" class="gbed" role="button" aria-label="${BEDS[id].n}">${gR(x, y, w, d, 'transparent')}${art}</g>`;
  gDraw(zone('fence', 24, 20, 350, 210, seg + sign(200, 214, 'The fence')) + zone('pat', 384, 20, 262, 210, pats + sign(515, 214, 'Patterns')) + zone('tri', 696, 452, 280, 184, tris + sign(836, 622, 'Triangle tiles')) + zone('round', 660, 20, 280, 210, rnd + sign(800, 214, 'Round the beds')) + zone('grow', 24, 246, 224, 196, sq + sign(136, 430, 'The flower bed')) + zone('path', 262, 246, 236, 196, path + sign(380, 430, 'The path')) + zone('carrots', 506, 246, 236, 196, car + sign(622, 430, 'The carrots')) + zone('sit', 750, 246, 226, 196, sit + sign(862, 430, 'Brenda\'s corner')) + zone('sq', 24, 452, 280, 184, sqs + sign(164, 622, 'Not square!')) + zone('plot', 320, 450, 360, 186, mine + sign(500, 622, 'My plot'))
    + (want ? `<g class="gwant" pointer-events="none">${gC(...at[want[0]], 25, '#ff6b5e', `stroke="${G_INK}" stroke-width="4"`)}${gT(at[want[0]][0], at[want[0]][1] + 13, '!', 38, '#fff')}</g>` : '')
);
  // Two sheep. They run when she comes near.
  const spots = [[310, 600], [975, 225], [655, 215], [30, 235], [692, 470]], herd = [hole >= 0 ? [72 + hole * 40, 142] : spots[0], spots[1]], els = herd.map((s, i) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = sheepArt(0, 0, .8, 'gchew' + (i ? ' late' : '')); g.style.transition = 'transform .5s ease-out'; GD.pic.querySelector('.gsheep').append(g); return g; }), put = i => { els[i].style.transform = `translate(${herd[i][0]}px, ${herd[i][1]}px)`; }; herd.forEach((_, i) => put(i));
  gBf(500, 578, 0, ''); GD.walk = p => herd.forEach((s, i) => { if (Math.hypot(s[0] - p.x, s[1] - p.y) > 105) return; const free = spots.filter(q => !herd.includes(q) && Math.hypot(q[0] - p.x, q[1] - p.y) > 200); if (!free.length) return; herd[i] = free[Math.floor(Math.random() * free.length)]; put(i); pop(230); });
  GD.tap = id => { pop(620); gBed(id); };
  gSay(G_IDLE[all === 0 ? 0 : !want ? 4 : f >= 8 ? 2 : 1 + 2 * (all % 2)], want ? [h('div', { class: 'btns' }, gBtn('What do you need? ▸', () => gJob(...want), 'go'))] : []);
  GD.foot.replaceChildren(gBtn('👋 Bye, Grandad!', closeGarden, 'gbye'));
}
function gBed(b) { if (b === 'plot') return gPlot(); const n = BEDS[b].jobs.findIndex((_, i) => !gDone(b, i)); gJob(b, Math.max(0, n)); }
function gJob(b, i) {
  gClear(); gBf(60, 620, 300, ''); GD.job = { b, i, miss: 0 }; const nag = document.querySelector('.gnag'); if (nag) nag.remove(); GD.who = BEDS[b].who || 'grandad'; GD.nt = !!BEDS[b].nt; const J = BEDS[b].jobs[i]; if (penStop) penStop(); stopVox();
  GD.foot.replaceChildren(BEDS[b].bye ? gBtn('👋 ' + BEDS[b].bye, closeGarden, 'gbye') : gBtn('◂ The garden', gHome, 'gbye'), h('span', { class: 'gjobs' }, ...BEDS[b].jobs.map((_, k) => gBtn(k + 1, () => gJob(b, k), (k === i ? 'on ' : '') + (gDone(b, k) ? 'did' : '')))));
  if (BEDS[b].play) return BEDS[b].play(J);
  ({ fence: J.saw ? gSaw : gFence, path: gPath, carrots: gCarrots, grow: gGrow, round: gRound, sq: gSquare, pat: J.pull ? gPull : gTiles, tri: gTiles, sit: gSit })[b](J);
}
// The job is right. sum: what she did, in numbers.
// Everybody in the picture hops, and bits of paper fly. Or they shake their heads.
function gCheer(yes) {
  const svg = GD.pic.querySelector('.glay svg'), over = GD.pic.querySelector('.gover svg'); if (!svg) return;
  svg.classList.remove('gwon', 'gno'); void svg.getBoundingClientRect(); svg.classList.add(yes ? 'gwon' : 'gno'); if (!yes) return;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), cs = ['#ff6b5e', '#ffd45e', '#8fd0c0', '#f59ab8', '#8fb8f0', '#fff']; g.setAttribute('class', 'gyay');
  g.innerHTML = Array.from({ length: 34 }, (_, i) => `<rect x="${(i * 173) % 1000}" y="-40" width="${12 + i % 3 * 5}" height="22" rx="3" fill="${cs[i % 6]}" stroke="${G_INK}" stroke-width="2" style="--dx:${(i * 67) % 160 - 80}px;--r:${(i * 97) % 720 - 360}deg;animation-delay:${(i * 53) % 600}ms"/>`).join(''); over.append(g); setTimeout(() => g.remove(), 2700);
}
function gWin(text, sum, extra) {
  const { b, i, miss } = GD.job, key = b + ':' + i, plot = !BEDS[b].bye, first = !S.garden.done[key], next = BEDS[b].jobs[i + 1]; S.garden.done[key] = 1; track('ma:' + b, !miss, sum); const got = earn(first ? 4 : 1, 'Garden: ' + sum); GD.key = GD.tap = GD.drag = GD.drop = GD.slide = null; GD.pic.querySelector('.gcarry').innerHTML = ''; tune([72, 76, 79, 84], .08);
  [...GD.foot.querySelectorAll('.gjobs button')][i].classList.add('did');
  gSay(text, [h('div', { class: 'gsum' }, sum.includes(', ') ? sum.split(', ').map(q => q.replace(/ /g, '\u00a0')).join(', ') : sum, h('small', { class: 'noruby' }, ' +' + got + ' 🪙')), extra, h('div', { class: 'btns' }, plot && gNext(b) ? gBtn('What next, Grandad? ▸', () => gJob(...gNext(b)), 'go') : next ? gBtn(gL('One more ▸', '下一個 ▸'), () => gJob(b, i + 1), 'go') : BEDS[b].bye ? gBtn('👋 ' + BEDS[b].bye, closeGarden) : gBtn('The garden ▸', gHome, 'go'))], J_who(b, i)); gNag(); gCheer(true);
}
/* She can stop in the middle of a story to help, for as long as she likes. But somebody in that story will come and ask. Tap them to go back. Nobody makes her. */
const NAGS = {
  ep1: ['The robber is getting away!', 'I found a clue! I think. It may be gum.'], ep3: ['The Baron will not catch himself!', 'I think I saw something green. Come on!'], ep4: ['We have a mystery, you know!', 'Butterfly! It is VERY hot, and I am a bit melty. All of us are.'],
  ep5: ['Butterfly! The TYPHOON!', 'My hat has gone. The hat stand has gone. Come ON!'], ep6: ['Are we going? I have my towel on and all.', 'The sea is going to go home without us!'], ep7: ['外公 has gone off again!', 'I have lost 外公 two more times. Come back!'],
  ep8: ['小龍 is hungry again!', '小龍 has asked nine more things. I only know two.'], ep9: ['Dinner is getting cold!', 'I have had your dinner. Sorry. There is more.'], ep10: ['Psst! Did you hear that song?', 'It is the song again! Or it is my tummy.'], ep11: ['Dusty is up to something!', 'You need to come and see what Dusty did now.'],
  any: ['Butterfly! Are you coming?', 'We are all still here, you know.', 'I have had a nap and a snack. Are you done?', 'Take your time. I will just sit here and get old.'], zh: ['蝴蝶！快回來！', '我們在等你！', '你還在玩？', '我睡了一覺。你還在這裡！']
};
function gNag() {
  const at = S.story && S.story.cur; if (S.mode !== 'story' || !at || at.ep === 'free' || !EP || EP.id !== at.ep || !EP.scenes[at.scene]) return;
  const n = GD.nags = (GD.nags || 0) + 1; if (n % 2 === 0) return; const cast = (EP.scenes[at.scene].cast || []).filter(w => ART[w] && CAST[w] && w !== 'bf' && w !== GD.who), who = cast[(n >> 1) % (cast.length || 1)] || 'bf';
  const L = CAST[who].zh && who !== 'bao' ? NAGS.zh : [...(NAGS[EP.id] || []), ...NAGS.any], t = L[(n >> 1) % L.length];
  const old = document.querySelector('.gnag'); if (old) old.remove(); G_box().append(h('button', { class: 'gnag', onclick: closeGarden }, faceOf(who), h('span', {}, who === 'bf' ? 'I have a story to get back to!' : t))); pop(700);
}
const J_who = (b, i) => BEDS[b].jobs[i].by || BEDS[b].who;
const an = n => (n === 8 || n === 11 || n === 18 ? 'an ' : 'a ') + n;
const gPick = a => a[GD.job.miss % a.length];
function gMiss(text, ctl, who) { GD.job.miss++; pop(170); gSay(text, ctl, who); gCheer(false); }

/* ---------- The fence ---------- */
function gFence(J) {
  const n = J.gap, U = Math.min(92, 900 / (n + 1.6)), x0 = (1000 - n * U) / 2, y = 300, fixed = J.up || []; let put = [], free = J.same ? null : J.have.map((v, k) => ({ v, k })), over = 0;
  const sum = () => [...fixed, ...put.map(p => p.v)].reduce((a, v) => a + v, 0), eq = () => [...fixed, ...put.map(p => p.v)].join(' + ');
  const draw = () => {
    let x = x0, s = WIDE(y, '#8cc063') + sheepArt(over ? x0 + n * U + over * U * .5 + 40 : x0 + (sum() + (n - sum()) / 2) * U, y - 30, 1.15, over ? 'gbonk' : 'gchew') + (sum() === n && !over ? '' : '');
    if (sum() === n) s = WIDE(y, '#8cc063') + sheepArt(500, y - 120, 1.15);
    fixed.forEach(v => { s += fenceArt(x, y, v, U, v, '', '#cfc4b4'); x += v * U; });
    put.forEach((p, k) => { s += fenceArt(x, y, p.v, U, p.v, `data-m="off${k}" class="gtap"`); x += p.v * U; });
    s += [x0 - 14, x0 + n * U].map(q => gR(q, y - 165, 14, 180, '#7a5236', 4, `stroke="${G_INK}" stroke-width="3"`)).join('');
    for (let k = 0; k <= n; k++) s += `<path d="M${x0 + k * U} ${y + 16} v14" stroke="${G_INK}" stroke-width="4"/>` + (n < 13 || !(k % 2) ? gT(x0 + k * U, y + 58, k, 24) : '');
    // The pile. A plank is as long down here as it is up there.
    let px = 40, py = y + 84; const pile = J.same ? J.same.map(v => ({ v, k: 's' + v })) : free;
    pile.forEach(p => { const w = p.v * U; if (px + w > 970) { px = 40; py += 62; } s += plankArt(px, py, w, p.v, `data-m="on${p.k}" class="gtap"`); px += w + 16; });
    gDraw(s, G_SKY); sumEl.textContent = put.length || fixed.length ? eq() : '?';
  };
  const sumEl = h('div', { class: 'gsum' }), ctl = () => [sumEl, h('div', { class: 'btns' }, gBtn('Let the sheep in ▸', test, 'go'))];
  const test = () => { const d = n - sum(); gMiss(gPick(['There is still a gap of ' + d + '. Brenda walks out. She has my hat.', 'A gap of ' + d + '! Brenda is out. She is on the bus.', 'The gap is ' + d + '. Brenda is in the kitchen. She has the good cheese.']), ctl()); };
  const way = () => {
    const W = S.garden.ways['f' + n] = S.garden.ways['f' + n] || [], v = put[0].v, fresh = !W.includes(v), all = Array.from({ length: 6 }, (_, k) => k + 1).filter(k => n % k === 0).length; if (fresh) W.push(v);
    gWin(W.length === all ? 'That is every way there is! 5 will never do it. I have tried.' : J.win, put.length + ' lots of ' + v + ' = ' + n, W.length < all ? h('div', { class: 'btns' }, gBtn('Do it with a different plank', () => gJob('fence', GD.job.i))) : null);
  };
  GD.drop = (id, p0) => {
    if (over) return;
    if (id.startsWith('off')) { if (p0 && p0.y < y + 60) return; const [p] = put.splice(+id.slice(3), 1); if (free) free.push(p); pop(300); return draw(); }
    if (p0 && p0.y > y + 70) return;   // back on the pile
    const v = J.same ? +id.slice(3) : 0, p = J.same ? { v } : free.splice(free.findIndex(q => 'on' + q.k === id), 1)[0]; if (J.same && put[0] && put[0].v !== v) put = [];   // another sort: start again with that one
    put.push(p); pop(420 + sum() * 12); over = Math.max(0, sum() - n); draw();
    if (over) { const k = over; gMiss(gPick(['That is ' + k + ' too long. It pokes Brenda. Brenda pokes it back.', 'It sticks out by ' + k + '. Brenda has a scratch on it. Ahh.', k + ' too long! Now it is in the next garden. They say hello.']), ctl()); return gLater(() => { put.pop(); if (free) free.push(p); over = 0; draw(); }, 1700); }
    if (sum() === n) { GD.drop = null; J.same ? way() : gWin(J.win, eq() + ' = ' + n); }
  };
  gSay(J.say, ctl()); draw();
}
function gSaw(J) {
  const n = J.saw, U = Math.min(80, 860 / (n + 1)), x0 = (1000 - n * U) / 2, y = 250; let cut = 0, ok = false, at = 0;
  const gx = J.gaps.map((g, i) => J.line ? x0 : i ? 1000 - 70 - g * U : 70);
  const draw = () => {
    let s = WIDE(y, '#8cc063');
    J.gaps.forEach((g, i) => { const x = gx[i]; if (!ok) s += sheepArt(x + g * U / 2, y - 30, 1.1, 'gchew' + (i ? ' late' : '')); if (ok) s += fenceArt(x, y, g, U, g); s += [x - 14, x + g * U].map(q => gR(q, y - 160, 14, 175, '#7a5236', 4, `stroke="${G_INK}" stroke-width="3"`)).join('') + gT(x + g * U / 2, y + 44, g, 36); });
    const py = 410; if (!cut) {
      s += plankArt(x0, py, n * U, '') + gT(500, py + 104, n, 36); for (let k = 1; k < n; k++) s += `<path d="M${x0 + k * U} ${py} v${k === at ? 44 : 16}" stroke="${k === at ? '#c2416b' : G_INK}" stroke-width="${k === at ? 6 : 3}"/>`;
      s += `<g data-s="saw" class="gtap">${gR(x0 - 40, py - 90, n * U + 80, 150, 'transparent')}<text x="${x0 + at * U}" y="${py - 6}" font-size="70" text-anchor="middle">🪚</text></g>`;
    } else if (!ok) s += plankArt(x0 - 14, py, cut * U, cut) + plankArt(x0 + cut * U + 14, py, (n - cut) * U, n - cut); else if (!J.gaps[1]) s += plankArt(x0 + J.gaps[0] * U + 20, py + 60, (n - J.gaps[0]) * U, n - J.gaps[0], '', '#cfa57a');
    gDraw(s, G_SKY);
  };
  const slide = (p, done) => { const k = Math.max(0, Math.min(n, Math.round((p.x - x0) / U))); gBf(x0 + k * U + 70, 420); if (k !== at) { at = k; pop(300 + k * 20); draw(); } if (done && at > 0 && at < n) saw(at); };
  const saw = id => {
    cut = +id; const a = cut, b = n - cut, g = J.gaps; GD.slide = null; hotSound('swish'); ok = g[1] ? a === g[0] || a === g[1] : a === g[0] || b === g[0]; draw();
    if (ok) return gWin(J.win, g[1] ? n + ' = ' + g[0] + ' + ' + g[1] : n + ' - ' + (n - g[0]) + ' = ' + g[0]);
    gMiss(gPick(['Now I have ' + an(a) + ' and ' + an(b) + '. They do not fit. I will use them to stir the tea.', 'I got ' + an(a) + ' and ' + an(b) + '! Not what I need. Brenda says thank you for the snack.', 'I got ' + an(a) + ' and ' + an(b) + '. Never mind. I have a lot of planks. I have a problem.']));
    gLater(() => { cut = at = 0; draw(); GD.slide = slide; }, 2300);
  }; GD.slide = slide;
  gSay(J.say); draw();
}

/* ---------- Patterns and triangle tiles ---------- */
const TINT = { y: LAYER[0], p: LAYER[1], b: LAYER[2], v: LAYER[3], o: LAYER[4], g: LAYER[5] }, TINT_N = { y: 'yellow', p: 'pink', b: 'blue', v: 'purple', o: 'orange', g: 'green' };
// The tiles of a job, each with its corners. Two tiles touch when they share a side.
function gShapes(J) {
  const sq = (x, y, u) => [[x, y], [x + u, y], [x + u, y + u], [x, y + u]], H = Math.sqrt(3) / 2, up = (x, y, s) => [[x, y], [x + s, y], [x + s / 2, y - s * H]], down = (x, y, s) => [[x, y - s * H], [x + s, y - s * H], [x + s / 2, y]];
  if (J.row) { const u = Math.min(100, 900 / J.len); return Array.from({ length: J.len }, (_, i) => sq(500 + (i - J.len / 2) * u, 240 - u / 2, u)); }
  if (J.board) { const [w, h] = J.board, u = 120; return gGrid(w, h).map(([x, y]) => sq(500 + (x - w / 2) * u, 40 + y * u, u)); }
  if (J.tri === 'strip') { const s = 220; return Array.from({ length: J.n }, (_, i) => (i % 2 ? down : up)(500 - (J.n + 1) * s / 4 + i * s / 2, 330, s)); }
  if (J.tri === 'big') { const s = [0, 0, 230, 165, 128][J.n], out = []; for (let r = 0; r < J.n; r++) for (let k = 0; k < 2 * r + 1; k++) out.push((k % 2 ? down : up)(500 - (r + 1) * s / 2 + k * s / 2, 30 + (r + 1) * s * H, s)); return out; }
  if (J.tri === 'cut') { const u = 190; return gGrid(J.w, J.h).flatMap(([x, y]) => { const a = 500 + (x - J.w / 2) * u, b = 40 + y * u; return [[[a, b], [a + u, b], [a, b + u]], [[a + u, b], [a + u, b + u], [a, b + u]]]; }); }
  const R = J.tri === 'hex' ? 215 : 128, cx = 500, cy = J.tri === 'hex' ? 235 : 245, at = (k, r) => [cx + r * Math.cos(k * Math.PI / 3), cy + r * Math.sin(k * Math.PI / 3)], hex = [0, 1, 2, 3, 4, 5].map(k => [[cx, cy], at(k, R), at(k + 1, R)]);
  return J.tri === 'hex' ? hex : [...hex, ...[0, 1, 2, 3, 4, 5].map(k => [at(k, R), at(k + 1, R), at(k + .5, 2 * R * H)])];
}
/* Pick up a colour (a tap or a drag from its pile), then put it down. Sweeping puts down more. */
function gTiles(J) {
  const T = gShapes(J), cols = J.row ? [...new Set(J.row)] : [...J.cols], unit = J.row && [...J.row], fix = i => J.given && i < J.given, on = T.map((_, i) => fix(i) ? unit[i % unit.length] : null); let col = null, bad = [];
  const mid = p => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length], key = q => q.map(Math.round).join(), touch = (a, b) => a.filter(q => b.some(z => Math.hypot(z[0] - q[0], z[1] - q[1]) < 3)).length === 2, path = p => 'M' + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L') + ' Z';
  const tile = (p, c, o = '') => { const [x, y] = mid(p); return p.length === 4 ? `<path d="${path(p)}" fill="#a5744a" stroke="${G_INK}" stroke-width="3" ${o}/>` + flowerArt(x - (p[1][0] - p[0][0]) / 2, y - (p[1][0] - p[0][0]) / 2, p[1][0] - p[0][0], TINT[c]) : `<path d="${path(p)}" fill="${TINT[c]}" stroke="${G_INK}" stroke-width="4" stroke-linejoin="round" ${o}/>`; };
  const icon = c => J.tri ? tile([[-26, 20], [26, 20], [0, -26]], c) : flowerArt(-28, -28, 56, TINT[c]);
  const draw = () => {
    let s = LAWN + T.map((p, i) => `<g data-g="${i}" class="gtap">${on[i] ? tile(p, on[i]) : `<path d="${path(p)}" fill="#b98a5e" stroke="#7a5236" stroke-width="3" stroke-dasharray="10 8" stroke-linejoin="round"/>`}</g>`).join('') + bad.map(i => `<path d="${path(T[i])}" fill="none" stroke="#ff3b30" stroke-width="9" stroke-linejoin="round" class="godd" pointer-events="none"/>`).join('');
    cols.forEach((c, k) => { const x = 500 + (k - (cols.length - 1) / 2) * 190; s += `<g data-m="${c}" class="gtap">${gR(x - 76, 510, 152, 116, col === c ? '#ffe27a' : '#c98d52', 20, `stroke="${G_INK}" stroke-width="${col === c ? 7 : 4}"`)}<g transform="translate(${x} 568) scale(1.35)">${icon(c)}</g></g>`; });
    gDraw(s, '');
  };
  const pick = c => { col = c; GD.pic.querySelector('.gcarry').innerHTML = `<g transform="translate(40 -46) scale(.7)">${icon(c)}</g>`; };
  const put = i => { if (!col || fix(i) || on[i] === col) return; on[i] = col; bad = []; pop(420 + i * 14); const [x, y] = mid(T[i]); gBf(x, y + 30, 90); draw(); };
  const inside = (p, q) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p.y) !== (q[j][1] > p.y) && p.x < (q[j][0] - q[i][0]) * (p.y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) r = !r; return r; };
  GD.drop = (c, p) => { pick(c); const i = p ? T.findIndex(q => inside(p, q)) : -1; if (i >= 0) put(i); draw(); }; GD.tap = GD.drag = id => { if (col) put(+id); else pop(200); };
  const ctl = () => [h('div', { class: 'gtip' }, 'Pick a colour. Then put it down.'), h('div', { class: 'btns' }, gBtn('Done ▸', test, 'go'))];
  const test = () => {
    if (on.some(c => !c)) return gMiss(gPick(['There are still some holes. Brenda has one foot in one.', 'It is not full yet. A frog has moved in.']), ctl());
    if (unit) { const w = on.findIndex((c, i) => c !== unit[i % unit.length]); if (w >= 0) { bad = [w]; draw(); return gMiss(gPick(['Something went funny here. Say it out loud with me: ', 'Not that one! It goes: ']) + unit.map(c => TINT_N[c]).join(', ') + '.', ctl()); } }
    else for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) if (on[i] === on[j] && touch(T[i], T[j])) { bad = [i, j]; draw(); return gMiss(gPick(['Two ' + TINT_N[on[i]] + ' ones are touching! Now they will talk all night.', 'These two are the same, and they are side by side. There will be a fight.']), ctl()); }
    GD.drop = GD.tap = GD.drag = null; GD.pic.querySelector('.gcarry').innerHTML = ''; gBf(60, 620, 400); tune([72, 79], .08); ask('That is it! ');
  };
  const ask = t => gSay(t + J.q, [gPad('That many ▸', v => v === J.a ? gWin(J.win, J.sum) : gMiss(gPick(['Not ' + v + '. Count them again. Brenda will help. No, she will not.', v + '? I got a different number. I used my toes.']), [h('div', { class: 'btns' }, gBtn('Try again', () => ask(''), 'go'))]))]);
  gSay(J.say, ctl()); draw();
}
/* Pull the end of the bed until every row stops at the end of its pattern. */
function gPull(J) {
  const u = 64, x0 = 40, max = 13, R = J.pull.map(r => [...r]), y0 = R.length > 1 ? 170 : 220; let k = J.len, done = false;
  const draw = () => {
    let s = LAWN; R.forEach((r, j) => { const y = y0 + j * 130; for (let i = 0; i < k; i++) s += gR(x0 + i * u, y, u, u, '#a5744a', 0, 'stroke="#8a5d38" stroke-width="2"') + flowerArt(x0 + i * u, y, u, TINT[r[i % r.length]]);
      if (done) for (let i = 0; i < k; i += r.length) s += `<path d="M${x0 + i * u + 7} ${y + u + 8} v10 h${r.length * u - 14} v-10" stroke="${G_INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; });
    const hx = x0 + k * u + 40, hy = y0 + (R.length > 1 ? 97 : u / 2); if (!done) s += `<g data-s="end" class="gtap">${gR(hx - 36, hy - 80, 90, 160, 'transparent')}${gC(hx, hy, 32, '#ffc93c', `stroke="${G_INK}" stroke-width="4"`)}<path d="M${hx - 18} ${hy} h36 M${hx - 10} ${hy - 8} l-9 8 l9 8 M${hx + 10} ${hy - 8} l9 8 l-9 8" stroke="${G_INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    gDraw(s, '');
  };
  GD.slide = p => { const v = Math.max(1, Math.min(max, Math.round((p.x - 40 - x0) / u))); gBf(x0 + v * u + 60, y0 + 250); if (v !== k) { k = v; pop(340 + k * 20); draw(); } };
  const ctl = () => [h('div', { class: 'btns' }, gBtn('It finishes! ▸', test, 'go'))], pull = GD.slide;
  const test = () => {
    const off = R.filter(r => k % r.length); if (off.length) return gMiss(off.length < R.length ? 'One row finishes. The other one stops in the middle! It is not happy.' : gPick(['It stops in the middle! It is like a joke with no ...', 'It is not at the end yet. The last bit wants its friends.']), ctl());
    if (J.times && k !== J.times * R[0].length) return gMiss('It finishes! But I want it to go ' + J.times + ' times. Not more, not less.', ctl());
    done = true; GD.slide = null; draw(); gBf(60, 620, 400); tune([72, 79], .08); ask('It finishes! ');
  };
  const two = R.length > 1, want = two || J.times ? k => k : k => k / R[0].length;
  const ask = t => gSay(t + (two || J.times ? 'How long is the bed?' : 'How many times does the pattern go?'), [gPad('That many ▸', v => v === want(k) ? gWin(J.win, R.map(r => k / r.length + ' × ' + r.length + ' = ' + k).join(', ')) : gMiss(gPick(['Not ' + v + '. Have one more look.', v + '? I do not think so. But I do not have my glasses on.']), [h('div', { class: 'btns' }, gBtn('Try again', () => ask(''), 'go'))]))]);
  gSay(J.say, ctl()); draw();
}
/* ---------- Make it square ---------- */
// more: she can put new ones in. less: she can take them off. Neither: just move them. She says when it is square, and then how many that was.
function gSquare(J) {
  const u = 78, x0 = 34, y0 = 34, MW = 9, MH = 6, start = J.at.length, hi = J.more ? 54 : start, lo = J.less ? 1 : start, ox = J.at.some(c => c[0] > 5) ? 0 : 1; let bed = J.at.map(([x, y]) => [x + ox, y + 1]);
  const has = (x, y) => bed.findIndex(c => c[0] === x && c[1] === y), one = (x, y, k) => flowerArt(x, y, u, LAYER[k % 6]);
  const size = () => { const xs = bed.map(c => c[0]), ys = bed.map(c => c[1]), w = Math.max(...xs) - Math.min(...xs) + 1, d = Math.max(...ys) - Math.min(...ys) + 1; return { w, d, full: w * d === bed.length }; };
  const draw = () => {
    let s = LAWN; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) s += gR(x0 + x * u, y0 + y * u, u, u, '#9acb70', 0, 'stroke="#86b95e" stroke-width="2"');
    bed.forEach(([x, y], k) => { s += `<g data-m="${k}" class="gtap">${gR(x0 + x * u, y0 + y * u, u, u, '#a5744a', 0, 'stroke="#8a5d38" stroke-width="2"')}${one(x0 + x * u, y0 + y * u, k < start ? 1 : 2)}</g>`; });
    if (hi !== lo) { s += gR(768, 150, 206, 260, '#c98d52', 22, `stroke="${G_INK}" stroke-width="5"`) + [0, 1, 2, 3].map(k => (J.more || k < start - bed.length) ? flowerArt(786 + (k % 2) * 84, 176 + Math.floor(k / 2) * 100, 84, LAYER[J.more ? 2 : 1]) : '').join(''); if (bed.length < hi) s += `<g data-m="new" class="gtap">${gR(768, 150, 206, 260, 'transparent')}<g class="gone">${flowerArt(829, 226, 84, LAYER[J.more ? 2 : 1])}</g></g>`; }
    gDraw(s, '');
  };
  GD.drop = (id, p) => {
    const k = id === 'new' ? -1 : +id, out = p ? p.x > 750 : k >= 0;
    if (out) { if (k < 0) return; if (bed.length <= lo) { if (p) gMiss(J.more ? 'No, no! I want more, not less.' : 'I like that one! Just move them.', ctl()); return; } bed.splice(k, 1); pop(260); return draw(); }
    if (!p) return; const x = Math.floor((p.x - x0) / u), y = Math.floor((p.y - y0) / u); if (x < 0 || y < 0 || x >= MW || y >= MH || has(x, y) >= 0) return;
    if (k < 0) bed.push([x, y]); else bed[k] = [x, y]; pop(420 + bed.length * 8); draw();
  };
  const ctl = () => [h('div', { class: 'btns' }, gBtn('It is square! ▸', test, 'go'))];
  const test = () => {
    const z = size(), n = Math.abs(bed.length - start), drop = GD.drop;
    if (!z.full) return gMiss(gPick(['It has a hole in it, or a bit that sticks out. Brenda is laughing at it.', 'Hmm. If I shut one eye it is square. No. It is not.']), ctl());
    if (z.w !== z.d) return gMiss('It goes ' + z.w + ' across and ' + z.d + ' down. ' + gPick(['A square has to be the same both ways.', 'That is a door, mate. I want a square.']), ctl());
    if (z.w < 2) return gMiss('One flower! Well, yes. That is a square. But come on.', ctl());
    if (J.few && n > J.few) return gMiss('It is square! But you took off a lot. Can you do it and take off fewer?', ctl());
    GD.drop = null; const up = bed.length > start, ask = t => gSay(t, [gPad('That many ▸', v => { if (v === (n || bed.length)) return gWin(J.win, n ? start + (up ? ' + ' : ' - ') + n + ' = ' + bed.length : z.w + ' rows of ' + z.w + ' = ' + bed.length); gMiss(gPick(['Not ' + v + '. I counted on my toes. Have one more go.', v + '? Hmm. Brenda is shaking her head.']), [h('div', { class: 'btns' }, gBtn('Try again', () => ask(q), 'go'))]); })]);
    const q = n ? 'How many did you ' + (up ? 'put in?' : 'take off?') : 'How many flowers are in it?'; ask('It is square! ' + q);
  };
  gBf(870, 600); gSay(J.say, ctl()); draw();
}
/* ---------- A fence round a bed ---------- */
// The straight sides of any shape: { x, y, n, v } from the corner x, y, n long, going down (v) or across
function gSides(at) {
  const has = new Set(at.map(c => c.join())), on = (x, y) => has.has(x + ',' + y), E = {};
  at.forEach(([x, y]) => [[0, -1, x, y, 0], [0, 1, x, y + 1, 0], [-1, 0, x, y, 1], [1, 0, x + 1, y, 1]].forEach(([a, b, ex, ey, v]) => { if (!on(x + a, y + b)) (E[[v, v ? ex : ey, a, b]] = E[[v, v ? ex : ey, a, b]] || []).push(v ? ey : ex); }));
  return Object.entries(E).flatMap(([k, l]) => { const [v, c] = k.split(',').map(Number), out = []; l.sort((p, q) => p - q).forEach(p => { const z = out[out.length - 1]; if (z && z.a + z.n === p) z.n++; else out.push({ a: p, n: 1 }); }); return out.map(z => v ? { x: c, y: z.a, n: z.n, v } : { x: z.a, y: c, n: z.n, v }); });
}
/* Three steps, and only what she needs for each is in the picture: 1 saw a bit off the plank, 2 put it on a side, 3 (it lies down in a line by itself) how long is it all?
   She can not get stuck: a bit that is too long for every side goes back on the plank, and so does any bit she taps on the bed. */
function gRound(J) {
  const sides = gSides(J.at), all = sides.reduce((a, q) => a + q.n, 0), W = Math.max(...J.at.map(c => c[0])) + 1, H = Math.max(...J.at.map(c => c[1])) + 1, U = Math.min(68, 910 / (all + 2)), x0 = 500 - W * U / 2, y0 = 196 - H * U / 2, SY = 508, LY = 430, PX = (1000 - (all + 2) * U) / 2, INK = `stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"`;
  let bits = [], stock = all + 2, at = 0, n = 0, done = false, busy = false;
  const of = w => bits.filter(b => b.at === w), used = w => of(w).reduce((a, b) => a + b.v, 0), room = i => sides[i].n - used(i), full = () => sides.every((_, i) => !room(i)), loose = () => of('loose')[0];
  const tag = (x, y, v) => gC(x, y, 18, '#fff', `stroke="${G_INK}" stroke-width="2.5"`) + gT(x, y + 9, v, 25);
  // A flat bit of plank, with a mark at every step, so she can count along it.
  const flat = (x, y, v, o = '') => `<g ${o}>${gR(x + 1.5, y, v * U - 3, 44, '#e3b27c', 6, INK)}<path d="M${x + 10} ${y + 13} h${v * U - 20} M${x + 16} ${y + 32} h${v * U - 32}" stroke="#c98d52" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="26 12"/>${Array.from({ length: v - 1 }, (_, k) => `<path d="M${x + (k + 1) * U} ${y} v44" stroke="${G_INK}" stroke-width="2.5"/>`).join('')}${tag(x + v * U / 2, y + 22, v)}</g>`;
  // The same bit when it is up: palings, one for each half step. Down the side of the bed we see it from the end.
  const up = (b, x, y, down) => { const l = b.v * U, p = U / 2;
    return `<g data-m="${b.id}" class="gtap">${down ? gR(x - 24, y, 48, l, 'transparent') + gR(x - 5, y - 26, 10, l + 22, '#c98d52', 3, INK) + Array.from({ length: b.v * 2 }, (_, k) => `<path d="M${x - 9} ${y + (k + 1) * p - 4} v-30 l9 -9 l9 9 v30Z" fill="#f3d3a4" ${INK}/>`).join('') + tag(x, y + l / 2 - 12, b.v)
      : gR(x, y - 46, l, 54, 'transparent') + Array.from({ length: b.v * 2 }, (_, k) => `<path d="M${x + k * p + 3} ${y + 4} v-34 l${p / 2 - 3} -10 l${p / 2 - 3} 10 v34Z" fill="#f3d3a4" ${INK}/>`).join('') + gR(x + 2, y - 22, l - 4, 11, '#c98d52', 3, INK) + tag(x + l / 2, y - 16, b.v)}</g>`; };
  const draw = () => {
    const L = loose(), sheep = done ? sheepArt(120, 330, 1.35, 'gchew') : sheepArt(x0 - 120, y0 + H * U / 2 + 10, 1.35, 'gchew');
    // The bed, then the fence: the far sides first, so the near ones stand in front.
    let s = LAWN + J.at.map(([x, y]) => gR(x0 + x * U - 7, y0 + y * U - 7, U + 14, U + 14, '#7a5236', 7)).join('') + J.at.map(([x, y]) => gR(x0 + x * U - .5, y0 + y * U - .5, U + 1, U + 1, '#a5744a') + gR(x0 + x * U + 3, y0 + y * U + 3, U - 6, U - 6, '#b98a5e', 8) + flowerArt(x0 + x * U + 2, y0 + y * U + 2, U - 4, LAYER[y % 6])).join('');
    // Where fence still has to go. When she has a bit in her hand, the sides it can go on light up.
    if (!done) sides.forEach((q, i) => { const g = room(i); if (!g) return; const a = used(i) * U, X = x0 + q.x * U + (q.v ? 0 : a), Y = y0 + q.y * U + (q.v ? a : 0), lit = L && L.v <= g; s += `<path d="M${X} ${Y} ${q.v ? 'v' : 'h'}${g * U}" stroke="${lit ? '#ffc93c' : '#fff'}" stroke-width="${lit ? 17 : 11}" stroke-linecap="round" ${lit ? 'class="godd"' : ''}/><path d="M${X} ${Y} ${q.v ? 'v' : 'h'}${g * U}" stroke="${G_INK}" stroke-width="3" stroke-dasharray="9 8"/>`; });
    if (!done || busy) sides.map((q, i) => [q, i]).sort((a, b) => (a[0].y + (a[0].v ? a[0].n - .5 : 0)) - (b[0].y + (b[0].v ? b[0].n - .5 : 0))).forEach(([q, i]) => { let k = 0; of(i).forEach(b => { s += q.v ? up(b, x0 + q.x * U, y0 + (q.y + k) * U, true) : up(b, x0 + (q.x + k) * U, y0 + q.y * U, false); k += b.v; }); });
    s += sheep;
    if (done && !busy) {   // all of it in one line
      const w = all * U, X = 500 - w / 2; let x = X; s += gR(X - 18, LY - 16, w + 36, 76, '#fff3c4', 14, INK); bits.forEach(b => { s += flat(x, LY, b.v); x += b.v * U; });
    } else if (!done) {
      if (L) s += flat(500 - L.v * U / 2, 396, L.v, `data-m="${L.id}" class="gtap"`) + `<path d="M500 384 v-26 m-11 12 l11 -13 l11 13" stroke="${G_INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" class="godd"/>`;
      // The plank on its two stands, with the saw. While a bit waits for its side the saw has a rest.
      s += [PX + 40, PX + Math.max(2, stock) * U - 40].map(x => `<path d="M${x - 20} ${SY + 92} L${x} ${SY + 38} L${x + 20} ${SY + 92} M${x - 26} ${SY + 42} h52" stroke="#7a5236" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
      s += `<g ${L ? 'opacity=".55"' : ''}>${gR(PX, SY, stock * U, 44, '#d9a066', 6, INK)}<path d="M${PX + 12} ${SY + 32} h${stock * U - 24}" stroke="#b98048" stroke-width="2.5" stroke-dasharray="40 16" stroke-linecap="round"/>${at ? gR(PX, SY, at * U, 44, '#ffe27a', 6, INK) : ''}`; for (let k = 1; k < stock; k++) s += `<path d="M${PX + k * U} ${SY} v${k === at ? 44 : 20}" stroke="${k === at ? '#c2416b' : G_INK}" stroke-width="${k === at ? 6 : 3}"/>`; s += '</g>';
      if (at) s += tag(PX + at * U / 2, SY + 22, at);
      if (!L) s += `<g data-s="saw" class="gtap">${gR(PX - 60, SY - 86, stock * U + 120, 150, 'transparent')}<text x="${PX + at * U}" y="${SY - 4}" font-size="76" text-anchor="middle">🪚</text>${at ? '' : `<path d="M${PX + 56} ${SY - 34} h52 m-15 -13 l15 13 l-15 13" stroke="${G_INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" class="godd"/>`}</g>`;
    }
    gDraw(s, '');
  };
  // What to do now, in one short line under what he says.
  const tips = ['Pull the saw along the plank. Let go to cut.', 'Now put the bit on a side of the bed.'], tell = t => gSay(t, [h('div', { class: 'gtip gstepnow' }, h('b', { class: 'noruby' }, loose() ? '2' : '1'), ' ', tips[loose() ? 1 : 0]), bits.length && !loose() ? h('div', { class: 'btns' }, gBtn('Start again', () => gJob('round', GD.job.i))) : null]);
  const back = b => { bits = bits.filter(q => q !== b); stock += b.v; };
  const slide = (p, end) => {
    if (loose()) return; const k = Math.max(0, Math.min(stock, Math.round((p.x - PX) / U))); gBf(Math.min(960, PX + k * U + 74), SY + 24); if (k !== at) { at = k; pop(300 + k * 18); }
    if (end && at > 0) {
      const v = at, b = { id: 'b' + n++, v, at: 'loose' }; at = 0; hotSound('swish'); bits.push(b); stock -= v; const most = Math.max(...sides.map((_, i) => room(i)));
      if (v > most) { gMiss(gPick(['That is ' + v + ' long! No side needs one that long. I will stick it back on.', v + ' long? Brenda could walk on that. I will stick it back on.'])); busy = false; draw(); GD.slide = GD.drop = null; return gLater(() => { back(b); GD.slide = slide; GD.drop = drop; draw(); tell('Count the squares on one side. Then saw one just as long.'); }, 2600); }
      tell(sides.some((_, i) => room(i) === v) ? 'That is ' + v + ' long. Which side is ' + v + ' long?' : 'That is ' + v + ' long. It is a bit short! But you can put two bits on one side.'); gBf(850, 420, 300);
    } else if (end) at = 0; draw();
  };
  const drop = (id, p) => {
    const b = bits.find(q => q.id === id); if (!b) return; const was = b.at;
    const far = q => { const ax = x0 + q.x * U, ay = y0 + q.y * U; return q.v ? Math.hypot(p.x - ax, Math.max(ay - p.y, 0, p.y - ay - q.n * U)) : Math.hypot(p.y - ay, Math.max(ax - p.x, 0, p.x - ax - q.n * U)); };
    let i;
    if (!p) { if (was !== 'loose') { back(b); pop(240); draw(); return tell('OK, that one is back on the plank.'); } i = sides.findIndex((_, k) => room(k) === b.v); if (i < 0) i = sides.findIndex((_, k) => room(k) > b.v); }   // a tap: on to a side, or off it
    else if (p.y > SY - 30) { back(b); pop(240); draw(); return tell('OK, that one is back on the plank.'); }
    else { const near = sides.map((q, k) => [far(q), k]).filter(([d]) => d < 90).sort((a, c) => a[0] - c[0]).filter(([d], _, l) => d < l[0][0] + 14).map(a => a[1]); i = near.find(k => k === was || room(k) >= b.v); if (i === undefined) { draw(); if (near.length) { GD.job.miss++; pop(170); tell('That bit is too long for that side. It pokes Brenda in the bum. Try one more side.'); } return; } }
    if (i === was) return draw();
    bits = bits.filter(q => q !== b); b.at = i; bits.push(b); pop(440 + bits.length * 30); const left = room(i);
    if (!full()) { draw(); return tell(left ? 'It is on! But there is still a gap of ' + left + ' on that side.' : gPick(['It fits! Now do the next side.', 'It fits! Brenda is not happy.'])); }
    done = busy = true; GD.slide = GD.drop = null; draw(); tune([72, 79], .08); gBf(900, 330, 450); gSay('It goes all the way round! Now I need to know how long it is. Watch!');
    gLater(() => { busy = false; pop(300); draw(); ask('Here is all of the fence, in one long line. How long is it?'); }, 2200);
  };
  const ask = t => gSay(t, [gPad('That long ▸', v => {
    if (v === all) return gWin(J.win, bits.map(b => b.v).join(' + ') + ' = ' + all);
    gMiss(v < all ? gPick(['I got ' + v + ' from the shop. It did not go all the way round. Brenda is in there now.', v + '? It is longer than that. Add up all the bits.']) : gPick(['I got ' + v + ' from the shop. I have some left. I made Brenda a hat.', v + '? It is not that long. Add up all the bits.']), [h('div', { class: 'btns' }, gBtn('Try again', () => ask('Add up all the bits. How long is the fence?'), 'go'))]);
  })]);
  GD.slide = slide; GD.drop = drop; gBf(880, 300); tell(J.say); draw();
}
/* ---------- A number to say ---------- */
function gPad(label, then) {
  let v = ''; const out = h('b', { class: 'gnum noruby' }, '?'), go = gBtn(label, () => { if (v) then(+v); }, 'go'), press = k => { if (k === '⌫') v = v.slice(0, -1); else if (v.length < (BEDS[GD.job.b].nt ? 3 : 2)) v = v === '0' ? k : v + k; out.textContent = v || '?'; go.disabled = !v; pop(480); }; go.disabled = true;
  GD.key = k => { if (/^\d$/.test(k)) press(k); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter' && v) then(+v); };
  return h('div', { class: 'gpad' }, h('div', { class: 'gpadkeys noruby' }, ...'1234567890'.split('').map(k => gBtn(k, () => press(k))), gBtn('⌫', () => press('⌫'))), h('div', { class: 'gpadgo' }, out, go));
}
/* Squares to fill. First she says how many. Then Butterfly has just that many to carry, and walks where the finger goes and puts them down.
   Before that, walking over the squares counts them. A boot is a whole row. */
function gLay(o) {
  const { cells, u, rows = [] } = o, need = cells.length; let under = o.blind || o.under, blind = !!o.blind, marks = {}, n = 0, laid = new Set(), left = 0, laying = false; const mid = i => [cells[i][0] + u / 2, cells[i][1] + u * .7];
  const draw = (extra = '') => gDraw(under + (blind ? [] : cells).map((c, i) => `<g data-g="c${i}" class="gtap">${laid.has(i) ? o.art(c[0], c[1]) : gR(c[0] + 2, c[1] + 2, u - 4, u - 4, '#b98a5e', 6, 'stroke="#7a5236" stroke-width="3" stroke-dasharray="9 7"') + (marks[i] ? gT(c[0] + u / 2, c[1] + u * .66, marks[i], u * .46, '#fff') : '')}</g>`).join('')
    + rows.map((r, k) => `<g data-g="r${k}" class="gtap">${gC(r.x, r.y, 33, '#fffaf0', `stroke="${G_INK}" stroke-width="4"`)}<text x="${r.x}" y="${r.y + 13}" font-size="36" text-anchor="middle">👢</text></g>`).join('') + extra);
  const load = () => left > 0 ? `<g transform="translate(34 -40)">${o.icon}${gC(34, -34, 24, '#fff', `stroke="${G_INK}" stroke-width="3"`)}${gT(34, -25, left, 26)}</g>` : '';
  const again = () => [h('div', { class: 'btns' }, gBtn('Try again', () => { laid.clear(); marks = {}; n = left = 0; laying = GD.busy = false; GD.tap = tap; GD.drag = drag; gBf(60, 620, 300, ''); draw(); ask(o.hint); }, 'go'))];
  const end = () => {
    laying = false; GD.tap = GD.drag = null; if (laid.size === need && !left) return o.win();
    if (left) { draw(`<g class="gdrop">${Array.from({ length: Math.min(left, 12) }, (_, j) => o.art(860 + (j % 3) * 42, 570 - Math.floor(j / 3) * 42, 40)).join('')}</g>`); GD.pic.querySelector('.gcarry').innerHTML = ''; }
    const [t, who] = left ? o.more(left) : o.less(need - laid.size); gMiss(t, again(), who);
  };
  const step = i => {
    if (laying) { if (laid.has(i) || !left) return; laid.add(i); left--; pop(360 + laid.size * 14); if (!left || laid.size === need) { draw(); GD.tap = GD.drag = null; gLater(end, 450); } } else { if (marks[i]) return; marks[i] = ++n; pop(380 + n * 14); }
  };
  const tap = id => {
    const cs = id[0] === 'r' ? rows[+id.slice(1)].cells : [+id.slice(1)];
    if (cs.length > 1) { gBf(...mid(cs[0]), 0, load()); cs.forEach(step); gBf(...mid(cs[cs.length - 1]), 450, load()); } else { step(cs[0]); gBf(...mid(cs[0]), 90, load()); } if (GD.tap) draw();
  }, drag = id => { if (id[0] === 'c') tap(id); }; GD.tap = tap; GD.drag = drag;
  const dig = () => { blind = false; under = o.under; };
  const ask = t => gSay(t, [gPad(o.go, v => {
    dig(); GD.key = null; left = v; laying = true; marks = {}; gBf(cells[0][0] - 40, cells[0][1] + 60, 300, load()); draw(); if (!v) return end();
    if (v > need + 20) { cells.forEach((_, i) => laid.add(i)); left = v - need; return end(); }
    gSay(gPick(o.lay), []);
  }), blind ? h('div', { class: 'btns' }, gBtn('Dig the holes first', () => { dig(); GD.key = null; draw(); ask(o.hint); })) : null]);
  draw(); ask(o.say);
}
/* ---------- The path ---------- */
function gPath(J) {
  const { r, c, pond } = J, u = Math.min(108, 520 / r, 760 / c), x0 = (1000 - c * u) / 2 + 40, y0 = (640 - r * u) / 2, wet = (x, y) => pond && x >= pond[0] && y >= pond[1] && x < pond[0] + pond[2] && y < pond[1] + pond[3], cells = [], rows = []; let under = LAWN + gR(x0 - 14, y0 - 14, c * u + 28, r * u + 28, '#a5744a', 14);
  for (let y = 0; y < r; y++) { const row = { x: x0 - 66, y: y0 + (y + .5) * u, cells: [] }; rows.push(row); for (let x = 0; x < c; x++) if (wet(x, y)) under += cellArt('w', x0 + x * u, y0 + y * u, u); else { row.cells.push(cells.length); cells.push([x0 + x * u, y0 + y * u]); } }
  if (pond) under += `<text x="${x0 + (pond[0] + pond[2] / 2) * u}" y="${y0 + (pond[1] + pond[3] / 2) * u + 20}" font-size="${Math.min(90, u * .7)}" text-anchor="middle">${pond[2] === 1 ? '🐸' : '🦆'}</text>`;
  const need = cells.length;
  gLay({ cells, u, rows, under, art: (x, y, w = u) => cellArt('p', x, y, w), icon: cellArt('p', -20, -20, 44), go: 'Get the tiles ▸', say: J.say, hint: 'Walk on the squares, or tap a boot to walk along a row. Then tell me how many.', lay: ['Here they are. They are heavy. You take them!'],
    less: k => [gPick([k + (k > 1 ? ' bare bits' : ' bare bit') + '! 包包 steps in the mud. Squelch.', 'We are ' + k + ' short. I put my hat on the mud. Now I need a hat.', k + ' more to go. Ama has lost a shoe in there.'])],
    more: k => [k > 20 ? 'The truck did not stop! There are tiles on the roof. There is a tile in my tea.' : gPick([k + ' left over. I will put them in the bath. I do not use it much.', k + ' too many! Brenda has made a chair.', k + ' left. I will wear them as shoes.'])],
    win: () => gWin(J.win, pond ? r * c + ' - ' + pond[2] * pond[3] + ' = ' + need : r + ' rows of ' + c + ' = ' + need) });
}
/* ---------- The carrots ---------- */
function gCarrots(J) {
  const n = J.n, all = Array.from({ length: n }, (_, k) => k + 1).filter(k => n % k === 0 && k <= n / k), W = S.garden.ways[n] = S.garden.ways[n] || [], u = Math.min(90, 800 / n), x0 = 80, y0 = 40, low = Math.ceil(n / Math.floor(520 / u)); let k = n > 12 ? 5 : 4, bunny = false; while (n % k === 0) k++;
  const sum = h('div', { class: 'gsum' });
  const draw = () => {
    const r = Math.ceil(n / k); let s = LAWN + gR(x0 - 16, y0 - 16, k * u + 32, r * u + 32, '#a5744a', 16);
    for (let y = 0; y < r; y++) { if (y) s += `<path d="M${x0 - 8} ${y0 + y * u} H${x0 + k * u + 8}" stroke="#8a5d38" stroke-width="4"/>`; for (let x = 0; x < k; x++) s += y * k + x < n ? carrotArt(x0 + x * u, y0 + y * u, u) : gC(x0 + (x + .5) * u, y0 + (y + .5) * u, u * .32, '#6f4a2c') + (bunny ? `<text x="${x0 + (x + .5) * u}" y="${y0 + (y + .72) * u}" font-size="${u * .62}" text-anchor="middle">🐇</text>` : ''); }
    const hx = x0 + k * u + 42, hy = y0 + r * u / 2; s += `<g data-s="end" class="gtap">${gR(hx - 34, hy - 60, 100, 120, 'transparent')}${gC(hx, hy, 34, '#ffc93c', `stroke="${G_INK}" stroke-width="4"`)}<path d="M${hx - 20} ${hy} h40 M${hx - 11} ${hy - 9} l-10 9 l10 9 M${hx + 11} ${hy - 9} l10 9 l-10 9" stroke="${G_INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s += `<g data-m="can" class="gtap">${gR(860, 500, 130, 130, 'transparent')}<path d="M888 560 q-34 -6 -40 -40 M960 560 q40 -34 -10 -50" stroke="${G_INK}" stroke-width="9" fill="none"/>${gR(885, 540, 78, 72, '#6fa8ff', 10, `stroke="${G_INK}" stroke-width="4"`)}<text x="924" y="592" font-size="38" text-anchor="middle">💧</text></g>`;
    gDraw(s, ''); sum.textContent = k + ' in each row';
  };
  const set = d => { const v = Math.max(low, Math.min(n, k + d)); if (v === k) return; k = v; bunny = false; pop(360 + k * 18); draw(); };
  GD.slide = p => { set(Math.round((p.x - 42 - x0) / u) - k); gBf(x0 + k * u + 90, y0 + Math.ceil(n / k) * u / 2 + 40); }; GD.drop = (id, p) => { if (!p || p.x < x0 + k * u + 30 && p.y < y0 + Math.ceil(n / k) * u + 40) { hotSound('splash'); water(); } };
  const ctl = () => [sum, W.length ? h('div', { class: 'gways' }, ...W.map(w => h('span', {}, w + ' × ' + n / w))) : null, h('div', { class: 'gtip' }, 'Pull the end of the bed. Then bring the water.')];
  const water = () => {
    const holes = Math.ceil(n / k) * k - n; if (holes) { bunny = true; draw(); return gMiss(gPick(['The last row has ' + holes + (holes > 1 ? ' holes' : ' hole') + '. A rabbit moves in.', holes + (holes > 1 ? ' holes' : ' hole') + '! That is a rabbit hotel.', 'The rabbits say thank you. They want a pool as well.']), ctl()); }
    const a = Math.min(k, n / k), word = n / k + (n / k > 1 ? ' rows of ' : ' row of ') + k + ' = ' + n; if (W.includes(a)) return gSay(W.length < all.length ? 'We have done that one. It has just had a turn. Is there a new one?' : 'We have that one. We have them all!', ctl());
    W.push(a); const left = all.length - W.length, t = left ? 'That works! They are not fighting. I think there ' + (left > 1 ? 'are ' + left + ' more ways.' : 'is one more way.') : J.all;
    if (!gDone('carrots', GD.job.i) || !left) { gWin(t, word, left ? h('div', { class: 'btns' }, gBtn('Find one more way', () => { GD.job.miss = 0; GD.key = key; GD.slide = mv; GD.drop = pour; gSay('Go on, then.', ctl()); })) : null); } else { earn(1, 'Garden: ' + word); save(); gSay(t, ctl()); }
  };
  const key = q => { if (q === 'ArrowRight' || q === '+') set(1); if (q === 'ArrowLeft' || q === '-') set(-1); if (q === 'Enter') water(); }; GD.key = key; const mv = GD.slide, pour = GD.drop;
  if (W.length === all.length) W.length = 0;   // all found another day: she can start again
  gSay(J.say, ctl()); draw();
}
/* ---------- The flower bed that grows ---------- */
// What went in each time, in the colour it has in the bed: 1, 3 more, 5 more ... and over it how many there are by then: 1, 4, 9 ...
function gStrip(added, ask) {
  const t = [...added.map((v, i) => (i ? '+ ' : '') + v), ...(ask ? ['+ ?'] : [])], w = 104; let sum = 0;
  return t.map((v, i) => { const x = 500 + (i - (t.length - 1) / 2) * w; if (i < added.length) sum += added[i]; return (i < added.length ? gT(x, 566, sum, 28) : '') + gR(x - 46, 576, 92, 50, i < added.length ? LAYER[i % 6] : '#fff', 14, `stroke="${G_INK}" stroke-width="4"`) + gT(x, 612, v, 32); }).join('');
}
function gGrow(J) {
  const u = Math.min(82, 820 / J.w, 500 / J.h), x0 = (1000 - J.w * u) / 2, y0 = (530 - J.h * u) / 2, added = [J.at(1).length], xy = c => [x0 + c[0] * u, y0 + c[1] * u], key = c => c.join(), fresh = n => { const old = new Set(n > 1 ? J.at(n - 1).map(key) : []); return J.at(n).filter(c => !old.has(key(c))); };
  const plant = (x, y, w, k) => J.crop ? gC(x + w / 2, y + w / 2, w * .44, LAYER[k % 6], 'opacity=".75"') + `<text x="${x + w / 2}" y="${y + w * .73}" font-size="${w * .64}" text-anchor="middle">${J.crop}</text>` : flowerArt(x, y, w, LAYER[k % 6]);
  const plants = n => { let s = ''; for (let k = 1; k <= n; k++) s += fresh(k).map(xy).map(c => gR(c[0] - 1, c[1] - 1, u + 2, u + 2, '#a5744a') + plant(c[0], c[1], u, k - 1)).join(''); return s; };
  const strip = ask => gStrip(added, ask);
  const step = (n, say, more) => {
    const cells = fresh(n).map(xy), need = cells.length, was = J.at(n - 1).length, under = LAWN + plants(n - 1) + strip(true), blind = J.blind && n > J.blind;
    gLay({ cells, u, under, blind: blind && under, art: (x, y, w = u) => plant(x, y, w, n - 1), icon: plant(-24, -24, 52, n - 1), go: 'Get them ▸', say: blind ? say + ' How many this time? I have not dug the holes yet.' : more ? say + ' How many more this time?' : say, hint: 'Walk on the holes to count them.', lay: ['Here you go. Pop them in!', 'In they go!', 'Mind the bees.'],
      less: k => [gPick([k + (k > 1 ? ' holes' : ' hole') + ' left. Brenda sits in one.', 'We are ' + k + ' short. I will stand there and be a flower.'])], more: k => [gPick([k + ' too many. I will put them in my hat.', k + ' left over! Brenda has them in her teeth. She looks lovely.'])],
      win: () => {
        added.push(need); GD.tap = GD.drag = null; GD.pic.querySelector('.gcarry').innerHTML = ''; gDraw(LAWN + plants(n) + strip()); gBf(60, 620, 500, ''); tune([72, 79], .08);
        if (n === J.to) return gSay('Look at the numbers under the bed. How many more did I need each time?', [ask()]);
        gSay(J.mid[n - 2], [h('div', { class: 'gsum' }, was + ' + ' + need + ' = ' + (was + need)), h('div', { class: 'btns' }, gBtn('Bigger ▸', () => step(n + 1, n + 1 === J.to ? 'One last time.' : 'Bigger!', true), 'go'))]);
      } });
  };
  const ask = () => h('div', { class: 'gask' }, ...['the same as last time', '1 more than last time', '2 more than last time', J.each === '8 more than last time' ? J.each : '5 more than last time'].map(t => gBtn(t, () => {
    if (t === J.each) return gWin(J.win, added.join(' + ') + ' = ' + J.at(J.to).length);
    gMiss(gPick(['Hmm. It went from ' + added[1] + ' to ' + added[2] + '. Have another look.', 'I do not think so. But I think there are 8 days in a week. Look again.']), [ask()]);
  })));
  step(2, J.say);
}
/* A square with a sheep on the corner. The odd bit turns and goes on the end, and then it is rows: 5 × 5 − 3 × 3 = 2 rows of 8. */
function gSit(J) {
  const a = J.big, b = J.sit, d = a - b, u = Math.min(92, 440 / a, 860 / (a + b)), x0 = (1000 - (a + b) * u) / 2, y0 = (600 - a * u) / 2, bed = gR(x0 - 8, y0 - 8, a * u + 16, a * u + 16, '#a5744a', 12), base = [], odd = [], end = []; let moved = false;
  for (let y = b; y < a; y++) for (let x = 0; x < a; x++) base.push([x0 + x * u, y0 + y * u]);
  for (let y = 0; y < b; y++) for (let x = 0; x < d; x++) odd.push([x0 + x * u, y0 + y * u]); for (let x = 0; x < b; x++) for (let y = 0; y < d; y++) end.push([x0 + (a + x) * u, y0 + (b + y) * u]);
  const fl = (c, k) => gR(c[0], c[1], u, u, '#a5744a') + flowerArt(c[0], c[1], u, LAYER[k]), her = sheepArt(x0 + (d + b / 2) * u - 6, y0 + b * u / 2 + 12, b * u / 105, 'gsnore') + gT(x0 + (d + b / 2) * u + b * u * .3, y0 + 4, 'Z z', 34);
  const draw = () => gDraw(LAWN + bed + base.map(c => fl(c, 0)).join('') + end.map(c => gR(c[0] + 2, c[1] + 2, u - 4, u - 4, '#b98a5e', 6, 'stroke="#7a5236" stroke-width="3" stroke-dasharray="9 7"')).join('') + `<g data-m="move" class="gtap godd">${odd.map(c => fl(c, 1)).join('')}${gR(x0, y0, d * u, b * u, 'none', 8, 'stroke="#fff3a0" stroke-width="8"')}</g>` + her, '');
  GD.drop = (id, p) => {
    if (moved || p && p.x < x0 + a * u - 20) return; moved = true; GD.drop = null; hotSound('swish'); const g = GD.pic.querySelector('.godd'), fx = x0 + d * u / 2, fy = y0 + b * u / 2, tx = x0 + (a + b / 2) * u, ty = y0 + (b + d / 2) * u; g.style.transformOrigin = fx + 'px ' + fy + 'px'; g.style.transition = 'transform 1s cubic-bezier(.4,0,.3,1)'; g.style.transform = `translate(${tx - fx}px, ${ty - fy}px) rotate(90deg)`; gLater(rows, 1100);
  };
  const rows = () => {
    const cells = [], R = []; for (let y = 0; y < d; y++) { R.push({ x: x0 - 44, y: y0 + (b + y + .5) * u, cells: [] }); for (let x = 0; x < a + b; x++) { R[y].cells.push(cells.length); cells.push([x0 + x * u, y0 + (b + y) * u]); } }
    let marks = {}, n = 0; const draw2 = () => gDraw(LAWN + bed + cells.map((c, i) => `<g data-g="c${i}">${fl(c, (i % (a + b)) < a ? 0 : 1)}${marks[i] ? gC(c[0] + u / 2, c[1] + u / 2, u * .3, G_INK) + gT(c[0] + u / 2, c[1] + u * .63, marks[i], u * .36, '#fff') : ''}</g>`).join('') + R.map((r, k) => `<g data-g="r${k}" class="gtap">${gC(r.x, r.y, 33, '#fffaf0', `stroke="${G_INK}" stroke-width="4"`)}<text x="${r.x}" y="${r.y + 13}" font-size="36" text-anchor="middle">👢</text></g>`).join('') + her, '');
    GD.tap = id => { (id[0] === 'c' ? [+id.slice(1)] : id[0] === 'r' ? R[+id.slice(1)].cells : []).forEach(i => { if (!marks[i]) marks[i] = ++n; }); pop(380 + n * 14); draw2(); }; draw2();
    const need = d * (a + b), ask = t => gSay(t, [gPad('That many ▸', v => { if (v === need) return gWin(J.win, a * a + ' - ' + b * b + ' = ' + need + ', and ' + d + ' rows of ' + (a + b) + ' = ' + need); gMiss(gPick([v < need ? 'More than that! Brenda opens one eye. Try a boot.' : 'Not that many! You have counted a sheep. Try a boot.', 'Hmm. I got a different number. Then I got another one. Have one more go.'])); const p = GD.inner; p.append(again()); gFit(); })]), again = () => h('div', { class: 'btns' }, gBtn('Try again', () => { marks = {}; n = 0; draw2(); ask('Tap a boot to count a row.'); }, 'go'));
    ask('Now it is ' + d + (d > 1 ? ' rows' : ' row') + ' of ' + (a + b) + '! How many flowers is that?');
  };
  gSay(J.say); draw();
}
/* ---------- Her own plot ---------- */
let gTool = 'f';
function gPlot() {
  gClear(); GD.who = 'grandad'; gBf(60, 620, 0, ''); GD.job = { b: 'plot', i: 0, miss: 0 }; const u = 92, x0 = 40, y0 = 44; let p = [...S.garden.plot], eaten = new Set(), met = false; const wish = () => WISHES[S.garden.wish % WISHES.length];
  const on = i => i >= 0 && p[i] !== '.', near = i => { const x = i % PLOT_W, y = Math.floor(i / PLOT_W); return [x ? i - 1 : -1, x < PLOT_W - 1 ? i + 1 : -1, y ? i - PLOT_W : -1, y < PLOT_H - 1 ? i + PLOT_W : -1]; };
  const nums = h('div', { class: 'gsum' }), draw = () => {
    let s = gR(x0, y0, PLOT_W * u, PLOT_H * u, '#8cc063', 6); p.forEach((c, i) => { const x = x0 + (i % PLOT_W) * u, y = y0 + Math.floor(i / PLOT_W) * u; s += `<g data-g="${i}">${gR(x, y, u, u, 'transparent', 0, 'stroke="#79ad52" stroke-width="2"')}${cellArt(c, x, y, u, eaten.has(i))}</g>`; });
    p.forEach((c, i) => { if (c === '.') return; const x = x0 + (i % PLOT_W) * u, y = y0 + Math.floor(i / PLOT_W) * u; near(i).forEach((q, k) => { if (on(q)) return; const [a, b, e, f] = [[x, y, x, y + u], [x + u, y, x + u, y + u], [x, y, x + u, y], [x, y + u, x + u, y + u]][k]; s += `<path d="M${a} ${b} L${e} ${f}" stroke="${G_INK}" stroke-width="13" stroke-linecap="round"/><path d="M${a} ${b} L${e} ${f}" stroke="#e3b27c" stroke-width="7" stroke-linecap="round"/>`; }); });
    gDraw(s); GD.pic.querySelectorAll('path').forEach(q => { if (!q.closest('[data-g]')) q.style.pointerEvents = 'none'; }); const m = plotCount(p); nums.replaceChildren(h('div', {}, m.q + (m.q === 1 ? ' square' : ' squares')), h('div', {}, m.fence + ' bits of fence'));
  };
  const tools = h('div', { class: 'gtools' }, ...Object.entries(PLOT_TOOLS).map(([k, t]) => h('button', { 'data-t': k, 'aria-label': t, class: k === gTool ? 'on' : '', onclick: () => { gTool = k; [...tools.children].forEach(b => b.classList.toggle('on', b.dataset.t === k)); pop(520); } }, h('span', { class: 'noruby', html: `<svg viewBox="0 0 60 60">${k === '.' ? gR(4, 4, 52, 52, '#8cc063', 8) + '<path d="M22 40 l-4 -16 M30 42 V20 M38 40 l4 -16" stroke="#5c9440" stroke-width="5" stroke-linecap="round"/>' : cellArt(k, 2, 2, 56)}</svg>` }))));
  const say = (t, more) => gSay(t, [nums, tools, more || h('div', { class: 'btns' }, gBtn('Rub it all out', () => { p = p.map(() => '.'); eaten.clear(); put(-1); }), gBtn('A new wish', () => { S.garden.wish++; met = false; save(); say(wish().say); check(); }))]);
  const check = () => { if (met || !wishMet(wish(), p.join(''))) return; met = true; const m = plotCount(p), got = earn(4, 'Garden wish: ' + wish().say); track('ma:plot', true, m.q + ' squares, ' + m.fence + ' fence'); tune([72, 76, 79, 84], .08); say(['You did it! I would live there.', 'Just what I wanted! Brenda wants one, too.', 'Look at that! Ama will want it in the kitchen.'][S.garden.wish % 3] + ' +' + got + ' 🪙', h('div', { class: 'btns' }, gBtn('A new wish ▸', () => { S.garden.wish++; met = false; save(); say(wish().say); check(); }, 'go'))); };
  const put = i => {
    if (i >= 0) { gBf(x0 + (i % PLOT_W + .5) * u, y0 + (Math.floor(i / PLOT_W) + .8) * u, 90); if (p[i] === gTool) return; p[i] = gTool; eaten.delete(i); pop(300 + (i % PLOT_W) * 40); }
    p.forEach((c, k) => { if (c === 'c' && near(k).some(q => q >= 0 && p[q] === 's')) { if (!eaten.has(k)) { eaten.add(k); setTimeout(() => pop(170), 120); } } });   // too close to Brenda: she has had a bite. It is still a carrot square
    S.garden.plot = p.join(''); save(); draw(); check();
  };
  let start = null; GD.tap = id => { const i = +id; start = p[i] === gTool ? '.' : null; if (start) { p[i] = '.'; eaten.delete(i); S.garden.plot = p.join(''); save(); pop(240); draw(); check(); } else put(i); }; GD.drag = id => { if (!start && /^\d+$/.test(id)) put(+id); };   // the same again: take it out. A swipe fills more
  GD.foot.replaceChildren(gBtn('◂ The garden', gHome, 'gbye')); say(wish().say); put(-1);
}
