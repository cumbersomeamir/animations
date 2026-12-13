# WastePaisa english-37 episode 01: Why would furniture makers want a rice mill's husk? (about a fifth of paddy is husk → coated with resin and hot-pressed into boards for doors and furniture → Indowud near Chennai buys about 3,000 tonnes of husk a year, and an architect curved a staircase from its boards; sales vs costs vs profit from a Government of Uttar Pradesh (MSME 1-Connect) project report for a rice husk board unit, year one; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english37-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english37-01-thumbnail.png`: separate 1080×1920 thumbnail = the winning frame-zero composition B (a glowing hot-press
  platen hanging over a heap of golden rice husk on a vivid orange disc) with the hook "RICE HUSK / INTO BOARDS?".
  Two candidates were compared at 160 px; only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic-repeat check (the brief's clean cardboard offcuts into corrugated corner protectors repeat
  english-10's cardboard sold as shipping packaging, so this episode replaces it with a same-genre processing leftover sold to a maker:
  rice husk pressed into boards), thumbnail comparison, final script, sources (UP MSME 1-Connect project report; Construction World 2022;
  Indowud EPD 2025; IWST/ICFRE), grounded sales, costs and profit, claim map, storyboard and QA are in `PRODUCTION-NOTES.md`
  (= `context/50-english-37-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-12-english-36/src/scene.html` (with its caption auto-shrink), copied with new rice husk board
  props, two hero candidates (`HERO_PICK = 'B'`) and seven scenes. Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed. Run `npm ci` in `education/pilot-01`
first if its node_modules are missing (fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe37.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english37-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english37-01.mp4
```
