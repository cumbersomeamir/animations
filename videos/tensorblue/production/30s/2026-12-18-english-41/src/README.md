# Source — Tensorblue 30s english-41 · episode 01 (TYPED JAVASCRIPT, GOT JAVA?: stopping a slow old search response from replacing newer results)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (unchanged from english-38). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/search.mjs` | Our own search-as-you-type demo, Node built-ins only (`node:http`, global `fetch`, `AbortController`). **Server:** a local HTTP server on 127.0.0.1 answers `/search?q=…&id=…` after a delay we set per query (java 900 ms, javascript 200 ms) and logs what it received, answered, or saw cancelled. **Client:** sends "java" at 0 ms and "javascript" at 300 ms, numbering each request. **Strategies:** `naive` shows every answer as it arrives; `ids` shows an answer only if its id is still the latest one sent; `abort` aborts the previous request with `AbortController` when a new one starts. The log keeps the order of events, not times. Educational demo only. |
| `demo/search_test.mjs` | The test (10 checks). **Naive:** send#1 send#2 arrive#2 show#2 arrive#1 show#1, so the field says "javascript" while the list shows Java. **Request IDs:** send#1 send#2 arrive#2 show#2 arrive#1 ignore#1 (latest was 2), so the screen ends on JavaScript. **Abort:** send#1 abort#1 send#2 rejected#1 (AbortError) arrive#2 show#2; the server saw #1's connection close and never answered it. The same two requests are sent in every run. Writes `demo/out/search-test.json` (deterministic; reruns are byte-identical). |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. "Abort controller" is written as two words for the voice; captions and headlines show "AbortController". |
| `scene.mjs` | The stage. **Props:** the app card (search field with caret, "Results"/"Searching…", an ID chip #1 amber or #2 blue, three result rows or skeletons), two request lanes to a SERVER rack, request blocks (ID square plus query; answers carry result stripes), "LATEST #2", "IGNORED" and "ABORTED" tags, a green ✓, the React `useEffect` and MDN `AbortController.abort()` docs cards (our designs quoting the docs) and the payoff code card (our own sketch). **Truth checks:** reads `demo/out/search-test.json` and stops unless the three event orders, the AbortError, the naive screen (javascript / java), the fixed screens, the ignored answer's "latest 2" and the plan's queries and delays all match. Every block position comes from one demo-time race (`blk`, `fieldAt`, `resultsAt`) driven per shot by keyframes (`KF`); the fix shots rewind the broken timeline first, then replay it with the fix (`stratAt`). **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen app card: field "javascript", Java results, amber #1) or `B` (the rejected wide race, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, blue wipes, CTA, SFX list, thumbnail. Exports `KEYS` for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so the `KEYS` points fill the target box. New shot list: hookA0/A1, hookB0/B1, card, cardUp, wide, wideUp, mid, pay. Results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261218, 8 chords, C major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `toy3d.mjs`, `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in english-40, unchanged |

## Rebuild
```bash
npm ci
```
```bash
node demo/search_test.mjs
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
node color-extent.mjs 0:26.5:0.1 --summary
```
```bash
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
```
```bash
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english41-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english41-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english41-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english41-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

Run `qa.mjs` and `color-extent.mjs` one at a time: together they can run out of memory.

The test uses only Node built-ins (this build: Node v22.23.5) and talks only to its own server on 127.0.0.1. The delays are our settings; nothing here measures a real search service.
