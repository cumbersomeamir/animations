# Licence and provenance notes — Recall english-37

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E36 folder (`2026-12-12-english-36`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain) | original, Recall project |
| Elevator car | adapted from this app's own E13 car (`2026-11-13-english-13/web/lowpoly.js`: wood panels, lime stripe, handrail, cut-away walls), now with a back sling, crosshead and ropes | original, Recall project |
| Shaft cut-away, landing vanes, the two-beam slot sensor, beam logic, café lift (`web/elevator.js`, `web/choreo.js`, `web/main.js`) | procedural geometry and deterministic functions in code | original; generic, unbranded; no imported images or models |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13 (now hinged at the hip); this episode splits the back wall around a lift opening | original |
| Music and SFX (machine hum, beam hum, cut/clear blips, brake clunk, lift chime, door slide, footsteps, rope creak, chimes, ticks) | synthesised in `audio/mix.py` (numpy/scipy); timed from the renderer's own event times (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | patents US4750592A, US4245721A, US5509505A, US4976338A, US4337846A; MCE/Nidec and Monarch manuals; ASME A17.1-2004; Cal. Code Regs. T8 §3009; 2010 ADA Standards — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
