# QA: meshline-30s-english41-01.mp4 (batch 2026-12-18-english-41)

**MP4 SHA-256:** `62584c46353b3757edca0f7cb7fb635cf6f908ed5d4029abf34e36753cc85a74`

**Thumbnail:** `meshline-30s-english41-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("FULL, / YET DEAD?") plus the signature.
- SHA-256 `74aec7f9df116679ed44a07d17bee35fca335a3920ede7eb88ab39dfa21e4169`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `3f7fc94` (batch 40). No batch-41 folder existed, and earlier outputs are untouched. | `df -h`, `git status` |
| Topic history | The requested subject (cold battery sag) has no earlier episode. The closest is english-24 (weak signal drains the battery: airtime/transmit power), a different mechanism. Kept. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.2 LUFS**, LRA 3.1 LU, **true peak −4.2 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. Glints sit in the gaps after l1 (4.08 s) and l4 (16.73 s); the third is under the CTA. Cues: generic push-to-talk squelch bursts when the radio talks, short fizzes when it cuts out, clicks, thunks on the two resistance values, a soft landing tone on "charge", relay bells on "work". Speech-band voice vs bed: **+21.7 to +26.6 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e41.py` |
| ASR per line | base.en and whisper-small: all 7 lines match the script except digits ("minus 20") and punctuation. The first script ran about 3 s long; it was trimmed to 64 words before voicing, which gives 0.372 s gaps between lines. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (72 reference words; case and punctuation ignored, hyphens split, "20" → "twenty", "its"/"it's" treated as one homophone). Scored take: decoded audio PCM sha256 `e334e4665916c12c…`. One defect fixed first (see below): a click cue sat exactly on "indoors". | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All words in 13 chunks match the spoken script exactly. | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 174–825. Plate: y 306–458 (inside y 280–460), x 141–859 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title in the caption band). It is a close-up of a frosted AA cell at −20 °C: four full blue charge segments, a wide coral resistor zigzag in its current path, slowed ion dots, and current dots on the wire. There is no logo intro, fade or empty setup. The title clears at 0.3–0.55 s. By 1.3 s the camera has pulled back to the whole circuit: cell, thermometer, an unbranded walkie-talkie, and a voltage gauge with a dashed "radio needs" line. The thermometer swings to +20 °C indoors, "full ✓" appears on "indoors" (0.67 s), then back to −20 °C on "In the cold". The radio talks (2.55 s, TX): the gauge drops below the line, the screen shows ✗, "cut out ✗" appears (2.83 s). | `qa/boundaries/b00.00–b04.30.png`, `qa/frame0-from-mp4.png` |
| Hook / proof / payoff timing | **Hook** 0–4.3 s. **Inside the cell** 4.6–8.0 s (zoom): the thermometer replays the cooling from +20 to −20 °C; the ion dots slow down; the zigzag widens; "ions slow down" on "slows", then "internal resistance ↑" on "internal" (6.25 s). The readout's "voltage on talk" row turns from "enough ✓" to "too low ✗" as it cools. **Current** 8.4–12.2 s: the radio talks on "Talking" (8.36 s), current dots speed up, "more current" appears on "more" (8.82 s), and the readout switches to "radio current (max)": receive "< 85 mA", transmit "< 210 mA" (3M PELTOR LiteCom datasheet). On "drops" (10.58 s) a bracket marks the drop with "drop = current × resistance"; on "voltage" (11.40 s) the radio cuts out and "too low ✗" appears. **Resistance** 12.6–16.7 s (zoom): a grey dashed zigzag shows the warm resistor next to the cold one; "20 °C: ≈0.16 Ω" on "twenty" (13.96 s), "−20 °C: ≈0.4 Ω" just after, "more than 2×" on "doubles" (16.06 s). The readout shows "fresh AA resistance" with fig. 11 values. **Payoff** 17.2–25.0 s: the radio talks on "sags" (17.41 s), the gauge falls below "radio needs" ("below what it needs ✗"), and it cuts out on "needs" (18.81 s). "charge still there ✓" on "charge" (19.97 s); the readout's charge row stays "full ✓". On "pocket" (22.57 s) a stitched inner pocket and a soft warm glow surround the cell; the thermometer climbs back to +20 °C, "warm again ✓" on "Warm" (23.51 s), the radio talks and "works again ✓" appears on "work" (24.29 s), the gauge staying above the line. **CTA** 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The gauge, the readout bars, the ion speed and the resistor width all use one model: R(T) from fig. 11 readings, current 85/210/0 mA by radio state, voltage = 1 − I·R/120 on an illustrative scale. | `src/cold.mjs` (`Rof`, `current`, `volt`, `vTalk`), `research/claims.md` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 0–871 (0 frames over 880). In the cell close-ups the radio is dimmed and the gauge is hidden whenever the radio's right edge would pass x 872. Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | `qa/right_edge_scan.json` |
| Framing | No camera key (16 per candidate, incl. frame zero) or sampled in-between time shows the sheet's edge (checked numerically with the real easing). | `src/cold.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b29.95.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 30 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-36 to english-40).
- **B "FULL, / YET DEAD?" won.**
  - Camera z 2.1, centred on the cell. Only a dimmed sliver of the radio shows at the right edge.
  - One focal point: the big frosted cell, with a full charge indicator against a wide coral resistor.
  - Tension: a paradox (full, yet not working) in four short words. The first line then explains it.
- **A "TOO COLD / TO TALK?" lost.**
  - Camera z 1.5 on the whole circuit. At 160 px the cell, the radio's ✗ and the coral gauge are small and split attention, so there is no single focal point.
- A first pass of B (camera x 6.2) left the cell off-centre with a cut-off radio body. It was re-centred (x 5.6) before the final choice.
- B is paid off at once: "Full battery indoors. In the cold, it can cut out as you talk." Only B was exported.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.3 s):** dark Transit-Map grid with light snow while cold. Upright AA cell (+ nub, label band with four charge segments, ion dots, coral zigzag for internal resistance, frost on the casing), a thermometer, an unbranded walkie-talkie (RX/TX screen, push-to-talk, voice arcs) and wires with moving current dots. Gauge "voltage" with a dashed "radio needs" line. Readout "battery check · <live °C>": charge "full ✓", voltage on talk "enough ✓" / "too low ✗".
- **Inside the cell, current, resistance:** see the timing row.
- **Payoff (17.2–25.0 s):** below the line, cut out; the charge is still there; inner pocket, warm again, works again.
- **CTA (25.6–30 s):** veil and slow push over the circuit. Then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Script too long:** the first draft ran about 3 s over (negative gaps). It was trimmed to 64 words before voicing.
2. **Caption anchor:** "The charge isn't lost." first anchored on "The", which matched "the radio" earlier in the line. It now anchors on "charge".
3. **Header overlap in the readout:** long source names ran into the left header ("battery check · −20 °C", "fresh AA · internal resistance"). They were shortened ("Energizer Alkaline Handbook", "…, fig. 11"; header "fresh AA resistance").
4. **Hidden tag:** "ions slow down" sat under the readout plate in the close-up. It moved above the cell, before "internal resistance ↑".
5. **Gauge under the readout in close-ups:** at z 1.75 the gauge ran behind the plate and past the right edge. It now hides, and the radio dims, whenever the radio's right edge would pass x 872. The wide shots were re-centred (x 8.05, z 1.25).
6. **Tags over the bottom wire:** "too low ✗" and "below what it needs ✗" moved under the radio.
7. **Right-edge scan (19, then 3 frames over 880):** first the wire end stacked on the dimmed radio outline (166–171 luminance at x ≈ 1016, 0.23–0.8 s). The wires now stop just short of the radio. Then a snowflake passing behind the dimmed radio's knob (3 frames at 15.8 s). The radio now dims further in close-ups and the flakes are slightly fainter. The scan is now 0 frames.
8. **"indoors" heard as "endures" (base.en, final mix only):** a click cue sat exactly on the word. The click and a sweep moved into the pause after it (1.5 s / 1.72 s). Both models now transcribe the line correctly.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The gauge amplifies the voltage drop (scale factor 120) so it is visible; the "radio needs" line is illustrative. Real cutoff voltages differ by device and are not stated. The resistance values are approximate readings from Energizer's fig. 11 for a fresh AA alkaline cell. Warming time is compressed (the handbook says "several hours" for a cold flashlight).
