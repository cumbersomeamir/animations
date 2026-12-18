# 54: Production 30s, batch 2026-12-18-english-41 (English): "Why a radio battery sags in the cold"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-18-english-41/meshline-30s-english41-01.mp4`, sha256 `62584c46353b3757edca0f7cb7fb635cf6f908ed5d4029abf34e36753cc85a74`.
- **Thumbnail:** `…/meshline-30s-english41-01-thumbnail.png`, the winning frame-zero candidate B ("FULL, / YET DEAD?"), sha256 `74aec7f9df116679ed44a07d17bee35fca335a3920ede7eb88ab39dfa21e4169`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.2 LUFS, −4.2 dBTP; voice/bed +21.7 to +26.6 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small, 72 words);
  - captions match the script (13 chunks) and sit inside x 100–900 and y 280–460;
  - bright content x 0–871 on all 900 frames (0 over 880); 0 camera-edge violations;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`3f7fc94`, batch 40, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-41 folder.

## Topic (actual history checked; requested topic kept)
- **Requested:** "Why a handheld radio battery can sag in cold weather."
- **Not a repeat:** no delivered episode covers cold batteries or internal resistance. The closest, english-24 (row 26, a weak signal drains the battery), is about airtime and transmit power, not temperature.
- **Mechanism (one):** cold slows the cell's chemistry and ion mobility, so internal resistance rises (Energizer Alkaline Handbook). Talking draws more current (3M PELTOR LiteCom datasheet: transmit < 210 mA vs receive < 85 mA), and the voltage drop is current × resistance, so the voltage sags below what the radio needs. A fresh AA goes from ≈0.16 Ω at 20 °C to ≈0.4 Ω at −20 °C (handbook fig. 11). No capacity is lost; warmed up, it works again.
- Sources and quotes: `research/claims.md`.

## Script (Kokoro 0.7 af_bella + 0.3 am_puck, speed 0.98, en-us)
| Line | Time (s) | Text |
|---|---|---|
| l1 | 0.25–4.016 | Full battery indoors. In the cold, it can cut out as you talk. |
| l2 | 4.388–7.991 | Cold slows the chemistry, so internal resistance rises. |
| l3 | 8.364–12.128 | Talking draws more current; that resistance drops the voltage. |
| l4 | 12.5–16.681 | Chill a fresh AA to minus twenty: its resistance more than doubles. |
| l5 | 17.054–21.28 | Voltage sags below what the radio needs. The charge isn't lost. |
| l6 | 21.652–25.01 | Keep spares in an inner pocket. Warm again, they work again. |
| l7 | 25.614–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard
- **Frame zero (B):** close on a frosted AA cell at −20 °C (z 2.1): four full charge segments, a wide coral resistor zigzag, slowed ions; title "FULL, / YET DEAD?".
- **Hook (0–4.3 s):** pull back to the circuit: cell, thermometer, unbranded walkie-talkie, voltage gauge with a dashed "radio needs" line. +20 °C indoors, "full ✓"; −20 °C outside; the radio talks, the gauge falls below the line, screen ✗, "cut out ✗".
- **Inside the cell (4.6–8.0 s):** zoom; cooling replay; ions slow ("ions slow down"); zigzag widens ("internal resistance ↑").
- **Current (8.4–12.2 s):** TX, faster current dots, "more current"; readout "radio current (max)" 85 / 210 mA; drop bracket "drop = current × resistance" on "drops"; cut out, "too low ✗".
- **Resistance (12.6–16.7 s):** zoom; ghost warm zigzag vs cold; "20 °C: ≈0.16 Ω", "−20 °C: ≈0.4 Ω", "more than 2×"; readout "fresh AA resistance".
- **Payoff (17.2–25.0 s):** talk, "below what it needs ✗", cut out; "charge still there ✓" (charge row stays "full ✓"); stitched inner pocket + warm glow, thermometer back to +20 °C, "warm again ✓", TX works, "works again ✓".
- **CTA (25.6–30 s):** veil, icon + wordmark, "Download free · Android" button.
- **Readout:** mode 1 "battery check · <live °C>" (charge full ✓; voltage on talk enough ✓ / too low ✗); mode 2 "radio current (max)" (3M PELTOR LiteCom); mode 3 "fresh AA resistance" (Energizer fig. 11); mode 4 "battery check" again.

## Creative decisions
- One model drives the gauge, the readout bars, the ion speed and the resistor width: R(T) from fig. 11 readings, current by radio state (85 / 210 / 0 mA), voltage = 1 − I·R/120. The scale factor amplifies the drop on purpose and the "radio needs" line is illustrative (readout "illustrative scale"; footer "Illustrative · not to scale").
- The four charge segments never change, so "the charge isn't lost" is visible all the way through.
- Frame-zero B chosen over A ("TOO COLD / TO TALK?", the whole circuit at z 1.5) because A's cell, radio ✗ and gauge were small and split attention at 160 px. B was re-centred on the cell (camera x 6.2 → 5.6) before the choice.
- In the cell close-ups, the radio dims and the gauge hides whenever the radio's right edge would pass x 872, keeping the right side clear.

## Paths and commands
- Sources: `src/cold.mjs` (assembled from the scratchpad parts p41A + partHelpers + p41B + partCaps22 + p41C), `src/render.mjs`, `audio/mix_e41.py`, `audio/narration.json`, `captions-src.json`.
- Build: `PY=<venv>/bin/python bash build.sh`; QA: `cp build/voice_balance.json qa/ && bash qa.sh`.
- Thumbnail: `node src/render.mjs --thumb meshline-30s-english41-01-thumbnail.png` (A: `FZ=A …`), grid `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`.
- Final ASR: `asr.py final <whisper-base.en> <mp4> qa/asr_final.json`; cross-check with whisper-small → `qa/asr_crosscheck_small.json`; `qa/asr_wer_normalised.json`; `qa/captions_vs_script.txt`; `qa/right_edge_scan.json`.

## Defects fixed
See `QA.md` (script 3 s long, trimmed; a caption anchor matching too early; readout header overlaps; a tag hidden under the readout; the gauge under the readout in close-ups; tags over the bottom wire; right-edge scan hits from a wire end and a snowflake stacking on the dimmed radio; "indoors" heard as "endures" because a click sat on the word).

## Unresolved / next
- No human watch-through or listen-through.
- `/st33` (a stray directory of 11 still PNGs at the filesystem root, from an earlier batch, outside the repo) still needs deleting by the user; the session's safety check blocks it.
- Topics now taken: cold and battery voltage, internal resistance vs temperature, transmit vs receive current, voltage drop = current × resistance, keeping spares warm. Possible future angles not covered: battery chemistry comparisons, why resistance rises as a cell discharges.
