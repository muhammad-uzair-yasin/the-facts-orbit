# Stage 3: Topic demand check + our own series angle

**Goal:** choose topics with proven demand where the big competitors have *not* already covered the angle.
**Done when:** the owner picks one topic from a shortlist that has ceiling/median numbers and a "gap" reason.

## Method (fast, free, repeatable)
For each candidate query, search YouTube from a YouTube tab and keep only videos **6 minutes or longer**:
- **Ceiling** = the biggest video's views (shows the topic *can* pull big numbers).
- **Median** = the middle video's views (shows what a *typical* upload gets).
- **Recent proof** = a video from the last ~3 months in a similar style that did well (shows the angle works *now*).
- **Competitors** = whether the main competitors (Basically Primitive / Ink Explainer) already did it.

The script is `scripts/yt_search_demand.js`. Paste it into `javascript_tool`, edit the `qs` list, and run it. It returns `{long, max, median, top[3], bpInk}` per query.

## Reading the numbers
- High ceiling **and** a high median (for example déjà vu: median 222K–463K) → strong evergreen demand.
- High ceiling but a tiny median → old big videos plus a flood of copycats. Only worth it with a clear new angle.
- Many near-identical titles from <1K-sub channels with tiny views → the copycat flood; skip.
- Low ceiling (yawning 8.5K, toothache 6K, appendix 2.5K) → skip.

## Make our own series instead of copying
When the user said "can't we make our own topic?", we created **"Stone Age Brain"**: an everyday glitch the viewer knows from their own life, explained by our caveman past. The title names the glitch first, with the caveman reason in brackets:
> Why You Wake Up at 3 AM (Your Stone Age Brain Is on Night Watch)

The 3 AM topic won: a typical video gets ~1.09M, the ceiling is 15M, and all the big videos were sleep-doctor/cortisol angles, so nobody had the caveman story.
Other series ideas with numbers: falling dreams, room for dessert, misophonia, songs stuck in your head, déjà vu, sleep paralysis (see `docs/competitors.md`).

## Present to the owner
A table with: working title · ceiling · median · recent proof · gap. Give your pick and why, and let them choose.
