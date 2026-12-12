# Licence and provenance notes — Recall english-36

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E35 folder (`2026-12-11-english-35`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13; this episode adds a counter hand sink, tap and an open niche with a chrome trap (`web/lowpoly.js`, `web/trap.js`) | original |
| Giant trap cut-away (basin, tap, tailpiece, U-bend, outlet, trap arm, drain stack; clipped water levels, old/new water colour, stream, spill), the sewer-gas puff simulation and the evaporation wisps (`web/trap.js`, `web/choreo.js`, `web/main.js`) | procedural geometry and deterministic functions in code (the gas puffs: a seeded fixed-step simulation run once at setup) | original; generic, unbranded; no imported images or models |
| Music and SFX (tap streams, splashes, gurgles, sewer-gas murmur, sniff, evaporation hiss, chimes, clicks, ticks) | synthesised in `audio/mix.py` (numpy/scipy); water events timed from the renderer's own event times (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | International Plumbing Code 2024 (ICC), ICC Building Safety Journal, City of Phoenix Water Services, University of Pittsburgh EH&S, South Davis Sewer District — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
