# 50: Production 30s, batch 2026-12-13-english-37 (English): "Why a faraway AM station comes in after dark"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-13-english-37/meshline-30s-english37-01.mp4`, sha256 `ef14a95b621115e767586c4b1e482684b74ffabdd31e95064296a6f9870a64e4`.
- **Thumbnail:** `…/meshline-30s-english37-01-thumbnail.png`, the winning frame-zero candidate B ("SKY / BOUNCE"), sha256 `0b7614f4fb10f4470a0e4236366b8ab2b72a124adf1cc197d30493053ab693db`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.3 LUFS, −4.3 dBTP; voice/bed +20.4 to +24.7 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script (69 words, 12 chunks) and sit inside x 100–900 and y 280–460;
  - bright content x 7–871 on all 900 frames;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`46195d7`, batch 36, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-37 folder.

## Topic (actual history checked; requested topic replaced)
- **Requested:** "Why a radio signal can reach a street just around a corner through diffraction."
- **Repeat:** diffraction at an edge was taught in english-28 (row 30, Fresnel zone, an edge on the line ≈ 6 dB). The same kind of request was already replaced once, in english-29 (row 31).
- **Replacement:** sky-wave propagation. By day AM mostly travels as a ground wave and the D layer absorbs signals heading up; at night the D layer fades and signals bounce off the ionosphere, landing hundreds of miles away. Payoff: scan the AM dial after dark. Same genre (how far radio reaches), a different mechanism, never covered (grep for ionos/skywave/AM station/D layer: no earlier episode).
- Sources (details in `research/claims.md`): NOAA JetStream "Learning Lesson: AM in the PM"; NOAA SWPC "Ionosphere"; 47 CFR 73.14; 47 CFR 73.182 (supporting).

## Script (Kokoro 0.7 af_bella + 0.3 am_puck, speed 0.98, en-us)
| Line | Time (s) | Text |
|---|---|---|
| l1 | 0.25–4.049 | After dark, a faraway station plays. At noon, it's gone. |
| l2 | 4.593–7.319 | By day, AM signals mostly hug the ground. |
| l3 | 7.863–12.032 | Signals heading up get absorbed low in the ionosphere, by the D layer. |
| l4 | 12.577–15.332 | Without sunlight, that layer fades away at night. |
| l5 | 15.876–20.415 | Now signals bounce off the ionosphere, landing hundreds of miles away. |
| l6 | 20.959–25.01 | Try it: scan the AM dial after dark for faraway stations. |
| l7 | 25.614–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard
- **Frame zero (B):** night side view, mast at left, a bright V sky wave bouncing off the ionosphere (glow) down to your radio far right; title "SKY / BOUNCE" in the caption band.
- **Hook (0–4.05 s):** pull back; "far station ✓" on "plays"; sunrise, the coral D layer forms, rays stop in it, static; "gone".
- **Day (4.6–7.3 s):** ground-wave ripples hug the ground and die out before your radio ("ground wave", "too far").
- **Close-up (7.9–12.0 s):** rays heading up stop in the D layer with fizz ("absorbed").
- **Sunset (12.6–15.3 s):** the sun sets, "D layer fades", readout "faded (night)".
- **Proof (15.9–20.4 s):** "bounce" glow at the reflection point, "heard ✓" at your radio, "hundreds of miles" on the ruler.
- **Payoff (20.96–25.0 s):** AM dial 535–1705 kHz, the needle sweeps, four faraway stations light up ("faraway station ✓").
- **CTA (25.6–30 s):** veil, icon + wordmark, "Download free · Android" button.
- **Readout:** "your radio, far away"; rows "D layer" (bar = day value; absorbing / sunrise… / sunset… / faded) and "far station" (heard ✓ (sky wave) / not heard); source line per beat.

## Creative decisions
- Side view on a gently curved ground (new for the series), so the bounce reads as "beyond the horizon".
- One state variable (`dayK`) drives the sky tint, sun/moon, D band, rays, speaker, radio screen and readout, so they never disagree.
- Frame-zero B re-worded from "BOUNCED / OFF THE SKY" to "SKY / BOUNCE" for size at 160 px; a glow marks the single focal point.

## Paths and commands
- Sources: `src/sky.mjs` (assembled from the scratchpad parts p37A + partHelpers + p37B + partCaps22 + p37C), `src/render.mjs`, `audio/mix_e37.py`, `audio/narration.json`, `captions-src.json`.
- Build: `PY=<venv>/bin/python bash build.sh`; QA: `cp build/voice_balance.json qa/ && bash qa.sh`.
- Thumbnail: `node src/render.mjs --thumb meshline-30s-english37-01-thumbnail.png` (A: `FZ=A …`), grid `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`.
- Final ASR: `asr.py final <whisper-base.en> <mp4> qa/asr_final.json`; cross-check with whisper-small → `qa/asr_crosscheck_small.json`; `qa/asr_wer_normalised.json`; `qa/captions_vs_script.txt`; `qa/right_edge_scan.json`.

## Defects fixed
See `QA.md` (narration length, two ASR mishearings, scene too high, label under the caption, transitional edge cuts at 7.8 s and 12.4 s, ground line brightness at the right edge).

## Unresolved / next
- No human watch-through or listen-through.
- `/st33` (a stray directory of 11 still PNGs at the filesystem root, from an earlier batch, outside the repo) still needs deleting by the user; the session's safety check blocks it.
- Topics now taken: sky waves, the ionosphere, the D layer day/night change, AM night reach. Diffraction around corners/edges has now been requested three times and replaced twice.
