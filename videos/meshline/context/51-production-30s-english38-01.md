# 51: Production 30s, batch 2026-12-14-english-38 (English): "Why rain fades a satellite dish but barely touches nearby radio"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-14-english-38/meshline-30s-english38-01.mp4`, sha256 `6b40936e6b9f82b55d785e0d1d6003059ba8832b9ea7dae6a721e6948d9b4d0a`.
- **Thumbnail:** `…/meshline-30s-english38-01-thumbnail.png`, the winning frame-zero candidate A ("RAIN / FADE"), sha256 `280b9b2551eac94d6e26a79e3674ef58b3ce9839f920d619b2952c57ec646bce`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.4 LUFS, −4.2 dBTP; voice/bed +21.5 to +26.2 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script (70 words, 10 chunks) and sit inside x 100–900 and y 280–460;
  - bright content x 64–866 on all 900 frames;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`4189b09`, batch 37, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-38 folder.

## Topic (actual history checked; requested topic replaced)
- **Requested:** "Why holding a radio higher sometimes clears an obstruction."
- **Repeat:** raising an antenna to clear an obstruction was taught in english-28 (row 30, first Fresnel zone, an edge on the line ≈ 6 dB). Terrain was also handled in english-32 (row 34, mountain repeater) and english-35 (row 37, hill shadow and gap).
- **Replacement:** rain attenuation versus frequency. Rain absorbs and scatters radio, much more at high frequencies; 12 GHz satellite TV loses about 276× more per km than 2.4 GHz Bluetooth in a 50 mm/h downpour (over 200× for any rate ≥ 4 mm/h); over 100 m the 2.4 GHz loss is < 0.001 dB. Same genre (what weakens a radio path), a different mechanism, never covered (only a planned title in 08-educational-strategy; grep for rain fade / downpour / P.838 / satellite dish: no earlier episode).
- Sources (details in `research/claims.md`): ITU-R P.838-3 (coefficients; all numbers computed), ITU-R P.618-14, ITU-R BO.1659-1, 47 CFR 25.202, NIST SP 800-121, Viasat.

## Script (Kokoro 0.7 af_bella + 0.3 am_puck, speed 0.98, en-us)
| Line | Time (s) | Text |
|---|---|---|
| l1 | 0.25–5.307 | A downpour can fade a satellite dish. Nearby phone radio barely notices. |
| l2 | 5.688–8.691 | Rain soaks up radio, most at high frequencies. |
| l3 | 9.072–13.938 | Satellite TV rides twelve gigahertz waves, two and a half centimeters long. |
| l4 | 14.319–18.034 | Bluetooth's two point four gigahertz waves are five times longer. |
| l5 | 18.415–22.167 | In a downpour, satellite waves lose over two hundred times more. |
| l6 | 22.548–25.01 | So rain alone won't stop a short nearby link. |
| l7 | 25.614–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard
- **Frame zero (A):** close on a house with a satellite dish in a downpour; the coral beam fades as it comes down through the rain; title "RAIN / FADE" in the caption band.
- **Hook (0–5.3 s):** pull back to the satellite, cloud, dish ("fading") and two nearby phones with a steady blue link ("clear ✓").
- **Lab (6.0–8.8 s):** panel "inside 3 km of downpour (50 mm/h)": the coral 12 GHz wave shrinks, the blue 2.4 GHz wave passes ("rain absorbs + scatters", "higher frequency, more loss").
- **Wavelengths (9.1–18.0 s):** "12 GHz · satellite TV" with a 2.5 cm bracket; "2.4 GHz · Bluetooth" with a 12.5 cm bracket, five ticks and "5× longer".
- **Proof (18.4–22.2 s):** exit values −6.6 dB vs −0.02 dB; "over 200× more loss per km".
- **Payoff (22.5–25.0 s):** back on the street; the phones' link stays clear; "100 m of downpour: < 0.001 dB ✓".
- **CTA (25.6–30 s):** veil, icon + wordmark, "Download free · Android" button.
- **Readout:** mode 1 "in the downpour" (satellite dish: fading; nearby phones: clear ✓); mode 2 "loss per km · 50 mm/h" (12 GHz ≈ 2.2 dB/km; 2.4 GHz ≈ 0.008 dB/km); one source line per beat.

## Creative decisions
- A storm street scene with a lab panel, so the path (beam through rain) and the mechanism (per-frequency loss) are both visible.
- The lab waves keep the true 5:1 wavelength ratio, and their exit amplitudes are the computed 3 km losses, so the picture is the number.
- "Downpour" instead of "heavy rain" (no formal threshold source was reachable); the model rate 50 mm/h is labelled on screen.
- Frame-zero A chosen over B ("STILL / CLEAR") for tension; both reframed from z 1.5 to z 1.9 for size at 160 px.

## Paths and commands
- Sources: `src/rain.mjs` (assembled from the scratchpad parts p38A + partHelpers + p38B + partCaps22 + p38C), `src/render.mjs`, `audio/mix_e38.py`, `audio/narration.json`, `captions-src.json`.
- Build: `PY=<venv>/bin/python bash build.sh`; QA: `cp build/voice_balance.json qa/ && bash qa.sh`.
- Thumbnail: `node src/render.mjs --thumb meshline-30s-english38-01-thumbnail.png` (B: `FZ=B …`), grid `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`.
- Final ASR: `asr.py final <whisper-base.en> <mp4> qa/asr_final.json`; cross-check with whisper-small → `qa/asr_crosscheck_small.json`; `qa/asr_wer_normalised.json`; `qa/captions_vs_script.txt`; `qa/right_edge_scan.json`.

## Defects fixed
See `QA.md` (narration length, "short waves" ambiguity, wavelength labels vs narration, satellite under the caption, lab label collisions, right-edge scan 291 → 18 → 0 frames, glints inside speech).

## Unresolved / next
- No human watch-through or listen-through.
- `/st33` (a stray directory of 11 still PNGs at the filesystem root, from an earlier batch, outside the repo) still needs deleting by the user; the session's safety check blocks it.
- Topics now taken: rain attenuation, rain fade on satellite links, loss versus frequency/wavelength. Raising an antenna / clearing an obstruction has now been requested again and replaced.
