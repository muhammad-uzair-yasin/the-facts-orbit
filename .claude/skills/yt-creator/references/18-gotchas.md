# Gotchas we hit (and the fix)

## Browser / Chrome
- **Two Chrome browsers connected** → you must ask which one (list each deviceId), then `select_browser`.
- **Clicks blocked "covered by another element"** on YouTube chips → click by screenshot coordinate instead of ref.
- **Hidden built-in browser pane** can't scroll/hover (it times out) → read with `get_page_text`/`javascript_tool`, or use Claude in Chrome.
- **File inputs**: never click upload buttons (native dialog). `find` "file input" → `file_upload` with absolute paths (≤10 MB per call).
- **JS calls > 45 s time out** (CDP) → start async work without awaiting (`window.__dl()`), then poll a window variable.
- **Bash `sleep N` + command is blocked** → use `computer wait` in the browser, or `run_in_background` and wait for the notification.
- Stray tabs opened by a misclick (Google One upgrade, Clips & Shorts) → `tabs_close_mcp`.

## Google Flow
- **Nano Banana 3 daily cap** → it falls back to NB 2.1 at 1K (1376×768) or asks which model. Plan big batches early in the day; note which files are 1K.
- The `[code]` prefix in prompts is what maps downloads to scene ids. Without it, sorting files is guesswork.
- Downloads get content-based names ("People_sleeping_by_campfire_….jpg") → map by mtime order to the recorded click order, and sanity-check the names.
- Character portrait/body downloads are `image_YYYYMMDDHHMMSS.jpg`.

## Narration / timing
- ElevenLabs tags need **v4** (v3 doesn't fully support voice clones; v2 ignores tags). No SSML breaks on v3/v4.
- Deepgram smart_format writes digits ("3am", "2017") → anchors must avoid numbers or match split tokens; fix names after.
- An MP3 dropped in the repo root instead of the episode folder → find it and move it.

## Render / upload
- **Postsiva 502 on the 840 MB file** → compress (CRF 22, max 4 Mbps), prove it with SSIM, then upload (280 MB OK).
- **Postsiva image upload "Connect YouTube for this workspace"** when `platform:"youtube"` is passed to get_upload_link → omit platform.
- A newly published video shows `UNPLAYABLE` / length 0 for a few minutes (processing). That's normal.

## YouTube Studio
- **Cards timecode is MM:SS:FF** → "00:02:20" = 2 s 20 frames. Type "02:20:00".
- **The language picker shifts** after adding a language → select it by name with `find`, and verify the dialog header (it once opened "Basque"; discard if wrong).
- **The hashtag autocomplete popup** after typing descriptions → click the dialog header to dismiss (Escape may close the dialog).
- **A/B test needs Save** after "Set test", or it won't start.
- **The Related video field** appears only after a Short finishes processing.
- The "AI use" question can be left unanswered by uploads → set it explicitly.

## Owner preferences (follow them)
- Wants **engaging** scripts like the top channels; keep the facts real anyway.
- Wants **our own characters**, not copied styles; casts per series; brand topic-neutral.
- Wants renders on **Modal**, not locally.
- Voice = **ElevenLabs** (his clone); test one image before batches; batch prompts are fine.
- Don't touch branding until told; ask before spending money.
