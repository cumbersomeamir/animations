# QA — Media Diet · 30 s English episode 40 · "A fourth color."

**File:** `videos/media-diet/production/30s/2026-12-16-english-40/media-diet-30s-english40-01.mp4`
- **SHA-256:** `b76e42710a23c1fac292f3ad76ec4aaf48b3cd7156cf5dad5e720e8819491be5`
- **Size and bit rates:** 12,099,467 bytes. Video ≈ 3.0 Mb/s (x264 CRF 20). Audio ≈ 193 kb/s, stream tagged `eng`.

**Thumbnail:** `thumbnail-english40-01.jpg` = frame 0 = frame-zero candidate B.
- **Format:** 1080×1920, JPEG q2, 250,913 bytes, SHA-256 `7f6e3c507311262a3899a3bd06e2dc6c84ca57d8e9166401b5e281e63d85b04e`.
- **Match with frame 0:**
  - The thumbnail PNG is identical to the rendered frame 0 and to the candidate-B comparison render (mean abs diff 0.0 for both).
  - JPEG vs the encoded MP4's frame 0: 1.77/255. The lossless render vs the MP4's frame 0: 1.66/255.
- **Text ink** (`thumbnail-english40-01-text-bounds.json`):
  - Hook "A FOURTH": x 195–878, y 342–453.
  - Hook "COLOR": x 311–770, y 501–612.
  - Chip "illustration · color chart, not LG's measured data": x 250–830, y 1453–1475.

**Build:**
- Dependencies are symlinked from episode 29.
- Four resumable chunk workers rendered all 900 PNGs. The first full render had a renderer fault in S3 (see Fixes); after the fix all
  900 frames were rendered again in one pass.
- Continuity was checked at all 15 chunk starts (0 flagged), plus a full 900-frame spike scan: 0 one-frame spikes. The only large
  non-cut changes (frames 384–386) are the paper cover flying off the TV on "unveiled", checked frame by frame.
- Then `SKIP_FRAMES=1 bash build/build.sh`, run once. Music levels were checked from the stems before rendering.
- Thumbnail: `node build/thumb.mjs <scratch>.png`, then JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | A · LED backlight macro (rejected, `?hook=A`, not exported) | B · color chart, four corners (exported) |
|---|---|---|
| image | dark backlight board with clusters of red, green, blue and cyan chips; the central cyan chip glows | the CIE color chart on its easel: red, green and blue pins joined by a white thread, stretched by a glowing cyan pin into a four-corner shape; colors outside dimmed |
| hook | "A FOURTH" / "COLOR" (150 px, gold first line) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 18.4 : 1 | 18.8 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 6.9 | ≈ 12.1 |
| edge density (clutter) | 0.08 | 0.07 |
| reads as | a busy grid of colored dots | one bright, colorful shape with a glowing extra corner: a single focal point |

**How the grid was judged.**
- Tiles: 3 × 2 tiles of 160 × 284 px beside the english-36…39 thumbnails, inspected as an image.
- Before the final comparison, A's board was darkened and its glows tightened (the first version was washed out), and B was pulled back
  and lowered so the whole chart sits under the hook. The metrics were re-measured on the final render, unchanged.
- Result: B wins on focal contrast and readability. The film opens on that exact frame; S3 rebuilds the triangle from scratch and S7
  returns to the four-corner shape.
- Both candidates are truthful, labelled illustrations.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.000 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log, qa/full-decode-result.txt |
| loudness | **−15.1 LUFS** integrated, true peak **−1.8 dBTP** (limit ≤ −1.0), LRA 1.8 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **342–612**, x **193–888** (the hook is the extreme); captions on 871 of 900 frames | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **204–876**, y **1339–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **9/9 cues OK** (hook cue from frame 0 to the first cut; V5 has two cues; V7 is one two-line cue) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line, CTA included; "sixteenth"/"one hundred thirty percent"/"B T twenty twenty" ↔ "16th"/"130%"/"BT 2020" normalised; the full pass adds one stray "You" after the CTA (silence hallucination; no speech there) | qa/asr.json |
| music beneath speech (stems, per line) | speech −21.6…−20.9 dB RMS; music −36.9…−34.3 dB (**13.2–16.0 dB under**); foley −52.1…−40.4 dB | measured during QA |
| cuts | 8 cuts at 2.34 · 5.89 · 8.99 · 11.92 · 14.90 · 17.31 · 20.31 · 25.73 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; 15 chunk starts continuous; the only large non-cut change is the cover lift (frames 384–386) | scans run during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**Timing.** Each beat is checked against its word timestamp:

| beat | time | what lands |
|---|---|---|
| hook | 0–2.34 s | the hook on screen; the cyan corner's glow swells on "fourth" (1.15 s) |
| mix | 3.04 s | a white disc of light ("red + green + blue = white") |
| red / green / blue | 4.16 / 4.82 / 5.38 s | each colored disc slides out (overlaps: yellow, cyan, magenta; white centre) |
| three lights | 5.97–6.6 s | red, green, blue pins drop onto the chart |
| reach | 6.85–7.8 s | the thread joins them edge by edge |
| inside | 7.57 s | colors outside the triangle dim ("only inside the triangle") |
| sea / sky | 9.43 / 9.97 s | the tags are pinned in the blue-green slice |
| outside | 11.05 s | the slice lights from the edge out to the curve ("outside the triangle") |
| unveiled | 12.50 s | the paper cover lifts off the TV |
| December | 13.76 s | "LG · 16 Dec 2026" |
| cyan | 15.38 s | the cyan chips light in a wave from the centre ("+ cyan") |
| other three | 16.4–16.8 s | red, green, blue chips pulse in turn |
| fourth | 17.65 s | the cyan pin drops onto the blue-green edge |
| stretches | 18.25–19.2 s | the thread pulls out to it; four corners |
| toward them | 19.47 s | the tags, now inside, glow ("more colors inside") |
| color area | 21.45 s | the ruler flips up; its bar runs to 100 (BT.2020) by 22.7 s |
| 130 | 22.89 s | the bar runs on to 130 ("up to 130%") |
| BT.2020 | 24.25 s | the gold dashed BT.2020 outline flashes |
| sign | 25.73 s | the sign flips up |

**I cannot listen to audio in this environment.** The proxies are:
- the per-take Whisper checks;
- the ASR passes on the final mix;
- caption sync;
- stem levels.

No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–2.34 s | color chart with the four-corner shape and glowing cyan pin; hook in two 150-px lines (gold / white); "not LG's measured data" chip. |
| Mixing 2.34–5.89 s | dark card; white disc on "mix" ("red + green + blue = white"), then the red, green and blue discs slide apart into the classic overlaps + "additive light mixing · illustration" chip. Before "mix" (2.34–3.0 s) the card is empty. |
| Triangle 5.89–8.99 s | the chart; pins drop, the thread is drawn edge by edge, the outside dims ("only inside the triangle") + "illustrative corners" chip. |
| Slice 8.99–11.92 s | closer on the green-blue edge: "sea" and "sky" tags, then the slice lights ("outside the triangle") + LG quote chip. The chart's green tip runs under the caption band in this close shot (no text there). |
| TV 11.92–14.90 s | a generic TV under a paper cover; the cover lifts to a sea-and-sky picture ("LG · 16 Dec 2026") + product chip. |
| Backlight 14.90–17.31 s | macro of red, green, blue and cyan chip clusters; cyan chips light ("+ cyan"); the other three pulse + RGBC chip. |
| Four corners 17.31–20.31 s | the cyan pin drops, the thread stretches into four corners, the tags glow inside ("more colors inside") + "shape illustrative" chip. |
| Area 20.31–25.73 s | chart with the ruler below it: bar to 100 (BT.2020), then to 130 ("up to 130%"); gold dashed BT.2020 outline flashes + "LG claim · color-gamut area ratio vs BT.2020" chip. |
| CTA 25.73–30 s | Media Diet sign flips up in front of the chart; caption only. |
| Notes | chart, TV, backlight and props are illustrations (stated on frame 0 and in chips). No clipped text or missing assets. The frame before each cut shows no caption for one frame because each cue ends 0.02 s before the next begins (as in earlier episodes). |

## Fixes during this round
1. **Renderer fault in S3 (first full render).**
   - The spike scan flagged frames 194, 256, 258 and 260. Frame 256 was half black and drew the desk over the chart; the others had
     dark smears.
   - Re-rendering those frames gave pixel-identical results, so the fault was deterministic. Hiding objects one at a time showed the
     cause: the two desk-mat cards. Their huge triangles pass under the S3 camera and were mis-clipped by the software renderer, and
     their bump-mapped paper turned the bad fragments into NaN, which the depth-of-field pass smeared.
   - Fix: those two mats are split into 24 × 24 tiles (same size, UVs and look) and lose the bump map. All 900 frames were rendered
     again; the scans are clean.
2. **Preview passes before rendering.**
   - Candidate A's board darkened and its glows tightened; the backlight macro sharpened (smaller aperture).
   - The chart lowered under the captions and the hook; the S4 close-up re-aimed so its lower corner clears the big-label row.
   - The easel strut moved behind the chart (it poked through the face).
   - The ruler moved into the chart's empty lower-right margin and enlarged.
   - The mixing discs made smaller and the camera more top-down.
   - The chart title moved out of the caption band.
3. **Script.**
   - V7 first ended "…of the B T twenty twenty standard", which made the speech end at 29.6 s; "the … standard" was dropped (speech
     ends 28.93 s).
   - The automatic V7 cue split fell after "at", so V7 is one two-line cue.

## Known limitations (honest)
- **Manufacturer claim.** "Up to 130 %" is LG's own figure, "based on color gamut area ratio", and has not been independently tested.
  An area ratio is not coverage. Content mastered in BT.2020 or narrower contains no colors outside it.
- **What is illustrated, not measured.**
  - The chart's fill colors (an sRGB approximation; no phone shows the saturated colors near the curve).
  - The triangle's corners (BT.2020 primaries as a generic example) and the cyan corner near 502 nm. In this drawing the four-corner
    shape is about 127 % of the triangle's area, close to but not LG's measurement.
  - The sea/sky tag positions, the TV, its picture, the backlight layout and chip sizes, and the mixing discs.

  All are generic and not to scale.
- **Not claimed.** LG is not the first with cyan (Hisense showed a cyan-backlight TV in January 2026); no price or sale date.
- **Human review.** The file has not yet been watched or listened to by a human.
