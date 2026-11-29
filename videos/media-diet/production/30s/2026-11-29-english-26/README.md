# Media Diet · 30 s English episode 26 — "Fourteen hundred tonnes. Five centimeters to spare."

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum). Story: on 26 Nov 2026 ITER lowered its seventh tokamak sector module (~1,400 t with
rig) between two installed modules with < 5 cm per side. Mechanism: wedges narrow toward the centre, so lowering it 140 mm outward opens
≈ 48 mm on each side (140 × sin 20°); stops damp the hanging load's 10–15 mm swing; in-pit tables then slide it home to 0.5 mm.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/41-production-30s-english26-01.md`); candidates, facts and
what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english26-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english26-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 ("1,400 TONNES. / 5 CM TO SPARE.") |
| `publishing-caption.txt` | caption matching the final narration, with the dated source and measurements |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Produced in RAM because the container's disk is full (see context/41 "Operational"): sparse partial clone at `/dev/shm/repo26`,
`node_modules/three`, `@fontsource/*`, `.cache/models` and `.cache/venv` symlinked read-only to the existing copies on disk.
Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`. Parallel render with Chromium temp files in RAM:
`TMPDIR=/dev/shm/md-e26/tmp bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs /dev/shm/md-e26/thumbnail-english26-01.png`, then `ffmpeg -i … -q:v 2 thumbnail-english26-01.jpg`.
