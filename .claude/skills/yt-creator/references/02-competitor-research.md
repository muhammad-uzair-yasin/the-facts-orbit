# Stage 2: Competitor research

**Goal:** understand why the winners in the niche win (format, length, titles, style, script tricks) and find similar channels.
**Done when:** `docs/competitors.md` has the main competitor, 5+ similar channels with numbers, and clear takeaways.

## 1. Study the reference channel (example: @Basically-Primitive)
In the built-in browser (public YouTube, no sign-in):
- `/@handle/videos`: `get_page_text` gives titles, view counts, lengths, ages. Use the **Latest / Popular / Oldest** chips (click by coordinate; refs are often covered by an overlay).
- Channel facts (joined date, total views, video count, country) come from the page source: run this in the YouTube tab with `javascript_tool`:
```js
const t = await fetch('/@HANDLE/about').then(r => r.text());
({ joined: (t.match(/"joinedDateText":\{"content":"([^"]+)"/)||[])[1],
   views:  (t.match(/"viewCountText":"([^"]+)"/)||[])[1],
   videos: (t.match(/"videoCountText":"([^"]+)"/)||[])[1],
   subs:   (t.match(/"subscriberCountText":"([^"]+)"/)||[])[1] })
```
- Note: how the format evolved (Basically Primitive went from 7–10 min "How did ancient humans…" to 17–21 min "Why did evolution keep X?"), the thumbnail style (one character + 1–2 huge words) and the hit pattern (questions about *you/your body/your brain*; dry topics flop).

## 2. Find similar channels
Run YouTube searches from the page with `fetch('/results?search_query=…')`, parse `ytInitialData`, and collect channel names, titles, views, lengths and ages. The reusable snippet is in `scripts/yt_search_demand.js` (same parser as stage 3). Then fetch each candidate's `/about` with the snippet above.
Dec 2026 results: Ink Explainer (190K subs, 22 videos, one video at 19M), Serious History, Animated History, ANIMATED LIFE LINES, ExtinctZoo, OctoLab, plus many copycats with under 1K views.

## 3. Pull real transcripts of the top videos (for stage 4)
YouTube's timedtext API returns empty (it needs a token), so use the **Show transcript** panel in the browser instead:
```js
// on a /watch?v=ID page
document.querySelector('video')?.pause();
document.querySelector('#expand')?.click(); await new Promise(r=>setTimeout(r,1500));
[...document.querySelectorAll('button')].find(b=>/show transcript/i.test(b.innerText||b.getAttribute('aria-label')||''))?.click();
await new Promise(r=>setTimeout(r,6000));
[...document.querySelectorAll('ytd-transcript-segment-renderer, transcript-segment-view-model')]
  .map(s=>s.innerText.replace(/\s+/g,' ')).join(' ')
```
If it comes back empty, wait and run it again (the panel loads slowly). Return slices (the start, the middle, the end) to save context.

## 4. Write the takeaways (what we learned)
1. The money is in **10–20 minute long-form**; the winners don't rely on Shorts.
2. 2D illustrated characters do great in long-form.
3. Title formulas: "Why did evolution keep/give us X?" and "What did ancient humans actually do [all day / at night]?" A relatable question about the viewer.
4. **Copying the look doesn't work.** The copycats get no views. Topic choice plus a distinct character is the edge, so make our own angle (stage 3) and our own cast (stage 6).

The full Dec 2026 write-up is in `docs/competitors.md`.
