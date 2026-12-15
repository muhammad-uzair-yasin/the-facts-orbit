# Stage 16: Channel branding (profile picture, banner, description)

**Goal:** a topic-neutral channel identity that matches the name "The Facts Orbit".
**Status (2026-12-15):** drafts made in `brand/channel/`; **not applied**. The owner said "don't do anything for branding yet". Apply only when they say so.

## Principles
- The brand must not be one series' cast. The channel covers space, nature, history and the mind, and casts change per series. We first drew OGI drafts, then dropped them for this reason.
- Keep the orange ringed planet from the old logo (recognition), but fix the name: the old art said "FACT ORBIT".

## Assets (how they were made)
- **Profile 800×800**: Flow prompt [p4]: a glowing orange planet with a white ring and tiny icons riding the ring (rocket, dinosaur, pyramid, brain, whale), on navy space, readable when tiny → resized to `profile_800.jpg`.
- **Watermark 150×150**: [p5], the minimal planet + star, circular crop → `watermark_150.png`.
- **Banner 2560×1440**: [p6] background art with an **empty centre** (the planet far left, topic icons on the edges) → `brand/channel/src/Banner.tsx` (Remotion still) adds the text inside the **1546×423 safe area** (x 507–2053, y 508–931): "THE FACTS **ORBIT**" (150 px), the tagline (46 px), and a "NEW VIDEO EVERY DAY" pill. Check it with a green safe-area rectangle overlay.
- Note: the NB3 limit forced the banner art to 1K, upscaled. Regenerate at 2K when possible.
- **Description + keywords**: `brand/channel/channel_copy.md`.

## Applying (only with approval)
YouTube Studio → Customization → Branding (picture, banner, watermark) and Basic info (description, keywords). Show before/after to the owner.
