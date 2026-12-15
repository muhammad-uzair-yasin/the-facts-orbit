# Stage 13: YouTube Studio optimisation (the 8 fixes)

**Goal:** every free growth lever on the video page is used.
**Done when:** all 8 items below are saved and verified (a "Changes saved" toast or the field showing its value).

Work in Claude in Chrome on `https://studio.youtube.com/video/<ID>/edit`. These change a live video, so get the owner's OK first ("apply all 1 to 8" counted). Review first with `get_page_text`, then **Show more** (click "Show advanced settings" by coordinate/ref) to see tags, language, AI use, license and comments.

| # | Fix | How (what worked) |
|---|---|---|
| 1 | **AI use answer** | Advanced settings → AI use → "No, AI wasn't used" (`find` the radio). Cartoon images don't need the label, which is only for *realistic* people, events or scenes. Leaving it blank is not OK. Save. |
| 2 | **Playlist** | Playlists → Select → Create playlist ▾ → New playlist → title + description, **Default video order: Date published (oldest)** for a series → Create → tick → Done → Save. Ours: "Stone Age Brain: Why Your Body and Mind Still Live in the Past". |
| 3 | **Exact subtitles** | `scripts/make_srt.py` turns words.json into an SRT (+0.5 s offset; cues ≤ 2 lines of ~42 chars). Languages page (`/video/ID/translations`) → **Upload manual** → "With timing". The file input exists in the DOM (`#captions-file-loader`): `find` it → `file_upload` the .srt (don't click Continue; that opens a native dialog). Toast: "English subtitles uploaded". |
| 4 | **A/B test, titles + thumbnails** | Details → **A/B Testing** → mode **Title and thumbnail** → upload thumbs 2 and 3 into the dialog's file inputs (`find` "file input for Thumbnail 2") and type titles 2 and 3 → **Set test** → **Save** (the test only starts after Save). Status shows "Running…". |
| 5 | **End screen** | End screen ✎ → template **"1 video, 1 subscribe"** (Subscribe + Video: Best for viewer, last 20 s) → Save. |
| 6 | **Cards** | Cards ✎ → set the playhead, then Video ＋ → pick the video → teaser text (≤30 chars). **The timecode format is MM:SS:FF (frames)**: "00:02:20" means 2 s 20 frames! Set the card's own time field to "02:20:00". Ours: 2:20 → "What Happens If You Never Sleep?", 9:15 → "Why You Wake Up and Can't Move". Save. |
| 7 | **Shorts → related video** | For each related Short: its `/edit` page → **Related video** → pick the long video → Save. The field only appears after the Short finishes processing (a freshly scheduled Short won't have it for a few minutes). |
| 8 | **Translations** | Languages → **Add language** → pick the language **by name with `find`** (the list shifts when rows are added; once a click at the old coordinates opened *Basque*, so we discarded it) → type the title + full translated description (keep chapters translated and sources in English) → Update. Ours: Spanish, Portuguese, Hindi (texts in `translations/`). Status "Published". |

Typing tips: long text with emoji types fine through `computer type`. After typing a description, YouTube's hashtag autocomplete pops up, so click a neutral spot (the dialog header) instead of pressing Escape. Check lengths with `[...document.querySelectorAll('#textbox')].map(t=>t.innerText.length)` (JS counts emoji as 2).

Skip: recording date/location, featured places, license changes.

Log every change in the episode BRIEF ("Studio optimisation" line).
