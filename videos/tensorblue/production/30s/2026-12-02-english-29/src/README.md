# Source — Tensorblue 30s english-29 · episode 01 (NOT THE WHOLE FILE. the rsync algorithm)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/rsync_test.py` | Our own Python stdlib implementation of the 1996 rsync algorithm. 2,048-byte blocks, a weak rolling checksum with the paper's O(1) recurrence (asserted against a fresh computation at every step), a strong 128-bit checksum (MD5 in place of MD4), any-offset matching, and a rebuild asserted byte-identical. A 56-byte sentence goes into a 1 MB file. It compares the whole file, fixed-position block compare and rsync, and exports the 9 real blocks around the insertion (fingerprints, reused or not) plus 24 real rolling-checksum values. Writes `demo/out/rsync-test.json`. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. Overrides `[rsync](/ˈɑɹsˌɪŋk/)` and `[Tensorblue](/tˈɛnsəɹblˌu/)`; "Building sync?" is its own line; the payoff ends on an open vowel ("what's new") to avoid an ASR-split final consonant. |
| `scene.mjs` | The toy sync bench and its objects. **Props:** your file and the OLD COPY as real blocks 240–248, fingerprint tags, the sliding glass window with a live checksum readout (the camera pans with it), reuse tags, the proof board drawn to scale, and the phone/server payoff. **Thumbnail switch:** `HOOK_VARIANT=A` (default, the chosen thumbnail) or `B` (the rejected overview candidate, kept so the 160 px comparison can be reproduced). **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `left-extent.mjs`, `extent.mjs`, `color-extent.mjs` | dev helpers: object and label-colour extents per time |
| `mix.py` | SFX plus a per-scene score (seed 20261202, 9 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
python3 demo/rsync_test.py demo/out      # deterministic (seeded)
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english29-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english29-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english29-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english29-01-thumbnail.png
# thumbnail candidates for the phone-grid comparison (only A is exported):
HOOK_VARIANT=A node thumb.mjs /tmp/thumb-A.png && HOOK_VARIANT=B node thumb.mjs /tmp/thumb-B.png
```
