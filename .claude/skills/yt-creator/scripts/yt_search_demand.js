// YouTube topic demand check. Run with javascript_tool in any youtube.com tab (built-in browser is fine).
// Edit `qs`. For each query: long = number of results >= 6 min, max = ceiling views, median = typical views,
// top = 3 biggest (channel: title (views, age)), bpInk = whether the main competitors already cover it.
const qs = ["why do i wake up at 3am", "why do we get deja vu", "why did evolution keep sleep paralysis"];
const COMPETITORS = /Basically Primitive|Ink Explainer/;
const toSec = s => s ? s.split(':').reduce((a, b) => a * 60 + +b, 0) : 0;
const toN = s => { if (!s) return 0; const m = s.replace(/,/g, '').match(/[\d.]+/); return m ? +m[0] : 0; };
const out = {};
for (const q of qs) {
  const h = await fetch('/results?search_query=' + encodeURIComponent(q)).then(r => r.text());
  const m = h.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) { out[q] = 'nodata'; continue; }
  const v = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (o.videoRenderer) { const x = o.videoRenderer; v.push({ c: x.ownerText?.runs?.[0]?.text, t: x.title?.runs?.[0]?.text,
      n: toN(x.viewCountText?.simpleText), len: toSec(x.lengthText?.simpleText), age: x.publishedTimeText?.simpleText || '' }); return; }
    for (const k in o) walk(o[k]);
  })(JSON.parse(m[1]));
  const lf = v.filter(x => x.len >= 360); const ns = lf.map(x => x.n).sort((a, b) => a - b);
  out[q] = { long: lf.length, max: ns[ns.length - 1], median: ns[Math.floor(ns.length / 2)],
    top: lf.sort((a, b) => b.n - a.n).slice(0, 3).map(x => `${x.c}: ${x.t} (${x.n}, ${x.age})`),
    bpInk: v.filter(x => COMPETITORS.test(x.c)).map(x => x.t) };
}
out
