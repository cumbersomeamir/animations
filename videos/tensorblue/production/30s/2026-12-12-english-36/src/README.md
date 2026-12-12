# Source — Tensorblue 30s english-36 · episode 01 (AIRPLANE MODE. CODE WORKS? why an authenticator app makes the right code with no signal)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/totp.mjs` | Our TOTP from RFC 4226 / RFC 6238 with Node's built-in `crypto`: HOTP (8-byte counter, HMAC, dynamic truncation), TOTP (30 s steps from Unix time), base32 (RFC 4648), and a verifier that accepts the current step and one step back and remembers the last accepted step. |
| `demo/device.mjs` | `node device.mjs <role> <base32 secret> <unix,unix,…>`: prints the codes for those times as JSON. Opens no sockets. |
| `demo/totp_test.mjs` | The test. **1:** RFC 4226 Appendix D (10 codes + HMAC hex). **2:** RFC 6238 Appendix B (18 values, SHA-1/256/512). **3:** runs `device.mjs` twice as separate processes (`phone`, `server`) with the same demo secret at 11 clock readings from 2026-12-12 09:00:00 UTC. **4:** one verifier at server clock 09:01:10 checks 7 cases (this slot, the same code again, one slot back, that late code again, two slots back, a phone clock 2 min fast, a different secret). Asserts every result and writes `demo/out/totp-test.json` without process ids, so reruns are byte-identical. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. |
| `scene.mjs` | The stage. **Props:** the phone (our generic "Authenticator" screen, a raised code plate, the slot bar, the airplane pill), the server with its "expects" panel, the amber key cards, the timeline rail with four 30 s slot tiles and the clock marker, the two program windows, the RFC card, the code tiles, ✓ / ✗ chips and the USED stamp. **Truth checks:** reads `demo/out/totp-test.json` and stops if the slot codes, the 11/11 match, the RFC counts or the server-check results change; every code and clock on screen comes from it. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen phone close-up with ✓) or `B` (the rejected phone + server candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, blue wipes into new sets, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each shot's camera (fixed viewing direction, principal point x 510) so its props fill the target box; an optional JSON argument overrides viewing directions (the payoff used `{"pay":[0,0.55,1]}`). The results are pasted into `CAM` in `scene.mjs`. |
| `color-extent.mjs` | dev helper: right and bottom extent of the vital colours (red-500, green-400, amber-400) per time; accepts `t0:t1:step` and `--summary` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261212, 7 chords, A major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
```
```bash
node demo/totp_test.mjs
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
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english36-01.mp4 ../qa
```
```bash
python asr.py ../tensorblue-30s-english36-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
```
```bash
node transitions.mjs ../tensorblue-30s-english36-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english36-01-thumbnail.png
```
```bash
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png   # the two candidates for the 160 px comparison; only A is exported
```

`demo/out/` holds the committed test result. The demo secret is derived from a fixed phrase and belongs to no account. The test makes no network requests.
