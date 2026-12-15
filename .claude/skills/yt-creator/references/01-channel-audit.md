# Stage 1: Channel audit

**Goal:** know what already works on our own channel before planning anything new.
**Done when:** you can say which formats/styles/topics win, with numbers, and the owner agrees.

## 1. Pull the channel's videos with stats
Use Postsiva (no browser needed):
```
search_tools → YOUTUBE_GET_ACCOUNTS            (find account_id; Facts Orbit = UClV1WKFxpcsT2_4MvfxJP-A)
multi_execute_tool → YOUTUBE_GET_POSTS {account_id, limit: 60}
multi_execute_tool → YOUTUBE_GET_SCHEDULED_POSTS {account_id, status:"scheduled"}   # what is already queued
```
`GET_POSTS` returns id, title, views, likes, duration, publish time. If it says NEEDS_REFRESH, call the matching refresh tool first.
For one video in depth: `YOUTUBE_GET_POST_INSIGHTS {account_id, post_id}` (watch time, average view duration, subs gained; analytics lag 1–3 days).

## 2. Look at the videos, not only the numbers
Open the channel's Shorts/Videos tab in the built-in browser (`preview_start` with the channel URL, then `get_page_text` / screenshots) and group videos by **visual style** and **topic type**. Example from Dec 2026:

| Style | Videos | Avg views | Notes |
|---|---|---|---|
| 3D round-head characters | 21 | ~1,190 | 20 of 21 got 900+ |
| 2D flat cartoon | 27 | ~560 | 11 under 300; self-help in 2D flopped |

Write down: which style wins, which topics win in which style, and any junk (an accidental "Screen Recording…" upload, private test videos).

## 3. Turn it into decisions
- Which style is the default from now on.
- Which topics to remake.
- What to stop doing.
Save the audit with dates in `docs/` or the episode BRIEF so the next session doesn't redo it.

## Gotchas
- Shorts results don't transfer automatically to long-form. In this niche, 2D stick-figure long-form gets millions of views even though 2D *Shorts* lost on our channel. Audit per format.
- Don't make or delete channel changes during an audit. Just report (for example "the screen-recording upload is still public; make it private?").
