#!/usr/bin/env bash
# Reproducible build of videos/werbens/production/30s/2026-12-11-english-35/werbens-30s-english35-01.mp4
# Requires Node >= 22, ffmpeg 6.x and the system Playwright + Chromium (pre-installed; not reinstalled). No GPU, no API keys,
# no Blender. Kokoro + Whisper weights reused from the education/pilot-01 cache.
set -euo pipefail
cd "$(dirname "$0")"
npm ci --onnxruntime-node-install-cuda=skip   # CPU only; the optional CUDA download 404s
python3 -I src/assemble.py      # scene.js = english-28 framework + this episode's parts
node src/tts.mjs                 # Kokoro-82M English, Meshline/Recall blend af_bella 0.7 + am_puck 0.3, speed 0.98 -> build/narration
node src/words.mjs               # Whisper base.en word timing + per-line intelligibility -> src/words.json
node src/words_fix.mjs           # pin drifted word onsets (WORD_FIX in src/narration.js, read from the voiced segments)
node src/audio.mjs               # accepted non-looping score + foley + narration -> build/audio/mix.wav (-15 LUFS)
node src/render.mjs --thumb --stills 0 --out build/thumb      # thumbnail = frame 0 + logo row (context/27 §5)
node src/render.mjs --video      # deterministic Three.js frames (SwiftShader WebGL2) in headless Chromium -> build/video.mp4
ffmpeg -y -loglevel error -i build/video.mp4 -i build/audio/mix.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart werbens-30s-english35-01.mp4
cp build/thumb/t_0.00.png werbens-30s-english35-01-thumbnail.png
ffmpeg -y -loglevel error -i werbens-30s-english35-01-thumbnail.png -q:v 2 werbens-30s-english35-01-thumbnail.jpg
bash qa.sh
node src/qa_caption_cover.mjs | tee qa/caption-coverage.txt   # every script word is in a caption group (fails on a gap)
node src/qa_dom.mjs 1            # caption + label bounds / overlaps on every frame -> qa/dom-bounds.json
node src/asr_mix.mjs werbens-30s-english35-01.mp4   # English ASR of the final mix (Whisper base.en) -> qa/asr-mix.json
