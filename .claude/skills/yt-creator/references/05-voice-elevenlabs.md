# Stage 5: Narration files + ElevenLabs v4 audio tags

**Goal:** give Uzair a file to paste into ElevenLabs that produces an expressive, human-sounding read in his cloned voice.
**Done when:** `narration.mp3` (one file, or parts joined) is in the episode folder.

## Model and settings (checked in the ElevenLabs docs, Dec 2026)
- **Model: Eleven v4.** Audio tags only work on v3/v4; Multilingual v2 ignores them. The docs also say Professional Voice Clones are *not fully optimised for v3* but are supported on v4, and the owner's voice is a clone, so use v4.
- v3/v4 do **not** support SSML `<break>` tags. Pauses come from `...`, punctuation and tags.
- CAPITALS increase emphasis (use sparingly; captions show them).
- Generate each part 2–3 times and keep the best. Regenerate if a tag gets read out loud or played as a sound effect.
- Don't press ElevenLabs' **Enhance** button on pre-tagged text, or you'll get a second set of tags on top.

## Tags we used (documented ones plus descriptive delivery tags, as the docs recommend)
- Emotion: `[curious] [excited] [amazed] [intrigued] [mischievously] [sarcastic] [warmly] [serious] [tense] [mysterious] [emotional] [surprised] [confident] [proudly] [playfully]`
- Delivery: `[whispers] [softly] [slowly, with weight] [dramatic] [dramatic pause] [firmly] [calm] [matter-of-fact] [softly, immersive] [serious, caring]`
- Reactions: `[sighs] [laughs]`
About 70 tags across 2,000 words, roughly one every 2–3 lines, at the start of the line they colour. Examples:
```
[curious] Why do you wake up at three A M?
[slowly, with weight] Not two. Not five. Three.
[whispers] Out there in the dark... things are moving.
[mischievously] Now... take a guess.
[amazed] Eighteen minutes.
[emotional, slowly] You're only here... because they woke up.
```

## Producing the files
Put tags inline in `script.md` (insert them with a small Python map of "line start → tag" so every placement is unique). Then generate:
```python
import re
t=open('script.md').read(); secs=re.split(r'\n## ',t)[1:]
clean=lambda s:re.sub(r'\n{3,}','\n\n','\n'.join(l for l in s.split('\n')[1:] if not l.startswith('🎬') and not l.startswith('---')).strip())+'\n'
strip=lambda x:re.sub(r'\[[^\]]+\] ','',x)
tagged='\n'.join(clean(s) for s in secs)
open('narration_elevenlabs.txt','w').write(tagged)      # paste into ElevenLabs
open('narration.txt','w').write(strip(tagged))          # clean text for QA
for n,g in [(1,secs[0:3]),(2,secs[3:6]),(3,secs[6:])]:  # ~3.5k/5k/3.7k chars
    open(f'narration_elevenlabs_part{n}.txt','w').write('\n'.join(clean(s) for s in g))
```
Check there are no digits left in the narration (`grep "[0-9]" narration.txt`): numbers should be words so the voice reads them right.

## Telling the owner which file to use
- One go: `narration_elevenlabs.txt` → save as `narration.mp3`.
- If there's a length limit: `narration_elevenlabs_part1..3.txt` → `narration_part1..3.mp3` (join with ffmpeg concat).
- Don't record from `narration.txt` (no tags) or `script.md` (it has picture notes).

## After the MP3 arrives
- The owner may drop it in the repo root. Find it (`find ~ -name "narration*.mp3" -mmin -90`) and move it into the episode folder.
- `ffprobe` the duration; run silencedetect to confirm there are clean pauses.
- In stage 8, diff the Deepgram transcript against `narration.txt` to prove no tag was spoken.
