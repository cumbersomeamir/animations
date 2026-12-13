# QA: meshline-30s-english37-01.mp4 (batch 2026-12-13-english-37)

**MP4 SHA-256:** `ef14a95b621115e767586c4b1e482684b74ffabdd31e95064296a6f9870a64e4`

**Thumbnail:** `meshline-30s-english37-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("SKY / BOUNCE") plus the signature.
- SHA-256 `0b7614f4fb10f4470a0e4236366b8ab2b72a124adf1cc197d30493053ab693db`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `46195d7` (batch 36). No batch-37 folder existed, and earlier outputs are untouched. | `df -h`, `git fetch`, `git status` |
| Topic history | The requested subject (a signal reaching a street around a corner by diffraction) repeats english-28 (row 30, diffraction at an edge / Fresnel zone) and was already replaced once in english-29. Replaced with sky-wave propagation: why a faraway AM station comes in after dark. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.3 LUFS**, LRA 2.7 LU, **true peak −4.3 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. Glints sit in the gaps after l1 (4.32 s) and l4 (15.6 s); the third is under the CTA. Speech-band voice vs bed: **+20.4 to +24.7 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e37.py` |
| ASR per line | base.en and whisper-small: all 7 lines match. The only differences are punctuation, "far away" / "faraway", "D-layer" / "D -layer" / "D layer" and "MeshLine" casing. Two words were re-voiced before this check: "A.M." was misheard ("EM"), so the script says "AM"; "the D layer" alone was misheard ("delayer"), so l3 ends "…low in the ionosphere, by the D layer". | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (69 reference words; case and punctuation ignored; "far away" = "faraway", "D-layer" = "D layer"). Scored take: decoded audio PCM sha256 `4ce97f60b93fd7f3…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 69 words in 12 chunks match the spoken script (case and punctuation normalised). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 12 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 176–822. Plate: y 306–458 (inside y 280–460), x 144–856 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band) at night: the AM station's mast at left, a bright sky wave rising to a glowing bounce point on the ionosphere and coming down at your radio far away, its speaker playing. No logo intro, fade or empty setup. The title clears at 0.3–0.55 s and the camera pulls back by 1.3 s. "far station ✓" appears on "plays" (1.75 s). Sunrise (2.55–3.15 s): the coral D layer forms, the rays stop in it and the speaker turns to static; "gone" on "gone" (3.51 s). | `qa/boundaries/b00.00–b04.40.png`, `qa/frame0-from-mp4.png` |
| Hook / proof / payoff timing | Hook 0–4.05 s. Day 4.6–7.3 s: the ground wave ripples hug the ground from the mast's foot and die out before your radio ("ground wave" on "hug" 6.33 s, "too far" on "ground" 6.73 s). Close-up 7.9–12.0 s: rays heading up stop in the D layer with a fizz ("absorbed" on "absorbed" 8.94 s). Sunset 12.6–15.3 s: the sun sets, "sunset", the D layer fades ("D layer fades" on "fades" 14.06 s), the readout goes "faded (night)". Proof 15.9–20.4 s: the rays bounce off the ionosphere ("bounce" 16.32 s, glow), land at your radio ("heard ✓" on "landing" 18.5 s), the ruler shows "hundreds of miles" (18.8 s). Payoff 20.96–25.0 s: an AM dial (535–1705 kHz) appears, the needle sweeps from "scan" (21.56 s) and four faraway stations light up; "faraway station ✓" on "stations" (24.14 s). CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The readout is computed from the drawn state: the D-layer bar is the same day value that draws the coral band, and "far station" is "heard ✓ (sky wave)" exactly when the band is mostly gone (day < 0.5), the same test the rays, the speaker (voice vs static) and the radio's screen use. | `src/sky.mjs` (`dayK`, `heard`) |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 7–871 (0 frames over 880). The left-most pixels are the mast and its label. Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | `qa/right_edge_scan.json` |
| Framing | No camera key (16 per candidate, incl. frame zero) or sampled in-between time (0–30 s every 10 ms) shows the sheet's edge (checked numerically with the real easing). | `src/sky.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b29.95.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 29 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-32 to english-36).
- **B "SKY / BOUNCE" won.**
  - Camera z 1.2 on the whole night path.
  - One focal point: the glowing bounce point at the top of a bright V from the mast to your radio.
  - Tension: the signal visibly leaves the ground and comes back far away.
  - Two short words in the largest text of the grid, and a night-blue tile that stands apart from its neighbours.
- **A "SILENT / AT NOON?" lost.**
  - The daytime scene is dim at 160 px: the radio, its static and the coral band read as small details with no single focal point.
- B is paid off in the hook ("After dark, a faraway station plays") and explained in l2–l5. Only B was exported.
- A first pass of B ("BOUNCED / OFF THE SKY", z 1.08) shrank the 11-character line and drew the V too thin. It was re-worded, re-framed closer and given a bounce glow before the choice.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.05 s):** night sky with stars and the moon; a lattice mast ("AM station") at left, your radio ("you") far right on a gently curved ground; a dashed ruler between them. Three sky rays bounce off the blue ionosphere band; the key ray lands at your radio. At sunrise the sun rises at left, the coral D layer forms and the rays stop in it.
- **Day (4.6–12.0 s):** blue ripples spread from the mast's foot and fade before your radio. Close-up on the mast: rays stop in the D band with coral fizz ("absorbed"); readout "absorbing (day)", "not heard".
- **Sunset (12.6–15.3 s):** the sun sets, the D band fades out, the rays reach the ionosphere again.
- **Proof (15.9–20.4 s):** "bounce" with a glow at the reflection point, "heard ✓", "hundreds of miles". Readout "faded (night)", "heard ✓ (sky wave)".
- **Payoff (20.96–25.0 s):** AM dial strip 535–1705 kHz; the needle sweeps and four station dots light up; "faraway station ✓".
- **CTA (25.6–30 s):** veil and push, then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Narration too long:** the first script left almost no gaps (0.02 s). It was trimmed to 61 words before the CTA; gaps are now 0.54 s.
2. **ASR mishearings:** "A.M." and "the D layer" were re-worded and re-voiced (see the ASR row).
3. **Scene too high, empty lower half:** the ground was lowered 3 units and the layers raised, so the sky path fills y ≈ 480–1140.
4. **Ionosphere label under the caption and off the left edge:** it now fades out in the close-up and at frame zero, and while the sun rises or sets across it.
5. **Transitional edge cuts (7.8–8.3 s, 12.4–12.6 s):** your radio slid past x 880 while the camera zoomed to and from the mast. It now fades out before the zoom (7.4–7.7 s) and back in after it (12.6–12.95 s). The full-frame scan went from 15 + 5 frames over 880 to 0.
6. **Ground line too bright at the right edge:** the curved ground stroke spans the whole width, so it is drawn at 50 % ink to stay under the scan threshold.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- Heights, distances, curvature and ray angles are schematic. The D layer's evening fade is drawn as one smooth change; real reception also depends on frequency, power, season, solar activity and the station's licensed nighttime operation.
