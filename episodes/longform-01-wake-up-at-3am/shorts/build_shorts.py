#!/usr/bin/env python3
"""Cut vertical Shorts out of the 3 AM long-form film.

    python3 episodes/longform-01-wake-up-at-3am/shorts/build_shorts.py

For each Short: a list of narration ranges (anchored on spoken phrases in ../words.json) is cut from
../narration.mp3 and joined -> engine/public/projects/<slug>/narration.wav; words, caption chunks, scenes
and callouts are re-timed onto the Short's own timeline -> engine/src/build_<slug>/words.ts (+ Short.tsx,
kit.tsx, entry.tsx). Then render with engine/modal_render.py exactly like the long film.
"""
import json, os, re, shutil, subprocess

HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(HERE); REPO = os.path.dirname(os.path.dirname(EP))
ENG = os.path.join(REPO, "engine"); FPS, LEAD, PAD, TAIL = 30, 15, 0.12, 45
words = json.load(open(os.path.join(EP, "words.json")))
sc_src = open(os.path.join(EP, "scenes.ts")).read()
SCENES = json.loads(re.search(r"SCENES[^=]*= (\[.*?\]);", sc_src, re.S).group(1))
CALLS = json.loads(re.search(r"CALLOUTS[^=]*= (\[.*?\]);", sc_src, re.S).group(1))
# long-film frame -> narration seconds
fsec = lambda f: (f - LEAD) / FPS
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
toks = [norm(x[0]) for x in words]
def find(ph, start=0):
    p = ph.split()
    for i in range(start, len(toks)):
        if toks[i:i + len(p)] == p: return i
    raise SystemExit(f"phrase not found: {ph}")
def rng(a, b):
    i = find(a); j = find(b, i) + len(b.split()) - 1
    return i, j

SHORTS = [
    dict(slug="sleep3am_s1", comp="Short18", key="18 MIN", title="WHY YOU WAKE UP AT 3 AM",
         ranges=[("over those twenty nights", "thats the night shift"), ("subscribe for a new fact", "every single day")],
         yt_title="Only 18 Minutes in 20 Nights: The Night Watch in Your Brain"),
    dict(slug="sleep3am_s2", comp="ShortClock", key="3 AM?", title="WOKE UP AT 3 AM?",
         ranges=[("why do you wake up at 3am", "why do you wake up at 3am"), ("so your eyes open in the dark", "like sleep apnea"),
                 ("subscribe for a new fact", "every single day")],
         yt_title="Woke Up at 3 AM? Don't Do This"),
    dict(slug="sleep3am_s3", comp="ShortHalf", key="HALF ASLEEP", title="WHY HOTELS RUIN YOUR SLEEP",
         ranges=[("think about the last time you slept", "thats a security system"), ("subscribe for a new fact", "every single day")],
         yt_title="Half Your Brain Stays Awake in a New Place"),
]

for S in SHORTS:
    slug = S["slug"]; P = os.path.join(ENG, "public", "projects", slug); B = os.path.join(ENG, "src", f"build_{slug}")
    shutil.rmtree(P, ignore_errors=True); shutil.rmtree(B, ignore_errors=True); os.makedirs(os.path.join(P, "scenes")); os.makedirs(B)
    segs, t_out = [], 0.0  # (src_start, src_end, out_start)
    for a, b in S["ranges"]:
        i, j = rng(a, b)
        s0, s1 = max(0.0, words[i][1] - PAD), words[j][2] + PAD
        if segs and abs(s0 - segs[-1][1]) < 0.01: s0 = segs[-1][1]
        segs.append((s0, s1, t_out, i, j)); t_out += s1 - s0
    # audio: cut + join, then loudness-normalise
    parts = []
    for k, (s0, s1, _, _, _) in enumerate(segs):
        p = os.path.join(P, f"_p{k}.wav")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{s0:.3f}", "-to", f"{s1:.3f}", "-i", os.path.join(EP, "narration.mp3"),
                        "-af", "afade=t=in:d=0.03,areverse,afade=t=in:d=0.05,areverse", "-ar", "48000", "-ac", "1", p], check=True)
        parts.append(p)
    lst = os.path.join(P, "_l.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    raw = os.path.join(P, "_raw.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", raw], check=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000",
                    os.path.join(P, "narration.wav")], check=True)
    for p in parts + [lst, raw]: os.remove(p)
    def out_sec(src):  # narration second -> short second (None if cut out)
        for s0, s1, o, _, _ in segs:
            if s0 <= src <= s1: return o + src - s0
        return None
    fr = lambda s: LEAD + round(s * FPS)
    W = []
    for s0, s1, o, i, j in segs:
        for t, a, b in words[i:j + 1]:
            W.append([fr(out_sec(a)), max(fr(out_sec(b)), fr(out_sec(a)) + 2), t])
    CH, st = [], 0
    for k in range(len(W)):
        n = k - st + 1; endp = bool(re.search(r"[.,!?;:]$", W[k][2])); gap = (W[k + 1][0] - W[k][1]) if k + 1 < len(W) else 99
        if k == len(W) - 1 or (n >= 2 and (endp or gap > 10)) or n >= 4: CH.append([st, k]); st = k + 1
    # scenes: every long-film scene visible inside a kept range, re-timed (first one starts at 0)
    SC = []
    for s0, s1, o, _, _ in segs:
        for idx, (f, sid) in enumerate(SCENES):
            a = fsec(f); b = fsec(SCENES[idx + 1][0]) if idx + 1 < len(SCENES) else 1e9
            if b <= s0 or a >= s1: continue
            start = fr(o + max(a, s0) - s0)
            if not SC or SC[-1][1] != sid: SC.append([start, sid])
    SC[0][0] = 0
    # last segment (subscribe line) keeps the scene that was on screen before it -> drop scenes that start there
    sub_start = fr(segs[-1][2]); SC = [s for s in SC if s[0] < sub_start - 5 or s is SC[0]]
    CO = [[fr(out_sec(fsec(f))), k, t, sub] for f, k, t, sub in CALLS if out_sec(fsec(f)) is not None]
    total = W[-1][1] + TAIL
    for _, sid in SC:
        src = os.path.join(EP, "scenes", f"{sid}.jpg"); dst = os.path.join(P, "scenes", f"{sid}.jpg")
        try: os.link(src, dst)
        except OSError: shutil.copy(src, dst)
    with open(os.path.join(B, "words.ts"), "w") as f:
        f.write(f"export const SLUG = {json.dumps(slug)};\nexport const KEY = {json.dumps(S['key'])};\nexport const TITLE = {json.dumps(S['title'])};\n")
        f.write(f"export const WORDS: [number, number, string][] = {json.dumps(W)};\nexport const CHUNKS: [number, number][] = {json.dumps(CH)};\n")
        f.write(f"export const SCENES: [number, string][] = {json.dumps(SC)};\n")
        f.write(f"export const CALLOUTS: [number, string, string, string][] = {json.dumps(CO, ensure_ascii=False)};\n")
        f.write(f"export const SUB_START = {sub_start};\nexport const VOICE_END = {W[-1][1]};\nexport const TOTAL = {total};\n")
    shutil.copy(os.path.join(ENG, "src", "kit.tsx"), B); shutil.copy(os.path.join(HERE, "Short.tsx"), B)
    open(os.path.join(B, "entry.tsx"), "w").write(
        'import React from "react";\nimport { Composition, registerRoot } from "remotion";\nimport { ShortFilm } from "./Short";\n'
        'import { TOTAL } from "./words";\n'
        f'const Root: React.FC = () => <Composition id="{S["comp"]}" component={{ShortFilm}} durationInFrames={{TOTAL}} fps={{30}} width={{1080}} height={{1920}} />;\n'
        'registerRoot(Root);\n')
    print(f"{slug}: {total / FPS:.1f}s  words {len(W)}  scenes {len(SC)}  callouts {[c[2] for c in CO]}")
json.dump([{k: S[k] for k in ("slug", "comp", "yt_title", "key")} for S in SHORTS], open(os.path.join(HERE, "shorts.json"), "w"), indent=1)
