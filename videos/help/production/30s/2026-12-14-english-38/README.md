# Help — english-38 (2026-12-14, batch 38) 30 s #01 (English): "Will a child read it?" — a box of donated books: in rural India's government schools most Class 3 children can't yet read a Class 2 story (ASER 2024), so a book must match the reader; at Books For Africa volunteers sort donated books by subject and reading level; donating books: add easy readers and give only books in good condition, then the right book can find its reader

**Final:** `help-30s-english38-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo · SHA-256 `edd3f849a9f88ddf807df9d7d9ffa589db8ff4b056c70d3f4284fd4efc5f5541`.
**Thumbnail:** `help-30s-english38-thumbnail.png` (= frame 0 + "TOO HARD / TO READ?"; frame-zero candidate A, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/51-production-30s-english38-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline; per-sentence "tts" spellings ("Class three/two")
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~4 min)
node render.mjs --thumb                  # help-30s-english38-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english38-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
