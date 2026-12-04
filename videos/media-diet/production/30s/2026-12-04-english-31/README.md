# Media Diet · 30 s English episode 31 — "Cement in twenty seconds?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–31 (macro of the real component; 2–5-word
question readable at 160 px). Story: UC Berkeley's microwave carbon-plasma method (Nature, issue of 3 Dec 2026): hair-thin carbon fibres
in the raw meal; microwaves drive charge to their tips; sparks merge into a ~2,400 °C plasma that melts the powder, which becomes clinker
within ~20 s (a kiln: ~1 h at ~1,450 °C). Payoff: with recycled concrete and clean power, CO2 falls about 90%. Brief/script/storyboard:
`BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/46-production-30s-english31-01.md`); candidates, facts and what is not claimed:
`SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english31-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english31-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate A (fibre tip erupting into plasma in the powder, "CEMENT IN / 20 SECONDS?") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected lab-microwave candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english31-01.jpg`.
