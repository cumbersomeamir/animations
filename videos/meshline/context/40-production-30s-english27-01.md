# 40: Production 30s, batch 2026-11-30-english-27 (English): "Why tap to pay only works when you almost touch"

## Status: COMPLETE
- Output: `videos/meshline/production/30s/2026-11-30-english-27/meshline-30s-english27-01.mp4`, sha256 `15a12f384668141e10587f8a820ce8492fb1408dc34609004e4769c9442f833b`.
- Thumbnail: `…/meshline-30s-english27-01-thumbnail.png` (the frame-zero composition, "SO CLOSE. / NO TAP."), sha256 `00279aab03305e21dd028bb204efc124fca6e9363bc81d644a9cd6782a38bbb8`.
- Format: 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- Checks:
  - full decode OK, no black or freeze;
  - −15.1 LUFS, −3.7 dBTP, voice/bed +18.7 to +27.0 dB;
  - final-MP4 ASR WER 0.0 after number normalisation (raw 0.026: "64th");
  - captions inside x 100–900 and y 280–460.
- No human watch-through or listen-through. Batches 20–26 and all earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline` (synced: `20badd5` was the latest), the existing Meshline Code chat. The mapped account is the assigned Meshline account; commits use the session's noreply identity.
- **Disk and prior batch:** 25 GB free. Batch 26 was complete and pushed; no batch-27 folder existed.

## Topic (actual history checked; requested topic replaced)
- **Requested:** a clear signal on one side of a room and a weak one a step away (two reflected paths adding and cancelling).
- **Why replaced:** this is exactly episode 16 (english-14: multipath dead spots, echoes add or cancel).
- **Chosen (substantially different):** why tap to pay only works when you almost touch. NFC is short-range by design (≤ 4 cm, Android; typically up to 2 cm, NFC Forum). It uses inductive coupling between coils (ITU-R SM.2153), and the near field rolls off at 60 dB/decade (CEPT ECC 208), so each doubling of distance leaves about an eighth.

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only.
- **Visual identity kept.** Choreography varied: a cross-section (side view) of a reader and phone, x-ray coils, a dipole field-line sketch, a cm ruler with a tap zone, and a vertical phone move driving the readout.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "SO CLOSE. / NO TAP."; the phone 8 cm above the reader, ✕.
- **Hook:** "Why does tap to pay only work when you almost touch?"
- **Superhook:** "Because NFC is built to reach just a few centimeters."
- **Build/proof:** two coils; the magnetic field links them but fades very fast; each doubling of distance leaves about an eighth, then a sixty-fourth.
- **Payoff:** "So hold your phone close, right over the reader's mark."
- **CTA:** "Download Meshline for private nearby messages, even offline." + button.

## Final script (71 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–2.90 | Why does tap to pay only work when you almost touch? |
| l2 | 3.84–6.97 | Because NFC is built to reach just a few centimeters. |
| l3 | 7.91–10.49 | The reader and the phone each have a coil of wire. |
| l4 | 11.43–15.82 | The reader's magnetic field links the two coils, but it fades very fast. |
| l5 | 16.76–21.12 | Each doubling of distance cuts the field to about an eighth, then a sixty-fourth. |
| l6 | 22.06–24.99 | So hold your phone close, right over the reader's mark. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–3.8 | Hook | The phone at 8 cm above the reader; ✕; "?". |
| 3.8–7.7 | Few cm | A ruler and a "≤ 4 cm" tap zone. |
| 7.7–11.2 | Coils | X-ray coils in the reader and the phone. |
| 11.2–16.4 | Link / fade | The field brightens; the phone drops to 4 cm, "linked", 1×; "fades fast". |
| 16.4–21.6 | Doubling | 4 → 8 cm (1/8) → 16 cm (1/64). |
| 21.6–25.5 | Payoff | A ring mark; the phone close over it ✓. |
| 25.5–30 | CTA | Veil, push, icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Topic rule:** multipath, standing-wave and "a step away" stories are repeats of 16; replace them.
- **Physics wording:** state a scaling law where it holds. The 1/r³ (60 dB/decade) rule applies beyond the coil's size, so the narration says "each doubling of distance" and the visual steps 4 → 8 → 16 cm.
- **Fonts:** Inter lacks some vulgar fractions; write "1/8", not "⅛".

## Reproduce
From `production/30s/2026-11-30-english-27/` (`$S` = the scratchpad with the venvs and models):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `PY=$S/venv/bin/python bash build.sh`
- `bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english27-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english27-01-thumbnail.png`

## Next
Await review. Nothing else is queued. No automation was created and nothing was uploaded or published.
