# WastePaisa english-25 episode 01: Power plants want this straw. (paddy straw → moisture test → dry → grind → hot ring die → biomass pellets co-fired by coal power plants, English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english25-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english25-01-thumbnail.png`: separate 1080×1920 thumbnail = the frame-zero composition ("POWER PLANTS WANT THIS STRAW").

Where things are:
- **Brief and research:** the brief's billboard-to-bag topic repeated english-18 (flex banner totes), so an unrelated subject was chosen
  and recorded. Final script, sources, labelled per-tonne economics (revenue vs profit), claim map, storyboard and QA are in
  `PRODUCTION-NOTES.md` (= `context/38-english-25-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback and the 2026-11-19 caption band (ink y ~280–460).
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-11-23-english-24/src/scene.html`, copied with new straw-pellet props and nine scenes. Captions,
  mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed.
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe25.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english25-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english25-01.mp4
```
