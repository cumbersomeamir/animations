# WastePaisa english-27 episode 01: Used coffee grows mushrooms that sell. (spent coffee grounds → heat-treated by brewing → mixed with straw and spawn → mycelium → oyster mushrooms → restaurants, English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english27-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english27-01-thumbnail.png`: separate 1080×1920 thumbnail = the frame-zero composition ("USED COFFEE GROWS MUSHROOMS").

Where things are:
- **Brief and research:** topic check (fresh; no earlier coffee or mushroom episode), final script, sources (RotterZwam, GroCycle,
  PLoS ONE 2021, ICAR-DMR via the Principal Scientific Adviser, ICAR Indian Horticulture 2023), labelled crop economics (revenue vs
  profit), claim map, storyboard and QA are in `PRODUCTION-NOTES.md` (= `context/40-english-27-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback and the 2026-11-19 caption band (ink y ~280–460).
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-11-29-english-26/src/scene.html`, copied with new coffee-mushroom props and nine scenes. Captions,
  mascot, palette and CTA are unchanged, except that the caption font now shrinks only when a line would exceed 790 px.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed.
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe27.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english27-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english27-01.mp4
```
