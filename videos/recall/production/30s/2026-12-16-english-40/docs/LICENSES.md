# Licence and provenance notes — Recall english-40

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E39 folder (`2026-12-15-english-39`: renderer with the explicit composite, café, performer with the E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill, QA scripts, score engine and loudness chain); the café back-wall door opening follows this app's E37 lift opening | original, Recall project |
| Giant door-closer cut-away and café door (body, cover, oil, piston, rack, pinion, spring, needle valves, ports, flow dots, door, frame, slide-track arm) (`web/closer.js`, `web/choreo.js`, `web/main.js`, `web/overlay.js`) | procedural geometry and deterministic functions in code (arm kinematics and a time-integrated closing run) | original; generic, unbranded; no imported images or models |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13 | original |
| Music and SFX (oil hiss, port tick, latch click, check-valve ticks, screw turns, tag ticks, pings, chimes) | synthesised in `audio/mix.py` (numpy/scipy); timed from the renderer's own event times (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | patents US4378612A, US10858872B2, US5502874A, US4793023A, US3220047A, US4019220A; LCN 4050A / 4040XP, dormakaba 7300 / TS93 / TS Compakt, Norton 7500, GEZE TS 3000/5000 and Hager 5200 documents; 2010 ADA Standards (context) — see `docs/SOURCES.md` | cited only; no manufacturer logos or drawings used |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
