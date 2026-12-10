# Source — Tensorblue 30s english-34 · episode 01 (UPLOADED. SIDEWAYS? why a photo turns sideways after upload)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/photo.mjs` | Our own "photo": a lighthouse drawn in code with the site palette. The amber lamp (`#FFB900`) is the only amber in the picture, so step 3 can find which side is up. |
| `demo/orient_make.mjs` | Test step 1 (Node + `@napi-rs/canvas`). Draws the photo upright (600×800), stores its pixels turned 90° counter-clockwise (800×600) as a JPEG, and writes `tagged.jpg` with our own 36-byte Exif APP1 segment: IFD0 holds one entry, Orientation (274, `0x0112`) SHORT = 6. `stripped.jpg` is the same JPEG with that segment removed. Records sizes, hashes and that the image data is byte-identical in `demo/out/make.json`. |
| `demo/orient_pillow.py` | Test step 2 (Pillow 12.0.0, `requirements-pillow.txt`). Reads both files back (size, Orientation), applies `ImageOps.exif_transpose` and saves `fixed.jpg` (600×800, no Orientation tag). Writes `demo/out/pillow.json`. |
| `demo/orient_browser.mjs` | Test step 3 (the pre-installed Playwright Chromium, default CSS). Lays out the three files, records each laid-out size, screenshots each `<img>` and finds which side the amber lamp is on. Writes `demo/out/browser.json` and `shot-*.png`. The proof card shows these screenshots unedited. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override and `exif` → /ˈɛɡzɪf/. |
| `scene.mjs` | The stage. **Props:** the printed photo (white border), the amber Orientation tag, the iPhone with its viewfinder, the Gallery and Uploaded screens, the proof card, the pixel-grid print and the Pillow code card. **Truth checks:** reads `demo/out/{make,pillow,browser}.json` and stops if the tag value, the stripped bytes, the Pillow sizes or the browser results change. The browser name on screen comes from `browser.json`. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen single Uploaded card) or `B` (the rejected two-card candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, blue wipes into new sets, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each desk shot's camera (fixed viewing direction, principal point x 510) so its props fill the target box; optional JSON argument overrides viewing directions. The results are pasted into `CAM` in `scene.mjs`. |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261209, 8 chords, F major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
```
```bash
node demo/orient_make.mjs
```
```bash
python3.12 -m venv pilenv && pilenv/bin/pip install -r requirements-pillow.txt && pilenv/bin/python demo/orient_pillow.py && rm -rf pilenv
```
```bash
node demo/orient_browser.mjs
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
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
```
```bash
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english34-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english34-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english34-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english34-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

`demo/out/` holds the committed test results. The JPEG encoder is `@napi-rs/canvas` 1.1.0, so rebuilt JPEG bytes can differ with another version. The scene checks the facts (tag, sizes, upright/sideways), not the hashes.
