# WastePaisa english-41 episode 01: This doormat used to tie lobster traps together (in 2009 new federal whale-safety rules retired the floating rope that tied Maine lobster traps together → lobstermen swapped it by the pound in the Gulf of Maine Lobster Foundation's buyback for vouchers of $1.40 a pound toward sinking rope → rope maker Custom Cordage (Waldoboro) made about 700 doormats from it and the Maine Float-Rope Co. bought them to resell → the mats were expected to retail from $40; the makers' costs and profit are not published; English, Scrap Shop X-ray)
Deliverables:
- `wastepaisa-30s-english41-01.mp4`: 30.000 s, 1080×1920, H.264 yuv420p, 30 fps / 900 frames, AAC 48 kHz stereo, English narration and captions.
- `wastepaisa-30s-english41-01-thumbnail.png`: a separate 1080×1920 thumbnail. It is the winning frame-zero composition B: a multicoloured
  woven rope doormat flat-on across the series' orange disc, with a lobster buoy hanging off the rope that runs into its border, and the
  hook "LOBSTER ROPE / DOORMATS". Two candidates were compared at 160 px and only the winner was exported (`qa/thumbnail-candidates-160px.png`).

Where things are:
- **Brief and research:** the topic check is in `PRODUCTION-NOTES.md` (= `context/54-english-41-01.md`). The brief asked how retired
  climbing rope becomes woven doormats, with a verified maker and buyer and distinct cost and revenue. No rope or doormat episode existed.
  Climbing-rope mats are sold (Rock+Run lists one at £45), but no named maker selling to a named buyer, with any cost, could be verified,
  so the episode uses a verified same-genre subject: retired lobster float rope woven into doormats (maker Custom Cordage, buyer Maine
  Float-Rope Co., 2009 newspaper reports). The same file holds the thumbnail comparison, final script, sources, sales vs costs, claim map,
  storyboard and QA.
- **Rules:** `context/11-production-format.md`, including the 2026-11-17 live feedback, the 2026-11-19 caption band (ink y ~280–460) and
  the english-29 thumbnail procedure.
- **Post text with sources:** `publishing-caption.txt` (matches the final transcript).
- **QA evidence:** `qa/`.
- **Renderer:** the accepted `../2026-12-16-english-40/src/scene.html` (with its caption auto-shrink), copied with:
  - new twisted-rope, woven over-under doormat, wire lobster trap, right whale, lobster buoy, sea window, rope coil, dock scale, weaving
    frame, mat stack and coin props;
  - two hero candidates (`HERO_PICK = 'B'`);
  - eight scenes.
  Captions, mascot, palette and CTA are unchanged.

## Rebuild (from this folder; reuses pilot-01 node_modules/fonts/synth instruments, preinstalled Playwright + FFmpeg)
The Kokoro model files come from the kokoro-onnx `model-files-v1.0` release and are not committed. If `education/pilot-01` has no
node_modules, run `npm ci` there first (it supplies the fonts).
```bash
<venv-python with kokoro-onnx 0.6.1> audio/tts.py kokoro-v1.0.onnx voices-v1.0.bin audio/lines.json   # Meshline: af_bella 0.7 + am_puck 0.3, en-us, 0.98
python3 audio/mixe41.py                    # accepted voice-forward mix (subtle pad, no loops) -> audio/mix.wav
node src/render.js captions                # optional: caption bounds only -> qa/caption-bounds.json
node src/render.js video video-only.mp4    # 900 frames @ 30 fps; also writes qa/caption-bounds.json
node src/render.js thumb wastepaisa-30s-english41-01-thumbnail.png
ffmpeg -i video-only.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart wastepaisa-30s-english41-01.mp4
```
