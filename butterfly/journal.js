/* Butterfly's journal: a book in the bag. Every chapter she has finished is written in it, and she can live it again whenever she likes.
   It is the real chapter (the same scenes, choices and jobs), played inside the book. ✕ shuts the book at any time, and she is back where she was.
   S.book = { ep, was }: was = everything the chapter could change (her place in the real story, what she remembers, the names she picked).
   What is not the same as the first time: names are the ones she picked, nothing is recorded again, a job can be left out ("Turn the page"),
   and nothing pays twice (pay and oldNews in story.js): only a job or a way she missed, or a sticker she had not found. */
const BOOK_KEEPS = () => ({ cur: S.story.cur, past: S.story.past, heard: S.story.heard, free: S.free, names: S.names, mode: S.mode, place: S.place });
const chaptersDone = () => (window.EPISODES || []).filter(e => isDone(e.id));
const bookCards = (list, tap, more) => h('div', { class: 'bookgrid' }, ...list.map(e => h('button', { class: 'bookcard', 'data-ep': e.id, style: '--c:' + e.color, onclick: () => tap(e) }, h('span', { class: 'ie' }, e.cover), h('b', {}, e.title), more ? more(e) : null)));
function openJournal() {
  openPanel('📔 Butterfly\'s journal', p => { p.classList.add('journalpage'); p.append(bookCards(chaptersDone(), e => { closePanel(); openBook(e.id); })); }, () => $('panelBody').classList.remove('journalpage'));
}
const inBook = () => document.documentElement.classList.toggle('inbook', !!S.book);
function quiet() { if (penStop) penStop(); if (memOff) memOff(); if (cardOff) cardOff(); stopVox(); if (window.speechSynthesis) speechSynthesis.cancel(); clearHot(); tellCloud(); closeBag(); closeGarden(); panelClose = null; mustDo = ''; bagWant = null; $('bagBtn').classList.remove('askbag'); closePanel(); }
function openBook(id) {
  const ep = window.EPISODES.find(e => e.id === id), was = S.book ? S.book.was : JSON.stringify(BOOK_KEEPS()); quiet();
  // Read before the game kept a list of the scenes she had seen: then the list has no start or no end, and we say she has seen them all.
  const chap = window.EPISODES.find(e => e.id === id), seen = S.seen = S.seen || {}; if (chap && isDone(id) && !(seen[id + ':' + chap.start] && Object.keys(chap.scenes).some(k => chap.scenes[k].end && seen[id + ':' + k]))) Object.keys(chap.scenes).forEach(k => { seen[id + ':' + k] = 1; });
  S.book = { ep: id, was }; S.story.cur = null; S.story.past = []; S.names = Object.assign({}, S.names); save(); inBook(); rustle();
  startEpisode(id, true);
  if (window.__fast) return;
  const cover = h('div', { class: 'bookcover', style: '--c:' + ep.color, 'aria-hidden': 'true' }, h('span', { class: 'ie noruby' }, ep.cover), h('b', {}, ep.title)); document.body.append(cover);
  setTimeout(() => cover.classList.add('open'), 750); setTimeout(() => cover.remove(), 1600);
}
function closeBook(then) {
  if (!S.book) return; const was = JSON.parse(S.book.was); quiet(); rustle();
  delete S.book; S.story.cur = was.cur || null; S.story.past = was.past || []; S.story.heard = Object.assign({}, S.story.heard, was.heard); S.free = was.free; S.names = was.names; S.place = was.place; cur = null; save(); inBook();
  if (was.mode === 'home') showHome(); else if (!was.cur && was.free && openStories().some(e => e.at)) freeTown(); else continueStory();
  if (then) then();
}
// The last page of a chapter in the book.
function bookEnd(end) {
  const t = $('talk'); t.innerHTML = '';
  t.append(faceOf('bf'), h('div', { class: 'words' }, h('div', { class: 'line' }, end.text || 'The end.')), h('div', { class: 'btns' }, h('button', { onclick: () => closeBook(openJournal) }, '📔 One more'), h('button', { class: 'go', onclick: () => closeBook() }, 'Shut the book')));
}
$('bookX').onclick = () => closeBook();
