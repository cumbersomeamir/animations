# QA — Media Diet · 30 s English episode 30 · "Why white pixels?"

**File:** `videos/media-diet/production/30s/2026-12-03-english-30/media-diet-30s-english30-01.mp4`
**SHA-256:** `42fb1e6116ac6391d575ff23330f915ab89a803f64362bce03abb363bf0a0d07` · 12,874,438 bytes · video ≈ 3.2 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english30-01.jpg` = frame 0 = frame-zero candidate B (1080×1920, JPEG q2, SHA-256
`ce86f33a2cd804f90f1cd1208bd584482b8a7b5aeadb8aed49f8b42739528f2c`). The thumbnail PNG is identical to the rendered frame 0 (mean abs diff
0.0) and differs from the candidate-B comparison render only by the white-cell pulse added after selection (0.34/255). JPEG vs the
encoded MP4's frame 0: 2.27/255 (vs the lossless render 0.88/255). Hook "WHY WHITE" ink x 184–895, y 356–450; "PIXELS?" x 296–787,
y 496–593; chip "illustration · Fujifilm X-T6 sensor, announced 2 Dec 2026" x 204–876, y 1453–1476 (`thumbnail-english30-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present, continuity checked at all 14
chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes after the fix below), then `SKIP_FRAMES=1 bash build/build.sh`;
thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two distinct candidates at 160 px; only B exported)
| | A · macro mosaic (rejected, `?hook=A`, not exported) | B · sensor + loupe (exported) |
|---|---|---|
| image | 6×6 pixel stacks (wells, filters, microlenses) with two white pixels under light beams | the whole sensor (dark package, gold pads, colour mosaic with white dots) and a loupe framing one white pixel among R/G/B |
| hook | "WHY WHITE / PIXELS?" | same |
| hook cap height at 160 px | ≈ 13.9 / 14.4 px | ≈ 13.9 / 14.4 px |
| hook contrast at 160 px | 14.7 : 1 / 18.4 : 1 | 15.2 : 1 / 19.7 : 1 |
| subject zone vs margins (mean relative luminance) | 0.47 vs 0.017 (≈ 27×), busy: many bright tiles compete | 0.16 vs 0.014 (≈ 11.5×) |
| reads as | "a colourful grid" — the white pixels are not obvious | "this pixel, on this sensor" — the loupe ring is an instant silhouette |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-25…29 thumbnails, inspected as an image. B isolates the actual component (the sensor)
and points at the exact feature the question asks about; high contrast between the white cell and its red/green/blue neighbours.
Immediate payoff: the question leaves at the first cut (1.92 s); from 2.0 s the narration answers "to help it focus" while the camera
pushes into the mount onto the sensor; "X-T6: white focus pixels" lands at 4.9 s.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−2.0 dBTP** (limit ≤ −1.0), LRA 2.5 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **356–593**, x **184–895** (the 150-px hook reaches y 593) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **189–891**, y **1345–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **9/9 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | full-mix single pass **1.0** and per-line **1.0** on every line (incl. the CTA) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.4…−19.2 dB RMS; music −39.6…−30.2 dB (10.5–20.4 dB under); foley −59.1…−42.6 dB | measured during QA |
| cuts | 8 cuts at 1.92 · 6.48 · 10.19 · 13.25 · 15.36 · 18.48 · 23.23 · 25.93 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| timing | hook question 0–1.90 s; answer from 2.0 s; proof on screen and spoken 20.8–22.9 s; payoff 23.3–25.7 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.92 s | sensor package with a dense colour mosaic and gold pads; the loupe frames a white cell (pulsing) among red/green/blue; hook in two 150-px lines. |
| Camera 1.92–6.48 s | generic mirrorless body, lens off; push through the mount until the sensor fills the frame; a gold ring marks a white pixel; "X-T6: white focus pixels". |
| Filters 6.48–10.19 s | microlens domes over bare wells, then red, green and blue filters drop on "red, green or blue"; "a color filter on every pixel". |
| Absorption 10.19–13.25 s | a white beam splits into red, green and blue rays over a green pixel; red and blue stop at the filter; "green filter: red + blue blocked". |
| Old/new 13.25–18.48 s | the same focus site shown green (X-T5, AF tag, partial fill) then white (X-T6, all three rays pass, fill high). |
| Proof 18.48–23.23 s | lamp over a green and a white focus pixel; at "one stop" the lamp halves; green falls below the "AF needs this much" line (✗ hunts), white stays above (✓ focuses); "1 stop darker = ½ the light" + Fujifilm chip. |
| Payoff 23.23–25.93 s | dim room over the shoulder; the rear screen's AF box hunts (dashed), then locks green; "focus locked". |
| CTA 25.93–30 s | Media Diet sign flips up; caption only. |
| Notes | in the absorption close-up the red/blue "stop" flashes are small; the opening of S3 shows bare microlens domes for ~1 s before the filters arrive; the payoff room is deliberately dark. No clipping of text or missing assets. |

## Fixes during this round
1. Frame zero: A first rendered far too close (bubble lenses, washed-out beams) → pulled back; B recentred; after the 160-px grid B won.
2. Script: "X-T6" heard as "X-D6" → spoken "ex tee six" (caption still "X-T6"); line 3 shortened; hook held until the first cut
   (`build/cues.py`: a single-cue hook stays up until the next cue).
3. Framing: absorption close-up pulled back, AF-threshold tag moved between the pixels, payoff pulled back to show the camera body.
4. Full-frame spike scan: frame 626 flagged — the white well's glowing fill had been hidden by transparency sorting (it popped in at
   626). Wells no longer write depth and fills draw after them; frames 180–719 re-rendered (old chunk logs kept in scratch); rescan clean.

## Known limitations (honest)
- The one-stop (half-the-light) gain is Fujifilm's own statement; not independently tested. The wells, fill levels and "AF needs this
  much" line are an illustrative model of that statement, not measured data.
- The pixel layout (X-Trans-like 6×6 with two white sites) is illustrative; Fujifilm has not published the exact pattern in its release.
- Camera body, sensor and lamp are generic paper illustrations, not Fujifilm products.
- Not listened to or watched by a human yet.
