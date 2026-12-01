# TableVerse — "Stop That Train!" (area by tiling: 5 rows of 6 = 5 × 6 = 30 squares) · batch 2026-12-01 · english-28 · 01

Deliverables (this folder):
- `tableverse-30s-english28-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english28-01-thumbnail.png` — frame 0 of the film (the hook image is the thumbnail): the runaway toy
  train with the panicking robot driver above, the empty crash frame below; headline "STOP THAT TRAIN!".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only), the only equation is the payoff sign, hard cuts on the 100 bpm beat grid, 2× page texture for close shots, music
ducked −11 dB under speech. Brief, topic decision (area instead of the covered six groups of two), script, sources:
`context/26-episode-stop-that-train.md`. QA: `qa/QA.md`.
Code base: the approved english-25/27 renderer, book, lamp, bunting, captions, CTA card, floor props and baker (folded
flat in close shots); the approved mouse (`src/mouse.mjs`, english-20/24) as the cushion crew and the approved robot
with its conductor cap (`src/robot.mjs`, english-23) as the driver, both unchanged; new: cut-paper toy train (no face on
the engine) with a glowworm-jar wagon, smoke puffs and a snapping brake lever, and the square cushion (`src/train.mjs`);
playroom page with felt hill and tunnel, two-level wooden track, crash frame with hazard edge, shelf and cushion box;
cushion throws, length and height tags, row guides and pulses, area sweep; summit tip-over, race, bonk with camera
shake; uphill-chug foley; music in E-flat major.

## Shot / scene table (frames @ 30 fps; cuts on the beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | medium (frame 0 = thumbnail) | runaway train + robot driver above, empty frame below; headline folds (f30–44) | "Stop that train!…" |
| 54–108 | cut: close on the cab | the brake lever snaps off and flies away (f82) | "…Its brakes are broken!" "Quick, build a cushion wall…" |
| 108–216 | cut: medium | the frame glows (f104); the mice on the shelf point | "…in this frame!" "How many square cushions will fill it?" |
| 216–324 | cut: close on the frame | bottom row lands f222–247 with length tags 1–6; height tags 1–5 + row guides (f270–290) | "One row fits six." "The frame is five rows tall." |
| 324–414 | cut: wide | rows 2–5 fly in (f314–396); the train nears the top | "Six! Twelve! Eighteen! Twenty-four! Thirty!" |
| 414–576 | cut: medium on the wall | rows pulse (f426–450); sign 5 × 6 = 30 (f470); one square (f520) then all 30 light (f528–558) | "Five rows of six: five times six is thirty!" "The wall's area is thirty squares." |
| 576–612 | cut: close | the train tips over the summit and is gone (f576–596) | — |
| 612–666 | cut: wide | it races round onto the lower track (f612–648) and bonks into the wall (f648; camera shake) | "Bonk! Saved by the cushions!" |
| 666–810 | cut: medium | the driver is dizzy, then cheers; the mice and the baker cheer | |
| 810–900 | wide | page turns to the TableVerse card; baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-01-english-28
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (~65 s on 4 cores; frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english28-01-thumbnail.png   # = frame 0
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english28-01.mp4 54,108,216,324,414,576,612,666,810   # cut QA
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, mouse, robot, craft
  primitives, book, bunting, lamp, floor props, captions and CTA card reused from the approved earlier TableVerse
  episodes (same repo); train, cushions, playroom, track, frame, shelf, sign and foreground are new. App icon = verified
  asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: CCSS 3.MD.C.5, 3.MD.C.6, 3.MD.C.7a–b; England NC KS1–2 (Year 4 area by counting squares, Year 5 area of
  rectangles) — see context/26.
