---
name: yt-creator
description: End-to-end YouTube long-form video factory for The Facts Orbit (and similar faceless explainer channels). Covers channel audit, competitor and demand research, an engagement-first script, ElevenLabs v4 narration with audio tags, an original cast and scene images made in Google Flow, Deepgram word timings, a Remotion 1920x1080 film rendered in parallel on Modal, thumbnails, publishing through Postsiva, YouTube Studio optimisation (A/B tests, subtitles, end screens, cards, translations), cutting vertical Shorts from the long video, and the promotion decision. Use this skill whenever the user wants to make, plan, research, script, voice, illustrate, render, upload, optimise or promote a YouTube video or Short, pick video topics, study competitor channels, build characters in Flow, or asks "make the next video", "next episode", "do what we did for the 3 AM video", even if they don't say "yt-creator".
---

# yt-creator: from zero to a published, optimised long-form video

This skill records the exact pipeline used to make and ship **"Why You Wake Up at 3 AM (Your Stone Age Brain Is on Night Watch)"** (https://www.youtube.com/watch?v=3d7YDYBl1b8), the first long-form video on The Facts Orbit, on 2026-12-15. Every stage below links to a detailed guide in `references/` and, where there is code, to a working script in `scripts/`. The worked example lives in `episodes/longform-01-wake-up-at-3am/`, so open its `BRIEF.md` whenever you want to see real values.

Read the repo's `AGENTS.md`, `docs/rules.md` and `docs/posting.md` first. Those rules still apply, and where this skill and a rule disagree, the rule wins unless the owner (Uzair) said otherwise in the session.

## Who does what
- **Uzair (owner):** approves topics, scripts, characters and thumbnails, and records the narration in ElevenLabs with his cloned voice. He decides anything that spends money or changes the live channel.
- **You (agent):** research, script, generate images in Flow through Claude in Chrome, timing, film code, the Modal render, QA, uploads through Postsiva, Studio edits through Chrome, and the repo bookkeeping.
- **Ask before** anything public or paid: publishing, editing a live video, changing channel branding, running ads. A clear "yes, publish it" or "apply all" from the user counts as approval for exactly that action.

## The pipeline (do the stages in order; each guide says what "done" looks like)

| # | Stage | Guide | Output |
|---|---|---|---|
| 1 | Channel audit (what works on our channel) | `references/01-channel-audit.md` | audit notes |
| 2 | Competitor research (study winning channels in the niche) | `references/02-competitor-research.md` | `docs/competitors.md` |
| 3 | Topic demand check + own series angle | `references/03-topic-demand.md` | shortlist with numbers |
| 4 | Script: research → verify facts → engagement rewrite | `references/04-scriptwriting.md` | `script.md`, `BRIEF.md` |
| 5 | Narration files + ElevenLabs v4 audio tags | `references/05-voice-elevenlabs.md` | `narration_elevenlabs*.txt`, then `narration.mp3` from Uzair |
| 6 | Original cast in Google Flow (Create Character) | `references/06-characters-flow.md` | `brand/characters/*` |
| 7 | Shot list + batch scene images in Flow | `references/07-scenes-flow.md` | `shotlist.json`, `scenes/*.jpg` |
| 8 | Word timings (Deepgram) + scene/callout timing | `references/08-timing-deepgram.md` | `words.json`, `words.ts`, `scenes.ts` |
| 9 | Build the film (Remotion, 1920x1080) | `references/09-film-remotion.md` | `Film.tsx`, `entry.tsx`, stills |
| 10 | Render on Modal (parallel containers) | `references/10-render-modal.md` | `render.mp4` |
| 11 | Thumbnails (Flow art + crisp text) | `references/11-thumbnails.md` | `thumbnail.jpg` + A/B alternates |
| 12 | Publish through Postsiva | `references/12-publishing-postsiva.md` | live YouTube URL |
| 13 | YouTube Studio optimisation (8 fixes) | `references/13-studio-optimization.md` | A/B test, subtitles, end screen, cards, playlist, translations, linked Shorts |
| 14 | Cut vertical Shorts from the long video | `references/14-shorts-from-longform.md` | 2–3 scheduled Shorts linked to the long video |
| 15 | Promotion decision (ads or not) | `references/15-promotion.md` | go/no-go with numbers |
| 16 | Channel branding (profile, banner, description) | `references/16-channel-branding.md` | `brand/channel/*` (only applied with approval) |
| 17 | Bookkeeping: log, commit, push | `references/17-repo-bookkeeping.md` | `publish-log.md`, `BRIEF.md`, `AGENTS.md`, git |

`references/18-gotchas.md` lists every problem we hit and the fix. **Read it before stages 7, 10, 12 and 13.** It will save hours.
`references/19-checklist.md` is a one-page checklist for the whole run.

## Golden rules (why they matter)
1. **Engagement first, but never invent facts.** The owner wants scripts that hold attention like the big channels (Ink Explainer, Basically Primitive). Credibility is the brand, so every claim still needs a source in `BRIEF.md`. If a claim is only a theory, say so in the script.
2. **The hook is the topic.** The first spoken line states what the video answers, for example "Why do you wake up at 3 AM?". Viewers decide in a second.
3. **Original look, never a copy.** Our characters are our own (not stick figures copied from a competitor). Casts are per series; the channel brand stays topic-neutral.
4. **Motion comes from our code, not from paid AI video.** Flow makes still images only. Don't use Animate, because it costs credits. Remotion adds all the movement.
5. **Keep the owner's machine light.** Render on Modal. Locally, only bundle, make stills, compress and do the joins.
6. **Measure, don't guess:** demand numbers before topics, SSIM before claiming compression is lossless, frame sheets before claiming a render is fine.
7. **Secrets never touch the repo.** Use API keys (Deepgram and so on) only as temporary environment variables. Never ask for passwords, and use the existing Modal CLI login.
8. **The repo is the memory.** After every stage that changes something, update the episode `BRIEF.md`, and at the end `docs/publish-log.md` and `AGENTS.md`, then commit and push. MP4s stay out of git.

## Tools this pipeline uses
- **Claude in Chrome** (the user's real Chrome, signed in to Google Flow and YouTube Studio). If two browsers are connected, ask which one, then `select_browser`.
- **Built-in browser** for public YouTube pages and research (no sign-in needed).
- **WebSearch** for fact checks and tool docs (ElevenLabs tags, and so on).
- **Postsiva MCP** (`search_tools` → `multi_execute_tool`) for uploads, publishing, scheduling and channel data. The Facts Orbit channel id is `UClV1WKFxpcsT2_4MvfxJP-A`.
- **Deepgram** REST API (Nova-3) for word timestamps. The key comes from the user, per session.
- **Remotion 4.0.242** in `engine/` and **Modal** (`engine/modal_render.py`, CLI already logged in).
- `ffmpeg` and `PIL` locally.

## Starting a new episode quickly
1. Make the folder `episodes/longform-NN-<slug>/`.
2. Copy `scripts/build_timing.py`, `scripts/make_srt.py`, `scripts/stage.sh` and `assets/Film.template.tsx` (rename it to `Film.tsx`), plus `entry.tsx`. Change `SLUG`, the composition id and the title text.
3. Follow stages 3→17. Reuse the Flow project and its cast if the episode belongs to the same series; otherwise make a new cast (stage 6).
