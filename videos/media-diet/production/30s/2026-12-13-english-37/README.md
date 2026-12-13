# Media Diet · 30 s English episode 37 — "Bendy beats stiff."

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum; context/11: no decorative motion disconnected from narration, no ambient particles)
and the cover direction of batches 29–37 (two frame-zero candidates at 160 px; one focal point; spare large hook). Story: University of
Michigan engineers (Silwal, Karani, Sareen; Journal of Fluids Engineering, published online 27 Nov 2026; preprint arXiv:2608.06561; New
Atlas, 12 Dec 2026) heaved a small fin in a still-water channel with rigid, fully flexible and half-flexible tails. The fully flexible tail
gave the most thrust per unit of drive power in every condition, up to ~164 % more than the rigid one. Mechanism: each stroke sheds
vortices that form a jet; a rigid tail's vortices crowd together and decay, a lagging soft tail spaces them out and the jet lasts longer.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/52-production-30s-english37-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english37-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english37-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate A (robot boat pitched on a wave, two soft orange fins bent, green thrust arrows, "BENDY / BEATS STIFF") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected lab-fin macro candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render (4 shells): `bash build/render_chunks.sh 0 240 480 720`, `… 60 300 540 780`, `… 120 360 600 840`, `… 180 420 660`.
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english37-01.jpg`.
