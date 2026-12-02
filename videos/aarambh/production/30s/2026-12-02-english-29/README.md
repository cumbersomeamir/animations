# Aarambh english-29 30 s #01: the Wright brothers, "THE TWIST THAT FLEW"

**Final file:** `aarambh-30s-english29-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english29-01-thumbnail.png` (1080x1920; it is frame 0)

- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a giant twisted box; B, a glider silhouette against a bright sky with warped, gold-rimmed tips.
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, B, was exported. The hook animates the same glider: a gust tips it, the twisted tips level it.
- **Language:** English narration and English captions.
- **Topic replacement:** the brief suggested George de Mestral turning burr hooks into Velcro (frame 0: a giant burr catching a loop, "WHY DID IT STICK?"). That subject was already delivered as episode 03 (`../../../../context/14-production-30s-feedback-01.md`). As the brief instructs, this episode uses a materially different verified subject in the same genre with a fresh thumbnail: how Wilbur Wright saw wing warping in a twisted box (1899). Reasoning in context/43.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/43-production-30s-english29-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/wilbur-wright-1905-loc-pd.jpg` | Wikimedia Commons "Wilbur Wright 1905.jpg" (1280 px standard-width copy of 5452x7500), Library of Congress, 1905 | public domain |
| `assets/wright-glider-kitty-hawk-1902-pd.jpg` | Wikimedia Commons "Gliding flight, Wright Glider, Kitty Hawk, NC. 1902.10459 A.S..jpg" (864x576), Wright Brothers, October 1902 (U.S. Army Air Service photo collection, USAF Historical Research Agency) | public domain |
| `assets/us821393-sheet1-fig1-pd.png` | U.S. Patent 821,393 "Flying-Machine" (O. & W. Wright, filed 23 March 1903, granted 22 May 1906), sheet 1, Fig. 1, rendered at 220 dpi from the patent PDF (patentimages.storage.googleapis.com/pdfs/US821393.pdf); shown cropped and turned to landscape | public domain (U.S. patent) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Illustrations:** the glider (silhouette and cloth styles), the cardboard box and its twist, the stiff wing frame, the buzzard, the kite, the arrows and the lesson drawing are original Canvas2D drawings (simple 3D projection). The glider is a generic biplane glider, not a measured model of a specific Wright machine; no photograph of the 1899 kite exists, so the kite is an illustration.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98 (no phoneme overrides needed).
- **Music and SFX:** original procedural (`audio/build_audio.py`); wind is band-limited noise, not a recording; music is ducked under speech.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english29-01.mp4
node src/render.mjs --thumb aarambh-30s-english29-01-thumbnail.png   # thumbnail = frame 0 = candidate B (saved as RGB)
python tools/asr_words.py aarambh-30s-english29-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
