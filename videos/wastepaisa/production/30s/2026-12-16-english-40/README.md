# WastePaisa english-40 episode 01: This shipping insert grew from crop waste in about a week (Mushroom Packaging, a division of Ecovative Design, fills tray moulds with hemp hurd and mycelium → 4 days in the tray, 2 more out of it, then kiln-dried to stop growth → lighting brand Rich Brilliant Willing (RBW) has shipped its glass sconces in a two-part end cap for eight years → money in: a flat $1,350 design and prototyping fee, then typically $2,000–$9,000 for the production tool; the per-part price and the maker's costs are not published; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english40-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english40-01-thumbnail.png`: a separate 1080×1920 thumbnail. It is the winning frame-zero composition B: a glowing
  glass globe light sitting in a big cream end cap on the series' orange disc, with the top cap hovering above, and the hook
  "GROWN FROM / CROP WASTE". Two candidates were compared at 160 px and only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic check is in `PRODUCTION-NOTES.md` (= `context/53-english-40-01.md`). The brief asked how clean foam
  packaging offcuts become protective inserts for local shipments, with a verified maker and buyer and separate costs and sales. No foam
  episode existed. No foam-offcut-to-insert chain with a named buyer and any money figure could be verified, so the episode uses a
  verified same-genre subject: waste grown into protective shipping inserts that replace foam (maker Mushroom Packaging / Ecovative,
  buyer RBW). The same file holds the thumbnail comparison, final script, sources, sales vs costs, claim map, storyboard and QA.
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-15-english-39/src/scene.html` (with its caption auto-shrink), copied with:
  - new hemp hurd chips, mycelium threads, grown end cap (with an X-ray view), glass globe light, hemp stalks, mushroom, grow tray, kiln,
    aluminium production tool, wire-frame 3D model and shipping box props;
  - two hero candidates (`HERO_PICK = 'B'`);
  - seven scenes.
  Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
The Kokoro model files come from the kokoro-onnx `model-files-v1.0` release and are not committed. If `education/pilot-01` has no
node_modules, run `npm ci` there first (it supplies the fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe40.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english40-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english40-01.mp4
```
