# Help — english-34 (2026-12-09, batch 34) 30 s #01 (English): "Toothpaste on a burn?" — WHO burn first aid: no toothpaste, oil or ice; cool running water ~20 min for a small burn, a clean non-stick dressing, urgent care for deep or large burns; add non-stick dressings to a donated first-aid kit

**Final:** `help-30s-english34-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo · SHA-256 `2def756b5d864c3f304c39342fd547a3e5bfc2594fcb4be6df8b907199c841d8`.
**Thumbnail:** `help-30s-english34-thumbnail.png` (= frame 0 + "TOOTHPASTE ON A BURN?"; frame-zero candidate A, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/47-production-30s-english34-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline; per-sentence "tts" spellings
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~3 min)
node render.mjs --thumb                  # help-30s-english34-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english34-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
