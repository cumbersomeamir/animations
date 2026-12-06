# Source — Tensorblue 30s english-33 · episode 01 (ONE EMOJI. 11 CHARACTERS? a family emoji in UTF-16)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/emoji_test.mjs` | Node built-ins only (no dependencies). Builds the RGI ZWJ sequence "family: man, woman, girl, boy" from its code points and records `String.length`, code points, UTF-8 bytes, `Intl.Segmenter` graphemes, every UTF-16 code unit, and what `s.slice(0, 10)` leaves: its graphemes, well-formedness and UTF-8 bytes. A lone surrogate becomes U+FFFD. It also records a grapheme-safe cut. Writes `demo/out/emoji-test.json` and throws if a number the video speaks changes. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s; the accepted `Tensorblue` override. "Building chat?" is its own line. |
| `scene.mjs` | The stage. **Props:** our own family pictograms (amber on navy, no emoji font); a tile rack with one tile per code point, then per UTF-16 code unit; zero-width-joiner glass tiles; the cleaver; the Node test card; the Telegram MessageEntity slip; the chat composer. **Truth checks:** reads `demo/out/emoji-test.json` and asserts the counts (11 / 7 / 1), the units against the code points, the person-ZWJ shape, the cut result and the safe cut. Every tile label and number is taken from that file. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen one-tile thumbnail) or `B` (the rejected "1 vs 11" candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, blue wipes into new sets, CTA, SFX list, thumbnail. Exports `DEV` geometry for `fitcam.mjs`. |
| `fitcam.mjs` | dev helper: fits each rack shot's camera (fixed viewing direction, principal point x 510) so its tiles and numbers fill the target box; the results are pasted into `CAM` in `scene.mjs` |
| `bbox.mjs`, `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object extents per time |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `mix.py` | SFX plus a per-scene score (seed 20261206, 8 chords, D major); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
node demo/emoji_test.mjs demo/out
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node qa.mjs ../qa/pixel-qa.json
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english33-01.mp4 ../qa
python asr.py ../tensorblue-30s-english33-01.mp4 ../audio/voice-timing.json ../qa/asr-base-en.json
node transitions.mjs ../tensorblue-30s-english33-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english33-01-thumbnail.png
# thumbnail candidates for the phone-grid comparison (only A is exported):
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png
```
