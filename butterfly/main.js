/* Starts the game once every chapter and episode file has loaded. */
$('mapBtn').onclick = lookMap;
$('wallet').onclick = openWallet;
$('grownBtn').onclick = grownUps;
$('panelX').onclick = closePanel;
catchUpItems();
findVoices();
paintTop();
continueStory();
if (sessionStorage.getItem('butterfly-dev') === 'open') { sessionStorage.setItem('butterfly-dev', 'on'); DEV.open(); }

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
