# WastePaisa english-35 episode 01: Can coconut husk dust become a block that sells? (coir fibre mills leave over twice as much pith as fibre → washed to cut its salt, sun-dried and sieved → a hydraulic press packs 5 kg blocks → greenhouse growers buy them, pith = 49% of India's coir exports in 2019-20; sales vs costs vs profit of a surveyed Tamil Nadu coir pith block unit; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english35-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english35-01-thumbnail.png`: separate 1080×1920 thumbnail = the winning frame-zero composition B (a compressed
  "5 KG" coir pith block on a vivid orange disc) with the hook "COCONUT DUST / FOR SALE?".
  Two candidates were compared at 160 px; only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic-repeat check (the brief's retired advertising banners into market bags repeat english-18's flex
  banner tote bags, and english-25 already replaced a billboard-to-bag brief for the same reason, so this episode replaces it with a
  same-genre by-product: coir pith blocks), thumbnail comparison, final script, sources (TNAU survey in IJTRD 2015; PIB 2020; CFC/FAO
  technical paper; UP MSME project profile; IIFL guide), grounded sales, costs and profit, claim map, storyboard and QA are in
  `PRODUCTION-NOTES.md` (= `context/48-english-35-01.md`).
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-09-english-34/src/scene.html` (with its caption auto-shrink), copied with new coir pith props,
  two hero candidates (`HERO_PICK = 'B'`) and seven scenes. Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
Kokoro model files come from the kokoro-onnx `model-files-v1.0` release. They are not committed. Run `npm ci` in `education/pilot-01`
first if its node_modules are missing (fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe35.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english35-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english35-01.mp4
```
