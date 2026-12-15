#!/usr/bin/env bash
# mvscenes.sh id1 id2 ... : moves the N newest jpgs in Downloads (oldest first) to scenes/<id>.jpg in click order
cd "${SCENES_DIR:?set SCENES_DIR to the episode scenes folder}"
n=$#; mapfile -t f < <(ls -t ~/Downloads/*.jpg | head -$n | tac)
[ ${#f[@]} -eq $n ] || { echo "expected $n got ${#f[@]}"; exit 1; }
i=0; for id in "$@"; do mv "${f[$i]}" "$id.jpg"; echo "$id <- $(basename "${f[$i]}")"; i=$((i+1)); done
