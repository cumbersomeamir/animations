# Media Diet · 30 s English episode 27 — "A thousand-degree fire. Ten minutes. Still walking."

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum). Story: on 25 Nov 2026 a robot dog wearing a 5–6 mm suit adapted from Long March 5
rocket thermal protection worked ~10 minutes in a ~1,000 °C fire at a Suzhou fire station. Mechanism: layers that reflect heat, block it
and char to absorb it; measured (developers' figure): battery bay ~45 °C vs the ~200 °C danger level for lithium cells. Payoff: the
fabric is next meant for firefighters. Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of
`../../../context/42-production-30s-english27-01.md`); candidates, facts and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english27-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english27-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 ("1,000°C FIRE. 10 MINUTES. / STILL WALKING.") |
| `publishing-caption.txt` | caption matching the final narration, with the dated test and attributed figures |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Produced in RAM because the container's disk is full (see context/42 "Operational"): sparse partial clone at `/dev/shm/repo27`,
`node_modules/three`, `@fontsource/*`, `.cache/models` and `.cache/venv` symlinked read-only to the existing copies on disk.
Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`. Parallel render with Chromium temp files in RAM:
`TMPDIR=/dev/shm/md-e27/tmp bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs /dev/shm/md-e27/thumbnail-english27-01.png`, then `ffmpeg -i … -q:v 2 thumbnail-english27-01.jpg`.
