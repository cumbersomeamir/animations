# Media Diet · 30 s English episode 39 — "Built with no anode."

English narration and English captions in the approved English voice.

**Style.** A **Layered Tech Cutaway** paper diorama (context/11), following:
- the approved feedback rules (context/26, including the 17 Nov addendum);
- context/11's rule of no decorative motion disconnected from the narration and no ambient particles;
- the cover direction of batches 29–39: two frame-zero candidates compared at 160 px, one focal point, a spare large hook.

**Story.** An anode-free lithium-metal cell is assembled without an anode: on the first charge, lithium from the cathode plates onto
bare copper. It piles up unevenly and the lumps react away lithium. On 14 Dec 2026 KAIST announced a fix that acts before the first
charge: added LiBF4, whose BF4 anions stick to the copper first and form an even layer (KAIST compares it to priming a wall), so lithium
deposits flat and dense. After 100 cycles their 1.29 Ah pouch cell delivered 2.6× the discharge capacity of the standard-electrolyte
cell (KAIST release, 14 Dec 2026; Nature Communications, doi 10.1038/s41467-026-79429-1; Interesting Engineering, 15 Dec 2026).

Brief, script and storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (a copy of `../../../context/54-production-30s-english39-01.md`). Candidates,
facts, recency and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english39-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english39-01.jpg` | separate vertical thumbnail (1080×1920, JPEG). Frame 0 is the winning candidate A: the whole cross-section of an anode-free cell (cathode full of lithium dots, separator, electrolyte, bare copper foil) with a glowing gold dashed outline marking the empty place where an anode would sit, under "BUILT WITH / NO ANODE" |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts, recency · provenance · verification (contact sheets and frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=B` renders the rejected three-quarter close-up candidate, for comparison only) |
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
ffmpeg -i <out>.png -q:v 2 thumbnail-english39-01.jpg
```
