# Media Diet · 30 s English episode 33 — "Sails that spin?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–33 (two frame-zero candidates at 160 px; one
focal point; spare large hook). Story: CCTV News citing China State Shipbuilding Corporation (Global Times, 4 Dec 2026) — the world's
first roll-on/roll-off ship with six rotor sails, custom-built to carry Airbus aircraft parts, was delivered in Shanghai; in ideal seas the
sails can cut main-engine power 15–20 %. Mechanism (NASA Glenn, "Lift of a Rotating Cylinder"): the spinning surface drags the air along —
faster on one side, slower on the other — the airflow bends and the cylinder is pushed at 90° to the wind; on the ship that push points forward.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/48-production-30s-english33-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english33-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english33-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate B (one rotor from above, bent streamlines, green sideways push, "SAILS THAT / SPIN?") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected ship-rotors candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english33-01.jpg`.
