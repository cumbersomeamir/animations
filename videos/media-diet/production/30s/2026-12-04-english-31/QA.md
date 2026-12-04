# QA — Media Diet · 30 s English episode 31 · "Cement in twenty seconds?"

**File:** `videos/media-diet/production/30s/2026-12-04-english-31/media-diet-30s-english31-01.mp4`
**SHA-256:** `1b43522e7d1f3895fc9d430dc70584144797ae9a400227effa23dac87eb33185` · 15,867,032 bytes · video ≈ 4.0 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english31-01.jpg` = frame 0 = frame-zero candidate A (1080×1920, JPEG q2, SHA-256
`82a6403a1208014894cafd4b7a878b59844e7d24d19e744985b39fe19b0252cf`). The thumbnail PNG equals the rendered frame 0 (mean abs diff 0.0) and
the candidate-A comparison render (0.009/255). JPEG vs the encoded MP4's frame 0: 1.77/255 (vs the lossless render 0.88/255). Hook
"CEMENT IN" ink x 266–813, y 371–452; "20 SECONDS?" x 187–893, y 488–569; chip "illustration · UC Berkeley plasma cement, Nature"
x 252–829, y 1453–1476 (`thumbnail-english31-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present, continuity checked at all 14
chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail
`node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two visually distinct candidates at 160 px; only A exported)
| | A · fibre-tip plasma macro (exported) | B · lab microwave (rejected, `?hook=B`, not exported) |
|---|---|---|
| image | macro of the real component: a carbon-fibre tip in the raw meal erupting into violet-white plasma with fine sparks | a generic lab microwave, crucible glowing behind the window |
| hook | "CEMENT IN / 20 SECONDS?" | same |
| hook cap height at 160 px | ≈ 12 px | ≈ 12 px |
| hook contrast at 160 px | 16.9 : 1 / 20.3 : 1 | 16.7 : 1 / 19.9 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 11.9 | ≈ 7.1 |
| reads as | one striking subject — a spark of plasma in powder | a familiar appliance with a small glow |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-26…30 thumbnails, inspected as an image. A wins on one striking subject and bold
contrast at equal legibility. Opening payoff: the plasma burst is the first image; at 1.85 s the narration says it was done "in a lab
microwave" over the microwave, whose crucible flares on the word; mechanism 8.6–16.4 s; numbers 16.4–21.2 s.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0), LRA 1.8 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **371–569**, x **187–893** | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–878**, y **1342–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **9/9 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | full-mix single pass **1.0** and per-line **1.0** on every line (incl. the CTA) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.1…−18.9 dB RMS; music −37.2…−29.9 dB (10.1–18.3 dB under); foley −64.3…−42.6 dB | measured during QA |
| cuts | 8 cuts at 1.75 · 4.88 · 8.62 · 11.49 · 14.35 · 16.38 · 21.21 · 26.16 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| timing | hook 0–1.75 s; figures on screen and spoken 16.5–21.0 s; payoff 21.3–25.9 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.75 s | violet-white plasma at a fibre tip with fine sparks above warm raw-meal grains and black fibres; hook in two 150-px lines. |
| Microwave 1.75–4.88 s | generic lab microwave; the crucible glows behind the mesh window at "microwave"; "clinker in a lab microwave" + Nature chip. |
| Kiln 4.88–8.62 s | rotary kiln turning, flame in its open end; "kiln: ~1 hour at 1,450 °C" + "under 30% melts". |
| Fibres 8.62–11.49 s | macro bed with black fibres, tips glinting; "carbon fibers ≈ 1/10 of a hair" + 7.5 µm chip. |
| Charge 11.49–14.35 s | a bead-sine microwave travels above one fibre; white/cyan charges slide along it and gather at the tip, which glows and arcs. |
| Plasma 14.35–16.38 s | tips across the bed spark and merge into a large violet-white plasma; "sparks → plasma". |
| Proof 16.38–21.21 s | thermometer passes the 1,450 °C kiln mark to 2,400 °C; grains glow orange and melt into droplets; the timer runs 0 → 20 s (green at 20) as droplets cool to grey clinker. |
| Payoff 21.21–26.16 s | CO2 bars (kiln cement 100, plasma route shrinking to ≈ 10 on "90 percent") with a concrete chunk and a turning wind turbine; "≈ 90% less CO₂" + condition chip. |
| CTA 26.16–30 s | Media Diet sign flips up; caption only. |
| Notes | the hook sparks read as fine white zigzags rather than photographic sparks; the timer pill sits over the front of the dish; the plasma bar starts level with the kiln bar before it drops. No clipping of text or missing assets. |

## Fixes during this round
1. Frame zero: A first showed cage-like sparks and washed-out grains → finer violet-white sparks, soft glow sprite, darker grains; B's
   window showed nothing (crucible inside a solid box) → painted glowing interior. Chip texts shortened after the first render put a
   chip at x 932 (rule ≤ 900).
2. Script: 34.4 s → 26.9 s of speech; "twenty" kept in words for the voice (ASR map "twenty" → 20).
3. Framing: kiln reframed to show the flame end; microwave wavefronts redrawn as a travelling bead sine; proof shot reframed so the
   thermometer and its 3-D labels stay out of the caption band; timer moved into frame; CO2 bars lowered and reframed.
4. The hook text vanished one frame before the first cut → cut moved from 1.77 to 1.75 s; frames 0–59 re-rendered (old chunk log kept).

## Known limitations (honest)
- Figures are UC Berkeley's / Nature's: lab batches of a few grams; the ~90 % CO2 cut assumes recycled cement paste and renewable power.
- The hook says "cement"; strictly it is clinker, cement's main ingredient (said in V6 and shown on screen).
- The Nature paper went online on 25 Nov 2026; its issue date (3 Dec) is inside the requested window, the release (30 Nov) just before.
- Grains, fibres, plasma, oven, kiln and bars are illustrations; the timer illustrates the reported ~20 s, not a measurement.
- Not listened to or watched by a human yet.
