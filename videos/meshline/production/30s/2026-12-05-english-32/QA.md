# QA: meshline-30s-english32-01.mp4 (batch 2026-12-05-english-32)

**MP4 SHA-256:** `21c013245f7694331922588b4d48a6b366338a64ca1afa35e3abf0025c192265`

**Thumbnail:** `meshline-30s-english32-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("OVER THE / RIDGE") plus the signature.
- SHA-256 `c5c6e8f0772da7376ad9edd0ae4eb6cf3dd0ed2f44cb89dd28bc206eb50dd28d`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `970d829` (batch 31). No batch-32 folder existed, and earlier outputs are untouched. | `df -h`, `pgrep`, `git fetch` |
| Topic history | The requested framing repeats batch 02 (a hilltop repeater extends a blocked route), plus english-22 (relays) and english-28 (clearing a hill). This episode uses a materially different, verified angle: one channel in, another out, at the same time; a duplexer; GMRS 467/462 MHz. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.3 LUFS**, LRA 3.3 LU, **true peak −4.2 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. Speech-band voice vs bed: **+21.6 to +26.3 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e32.py` |
| ASR per line (base.en) | All 7 lines match. The only differences are punctuation, "U.S." for "US", and numerals for "fifty", "four sixty-seven" and "four sixty-two". | `asr_words.json` |
| ASR on the **final MP4** | See the ASR detail below the table. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 7 lines match the spoken words, with case, punctuation and numerals normalised. | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 10 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 145–854. Plate: y 306–458 (inside y 280–460), x 112–888 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| Art direction (thumbnail) | See the thumbnail detail below the table. | thumbnail, `qa/boundaries/b00.00.png` |
| First frame and immediate payoff | See the payoff detail below the table. | `qa/boundaries/b00.00–b04.80.png` |
| Hook / proof / payoff timing | Hook 0–4.6 s. Proof (Forest Service range 5–8.3 s; channels and duplexer 8.8–15.4 s; GMRS numbers spoken by 20.8 s, finished by 22.0 s). Payoff 22.5–25.0 s. CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Right-side / bottom controls | See the controls detail below the table. | stills, `src/repeater.mjs` |
| Line of sight in the drawing | Both relay paths (caller → antenna, antenna → friend) clear the ridge profile by at least 0.3 cells. The peak under the tower is the ridge's highest point. The straight path meets the flank where the coral × is drawn. Checked numerically. | `src/repeater.mjs` (`ridgeY`, `XHIT`) |
| Framing | No camera key shows the sheet's left, right, top or bottom edge (checked numerically) | `src/repeater.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**ASR on the final MP4:**
- Raw WER 0.087 for both base.en and whisper-small. The only differences are numerals ("50", "467", "462"), "MeshLine" casing and punctuation.
- **Number-normalised WER is 0.0 for both** (80 reference words).
- The scored take is decoded audio PCM sha256 `2c675a6b…`.

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code. They were compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to five earlier Meshline thumbnails.
- **A "OVER THE / RIDGE" won.** Camera z 1.12: the whole conflict in one view. The straight path ends in a coral × at the ridge, and the lit tower on the peak relays into the far valley.
- **B "IN AND OUT / AT ONCE" lost.** Camera z 1.75 on the tower: a bigger glowing subject, but smaller text (4 words, 10-letter line), and its × sits at the bottom edge beside the signature.
- A wins on immediate legibility, visual tension and spare large text (3 words). B has the stronger single glow.
- Only A was exported.

**Art direction (thumbnail):**
- **One focal point:** the glowing repeater tower on the summit, with its output rings.
- **Tension:** a coral dashed path and × stopped by the ridge, against blue relay lines over the peak.
- **Tonal separation:** near-black sheet, dark ridge with an ink rim line, bright blue tower glow.
- **Depth:** two distant ranges, hatching and drop shadows.
- **Palette:** brand ink, blue, blueSoft and coral only.

**First frame and immediate payoff:**
- Frame 0 is the thumbnail composition (title 104 px, in the caption band). There is no logo intro, no fade and no empty setup.
- The opening shot pays the promise off:
  - The relay clears at 0.35–0.6 s.
  - On "blocks" the straight path draws into the ridge (× at 1.0 s), and the friend shows "no signal".
  - On "repeater", the tower lights (2.2 s).
  - On "hears", the in-path and its ripples climb to the peak (2.95 s).
  - On "talks", the out-path and its rings come down to the friend (3.58 s), who shows "heard ✓" (3.9 s).

**Right-side / bottom controls:**
- Radios, tags and readout text stay left of x ≈ 880. The right radio's body ends at x ≈ 878 at most (frame zero), and at x ≈ 871 during the channels beat.
- The state tag sits left of the radio. The cutaway is x 96–864. The readout plate is x 96–864, with its right column right-aligned at 830.
- The "you" / "friend" labels stay above the readout, and are hidden while the camera visits the tower.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.6 s):** see the payoff detail above.
- **Range (5.1–8.3 s):** the relay switches off, and the caller's rings spread everywhere except the valley hidden behind the ridge. Readout "radio range / US Forest Service, 2006": "line of sight 50+ miles". On "cut", a coral "steep ridge" bar shrinks to "a few miles".
- **Channels (8.8–11.6 s):** "in: one channel" climbs to the peak. On "resends", "out: another" comes down. The friend's state turns from "no signal" to "heard ✓". The readout shows "repeater channels" with the lanes "in / hearing" and "out / talking" busy at the same time.
- **Duplexer (12.1–15.4 s):** the camera rises to the tower and a cutaway opens: one antenna, duplexer (filter) with four cavity cans, transmitter, receiver.
  - "loud output": a thick blue path from the transmitter to the antenna.
  - "deafening": a coral leak toward the receiver is stopped at a filter wall, tagged "≥ 80 dB isolation". A faint incoming signal still reaches the receiver ✓.
  - Footnote: "after a maker's duplexer datasheet".
- **GMRS proof (15.9–22.0 s):** "US GMRS rules" above the tower. "467 MHz in" on the climbing path, then "462 MHz out" on the descending path. The readout lanes become "in · 467 MHz" and "out · 462 MHz", with the header "US GMRS, 47 CFR 95".
- **Payoff (22.5–25.0 s):** voice tokens stream from "you" (still transmitting, rings pulsing) over the peak to "friend" ("heard ✓") while new ones are still leaving.
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Tiny radios:** the hand-helds were enlarged by about 1.3×, and the paths and line of sight were re-checked.
2. **Spike-shaped ridge:** the profile is now asymmetric with uneven bumps. The summit stays the highest point.
3. **Weak cover subject:** candidate A's frame-zero camera moved in (z 1.06 → 1.12), the × was enlarged, and the tower glow strengthened.
4. **Labels under the readout:** during the channels beat, "you" / "friend" sat behind the instrument. The camera was raised (y 19.3 → 19.9), and the labels hide during the tower visit.
5. **Footnote touching boxes:** the cutaway's transmitter/receiver row moved up 24 px.
6. **Misheard line:** whisper-small heard "The peak's repeater" as "The peaks repeat her". The line was rephrased to "The repeater on the peak…", re-timed, and both models now transcribe it cleanly.
7. **Blurred phrase:** "output out of" blurred in ASR, so line 4 became "A filter stops its loud output from deafening its receiver."

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The ridge shadow ignores diffraction. Real signals can bend a little over an edge.
- GMRS is one US example. Other services pair channels differently.
- "≥ 80 dB" is one duplexer model's minimum isolation.
