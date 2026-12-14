# WastePaisa english-38 episode 01: One palmyra leaf makes up to 20 nursery bags (mangrove nurseries generally use plastic bags → weavers in Kollukkadu, Tamil Nadu, hand-weave nursery bags from dried palmyra leaves → in the Palk Bay trial the bags held up in tidal mud for up to 6 months and roots spread better → Thanjavur's district administration asked for 6,000 bags; weaver revenue (₹15 a bag, up to ₹300 per leaf) kept apart from costs (the leaf, and 40 minutes of weaving per bag); English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english38-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english38-01-thumbnail.png`: a separate 1080×1920 thumbnail. It is the winning frame-zero composition A, one big dried
  palmyra fan leaf on a dark stage, with the hook "ONE LEAF / 20 BAGS?". Two candidates were compared at 160 px and only the winner was
  exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic check and substitution are in `PRODUCTION-NOTES.md` (= `context/51-english-38-01.md`). The brief
  proposed surplus jute cloth made into reusable plant-pot sleeves for nurseries. That product, its maker and its buyer could not be
  verified, and the nursery buyers quoted in the readable sources called jute bags too expensive. The episode therefore uses a verified
  same-genre subject: hand-woven palmyra leaf nursery bags with a named maker and buyer. The same file holds the thumbnail comparison,
  final script, sources (Mongabay India 2023; Restoration Ecology 2023), revenue vs costs, claim map, storyboard and QA.
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-13-english-37/src/scene.html` (with its caption auto-shrink), copied with:
  - new palmyra leaf, woven bag, plastic bag, seedling, mud, tide, X-ray root, cart, coin and clock props;
  - two hero candidates (`HERO_PICK = 'A'`);
  - seven scenes.
  Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
The Kokoro model files come from the kokoro-onnx `model-files-v1.0` release and are not committed. If `education/pilot-01` has no
node_modules, run `npm ci` there first (it supplies the fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe38.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english38-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english38-01.mp4
```
