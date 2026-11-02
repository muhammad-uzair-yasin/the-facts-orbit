# Film brief: Facts Orbit — SECOND daily slot, Nov 2–30 2026 (psychology listicle format)

**Status: PROPOSAL — awaiting Uzair's approval before scripting/rendering.**

A second video per day, added Nov 2 2026 (Alisha's request). Reference channel: **@kindpiva**
(stick-figure psychology/self-improvement Shorts). We borrow the **format only**; we keep our own
cast, captions and cover frame (content-plan.md: "keep our own character/style; only the content format is borrowed";
rules.md #7).

## The slot
- **One extra Short per day**, Nov 2–30 (29 episodes), separate from the daily facts video.
- **Schedule: 14:00 UTC daily = 7:00 PM PKT** (via Postsiva `scheduled_time`, same as the original Nov 1–7 facts time).
- **Channel:** The Facts Orbit (@factsorbitdaily). Same end line: *"Subscribe for a new fact every single day."*

## Format (what makes these different from the facts films)
- **Single narrator**, one topic-matched cast character speaking to camera (Kokoro voice), NOT the Q&A duo.
  Fallback to the stick figure only if a topic truly needs it.
- **Listicle / single-idea structure:** "5 Signs…", "Watch this when…", "Why …". Numbered cards (1–5) or a
  single build. Each point gets a quick **illustrated metaphor scene** (progress bars, climbing stairs,
  digging a well, two paths) — tell it in pictures, never a talking head for 60 s.
- **Hook bubble top-left/right** holding a 1–3 word teaser ("whole day feels.", "part two.", "the truth.")
  that stays while the matching line is spoken — the kindpiva engagement cue.
- **Cover frame:** one big yellow outlined keyword at the bottom (STRONGER, WAIT, OVERTHINK) + title visible
  the whole video (rules #11, #16).
- **Part-2 chains:** several topics are deliberate sequels ("Part 2: 5 more signs…") — the reference's main
  retention driver. The first frame of a Part 2 says "PART 2" and the hook references part one.
- Motion on every shot, word-highlight captions (`Caps`), both hands visible, minimal/no SFX (rules #10, #8, SFX rule).

## Verification rule (non-negotiable, rule #2)
Self-improvement content is full of unverifiable fluff. **Every episode must anchor its claims to at least one
real study or primary source**, listed in that episode's BRIEF.md. If a "sign" can't be sourced, cut it or
reframe it as framing ("here's what the research actually shows") rather than a false fact. Sources drafted below.

## Production pipeline (same as Nov 8–30, one at a time)
script → `engine/tts/narrate.py` (Kokoro) → `gen_words.py` → `Film.tsx` + `entry.tsx` → render ONE AT A TIME
(2 CPUs) → `python3 engine/qa/verify.py episodes/<ep>` → check every passA/passB still → fix → contact sheet →
send to Uzair → upload + schedule (14:00 UTC) → commit/push + update docs/publish-log.md + AGENTS.md.
Start each Film.tsx from `episodes/2026-11-07-what-if-black-hole/Film.tsx` (single-narrator parts: Cover, Caps, Outro, Director camera).

## Queue — Nov 2–30 (29 episodes, 14:00 UTC each)
Narrator = a rotating topic-fitting cast character (assign at script time; vary across the month).
Part-2 sequels marked ⮑.

| # | Date | Slug | Working title | Anchor source(s) |
|---|---|---|---|---|
| 1 | Nov 2 | 5-signs-smarter-than-you-think | 5 Signs You're Smarter Than You Think 🧠 | Dunning-Kruger (Kruger & Dunning 1999); curiosity–IQ link (von Stumm 2011); self-talk & cognition |
| 2 | Nov 3 | watch-when-you-feel-like-giving-up | Watch This When You Feel Like Giving Up 💪 | The "dip"/quit-point; goal-gradient effect (Hull 1932; Kivetz 2006) |
| 3 | Nov 4 | 5-signs-doing-better-than-you-think | 5 Signs You're Doing Better Than You Think | hedonic adaptation (Brickman 1978); negativity bias (Baumeister 2001) |
| 4 | Nov 5 | why-kind-people-are-strongest | Why Kind People Are Secretly the Strongest | kindness ≠ weakness; assertiveness research; vagal tone & prosociality |
| 5 | Nov 6 | 5-habits-that-drain-your-energy | 5 Habits Quietly Draining Your Energy | decision fatigue (Baumeister); multitasking cost (APA); sleep debt |
| 6 | Nov 7 | 2-minute-rule-any-habit | The 2-Minute Rule That Builds Any Habit | Fogg Behavior Model (BJ Fogg); Atomic Habits (Clear) |
| 7 | Nov 8 | 5-signs-someone-respects-you | 5 Signs Someone Secretly Respects You | nonverbal cues; active listening; proxemics (Hall) |
| 8 | Nov 9 | why-youre-tired-all-the-time | Why You're Tired All the Time (It's Not Sleep) | ultradian rhythms; blue light & melatonin; movement vs fatigue |
| 9 | Nov 10 | 5-signs-youre-an-overthinker | 5 Signs You're an Overthinker (and How to Stop) | rumination (Nolen-Hoeksema 2008); default mode network |
| 10 | Nov 11 ⮑ | 5-more-signs-youre-stronger | Part 2: 5 More Signs You're Stronger Than You Think | post-traumatic growth (Tedeschi & Calhoun); grit (Duckworth 2007) |
| 11 | Nov 12 | 5-things-confident-people-never-do | 5 Things Confident People Never Do | self-efficacy (Bandura); impostor phenomenon (Clance 1978) |
| 12 | Nov 13 | why-comparison-steals-happiness | Why Comparing Yourself Is Stealing Your Joy | social comparison theory (Festinger 1954); social-media & wellbeing |
| 13 | Nov 14 | 5-signs-youre-growing | 5 Signs You're Growing (Even If It Doesn't Feel Like It) | growth mindset (Dweck); deliberate practice (Ericsson) |
| 14 | Nov 15 | 5-morning-habits-that-change-your-life | 5 Morning Habits That Actually Change Your Life | morning light & circadian; implementation intentions (Gollwitzer) |
| 15 | Nov 16 | why-discipline-beats-motivation | Why Discipline Beats Motivation (Watch Till the End) | habit automaticity (Lally 2010, ~66 days); willpower depletion debate |
| 16 | Nov 17 | 5-signs-strong-personality | 5 Signs You Have a Strong Personality | Big Five; boundary-setting; disagreeableness & success |
| 17 | Nov 18 | eat-the-frog-hard-things-first | Why Doing the Hardest Thing First Wins | peak willpower in morning; Zeigarnik effect |
| 18 | Nov 19 | 5-signs-people-admire-you | 5 Signs People Secretly Admire You | warmth–competence (Fiske); halo effect |
| 19 | Nov 20 ⮑ | 5-more-signs-youre-smarter | Part 2: 5 More Signs You're Smarter Than You Think | openness–IQ; metacognition; need for cognition (Cacioppo) |
| 20 | Nov 21 | why-boredom-is-good-for-you | Why Boredom Is Actually Good for You | mind-wandering & creativity (Baird 2012; Mann & Cadman 2014) |
| 21 | Nov 22 | 5-signs-youre-healing | 5 Signs You're Healing (Emotionally) | emotional regulation; self-compassion (Neff 2003) |
| 22 | Nov 23 | 1-percent-better-every-day | The 1% Better Every Day Rule | aggregation of marginal gains (Brailsford); compounding |
| 23 | Nov 24 | 5-signs-more-disciplined-than-you-think | 5 Signs You're More Disciplined Than You Think | trait self-control (Tangney 2004); habit vs effort |
| 24 | Nov 25 | 5-quiet-signs-of-intelligence | 5 Quiet Signs of High Intelligence | humor & IQ (Greengross 2011); night owls; talking to yourself |
| 25 | Nov 26 | why-rest-is-not-laziness | Why Rest Is Not Laziness | default mode network & consolidation; recovery & performance |
| 26 | Nov 27 ⮑ | 5-more-habits-that-drain-you | Part 2: 5 More Habits Draining Your Energy | notification cost (Mark 2008, ~23 min refocus); comparison; clutter |
| 27 | Nov 28 | 5-signs-becoming-best-self | 5 Signs You're Becoming Your Best Self | values-based living; self-determination theory (Deci & Ryan) |
| 28 | Nov 29 | how-to-stop-procrastinating | How to Actually Stop Procrastinating | temporal discounting; implementation intentions; 5-second activation |
| 29 | Nov 30 | watch-this-on-the-last-day | Watch This on the Last Day of the Month | fresh-start effect (Dai, Milkman & Riis 2014) |

## Notes
- De-conflicted with the facts slot (manipulation Nov 3, Milgram Nov 13, marshmallow Nov 24, read-people Nov 28,
  spotlight Nov 6 all live there — these listicles avoid those exact concepts on those days).
- Titles are working titles; final title = the hook, first spoken line matches it (rule #1).
- Sources above are the anchors to verify at script time; each BRIEF.md carries the exact citations used.
