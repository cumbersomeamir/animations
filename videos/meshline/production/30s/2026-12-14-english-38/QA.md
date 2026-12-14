# QA: meshline-30s-english38-01.mp4 (batch 2026-12-14-english-38)

**MP4 SHA-256:** `6b40936e6b9f82b55d785e0d1d6003059ba8832b9ea7dae6a721e6948d9b4d0a`

**Thumbnail:** `meshline-30s-english38-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("RAIN / FADE") plus the signature.
- SHA-256 `280b9b2551eac94d6e26a79e3674ef58b3ce9839f920d619b2952c57ec646bce`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `4189b09` (batch 37). No batch-38 folder existed, and earlier outputs are untouched. | `df -h`, `git fetch`, `git status` |
| Topic history | The requested subject (holding a radio higher to clear an obstruction) repeats english-28 (row 30, raising an antenna clears the Fresnel zone); terrain was also handled in rows 34 and 37. Replaced with rain attenuation versus frequency: why a downpour fades a 12 GHz satellite dish but barely touches 2.4 GHz nearby radio. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.4 LUFS**, LRA 2.9 LU, **true peak −4.2 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice, plus a new synthesised rain bed (band-passed noise and sparse droplet ticks) in the hook and under l6. Glints sit in the gaps after l1 (5.45 s) and l4 (18.2 s); the third is under the CTA. Speech-band voice vs bed: **+21.5 to +26.2 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e38.py` |
| ASR per line | base.en and whisper-small: all 7 lines match the script. The only differences are punctuation, numerals ("12 GHz", "2.5 cm", "200") and "Bluetooth" without the possessive in base.en. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (70 reference words; case, punctuation and possessive 's ignored; numerals and units read as the spoken words). Scored take: decoded audio PCM sha256 `c7074da4feb35870…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 70 words in 10 chunks match the spoken script (case and punctuation normalised; captions use the numerals "12 GHz", "2.5", "2.4 GHz", "200"). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 10 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 160–837. Plate: y 306–458 (inside y 280–460), x 128–872 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title in the caption band) in a downpour: a house with a satellite dish, a coral satellite beam coming down through the rain and visibly fading, "satellite dish" label. No logo intro, fade or empty setup. The title clears at 0.3–0.55 s and the camera pulls back by 1.3 s to show the satellite, cloud, dish and two nearby phones linked by a steady blue arc. "fading" on "fade" (0.99 s); "clear ✓" on "barely" (4.03 s). | `qa/boundaries/b00.00–b05.40.png`, `qa/frame0-from-mp4.png` |
| Hook / proof / payoff timing | Hook 0–5.3 s. Lab 6.0–8.8 s: a panel "inside 3 km of downpour (50 mm/h)" shows a coral 12 GHz wave shrinking through the rain and a blue 2.4 GHz wave passing almost unchanged ("rain absorbs + scatters" on "soaks" 5.87 s, "higher frequency, more loss" on "most" 7.19 s). Wavelengths 9.07–18.0 s: lane labels "12 GHz · satellite TV" and "2.4 GHz · Bluetooth"; "2.5 cm" bracket on "2.5" (11.69 s); "12.5 cm" bracket with five short-wave ticks and "5× longer" on "five" (16.74 s). Proof 18.4–22.2 s: exit values "−6.6 dB" / "−0.02 dB" and "over 200× more loss per km" on "200" (20.81 s). Payoff 22.5–25.0 s: back to the street, the phones' link stays clear, "100 m of downpour: < 0.001 dB ✓" on "short" (23.85 s). CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The drawn wave amplitudes come from the same computed 3 km losses as the exit tags (0.469 = −6.57 dB, 0.997 = −0.024 dB), and the loss-per-km bars use the same values as the readout rows (2.19 vs 0.0079 dB/km, P.838-3, circular polarisation). | `src/rain.mjs` (`FS`, `FL`), `research/claims.md` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 64–866 (0 frames over 880). Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | `qa/right_edge_scan.json` |
| Framing | No camera key (16 per candidate, incl. frame zero) or sampled in-between time (0–30 s every 10 ms) shows the sheet's edge (checked numerically with the real easing). | `src/rain.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b29.95.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 29 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-33 to english-37).
- **A "RAIN / FADE" won.**
  - Camera z 1.9 on the house and dish.
  - One focal point: the coral beam fading as it comes down through the downpour onto the dish.
  - Tension: the signal visibly breaks up before it arrives.
  - Two short words in the largest text of the grid; the coral title stands apart from its neighbours.
- **B "STILL / CLEAR" lost.**
  - The two phones and their blue arc read cleanly but carry no tension at 160 px; the answer is given before the question.
- A is paid off in the hook ("A downpour can fade a satellite dish") and explained in l2–l5. Only A was exported.
- A first pass of both candidates at z 1.5 left the dish and phones too small at 160 px; both were reframed at z 1.9 before the choice.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–5.3 s):** dark storm sheet, a cloud bank with rain streaks, a satellite above the cloud, its coral dashed beam fading below the cloud base onto a house's dish ("fading"). At left, two phones on the ground linked by a steady blue arc ("clear ✓"). Readout "in the downpour": "satellite dish" (fluctuating coral bar, "fading") and "nearby phones" (full blue bar, "clear ✓").
- **Lab (6.0–22.2 s):** the street dims behind a panel. Coral 12 GHz and blue 2.4 GHz waves cross the downpour box; the short wave shrinks to about half its height, the long one is unchanged. Brackets show 2.5 cm and 12.5 cm (true 5:1). Readout "loss per km · 50 mm/h": 12 GHz ≈ 2.2 dB/km, 2.4 GHz ≈ 0.008 dB/km.
- **Payoff (22.5–25.0 s):** back to the street; the dish still fades, the phones' link stays clear; "100 m of downpour: < 0.001 dB ✓".
- **CTA (25.6–30 s):** veil and push, then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Narration too long:** the first script (68 words before the CTA) left 0.04 s gaps. It was trimmed to 62 words; gaps are now 0.38 s.
2. **"Short waves" ambiguity:** it could be heard as shortwave radio, so the script says "high frequencies" and "satellite waves".
3. **Wavelength labels vs narration:** the lab first showed 2.4 / 12.3 cm (band edges). It now shows the nominal 2.5 / 12.5 cm that the narration speaks, and every loss value was recomputed at the nominal 12 and 2.4 GHz.
4. **Satellite under the caption:** the scene was moved down one unit and the hook camera set to z 1.1–1.12, so the satellite clears the caption plate.
5. **Lab label collisions:** the short bracket was moved off the lane label, the middle tags below the long lane, and two readout source strings were shortened so they no longer overlap the header.
6. **Right-edge scan (291, then 18, then 0 frames over 880):** the house and labels slid past x 880 during the first lab zoom (z 1.2), and single pixels of the ground line and rain reached the threshold. The storm foreground now dims while the lab is shown, the ground line is drawn at 40 % ink, and the lab camera is z 1.1–1.12 with the panel and exit tags pulled left (coral wave chroma near the edge was the last 18 frames).
7. **Mix:** two glints sat inside speech and were moved into gaps; the borrowed squelch hiss cue was replaced by a new synthesised rain bed.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The street scene and the 3 km lab box are schematic. Real rain fade depends on rain rate, path length through rain, elevation angle, polarisation, climate and dish size; the episode states only the per-km ratio and a 100 m example, both computed from ITU-R P.838-3.
