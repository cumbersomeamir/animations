# Help — english-39 (2026-12-15, batch 39) 30 s #01 (English): "Safe to ride?" — a donated bike with a flat tyre, rust and a loose brake: in the UK four out of five people seeking asylum must choose between transport and essentials (The Bike Project Impact Report 2025/26); at The Bike Project mechanics check each bike and repair it to safety standards, the fit follows the person's height and riders get a helmet, lock and lights; most use them for essential trips every week; giving a bike: choose one that's rust-free with working brakes

**Final:** `help-30s-english39-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo · SHA-256 `7c5ea382ea3d51b4b2da6d4da2e5ed49cef7b4b3ad582c9250bb5a2777ae9108`.
**Thumbnail:** `help-30s-english39-thumbnail.png` (= frame 0 + "DONATED BIKE: / SAFE TO RIDE?"; frame-zero candidate B, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/52-production-30s-english39-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline narrator
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~2-4 min)
node render.mjs --thumb                  # help-30s-english39-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english39-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
