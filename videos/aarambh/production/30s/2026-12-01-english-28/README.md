# Aarambh english-28 30 s #01: Louis Pasteur, "WHY DID IT STAY CLEAR?"

**Final file:** `aarambh-30s-english28-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english28-01-thumbnail.png` (1080x1920; it is frame 0)

- **Language:** English narration and English captions.
- **Topic replacement:** the brief suggested Percy Spencer spotting the microwave-oven idea, with the candy-bar story checked against archival evidence. That subject was already delivered as episode 11 (english-09, `../../../../context/22-production-30s-english09-01.md`), including the candy-bar check against his 1945 patent. As the brief instructs, this episode uses a substantially different verified topic in the same genre: Louis Pasteur's swan-neck flask (1859–1861). Reasoning in context/42.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).
- **Not food-safety advice:** the video tells a history of science; it gives no advice about food or sterilisation.

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/42-production-30s-english28-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/louis-pasteur-nadar-pd.jpg` | Wikimedia Commons "Louis Pasteur, foto av Paul Nadar, Crisco edit.jpg" (1280 px standard-width copy of 2388x3292), studio portrait by Paul Nadar, before 1895 (restored) | public domain |
| `assets/pasteur-swan-neck-flask-wellcome-m0012521-ccby4.jpg` | Wikimedia Commons "Swan-necked flask used by Pasteur. Wellcome M0012521.jpg" (1920 px copy of 4040x2904): "Swan-necked flask used by Pasteur in his experiments to disprove the doctrine of spontaneous generation", Wellcome Collection | CC BY 4.0 — credit: Wellcome Collection (shown on screen and in the publishing caption) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Illustrations:** the drawn flasks (straight, bending, swan-necked, snapped), the spirit lamp, the bubbles, the air wisps, the gold dust specks (including those animated over the real flask photograph), the neck interior, the DAY pills and the suspect cards are original Canvas2D drawings. Dust is drawn far larger than real airborne particles; the specks on the real flask are an animated overlay, not part of the photograph.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. `phoneme_overrides`: "separate" -> sˈɛpɚɹˌeɪt (the verb, not the adjective).
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech.

## Rebuild (from this folder)
```bash
npm ci
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english28-01.mp4
node src/render.mjs --thumb aarambh-30s-english28-01-thumbnail.png   # thumbnail = frame 0 (saved as RGB)
python tools/asr_words.py aarambh-30s-english28-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
