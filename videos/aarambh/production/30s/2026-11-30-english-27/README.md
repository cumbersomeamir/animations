# Aarambh english-27 30 s #01: Benjamin Franklin, "GIVE LIGHTNING A PATH"

**Final file:** `aarambh-30s-english27-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english27-01-thumbnail.png` (1080x1920; it is frame 0)

- **Language:** English narration and English captions.
- **Topic replacement:** the brief suggested Emily Warren Roebling helping finish the Brooklyn Bridge while Washington Roebling was ill. That subject and question were already delivered as episode 16 (english-14, `../../../../context/28-production-30s-english14-01.md`: she wrote down and carried the bedridden chief engineer's instructions and learned the engineering). As the brief instructs, this episode asks a substantially different question in the same genre: how Benjamin Franklin gave lightning a safe path (the lightning rod, 1750–1753). Reasoning in context/41.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).
- **Not safety advice:** the video tells a history; it gives no instructions for installing lightning protection.

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/41-production-30s-english27-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/benjamin-franklin-duplessis-c1785-pd.jpg` | Wikimedia Commons "Joseph Siffrein Duplessis - Benjamin Franklin - Google Art Project.jpg" (1280 px standard-width copy of 3249x4000), oil portrait by Joseph-Siffred Duplessis, c. 1785 | public domain |
| `assets/franklin-1751-experiments-plate-sentry-box-pd.jpg` | Wikimedia Commons "Experiments and observations on electricity - made at Philadelphia in America (1751) (14755681546).jpg" (1280 px copy of 1936x4382): the fold-out plate of Franklin's *Experiments and Observations on Electricity* (London, 1751), engraved by Thomas Jefferys, Smithsonian Libraries (Burndy) copy via the Internet Archive; shown cropped to Figs. II–X; Fig. 9 is the sentry box ("place a kind of sentry-box, (as in Fig. 9.)", p. 63) | no known copyright restrictions (public domain) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Illustrations:** the storm, bolts, rain, houses, the rod and its glow, the tabletop spark gap, the Marly rig (rod, insulated stand, the man with a wire), the 1753 dimensioned diagram and the lesson drawing are original Canvas2D drawings. The 1753 almanac page itself is not shown (no licensed scan was used); its instructions are drawn as a diagram and cited.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98 (no phoneme overrides needed).
- **Music and SFX:** original procedural (`audio/build_audio.py`); thunder and rain are band-limited noise, not recordings; music is ducked under speech.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --cues && python audio/build_audio.py
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english27-01.mp4
node src/render.mjs --thumb aarambh-30s-english27-01-thumbnail.png   # thumbnail = frame 0 (saved as RGB)
python tools/asr_words.py aarambh-30s-english27-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
