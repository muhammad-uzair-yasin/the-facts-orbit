# Stage 8: Word timings (Deepgram) + scene/callout timing

**Goal:** exact start/end times for every spoken word, then scene changes and on-screen callouts anchored to the phrases they illustrate.
**Done when:** `words.json`, `words.ts` and `scenes.ts` exist and `build_timing.py` reports 0 missing anchors.

## 1. Deepgram Nova-3 (the key comes from the user, per session)
Use it as a temporary variable only. Never write it to a file, never commit it, and suggest the user rotates it if they pasted it in chat.
```bash
DG_KEY='<key from user>'
curl -s -X POST "https://api.deepgram.com/v1/listen?model=nova-3&language=en&smart_format=true&punctuate=true&utterances=true" \
  -H "Authorization: Token $DG_KEY" -H "Content-Type: audio/mpeg" --data-binary @narration.mp3 -o deepgram.json
```
Convert to `words.json` = `[[punctuated_word, start_s, end_s], ...]` and delete the raw response.

## 2. Check the read, then fix names
Diff the Deepgram words against `narration.txt` (difflib on normalised tokens). Expected differences are only number formatting (smart_format writes "3am", "2017", "1697", "2,000"; these look good in captions). Anything else means a tag was read out loud or a word was skipped, so ask for a re-take of that part.
Fix misheard proper names in `words.json` (we had eckertsch→Ekirch, ware→Wehr, simani→Tsimane, savannah→savanna, 3am→"3 AM", 307/03:07/"Three zero seven"→"3:07").

## 3. build_timing.py → words.ts + scenes.ts
`scripts/build_timing.py` (copy it into the episode):
- **Film frame = 15 + round(sec × 30)**: the narration starts at frame 15.
- `WORDS [startFrame, endFrame, text]`, `CHUNKS` (2–5 words, break at punctuation or a pause > 0.35 s), `VOICE_END`, `TOTAL` (= VOICE_END + 120 frames of outro).
- `ANCHORS`: an ordered list of `(scene_id, "spoken phrase")`. Each scene starts 4 frames before the first word of its phrase. The phrase search runs forward from the previous match, so list anchors in spoken order (the ids can be out of order, for example s03m before s03l).
- Tokens are split on non-alphanumerics and apostrophes are removed: write "youre", "thats", "dont". Avoid numbers in anchors (Deepgram writes digits), or match them as split tokens ("2 000").
- `CALL`: `(phrase, "big"|"label", text, sub)` gives the kinetic callouts ("18 MINUTES / in 20 nights", "“FIRST SLEEP” / court record · 1697", label "Brown University · 2016").
- It prints the shortest, longest and average scene length. Aim for about 8–9 s on average. Scenes over 16 s are fine with slow motion but can feel static.
