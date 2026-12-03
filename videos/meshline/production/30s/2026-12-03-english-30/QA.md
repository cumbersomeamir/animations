# QA: meshline-30s-english30-01.mp4 (batch 2026-12-03-english-30)

**SHA-256:** `989b80c0e4ecfa5f93f0407c062e0c33b2456017efe6a34c5c143a965cb940ea`
**Thumbnail:** `meshline-30s-english30-01-thumbnail.png`, 1080x1920 RGB, the frame-zero composition with the larger hook ("CUT THE / NOISE") plus the signature, sha256 `52d023e9752000dcd5c4a5ad6530ef5b5af1d14ce919b9544550b54dbb8ea55e`

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | Checked first: 58 GB free; no render was active; no batch-30 folder existed; branch synced at `e5333d4`; earlier outputs untouched | `df -h`, `pgrep`, `ls`, `git fetch` |
| Topic history | Kept: receiver noise bandwidth was never a core topic. Adjacent to english-25 (error-correcting code); different mechanism and example | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black/freeze | None (black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | **−15.2 LUFS**, LRA 3.3 LU, **true peak −4.3 dBTP** (no clipping), read from the final MP4 | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +21.5 to +23.5 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match apart from punctuation and "20" for "twenty" | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.014 (base.en) and 0.042 (whisper-small). The only differences are numerals ("20", "5 MHz") and punctuation, so the **number-normalised WER is 0.0** for both. Decoded audio PCM sha256 `c71aec45…` is the scored take. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| Frame-zero candidates | Two candidates rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid next to five earlier Meshline thumbnails. **A "CUT THE / NOISE"** (camera z 1.35 on the lit slit: the beam, black wall and phone fill the frame) **won** over **B "LISTEN / TO LESS"** (z 1.0: the same subject about 26% smaller with more empty sheet). Both hooks are 168 px (about 18 px cap height at 160 px); at grid size A's beam-through-slit reads as one bold subject and matches the requested cover. Only A was exported. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| Art direction (thumbnail) | One dominant subject: a bright blue signal beam passing through a narrow lit slit in a black wall. Tonal separation: near-black wall, grey noise streaks, the bright beam, an ink phone with a blue "✓" screen. Depth: light behind the slit, light spill below, drop shadows, glow halo and vignette. Palette: brand ink/blue/coral only. | thumbnail, `qa/boundaries/b00.00.png` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band). No logo intro, no fade, no empty setup. The opening scene pays it off at once: the slit opens wide (0.6–1.8 s) and the noise floods the phone ("lost in noise"), then closes on "Listen to less" (2.5–3.3 s) and the phone shows "heard". The hook audio starts at 0.25 s; the title hands over to the first caption at 0.55 s. | `qa/boundaries/b00.00–b03.60.png` |
| Caption sync / bounds | Chunks start at the ASR time of their anchor word (−0.05 s); 11 chunks, no overlap. Ink y 332–440 and plate y 306–458 (inside y 280–460); ink x 142–857, plate x 108–892 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | The slit, beam and phone stay centred at x ≈ 540; labels sit over the slit; the instrument plate is x 96–864, state word right-aligned at 830; the phone clears the instrument (camera keys checked). | frames, `src/slice.mjs` |
| Framing | No camera key shows the sheet's left, right, top or bottom edge (checked numerically) | `src/slice.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames at every beat and camera move | `qa/boundary-sheet.png` |

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–3.6 s):** "CUT THE NOISE" → beam through the lit slit, phone "✓". The slit opens wide: noise floods through, the phone shows static, "lost in noise". "Listen to less": the slit closes, "heard".
- **Noise everywhere (4.1–7.3 s):** a bracket across the whole width, "noise at every frequency", "frequency →"; "signal" on the beam; the wall is labelled "receiver filter".
- **Wider = more noise (7.8–11.1 s):** the slit widens to "slice"; the noise bar grows ×4; "lost in noise".
- **Proof (11.6–14.9 s):** "a quarter" of the slice: the noise bar drops to a quarter, the signal bar stays; "heard".
- **LTE example (15.4–21 s):** "LTE channel 20 MHz": a wide signal, "heard". The signal turns 4× fainter: "lost in noise". The channel narrows to "5 MHz" with the same faint power: "heard". Readout note "LTE minimums, 3GPP TS 36.101".
- **Payoff (21.5–25 s):** "5 MHz", "heard"; on "if" the slit narrows below the signal: coral edges, "too narrow", "message cut"; on "fits" it reopens: "fits", "heard".
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button; spoken "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Phone under the readout:** during the hook the close frame-zero camera put the phone behind the instrument; the camera now eases out by 1.2 s, the phone moved up 0.5 cells, and the readout fades in at 0.9 s.
2. **Labels over the beam:** "LTE channel", "20 MHz", "slice" were hard to read over the bright beam; they now sit on dark tag plates.
3. **Late state:** "fits" appeared after the spoken word; the reopen now runs 23.95–24.4 s.
4. **Thumbnail subject:** the beam halo is 0.7 cells wider at frame zero so the beam holds at 160 px.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and 1 frame per second inspected as stills; "listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The bars and states come from a simple model (noise ∝ slice width), not measurements. LTE figures are 3GPP minimum test levels; real phones usually do better. "Every frequency" simplifies "evenly across the radio band".
