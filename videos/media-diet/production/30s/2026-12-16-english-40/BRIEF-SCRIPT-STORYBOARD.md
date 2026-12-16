# 55 · English episode 40 (30 s) — "A fourth color." (LG adds cyan light to a TV's red, green and blue; up to 130 % of the BT.2020 area, LG claim)

- **Output:** `videos/media-diet/production/30s/2026-12-16-english-40/media-diet-30s-english40-01.mp4` (30.000 s, 1080×1920, 30 fps,
  H.264 yuv420p + AAC).
- **Thumbnail:** `…/thumbnail-english40-01.jpg` = frame 0 (the winning frame-zero candidate B).
- **Batch:** 40 (16 Dec 2026).
- **Start check:**
  - The checkout was at the remote tip 1c8b860 (batch 39 delivered).
  - The episode-29 dependencies were intact and nothing was rendering.
  - There was no batch-40 folder, commit or checkpoint anywhere.
  - The session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Produce a fresh 30-second English app video. A dated primary-source technology announcement from the past 72 hours with one
measurable change. Use a clearly dated recent story if needed. Check actual delivered history and substitute a verified same-genre topic
if repeated. Preserve approved app-specific format and feedback. Compare two truthful thumbnails at 160px and use the stronger as frame
zero. Strong focal point, sparse large text, hook, animated proof, payoff and relevant CTA. English narration and upper safe-area English
captions only, original or licensed music below speech."

Delivery requirements:
- Exactly 30.000 s, vertical 1080×1920, H.264/yuv420p with AAC.
- Verify full decode, frames, captions and audio.
- Commit and push the MP4 and the frame-zero thumbnail, preserving prior outputs.

## Subject (actual), dates, recency, topic-history check and feedback applied

### Subject
LG Electronics press release, datelined SEOUL, Dec. 16, 2026: "LG Electronics Unveils Quad Color Micro RGB AI TV Featuring World's First
Ultra Density RGB Color Tech With Quad Color Enhancer".
- **The product.** LG Quad Color Micro RGB AI (MRGB99), a 116-inch TV unveiled ahead of CES 2027 (shown at "The Preview", Fontainebleau
  Las Vegas, 4–8 Jan).
- **The change.** "An ultra-dense arrangement of red, green, blue and cyan (RGBC) light sources, paired with a matching four-color,
  color-enhancing structure" (cyan plus optimized color filters). LG says it helps "particularly across the blue-green shades found in
  clear skies and ocean waters".
- **The number.** "Up to 130 percent BT.2020 color gamut coverage (based on color gamut area ratio)" (LG claim).
- **Also in the release, not used on screen:** RGB LED chips 33 % smaller than LG's 2026 models (internal measurement); NCS and Intertek
  Color Crosstalk-Free certifications; Alpha 11 AI Processor; VRR up to 180 Hz.
- **Secondary:** The Verge (John Higgins, 16 Dec 2026, "Sky blue is the future of LG's RGB LED TVs"): a cyan LED grouped with red, green
  and blue LEDs in the backlight; 2026 RGB LED TVs claimed up to 100 % coverage; Hisense showed a cyan-backlight 116-inch TV in January
  2026, so LG is not first.
- **Physics.** Additive mixtures of three primaries lie inside their triangle on the CIE 1931 xy chart. Saturated blue-greens sit on the
  curved spectral locus outside the green–blue edge. A fourth (cyan) primary on that side adds a corner and enlarges the reachable area.

### Recency
- LG release dated 16 Dec 2026 (page metadata 00:50 UTC); The Verge 16 Dec 2026 (01:00 UTC).
- A few hours old at research time: inside the 72-hour window, no fallback needed.

### Repeat check
- context/11 and the records were searched for gamut, BT.2020, RGB, backlight, OLED, TV, display and color; also for dam/hydro (an
  alternative candidate).
- Nearest: english-30 (Fujifilm white PDAF pixels), a camera-sensor story about capturing light for autofocus. english-40 is about a
  display emitting light and which mixtures it can reach. No display, TV, backlight or color-gamut episode exists.
- Candidates set aside:
  - Shuangjiangkou hydropower station (world's tallest dam, 315 m) at full 2 GW capacity (CGTN 14 Dec; IE 15 Dec) — no developer
    release in hand, a milestone without a new mechanism;
  - Wikimedia hardware costs tripled (The Verge 15 Dec) — budget news, no physics;
  - ESA MetOp-SG-B1 launch — date not confirmed on the saved page;
  - FDA approval of a cancer blood test — health, experts cautious;
  - MIT fuel dopants, Rice perovskite moisture, mechanical wave computer, mechanochromic coating — lab results with weaker hooks;
  - BYD chargers (repeat of english-22), next Starship flight (repeat of english-15).
- lgnewsroom.com served unrelated spam pages and is not cited; the release was read on lg.com/global/newsroom.

### Feedback applied
("More powerful, trendy… not hit or miss")
- A CES-season TV launch from a major brand, about the screen in everyone's living room, with a short, curious hook ("A FOURTH / COLOR").
- The mechanism is acted out by objects as it is spoken: three lights mix on a card; three pins and a thread make the triangle; the
  outside dims; the blue-green slice lights; a cyan pin pulls the thread into a fourth corner; a ruler runs 0 → 100 → 130.
- Sound demonstrates the mechanism: each light is a note (red C, green E, blue G) and the cyan light adds a fourth note (B).

### Format rule honoured
No decorative motion:
- Nothing moves except what the line describes. The discs separate on "red", "green", "blue"; pins drop on "Three lights"; the thread
  runs on "reach"; the outside dims on "inside"; tags land on "sea" and "sky"; the slice lights on "outside"; the cover lifts on
  "unveiled"; cyan chips light on "cyan"; the other three pulse on "other three"; the cyan pin drops on "fourth"; the thread stretches on
  "stretches"; the ruler flips on "color area" and its bar runs to 130 on "130"; the BT.2020 outline flashes on "BT.2020".
- No ambient particles. The glow sprites are static apart from those event pulses. Camera moves are slow eased push-ins per shot.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- **B (winner, default):** the color chart on its easel, frontal: the CIE horseshoe with red, green and blue pins and a white thread,
  stretched by a glowing cyan pin on the blue-green edge into a four-corner shape; colors outside it dimmed. Hook "A FOURTH" / "COLOR"
  (150 px, gold first line); chip "illustration · color chart, not LG's measured data".
- **A (rejected, `?hook=A`):** a macro of an LED backlight board: clusters of red, green, blue and cyan chips with the central cyan chip
  glowing; chip "illustration · LED backlight: red, green, blue + cyan".
- **160-px phone grid** beside the english-36…39 thumbnails:

  | measure | A | B |
  |---|---|---|
  | hook cap height | ≈ 14.7 px | ≈ 14.7 px |
  | hook contrast | 18.4 : 1 | 18.8 : 1 |
  | focal contrast (99th percentile ÷ median luminance of the subject band) | 6.9 | 12.1 |
  | edge density | 0.08 | 0.07 |

  B wins. At 160 px it reads as one bright, colorful shape with a glowing extra corner. A reads as a busy grid of colored dots.
- Changes from the first preview: A's board darkened and its glows tightened (it was washed out); B pulled back and lowered so the chart
  sits under the hook; the easel strut was moved behind the chart (it poked through the face).
- That exact frame opens the film. S3 then rebuilds the triangle from scratch, and S7 returns to the four-corner shape.

## Story and pacing (9 shots, cuts on caption boundaries)
1. **0–2.34, hook (B).** The cyan corner's glow swells on "fourth".
2. **2.34–5.89, RGB mixing card.** On "mix" a white disc of light appears ("red + green + blue = white"); on "red", "green", "blue" the
   three colored discs slide apart into overlapping circles (yellow, cyan, magenta overlaps, white centre). Chip: "additive light mixing ·
   illustration".
3. **5.89–8.99, color chart.** On "Three lights" red, green and blue pins drop onto the chart; on "reach" a thread joins them edge by
   edge; on "inside" colors outside the triangle dim ("only inside the triangle"). Chip: "CIE 1931 color chart · illustrative corners".
4. **8.99–11.92, closer on the green–blue edge.** "sea" and "sky" tags are pinned in the blue-green region beyond the thread; on "outside"
   that slice lights from the edge out to the curve ("outside the triangle"). Chip: "LG: blue-greens of clear skies and ocean water".
5. **11.92–14.90, a TV under a paper cover.** On "unveiled" the cover lifts away to a sea-and-sky picture; on "December" the label "LG ·
   16 Dec 2026". Chip: "LG Quad Color Micro RGB AI TV · release, Seoul".
6. **14.90–17.31, macro on the TV's LED backlight.** Red, green and blue chips lit, cyan chips dark; on "cyan" the cyan chips light in a
   wave from the centre ("+ cyan"); on "other three" the red, green and blue chips pulse in turn. Chip: "LG: red, green, blue + cyan light
   sources (RGBC)".
7. **17.31–20.31, back to the chart.** On "fourth" a cyan pin drops onto the blue-green edge; on "stretches" the thread pulls out to it and
   the triangle becomes a four-corner shape; on "toward them" the tags, now inside, glow ("more colors inside"). Chip: "shape
   illustrative, not LG's measured primaries".
8. **20.31–25.73, area proof.** On "color area" a ruler flips up under the chart and its bar runs to 100 (BT.2020); on "130" it runs on to
   130 ("up to 130%"); on "BT.2020" the triangle's gold dashed outline flashes. Chip: "LG claim · color-gamut area ratio vs BT.2020".
9. **25.73–30, CTA:** the Media Diet sign flips up in front of the chart.

## Narration = captions (approved English voice) — 75 words, 26.75 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | This TV adds a fourth color of light. (hook cue from frame 0 to the first cut: "A FOURTH" / "COLOR") |
| V2 | 2.42 | Most screens mix every shade from red, green and blue. |
| V3 | 5.97 | Three lights only reach colors inside their triangle. |
| V4 | 9.07 | Vivid sea and sky blue-greens fall outside it. |
| V5 | 12.00 | LG unveiled its answer on December sixteenth: cyan, beside the other three. (two cues; caption "December 16:") |
| V6 | 17.39 | A fourth corner stretches the triangle toward them. |
| V7 | 20.39 | LG puts its color area at up to one hundred thirty percent of B T twenty twenty. (one two-line cue; caption "130% of BT.2020.") |
| V8 | 25.81 | Follow Media Diet for the physics behind the headlines. (CTA, ends 28.93) |

Whisper medium per take matches the script, with numbers written as digits ("16th", "130%", "BT 2020").

Draft changes:
- **V7 v1** ("…of the B T twenty twenty standard") made the speech end at 29.6 s, so "the … standard" was dropped (ends 28.93 s).
- **V7 cues:** the automatic split fell after "at", so the line is one two-line cue.

## Operational
- Dependencies are symlinked from episode 29; frames and the encode are on disk; scratch is in the session scratchpad.
- The LG release, LG's 2025 Micro RGB evo release and The Verge article were saved and read directly.
- Script and build sequence: voice → starts (V1 at 0.05 s; gaps 0.30–0.31 s) → cues → audio → film.js (header + english-29 renderer
  core + episode body) → render with 4 resumable chunk workers.
- Render fix: the first full render's spike scan flagged frames 194, 256, 258 and 260 (S3). Frame 256 was half black and drew the desk
  over the chart. The re-render was pixel-identical, so the cause was deterministic: the software renderer mis-clipped the two desk-mat
  cards' huge triangles, which pass under the S3 camera, and the bump-mapped paper turned the bad fragments into NaN that the bokeh
  smeared. Fix: those two mats are split into 24 × 24 tiles (same size, UVs and look) without the bump map; all 900 frames were
  re-rendered.
- Music: chords under speech start at 0.08–0.09 gain; the stem check before rendering gave 13.2–16.0 dB under speech, so nothing was
  lowered further.

## QA / limits
Final export `media-diet-30s-english40-01.mp4` (SHA-256 b76e42710a23c1fac292f3ad76ec4aaf48b3cd7156cf5dad5e720e8819491be5,
12,099,467 bytes): H.264 High yuv420p 1080×1920 30 fps, **900 frames**, video / audio / container **30.000 s**, AAC 48 kHz stereo
(eng); full decode clean (exit 0, no errors); **−15.1 LUFS**, true peak −1.8 dBTP, LRA 1.8 LU; captions ink y 342–612, x 193–888,
labels x 204–876, y 1339–1478, **0 layout violations**; caption ↔ speech **9/9**; Whisper word recall **1.0** full pass and per line;
music **13.2–16.0 dB** under speech per line; 0 one-frame spikes, 15 chunk starts continuous; contact sheets inspected.
Thumbnail `thumbnail-english40-01.jpg` = frame 0 = candidate B (SHA-256 7f6e3c507311262a3899a3bd06e2dc6c84ca57d8e9166401b5e281e63d85b04e).
Render fix: the two desk-mat cards were split into 24 × 24 tiles without bump maps after a deterministic software-renderer fault in S3
(black half-frame, desk drawn over the chart); all 900 frames re-rendered.
Limits: "up to 130 %" is LG's own area-ratio claim, not independently tested (area ratio ≠ coverage); chart fill, corners, cyan point,
TV, backlight and discs are labelled illustrations; LG is not claimed to be first (Hisense showed cyan in January 2026); not yet
watched or listened to by a human. Details: production/30s/2026-12-16-english-40/QA.md.
