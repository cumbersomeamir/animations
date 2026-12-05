# Source — Tensorblue 30s english-32 · episode 01 (PAN BACK. 0 DOWNLOADS? map tiles reused as you pan)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/citymap.mjs` | Our own procedural night city drawn as standard 256 × 256 web-map tiles at zoom 15 (streets, blocks, parks, a river, a boulevard; seeded hash; tensorblue.com colours only). Geometry is global; drawing is tile-local and clipped, so tiles are seamless. No third-party map data or style. |
| `demo/tile_test.mjs` | Runs **real Leaflet 1.9.4** (npm, pinned) in the container's pre-installed headless Chromium (Playwright, not a project dependency). A local 127.0.0.1 server serves `demo/citymap.mjs` tiles at `/tiles/{z}/{x}/{y}.png` and counts every request. One pan path (right, back, twice around a 2 × 2 block, then a 6-tile jump and back) runs in three fresh browser contexts: `cached` (keepBuffer 2, `max-age=604800`), `http_cache_only` (keepBuffer 0, same header), `no_cache` (keepBuffer 0, `no-store`). Writes `demo/out/tile-test.json` plus two screenshots of the real Leaflet page. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. The accepted `Tensorblue` override; L6 speaks "Open Street Map's" via its `tts` text. "Building a map?" is its own line. |
| `scene.mjs` | The stage. **Props:** an inclined map board of real tiles from `citymap.mjs`, empty slots for tiles not loaded yet, the phone frame (the test's 390 × 844 viewport to scale), the address card, the proof counters, the policy slip. **Truth checks:** reads `demo/out/tile-test.json` and asserts the zoom, centre, step counts (12 / 4 / 0) and totals (30 / 76); the opening tile range equals the test's; in the proof shot the tiles dropped at each step are exactly the tiles the test downloaded. **Thumbnail switch:** `HOOK_VARIANT=B` (default, the chosen held-tile thumbnail) or `A` (the rejected board candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction) so its tiles and phone-frame positions fill x 120–900 above y 1525; the results are pasted into `CAM` in `scene.mjs` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261205, 8 chords, E-flat major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
node demo/tile_test.mjs demo/out           # needs Playwright + Chromium (pre-installed in the build container)
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node qa.mjs ../qa/pixel-qa.json
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english32-01.mp4 ../qa
python asr.py ../tensorblue-30s-english32-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
node transitions.mjs ../tensorblue-30s-english32-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english32-01-thumbnail.png
# thumbnail candidates for the phone-grid comparison (only B is exported):
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png
```
