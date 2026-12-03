# WastePaisa english-30 episode 01: Can an old seat belt sell again? (scrapped-car seat belts → cut free, scrubbed, sun-dried → stitched on as tote shoulder straps → buyers abroad, English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english30-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english30-01-thumbnail.png`: separate 1080×1920 thumbnail = the winning frame-zero composition A (a vivid orange tote whose
  seat-belt strap's latch plate is about to clip into the buckle on its front) with the hook "THIS SELLS AGAIN?". Two candidates were compared
  at 160 px; only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** topic check (fresh), thumbnail comparison, final script, sources (Jaggery via The Better India 2022 and Global
  Indian 2022, Jaggery's own site, US FMVSS 209 webbing rule), labelled ten-tote economics (revenue vs profit), claim map, storyboard and QA
  are in `PRODUCTION-NOTES.md` (= `context/43-english-30-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-02-english-29/src/scene.html` (with its caption auto-shrink), copied with new seat-belt props, two
  hero candidates (`HERO_PICK = 'A'`) and eight scenes. Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed. Run `npm ci` in `education/pilot-01`
first if its node_modules are missing (fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe30.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english30-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english30-01.mp4
```
