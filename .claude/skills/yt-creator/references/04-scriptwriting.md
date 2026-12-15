# Stage 4: Script (research → verify → engagement rewrite)

**Goal:** a 10–14 minute script that holds attention like the top channels and where every fact is sourced.
**Done when:** `script.md` (narration plus 🎬 picture notes) and `BRIEF.md` (a fact sheet with sources) exist and the owner approves.

## 1. Research and verify first
- Run 4–6 parallel `WebSearch` calls for the core studies (primary papers on PubMed/PMC, university press releases, NIH pages).
- For each claim, record **claim → source URL → caveat** in `BRIEF.md` (template: `assets/BRIEF.template.md`).
- Leave out anything you can only find on blogs (for example "cortisol rises at exactly 3 AM", "core temperature lowest 2 h before waking"). List them under "Deliberately left out".
- Note real disagreements (Ekirch vs Boyce on "second sleep"; Yetish 2015 found no segmented sleep). The script uses them as a plot twist, which builds trust.
- The owner once said "no need to verify facts, I want engaging". We kept the verified facts and put the effort into storytelling instead. Inventing facts is never the trade.

## 2. Structure (about 2,000 words ≈ 12–14 min at ~150 wpm)
Sections with a timing guide, each with 🎬 lines (picture notes, never recorded):
0. Cold open (the hook = the topic) · 1. Immersion ("Rewind 50,000 years") · 2. The mechanism · 3. The key study (the reveal) · 4. The viewer's doubt + a second study · 5. The strange history · 6. The plot twist (the counter-evidence) · 7. Why it feels bad · 8. What to do (practical tips + see a doctor) · 9. Callback ending + the channel CTA.

## 3. Engagement techniques (taken from the 19M-view Ink Explainer and 1.8M Basically Primitive transcripts)
- **Second-person scenes:** "You're lying on the ground. No walls. No door."
- **The official story, then break it:** "It's stress, your phone, coffee… That's the official story."
- **Stacked open questions** early, answered later.
- **"Take a guess" quizzes** with wrong options before the reveal ("Eighteen minutes. Not a night. In twenty nights.").
- **Scientists as detectives:** year, place, what they found.
- **Answer the doubt** before the viewer has it: "You're probably thinking: I've got a lock…"
- **Open loops:** "here's where it gets really strange".
- **One-line punchlines:** "That's not a flaw. That's the night shift."
- **Callbacks** that pay off at the end (3:07, the grandpa at the fire).
- Short spoken sentences, `...` for pauses, numbers as words, CTA last: "Subscribe for a new fact every single day."

## 4. Files
- `script.md`: headings per section, 🎬 picture notes, narration lines. After stage 5 the narration lines also carry `[audio tags]`.
- `narration.txt`: generated, clean (no 🎬, no tags), used for captions/QA.
- `BRIEF.md`: status, decisions, why this topic, YouTube title, thumbnail idea, fact sheet, left-out claims, production log.

Generate the clean files from `script.md` with the snippet in `references/05-voice-elevenlabs.md` (split into 3 parts at section boundaries).

## Worked example
`episodes/longform-01-wake-up-at-3am/script.md` (v2, the engagement rewrite) and its `BRIEF.md`.
