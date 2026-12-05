# Media Diet · 30 s English episode 32 — "Faster than sound?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–32 (two frame-zero candidates at 160 px; one
focal point; spare large hook). Story: Bombardier (3 Dec 2026) — the Global 8000 holds two Guinness titles: fastest civilian aircraft
(Mach 0.95 top speed, fastest since Concorde) and fastest civilian test flight (Mach 1.031, NASA F/A-18 chase). Mechanism (NASA Glenn):
near Mach 1 air over the wing goes supersonic, a shock wave forms and drag jumps — the sound barrier — so jets don't cruise near Mach 1.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/47-production-30s-english32-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english32-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english32-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate B (Mach gauge, needle past 1.0, "1.031", "FASTER THAN / SOUND?") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected jet-in-a-vapour-cone candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english32-01.jpg`.
