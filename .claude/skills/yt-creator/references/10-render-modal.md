# Stage 10: Render on Modal (parallel containers)

**Goal:** render the full film fast without loading the owner's machine.
**Done when:** `render.mp4` exists and passes a frame-sheet QA and an audio duration check.

## Why Modal
The owner asked: "no need to render locally, we will use Modal, faster and keeps load low". The Modal CLI is already logged in on this machine (`modal profile current` → `uzairyasin395`), so **no tokens are needed**. Never ask for or paste Modal tokens.

## How engine/modal_render.py works (a copy is in scripts/)
1. Locally: `remotion bundle` with a **minimal public dir** (font + this project only) → a static bundle.
2. Uploads the bundle to the Modal Volume `facts-orbit-render` (`/<slug>`).
3. The image is `node:20-bookworm-slim` + python, Chromium libs, ffmpeg, `npm ci` and `npx remotion browser ensure` (built once, then cached).
4. `render_chunk` (**8 CPU, 8 GB**, no GPU, since Remotion is CPU-bound) renders one frame range `--muted --codec=h264 --crf=18 --concurrency=8`, run with `starmap` over all chunks.
5. Locally: lossless concat of the chunks, then the narration is muxed in **once** (no clicks at the seams), with `adelay` for the 15-frame offset.

```bash
# test 10 s first
modal run engine/modal_render.py --slug sleep3am --comp Sleep3AM --entry engine/src/build_sleep3am/entry.tsx \
  --out episodes/<ep>/test_10s.mp4 --frames 0-299 --chunk 150
# full film
modal run engine/modal_render.py --slug sleep3am --comp Sleep3AM --entry engine/src/build_sleep3am/entry.tsx \
  --out episodes/<ep>/render.mp4 --chunk 900
```
Run long renders with `run_in_background` and wait for the notification. Don't poll or sleep.

## Numbers from the 3 AM film
- Test: 300 frames, 2 containers, 34 s in total (about 8 fps per container).
- Full: 21,309 frames (11:50), 24 chunks of 900 → **4.4 minutes**, about 840 MB at CRF 18.
- Shorts (about 2,000 frames each, chunk 450): about 70–90 s each.

## QA after rendering
```bash
ffprobe -v error -show_entries format=duration render.mp4            # = TOTAL/30
ffmpeg -i render.mp4 -vf "fps=1/24,scale=480:-1,tile=6x5" -frames:v 1 qa/render_sheet.jpg
```
Look at the sheet: captions on the right words, callouts on cue, no black frames, the ending card present.

## Upload copy (see stage 12)
Postsiva rejects the 840 MB master (502). Make an upload copy that is visually identical and measure it:
```bash
nice -n 19 ffmpeg -i render.mp4 -c:v libx264 -preset faster -crf 22 -maxrate 4M -bufsize 8M -pix_fmt yuv420p -threads 4 -c:a copy -movflags +faststart render_upload.mp4
ffmpeg -ss 200 -t 20 -i render_upload.mp4 -ss 200 -t 20 -i render.mp4 -lavfi "[0:v][1:v]ssim" -f null -   # want All ≥ 0.98
```
Ours: 280 MB, SSIM 0.986–0.990, and a zoomed side-by-side crop looked identical. Tell the owner honestly that it's "technically a little lower, visually identical, YouTube re-encodes anyway".
