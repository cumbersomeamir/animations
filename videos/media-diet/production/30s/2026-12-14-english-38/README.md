# Media Diet · 30 s English episode 38 — "5.5 hours, nonstop."

English narration and English captions in the approved English voice.

**Style.** A **Layered Tech Cutaway** paper diorama (context/11), following:
- the approved feedback rules (context/26, including the 17 Nov addendum);
- context/11's rule of no decorative motion disconnected from the narration and no ambient particles;
- the cover direction of batches 29–38: two frame-zero candidates compared at 160 px, one focal point, a spare large hook.

**Story.** On 11 Dec 2026, Energy Singularity's HH70, an all-high-temperature-superconducting tokamak in Shanghai, held a steady plasma
for 19,835 s. That beat the 18,974 s record TRIAM-1M had held since 2003 by about 14 minutes (company release, 11 Dec 2026; Interesting
Engineering, 13 Dec 2026).

**Mechanism.** On long pulses, atoms released from the wall build up in the plasma and radiate its heat away, and they can make the
plasma collapse. An AI real-time control system gives early warning and adjusts. No electricity or net energy gain was shown.

Brief, script and storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (a copy of `../../../context/53-production-30s-english38-01.md`). Candidates,
facts, recency and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english38-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english38-01.jpg` | separate vertical thumbnail (1080×1920, JPEG). Frame 0 is the winning candidate B: a close view of the cut face of the tokamak vessel, with the glowing plasma cross-section inside the tiled steel wall, framed by an amber coil, under "5.5 HOURS, / NONSTOP" |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts, recency · provenance · verification (contact sheets and frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected whole-machine candidate, for comparison only) |
| `audio/narration/` · `build/` | committed Kokoro English takes · build, render, audio and QA scripts |

**Dependencies.** `node_modules`, `.cache/venv` and `.cache/models` are symlinks to the copies installed for episode 29
(`../2026-12-02-english-29`; that README has the install commands).

**Rebuild.** `bash build/build.sh`; `SKIP_FRAMES=1` reuses `frames/`.

**Parallel render** (4 shells):

```bash
bash build/render_chunks.sh 0 240 480 720
```

```bash
bash build/render_chunks.sh 60 300 540 780
```

```bash
bash build/render_chunks.sh 120 360 600 840
```

```bash
bash build/render_chunks.sh 180 420 660
```

**Thumbnail.** Render the PNG, then convert it to JPEG:

```bash
node build/thumb.mjs <out>.png
```

```bash
ffmpeg -i <out>.png -q:v 2 thumbnail-english38-01.jpg
```
