# Licence and provenance notes — Recall english-31

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E30 folder (`2026-12-03-english-30`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain); E28's shrinking-roll formula and spiral ribbon | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant retractor cut-away (frame plate and base, guide slot, spool and webbing roll, lock teeth wheel, toothed sensor wheel with marks and cam pin, lock pawl and cam link, ball sensor with cup and arm, rewind spring cassette, webbing with lime edges, contact glow) and the café desk demo retractor (`web/retractor.js`) | procedural geometry in code | original; generic, unbranded; not any maker's retractor; no imported images or models |
| Music and SFX (belt locks, webbing whirs, clicks, ball roll, spring creaks, ticks) | synthesised in `audio/mix.py` (numpy/scipy) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | FMVSS No. 209, 71 FR 51522, EU Directive 2000/3/EC, UNECE GRSP/2009/6, retractor patents — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
