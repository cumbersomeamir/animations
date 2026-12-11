# Source — Tensorblue 30s english-35 · episode 01 (SAME PAGE. NO CARD? why a shared link shows no preview card)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/ogimage.mjs` | Our own preview image (1200×630): a hiking landscape drawn in code with the site palette. No text. |
| `demo/preview_test.mjs` | The test (Node + `open-graph-scraper` 6.13.0 + the pre-installed Playwright Chromium). Serves the same note two ways from a local server: page A has 6 `og:` meta tags in the HTML it sends; page B sends `<title>Notes</title>` plus `<script src="/b/app.js">`, and `app.js` adds the same 6 tags and the same content in the browser. **Step 0:** raw HTML (bytes, `og:` tags, `<title>`, script). **Step 1:** a plain GET of each page (our "preview fetcher"), then `ogs({ html })` parses the HTML as sent. The library's SSRF protection refuses loopback addresses, so it gets the fetched HTML through its documented `html` option rather than the URL. **Step 2:** Chromium loads both pages (`networkidle`), reads the `og:` tags and title from the DOM and screenshots each page. Logs every request per phase. Asserts the facts and writes `demo/out/preview-test.json` (the port replaced by `http://test-server`, so reruns are byte-identical), `og.png` and `browser-a.png` / `browser-b.png`. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override and `OG` → /ˌOʤˈi/ (spelled out). |
| `scene.mjs` | The stage. **Props:** the server with its printed "HTML as sent" receipt, the `og:title` / `og:image` tiles, the phone and its chat bubble (link → card / gray), the amber `app.js` crate, the two Chromium windows, the library chip and the tag counts. **Truth checks:** reads `demo/out/preview-test.json` and stops if the tag counts (6 / 0), the scraper result, the identical screenshots or the request log change. The browser and library names on screen come from that JSON. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen single phone with card ✓ and gray bubble ✗) or `B` (the rejected browser-window candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, blue wipes into new sets, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each bench shot's camera (fixed viewing direction, principal point x 510) so its props fill the target box; an optional JSON argument overrides viewing directions. The results are pasted into `CAM` in `scene.mjs` (the hook is then lifted 42 px, noted there). |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261211, 7 chords, G major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
```
```bash
node demo/preview_test.mjs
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
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english35-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english35-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english35-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english35-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

`demo/out/` holds the committed test results. The screenshots come from the container's Chromium 157.0.8103.78; another browser build can render slightly different pixels. The scene checks the facts (tag counts, identical screenshots, which requests ran), not the PNG hashes.
