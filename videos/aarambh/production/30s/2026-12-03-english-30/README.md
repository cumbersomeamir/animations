# Aarambh english-30 30 s #01: William Harvey and the one-way valves, "ONE WAY ONLY"

**Final file:** `aarambh-30s-english30-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english30-01-thumbnail.png` (1080x1920; it is frame 0)

- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a giant bound forearm with a finger pressing a vein, the stretch beyond the next valve emptied and a gold arrow toward the heart; B, a vein cut open with gold one-way flaps and a blocked downward arrow.
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, A, was exported. The hook animates the same arm: the finger presses, a gold pulse runs toward the heart, a bracket marks the empty stretch.
- **Language:** English narration and English captions.
- **Topic replacement:** the brief suggested Stephanie Kwolek and the cloudy solution that led to Kevlar (frame 0: a gigantic strand drawn from a cloudy flask, "THIS LOOKED WRONG"). That subject, including the cloudy liquid spun into fibre, was already delivered as episode 19 (english-17, "A THREAD THAT SAVED LIVES", `../../../../context/31-production-30s-english17-01.md`). As the brief instructs, this episode uses a substantially different verified subject in the same genre with a fresh truthful cover: how William Harvey showed, with a bound arm and a fingertip, that blood in the veins flows one way, toward the heart (De Motu Cordis, 1628). Reasoning in context/44.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/44-production-30s-english30-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/william-harvey-after-mijtens-1627-npg-pd.jpg` | Wikimedia Commons "William Harvey 2.jpg" (646x762), after Daniël Mijtens, 1627; National Portrait Gallery, London, NPG 5115 | public domain |
| `assets/harvey-1628-de-motu-cordis-figs1-2-pd.jpg` | Wikimedia Commons "William Harvey ( 1578-1657) Venenbild.jpg" (1293x901): the arm figures (Figurae 1–2) from Harvey's *Exercitatio anatomica de motu cordis et sanguinis* (1628), as reproduced in H. E. Sigerist, *Große Ärzte* (5th ed., 1965), plate 26 | public domain |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Illustrations:** the bound arm, the vein, its valve knots and the pressing finger, the cut-away valve, the heart, the beat counter and jar, the circulation loop, the book and the lesson drawing are original Canvas2D drawings. They are schematic, not anatomical references.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98 (no phoneme overrides needed).
- **Music and SFX:** original procedural (`audio/build_audio.py`); the heartbeat is synthesised, not a recording; music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling so the AAC export stays below −1.5 dBTP.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english30-01.mp4
node src/render.mjs --thumb aarambh-30s-english30-01-thumbnail.png   # thumbnail = frame 0 = candidate A (saved as RGB)
python tools/asr_words.py aarambh-30s-english30-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
