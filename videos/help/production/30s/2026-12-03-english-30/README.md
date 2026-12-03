# Help — english-30 (2026-12-03, batch 30) 30 s #01 (English): "Is cloth enough?" — winter smog: cloth and scarves are not effective; choose well-fitted N95 masks; outdoor workers

**Final:** `help-30s-english30-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo · SHA-256 `ec505db6ae3c70f92ea5bac553f452ff95c1c8f61b304d772fe7293fb12a3a3c`.
**Thumbnail:** `help-30s-english30-thumbnail.png` (= frame 0 + "IS CLOTH ENOUGH?"; frame-zero candidate A, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/43-production-30s-english30-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline; per-sentence "tts" spellings
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~4 min)
node render.mjs --thumb                  # help-30s-english30-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english30-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
