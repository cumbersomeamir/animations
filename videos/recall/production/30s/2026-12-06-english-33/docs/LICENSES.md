# Licence and provenance notes — Recall english-33

| item | origin | licence / status |
|---|---|---|
| Scene, props, choreography, overlay (incl. the frame-0 title), thumbnail, audio and QA code (`web/`, `audio/mix.py`, `qa/`, `make_caption.py`, `make_timeline.py`) | written in this session, adapted from this app's own E32 folder (`2026-12-05-english-32`: renderer with the explicit composite, café, performer with E13 legs, caption pill, frame-0 title, tags, thumbnail step with the pill above the hook, QA scripts, score engine and loudness chain) | original, Recall project |
| Café set, performer | the same original low-poly set and character as feedback round 01 (code identical); legs/shoes at runtime as in E13 | original |
| Giant pin-tumbler cut-away (shell with chambers, plug with keyway, front face with index mark, cam, key pins, driver pins, springs rebuilt per frame, shear line, jam markers, right/wrong/copy keys with profiles rebuilt per frame) and the café lock box (`web/lock.js`) | procedural geometry in code | original; generic, unbranded; not any maker's lock or key; no imported images or models |
| Music and SFX (lock turns and cam clunks, key slides with pin ticks, jam rattles, spring creaks, whooshes, blips, ticks) | synthesised in `audio/mix.py` (numpy/scipy) | original |
| **English narration** | Kokoro-82M v1.0 ONNX (model.onnx sha256 8fbea51e…34cb, verified) with the established Recall voice blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; newly generated for this script | Apache-2.0 model and voices; no cloned or celebrity voice |
| English ASR check | faster-whisper 1.2.1 with Whisper base.en, local CPU | MIT; QA only |
| three.js 0.186.1, @fontsource/fredoka 5.3.0 | npm registry (from the committed lockfile) | MIT / SIL OFL 1.1 |
| Playwright 1.63 + Chromium, FFmpeg 6.1.1 | preinstalled system tools | Apache-2.0 / BSD; tool use |
| Recall icon | `videos/recall/assets/icon.png`, approved asset (sha256 c059d0e0…2962) | the app's own mark (end pill, thumbnail) |
| Facts | pin-tumbler patents (Yale 1861/1865, Dolev, Newfrey, Sloth), ALOA — see `docs/SOURCES.md` | cited only |

No paid APIs, subscriptions, secrets, Blender or unreviewed third-party scripts were used.
