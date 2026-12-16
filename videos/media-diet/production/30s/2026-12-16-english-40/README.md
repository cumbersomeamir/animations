# Media Diet · 30 s English episode 40 — "A fourth color."

English narration and English captions in the approved English voice.

**Style.** A **Layered Tech Cutaway** paper diorama (context/11), following:
- the approved feedback rules (context/26, including the 17 Nov addendum);
- context/11's rule of no decorative motion disconnected from the narration and no ambient particles;
- the cover direction of batches 29–40: two frame-zero candidates compared at 160 px, one focal point, a spare large hook.

**Story.** Most screens mix every shade from red, green and blue light, and three lights can only reach the colors inside their
triangle on the color chart; vivid sea and sky blue-greens fall outside it. On 16 Dec 2026 LG Electronics unveiled its Quad Color Micro
RGB AI TV (MRGB99, 116-inch), which adds cyan light sources beside red, green and blue: a fourth corner stretches the triangle toward
those shades. LG puts its color area at up to 130 % of BT.2020 (LG claim, based on color-gamut area ratio; LG release, 16 Dec 2026;
The Verge, 16 Dec 2026).

Brief, script and storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (a copy of `../../../context/55-production-30s-english40-01.md`). Candidates,
facts, recency and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english40-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english40-01.jpg` | separate vertical thumbnail (1080×1920, JPEG). Frame 0 is the winning candidate B: the color chart on its easel, the red-green-blue triangle stretched by a glowing cyan pin into a four-corner shape, under "A FOURTH / COLOR" |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts, recency · provenance · verification (contact sheets and frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected LED-backlight macro candidate, for comparison only) |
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
ffmpeg -i <out>.png -q:v 2 thumbnail-english40-01.jpg
```
