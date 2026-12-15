# Stage 6: Original cast in Google Flow (Create Character)

**Goal:** a consistent, original cast the scene generator can reuse by name.
**Done when:** each character exists as a Flow **Character** and has a portrait + full-body sheet in `brand/characters/`, plus `cast_sheet.jpg` and a README.

## Setup
- Use **Claude in Chrome** (the user's Chrome is signed in to Flow). Load the tools in one ToolSearch call: tabs_context, navigate, computer, read_page, find, get_page_text, javascript_tool, browser_batch, tabs_create/close, file_upload.
- If 2 browsers are connected, ask the user which one (AskUserQuestion listing each deviceId), then `select_browser`.
- Flow lives at `https://labs.google/fx/tools/flow` (redirects to flow.google.com). Home → **Create Character** quick flow.

## 1. Design the host
Type a full design-sheet prompt in "Describe your character" and submit (the arrow button). What worked:
```
Character design sheet of OGI, an original cartoon caveman host for an educational YouTube channel called The Facts Orbit.
Style: bold flat 2D vector cartoon, thick dark-brown outlines, soft cel shading, rounded chunky shapes, oversized round head,
big expressive oval eyes with white highlights, small button nose, wide expressive mouth. NOT a stick figure: full body with
chunky arms, legs and four-fingered hands. Young adult man, warm brown skin, messy black hair tied up with a small bone,
light stubble. Sleeveless tan animal-hide tunic with stitched edges, rope belt, bare feet. Signature item: a necklace with a
small glowing orange stone carved like a planet with a ring around it. Show front, three-quarter, side and back views, plus
four face expressions... Plain light warm-grey background.
```
Flow makes a **Character** with a Portrait view and a Body (front/side/back) view, and also assigns a voice (ignore it; narration is always ElevenLabs). Show the owner and get approval of the style **before** making the rest of the cast.

## 2. The rest of the cast in the same style
- On Create Character click **Add a reference**: it's a file input, so use `find` "file input" → `file_upload` with `brand/characters/ogi_portrait.jpg`. Don't click it (that opens a native dialog you can't see).
- Choose the existing project ("Create Character") in the **New project ▾** dropdown so the whole cast lives together.
- Prompt: "NEW and DIFFERENT character… use the reference ONLY for the art style…" + the description.
- Faster for the rest: use the project's assistant box (**What's next?**): "Create a new character named ZEE in exactly the same art style as OGI and BRAKKA…". It can make two at once ("Create two more new characters…").
- Our cast: OGI (host), OGI MODERN (same face, navy T-shirt for modern scenes), BRAKKA (grandpa, the night watch), ZEE (night owl), MAVA (mother), PIP (kid). All wear a small **orange stone pendant** (the brand mark).

## 3. Download portrait + body for each
On a character page (`/project/<id>/character/<id>`): hover the image, click the download icon (top-right of the image, about x=998,y=143 for the portrait). Click **Body** (about 836,673), hover, then download (about 1104,194). Files land in `~/Downloads/image_YYYYMMDDHHMMSS.jpg`. Move the 2 newest with `scripts/grab_character.sh NAME` (oldest = portrait, newest = body).
Find character tiles by name with `find "ZEE character tile"` + `scroll_to`. Scroll positions shift after going back.

## 4. Document
Make `cast_sheet.jpg` (PIL grid of portraits with names) and `brand/characters/README.md` with the art-style sentence to paste into every prompt, the role/look table and the rules (Flow voices unused, no Animate).

## Rules learned
- **Casts are per series, the brand is not.** The owner said the cast won't stay the same for space/nature videos. Keep characters out of the channel logo/banner.
- Don't copy a competitor's look (no stick figures like Basically Primitive/Ink Explainer).
