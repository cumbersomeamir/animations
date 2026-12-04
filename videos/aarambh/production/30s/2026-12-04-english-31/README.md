# Aarambh english-31 30 s #01: Janaki Ammal and the sugarcane × maize hybrid, "THE SECRET IN CANE"

**Final file:** `aarambh-30s-english31-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english31-01-thumbnail.png` (1080x1920; it is frame 0)

- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a giant sugarcane stalk whose cut face glows from within, with gold chromosomes in it; B, a flat cross-section on a bright field with a gold lens revealing chromosomes.
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, A, was exported. The hook animates the same cane: the glowing face opens into a cell and its chromosomes are counted to 80.
- **Language:** English narration and English captions.
- **Topic:** as briefed. Janaki Ammal had not been covered in any of the 32 delivered episodes (checked in `../../../../context/11-production-format.md` and across `videos/aarambh`). The episode tells one documented piece of her sugarcane chromosome work: the 1938 sugarcane × maize cross, whose chromosome count (40 + 10 + 2) proved it a hybrid and later helped explain its held-back growth. Reasoning and claim map in context/45.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/45-production-30s-english31-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/janaki-ammal-modern-review-1938-pd.jpg` | Wikimedia Commons "E K Janaki Ammal.jpg" (454x594), photographer unknown, published in *The Modern Review*, February 1938 | public domain in India (`{{PD-India}}` on Commons); see the caveat below |
| `assets/janaki-ammal-signature-john-innes-pd.png` | Wikimedia Commons "Janaki Ammal's signature.png" (212x48), her bilingual (English and Malayalam) signature from the John Innes guest book, John Innes Archives | `{{PD-signature\|India}}` |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Portrait licence caveat:** Commons tags the portrait `{{PD-India}}` only (an Indian photograph published in 1938; Indian copyright in photographs lasts 60 years from publication, so it expired at the end of 1998). That makes it cleared for India, the app's own market. It does not by itself settle the US status: a 1938 foreign work still protected in India on 1 January 1996 may have had US copyright restored. Check before any US-targeted distribution. No other cleared portrait was found: the only other Commons photo ("Botanist Janaki Ammal.jpg") is a historical photograph uploaded as "own work" in 2020, so it was not used.
- **Illustrations:** the cane stalk and cross-section, the cane and maize plants, the pollen, the pot and seedling, the cells and chromosomes, the dividing cell, the hybrid clump and the lens are original Canvas2D drawings. They are schematic, not micrographs: chromosome shapes, colours and positions are illustrative; the counts follow the sources.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. One phoneme override: "Janaki" as JAH-nuh-kee (espeak gave "ja-NAK-ee").
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S8.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english31-01.mp4
node src/render.mjs --thumb aarambh-30s-english31-01-thumbnail.png   # thumbnail = frame 0 = candidate A (saved as RGB)
python tools/asr_words.py aarambh-30s-english31-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
