// Google Flow: auto-download generated images whose prompt starts with a [code] (s03b, p1, t2 ...).
// Paste once into javascript_tool on the Flow project page. Then for each batch:
//   window.__dl(); 'started'          -> wait ~40 s with computer.wait (don't await here: CDP times out at 45 s)
//   JSON.stringify({run: window.__dlrun, order: window.__order})
// `order` is the click order -> pass it to scripts/mvscenes.sh to rename the files in ~/Downloads.
// window.__done remembers codes already downloaded (pre-seed it with codes you already have).
window.__done = window.__done || [];
window.__dl = async function () {
  window.__order = []; window.__dlrun = true;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const scroller = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 200 && getComputedStyle(e).overflowY.match(/auto|scroll/));
  if (scroller) scroller.scrollTop = 0;
  await sleep(1500);
  for (let pass = 0; pass < 8; pass++) {
    const btns = [...document.querySelectorAll('button')].filter(b => (b.getAttribute('aria-label') || '') === 'Download');
    for (const b of btns) {
      const m = (b.parentElement?.parentElement?.innerText || '').match(/\[(s\d\d[a-z]|p\d|t\d)\]/);
      if (!m) continue;
      const id = m[1];
      if (window.__done.includes(id)) continue;
      b.click(); window.__done.push(id); window.__order.push(id);
      await sleep(3000);
    }
    if (scroller) scroller.scrollTop += 700;
    await sleep(1000);
  }
  window.__dlrun = false;
};
'flow downloader ready';
