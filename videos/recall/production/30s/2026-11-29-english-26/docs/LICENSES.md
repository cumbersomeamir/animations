# Licence and provenance notes — Recall english-26

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E25 folder (`2026-11-27-english-25`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant click-pen cut-away (ridged sleeve with ledges and long channels, lime cam with lugs, push button with slanted teeth, ink tube, collar, return spring, lime barrel and tip cone, the traced path) and the small café pen (`web/pen.js`) | procedural geometry in code | original; generic, unbranded; not any maker's pen; no imported images or models |
| Music and SFX (incl. pen snaps, cam slides, spring rings, ticks, blips) | synthesised in `audio/mix.py` (numpy/scipy) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (cached model.onnx, sha256 8fbea51e…34cb) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | US Patents 3,137,276 (Weisser) and 5,918,993 (Mitsubishi Pencil), via Google Patents — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
