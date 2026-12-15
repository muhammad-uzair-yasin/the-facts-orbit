# BRIEF — Stone Age Brain #1: Why You Wake Up at 3 AM

- **Status:** script drafted 2026-12-15. Waiting on Uzair's approval, then narration, visuals and build. Not published.
- **Decisions (Uzair, 2026-12-15):** voice = Uzair's ElevenLabs cloned voice on the **Eleven v4** model (audio tags work there; the docs say Professional Voice Clones aren't fully optimised for v3, and Multilingual v2 ignores tags), recorded from `narration_elevenlabs*.txt` (70 audio tags). `narration.txt` = the same text without tags, for captions/gen_words. Pictures = **Google Flow images only**, with all motion, captions and title added by our Remotion engine. No code-drawn characters and no Flow Animate (it costs credits). **Render on Modal, not locally** (keep the load on Uzair's machine low). The Modal CLI is already logged in on this machine (profile `uzairyasin395`).
- **Format:** first long-form pilot (about 11–12 min), stick-figure caveman host, own series "Stone Age Brain".
- **Why this topic:** see `docs/competitors.md`. For "why do I wake up at 3am", a typical long-form video gets about 1.09M views and the biggest got 15M. All the big ones are sleep-doctor/cortisol angles, and nobody has done the evolution/caveman story.
- **YouTube title:** Why You Wake Up at 3 AM (Your Stone Age Brain Is on Night Watch)
- **Thumbnail idea:** caveman wide-eyed in bed, glowing clock "3:07", big yellow word "3 AM?".

## Fact sheet (each claim → source)
| Claim in script | Source | Note |
|---|---|---|
| Sleep cycles ~90 min, 4–6 per night | NIH / NCBI StatPearls https://www.ncbi.nlm.nih.gov/books/NBK526132/ | 90 min is an average (sources give 70–110). Script says "roughly". |
| Deep (slow-wave) sleep mostly in the first third of the night; REM longer toward morning | NCBI Bookshelf https://www.ncbi.nlm.nih.gov/books/NBK19956/ · NHLBI https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep | |
| Brief awakenings are normal; usually only remembered if they last more than a few minutes | Sleep-lab study of 76 adults https://pmc.ncbi.nlm.nih.gov/articles/PMC2564772 · CBS (sleep doctors) https://www.cbsnews.com/minnesota/news/what-wakes-us-up-in-the-middle-of-the-night | Script says "a few minutes", not a fixed number. |
| Hadza: 33 people, 20 nights, only 18 minutes when everyone was asleep; chronotype varies with age; "poorly sleeping grandparent hypothesis" | Samson et al. 2017, Proc R Soc B https://pubmed.ncbi.nlm.nih.gov/28701566/ · Duke release https://today.duke.edu/2017/07/live-grandparents-helped-human-ancestors-get-safer-night%E2%80%99s-sleep · UTM https://www.utm.utoronto.ca/main-news/hunter-gatherer-sleep-patterns-could-shed-light-ancestral-behaviour-says-utm-researcher | Script does NOT use the press "40% awake" figure, which differs from the paper. |
| First-night effect: left hemisphere sleeps lighter, reacts more to odd sounds, wakes faster; first night only; Brown University, 2016 | Tamaki et al. 2016, Current Biology https://pubmed.ncbi.nlm.nih.gov/27112296/ · Brown https://www.brown.edu/news/2016-04-21/sleep | Small sample (11 + 13). |
| Dolphins and some birds sleep one hemisphere at a time | Scientific American https://www.scientificamerican.com/article/sleeping-with-half-a-brain/ | |
| Ekirch: "first sleep" in a 1697 court record; 2,000+ references in a dozen languages; prayer, reflection, couples; 16th-c. French manual on conception "after the first sleep" | WEF/The Conversation https://www.weforum.org/stories/2018/11/for-thousands-of-years-humans-slept-in-two-shifts-should-we-do-it-again/ · Ekirch 2024 reply, Medical History https://www.cambridge.org/core/services/aop-cambridge-core/content/view/85ACD24ADCEEA5725E3CADC63DB58922/S0025727324000206a.pdf/reflections-on-have-we-lost-sleep.pdf | Disputed (Boyce 2023). Script says historians question it. |
| Wehr: 14 h darkness daily for ~a month; slept ~11 h at first; by week 4 two blocks with 1–3 h awake between | Wehr 1992, J Sleep Res https://pubmed.ncbi.nlm.nih.gov/10607034/ | Small study. |
| Hadza, San, Tsimane: ~6–7 h (5.7–7.1), rarely nap, no segmented sleep | Yetish et al. 2015, Current Biology https://pmc.ncbi.nlm.nih.gov/articles/PMC4720388 | |
| Sleep loss: weaker medial prefrontal "brake", louder amygdala; "gas pedal without enough brake" | Ben Simon et al. 2020, Nature Human Behaviour https://www.nature.com/articles/s41562-019-0754-8 · Sci Am https://www.scientificamerican.com/article/why-just-one-sleepless-night-makes-people-emotionally-fragile/ | Lab studies of sleep deprivation. Script applies it to "tired brain", not to 3 AM specifically. |
| Tips: don't watch the clock; get up if lying awake frustrated; see a doctor if nightly/exhausted (e.g. sleep apnea) | Standard CBT-I stimulus-control advice; RTÉ Brainstorm https://www.rte.ie/brainstorm/2026/0421/1569138-sleep-3am-insomnia-health/ | General advice, not medical claims. |

## Deliberately left out (not verified well enough)
- "Cortisol starts rising at exactly 3 AM" (only an Oura blog source).
- "Core body temperature bottoms out 2 h before waking" (only secondary summaries).
- Any claim that our ancestors definitely slept in two blocks.

## Production log (2026-12-15)
- **Narration:** `narration.mp3`, Uzair's ElevenLabs v4 take, 706 s (11:46). No audio tags were read aloud (checked against the script).
- **Word timings:** `words.json` = `[word, start_s, end_s]` × 1,998 from **Deepgram Nova-3** (smart_format), with name fixes applied (Ekirch, Wehr, Tsimane, savanna, 3:07, 3 AM). This replaces the proportional timing in `engine/gen_words.py`. The API key is never stored in the repo.
- **Pictures:** `scenes/s00a…s09d.jpg` = 81 Flow images from `shotlist.json` (cast: `brand/characters/`). `contact_sheet.jpg` = overview.
  - 61 are 2K (2720×1530, Nano Banana 3). **20 are 1K (1376×768, Nano Banana 2.1)**, because the daily NB3 limit ran out: s05m, s06a–f, s07a–g, s08a–e, s09a. Regenerate them at 2K after the limit resets if they look soft at 1080p.
- **Thumbnail:** `thumbnail.jpg` = T3, chosen by Uzair (lion shadow on the wall, "WHY 3 AM?"). T1 and T2 are kept in `thumbnail/` as Test & Compare alternates. Source: `thumbnail/Thumb.tsx` (Flow art + Remotion text).
- **Render:** `render.mp4` (not committed), 11:50, 1080p, rendered on Modal with `engine/modal_render.py` (24 × 8-CPU containers, 4.4 min).
- **Published 2026-12-15:** https://www.youtube.com/watch?v=3d7YDYBl1b8 (public, Education, 20 tags, chapters + sources in `description.txt`). Uploaded as `render_upload.mp4` (x264 CRF 22, max 4 Mbps, 280 MB; SSIM 0.986–0.990 vs the 840 MB master) because Postsiva returned 502 on the 840 MB file.
- **Studio optimisation (2026-12-15, all saved):** AI-use = No (cartoon, not realistic) · playlist "Stone Age Brain: Why Your Body and Mind Still Live in the Past" (oldest first) · exact English subtitles `subtitles.en.srt` (from Deepgram, `make_srt.py`) · A/B test **title + thumbnail**: T3 + "Why You Wake Up at 3 AM (Your Stone Age Brain Is on Night Watch)", T1 + "Why Do You Always Wake Up at 3 AM? (It's Your Caveman Brain)", T2 + "Your Brain Might Be Waking You Up at 3 AM on Purpose" · end screen (Subscribe + Best for viewer, 11:30–11:50) · cards at 2:20 → "What Happens If You Never Sleep?" and 9:15 → "Why You Wake Up and Can't Move" · Shorts 4yC5LY-tt_A, hBDm-cFvQG4 and rNePynTL9xw link to this video as "Related video" · translated title + description in Spanish, Portuguese and Hindi (`translations/`).
