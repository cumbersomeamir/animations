# QA: meshline-30s-english29-01.mp4 (batch 2026-12-02-english-29)

**SHA-256:** `3864ffdbebcbc91e356a6d054198ecc8179e98448574958ece4ca878214d7350`
**Thumbnail:** `meshline-30s-english29-01-thumbnail.png`, 1080x1920 RGB, the frame-zero composition with the larger hook ("HOW FAR / APART?") plus the signature, sha256 `bf912d7b2bf29d01f1a50ef0c06eec14347fdda0dd1d253e06186474b8ff8a70`

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | Checked first: 58 GB free; no render was active; no batch-29 folder existed; branch synced at `c206c23`; earlier outputs untouched | `df -h`, `pgrep`, `ls`, `git log` |
| Topic history | The requested diffraction topic repeats batch 30 (english-28, ITU-R P.526 knife-edge diffraction); replaced with Wi-Fi round-trip-time ranging (never covered) | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black/freeze | None (black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | **−15.4 LUFS**, LRA 4.1 LU, **true peak −2.4 dBTP** (no clipping), read from the final MP4 | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +18.4 to +24.2 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match apart from punctuation, numerals and "signals" for "signal's" | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.04 (base.en) and 0.04 (whisper-small). The only differences are "30", "20", "3" for the spoken numbers and the apostrophe in "signal's", so the **number-normalised WER is 0.0** for both. Decoded audio PCM sha256 `2b98c80b…` is the scored take. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| Frame-zero candidates | Two candidates rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid next to five earlier Meshline thumbnails. **A "HOW FAR / APART?"** (168 px hook, about 18 px cap height at 160 px; camera close on the bright loop, z 1.2) **won** over **B "TIME THE / ROUND TRIP"** (128 px hook, about 14 px cap height; wider z 1.0, so the loop is about 17% smaller). At grid size, A's hook is the largest and clearest in the feed and its loop reads as one bold subject; B's longer second line had to be smaller to fit x 100–900. Only A was exported. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| Art direction (thumbnail) | One dominant subject: a glowing electric-blue round-trip loop with "there/back" chevrons between two bold ink phone silhouettes. Tonal separation: charcoal sheet, ink phones, bright blue loop, a coral "? m" under a ruler. Depth: blue spotlight behind the pair, drop shadows, glow halo and vignette. Palette restricted to the brand ink/blue/coral. | thumbnail, `qa/boundaries/b00.00.png` |
| First frame | Frame 0 is the thumbnail composition (title 104 px in the caption band): two phones, the bright loop, a ruler reading "? m". No logo intro, no fade, no empty setup. The opening line asks the thumbnail's question ("How can two phones tell how far apart they are…"), and the same pair is measured by 14.6 s ("≈ 3 m"). The hook audio starts at 0.25 s; the title hands over to the first caption at 0.55 s. | `qa/boundaries/b00.00.png` |
| Caption sync / bounds | Chunks start at the ASR time of their anchor word (−0.05 s); 13 chunks, no overlap. Ink y 332–440 and plate y 306–458 (inside y 280–460); ink x 194–805, plate x 160–840 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | Phones stay at about 230–860 px; access points at about 170–830 px; the instrument plate is x 96–864, values right-aligned at 830. | frames, `src/rtt.mjs` |
| Framing | No camera key shows the sheet's left, right, top or bottom edge (checked numerically; the positioning view dissolves in place instead of panning, because a pan would have shown the bottom edge) | `src/rtt.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames at every beat and camera move | `qa/boundary-sheet.png` |

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4 s):** "HOW FAR APART?" → two phones, the bright round-trip loop, a ruler with "? m"; a crossed cloud "no internet" at "no internet".
- **Round trip (4.4–6.7 s):** one packet runs the loop there and back; the phones glow; the timer counts 0 → 20 ns; distance "? m".
- **Speed of light (7–12 s):** close on the ruler: "30 cm" bracket, the packet steps one tick per nanosecond (1 ns … 10 ns), "time slowed"; readout "1 ns · 30 cm".
- **Proof (12.1–16 s):** the packet runs the loop again with "there" and "back"; the timer reaches 20 ns; at "three meters" the ruler and readout change to "≈ 3 m" with "20 ns ÷ 2 × 30 cm per ns".
- **Positioning (16.4–21.2 s):** three numbered "Wi-Fi access points" pop in; each pings the phone; distance circles grow and meet at the phone; "within 1–2 m, typically".
- **Payoff (21.6–25 s):** back to the pair; a packet runs the loop; "≈ 3 m ✓"; the cloud returns with "no internet needed".
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button; spoken "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Frame zero:** the ruler and "? m" were hidden at t = 0; they now show from the first frame.
2. **Sheet edge:** the first positioning view panned down the sheet and exposed its bottom edge; it now dissolves in place over the pair.
3. **Clutter:** during the positioning view the pair and ruler overlapped the access points; the pair now fades out while that view is up.
4. **Label collision:** "back" touched the ruler after the loop was enlarged; the ruler moved down 0.6 cells.
5. **Thumbnail subject:** after the first grid comparison the loop was enlarged (RY 2.1 → 2.3) and drawn 45% heavier at frame zero so it holds at 160 px.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and 1 frame per second inspected as stills; "listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The camera is 2D; time is slowed and the map is not to scale. "20 ns" is the illustrative flight time for 3 m; real FTM exchanges also remove the responder's turnaround time, which is not shown.
