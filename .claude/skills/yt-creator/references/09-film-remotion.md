# Stage 9: Build the film (Remotion 1920x1080)

**Goal:** an engaging 1080p film made only from still images: motion, captions, title, callouts and an ending card.
**Done when:** 3 local stills (the opening, a callout, a mid-section frame) look right.

## The engine
- `engine/` = Remotion **4.0.242**, React 18. `engine/src/kit.tsx` gives `FontStyle` (Inter 800 from `public/inter800.woff2`), `CAPTION_FONT` and the easing helpers `ramp eio eout lerp clamp01`.
- The Shorts engine (`factkit.tsx`, `render.sh`) is 1080×1920. The long-form film is self-contained in the episode's `Film.tsx` (template: `assets/Film.template.tsx`).

## Film.tsx anatomy (what each part does and why)
- **Scene**: each still fills 1920×1080 with a slow camera move. Moves cycle every 5 scenes (push in, pull out, pan right, push + drift, pan left), so consecutive shots never repeat, with a small random offset per id. A 14-frame crossfade, and only scenes near the current frame are rendered (fast).
- **SectionDip**: a short dip to dark at each `sXXa` scene, so chapters feel like chapters.
- **Vignette + CaptionShade**: readability.
- **TitleChip** (top-left, the whole video): the orbit-planet logo + "WHY YOU WAKE UP AT **3 AM**". It's a channel rule that the title stays visible.
- **Captions** (bottom): word-by-word; the spoken word sits in a yellow pill (#FFD60A), said words are white, upcoming words faded. Font 58, side margins 160.
- **Callout**: "big" = a huge yellow outlined word with a subtitle (120 frames); "label" = a yellow chip top-left (150 frames).
- **End**: after VOICE_END, a dark overlay with "THE FACTS ORBIT · A new fact every single day".
- **Audio**: `<Sequence from={15}><Audio src={staticFile('projects/<slug>/narration.wav')}/></Sequence>`.
- **No SFX**: an owner rule (SFX felt "totally off").

## Stage it + local stills
`scripts/stage.sh` (in the episode): runs build_timing, copies `kit.tsx + Film.tsx + entry.tsx + words.ts + scenes.ts` → `engine/src/build_<slug>/`, loudness-normalises the narration to `engine/public/projects/<slug>/narration.wav` (-14 LUFS) and hard-links the scenes.
```bash
bash episodes/<ep>/stage.sh
cd engine && npx remotion still src/build_<slug>/entry.tsx <CompId> /tmp/still_300.jpg --frame=300 --image-format=jpeg --log=error
```
Stills are cheap. Full renders go to Modal (stage 10). `npx remotion still` copies the whole `public/` dir (about 350 MB with old projects), which is slow but fine. Pass `--public-dir` with a minimal copy to speed it up.

## Things to look at in stills
Caption overlap with faces, callout placement over the art, the title chip position, crossfades not mid-frame, text inside safe margins.
