# QA: meshline-30s-english36-01.mp4 (batch 2026-12-12-english-36)

**MP4 SHA-256:** `9b5e78729c8e0f5917bcf2b09d03eb170e5e8e9a8b23917ee7d08b0dee9ae988`

**Thumbnail:** `meshline-30s-english36-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("BREAKING / UP?") plus the signature.
- SHA-256 `85155c25a388def61e272c7f35df2ea371c39d3e85f6ff347f486bdd57360c95`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `cecfb09` (batch 35). No batch-36 folder existed, and earlier outputs are untouched. | `df -h`, `pgrep`, `git fetch`, `git status` |
| Topic history | The requested subject (direct and reflected signals cancel as you cross a room) repeats english-14 (multipath dead spots) and was already rejected once in english-27. Replaced with microwave-oven leakage on the 2.4 GHz band, with a walk-away experiment. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.2 LUFS**, LRA 3.1 LU, **true peak −3.7 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. The first two glints sit in the gaps after l1 (4.55 s) and l4 (15.35 s); the third is under the CTA. Speech-band voice vs bed: **+20.7 to +25.5 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e36.py` |
| ASR per line | base.en and whisper-small: all 7 lines match. The only differences are punctuation, numeral formatting ("2 .45" / "2.45 GHz", "10") and "MeshLine" casing. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (79 reference words; case and punctuation ignored; spoken numbers = numerals). Scored take: decoded audio PCM sha256 `4eada2ab78bf24d6…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 7 lines match the spoken words (case, punctuation and hyphens normalised; "two point four five gigahertz" captioned "2.45 GHz"). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 194–805. Plate: y 306–458 (inside y 280–460), x 160–840 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band): the running oven (timer 0:25), your phone beside it, and its speaker breaking up in coral static. No logo intro, fade or empty setup. The title clears at 0.3–0.55 s and the camera pulls back by 1.3 s. "oven on" appears on "on" (0.87 s) and "breaking up" on "breaks" (1.97 s). You walk to 10× on "Walk away" (2.93–3.85 s), and it plays ("clear ✓") on "clear" (3.91 s). | `qa/boundaries/b00.00–b04.10.png` |
| Hook / proof / payoff timing | Hook 0–4.4 s. Build 5.0–15.2 s: the route to "oven 2.45" on "microwaves" (5.8–7.1 s); Bluetooth dots and Wi-Fi arcs on "Bluetooth" / "Wi-Fi" (9.4–9.8 s), "same band" (10.8 s); close-up "metal walls" (12.5 s), "tiny leak" (14.1 s). Proof 15.8–20.4 s: back to 1× on "Up close", "drowned out" on "drown" (16.9 s); walk to 10× on "Ten times" (18.3–19.25 s); "≈ 1/100" and "clear ✓" on "hundredth" (19.7 s). Payoff 21.0–25.0 s: "breaks up" (21.5 s), "stepped away ✓" (23.0 s), the timer hits 0:00 on "stops" (24.33 s) and you walk back close, still clear. CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The readout is computed from the drawn state. The leak is 1/d² from your position (0 when the oven is off), compared with the friend's fixed mark. "breaking up" is shown exactly when the leak is above the friend's level, and the speaker, link line and tags use the same test. | `src/oven.mjs` (`leakAt`, `choppy`) |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 7–874. The left-most pixels are the oven outline (x ≈ 38 steady; x 7 briefly during the 0.8–1.1 s zoom-out). Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | decoded MP4 frames, `src/oven.mjs` |
| Framing | No camera key (14 per candidate, incl. frame zero) or sampled in-between time (0–30 s every 10 ms) shows the sheet's edge (checked numerically with the real easing). | `src/oven.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 27 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-31 to english-35).
- **B "BREAKING / UP?" won.**
  - Camera z 2.4 on the oven and your phone.
  - One focal point: the glowing oven with the speaker's coral static right beside it.
  - Immediate, relatable tension.
  - Two short words in the largest text of the grid.
- **A "SAME BAND / AS THE OVEN" lost.**
  - The 11-character line shrinks the text.
  - The coral second line competes with the oven.
  - At z 2.1, the "1×" station and the cut-off "distance" label add clutter.
- B is paid off in the hook (walking away clears the voice at 3.9 s) and explained in l2–l6. Only B was exported.
- A first pass at z 1.45/1.65 left the oven and phone too small at 160 px; both candidates were re-framed closer before the choice.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.4 s):**
  - Kitchen counter with an unbranded microwave: window glow, turntable and a timer counting down. Your phone and its speaker are beside it.
  - Coral leak rings spread from the oven. The friend's phone is at the bottom with blue ripples, linked to you by a blue line that breaks into dashes while the voice breaks up.
  - You walk the line from "1×" to "10×" and the voice clears.
- **Band (5.0–11.6 s):**
  - The camera rises to a "2.4 GHz band" line. A dashed coral route runs from the oven to a hump at 2.45 ("oven 2.45").
  - Blue Bluetooth dots fill the whole line and three Wi-Fi arcs sit under it ("same band").
- **Oven close-up (12.2–15.2 s):** the outline lights up ("metal walls"). A dashed coral zigzag bounces inside the window. Small arcs escape at the door seam ("tiny leak"). Readout "leak ≤ 5 mW/cm² at 5 cm: 21 CFR 1030.10".
- **Proof (15.8–20.4 s):**
  - At 1× the coral leak bar runs past the blue friend mark ("1× (close)", "breaking up", "drowned out").
  - Walking to 10×, the readout counts 1/4 … 1/100, the bar drops below the friend mark, "≈ 1/100 of the leak", "clear ✓".
- **Payoff (21.0–25.0 s):**
  - Back at 1× it breaks up. Stepping to 7× clears it (1/49).
  - The timer reaches 0:00, the window goes dark and the rings stop ("oven stopped", readout "oven off"). Walking back close stays clear.
- **CTA (25.6–30 s):** veil and push, then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Narration too long:** the first draft (79 words, 25.1 s of speech) left negative gaps. l1, l3, l4 and l6 were shortened (73 words); gaps are now 0.61 s.
2. **Covers too small at 160 px:** the oven and phone were re-framed closer (z 2.1 / 2.4).
3. **Edge cuts in the zoom-out (0.8 s):** the friend and the "distance" label showed beyond x 880 while the camera moved. They now fade in after it settles (0.95–1.35 s).
4. **Band label under the caption (5.3 s):** the band fades in after the camera arrives (5.45–5.8 s).
5. **Right-edge tag at 10×:** "clear ✓" reached x ≈ 932. Tags now stay left of world x 12.9 (≤ 874 px).
6. **Transitional edge cuts (12.0 s, 15.7 s):** your phone and the band slid past x 880 as the camera zoomed to and from the oven. They now fade out before the zoom and back in after it.
7. **Oven 26 px from the left edge:** the oven moved 0.3 units inward and the walk unit shrank from 0.9 to 0.87, so 10× still lands at the same place.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- Leak levels, the friend's level and distances are an illustrative model (inverse square, matching FDA's 2 in → 20 in ≈ 1/100). Real interference depends on the oven, the devices and their channels.
