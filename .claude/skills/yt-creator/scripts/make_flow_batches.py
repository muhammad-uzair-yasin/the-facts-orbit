#!/usr/bin/env python3
"""Split an episode's shotlist.json into Flow assistant messages of 10 prompts each.

    python3 make_flow_batches.py episodes/<ep>/shotlist.json [out_dir]

Skips ids that already have scenes/<id>.jpg. Each batch text tells Flow: one image per prompt, 16:9, our art style,
no text, and to keep the [code] at the start of each prompt (needed by flow_download.js).
"""
import json, os, sys
shot = sys.argv[1]; ep = os.path.dirname(os.path.abspath(shot))
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ep, "flow_batches")
os.makedirs(out, exist_ok=True)
done = {f[:-4] for f in os.listdir(os.path.join(ep, "scenes"))} if os.path.isdir(os.path.join(ep, "scenes")) else set()
rest = [x for x in json.load(open(shot)) if x["id"] not in done]
STYLE = "same art style as our characters (bold flat 2D vector cartoon, thick dark-brown outlines, soft cel shading)"
for k in range(0, len(rest), 10):
    b = rest[k:k + 10]
    txt = (f"Generate {len(b)} separate images, exactly one image per prompt, landscape 16:9, {STYLE}. No text or letters in the "
           "images. Start each image prompt with its code in brackets. " + " ".join(f"[{x['id']}] {x['prompt']}." for x in b))
    p = os.path.join(out, f"b{k // 10 + 1:02d}.txt"); open(p, "w").write(txt)
    print(p, [x["id"] for x in b])
