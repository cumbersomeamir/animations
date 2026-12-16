# Source — Tensorblue 30s english-40 · episode 01 (1 SECOND OF DATA, RADIO ON FOR 18: why an app batches background requests to cut radio wake-ups)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (unchanged from english-38). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/radio.mjs` | Our own model of the radio state machine that Android Developers describe in "Optimize network access" (a typical 3G radio with AT&T's timings). **Rules:** every transfer runs at full power; afterwards the radio stays at full power for 5 s of tail time, then 12 s at low power, then drops to standby; a transfer that starts during the tail cuts it short. **Wake-ups:** a transfer that starts from standby counts as a wake-up. **Power-up latency:** off by default, as in the page's figures; with `latency: true` it adds the page's lower bounds (1.5 s from low, 2 s from standby). `totals()` sums data, full tail, low, standby, power-up and awake seconds over a window; `repeat()` repeats a minute's requests. Educational demo only: real tail times depend on the radio technology and the carrier. |
| `demo/radio_test.mjs` | The test. Asserts one 1 s transfer keeps the radio awake 18 s (6 full + 12 low). **Separate requests** (1 s each at 0, 20 and 40 s: analytics, logs, headlines): 3 wake-ups per minute, awake 54 s, standby 6 s (data 3, full tail 15, low 36). With power-up latency the radio never reaches standby ("perpetually active"). **Batched** (one 3 s transfer at 0 s): 1 wake-up, awake 20 s, standby 40 s (data 3, tail 5, low 12); 38 s of standby with latency. Same 3 s of data either way, and a fresh start gives the same minute as the steady state (the middle of three repeated minutes is measured). Writes `demo/out/radio-test.json` (deterministic; a rerun is checked byte for byte). |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. Numbers are spelled for the voice ("eighteen", "three G"); captions show "18", "3G". |
| `scene.mjs` | The stage. **Props:** a 60-second ruler track per strategy (separate at the back, batched in front), radio-state bars built from the test's own segments (blue data, amber full-power tail, darker amber low power), the request blocks (analytics, logs, headlines), the QUEUE tray, WAKE-UP chips, "1 s" / "+5 s" / "+12 s" / "18 s ON" / "40 s ASLEEP" tags, the JobScheduler docs card and the "Batch network requests" docs card (both our own designs quoting the docs). **Truth checks:** recomputes both timelines with `radio.mjs` and stops unless they match `demo/out/radio-test.json` (5 s / 12 s, 18 s for one transfer, 3 wake-ups / 54 s / 6 s, 1 wake-up / 20 s / 40 s, same data). **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen single hump: "1 s" of data and "18 s ON") or `B` (the rejected two-track board, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time (never during a wipe), captions at y 280–460, blue wipes, CTA, SFX list, thumbnail. Exports `KEYS` (the points each shot must frame) for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so the `KEYS` points from `scene.mjs` fill the target box; an optional JSON argument overrides viewing directions. The results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261216, 9 chords, A major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `toy3d.mjs`, `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in english-39, unchanged |

## Rebuild
```bash
npm ci
```
```bash
node demo/radio_test.mjs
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
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english40-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english40-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english40-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english40-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

Run `qa.mjs` and `color-extent.mjs` one at a time: together they can run out of memory.

The test uses only Node built-ins (this build: Node v22.23.5) and makes no network requests. `demo/out/` holds the committed test result. The model follows the documented 3G example; it is not a measurement of any phone or network.
