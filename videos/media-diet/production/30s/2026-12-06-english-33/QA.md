# QA — Media Diet · 30 s English episode 33 · "Sails that spin?"

**File:** `videos/media-diet/production/30s/2026-12-06-english-33/media-diet-30s-english33-01.mp4`
**SHA-256:** `103aa4a124eef5ea41c2425d97ec5229764d7699ecfe365debc5dc5408ae2620` · 16,896,769 bytes · video ≈ 4.3 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english33-01.jpg` = frame 0 = frame-zero candidate B (1080×1920, JPEG q2, SHA-256
`a30752ac6c4d74b9350e00de60a72ad38a6dc6905b2fae520aca811cc3a9c752`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-B comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 2.21/255 (vs the lossless render 1.22/255).
Hook "SAILS THAT" ink x 186–896, y 353–452; "SPIN?" x 360–719, y 496–595; chip "illustration · one rotor sail from above, wind blowing up"
x 210–870, y 1453–1476 (`thumbnail-english33-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present, continuity checked at all 14
chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail
`node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | A · the ship's rotor towers (rejected, `?hook=A`, not exported) | B · one rotor from above (exported) |
|---|---|---|
| image | bow rotor towers from deck height, gold spin rings, wind streaks | one rotor disc from above, bent streamlines (cyan fast side, pink slow side), gold spin ring, green push arrow pointing sideways |
| hook | "SAILS THAT / SPIN?" | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 18.4 : 1 | 17.2 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 8.1 | ≈ 15.1 |
| edge density (clutter) | 0.18 | 0.16 |
| reads as | a row of columns — the ship is not obvious at phone size | one focal point with immediate tension: a spinning disc pushed sideways |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-29…32 thumbnails, inspected as an image. The film opens on that exact frame; V2 pays
the promise off at 1.55 s (the ship with six spinning rotor sails), and the same top view returns as the mechanism proof (8.07–16.85 s).
Both candidates are truthful illustrations: rotor sails are spinning cylinders, and the sideways force is NASA Glenn's textbook result.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0) | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **353–595**, x **186–896** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **200–878**, y **1341–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **8/8 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line (incl. the CTA); the full pass also adds a stray "You" in the music tail after the CTA | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.3…−19.1 dB RMS; music −40.4…−30.7 dB (10.9–21.2 dB under); foley −58.6…−40.9 dB | measured during QA |
| cuts | 7 cuts at 1.45 · 5.39 · 8.07 · 12.79 · 16.85 · 20.27 · 25.91 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; the two fastest stretches (spin-up at 8.8 s, wake turn at 13.2–13.5 s) are continuous, deliberate changes (inspected frame by frame) | scan run during QA |
| timing | hook 0–1.45 s; ship revealed 1.45 s; mechanism 8.07–16.85 s; forward push 17.6–19.9 s; payoff (15–20 % less engine power) on screen and spoken 21.3–25.9 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.45 s | one rotor from above, spinning; streamlines crowd on the right and spread on the left; green push arrow to the right; white wind arrow up; hook in two 150-px lines. |
| Ship 1.45–5.39 s | generic paper Ro-Ro ship at sea with six striped rotor towers spinning; gold spin rings appear on "rotor"; "6 rotor sails" + CSSC/CCTV chip. |
| Cross-wind 5.39–8.07 s | bow view of the front rotor pair spinning while comet-shaped wind streaks cross; "spinning in a cross-wind". |
| Flow 8.07–12.79 s | rotor from above spins up on "drags"; the right side turns cyan and crowds (fast), the left turns pink and spreads (slow); "← slower · faster →" + NASA Glenn chip. |
| Push 12.79–16.85 s | the wake turns left on "bends"; the green arrow grows to the right on "pushes"; "push at 90° to the wind" + NASA Glenn chip. |
| Forward 16.85–20.27 s | top view of the ship: wind arrows point up, six green arrows point forward, the gold drive arrow grows on "drive"; "the push points forward". |
| Payoff 20.27–25.91 s | two-bar "ENGINE POWER" chart: "sails off" 100 %; the "sails on" bar drops into the dashed 80–85 % band and turns green; "15–20% less engine power" + builder's-figure chip. |
| CTA 25.91–30 s | Media Diet sign flips up; caption only. |
| Notes | the ship, rotor layout (three pairs) and proportions are illustrative; the streamlines are a schematic; the rightmost rotor pair's arrows run off the frame edge in the top view. No clipped text or missing assets. |

## Fixes during this round
1. Scene: the first draft framed for landscape (flow field, chart and ship cut off) → portrait layout: wind blows up the screen and the
   push points right in every top view; the chart is two vertical bars.
2. Flow: evenly spaced dashes did not read as streamlines → streamlines from potential flow past a cylinder with a circulation term
   (crowded on the fast side, spread on the slow side), the downstream turn added in S5, and flow phase integrated so speed changes
   cause no jumps.
3. Framing: ship reveal pulled back to show the whole ship; cross-wind shot moved to a bow view so the streaks cross the frame; the
   top-down force diagram replaced an oblique view that cluttered; wind arrows kept clear of the label band; sea darkened.
4. Records: the private session email was removed from the new context record before the first push.

## Known limitations (honest)
- The 15–20 % figure is the builder's claim for ideal sea conditions (CCTV News citing CSSC, via Global Times); it is not a measured
  voyage result, and savings in ordinary weather were not stated.
- The mechanism is textbook physics from NASA Glenn's guide, illustrated generically; the release does not describe the rotors' size,
  spin speed, maker or control.
- All models (ship, rotors, flow, arrows, chart) are illustrations without CSSC, Airbus, rotor-maker or NASA artwork.
- Not listened to or watched by a human yet.
