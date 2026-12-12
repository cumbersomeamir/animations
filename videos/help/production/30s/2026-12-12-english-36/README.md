# Help — english-36 (2026-12-12, batch 36) 30 s #01 (English): "Bath right away?" — a newborn on a cold day: WHO says delay the first bath for at least 24 hours and wipe the baby dry; keep the baby warm with one or two layers more than adults and a cap; skin-to-skin with the mother also keeps a baby warm; donating for a newborn: add soft layers and a cap

**Final:** `help-30s-english36-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo · SHA-256 `59daf0eb69c14a6f45549d229d716bc278bf48a25c86d802c75b3d5548f5bfa5`.
**Thumbnail:** `help-30s-english36-thumbnail.png` (= frame 0 + "NEWBORN BATH / RIGHT AWAY?"; frame-zero candidate B, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/49-production-30s-english36-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline; per-sentence "tts" spellings
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~2 min)
node render.mjs --thumb                  # help-30s-english36-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english36-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
