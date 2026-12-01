# Media Diet · 30 s English episode 28 — "Same Switch 2. One battery's glued in. One isn't."

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum). Story: iFixit tore down Nintendo's revised European Switch 2 (reported by The Verge,
30 Nov 2026). Before/after on the same console: the launch model's battery sits on adhesive foam that took pry tools and isopropyl alcohol
to free (iFixit, 2025); the revised EU model's battery comes out with a standard Phillips screwdriver. Cause: the EU Battery Regulation's
user-replaceable rule (applies 18 Feb 2027). Payoff: a worn battery becomes a home fix — in Europe only, for now. Brief/script/storyboard:
`BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/43-production-30s-english28-01.md`); candidates, facts and what is not claimed:
`SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english28-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english28-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 ("SAME SWITCH 2. / ONE BATTERY'S GLUED IN." over the glued and the screwed console) |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Produced in RAM because the container's disk is full (see context/43 "Operational"): sparse partial clone at `/dev/shm/repo28`,
`node_modules/three`, `@fontsource/*`, `.cache/models` and `.cache/venv` symlinked read-only to the existing copies on disk.
Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`. Parallel render with Chromium temp files in RAM:
`TMPDIR=/dev/shm/md-e28/tmp bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs /dev/shm/md-e28/thumbnail-english28-01.png`, then `ffmpeg -i … -q:v 2 thumbnail-english28-01.jpg`.
