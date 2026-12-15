# 52: Production 30s, batch 2026-12-15-english-39 (English): "Why the same radio hears less in a city"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-15-english-39/meshline-30s-english39-01.mp4`, sha256 `35c81f0dece102b2bb97a511ffec1180ec86eaa628269b5bd282341d105b4faf`.
- **Thumbnail:** `…/meshline-30s-english39-01-thumbnail.png`, the winning frame-zero candidate B ("SIGNAL / BURIED"), sha256 `94d8dcb21481923f83722ee0a8bbefadad0eb618354e1e01ef47f3102ec63e82`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.4 LUFS, −4.3 dBTP; voice/bed +20.6 to +28.1 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script (72 words, 13 chunks) and sit inside x 100–900 and y 280–460;
  - bright content x 16–858 on all 900 frames;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`2c16bb7`, batch 38, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-39 folder.

## Topic (actual history checked; requested topic replaced)
- **Requested:** "Why a receiver can hear more noise when its bandwidth widens."
- **Repeat:** english-30 (row 32) taught exactly this: noise power ∝ bandwidth (ITU-R P.372 kT0b), a quarter of the slice lets in a quarter of the noise, and LTE 5 vs 20 MHz.
- **Replacement:** man-made noise sets the noise floor. Engines, power lines and electronics leak radio noise; packed into a city they add up, and the median city noise is 9.6 dB (about 9×) above rural between 0.3 and 250 MHz (ITU-R P.372-18 Table 1). The same call is buried downtown and clear out of town. Payoff: step away from the sources, because noise falls with distance. Same genre (noise vs a weak signal), a different mechanism, never covered (grep for man-made / noise floor / city noise / rural / power line: no earlier episode).
- Source (details in `research/claims.md`): ITU-R P.372-18 (09/2026), the same file english-30 cited, now for its man-made noise part.

## Script (Kokoro 0.7 af_bella + 0.3 am_puck, speed 0.98, en-us)
| Line | Time (s) | Text |
|---|---|---|
| l1 | 0.25–4.219 | Downtown, a faint call drowns in hiss. Out of town, it comes through. |
| l2 | 4.808–8.514 | Engines, power lines and electronics all leak radio noise. |
| l3 | 9.104–12.505 | Packed into a city, they add up. The noise floor rises. |
| l4 | 13.094–16.97 | Typically, city radio noise is about nine times rural levels. |
| l5 | 17.56–20.6 | The call is just as strong; the noise around it grew. |
| l6 | 21.189–25.01 | Faint call? Step away from engines, power lines and electronics. |
| l7 | 25.614–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard
- **Frame zero (B):** close on the "downtown" lane: a blue call peak sunk in a tall coral noise band; title "SIGNAL / BURIED".
- **Hook (0–4.2 s):** pull back to the side view: a town (left), the caller on a hill, countryside (right); equal blue wavefronts; the downtown radio hisses ("lost in hiss ✗"), the out-of-town radio is clear ("clear ✓").
- **Sources (4.8–8.5 s):** close on town; "engines", "power lines", "electronics" each burst static; "radio noise".
- **Lanes (9.1–20.6 s):** panel "what each radio hears": the downtown floor rises from the rural level and buries the call ("buried ✗"); "×9 noise (+9.6 dB)" on "nine"; "same call strength" on "strong"; "clear ✓" out of town on "grew".
- **Payoff (21.2–25.0 s):** the listener steps into the park, the static thins, "clearer ✓".
- **CTA (25.6–30 s):** veil, icon + wordmark, "Download free · Android" button.
- **Readout:** mode 1 "noise level · same call" (downtown: lost in hiss; out of town: clear ✓); mode 2 "median man-made noise" (city ≈ 9× (+9.6 dB); rural 1×); one source line per beat.

## Creative decisions
- Signal and noise together on one dB scale: the call is the same blue peak in both lanes; only the coral floor moves, by the sourced 9.6 dB.
- A symmetric scene (both listeners the same distance from the caller), so the only difference is the noise around them.
- The out-of-town lane is visible (dimmed) from the start of the panel, so the downtown rise is read against it.
- Frame-zero B chosen over A ("CITY / HISS") because the static texture did not read at 160 px; B was reframed from z 1.45 to z 1.95 with a soft fade before x 880.

## Paths and commands
- Sources: `src/hiss.mjs` (assembled from the scratchpad parts p39A + partHelpers + p39B + partCaps22 + p39C), `src/render.mjs`, `audio/mix_e39.py`, `audio/narration.json`, `captions-src.json`.
- Build: `PY=<venv>/bin/python bash build.sh`; QA: `cp build/voice_balance.json qa/ && bash qa.sh`.
- Thumbnail: `node src/render.mjs --thumb meshline-30s-english39-01-thumbnail.png` (A: `FZ=A …`), grid `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`.
- Final ASR: `asr.py final <whisper-base.en> <mp4> qa/asr_final.json`; cross-check with whisper-small → `qa/asr_crosscheck_small.json`; `qa/asr_wer_normalised.json`; `qa/captions_vs_script.txt`; `qa/right_edge_scan.json`.

## Defects fixed
See `QA.md` (topic repeat, one ASR mishearing, a camera key off the sheet, the caller drawn on the ground, an empty panel on line 3, empty sky in the hook, frame-zero B cropping, 9 edge-scan frames during the CTA pull-back, a cropped label).

## Unresolved / next
- No human watch-through or listen-through.
- `/st33` (a stray directory of 11 still PNGs at the filesystem root, from an earlier batch, outside the repo) still needs deleting by the user; the session's safety check blocks it.
- Topics now taken: man-made noise, the noise floor by environment (city vs rural), stepping away from noise sources. Receiver bandwidth noise has now been requested again and replaced.
