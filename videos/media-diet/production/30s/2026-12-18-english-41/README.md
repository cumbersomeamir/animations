# Media Diet · 30 s English episode 41 — "Nuclear clock."

English narration and English captions in the approved English voice.

**Style.** A **Layered Tech Cutaway** paper diorama (context/11), following:
- the approved feedback rules (context/26, including the 17 Nov addendum);
- context/11's rule of no decorative motion disconnected from the narration and no ambient particles;
- the cover direction of batches 29–41: two frame-zero candidates compared at 160 px, one focal point, a spare large hook.

**Story.** On 17 Dec 2026 Physics World named the first nuclear clocks its 2026 Breakthrough of the Year. Top clocks tick with
light that makes electrons jump, but outer electrons get nudged by stray fields. The nucleus, about 100,000 times smaller (Physics
World), is far harder to nudge. Thorium-229's nucleus flips with ultraviolet laser light, tuned to within a millionth of an electron
volt (PTB). In Vienna, a thorium clock ran on its own for over 24 hours (PTB / TU Wien, Nature, 7 Oct 2026).

Brief, script and storyboard: `BRIEF-SCRIPT-STORYBOARD.md` (a copy of `../../../context/56-production-30s-english41-01.md`). Candidates,
facts, recency and what is not claimed: `SOURCES.md`.

| path | what |
|---|---|
| `media-diet-30s-english41-01.mp4` | final film (30.000 s, 900 frames, 1080×1920, H.264 CRF 20 + AAC, audio tagged `eng`) |
| `thumbnail-english41-01.jpg` | separate vertical thumbnail (1080×1920, JPEG). Frame 0 is the winning candidate B: a bench where a violet laser beam lights a crystal on a post, before a 24-hour dial and a green lock lamp, under "NUCLEAR / CLOCK" |
| `publishing-caption.txt` | caption matching the final narration, with the dated, attributed facts |
| `SOURCES.md` · `LICENSES.md` · `QA.md` · `qa/` | candidates, facts, recency · provenance · verification (contact sheets and frames as JPEG) |
| `src/film.js` · `src/timeline.json` · `src/data/` | three.js paper diorama and timing (`?hook=A` renders the rejected atom cut-away candidate, for comparison only) |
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
ffmpeg -i <out>.png -q:v 2 thumbnail-english41-01.jpg
```
