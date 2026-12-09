# QA: meshline-30s-english34-01.mp4 (batch 2026-12-09-english-34)

**MP4 SHA-256:** `3f78e8eb37ca03892de0aa527fa49dc231612bb22b60ed5c93ed9a4dfc79cf76`

**Thumbnail:** `meshline-30s-english34-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("HEARD / NOTHING?") plus the signature.
- SHA-256 `0636c74b52399f4d334e0d74f08e7495c293e66eff60a17da310647498c25d7d`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `fed23e9` (batch 33). No batch-34 folder existed, and earlier outputs are untouched. | `df -h`, `git fetch`, `git status` |
| Topic history | Squelch threshold never covered (only a push-to-talk SFX in batch 02). Kept as requested; distinct from english-30 (receive bandwidth vs noise) and english-25 (coding gain). | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.2 LUFS**, LRA 2.5 LU, **true peak −4.3 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice; the first two glints sit in the gaps after l1 and l4, the third under the CTA. A quiet synthetic hiss (22.1–24.05 s) plays only while the on-screen squelch is open. Speech-band voice vs bed: **+20.4 to +28.2 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e34.py` |
| ASR per line | base.en and whisper-small: all 7 lines match. The only differences are punctuation, a lowercase "but" and "MeshLine" casing. | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (85 reference words; case and punctuation ignored). Scored take: decoded audio PCM sha256 `98b5ce839e5e…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 7 lines match the spoken words (case, punctuation and hyphens normalised). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 147–852. Plate: y 306–458 (inside y 280–460), x 114–886 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band): your radio, a coral × on its speaker, the faint call's token on the route. No logo intro, fade or empty setup. The title clears at 0.35–0.6 s while the camera pulls back; the meter fades in by 1.1 s and the callers by 1.35 s; the faint call reaches the radio at 1.55 s, its bar stops under the squelch line ("call arrives") and "no sound" lands on "no sound" (2.67 s). | `qa/boundaries/b00.00–b03.70.png` |
| Hook / proof / payoff timing | Hook 0–4.0 s. Build 4.6–16.7 s (threshold: the strong call crosses on "cross" 8.17 s; hiss muted 10.1–12.7 s; "too high" 13.7 s, faint call held back on "vanish" 15.2 s). Proof 17.3–20.7 s: line lowered, the same faint call opens the speaker on "breaks" (19.86 s). Payoff 21.3–25.0 s: down until hiss (22.45 s), up until it stops (24.31 s). CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880: bright-pixel check between the captions and the readout at 8.3, 12.2, 15.4, 20.0, 22.6 and 24.6 s gives content x 93–854. Readout x 96–864 (right column right-aligned). The footer clears all content. | stills, `src/squelch.mjs` |
| Framing | No camera key (16, incl. both frame-zero candidates) shows the sheet's left, right, top or bottom edge (checked numerically) | `src/squelch.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 26 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails.
- **B "HEARD / NOTHING?" won.** Camera z 2.2 on your radio: one big focal point (radio with a crossed-out speaker), immediate tension (a call is arriving and nothing is heard), and larger text (2 words; the long line is 8 letters).
- **A "SILENCED BY / SQUELCH" lost.** Camera z 1.35 on the radio and the meter: it explains more (the faint bar under a lit squelch line), but the radio and meter are small at 160 px and the 11-character line forces smaller text.
- B's question is paid off in the opening shot ("and still make no sound", 2.67 s), and the meter that explains it appears by 1.1 s. Only B was exported.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.0 s):** pull back to the map: you, a near friend and a far friend, a signal-strength meter with a dashed squelch line. The far friend's faint call rides its dashed route; its coral bar rises and stops under the line ("call arrives"); the speaker keeps its × ("no sound"). Readout appears with the build.
- **Threshold (4.6–9.4 s):** "squelch" knob lands on the line ("muted" on "muted"). The near friend talks; the strong blue bar rises through the line on "cross" and the speaker opens ("heard ✓"; readout "speaker: near friend ✓"). Readout header "squelch defined: ATIS / NTIA".
- **Hiss (10.1–12.7 s):** close-up on radio and meter; a grey hiss level sits under the line ("hiss: muted ✓"; readout "speaker: silence").
- **Too high (13.3–16.7 s):** pull back; the line rises ("too high"); the far friend calls again and the faint bar stops under it ("squelch: closed", "no sound"; readout "nothing (call held back)"). Readout header now "setting: radio owner's manuals".
- **Breaks through (17.3–20.7 s):** the line drops below the faint level ("lower"); the same faint call now opens the speaker with blue arcs ("heard ✓"; readout "far friend ✓").
- **Payoff (21.3–25.0 s):** close-up; the line drops below the hiss and the speaker shows jagged hiss arcs ("hiss"; readout "below hiss"), then rises just above it and the speaker goes quiet with a click ("set: just above hiss ✓"; readout "just above hiss", "silence").
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Callers under the caption plate:** in close-ups and frame zero the friends sat behind the captions; moved lower on the map, faded out during the two meter close-ups, and the l2/l5 cameras zoomed out slightly.
2. **Tag clipped at the left edge:** "hiss: muted ✓" was cut off in the l3 close-up; moved next to the meter.
3. **Candidate B's meter in the right UI zone:** B was reframed (z 2.2 on your radio) and the meter is hidden in B's frame zero; the layout was compacted (your radio x 5.2, meter x 10.0).
4. **Route through the title:** frame zero now draws only the last two route segments.
5. **Half-framed labels during the pull-back (0.8 s):** "far friend" and "signal strength" were cut by the frame edge and caption plate mid-move; the callers now fade in at 0.9–1.35 s and the meter at 0.7–1.1 s, after the camera has widened.
6. **Right-edge labels in the payoff close-up:** "strong call" reached x ≈ 890; the camera moved right (x 8.3 → 8.55), now x ≤ 854.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The meter, levels, map and distances are illustrative (no units). Real radios judge "strong enough" in different ways; the episode shows only the generic threshold idea.
