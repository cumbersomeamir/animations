# QA: meshline-30s-english35-01.mp4 (batch 2026-12-11-english-35)

**MP4 SHA-256:** `e2e058501fa063fd9c3389d4665fd55f6114211ad0be1ce284453baa1af82057`

**Thumbnail:** `meshline-30s-english35-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("FIND THE / GAP") plus the signature.
- SHA-256 `c6d2da661614fb87650539080eec6fc4f00630997f1db37caf768f38243ab849`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `05f6722` (batch 34). No batch-35 folder existed, and earlier outputs are untouched. | `df -h`, `pgrep`, `git fetch`, `git status` |
| Topic history | Terrain shielding was never a topic (hills only as a setting in batch 02 and english-32; english-28 was antenna height / Fresnel clearance). Kept, with the new gap / move-sideways angle. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.1 LUFS**, LRA 2.2 LU, **true peak −3.4 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice; the first two glints sit in the gaps after l1 and l4, the third under the CTA. Speech-band voice vs bed: **+21.6 to +28.1 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e35.py` |
| ASR per line | base.en and whisper-small: all 7 lines match. The only differences are punctuation, a lowercase "their" and "MeshLine" casing. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (81 reference words; case and punctuation ignored). Scored take: decoded audio PCM sha256 `9459ef5dc9da…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 7 lines match the spoken words (case, punctuation and hyphens normalised). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 148–849. Plate: y 306–458 (inside y 280–460), x 116–884 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band): the lit strip through the gap, the hatched shadow, your radio with a coral × beside it. No logo intro, fade or empty setup. The title clears at 0.3–0.55 s and the camera pulls back by 1.3 s; the shadow and strip overlays fade (they return when explained) while the friend's ripples keep passing only through the gap. "quiet" lands on "quiet" (1.97 s); you step sideways on "Step sideways" (3.19–4.04 s) and hear your friend on "friend" (4.15 s). | `qa/boundaries/b00.00–b04.40.png` |
| Hook / proof / payoff timing | Hook 0–5.1 s. Build 5.6–16.8 s: straight rays on "straight lines" (6.7 s), rays stop at the hills and the shadow appears on "shadow" (8.9 s); the direct path hits the hill on "blocks" (11.6 s); the gap on "gap" (13.8 s) and the strip on "strip" (15.5 s). Proof 17.3–20.7 s: heard inside the strip (18.2 s), "gone" after stepping out (20.1 s). Payoff 21.2–25.0 s: you move until the line passes the gap, "gap lined up ✓" (23.95 s), heard (24.4 s). CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Geometry | Shadows and the strip are computed from straight lines past the drawn hill outlines; each of your four positions is checked at load (behind left hill: blocked; in the strip: clear; behind right hill: blocked; lined up: clear). | `src/gap.mjs` (`clearAt`) |
| Right-side / bottom controls | Vital content stays left of x ≈ 880: bright-pixel check between the captions and the readout at 4.4, 9.2, 11.8, 16.4, 18.6, 20.5, 22.0 and 24.4 s gives content x 82–873. Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | stills, `src/gap.mjs` |
| Framing | No camera key (16, incl. both frame-zero candidates) shows the sheet's left, right, top or bottom edge (checked numerically) | `src/gap.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 27 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails.
- **B "FIND THE / GAP" won.** Camera z 1.5 on the gap: one bright focal point (the lit strip through the dark hills), immediate tension (your radio crossed out in the shadow right beside it), and larger text (3 words; the long line is 8 characters).
- **A "BLOCKED BY / A HILL?" lost.** Camera z 1.25 on the left hill: the coral hill outline and crossed-out path read as a thin-line diagram at 160 px, the radio is small, and the 10-character line forces smaller text.
- B is paid off in the hook (stepping sideways brings the friend back, 4.15 s) and explained in l4–l6. Only B was exported.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–5.1 s):** wide map: the friend's radio beyond two hills with contour rings, a gap between them; ripples from the friend pass only through the gap. You, behind the left hill, are quiet (coral ×, "quiet"); a dotted trail shows you step sideways into line with the gap; the speaker plays ("friend ✓").
- **Straight lines (5.6–9.4 s):** 13 straight rays grow from the friend's antenna; those meeting a hill stop with a coral dot, the four that pass through the gap carry on. You step back behind the hill. The hatched "radio shadow" appears behind both hills. Readout "straight lines: Garmin FRS guide"; "behind a hill", "not heard: path blocked".
- **Terrain shielding (9.9–13.1 s):** close-up: the direct path from the friend's antenna to yours meets the hill ("direct path blocked", ×), the hill is outlined coral, tag "terrain shielding". Readout "terrain shielding: NTIA Report 86-200".
- **Gap (13.6–16.8 s):** a dashed bracket marks the gap ("gap"); the strip fills between the two straight lines grazing the hill edges ("strip of signal"). Readout "shadow loss = obstruction in the path: ATIS".
- **Proof (17.3–20.7 s):** you walk into the strip; the direct path passes the gap and the speaker plays ("heard ✓"; "in line with the gap"). You step out to the right; the path meets the other hill, outlined coral ("gone").
- **Payoff (21.2–25.0 s):** "blocked" on the right hill; you move left until the line passes through the gap ("gap lined up ✓", "heard ✓").
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Narration too long for the gaps** (0.38 s between lines): l1, l2 and l5 shortened; gaps now 0.53 s.
2. **Friend cut by the frame top in the covers:** the friend fades in after frame zero (it sits under the title in both candidates).
3. **Friend hidden behind the captions in l4 and l6:** those cameras were lowered (z 1.12 → 1.06, z 1.18 → 1.06) so the friend stays visible, which the payoff ("lines up with your friend") needs.
4. **Right-edge labels:** the "shadow" tag and the right "hill" label/peak reached x ≈ 900–990 in the l3 close-up and wide shots; the tag moved left and hides in the close-up, and the peak moved left (now x ≤ 873).
5. **"terrain shielding" tag over the hill label:** moved below the hill.
6. **Stray × at 25.5 s:** the speaker showed "muted" when the friend stopped talking at the CTA; it now goes idle.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- Shadows are drawn with straight-line geometry; real shadows have soft edges and can still carry weaker diffracted or reflected signal. Map, distances and gap width are illustrative.
