# Media Diet · 30 s English episode 36 — "One wheel short."

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–36 (two frame-zero candidates at 160 px; one
focal point; spare large hook). Story: NASA (Mars Exploration blog, 8 Dec 2026; Perseverance update, 11 Dec 2026) — the 2001 Mars Odyssey
orbiter ended its mission after more than 25 years at Mars: engineers sent the end-of-mission command sequence on 7 Dec 2026. It launched
with four reaction wheels; one failed in 2013 and a second in early November 2026, leaving two, while at least three are needed to orient
it; the hydrazine thrusters that could stand in were almost out of fuel (tank-pressure drop on 6 Dec). Mechanism (NASA/JPL, 2023): the
wheels spin inside the body and their torque turns the spacecraft the opposite way.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/51-production-30s-english36-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english36-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english36-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate B (close inside the see-through body: four reaction wheels, two crossed out in red, two spinning, "ONE WHEEL / SHORT.") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected Odyssey-in-front-of-Mars candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english36-01.jpg`.
