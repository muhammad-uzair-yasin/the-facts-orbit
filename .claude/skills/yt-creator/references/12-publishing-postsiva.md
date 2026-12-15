# Stage 12: Publish through Postsiva

**Goal:** the video is live (or scheduled) with the right title, description, tags, category and thumbnail.
**Done when:** the public watch page reports `playabilityStatus OK` and the right length.

Only publish after the owner says so ("yes publish it" counts). The description you draft is part of what they asked for.

## 1. Read the brand context first
The Postsiva instructions ask for `get_brand_persona` + `get_memories` and `read_skill` for the platform before writing content.

## 2. Description (template: assets/description.template.md)
Hook line · "In this animated deep-dive:" + 6 emoji bullets · **⏩ Chapters** (from scene timing, see below) · a "general information, not medical advice" line for health topics · the channel line · **📚 SOURCES** (one link per study) · 5 hashtags.
Chapters are computed from the section-start scenes in scenes.ts: `video seconds = frame / 30`, first chapter `0:00`, at least 3 chapters, each at least 10 s.
Save it as `description.txt` in the episode.

## 3. Tags + category
About 20 tags: the exact search phrases from stage 3 ("why do I wake up at 3am", "waking up at 3am"), topic words (sleep science, segmented sleep, first night effect, Hadza), the series name, "the facts orbit". Category **27 (Education)**, `self_declared_made_for_kids: false`.

## 4. Upload media
```
get_upload_link {file_path, media_type:"video"}   # DON'T pass platform:"youtube"; that token failed for images with "Connect YouTube for this workspace"
curl -s -X POST https://backend.postsiva.com/media/upload -H "X-Upload-Token: <token>" -F media=@render_upload.mp4 -F media_type=video
```
One token works for several files within 15 minutes. The 840 MB master returned **502 after 213 s**; the 280 MB copy uploaded in 67 s. Upload the thumbnail the same way (media_type=image).

## 5. Publish
```
YOUTUBE_POST_VIDEO {account_id:"UClV1WKFxpcsT2_4MvfxJP-A", title, video_id:<media_id>, description,
  privacy_status:"public", self_declared_made_for_kids:false, thumbnail_image_id:<image media_id>,
  options:{tags:[...], category_id:"27"}}
```
Scheduling: `scheduled_time` (ISO with offset). With `native_schedule:true` YouTube itself holds the video as private until publish time, so the video exists immediately and can be edited in Studio (needed for related-video links and so on).
Timing (docs/posting.md): US prime time, weekdays 4 PM ET = 21:00 UTC (EST). Check `YOUTUBE_GET_SCHEDULED_POSTS` first so you don't collide with the daily 19:00 PKT Short.

## 6. Verify
In a YouTube tab: `fetch('/watch?v=ID')` → `playabilityStatus` (`UNPLAYABLE` with length 0 = still processing, normal for a few minutes) → `OK` with `lengthSeconds` = the full length. Then log it (stage 17).
