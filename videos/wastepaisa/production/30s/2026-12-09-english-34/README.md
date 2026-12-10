# WastePaisa english-34 episode 01: Can a fallen palm leaf become a plate that sells? (areca palm leaf sheaths bought from growers → washed, sun-dried and graded → moulded in a gas-heated hand press → wholesalers buy, shops resell; sales vs costs vs profit of a surveyed small unit in Karnataka; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english34-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english34-01-thumbnail.png`: separate 1080×1920 thumbnail = the winning frame-zero composition B (a fallen areca leaf
  sheath on a vivid orange disc with a dashed plate circle marked on it) with the hook "PALM LEAF / PLATES?".
  Two candidates were compared at 160 px; only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic-repeat check (the brief's pallet-wood display risers repeat the pallet lessons of hindi-04 and the
  pallet-cut briefs already replaced in english-20 and english-28, so this episode replaces it with a same-genre farm by-product: areca
  leaf sheath plates), thumbnail comparison, final script, the source (Chinnappa et al. 2020, Indian Journal of Agricultural Economics),
  grounded sales, costs and profit, claim map, storyboard and QA are in `PRODUCTION-NOTES.md` (= `context/47-english-34-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-06-english-33/src/scene.html` (with its caption auto-shrink), copied with new areca leaf-plate
  props, two hero candidates (`HERO_PICK = 'B'`) and seven scenes. Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed. Run `npm ci` in `education/pilot-01`
first if its node_modules are missing (fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe34.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english34-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english34-01.mp4
```
