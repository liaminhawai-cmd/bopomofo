/* Starts the game once every chapter and episode file has loaded. */
$('mapBtn').onclick = showMap;
$('jobBtn').onclick = showNote;
$('nbBtn').onclick = notebook;
$('wallet').onclick = () => say(BF, '', { html: 'You have <b>' + S.coins + ' 🪙</b> = <b>' + cents(S.coins) + '</b> in real money.' });
$('grownBtn').onclick = grownUps;
$('panelX').onclick = closePanel;
paintTop();
if (S.mode === 'story' && S.story && S.story.cur && window.EPISODES.some(e => e.id === S.story.cur.ep)) startEpisode(S.story.cur.ep, false);
else if (S.mode === 'town' && S.place && C.places[S.place]) showPlace(S.place);
else if (S.mode === 'town') showMap();
else showHome();
