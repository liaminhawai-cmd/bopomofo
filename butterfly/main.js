/* Starts the game once every chapter and episode file has loaded. */
$('mapBtn').onclick = showMap;
$('jobBtn').onclick = showNote;
$('wallet').onclick = openWallet;
$('grownBtn').onclick = grownUps;
$('panelX').onclick = closePanel;
catchUpItems();
paintTop();
if (S.mode === 'town' && S.place && C.places[S.place]) showPlace(S.place);
else if (S.mode === 'town') showMap();
else continueStory();
if (sessionStorage.getItem('butterfly-dev') === 'open') { sessionStorage.setItem('butterfly-dev', 'on'); DEV.open(); }
