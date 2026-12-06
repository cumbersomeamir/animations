# QA: meshline-30s-english33-01.mp4 (batch 2026-12-06-english-33)

**MP4 SHA-256:** `b561da5a39e1deab22b0130b6ab5988ad807538d607558e91f422ed9ae22c982`

**Thumbnail:** `meshline-30s-english33-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("NO NUMBER / NEEDED") plus the signature.
- SHA-256 `0df0c79b871b60558e9dab10a1d1e17480e68eb49e288017d08ced2060dc33ca`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `4c59d18` (batch 32). No batch-33 folder existed, and earlier outputs are untouched. | `df -h`, `pgrep`, `git fetch` |
| Topic history | The requested antenna-polarization topic repeats english-26. Replaced with cell broadcast emergency alerts (never covered; distinct from english-11 and english-17). | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.3 LUFS**, LRA 3.5 LU, **true peak −4.3 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice; the first two glints sit in the gaps between lines, the third under the CTA. Speech-band voice vs bed: **+20.0 to +31.3 dB** on all 7 lines. No real alert tone is imitated. | `qa/voice_balance.json`, `audio/mix_e33.py` |
| ASR per line | base.en and whisper-small: all 7 lines match. The only differences are punctuation, "sign up" spacing, "80%" for "eighty percent" and "MeshLine" casing. | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.049 (base.en). **Number-normalised WER 0.0 for both base.en and whisper-small** (81 reference words). Differences were only "80%", "signup" and punctuation. Scored take: decoded audio PCM sha256 `8aba2afb…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 7 lines match the spoken words (case, punctuation, hyphens and "80%" normalised). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 11 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 148–851. Plate: y 306–458 (inside y 280–460), x 115–885 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title 104 px in the caption band). No logo intro, fade or empty setup. The alerts clear at 0.35–0.6 s as the camera pulls back; on "alert" (1.85 s) one broadcast front sweeps the cell and every phone lights and buzzes by 2.3 s; on "No one texts them" (3.5 s) a crossed envelope and "no texts sent". | `qa/boundaries/b00.00–b04.80.png` |
| Hook / proof / payoff timing | Hook 0–4.5 s. Build 5.1–16.4 s (text vs alert; no sign-up, data or Wi-Fi). Proof: UK test card 16.7–20.9 s, "80%" reached on "eighty percent" (18.6 s). Payoff 20.9–25.0 s. CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880: the mast at x ≈ 488, tags and labels end by x 840 (bright-pixel check at 6.4, 7.6 and 24.3 s), cards and readout x 96–864 (right column right-aligned at 830). Edge phones beyond 880 in the opening frame are background only. The footer clears the bottom phones. | stills, `src/alerts.mjs` |
| Framing | No camera key shows the sheet's left, right, top or bottom edge (checked numerically) | `src/alerts.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 25 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails.
- **B "NO NUMBER / NEEDED" won.** Camera z 1.8 on the mast: one big glowing focal point, a ring of coral alert phones filling the frame (immediate tension), and larger text (3 words; the long line is 9 letters).
- **A "EVERY PHONE / AT ONCE" lost.** Camera z 1.45 (first tried at 1.12, too small): the whole cell reads as a neat diagram, but the phones are tiny at 160 px and the 11-letter line forces smaller text. A's words are the more literal promise.
- B's promise is paid off in the opening shot ("No one texts them", 3.5 s) and again in l3 ("not a number", 10.8 s). Only B was exported.

## Visual and accuracy review (frames inspected; not a human playback)
- **Text (5.1–8.8 s):** camera pushes in. A blue route draws from the mast to one phone; an envelope rides it ("to: one number"); that phone lights blue and buzzes. On "delivery report" a ✓ token rides back to the mast ("delivery report ✓"). Readout "how it is addressed / 3GPP TS 23.040 · 23.041": "text → one phone … delivery report ✓".
- **Alert (9.4–13.4 s):** pull back. On "area" the cell hexagon fills ("to: everyone in this area"); readout "alert → an area, not a number". On "Every phone in range hears it" one front sweeps the cell and every phone lights; rings keep repeating (cyclic rebroadcast); readout adds "no report".
- **Nothing set up (13.9–16.4 s):** a card over the map with a leader to one phone: a generic phone close-up showing an alert, mobile-data and Wi-Fi icons struck out on their words; chips "sign-up", "mobile data", "Wi-Fi" struck under "not needed". Readout "where alerts work (UK) / gov.uk": "networks 4G and 5G", "phones iOS 14.5+ · Android 11+".
- **Proof (16.7–20.9 s):** the card turns into "UK national test · 23 April 2023": 100 phones, 80 light in a sweep, the number counts to "80%", "of all UK mobile phones / received it (estimated)", "UK Parliament written statement HCWS740".
- **Payoff (20.9–25.0 s):** on "on" one phone goes dark ("off: no alerts"); on "updated" another shows "on + updated ✓"; on "Airplane mode" a third shows a plane and its alert dims ("airplane mode: may miss"). Readout "no alert if your phone is off, or on 2G/3G, or Wi-Fi only / maybe not in airplane mode".
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Small cover:** candidate A at z 1.12 was too small at 160 px; moved to z 1.45 and a front ring added for both. B then still won.
2. **Footer over phones:** in frame zero the disclaimer crossed the bottom row; B's camera moved (z 1.9 → 1.8, y 17.6 → 17.9).
3. **Tag on a phone:** "to: one number" sat on a neighbouring phone; moved below the route.
4. **Banner overflow:** "Emergency" ran past the close-up's banner; banner widened and text reduced.
5. **Edge clipping:** the text beat's camera cut the left phones; re-centred (x 9.6 → 9.3, z 1.2 → 1.15).
6. **Voice over bed on l3 (+19.3 dB):** glints moved into the gaps between lines and one cue softened (+20.0 dB).

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The town, cell shape, phone count and front speed are illustrative.
- The 80% figure is one UK test (an estimate of all phones, including incompatible ones). Other countries' systems differ.
