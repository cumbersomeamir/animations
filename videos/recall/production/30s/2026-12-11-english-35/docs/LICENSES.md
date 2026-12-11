# Licence and provenance notes — Recall english-35

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E34 folder (`2026-12-09-english-34`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant hook-and-loop cut-away (hook tape with J hooks, loop tape with U loops, lime cut edges, pull arrows), the peel/catch/release model, and the café two-strip strap (`web/hookloop.js`, `web/choreo.js`) | procedural geometry and deterministic functions in code | original; generic, unbranded (no trademark shown or spoken); no imported images or models |
| Music and SFX (peel crackle, release clicks, fabric strain, catch clicks, spring twang, ticks) | synthesised in `audio/mix.py` (numpy/scipy); release clicks timed from the renderer's own release solution (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | de Mestral and Velcro patents, Jeffries & Lentink (ASME), Pugno (APL), Velcro Companies, Lemelson-MIT — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
