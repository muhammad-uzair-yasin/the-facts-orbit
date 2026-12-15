# Stage 17: Repo bookkeeping (the repo is the memory)

Do this after every milestone, not only at the end.

## Episode folder layout (episodes/longform-NN-<slug>/)
```
BRIEF.md                    status · decisions · why this topic · fact sheet + sources · left-out claims · production log · links
script.md                   narration + 🎬 picture notes + [audio tags]
narration_elevenlabs*.txt   for ElevenLabs (tagged, full + 3 parts)
narration.txt               clean text
narration.mp3               owner's recording (committed; small)
words.json                  Deepgram word timings (name-fixed)
build_timing.py → words.ts, scenes.ts
shotlist.json · scenes/*.jpg · contact_sheet.jpg
Film.tsx · entry.tsx · stage.sh
thumbnail/ (Thumb.tsx, t*_art.jpg, thumb_T*.jpg) · thumbnail.jpg (chosen)
description.txt · subtitles.en.srt · make_srt.py · translations/
shorts/ (build_shorts.py, Short.tsx, publish.json, shorts.json, out/*_thumb.jpg)
qa/ (gitignored)  render.mp4 / render_upload.mp4 / test_10s.mp4 (gitignored: *.mp4)
```

## Always update
- `BRIEF.md`: append a dated line for each decision or change (voice model, thumbnail pick, publish URL, Studio changes, Shorts IDs).
- `docs/publish-log.md`: one row per published or scheduled item (date · title · Postsiva media id · YouTube URL · time · notes).
- `AGENTS.md` → "Current status": one paragraph about the new pipeline/episode so the next agent knows.
- `docs/competitors.md`: research findings.

## Commit and push
```bash
git grep --cached -n "<any key fragment>" || echo "no key in staged files"   # check before every commit
git add <specific paths>      # never `git add -A` blindly (brand/channel drafts stayed uncommitted on purpose)
git commit -m "Long-form pilot: ... — published (Postsiva)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push
```
The repo's rule is that commit + push is part of "done" for every video.

## Memory (Claude's own)
Save non-obvious working preferences in the memory folder (for example the engagement-first script style, the Flow batch/download technique), not things the repo already records.
