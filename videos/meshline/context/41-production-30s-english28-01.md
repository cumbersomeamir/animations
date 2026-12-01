# 41: Production 30s, batch 2026-12-01-english-28 (English): "Why raising an antenna can bring a signal back"

## Status: COMPLETE
- Output: `videos/meshline/production/30s/2026-12-01-english-28/meshline-30s-english28-01.mp4`, sha256 `d50ae97ff105906b891734a609d780545cfea749015eba100bf91d9229d5e245`.
- Thumbnail: `…/meshline-30s-english28-01-thumbnail.png` (the frame-zero composition, "IN SIGHT. / STILL WEAK."), sha256 `391df92e22c0904f4fc191437999e7f9f052895b5d4f3858bae876414bef36b9`.
- Format: 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- Checks:
  - full decode OK, no black or freeze;
  - −15.1 LUFS, −4.2 dBTP, voice/bed +20.7 to +26.4 dB;
  - final-MP4 ASR WER 0.0 after number normalisation;
  - captions inside x 100–900 and y 280–460.
- No human watch-through or listen-through. Batches 20–27 and all earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline` (synced: `f69f60a` was the latest), the existing Meshline Code chat. The mapped account is the assigned Meshline account; commits use the session's noreply identity.
- **Disk and active work:** 60 GB free; no render active; no batch-28 folder.
- **New container:** the scratchpad was empty, so the toolchain was rebuilt from the repo's pinned setup. The narrator voice was verified identical (a re-synthesized batch-27 line matched its duration). The episode source parts (A/helpers/B/caps/C) were recovered from batch 27's committed `src/nfc.mjs`.

## Topic (actual history checked; kept)
- **Requested:** why raising a radio antenna can bring a signal back (Fresnel zone; an obstruction blocks part of the path even when the antennas see each other).
- **Never covered.** Adjacent: 07 and 14 were about absorption through walls. Here the obstacle sits below the line of sight: diffraction and zone clearance.
- **Sources:** ITU-R P.526-16 (Fresnel ellipsoids; radius formula; knife-edge loss J(ν)) and ITU-R P.530-14 (60% first-zone clearance for free space).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only.
- **Visual identity kept.** Choreography varied: a side-profile terrain, a football-shaped zone with coral overlap, dimension markers, a growing hill and rising masts, and a model-driven readout.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "IN SIGHT. / STILL WEAK."; a clear line of sight over a hill, one bar.
- **Hook:** "You can see the other radio, yet the signal is weak. Why?"
- **Superhook:** "Radio needs more room than a line of sight."
- **Build/proof:** a football-shaped zone around the line; at 2.4 GHz over 100 m it bulges about 1.8 m; an edge just touching the line costs about three quarters of the power (J(0) ≈ 6 dB).
- **Payoff:** "So raise the antennas until most of the zone is clear." (≥ 60%)
- **CTA:** "Download Meshline for private nearby messages, even offline." + button.

## Final script (78 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–3.68 | You can see the other radio, yet the signal is weak. Why? |
| l2 | 4.40–6.82 | Radio needs more room than a line of sight. |
| l3 | 7.54–10.88 | It travels through a football-shaped zone around the straight line. |
| l4 | 11.60–16.60 | Over a hundred meters at two point four gigahertz, it bulges almost two meters out. |
| l5 | 17.32–21.02 | An edge just touching the line costs about three quarters of the power. |
| l6 | 21.74–25.03 | So raise the antennas until most of the zone is clear. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.3 | Hook | "line of sight ✓" over the hill; "weak"; "?". |
| 4.3–11.6 | The zone | The football-shaped zone draws; coral overlap; readout "under half". |
| 11.6–17.0 | How big | "100 m at 2.4 GHz"; "≈ 1.8 m"; "heights exaggerated". |
| 17.0–21.6 | Edge on the line | The hill grows to touch the line; "a quarter". |
| 21.6–25.5 | Payoff | The masts rise; "zone clear"; "full". |
| 25.5–30 | CTA | Veil, push, icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **New containers:** rebuild from `project/scripts/setup.sh` plus the voice blend files (af_bella, am_puck), verify the voice against a prior line, and recover the scene parts from the last committed `src/*.mjs`.
- **Model-driven readouts:** compute the on-screen value from the cited formula every frame (here P.526 eq. 31) so the words match.
- **Wide layouts with radios at both edges:** keep zoom ≤ 1.04 and move the camera vertically to avoid freezes without pushing objects into the right-side zone.

## Reproduce
From `production/30s/2026-12-01-english-28/` (`$S` = the scratchpad with the venvs and models; rebuild with `project/scripts/setup.sh` steps if empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english28-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english28-01-thumbnail.png`

## Next
Await review. Nothing else is queued. No automation was created and nothing was uploaded or published.
