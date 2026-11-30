# Source — Tensorblue 30s english-27 · episode 01 (OUTAGE OVER. SWAMPED AGAIN? exponential backoff with jitter)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/retry_test.py` | Our own Python stdlib model of a retry storm. 1,000 phones fail; the server is back at 5 s with 40 requests per 100 ms of capacity. It compares retry-every-1 s, capped exponential backoff and backoff + full jitter (AWS blog). Writes `demo/out/retry-test.json` (seeded, deterministic); the renderer reads it and throws if the results change. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. "tried again" avoids the out-of-lexicon "retried"; `tts` says "a hundred and sixty"; "Building an app?" is its own line; override `[Tensorblue](/tˈɛnsəɹblˌu/)`. |
| `scene.mjs` | The toy plaza and its objects. **Props:** the crowd of phones with lit backs and request tokens, the server tower (BUSY/OK) and the LOAD column, the stepping stones with 1 s / 2 s / 4 s gaps, five lanes (lockstep vs jittered), the die, and the proof board with real per-second histograms against a 400/s capacity line. **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. Texture text throws on overflow. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `extent.mjs`, `color-extent.mjs`, `amber-extent.mjs` | dev helpers: the rightmost object / red-500 / green-400 / amber pixel per time (right-side controls check): `node color-extent.mjs 18.8,22.3` |
| `mix.py` | SFX plus a per-scene score (seed 20261130, 9 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
python3 demo/retry_test.py demo/out      # deterministic (seeded)
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english27-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english27-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english27-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english27-01-thumbnail.png
ffmpeg -i ../tensorblue-30s-english27-01.mp4 -vf "drawtext=fontfile=../../../../assets/fonts/Inter-SemiBold.otf:text='%{pts\:hms}':x=6:y=6:fontsize=40:fontcolor=yellow,select='not(mod(n\,15))',scale=270:480,tile=10x3" -fps_mode vfr /tmp/sheet-%d.png
```
