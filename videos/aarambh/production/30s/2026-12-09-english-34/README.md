# Aarambh english-34 30 s #01: Alexander Fleming and the mould that dissolved his germs, "WHAT KILLED THE GERMS?"

**Final file:** `aarambh-30s-english34-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english34-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic replacement:** the brief suggested Percy Spencer and the experiments behind microwave cooking, with the candy-bar anecdote checked. That subject was already delivered as episode 11 (english-09, `../../../../context/22-production-30s-english09-01.md`: radar magnetrons, his U.S. Patent 2,495,429, the candy-bar story attributed and contrasted with the dated patent) and was suggested once before (episode 30, replaced by Pasteur). Per the brief, this episode uses a substantially different, verified topic in the same genre and keeps the same angle (a famous "accident" checked against the inventor's own record): Alexander Fleming's 1928 observation, as he reported it in his 1929 paper. Reasoning and claim map in `../../../../context/48-production-30s-english34-01.md`.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, an original illustration of the dish his paper describes, lit, with colonies fading around a white mould ("WHAT KILLED THE GERMS?"); B, his own 1929 photograph of the plate in a warm duotone ("MOULD VS GERMS").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, A, was exported. The hook animates the same dish (the fading spreads); his real photograph follows as proof at 5.7 s.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/48-production-30s-english34-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/fleming-1929-bjep-p226-title-pd.png` | A. Fleming, "On the antibacterial action of cultures of a penicillium…", British Journal of Experimental Pathology 10(3):226–236, June 1929, p. 226 (title, author, "Received for publication May 10th, 1929", opening paragraph); Internet Archive scan `sim_international-journal-of-experimental-pathology_1929-06_10_3` (PDF p. 38), rendered at its native 400 ppi, cropped | public domain (published 1929, so public domain in the U.S.; the author died in 1955, so UK copyright expired at the end of 2025) |
| `assets/fleming-1929-bjep-p227-name-pd.png` | the same paper, p. 227, the line 'name "penicillin" will be used.' and its neighbours (PDF p. 39) | public domain |
| `assets/fleming-1929-bjep-plate-figs-pd.jpg` | the same paper, plate page: Fig. 1 ("Photograph of a culture-plate showing the dissolution of staphylococcal colonies in the neighbourhood of a penicillium colony") and Fig. 2 (his drawing of the test plate, signed "Fleming") (PDF p. 41) | public domain |
| `assets/derived/fig1-plate-photo.png` | Fig. 1's photograph alone, black and white points stretched (`tools/cutouts.py`) | public domain (derived) |
| `assets/fleming-1943-iwm-tr1468-pd.jpg` | "Synthetic Production of Penicillin TR1468.jpg": Alexander Fleming in his laboratory at St Mary's, Paddington (1943), Imperial War Museums TR 1468, Wikimedia Commons 1280 px thumbnail | public domain (UK Crown copyright expired) |
| `assets/fleming-lab-iwm-d17801-pd.jpg` | "Professor Alexander Fleming at work in his laboratory at St Mary's Hospital, London, during the Second World War. D17801.jpg", Imperial War Museums D 17801, Wikimedia Commons 1280 px thumbnail | public domain (UK Crown copyright expired) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Archival treatment:** the paper's pages are crops of the scan, not retouched; Fig. 1 alone is levels-stretched for the cover comparison. The gold highlighter on Fig. 2 sweeps each of his germ streaks from the plate's edge toward the penicillin strip and stops where his drawing stops.
- **Original graphics:** the illustrated dish (golden colonies, a white mould dark green at the centre, as his paper describes), the flasks, the vial, glow, rings, pills, the "1940 / OXFORD" stamp and the card.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. No phoneme overrides; "1940" is spoken "nineteen forty" (TTS text). The CTA take is byte-identical to the approved one.
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python tools/cutouts.py <bjep-1929-06.pdf>                             # assets/*.png|jpg crops + assets/derived (committed); needs pdftoppm, numpy, pillow
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english34-01.mp4
node src/render.mjs --thumb aarambh-30s-english34-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english34-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
