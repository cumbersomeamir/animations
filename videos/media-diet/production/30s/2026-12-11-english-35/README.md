# Media Diet · 30 s English episode 35 — "A battery of air?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–35 (two frame-zero candidates at 160 px; one
focal point; spare large hook). Story: Science and Technology Daily and CCTV News (10 Dec 2026), citing China Energy Engineering (CEEC) —
the 350 MW "Nengchu-1" compressed-air energy storage plant in Tai'an, Shandong made its first grid connection: one non-supplementary-fired
salt-cavern unit, 8 h to store, 4 h to release, 1.4 million kWh per full charge, system efficiency over 70%, cavern about 1,000 m down.
Mechanism (CEEC/CCTV; PNNL "Compressed Air Energy Storage"): spare power compresses air into the cavern; the compression heat is kept in
hot-water tanks; at peak demand the released air is reheated by that heat and expands through a turbine-generator; no fuel is burned.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/50-production-30s-english35-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english35-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english35-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate A (full paper cutaway: surface plant, 1 km shaft, glowing air-filled salt cavern, "A BATTERY / OF AIR?") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected close-on-the-cavern candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english35-01.jpg`.
