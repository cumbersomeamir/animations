# Source — Tensorblue 30s english-31 · episode 01 (BLUR FIRST? a BlurHash placeholder before the photo)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/photos.mjs` | Our own procedural photos (lake, city, beach; 1080 × 1350; seeded). No stock or third-party images. |
| `demo/blurhash_test.mjs` | Runs the **official** `blurhash` npm package (2.0.5, pinned) on those photos. For each: JPEG quality 85 (real byte size), BlurHash of a 108 × 135 thumbnail with 4 × 3 components, decode at 32 × 40. Asserts our own decode (`demo/bh.mjs`) equals the official decoder pixel for pixel. Validates and decodes Mastodon's documented MediaAttachment example hash. Writes `demo/out/blurhash-test.json` and `demo/out/lake.jpg`. |
| `demo/bh.mjs` | Our reading of the documented format (Algorithm.md): base 83, header, average colour, AC components, and a per-component decode so each colour wave can be shown on its own. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. Only the accepted `Tensorblue` override; "Building a feed?" is its own line. |
| `scene.mjs` | The stage and its objects. **Props:** the half-sharp hook tile, post cards, JSON slips, the 12 wave tiles, the 28 character tiles, the receipt printer (real JPEG bytes), the 28-byte ticket, the Mastodon slip and its decoded example, the payoff feed. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen thumbnail) or `B` (the rejected feed-of-three candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. Every hash and byte count is read from `demo/out/blurhash-test.json` and asserted. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object and label-colour extents per time |
| `mix.py` | SFX plus a per-scene score (seed 20261204, 9 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
node demo/blurhash_test.mjs demo/out      # deterministic (seeded photos, official encoder)
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english31-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english31-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english31-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english31-01-thumbnail.png
# thumbnail candidates for the phone-grid comparison (only A is exported):
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png
```
