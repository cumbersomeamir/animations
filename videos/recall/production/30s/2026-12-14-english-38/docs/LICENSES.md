# Licence and provenance notes — Recall english-38

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E37 folder (`2026-12-13-english-37`: renderer with the explicit composite, café, performer with the E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain) | original, Recall project |
| Giant rocker-switch cut-away, café wall switch and globe lamp, press arrow, spark and glow sprites (`web/switch.js`, `web/choreo.js`, `web/main.js`) | procedural geometry and deterministic functions in code (the plunger length is solved from the rocker and bar angles) | original; generic, unbranded; no imported images or models |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13; the back wall is solid again (E37's lift opening removed) | original |
| Music and SFX (snap click, spring strain, spark crackle, lamp on/off, wavering tone, ticks, chimes) | synthesised in `audio/mix.py` (numpy/scipy); timed from the renderer's own event times (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | patents US5207317, US3770920, US4221941, US2570281, US7468492B2, US4383149, US6215081B1; Omron basic-switch FAQ; Carling Technologies contacts page; OSHA 29 CFR 1910.399; UL 20 scope — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
