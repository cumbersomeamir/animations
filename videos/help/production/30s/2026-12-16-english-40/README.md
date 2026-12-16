# Help — english-40 (2026-12-16, batch 40) 30 s #01 (English): "Old shirt, sanitary pad?" — how a documented charity checks donated cloth and assembles complete packs: Goonj (registered Indian NGO) says many village women still use rags, ash or newspaper during periods; for its MY Pads it removes buttons and zips, washes the cotton twice, sun-dries, cuts and irons it; ten pads go into a cloth pack with a pictorial leaflet; over 8.3 million MY Pads channelled across India; old cotton sheets can become pads

**Final:** `help-30s-english40-01.mp4` — 30.000 s · 1080×1920 · H.264 High yuv420p · 30 fps (900 frames) · AAC-LC 48 kHz stereo. SHA-256 and QA in `QA.md`.
**Thumbnail:** `help-30s-english40-thumbnail.png` (= frame 0 + "OLD SHIRT: / SANITARY PAD?"; frame-zero candidate B, chosen at 160 px).
Rules: `../../../context/11-production-format.md`. Record: `../../../context/53-production-30s-english40-01.md`. Post copy: `publishing-caption.txt`. QA: `QA.md`.

The brief (school supplies → classroom kits) was replaced as a repeat of delivered episodes; the substitute keeps its genre (a documented charity checks
donated material and assembles complete packs). Reasoning in record 53.

## Rebuild
```bash
../../../tests/10s/pre-reset-2026-11-02/.venv/bin/python audio/voice_kokoro.py   # Meshline narrator
python3 audio/mix30.py                   # build/mix.wav + voice_track.wav (voice from 0.10 s)
# one Vosk English ASR pass (vosk-model-small-en-us-0.15, QA-only) on build/voice_track.wav -> qa/asr-voice-track.txt, then:
python3 tools_captions.py                # src/captions.json
node render.mjs                          # build/video.mp4 (~2-4 min)
node render.mjs --thumb                  # help-30s-english40-thumbnail.png
ffmpeg -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart help-30s-english40-01.mp4
node render.mjs --capbounds              # rule (2026-11-19 brief): x 100-900, y 280-460
```
