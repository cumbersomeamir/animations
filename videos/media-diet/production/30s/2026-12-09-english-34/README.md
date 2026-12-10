# Media Diet · 30 s English episode 34 — "912 miles, no refill?"

English narration + English captions, approved English voice. Style: **Layered Tech Cutaway** paper diorama (context/11) under the approved
feedback rules (context/26 incl. the 17 Nov addendum) and the cover direction of batches 29–34 (two frame-zero candidates at 160 px; one
focal point; spare large hook). Story: Hyundai Motor Company (9 Dec 2026) — NEXO set the Guinness World Record for the longest distance by
a hydrogen fuel-cell car without refueling, 1,468.95 km (912 miles) in Japan, more than twice its 720 km certified range in Korea and past
Toyota's 1,360.4 km record of 2021. Mechanism (US DOE "Fuel Cells" / "Parts of a Fuel Cell"; AFDC): the anode catalyst splits hydrogen
into protons and electrons; only protons cross the membrane, so electrons detour through the motor; both meet oxygen as water; a battery
adds bursts of power and recaptures braking energy.
Brief/script/storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (copy of `../../../context/49-production-30s-english34-01.md`); candidates, facts
and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english34-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english34-01.jpg` | separate vertical thumbnail (1080×1920, JPEG): frame 0 = the winning frame-zero candidate A (glowing cutaway hydrogen SUV with tanks, fuel cell and battery, "912 MILES, / NO REFILL?") |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts · provenance · verification (contact sheets/frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected inside-one-cell candidate for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio, QA scripts |

Dependencies: `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; see that README for the install commands). Rebuild: `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.
Parallel render: `bash build/render_chunks.sh 0 60 120 180 240` (and 300…540, 600…840 in two more shells).
Thumbnail: `node build/thumb.mjs <out>.png`, then `ffmpeg -i <out>.png -q:v 2 thumbnail-english34-01.jpg`.
