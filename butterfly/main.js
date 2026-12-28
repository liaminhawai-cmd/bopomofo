/* Starts the game once every chapter and episode file has loaded. */
$('mapBtn').onclick = lookMap;
$('wallet').onclick = openWallet;
$('grownBtn').onclick = grownUps;
$('panelX').onclick = closePanel;
catchUpItems();
findVoices();
paintTop();
if (!openLink()) continueStory();
if (!GUEST && sessionStorage.getItem('butterfly-dev') === 'open') { sessionStorage.setItem('butterfly-dev', 'on'); DEV.open(); }

/* …/butterfly/#ep11 (see LINK in game.js). A reload goes on from where they were; a different link starts at its own place. */
function openLink() {
  if (!GUEST) return false;
  const tell = /^tell$/i.test(LINK[1]);   // #tell: Butterfly tells her stories (retell.js), as if every chapter is read
  const dig = /^(garden|shop|stall|wok|pan|help)$/i.test(LINK[1]) && LINK[1].toLowerCase();   // #garden, #shop, #stall, #wok, #pan, #help (garden.js, help.js)
  const ep = tell || dig ? window.EPISODES[0] : window.EPISODES.find(e => e.id === LINK[1].toLowerCase()); if (!ep) { history.replaceState(null, '', location.pathname + location.search); location.reload(); return true; }
  if (sessionStorage.getItem('butterfly-link') === location.hash) return false;
  sessionStorage.setItem('butterfly-link', location.hash);
  S = Object.assign(freshState(), { coins: 50, story: { eps: {}, cur: null } });   // some coins, so "Read it" works
  if (tell || dig) { window.EPISODES.forEach(e => { epState(e.id).done = 1; }); catchUpItems(); showHome(); dig ? dig === 'help' ? seePeople(showHome) : openGarden(dig === 'garden' ? LINK[2] : dig) : seePeople(showHome); findVoices(); return true; }
  DEV.jump(ep.id, ep.scenes[LINK[2]] ? LINK[2] : ep.start); findVoices(); return true;
}
addEventListener('hashchange', () => location.reload());

/* A tab left open keeps the old game. When she comes back to it, look for a newer one and load it (her place is saved). */
async function checkNew() {
  try {
    const mine = (document.querySelector('script[src*="?v="]') || {}).src, v = mine && mine.split('?v=')[1]; if (!v || document.hidden) return;
    const m = (await (await fetch('index.html', { cache: 'no-store' })).text()).match(/\?v=(\d+)/);
    if (!m || m[1] === v || sessionStorage.getItem('butterfly-v') === m[1] || !$('panel').classList.contains('hidden')) return;
    sessionStorage.setItem('butterfly-v', m[1]); location.reload();
  } catch (e) {}
}
document.addEventListener('visibilitychange', checkNew); checkNew();

/* Full screen. A browser only allows it after a tap, so the first tap does it. If she (or a grown-up) leaves full screen, it stays off until the next visit.
   An iPhone can not do it in the browser; the installed app is full screen by itself. */
{
  let doc = document; try { if (top.document) doc = top.document; } catch (e) {}   // on a phone the game is a frame in phone.html
  const el = doc.documentElement, ask = el.requestFullscreen || el.webkitRequestFullscreen, on = () => doc.fullscreenElement || doc.webkitFullscreenElement;
  const app = ['standalone', 'fullscreen'].some(m => matchMedia('(display-mode: ' + m + ')').matches) || navigator.standalone;
  if (ask && !app) {
    const go = () => { ['click', 'pointerup', 'keydown'].forEach(k => removeEventListener(k, go, true)); if (!on()) try { const r = ask.call(el, { navigationUI: 'hide' }); if (r && r.catch) r.catch(() => {}); } catch (e) {} };
    ['click', 'pointerup'].forEach(k => addEventListener(k, go, true));
  }
}
