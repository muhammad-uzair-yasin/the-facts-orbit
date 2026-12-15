# Stage 14: Cut vertical Shorts from the long video

**Goal:** 2–3 self-contained Shorts (≤ ~70 s) that feed viewers to the long video.
**Done when:** they're scheduled, and each has a cover thumbnail, a description with the full-video link, AI use = No and **Related video → the long video**.

## 1. Pick clips
Measure candidate ranges by spoken phrase (see the snippet below). Good clips have their own hook and payoff:
- "Over those 20 nights… how much time was the whole camp asleep?" → "That's the night shift." (70 s)
- The hook "Why do you wake up at 3 AM?" + the tips section (57 s), joined as 2 ranges
- "Think about the last time you slept in a hotel…" → "That's a security system." (73 s)
Always add the CTA range "Subscribe for a new fact every single day." at the end.

```python
norm=lambda s: re.sub(r"[^a-z0-9]","",s.lower())   # "3 AM?" -> "3am"
```

## 2. Build: scripts/build_shorts.py + scripts/Short.tsx
- Cuts each range from narration.mp3 (±0.12 s padding, tiny fades), joins them and loudness-normalises → `engine/public/projects/<slug>/narration.wav`.
- Re-times words, caption chunks (≤4 words), scenes and callouts onto the Short's own timeline → `engine/src/build_<slug>/words.ts` (+ Short.tsx, kit.tsx, entry.tsx with the composition id).
- Short.tsx (1080×1920): each 16:9 still is scaled to the full height (3413 px wide) and **pans sideways** across it (alternating direction), so the whole picture is seen. Then a cover keyword for the first ~1 s (channel rule), a title chip, big captions (78 px at y=1300), callouts, and a **"FULL STORY: WHY YOU WAKE UP AT 3 AM ▶ / tap the video link below"** end card during the subscribe line.
- Check 3 stills each locally (the cover, a callout, the end).

## 3. Render + publish
- Modal: `modal run engine/modal_render.py --slug <slug> --comp <Comp> --entry engine/src/build_<slug>/entry.tsx --out shorts/out/<slug>.mp4 --chunk 450`.
- Covers: the frame-8 still (the cover keyword) as `<slug>_thumb.jpg`.
- Upload the video + cover → `YOUTUBE_POST_SHORT` with `native_schedule:true`, `scheduled_time` (one per day, in a free slot), `thumbnail_image_id`, tags, category 27, and a description with "▶ Full story: … → <long video URL>" + the source.
- Then in Studio, for each Short: AI use = No, and **Related video** = the long video (wait for processing).

Ours: RQ7NboV5e7k (Dec 16 02:00 PKT), d3ujnFoDD0w (Dec 17), rJxbVaU_EuQ (Dec 18), all at 21:00 UTC = 4 PM ET, kept separate from the daily 19:00 PKT Short.
