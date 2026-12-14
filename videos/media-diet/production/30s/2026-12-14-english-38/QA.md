# QA — Media Diet · 30 s English episode 38 · "5.5 hours, nonstop."

**File:** `videos/media-diet/production/30s/2026-12-14-english-38/media-diet-30s-english38-01.mp4`
- **SHA-256:** `9781276200b726892484739242ee2d275c1b42a219573d556741415a29f934e0`
- **Size and bit rates:** 15,234,084 bytes. Video ≈ 3.9 Mb/s (x264 CRF 20). Audio ≈ 193 kb/s, stream tagged `eng`.

**Thumbnail:** `thumbnail-english38-01.jpg` = frame 0 = frame-zero candidate B.
- **Format:** 1080×1920, JPEG q2, 329,718 bytes, SHA-256 `ded0a7bd005e3108e2c52bc758795bfca65c48c941515a65ba33eb4d6c55a83f`.
- **Match with frame 0:**
  - The thumbnail PNG is identical to the rendered frame 0 (mean abs diff 0.0).
  - Against the candidate-B comparison render it differs by 0.41/255. That render came before the frame-0 chip was renamed from "tokamak
    cutaway" to "tokamak cross-section". The picture is the same.
  - JPEG vs the encoded MP4's frame 0: 1.95/255. The lossless render vs the MP4's frame 0: 1.84/255.
- **Text ink** (`thumbnail-english38-01-text-bounds.json`):
  - Hook "5.5 HOURS,": x 185–893, y 352–470.
  - Hook "NONSTOP": x 246–839, y 496–596.
  - Chip "illustration · tokamak cross-section, not to scale": x 248–832, y 1453–1475.

**Build:**
- Dependencies are symlinked from episode 29.
- Four resumable chunk workers rendered all 900 PNGs in one pass.
- Continuity was checked at all 15 chunk starts (0 flagged), plus a full 900-frame spike scan: 0 one-frame spikes and 0 large non-cut
  jumps.
- Then `SKIP_FRAMES=1 bash build/build.sh`, run twice. The second run came after lowering one pad chord (see Fixes).
- Thumbnail: `node build/thumb.mjs <scratch>.png`, then JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | B · plasma cross-section (exported) | A · whole cutaway machine (rejected, `?hook=A`, not exported) |
|---|---|---|
| image | close on the cut face of the generic tokamak vessel: a glowing plasma cross-section (white-hot core to magenta edge) inside the tiled steel wall ring, framed by an amber D-coil, on a dark backdrop | the whole cutaway machine from high in front: plasma ring with a bright core in the open quarter, coils, central column, plinth |
| hook | "5.5 HOURS," / "NONSTOP" (136 px, gold first line) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 19.8 : 1 | 18.4 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 4.0 | ≈ 2.4 |
| edge density (clutter) | 0.14 | 0.18 |
| reads as | one glowing "eye" of plasma held inside a wall: a single focal point | a machine with many competing parts (coils, column, plinth) |

**How the grid was judged.**
- Tiles: 3 × 2 tiles of 160 × 284 px beside the english-34…37 thumbnails, inspected as an image.
- Before the final comparison, B was pulled back slightly so more dark vacuum surrounds the plasma, and the cut-face ring was darkened.
- Result: B wins on focal and hook contrast, with less clutter. The film opens on that exact frame and the same cross-section carries
  S4–S6.
- Both candidates are truthful, labelled illustrations.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log, qa/full-decode-result.txt |
| loudness | **−15.0 LUFS** integrated, true peak **−2.0 dBTP** (limit ≤ −1.0), LRA 2.0 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **352–596**, x **185–893** (the hook is the extreme); captions on 871 of 900 frames | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–877**, y **1341–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **12/12 cues OK** (hook cue from frame 0 to the first cut; V2, V4, V5 and V6 have two cues each) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line, CTA included; "twenty-three-year-old"/"fourteen"/"eleventh" ↔ "23-year-old"/"14"/"11th" normalised; the full pass adds one stray "You" after the CTA (silence hallucination; no speech there) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.5…−19.9 dB RMS; music −36.5…−33.4 dB (**13.2–16.6 dB under**); foley −53.8…−37.9 dB | measured during QA |
| cuts | 7 cuts at 2.11 · 6.59 · 10.09 · 14.05 · 17.31 · 21.90 · 25.79 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; 15 chunk starts continuous; no large non-cut change | scans run during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**Timing.** Each beat is checked against its word timestamp:

| beat | time | what lands |
|---|---|---|
| hook | 0–2.11 s | the hook on screen |
| date | 2.41 s | the date label |
| device | 3.83 s | "HH70 · Shanghai" |
| seconds counter | 4.97–6.25 s | counts to 19,835 |
| TRIAM-1M bar | 7.31 s | the bar grows |
| HH70 bar | 8.31 s | the bar grows |
| gold margin | 8.95 s | "+14 min" |
| wall highlight | 10.39 s | the wall lights |
| atoms | from 11.87 s | atoms break off the wall |
| glow | 14.39 s | the atoms glow |
| heat arrows | 14.95 s | arrows leave the plasma |
| shrink | 16.49 s | the plasma shrinks |
| warning | 18.89 s | the warning mark |
| recovery | 20.29 s | the trace recovers |
| bulb | 22.32 s | the bulb and cable appear |
| clock | 23.62 s | the clock appears |
| clock arc | 24.54 s | the arc fills |
| sign | 25.79 s | the sign flips up |

**I cannot listen to audio in this environment.** The proxies are:
- the per-take Whisper checks;
- the ASR passes on the final mix;
- caption sync;
- stem levels.

No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–2.11 s | glowing plasma cross-section inside the tiled wall ring, amber coil, dark backdrop; hook in two 136-px lines (gold / white); "not to scale" chip. |
| Record run 2.11–6.59 s | wide cutaway tokamak: plasma ring with a bright core between the coils; "11 Dec 2026" → "HH70 · Shanghai" → counter "…19,835 s nonstop" + source chip. |
| Record card 6.59–10.09 s | "LONGEST TOKAMAK RUN / one steady plasma pulse", 0–6 h axis: TRIAM-1M bar to 18,974 s, HH70 bar past it to 19,835 s, gold sliver "+14 min"; "record held since 2003" → "beaten by 14 minutes" + source chip. |
| Wall 10.09–14.05 s | close on the cut face; the wall lining lights gold ("the wall"); gold atoms leave the lining and settle inside the plasma ("wall atoms build up inside") + illustration chip. |
| Collapse 14.05–17.31 s | tighter: atoms glow ("trapped atoms glow"); orange arrows run out to the wall and the plasma dims ("heat radiates away"); the plasma shrinks ("the plasma can collapse") + source chip. |
| Control 17.31–21.90 s | desk monitor "PLASMA STATE" in front of the cut face: the trace draws, dips gold with a warning mark as the plasma dims ("AI spots warning signs"), then turns green with a check as the plasma recovers ("adjusts in real time") + illustration chip. |
| Payoff 21.90–25.79 s | wide machine; a cable draws to a bulb that stays dark ("no electricity yet"); a clock dial fills to 5.5 h ("plants must run for hours") + IE chip. |
| CTA 25.79–30 s | Media Diet sign flips up; the machine holds still in the background; caption only. |
| Notes | tokamak, atoms, arrows, trace, bulb and clock are illustrations (stated on frame 0 and in chips). No clipped text or missing assets. The frame before each cut (e.g. f063) shows no caption for one frame because each cue ends 0.02 s before the next begins (as in earlier episodes). |

## Fixes during this round
1. **Stem check after the first build.** Music was 10.1 dB under speech in V4, because of the pad chord under the wall line. That chord
   was lowered (gain 0.11 → 0.075), the audio rebuilt and the MP4 re-encoded from the same frames. V4 is now 13.4 dB, and all lines are
   13.2–16.6 dB.
2. **Preview passes before rendering.**
   - The wide shots were pulled back: the machine was cropped and the plasma read as a flat pink tube.
   - The plasma became a translucent shell with a bright core.
   - The atom sprites are now depth-tested, so they no longer drew over the monitor.
   - The monitor was made smaller and re-placed.
   - The bulb was enlarged with a visible filament, and a cable was added from the machine.
   - The payoff props were moved inside the frame.
   - Record-card values moved onto the row-name lines.
   - Frame-zero candidate B now uses the cross-section (the full ring had cut through it), and the S1 chip text matches it.
3. **Script.**
   - V2 was reordered after Whisper heard "that long on" as "that longed on".
   - V5 was trimmed to fit the timing.
   - The hook uses "5.5" rather than "5½" because the ½ glyph is not certain in Space Grotesk.

## Known limitations (honest)
- **Recency.** The record run (11 Dec 2026, 09:23 UTC) was about 74 h old at research time, at the edge of the 72-hour window. The news
  peg (Interesting Engineering, 13 Dec 2026) is inside it. This is the brief's "clearly dated recent story" fallback.
- **Company figures.** The numbers come from Energy Singularity's own release and are not independently verified. No electricity or net
  energy gain was demonstrated.
- **What is illustrated, not measured.**
  - The plasma colours, sizes and shrink.
  - The atom paths and the radiation arrows.
  - The control trace.
  - The tokamak geometry.

  All are generic and not to scale. The release does not say what the AI adjusts.
- **Human review.** The file has not yet been watched or listened to by a human.
