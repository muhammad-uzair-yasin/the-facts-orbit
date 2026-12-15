#!/usr/bin/env python3
"""words.json (Deepgram) -> subtitles.en.srt. Times shifted +0.5 s (narration starts at film frame 15).
Cues: max ~42 chars per line, 2 lines, break at sentence ends / pauses, 1-6 s each."""
import json, re, os
HERE = os.path.dirname(os.path.abspath(__file__)); OFF = 0.5
w = json.load(open(os.path.join(HERE, "words.json")))
def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"
cues, cur = [], []
for i, (t, s, e) in enumerate(w):
    cur.append((t, s, e))
    text = " ".join(x[0] for x in cur)
    gap = w[i + 1][1] - e if i + 1 < len(w) else 9
    dur = e - cur[0][1]
    if i == len(w) - 1 or (re.search(r"[.?!]$", t) and len(text) > 15) or gap > 0.6 or len(text) > 74 or dur > 6:
        cues.append(cur); cur = []
def wrap(text):
    if len(text) <= 42: return text
    words = text.split(); best = None
    for k in range(1, len(words)):
        a, b = " ".join(words[:k]), " ".join(words[k:])
        score = abs(len(a) - len(b))
        if best is None or score < best[0]: best = (score, a + "\n" + b)
    return best[1]
out = []
for n, c in enumerate(cues, 1):
    start = c[0][1] + OFF
    end = max(c[-1][2] + OFF + 0.15, start + 1.0)
    if n < len(cues): end = min(end, cues[n][0][1] + OFF - 0.02)
    out.append(f"{n}\n{ts(start)} --> {ts(end)}\n{wrap(' '.join(x[0] for x in c))}\n")
open(os.path.join(HERE, "subtitles.en.srt"), "w").write("\n".join(out))
print(len(cues), "cues")
