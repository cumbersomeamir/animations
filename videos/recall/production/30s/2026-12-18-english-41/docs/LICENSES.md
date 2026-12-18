# Licence and provenance notes — Recall english-41

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E40 folder (`2026-12-16-english-40`: renderer with the explicit composite, café, performer with the E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill, QA scripts, score engine and loudness chain) | original, Recall project |
| Giant cut-away self-winding watch and the café wrist watch (case with a cut wedge, caseback, plate, rotor, bearing, reversing wheels, reduction wheel, ratchet wheel and click, barrel with the mainspring, balance, strap) (`web/watch.js`, `web/choreo.js`, `web/main.js`, `web/overlay.js`) | procedural geometry and deterministic functions in code (gear meshing angles; a fixed-step rotor simulation) | original; generic, unbranded; no imported images or models |
| Café set, performer | the same original low-poly set and character as feedback round 01; legs/shoes at runtime as in E13; forearm roll added for the wrist lift | original |
| Music and SFX (rotor bearing whirr, pawl ticks, balance ticks, caseback tink, footsteps, arm-swing whooshes, spring creak, unwind tone, tag ticks, pings, chimes) | synthesised in `audio/mix.py` (numpy/scipy); timed from the renderer's own events (`build/physics.json`: key times, pawl-tick times, rotor speed envelope) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | ETA 2824-2 / 7750 documents and product pages; patents US6543929B1, US10338527B2, EP4121822A1, US9811053B2, US8573832B2, US4057885A, US1576120A; Seiko Museum; Horopedia — see `docs/SOURCES.md` | cited only; no manufacturer logos or drawings used |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
