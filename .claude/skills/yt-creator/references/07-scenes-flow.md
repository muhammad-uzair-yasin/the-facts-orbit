# Stage 7: Shot list + batch scene images in Flow

**Goal:** about 80 consistent 16:9 scene images, one every ~8–9 seconds of narration, each saved as `scenes/<id>.jpg`.
**Done when:** every id in `shotlist.json` has a file and the contact sheet looks consistent.

## 1. Shot list
`shotlist.json` = `[{"id":"s03h","sec":3,"prompt":"OGI dramatically revealing a giant stone tablet... leave the tablet face blank for text"}, ...]`
- id = `s<section><letter>` (s00a…s09d). The section number matches the script's `##` sections.
- Name cast members in CAPS (OGI, OGI MODERN, BRAKKA…) so Flow uses the saved Character.
- Ask for **no text in images** (Flow garbles letters). Exceptions are simple things like a clock showing 3:07, which worked. Leave blank surfaces ("leave the tablet blank for text") where the film adds kinetic text.
- Count: narration seconds ÷ 8.5 ≈ the number of scenes (706 s → 81).

## 2. Test ONE image first
Owner instruction: "don't create all first, try one". Generate 1 and check the character consistency, the 16:9 ratio and the resolution (2K = 2720×1530) before batching.

## 3. Batch through the project assistant (10 prompts per message)
Build the batch texts from shotlist.json (see `scripts/make_flow_batches.py`). The message format that worked:
```
Generate 10 separate images, exactly one image per prompt, landscape 16:9, same art style as our characters (bold flat 2D
vector cartoon, thick dark-brown outlines, soft cel shading). No text or letters in the images. Start each image prompt with
its code in brackets. [s01a] OGI lying on an animal hide... [s01b] Dark savanna grass at night... ...
```
Type it into **What's next?** (click about 680,765), press Return, and wait about 80–90 s. Zoom on the assistant message area to read "Generated all 10 …".
The `[code]` ends up in each image's prompt text, which is how the downloader knows which image is which.

## 4. Auto-download without clicking each one
Inject `scripts/flow_download.js` once (it defines `window.__dl` and `window.__done`), then for each batch run `window.__dl(); 'started'` → wait about 40 s (use `computer wait`, never bash `sleep`) → read `JSON.stringify({run:window.__dlrun, order:window.__order})`. It clicks each `Download` button whose card has a new `[code]`, 3 s apart, and records the click order.
Then move the files in that order: `scripts/mvscenes.sh s01c s01b s01a ...` (the newest N jpgs in ~/Downloads, oldest first → `scenes/<id>.jpg`). Check the descriptive Flow filenames (for example "Animals_stalking_toward_campfire…") against the ids it prints.

## 5. Quality check
Build a contact sheet (PIL grid, label each tile with its id) and look at it. Check resolution: `Counter(Image.open(f).size ...)`.

## Limits and gotchas
- **Nano Banana 3 has a daily cap** (it resets about 24 h after first use). After that Flow silently uses **Nano Banana 2.1 at 1K (1376×768)**, or asks "Generate N images with Nano Banana 3 / switch to 2.1 / 2 Lite". 20 of our 81 scenes ended up 1K. They're usable with gentle zooms but softer; regenerate after the reset if quality matters.
- A JS call that awaits longer than 45 s times out (CDP), so start downloads without awaiting and poll.
- Clicking near the chat box can open Agent settings. That panel has **Image defaults** (model, 16:9, outputs) and project **Memory**, which are useful but easy to open by accident.
- Close stray tabs you opened by accident (for example a Google One upgrade page) with `tabs_close_mcp`.
