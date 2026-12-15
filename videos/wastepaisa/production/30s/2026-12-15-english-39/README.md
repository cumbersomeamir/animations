# WastePaisa english-39 episode 01: Three cups of used coffee, moulded into one plant pot (Dutch firm Coffee Based collects spent grounds from bins it places in offices → turns them into a bio-based granulate for moulding → pot maker elho partnered with it on its Coffee Collection, each pot holding at least three cups of coffee waste → money at both ends: offices pay a fee per cup for the pickup, and elho lists the 14 cm pot at £6.49; costs (pickup, drying, moulding) are not published; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english39-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english39-01-thumbnail.png`: a separate 1080×1920 thumbnail. It is the winning frame-zero composition B, one big moulded
  coffee-ground pot with a coffee plant on the series' orange disc and a tipped cup marked "×3" pouring grounds into it, with the hook
  "3 CUPS / = 1 POT". Two candidates were compared at 160 px and only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic check is in `PRODUCTION-NOTES.md` (= `context/52-english-39-01.md`). The brief asked how spent coffee
  grounds become a usable material for moulded planters. Coffee grounds were used once before (english-27, grown into oyster mushrooms for
  restaurants), but that episode's product, process, buyer and lesson differ, so the brief was kept, with a verified maker (Coffee Based)
  and buyer side (offices paying for the pickup; elho's pot shoppers). The same file holds the thumbnail comparison, final script, sources,
  sales vs costs, claim map, storyboard and QA.
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-14-english-38/src/scene.html` (with its caption auto-shrink), copied with:
  - new paper cup, moulded coffee-ground pot, coffee plant, office coffee machine, grounds bin, trolley, drying drum, granule, injection
    mould and office tower props;
  - two hero candidates (`HERO_PICK = 'B'`);
  - seven scenes.
  Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
The Kokoro model files come from the kokoro-onnx `model-files-v1.0` release and are not committed. If `education/pilot-01` has no
node_modules, run `npm ci` there first (it supplies the fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe39.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english39-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english39-01.mp4
```
