# yt-creator scripts (copies of the ones used for longform-01)

| File | Stage | Use |
|---|---|---|
| yt_search_demand.js | 2–3 | paste in javascript_tool on youtube.com; edit `qs` |
| make_flow_batches.py | 7 | shotlist.json → 10-prompt Flow messages |
| flow_download.js | 6–7 | inject once in the Flow tab; `window.__dl()` per batch |
| mvscenes.sh | 7 | `SCENES_DIR=episodes/<ep>/scenes mvscenes.sh <ids in click order>` |
| grab_character.sh | 6 | `grab_character.sh NAME` → brand/characters/NAME_portrait/body.jpg |
| build_timing.py | 8 | copy into the episode; edit ANCHORS + CALL |
| stage.sh | 9 | copy into the episode; edit SLUG |
| modal_render.py | 10 | lives at engine/modal_render.py (this is a copy) |
| make_srt.py | 13 | words.json → subtitles.en.srt (+0.5 s offset) |
| build_shorts.py + Short.tsx | 14 | copy into episodes/<ep>/shorts/; edit SHORTS ranges |

Templates for Film/entry/Thumb/Banner/BRIEF/description are in ../assets/.
