# Licence and provenance notes — Recall english-39

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E38 folder (`2026-12-14-english-38`: renderer with the explicit composite, café, performer with the E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain); the small café tape measure adapted from this app's E28 (`2026-12-01-english-28/web/tape.js`) | original, Recall project |
| Giant tape-hook cut-away (blade with graduations, hook, rivet, slot, case, board, wall, zero line, arrows, brackets) (`web/hook.js`, `web/choreo.js`, `web/main.js`, `web/overlay.js`) | procedural geometry and deterministic functions in code | original; generic, unbranded; no imported images or models |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13 | original |
| Music and SFX (slide clack, blade scrape, edge/wall taps, bending creak, ticks, pings, chimes) | synthesised in `audio/mix.py` (numpy/scipy); timed from the renderer's own event times (`build/physics.json`) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | patents US4930227A, US5010657A, US5699623A, US6032379A, US7627958B2, US9032639B2, US4466194A; Fine Homebuilding "25' Tapes"; IFLScience (quoting Stanley); Rockler; OIML R 35-1 — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
