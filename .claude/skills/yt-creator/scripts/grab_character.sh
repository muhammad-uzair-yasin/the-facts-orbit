#!/usr/bin/env bash
# grab.sh NAME : moves the 2 newest image_*.jpg from Downloads as NAME_portrait / NAME_body
cd "${CAST_DIR:-$(git rev-parse --show-toplevel)/brand/characters}"
mapfile -t f < <(ls -t ~/Downloads/image_*.jpg | head -2)
[ ${#f[@]} -eq 2 ] || { echo "need 2 files, got ${#f[@]}"; exit 1; }
mv "${f[1]}" "$1_portrait.jpg"; mv "${f[0]}" "$1_body.jpg"; ls -la "$1"_*
