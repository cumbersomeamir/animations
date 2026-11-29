# Aarambh english-26 30 s #01: Wilhelm Röntgen, "INVISIBLE RAYS / VISIBLE BONES"

**Final file:** `aarambh-30s-english26-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english26-01-thumbnail.png` (1080x1920; it is frame 0)

- **Language:** English narration and English captions.
- **Topic replacement:** the brief suggested John Snow's street map of the 1854 Broad Street cholera outbreak (clustered addresses, the pump, what the map could establish). That subject was already delivered as episode 20 (english-18, `../../../../context/32-production-30s-english18-01.md`: deaths clustered around the Broad Street pump, the spared brewery and workhouse, the handle). As the brief instructs, this episode asks a substantially different question in the same genre: what passed through Röntgen's black card in 1895, and how he tested it. Reasoning in context/40.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).
- **No medical advice:** the video tells a history of physics; it gives no advice about X-ray exposure or imaging.

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/40-production-30s-english26-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/wilhelm-rontgen-hanfstaengl-c1890s-pd.jpg` | Wikimedia Commons "Wilhelm Conrad Röntgen (1888-1900), 88374 p.jpg" (1280 px standard-width copy of 4222x5435), photograph by Erwin Hanfstaengl, 1888–1900 (museum-digital) | public domain |
| `assets/hand-mit-ringen-1895-12-22-pd.jpg` | Wikimedia Commons "First medical X-ray by Wilhelm Röntgen of his wife Anna Bertha Ludwig's hand - 18951222.jpg" (1280 px copy of 3391x4876): "Hand mit Ringen", 22 December 1895, the print given to Ludwig Zehnder on 1 January 1896 | public domain |
| `assets/rontgen-1895-pamphlet-title-pd.jpg` | Wikimedia Commons "Eine neue Art von Strahlen (IA b30475697).pdf", page 3 (title page: "Eine neue Art von Strahlen. Von Dr. W. Röntgen … Würzburg … Ende 1895"), Wellcome Library copy via the Internet Archive | public domain |
| `assets/rontgen-1895-pamphlet-p1-text-pd.jpg` | the same PDF, page 5 (first text page of "Ueber eine neue Art von Strahlen (Vorläufige Mittheilung)"); a 600x126 crop of three lines is shown on screen | public domain |
| `assets/rontgen-lab-wurzburg-1895-1900-pd.jpg` | Wikimedia Commons "Room where Röntgen found x-rays.jpg" (1280 px copy of 1667x1285), the Würzburg laboratory, 1895–1900 (Deutsches Röntgen-Museum) | public domain |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Illustrations:** the discharge tube, the black card sleeve, the glowing screen, the "rays" cone with travelling dashes, the test objects (paper, book, wood, lead, a hand), the screen shadows (schematic bones), the notebook page and the lesson icons are original Canvas2D drawings. X-rays are invisible; the faint cone and dashes are a visual aid. The schematic bone shadows on the screen are illustrative; the real image shown is the 1895 print.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. `phoneme_overrides` in `audio/script.json`: "Röntgen" -> ɹˈʌntɡən (RUNT-gən, the common English pronunciation) and "Lead" -> lˈɛd (the metal, not the verb).
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S8.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --cues && python audio/build_audio.py
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english26-01.mp4
node src/render.mjs --thumb aarambh-30s-english26-01-thumbnail.png   # thumbnail = frame 0 (saved as RGB)
python tools/asr_words.py aarambh-30s-english26-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
