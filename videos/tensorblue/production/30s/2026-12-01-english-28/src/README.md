# Source — Tensorblue 30s english-28 · episode 01 (NOT STORED. DISK UNTOUCHED. the Bloom filter)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/bloom_test.py` | Our own Python stdlib Bloom filter (positions = SHA-256("i:key") mod m). Part A is the video's 20-bit, 3-hash model: stored ana/ben/cy, the query dev (definitely not) and the query ana (maybe), plus the first false-positive name, for honesty. Part B is measured: 1,000 keys in 1,200 bytes, k = 7, 10,000 never-stored queries. Writes `demo/out/bloom-test.json`. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. Overrides `[Bigtable](/bˈɪɡtˌAbᵊl/)` and `[Tensorblue](/tˈɛnsəɹblˌu/)`; `tts` spells out 9,909; "Building search?" is its own line. |
| `scene.mjs` | The toy database room and its objects. **Props:** the DISK cabinet with a "files opened" counter and a drawer, the 20-bit array as two stepped rows of 10, the key cards and their hash chips, the proof board (10 × 10 squares, each = 100 lookups), the search bar → FILTER → DISK payoff. **Checks:** recomputes the SHA-256 positions in Node, checks them against the Python output, and asserts the hook's names are true "no"s. **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: the leftmost/rightmost object pixel; the rightmost red-500 / green-400 label pixel per time |
| `mix.py` | SFX plus a per-scene score (seed 20261201, 9 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
python3 demo/bloom_test.py demo/out      # deterministic
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english28-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english28-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english28-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english28-01-thumbnail.png
ffmpeg -i ../tensorblue-30s-english28-01.mp4 -vf "drawtext=fontfile=../../../../assets/fonts/Inter-SemiBold.otf:text='%{pts\:hms}':x=6:y=6:fontsize=40:fontcolor=yellow,select='not(mod(n\,15))',scale=270:480,tile=10x3" -fps_mode vfr /tmp/sheet-%d.png
```
