# QA: meshline-30s-english27-01.mp4 (batch 2026-11-30-english-27)

**SHA-256:** `15a12f384668141e10587f8a820ce8492fb1408dc34609004e4769c9442f833b`
**Thumbnail:** `meshline-30s-english27-01-thumbnail.png`, 1080x1920 RGB, the same composition as frame zero ("SO CLOSE. / NO TAP."), sha256 `00279aab03305e21dd028bb204efc124fca6e9363bc81d644a9cd6782a38bbb8`

| Check | Result | Evidence |
|---|---|---|
| Disk / prior batch | Checked first: 25 GB free. Batch 26 was already complete and pushed (`20badd5`); no batch-27 folder existed; earlier outputs untouched. | `df -h`, `git log` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black/freeze | None (black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | **−15.1 LUFS**, LRA 3.0 LU, **true peak −3.7 dBTP** (no clipping), read from the final MP4 | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +18.7 to +27.0 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match apart from punctuation and "64th" for "sixty-fourth". Line 5 was reworded for accuracy (see Defects). | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.026 with base.en and whisper-small; the only difference is "64th" for the spoken "sixty-fourth", so the **number-normalised WER is 0.0**. Decoded audio PCM sha256 `c60b95b9…` is the scored take. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| First frame | Frame 0: a phone hovering 8 cm above a card reader (dashed 8 cm gap, coral ✕); the reader's field lines bunch near its coil and fade before the phone. Title "SO CLOSE. / NO TAP.". No logo intro, no fade, no empty setup. The hook audio starts at 0.25 s; the words hand over to the first caption at 0.55 s. | `qa/boundaries/b00.00.png` |
| Caption sync / bounds | Chunks start at the ASR time of their anchor word (−0.05 s); 11 chunks, no overlap. Ink y 332–440 and plate y 306–458 (inside y 280–460); ink x 152–847, plate x 118–882 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | The reader and phone are centred (about 360–720 px); side labels end left of about 880 px; the instrument plate is x 96–864, values right-aligned at 830. | frames, `src/nfc.mjs` |
| Framing | No camera key shows the sheet's left, right or top edge (checked numerically) | `src/nfc.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames at every beat and camera move | `qa/boundary-sheet.png` |

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook:** the phone at 8 cm, ✕, "?"; the field reaches only partway.
- **A few centimetres:** a ruler (2/4/8/16 cm) and a "≤ 4 cm" tap-zone band appear.
- **Coils:** x-ray: the reader's coil and the phone's coil are labelled "coil".
- **Link:** the field lines brighten; the phone drops into the zone at 4 cm, glows, "linked". The instrument "magnetic field at the phone" reads 1×. "fades fast" points at the thinning outer lines.
- **Doubling:** the phone rises to 8 cm (readout 1/8), then 16 cm (1/64, coral). The ruler marker tracks it.
- **Payoff:** close-up: a ring "mark" appears on the reader; the phone drops to about 1 cm over it ✓, "close, over the mark".
- **CTA:** veil and push; icon and wordmark plus a "Download free · Android" button; spoken "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Topic overlap:** two-path adding/cancelling is episode 16; replaced (see `research/claims.md`).
2. **Accuracy of the doubling line:** "Double the gap, and the field drops to about an eighth" would be wrong right at contact, where the drop is gentler. It became "Each doubling of distance cuts the field to about an eighth, then a sixty-fourth", and the visual steps 4 → 8 → 16 cm.
3. **Invisible field:** the first field lines were tiny and hidden under the reader; they were enlarged, drawn over it, and given brightness that falls outward.
4. **Glyph:** the "⅛" glyph was swapped for "1/8" (font coverage).
5. **Pacing:** the first script left about 1.4 s gaps; line 5 gained the second doubling.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and 1 frame per second inspected as stills; "listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The camera is 2D; the cm scale is exaggerated; the field lines are a dipole sketch. Only the range figures (S1, S2) and the 60 dB/decade near-field roll-off (S4) are sourced.
