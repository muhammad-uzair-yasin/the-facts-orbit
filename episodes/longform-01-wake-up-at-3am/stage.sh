#!/usr/bin/env bash
# Stage this long-form episode into the Remotion engine (used for local stills and by modal_render.py).
#   bash episodes/longform-01-wake-up-at-3am/stage.sh
# -> engine/src/build_sleep3am/   (kit.tsx, Film.tsx, entry.tsx, words.ts, scenes.ts)
# -> engine/public/projects/sleep3am/  (narration.wav loudness-normalised, scenes/*.jpg hard-linked)
set -euo pipefail
EP="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$EP/../.." && pwd)"; ENG="$REPO/engine"; SLUG=sleep3am
python3 "$EP/build_timing.py" >/dev/null
B="$ENG/src/build_$SLUG"; P="$ENG/public/projects/$SLUG"
rm -rf "$B" "$P" && mkdir -p "$B" "$P/scenes"
cp "$ENG/src/kit.tsx" "$EP/Film.tsx" "$EP/entry.tsx" "$EP/words.ts" "$EP/scenes.ts" "$B/"
ffmpeg -y -v error -i "$EP/narration.mp3" -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 "$P/narration.wav"
cp -l "$EP"/scenes/*.jpg "$P/scenes/" 2>/dev/null || cp "$EP"/scenes/*.jpg "$P/scenes/"
echo "staged $SLUG: $(ls "$P/scenes" | wc -l) scenes"
