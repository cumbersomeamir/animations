# QA: meshline-30s-english28-01.mp4 (batch 2026-12-01-english-28)

**SHA-256:** `d50ae97ff105906b891734a609d780545cfea749015eba100bf91d9229d5e245`
**Thumbnail:** `meshline-30s-english28-01-thumbnail.png`, 1080x1920 RGB, the same composition as frame zero ("IN SIGHT. / STILL WEAK."), sha256 `391df92e22c0904f4fc191437999e7f9f052895b5d4f3858bae876414bef36b9`

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | Checked first: 60 GB free; no render was active; no batch-28 folder existed; earlier outputs untouched | `df -h`, `pgrep`, `ls` |
| Toolchain rebuild | The session container was new, so the scratchpad tools were gone. They were rebuilt from the repo's pinned setup: `@napi-rs/canvas` 1.0.11 (npm ci), the `project/audio/requirements.txt` venv, Kokoro-82M ONNX (sha256 verified) with af_bella + am_puck, and faster-whisper 1.1.1 with the base.en and small models. **The voice was verified identical:** batch 27's l1 re-synthesized to 2.64 s vs 2.645 s originally. | `voice.py` run, `project/scripts/setup.sh` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black/freeze | None (black ≥ 0.25 s, freeze ≥ 2 s), after one fix (see below) | `qa/black_freeze.txt` |
| Loudness / clipping | **−15.1 LUFS**, LRA 2.1 LU, **true peak −4.2 dBTP** (no clipping), read from the final MP4 | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +20.7 to +26.4 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match apart from punctuation and numerals. On the isolated l1, base.en repeated "Why?" (a known artifact; it does not do so on the final MP4). | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.063 (base.en) and 0.051 (whisper-small). The only differences are "100" for "a hundred", "2.4" for "two point four" and "GHz" for "gigahertz", so the **number-normalised WER is 0.0**. Decoded audio PCM sha256 `dceac076…` is the scored take. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| First frame | Frame 0: two radios on masts with a dashed "line of sight ✓" clearly above a hill, yet the receiver shows one bar. Title "IN SIGHT. / STILL WEAK.". No logo intro, no fade, no empty setup. The hook audio starts at 0.25 s; the words hand over to the first caption at 0.55 s. | `qa/boundaries/b00.00.png` |
| Caption sync / bounds | Chunks start at the ASR time of their anchor word (−0.05 s); 12 chunks, no overlap. Ink y 332–440 and plate y 306–458 (inside y 280–460); ink x 144–854, plate x 113–887 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | The radios stay at about 200–890 px at z ≤ 1.04 (no deeper zoom, so the right radio stays clear of the controls); the instrument plate is x 96–864, values right-aligned at 830. | frames, `src/fresnel.mjs` |
| Framing | No camera key shows the sheet's left, right or top edge (checked numerically) | `src/fresnel.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames at every beat and camera move | `qa/boundary-sheet.png` |

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook:** "line of sight ✓" above the hill; the receiver shows "weak" (one bar); "?".
- **The zone:** a football-shaped first Fresnel zone draws around the line ("the zone radio uses"). Its overlap with the hill glows coral; the readout appears at "under half" (computed: 43%).
- **How big:** "100 m at 2.4 GHz", "heights exaggerated"; a radius marker grows to "≈ 1.8 m" at mid-path.
- **Edge on the line:** the hill grows until its tip touches the line ("edge touches the line"); the readout falls to "a quarter" (computed J(0) = 6.0 dB).
- **Payoff:** "raise the antennas": both masts rise until the zone clears the hill ("zone clear"); the readout returns to "full" (obstacle 0.65 R1 below the line).
- **CTA:** veil and push; icon and wordmark plus a "Download free · Android" button; spoken "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Scale:** the first layout was a thin band; all heights were scaled ×1.5 (ratios kept, so the computed values are unchanged).
2. **Close-up clipping:** the l4 close-up cut off the radios and hid the "100 m" label behind the readout; that beat now stays wide with a gentle push.
3. **Label collisions:** "edge touches the line" ran off-frame, then crowded the left radio; it now sits centred above the hill tip.
4. **Freeze:** QA flagged 18.87–21.20 s as near-static; a slow vertical camera drift, flowing line-of-sight dashes and a pulsing overlap fix it (the freeze check now passes).
5. **Pacing:** line 5 was tightened for comfortable gaps (about 0.7 s).

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and 1 frame per second inspected as stills; "listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The camera is 2D; heights are exaggerated; the hill is treated as a single knife edge. The values on screen are computed from ITU-R P.526 eq. (31), not measured.
