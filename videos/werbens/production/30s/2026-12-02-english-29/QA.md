# QA — Werbens English-29 30 s #01 "WHO'S NEXT?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-02-english-29/werbens-30s-english29-01.mp4`
**sha256:** `93c0e3bc8247c0b6c02d5e125a9ab1c663d6c9f7dc31a5569eca03db4cb75ed0` · 6,866,439 bytes · checked 2026-12-03
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english29-01-thumbnail.png` (1080×1920; sha256 `66954ad35d36fe4af78a88a4afeb2e882a73e2e511b04b7480b8c3ec22e4c653`)
- `.jpg` (sha256 `4e762bb69bd4b6c9c8cdeb7653658fa3b23edfd7bd38f174b02b14206516f3fd`)

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch29 brief (thumbnail art direction, two candidates compared at 160 px).
**Topic:** why the ALS Ice Bucket Challenge spread by naming the next person (not covered before; see `context/45` §2).
**Sources:** The ALS Association's own releases on PR Newswire (13 and 26 Aug 2014) and Facebook's newsroom (18 Aug 2014)
(`context/45` §4). The Association's website refused automated access and was not worked around.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 484.6 s; `build/page-log.txt`: no errors; 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), new in the re-provisioned container and unrelated to the scene | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch29 art direction)
**Frame 0** (`qa/frames/f000-firstframe.png`): a sheet of ice water frozen a split second before it lands on one person under a tipped
bucket, two people waiting behind under faint "?" marks, and "WHO'S / NEXT?" set at 210 px on clear dark ground above the bucket.
No intro, no fade. The same image is the thumbnail, with the app logo row added.

**Art direction:**
- one dominant subject (the person under the bucket and the water);
- bold dark silhouette against a soft mint halo;
- tonal separation (bright water, dark figure, navy ground);
- depth (soft droplets near the lens, nominees behind);
- palette restricted to navy, teal, mint and white;
- a 2-word hook.

**Two candidates, compared at 160 px:**
- **Candidates:** A (low 3/4, with the waiting people) and B (worm's-eye under the sheet). Both were rendered and set at 160 px wide
  in a phone grid next to the four previous thumbnails.
- **Why B lost:** the person shrank to a cropped head, there were no nominees, and "NEXT?" sank into the bright water.
- **Refining A:** its first version also put "NEXT?" over the water, so its camera was re-solved to put the hook on dark ground, and
  the water's leading edge was softened from shards to liquid waves.
- **Result:** the refined A was compared again at 160 px; "WHO'S NEXT?" reads in full and the silhouette is distinct. It is the
  only exported cover. The A/B comparison images stayed in the scratchpad.
- **Evidence:** `qa/thumbnail-phone-grid.png` shows the delivered cover at 160 px among recent episodes.

**Payoff of the thumbnail:** the frozen sheet releases at 0.42 s and lands on "bucket" (1.0 s) with a crown, a flash and spray,
while the empty bucket flies off; the droplets scatter on "spread to millions".

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3 s | L1 "Why did one bucket of ice water spread to millions?" 0.15–2.80 s; impact on "bucket". |
| Super hook | 3–7.5 s | L2 "In 2014, each person got soaked and named who was next." 3.33–7.16 s. Pull back; name tags fly to the three waiting people on "named"; ? marks light and buckets appear over each on "who was next". |
| Build-up + proof | 7.5–21.7 s | **L3 (7.68–11.04 s):** a 24-hour ring around one nominee; the bucket pedestal rocks on "take the bucket"; a coin drops into the jar on "donate" (24 HOURS). **L4 (11.58–14.56 s):** the tag pulses; the ring tightens and turns white on "urgent" (NAMED + TIMED). **L5 (15.08–17.34 s):** nine video tiles rise into a wall, each with three next names. **L6 (17.88–21.46 s):** JUL 29 – AUG 26; the 2013 column ($2.6M) and the 2014 column ($88.5M) in true proportion (34×). |
| Payoff | 21.7–26.25 s | L7 "So build the next invitation into every share: a name and a deadline." 21.98–26.18 s. The columns sink as the nomination fan grows behind them, 1 → 3 → 9 → 27; a tag on "a name" and a clock on "a deadline" at its root (BUILT-IN NEXT). |
| CTA | 26.25–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; stage sinks 26.25 s; logo tile 26.38–26.74 s; wordmark 27.55 s. |

**Claims** (tagged in `context/45` §4):
- **Documented in the Association's releases and Facebook's post:**
  - participants poured ice water and challenged others to do the same or donate "within twenty-four hours";
  - people "nominated friends";
  - over 28 million people joined in on Facebook;
  - $88.5M vs $2.6M over the same four weeks a year apart (88.5 / 2.6 = 34.0).
- **Interpretation / advice:** L4, L5 and L7.
- **Illustrative:** three nominees per person; the releases say "others".

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (word timings, `src/words.json`): 0.52–0.54 s, and 0.85 s before the CTA.

**ASR (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):** L1–L7 match the script word for word
(10/10, 10/10, 9/9, 10/10, 8/8, 9/9, 13/13). L8 is 6/7: the app name "Werbens" is transcribed "Warbins" (the full-mix pass gives
"Wurbans"). That is the same known ASR limit with the established brand pronunciation (wˈɜɹbɛnz) as in every earlier episode; the
on-screen caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 13 groups (shortest 1.55 s); words brighten at their onsets (Whisper + `WORD_FIX` pins for L2, L6, L7).

**Audio:** −15.0 LUFS integrated, peak −1.9 dBFS, LRA 1.9 LU, flat factor 0 (float mix and stems: 0 NaN/Inf). Stems: voice −20.9,
music −31.6, foley −36.3 LUFS. Same recipe as earlier episodes: held pads, piano cued to events, synthesised foley (pour, crown,
plops, ticks, coins), no loops.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames: 0 issues.
- Caption pill x 121–879, y 293–447; caption lines x 151–849, y 309–429 (inside the y 280–460 band), at most 2 lines.
- Frame-0 headline in 13 frames only (0–0.42 s), x 195–805, y 330–777, never with a caption or a label.
- Big labels x 161–839, y 562–1456; none in y < 300, none under the caption, never two at once, no overlaps.
- 13 caption groups, the shortest 1.55 s; each group appears just before its first word and words brighten at their onsets.

## 6. Brand (live app.werbens.com, re-checked 2026-12-02; `context/17`, `context/45` §3)
Dark-navy hero theme and the app palette on every prop. The logo tile uses the unchanged app logo SVG (sha256 816c1761…); the wordmark
is Space Grotesk 700 with the 135° gradient. No ALS Association logo, colours or imagery, no real people, videos or platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0; the fall (0.4–0.9 s); impact, crown, flash, spray, the bucket flying off (1.0–1.6 s); scatter (2.0–2.5 s)
- pull back (3.3–5.3 s); tags flying, buckets over the nominees (6.0–7.2 s)
- 24-hour ring, pedestals, coin (8.0–11.3 s); NAMED + TIMED (12.5–14.3 s)
- video tiles rising into the wall, next names (15.3–17.5 s)
- columns and 34× (18.2–21.3 s)
- columns sinking as the fan grows; tag and clock (22.0–25.8 s)
- CTA (26.3–29.97 s)

Objects stay in frame through every move, no assets are missing, and the ending holds to the last frame.

**Render 1 was rejected after review** (kept in the scratchpad, not committed). Its stream checks passed (30.000 s, 900 frames, 0 decode
errors, −15.0 LUFS), but two stretches were nearly empty:
- **15.3–15.7 s:** the camera reached the video wall before the tiles arrived.
- **22.0–22.4 s:** the camera crossed empty floor from the columns to the tree.

Render 2 fixes both:
- the tiles rise while the camera turns toward the wall;
- the tree now stands directly behind the columns, and they sink as it grows, in one continuous crane.

Render 2 is the delivered file.

**Code note found while writing these notes (not visible in the video):** in `src/scene_frame.part.js` the donation-column block still
has a mid-line `//` comment that swallows `colG.scale.setScalar(…)`, so the column stand never scales in; it becomes visible at
17.6 s at full size. At that moment it is outside the frame and enters only through the camera pan (frames 17.45–17.85 s checked), so
no pop is visible. Left as rendered and recorded here instead of re-rendering.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 31 earlier Werbens MP4s (including english-28 `7c10b9a6…`) match their committed git blobs; nothing was deleted or overwritten.
