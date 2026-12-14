# Source — Tensorblue 30s english-38 · episode 01 (SHRINK IT. KEEP THE TOWER: seam carving, content-aware image resizing)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20; one addition this round, below). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/seam.mjs` | Our minimal seam-carving model, Node built-ins only, after Avidan & Shamir (SIGGRAPH 2007). **Picture:** our own synthetic 80 × 60 dusk scene (sky, sea, a lighthouse on a rock, a sailing boat), with a label per pixel so removals can be counted; a ±2 deterministic grain breaks ties in flat areas. **Energy:** e1 = \|dI/dx\| + \|dI/dy\| summed over R, G, B. **Seam:** dynamic programming, M(x, y) = e(x, y) + min of the three neighbours above; backtrack from the minimum of the last row (leftmost on ties). **Carve:** remove the seam and recompute the energy, n times. **Plain scaling** for comparison: nearest-neighbour horizontal resample. Educational demo only; not meant for reuse in a product. |
| `demo/seam_test.mjs` | The test: carve 32 vertical seams (80 → 48 columns, 40 % narrower) and scale the same picture to 48 columns. Asserts every number the video uses and writes `demo/out/seam-test.json` (deterministic; a rerun is checked byte for byte). With `PPM=<dir>` it also writes PPM images for inspection. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. "2007" is written "twenty oh seven" for the voice; captions show "2007". |
| `scene.mjs` | The stage. **Props:** the picture tile on its plinth (textures drawn from the test's own pixels at every step), the squeeze jaws, the paper card (our own title-page design), the energy face, the split halves along the real first seam with its 60 pixel cubes, the 31 further seams carved live, the original-width footprint, the plain-scaled tile, width tags, the ImageMagick docs card. **Truth checks:** recomputes the carve and stops unless the SHA-256 of the original, carved and scaled pictures, the widths (8 / 8 / 5 px), the seam count, the energy figures and the first seam's path all match `demo/out/seam-test.json`. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen split-open close-up) or `B` (the rejected side-by-side result, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time (never during a wipe), captions at y 280–460, blue wipes, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `toy3d.mjs` | As before, plus an optional `ccw: true` for `extrude()`: wall normals come from the outline's counter-clockwise winding, so the stair-stepped halves of the split picture shade and cull their cut walls correctly (the default centre-based test is unchanged). |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so its props fill the target box; an optional JSON argument overrides viewing directions. Defaults are in the file; the results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261214, 9 chords, E major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
```
```bash
node demo/seam_test.mjs
```
```bash
python3.12 -m venv venv && . venv/bin/activate
```
```bash
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
```
```bash
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
```
```bash
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
```
```bash
node qa.mjs ../qa/pixel-qa.json
```
```bash
node color-extent.mjs 0:29.9:0.1 --summary
```
```bash
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
```
```bash
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english38-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english38-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english38-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english38-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

Run `qa.mjs` and `color-extent.mjs` one at a time: together they can run out of memory.

`demo/out/` holds the committed test result. The test makes no network requests.
