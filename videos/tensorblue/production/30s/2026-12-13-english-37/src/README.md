# Source — Tensorblue 30s english-37 · episode 01 (WI-FI DIED AT 75%. NO RESTART: how a big upload resumes from the server's confirmed offset)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/upload_server.mjs` | Our small upload server on 127.0.0.1, modelled on the tus 1.0.0 core protocol, Node built-ins only. **Endpoints:** `POST /files` (`Upload-Length`) → 201 + `Location`; `HEAD` → 200 + `Upload-Offset` + `Cache-Control: no-store`; `PATCH` (`Upload-Offset`) → 204 + new `Upload-Offset`, or 409 Conflict if the offset is not the current one (the upload is unchanged). **Simplification (stated):** a PATCH body is stored only when it arrives whole. |
| `demo/upload_test.mjs` | The test. **File:** a deterministic 40,000,000-byte file in 10 PATCH chunks of 4,000,000 bytes. **The cut:** in chunk 8 the client writes 2,000,000 bytes and destroys the connection. **Then:** (1) a resume from the app's own counter (30,000,000) → 409, the server stays at 28,000,000; (2) HEAD → 28,000,000, chunks 8–10 → 204 up to 40,000,000; SHA-256 of the server's copy = original. **Output:** asserts every result and writes `demo/out/upload-test.json` without ports or timings, so reruns are byte-identical. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. |
| `scene.mjs` | The stage. **Props:** the phone (our generic "Uploading" screen, the Wi-Fi pill, the raised counter plate, the bar, the chunk tray), the server with ten bays and its "confirmed" panel, flying chunks, the cracked chunk 8, the tokens ("from 30 MB", "how much?", "28 MB"), the 409 stamp, the proof bricks and cards, and the payoff cards. **Truth checks:** reads `demo/out/upload-test.json` and stops if any number changes; the bench counters are checked against it too. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen phone close-up) or `B` (the rejected whole-bench candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time (never during a wipe), captions at y 280–460, blue wipes, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so its props fill the target box; an optional JSON argument overrides viewing directions. This round used `{"bench":[0,0.5,1],"hookB0":[0,0.5,1],"hookB1":[0.04,0.48,1],"drop":[0.03,0.45,1],"wrong":[-0.06,0.48,1],"ask":[0.02,0.5,1]}`. The results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261213, 8 chords, B♭ major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
```
```bash
node demo/upload_test.mjs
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
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english37-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english37-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english37-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english37-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

Run `qa.mjs` and `color-extent.mjs` one at a time: together they can run out of memory.

`demo/out/` holds the committed test result. The test talks only to 127.0.0.1 and makes no other network requests.
