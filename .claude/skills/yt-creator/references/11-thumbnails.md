# Stage 11: Thumbnails (Flow art + crisp text)

**Goal:** 3 strong 1280×720 options that read at phone size; the owner picks the main one, and all 3 go into the A/B test.
**Done when:** `thumbnail.jpg` (the chosen one) and `thumbnail/thumb_T1..T3.jpg` exist.

## 1. Art in Flow (no text)
One assistant message with 3 prompts `[t1] [t2] [t3]`. Ask for: landscape 16:9, punchier than the scenes (high contrast, saturated, dramatic light), **the left 40% simple and dark for text**, no text except the clock digits. Our three:
- t1: an extreme close-up of OGI MODERN's shocked face lit red by a big **3:07** clock (the strongest emotion).
- t2: OGI MODERN bolt upright with a ghostly BRAKKA guard with a spear behind the bed (tells the story).
- t3: OGI MODERN clutching a blanket with a giant **lion shadow** on the wall (mystery). **The owner chose this one.**

## 2. Text added by us, never by Flow (Flow misspells)
`thumbnail/Thumb.tsx` (template in assets/) renders a Remotion still per variant: the art + a dark left gradient + huge yellow outlined text (Inter 800) + an optional white second line.
```bash
npx remotion still src/build_thumb/Thumb.tsx T1 out.png --public-dir=<dir with inter800.woff2 + projects/thumb/*.jpg>
```
Rules learned:
- Keep the main word on one line (`whiteSpace: nowrap`); "3 / AM?" broken over two lines looks weak.
- Move the text away from faces and characters (a `top` prop per variant).
- Don't promise more than the video says: "IT'S NOT RANDOM" became "CAVEMAN BRAIN?", because the video says "might be on purpose".
- At most 2–4 words.

## 3. Check at small size
Make a comparison image with each at 640×360 and 240×135 (phone size). If you can't read it at 240 px, fix it.

## 4. Present
Show all 3 with a one-line "strength" each, give a pick, and suggest uploading all 3 to Test & Compare (stage 13).
