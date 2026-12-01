# Licence and provenance notes — Recall english-27

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E26 folder (`2026-11-29-english-26`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, arrows, thumbnail step, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant float-valve cistern cut-away and the small low-level cistern (`web/cistern.js`: tank, water, inlet riser, brass valve body, plunger and washer, lever with jointed arm, lime hollow float, stream and ripples, overflow pipe, flapper, fill lines) and the restroom (tiles, bowl, flush pipe, lid, lime lever) | procedural geometry in code | original; generic, unbranded; not any maker's valve; no imported images or models |
| Music and SFX (incl. water fill texture, flush rush/gurgle, lever clunk, valve shut, ticks, arrow whooshes) | synthesised in `audio/mix.py` (numpy/scipy) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, re-downloaded and verified on 2026-12-01 after a container reset; voices rebuilt; E26's committed narration reproduced byte-identically) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98 | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (reinstalled with `npm ci` from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | ball-cock patents, US EPA, Fluidmaster — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
