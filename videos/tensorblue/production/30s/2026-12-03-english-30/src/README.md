# Source — Tensorblue 30s english-30 · episode 01 (TYPO. STILL FOUND. typo-tolerant search with pg_trgm)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/trgm_test.py` | Runs the **real** PostgreSQL 16 `pg_trgm` extension (Ubuntu packages) on a throwaway local cluster: Unix socket only, deleted afterwards; needs root to run the `postgres` user's tools. A 205-word grocery catalogue with a GIN `gin_trgm_ops` index; 1,025 seeded single-edit typos (drop, swap, double, keyboard neighbour, insert). Compares a plain `ILIKE '%typed%'` search with `name % typed ORDER BY similarity DESC LIMIT 1`. Records `show_trgm`/`similarity` for "choclate" vs "chocolate", the GIN index plan and sample hits and misses. Asserts the documented `show_trgm('cat')` and the default threshold 0.3. Writes `demo/out/trgm-test.json`. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. Overrides `[Postgres](/pˈOstɡɹɛs/)` and `[Tensorblue](/tˈɛnsəɹblˌu/)`; "Building search?" is its own line. |
| `scene.mjs` | The search stage and its objects. **Props:** the search bar and product cards, the two-tier shelf rejected by exact search, the real trigram tiles (shared pieces aligned), the 0–1 similarity meter with the 0.3 threshold, the proof board drawn to scale (with the test's five real typos of "apples"), and the three-typo payoff. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen thumbnail) or `B` (the rejected phone-overview candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. Every number and trigram is read from `demo/out/trgm-test.json` and asserted. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object and label-colour extents per time |
| `mix.py` | SFX plus a per-scene score (seed 20261203, 8 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
sudo python3 demo/trgm_test.py demo/out   # deterministic (seeded); needs postgresql-16 installed
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english30-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english30-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english30-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english30-01-thumbnail.png
# thumbnail candidates for the phone-grid comparison (only A is exported):
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png
```
