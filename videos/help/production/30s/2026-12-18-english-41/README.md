# Help — english-41 (2026-12-18, batch 41) 30 s #01 (English): "Donated sofa, will it fit?" — how a verified charity matches donated furniture to households by need and size: at Furniture Bank (registered charity, Toronto) families often start in an empty apartment; a partner agency assesses each household's needs and refers it; families measure their living space, doorways and elevators, then hand-pick what fits in the showroom, every item inspected twice; over 149,000 people since 1998; give standard sizes, clean and undamaged

**Final:** `help-30s-english41-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo. SHA-256 and QA in `QA.md`.
**Thumbnail:** `help-30s-english41-thumbnail.png` (= frame 0 + "DONATED SOFA: / WILL IT FIT?"; frame-zero candidate B, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/54-production-30s-english41-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

Topic check: no delivered episode is about furniture (records 12–53); the brief was kept. Reasoning in record 54.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline narrator
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~2-4 min)
node render.mjs --thumb                  # help-30s-english41-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english41-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
