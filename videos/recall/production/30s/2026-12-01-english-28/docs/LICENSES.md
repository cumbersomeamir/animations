# Licence and provenance notes — Recall english-28

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E27 folder (`2026-11-30-english-27`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, arrows, thumbnail step, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant tape-measure cut-away (lime case, post, reel and flange, wound tape roll, spiral spring ribbon rebuilt per frame, tape with ticks, hook, anvil, lock slide, link and shoe) and the small café tape measure (`web/tape.js`) | procedural geometry in code | original; generic, unbranded; not any maker's tape; no imported images or models |
| Music and SFX (incl. tape whirs, lock clicks, shoe thunk, spring creak, hook clacks, ticks, arrow whooshes) | synthesised in `audio/mix.py` (numpy/scipy) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | tape-measure patents (Milwaukee, Cooper/Apex, Stanley, Stanley-Mabo) — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
