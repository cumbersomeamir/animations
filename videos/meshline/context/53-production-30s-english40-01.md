# 53: Production 30s, batch 2026-12-16-english-40 (English): "Why they hear you less than you hear them"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-16-english-40/meshline-30s-english40-01.mp4`, sha256 `85d5d593d3266f692fab77de5cc3d73b31b5bf1fe90b5fc7ef55cceaadaeac82`.
- **Thumbnail:** `…/meshline-30s-english40-01-thumbnail.png`, the winning frame-zero candidate A ("LOUD IN, / FAINT OUT"), sha256 `bd68a58c2d24353ffc06791dca206c0b84c111ad20ec2f3bb398009d17218a43`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.2 LUFS, −4.3 dBTP; voice/bed +22.4 to +27.1 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small, 79 words);
  - captions match the script (13 chunks) and sit inside x 100–900 and y 280–460;
  - bright content x 0–870 on all 900 frames (0 over 880); 0 camera-edge violations;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`607566d`, batch 39, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-40 folder.

## Topic (actual history checked; requested topic replaced)
- **Requested:** "Why a narrow street between tall buildings can make a handheld radio sound clear in one spot and noisy a few steps away."
- **Repeat:** multipath (english-14, row 16: echoes add or cancel). It is the fourth request; it was replaced in 29 (NFC), in english-36 (microwave oven) and per the topic rule in the notes. Walls/obstruction/distance (notes, row 16) and corner diffraction (30) are also taken.
- **Replacement:** link asymmetry. You hear the base station loud and clear; it barely hears you. The path loses the same both ways (ITU-R P.1812-8: "it does not matter which terminal is the transmitter"; ITU-R P.341-7: loss = power sent ÷ arriving), but US rules allow a base up to 50 W (47 CFR 95.1767) and a family (FRS) walkie-talkie 2 W (95.567); the two may talk (95.1731, 95.531(c)). Payoff: the weaker sender sets the two-way range, so move closer. Same genre (a handheld radio in a town), a different mechanism, never covered (grep for reciproc / asymmetr / can't hear you / 95.567 / 95.1767: none). Coated-glass building entry loss and foliage were considered and dropped as obstruction losses.
- Sources and quotes: `research/claims.md`.

## Script (Kokoro 0.7 af_bella + 0.3 am_puck, speed 0.98, en-us)
| Line | Time (s) | Text |
|---|---|---|
| l1 | 0.25–4.662 | The base station comes in loud and clear. You answer; it barely hears you. |
| l2 | 5.145–7.457 | The path between you is the same both ways. |
| l3 | 7.939–11.324 | Same path, same loss. What differs is the power sent. |
| l4 | 11.807–16.906 | US rules allow a base up to fifty watts; a family walkie-talkie, two watts. |
| l5 | 17.388–20.826 | So the quiet direction isn't the path. It's the weaker sender. |
| l6 | 21.309–25.01 | Can't be heard? Move closer. The weaker radio sets the range. |
| l7 | 25.614–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard
- **Frame zero (A):** close on the walkie-talkie user (z 2.4): a big blue pulse arriving at the radio, smaller coral pulses leaving up the same diagonal; title "LOUD IN, / FAINT OUT".
- **Hook (0–4.7 s):** pull back to the street: base building + lattice mast (left), stepped town blocks, the user (right). The base talks: big blue pulses, "loud ✓". The user answers: small coral pulses fading on the way up, the base speaker crackles, "barely ✗".
- **Path (5.1–7.5 s):** one highlighted path with arrowheads at both ends; "same path, both ways".
- **Panel (7.9–20.8 s):** "signal level along the path": the same loss curve mirrored for each direction; equal brackets, "same loss, both ways"; "just audible" line; blue ends "loud ✓", coral "faint ✗"; start rings on "power sent"; "up to 50 W" on "fifty", "2 W" on "two"; coral glow on "quiet", brackets boxed on "isn't", "weaker sender".
- **Payoff (21.3–25.0 s):** the scene undims; the user walks closer while talking; the coral end crosses "just audible" (~22.9 s), "heard ✓"; "two-way range" bracket on "sets".
- **CTA (25.6–30 s):** veil, pulses both ways, icon + wordmark, "Download free · Android" button.
- **Readout:** mode 1 "who hears whom" (base → you loud ✓; you → base faint ✗; sources P.1812-8, P.341-7); mode 2 "power sent · US limits" (base station up to 50 W; walkie-talkie 2 W; CFR sources); mode 3 "two-way link" (faint ✗ → heard ✓ as the user moves closer).

## Creative decisions
- One level model drives everything: the mirrored curves, pulse size, the "just audible" line and the readout bars. So the scene, panel and readout never disagree.
- The same loss curve is drawn both ways and only the start level differs (14 dB, like 50 W vs 2 W); the brackets make the equal drop visible.
- Walkie-talkies take turns, so the hook alternates directions; only frame zero and the CTA show both at once.
- Frame-zero A chosen over B ("CAN YOU / HEAR ME?", close on the mast) because B spread attention over the mast, buildings and pulses at 160 px; A was reframed from z 1.9 to z 2.4 before the choice.

## Paths and commands
- Sources: `src/oneway.mjs` (assembled from the scratchpad parts p40A + partHelpers + p40B + partCaps22 + p40C), `src/render.mjs`, `audio/mix_e40.py`, `audio/narration.json`, `captions-src.json`.
- Build: `PY=<venv>/bin/python bash build.sh`; QA: `cp build/voice_balance.json qa/ && bash qa.sh`.
- Thumbnail: `node src/render.mjs --thumb meshline-30s-english40-01-thumbnail.png` (B: `FZ=B …`), grid `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`.
- Final ASR: `asr.py final <whisper-base.en> <mp4> qa/asr_final.json`; cross-check with whisper-small → `qa/asr_crosscheck_small.json`; `qa/asr_wer_normalised.json`; `qa/captions_vs_script.txt`; `qa/right_edge_scan.json`.

## Defects fixed
See `QA.md` (topic repeat; "two" heard as "too" and "base" as "bass", re-voiced; a tag on the pulse lane; scene labels over the panel header; a tag collision; 3 single-pixel edge-scan frames at building/ground corners; frame-zero A too small).

## Unresolved / next
- No human watch-through or listen-through.
- `/st33` (a stray directory of 11 still PNGs at the filesystem root, from an earlier batch, outside the repo) still needs deleting by the user; the session's safety check blocks it.
- Topics now taken: link asymmetry, path reciprocity, transmit power limits (GMRS 50 W, FRS 2 W), the weaker sender setting two-way range. Multipath has now been requested four times.
