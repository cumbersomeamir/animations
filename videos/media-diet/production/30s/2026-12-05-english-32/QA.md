# QA — Media Diet · 30 s English episode 32 · "Faster than sound?"

**File:** `videos/media-diet/production/30s/2026-12-05-english-32/media-diet-30s-english32-01.mp4`
**SHA-256:** `688575d60a76dd5f3a66c6915ba89848057c55cd870504c634655dd3c88b8ded` · 17,354,181 bytes · video ≈ 4.4 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english32-01.jpg` = frame 0 = frame-zero candidate B (1080×1920, JPEG q2, SHA-256
`1a9782eae12ca60a8b84d8eca86d20b209406b62e3d0011ecb7064c0ad6d42f0`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-B comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 1.71/255 (vs the lossless render 0.82/255).
Hook "FASTER THAN" ink x 189–891, y 368–452; "SOUND?" x 323–757, y 489–573; chip "illustration · Global 8000 test flight, Mach 1.031"
x 256–824, y 1453–1476 (`thumbnail-english32-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present, continuity checked at all 14
chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail
`node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | A · jet in a vapour cone (rejected, `?hook=A`, not exported) | B · Mach gauge (exported) |
|---|---|---|
| image | generic business jet over paper clouds wrapped in a vapour cone with shock rings | Mach gauge, needle past the red 1.0 line, readout "1.031" in a red pill |
| hook | "FASTER THAN / SOUND?" | same |
| hook cap height at 160 px | ≈ 12.4 px | ≈ 12.4 px |
| hook contrast at 160 px | 16.1 : 1 / 20.3 : 1 | 15.6 : 1 / 19.9 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 9.6 | ≈ 12.3 |
| edge density (clutter) | 0.19 | 0.14 |
| reads as | a plane and a white cloud shape — busier, lower contrast | one focal point with instant tension: the needle in the red, "1.031" |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-27…31 thumbnails, inspected as an image. The film opens on that exact frame; the
payoff (20.96–26.09 s) returns to the same gauge climbing 0.95 → 1.031 beside the jet. Both candidates are truthful: the test aircraft
exceeded Mach 1 (1.031); the hook is a question.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.0 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0), LRA 1.8 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **368–573**, x **189–891** | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–876**, y **1346–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **8/8 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | per-line **1.0** on every line (incl. the CTA); full-mix single pass **0.987** (heard "drags shoots up" — the "s" of "shoots" run into "drag") | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.9…−20.0 dB RMS; music −41.3…−33.1 dB (12.4–21.3 dB under); foley −56.5…−42.8 dB | measured during QA |
| cuts | 7 cuts at 1.45 · 5.39 · 9.52 · 13.25 · 15.48 · 20.96 · 26.09 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| timing | hook 0–1.45 s; mechanism 5.4–15.5 s; proof (Mach 0.95) on screen and spoken 16.4–20.7 s; payoff (Mach 1.031) 23.6–24.6 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.45 s | Mach gauge, needle trembling past the red 1.0 line, readout fixed at "1.031"; hook in two 150-px lines. |
| Records 1.45–5.39 s | generic jet over paper clouds with speed streaks; two gold record medals pop in on "two"; "2 Guinness speed records". |
| Wing 5.39–9.52 s | airfoil cutaway, flow particles speeding up as the Mach tag rises 0.70 → 0.95; on "supersonic" the flow over the top turns red; "over the wing: Mach > 1". |
| Shock 9.52–13.25 s | a white shock line stands on the wing; the red drag arrow grows at "drag"; "shock wave → drag jumps" + NASA chip. |
| Wall 13.25–15.48 s | Mach ruler with a red "drag wall" at 1.0; "drag wall near Mach 1" + NASA chip. |
| Proof 15.48–20.96 s | a mini jet slides along the ruler and stops at 0.95, just short of the wall; "Mach 0.95 top speed" + Concorde chip. |
| Payoff 20.96–26.09 s | jet with a grey chase fighter below; the gauge climbs 0.95 → 1.031 into the red; a vapour cone and shock rings form; "test record: Mach 1.031" + NASA F/A-18 chip. |
| CTA 26.09–30 s | Media Diet sign flips up; caption only. |
| Notes | the jet model is generic (not the Global 8000's exact shape); the vapour cone is a stylised illustration; the ruler shot shows ~0.6–1.1 of the scale. No clipping of text or missing assets. |

## Fixes during this round
1. Frame zero: A first framed too close with a vapour cone opening the wrong way → reversed and reframed; B's dial texture mapped sideways
   on a cylinder cap → flat dial face; both pulled back; B won at 160 px.
2. Script: "shock wave forms" heard "waveforms" → "appears"; "won" heard "one" → "set"; 28.8 → 26.5 s of speech.
3. Framing: jet, airfoil and payoff shots pulled back; Mach tag moved out of the caption band and hidden where it would clip; payoff gauge
   moved above the jet's nose; chase plane brought into view.
4. The first QA pass found the hook readout drifting 1.029–1.033 (the value itself wobbled) → readout fixed at 1.031, only the needle
   trembles; frames 0–59 re-rendered (old chunk log kept) and the film rebuilt; checks above are from the rebuild.

## Known limitations (honest)
- Figures are Bombardier's (3 Dec 2026 release); Mach 1.031 was a certification test-flight value, not a service speed.
- The mechanism is textbook physics from NASA Glenn's guide, illustrated generically; Bombardier did not describe its aerodynamic design
  in the release, and the film does not claim how the Global 8000's wing reaches Mach 0.95.
- All models (jet, chase plane, airfoil, gauge, medals) are illustrations without Bombardier, Guinness or NASA artwork.
- Not listened to or watched by a human yet.
