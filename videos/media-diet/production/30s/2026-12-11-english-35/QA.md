# QA — Media Diet · 30 s English episode 35 · "A battery of air?"

**File:** `videos/media-diet/production/30s/2026-12-11-english-35/media-diet-30s-english35-01.mp4`
**SHA-256:** `922831ad226d84c3279e33faf7d353db32ad053dfa8ba997208ca00aea5abfa6` · 15,306,213 bytes · video ≈ 3.9 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english35-01.jpg` = frame 0 = frame-zero candidate A (1080×1920, JPEG q2, 311,139 bytes, SHA-256
`9e2a6e291f118dd5bc9250bfa71d42fea1ea2f70a4b85fe434bb6928bbe1b526`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-A comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 1.95/255 (lossless render vs MP4 frame 0: 1.89/255).
Hook "A BATTERY" ink x 184–897, y 351–450; "OF AIR?" x 295–786, y 498–601; chip "illustration · salt-cavern air storage, not to scale"
x 250–830, y 1453–1476 (`thumbnail-english35-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present; continuity checked at all 14
chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes, 0 large non-cut jumps), then `SKIP_FRAMES=1 bash
build/build.sh`; thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only A exported)
| | A · full cutaway (exported) | B · close on the cavern (rejected, `?hook=B`, not exported) |
|---|---|---|
| image | paper cutaway: surface plant (compressor, hot-water tanks, wellhead, turbine, grid line), shaft through rock, glowing air-filled salt cavern | the glowing cavern filling the frame, shaft running up through the hook |
| hook | "A BATTERY" / "OF AIR?" (141 px) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 19.0 : 1 | 16.8 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 4.9 | ≈ 2.9 |
| edge density (clutter) | 0.17 | 0.15 |
| reads as | "plant on top, air stored deep underground" — the whole idea at a glance | a big cyan blob that can read as a pool of water; the shaft cuts through the hook |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-31…34 thumbnails, inspected as an image. A wins on hook contrast, focal contrast and
read-at-a-glance. The film opens on that exact frame; the cutaway returns for the charging push-down (5.63–9.83 s). Both candidates are
truthful, labelled illustrations of a salt-cavern compressed-air store.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0) | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **351–601**, x **184–897** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **201–879**, y **1344–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **8/8 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line (incl. the CTA), with the spoken numbers ↔ digits normalised (350, 8, 4, 1.4 million, 70%); the full pass also adds a stray "You" in the music tail after the CTA | qa/asr.json |
| music beneath speech (stems, per line) | speech −21.5…−20.3 dB RMS; music −41.0…−30.3 dB (10.0–19.8 dB under); foley −55.8…−42.6 dB | measured during QA |
| cuts | 7 cuts at 1.50 · 5.63 · 9.83 · 13.57 · 16.72 · 21.64 · 25.38 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes, 0 large non-cut jumps; 14 chunk starts continuous | scans run during QA |
| timing | hook 0–1.50 s; news named 1.50 s ("350 MW · first grid connection" on "350", 3.16 s); mechanism 5.63–16.72 s (charge, heat, discharge); payoff (8 h in / 4 h out = 1.4 million kWh; no fuel; over 70% back) on screen and spoken 16.72–25.38 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.50 s | full paper cutaway: plant on the green surface, shaft through brown rock and a purple salt layer into a glowing cavern full of air dots; hook in two 141-px lines; "not to scale" chip. |
| Grid 1.50–5.63 s | close on the turbine hall, the turbine spins up, the drop to the grid flashes on "connected" and gold pulses run out along the line; the camera pulls back to the tanks and wellhead; "350 MW · first grid connection" + CEEC/S&T Daily chip. |
| Charge 5.63–9.83 s | pulses run into the compressor (its fan spins), air dots stream down the shaft; the camera follows them into the cavern, which fills and brightens; gold depth ruler "≈ 1,000 m"; labels in turn + CCTV chip. |
| Heat 9.83–13.57 s | closer on the surface: air leaves the compressor glowing orange, passes the hot-water tanks (their orange level rises) and heads down cooled to blue; "squeezing heats the air" → "heat → hot-water tanks" + CEEC chip. |
| Discharge 13.57–16.72 s | air rises up the shaft, turns orange as it passes the tanks (levels fall), the turbine spins and pulses leave along the grid; "stored heat reheats the air" → "air → turbine → grid" + PNNL chip. |
| Cycle 16.72–21.64 s | chart card: "store" bar to 8 h, "release at 350 MW" bar to 4 h on the same zero-based hours axis, kWh counter to 1,400,000; "8 h in · 4 h out" → "350 MW × 4 h = 1.4 million kWh" + CCTV chip. |
| Payoff 21.64–25.38 s | card flips to "ENERGY BACK": in = 100, out bar grows to the 70 mark labelled "over 70", struck-out flame "no fuel burned"; labels in turn + CEEC chip. |
| CTA 25.38–30 s | Media Diet sign flips up; caption only. |
| Notes | layout, tank count, single cavern shape and proportions are illustrations (stated on frame 0). The 3D tags (COMPRESSOR, TURBINE, HOT WATER, ≈ 1,000 m) are small but secondary to the big labels. No clipped text or missing assets. |

## Fixes during this round
1. Hook: "A battery made of air?" would have rendered at 109 px at the 720-px hook width → "A battery of air?" (141 px).
2. Framing: frame-zero A lowered so the plant clears the hook text; S3's end view raised so the cavern clears the label band and the plant
   clears caption line 1; S4 widened so the compressor is not cropped; S5 lowered below the caption band; chart card enlarged.
3. Contrast: the salt layer darkened from near-white to mid lavender so the glowing cavern reads at thumbnail size (B's focal contrast
   1.8 → 2.9; A 4.9); cavern glow shifted from cyan toward pale blue so it reads as air rather than water.

## Known limitations (honest)
- Every figure is CEEC's, as reported by Science and Technology Daily and CCTV News on 10 Dec 2026; CEEC's own website had not posted a
  release at fetch time, and no independent operating data exist yet. "World's first" is CEEC's claim and is not spoken.
- "Over 70%" is a lower bound; the chart stops the bar at the 70 mark and labels it "over 70".
- The kWh counter animates the stated total (1.4 million kWh per full charge); it is not live data.
- All models (plant, tanks, cavern, strata, chart) are illustrations without CEEC, CCTV or newspaper artwork; the real site uses a group
  of caverns and its plant layout is not shown in the sources.
- Not listened to or watched by a human yet.
