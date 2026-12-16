# QA: meshline-30s-english40-01.mp4 (batch 2026-12-16-english-40)

**MP4 SHA-256:** `85d5d593d3266f692fab77de5cc3d73b31b5bf1fe90b5fc7ef55cceaadaeac82`

**Thumbnail:** `meshline-30s-english40-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("LOUD IN, / FAINT OUT") plus the signature.
- SHA-256 `bd68a58c2d24353ffc06791dca206c0b84c111ad20ec2f3bb398009d17218a43`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `607566d` (batch 39). No batch-40 folder existed, and earlier outputs are untouched. | `df -h`, `git fetch`, `git status` |
| Topic history | The requested subject (clear in one spot, noisy a few steps away between buildings) is multipath, english-14 (row 16), already requested and replaced three times. Replaced with link asymmetry: why they hear you less than you hear them (same path both ways, ITU-R P.1812-8 / P.341-7; base up to 50 W, 47 CFR 95.1767; family walkie-talkie 2 W, 47 CFR 95.567). | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.2 LUFS**, LRA 2.7 LU, **true peak −4.3 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. Glints sit in the gaps after l1 (4.72 s) and l4 (16.97 s); the third is under the CTA. Cues: generic push-to-talk squelch bursts when each side talks, a short faint hiss on "barely", relay bells, clicks and thunks on the numbers. Speech-band voice vs bed: **+22.4 to +27.1 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e40.py` |
| ASR per line | base.en and whisper-small: all 7 lines match the script except digits ("50"), "U.S." and punctuation. Two lines were re-voiced before this check. Both models heard "a family walkie-talkie, two" as "too", which would change the meaning, so l4 now ends "two watts". whisper-small heard "base" as "bass", so l1 now says "base station". l2 was shortened ("between you is the same both ways") to keep the gaps between lines near 0.48 s. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (79 reference words; case and punctuation ignored, hyphens split, "U.S." → "us", "50"/"2" → words). Scored take: decoded audio PCM sha256 `bc0b4298bf1e4812…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All words in 13 chunks match the spoken script exactly. | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 187–810. Plate: y 306–458 (inside y 280–460), x 155–845 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title in the caption band). It is a close-up of the walkie-talkie user. A large blue pulse is arriving at their radio, blue voice arcs play, and smaller coral pulses head back up the path. There is no logo intro, fade or empty setup. The title clears at 0.3–0.55 s. By 1.3 s the camera has pulled back to the street: the base station's lattice mast on the left, the user on the right, and two dashed lanes between them. The base talks first: big blue pulses shrink a little on the way down, and "loud ✓" appears on "loud" (1.35 s). The user answers on "You" (2.89 s): coral pulses leave much smaller and fade on the way up, the base speaker crackles, and "barely ✗" appears on "barely" (3.65 s). | `qa/boundaries/b00.00–b04.80.png`, `qa/frame0-from-mp4.png` |
| Hook / proof / payoff timing | **Hook** 0–4.7 s. **Path** 5.1–7.5 s: one highlighted path with arrowheads at both ends; "same path, both ways" on "same" (6.26 s); readout source "path: same both ways · ITU-R P.1812-8". **Panel** 7.9–20.8 s: "signal level along the path". The base→you curve draws from 7.95 s and the you→base curve from 8.2 s. They are the same loss curve mirrored, with a "just audible" line. "same loss, both ways" appears with equal-length brackets on "loss" (8.84 s); "loud ✓" / "faint ✗" end tags appear at 9.05 s; rings mark the start points on "power"/"sent" (10.56/10.74 s). Line 4: "up to 50 W" on "fifty" (13.55 s) and "2 W" on "two" (16.07 s); the readout switches to "power sent · US limits" with its CFR sources. Line 5: the coral curve glows on "quiet"; the brackets are boxed on "isn't" (18.29 s); "weaker sender" on "weaker" (19.89 s). **Payoff** 21.3–25.0 s: the scene undims; the user walks closer (21.95–23.6 s) while talking. The coral curve's end rises past "just audible" (about 22.9 s), "faint ✗" turns to "heard ✓", and the readout "two-way link" turns "heard ✓". "two-way range" bracket on "sets" (23.79 s). **CTA** 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The panel, the pulses and the readout bars use one level model: the same loss curve both ways, start levels 14 dB apart (like 50 W vs 2 W), and one "just audible" line. Pulse radius and bar fill are both computed from the arriving level. The power-sent bars show the two watt figures linearly (50 and 2). | `src/oneway.mjs` (`PB`, `PY`, `TH`, `Lf`, `pR`, `fOf`), `research/claims.md` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 0–870 (0 frames over 880). Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | `qa/right_edge_scan.json` |
| Framing | No camera key (12 per candidate, incl. frame zero) or sampled in-between time shows the sheet's edge (checked numerically with the real easing). | `src/oneway.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b29.95.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 30 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-35 to english-39).
- **A "LOUD IN, / FAINT OUT" won.**
  - Camera z 2.4 on the walkie-talkie user. All of it sits left of x 880.
  - One focal point: the figure, with a big blue pulse arriving and smaller coral pulses leaving up the same diagonal path.
  - Tension: the size gap shows the imbalance before a word is read. The title names it in four short words.
- **B "CAN YOU / HEAR ME?" lost.**
  - Close on the base mast. At 160 px the mast, buildings and pulses spread attention over the tile, so there is no single focal point. Some pulses also sit near the right edge.
- A first pass of A (z 1.9) made the figure and pulses too small at 160 px. It was reframed to z 2.4 before the choice.
- A is paid off at once: "The base station comes in loud and clear. You answer; it barely hears you." Only A was exported.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.7 s):** dusk street. A small radio building with a lattice mast and whip on the left; town blocks stepping down toward the user so the path stays clear of them; the user with an unbranded handheld on the right. The pulse lanes alternate direction, because walkie-talkies take turns. Readout "who hears whom": base → you (long blue bar, "loud ✓"), you → base (short coral bar, "faint ✗").
- **Path (5.1–7.5 s):** one highlighted path, arrowheads at both ends.
- **Panel (7.9–20.8 s):** the world dims behind the panel. Mirrored level curves have identical drops (brackets) but different starts, so blue ends above "just audible" and coral below. Readout "power sent · US limits": base station up to 50 W (full bar), walkie-talkie 2 W (short bar).
- **Payoff (21.3–25.0 s):** the user walks toward the base while talking; the coral end rises past the line; "heard ✓"; "two-way range" spans base to user.
- **CTA (25.6–30 s):** veil and push over the street, pulses now going both ways. Then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Topic repeat:** the requested multipath subject was english-14 (fourth request). Replaced; see `research/claims.md`.
2. **ASR mishearings:** "two" was heard as "too" by both models, which flipped the meaning, and "base" was heard as "bass". l4 and l1 were re-worded and re-voiced, and l2 was shortened to keep pacing.
3. **Tag on the pulse lane:** "loud ✓" first sat on the lane where pulses arrive. It moved below the lane, and a tree was removed to make room.
4. **Labels over the panel:** "base station" and "you" overlapped the panel header during the move to the panel. They now fade by 7.4 s.
5. **Tag collision:** "same loss, both ways" overlapped "up to 50 W". It moved into the gap between the curves.
6. **Right-edge scan (3 frames over 880):** single pixels where right-side building outlines met the ground line. The building sides now stop just above the ground line. The scan is now 0 frames.
7. **Frame-zero A too small:** reframed from z 1.9 to z 2.4.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The 50 W (GMRS, transmitter output) and 2 W (FRS, ERP) limits are measured differently; the video states each as the rule does and speaks no ratio. The level curves, the "just audible" line and the distances are illustrative. Real links also differ in antennas, receiver noise and terrain.
