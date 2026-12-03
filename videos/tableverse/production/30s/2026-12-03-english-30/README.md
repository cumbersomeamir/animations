# TableVerse — "Sixty Bells for Grandpa Giant" (6 × 2 × 5: pair 2 × 5 = 10, then 6 × 10 = 60) · batch 2026-12-03 · english-30 · 01

Deliverables (this folder):
- `tableverse-30s-english30-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english30-01-thumbnail.png` — frame 0 of the film (the winning cover candidate A of two): a mouse on
  the sleeping giant's nose, a bell stick tipping; headline "DON'T DROP IT!".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only, cover-sized), the only equations are the two payoff signs, hard cuts on the beat grid (90 bpm here: a 20-frame
beat fits the longest counted word), 2× page texture for close shots, music ducked −11 dB under speech. Brief, topic
decision (three-number multiplication instead of the covered 4 × 4), cover comparison, script, sources:
`context/28-episode-sixty-bells.md`. QA: `qa/QA.md`.
Code base: the approved english-25/29 renderer, book, lamp, bunting, captions, CTA card, floor props and baker (folded
flat in close shots); the approved mouse (`src/mouse.mjs`, english-20) for all six orchestra mice, unchanged; new:
cut-paper giant with nightcap, beard, snore bubble, waking eyes and smile, bell sticks with muted/lit/ringing bells
(`src/giant.mjs`); night-bedroom page (window, headboard stage, pillow, patchwork quilt); the near-drop, the dizzy
one-by-one count, pairing into ten-blocks with "10" tags, the two signs, the ring and wake, floating notes; bedpost
foreground; handbell "jingle" foley; music in F major at 90 bpm. `THUMB_CAND=B` renders the rejected cover candidate for
comparison only; `HIDE_SUBJECT=1` renders frame 0 without the cover subject for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 20-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–60 | close (frame 0 = thumbnail) | mouse on the giant's nose, the stick tips (f4–26) and is caught (f28); headline folds (f40–54) | "Shh! Don't drop it!" |
| 60–180 | cut: wide | the giant snores a bubble; the mouse hops back to the headboard band (f66–96) | "Grandpa Giant turns sixty today. The mice need sixty bells!" |
| 180–280 | cut: medium on the band | mice pop up (f188), sticks up (f209), five bells light (f240–264) | "Six mice, two sticks each, five bells on every stick." |
| 280–360 | cut: close | a counting spark races over the bells, a mouse goes dizzy (f296–332); the sticks clap into ten-blocks (f346–352) | "Too many to count one by one? Pair up the sticks!" |
| 360–420 | cut: close on the first mouse | its ten-block glows with a "10" tag (f372); sign 2 × 5 = 10 (f380) | "Two fives make ten." |
| 420–540 | cut: medium-wide | ten-block k rings on f420 + 20k with its "10" tag | "Ten! … Sixty!" |
| 540–620 | cut: wide | all six tens glow in turn; the sign turns to 6 × 10 = 60 (f566) | "Six mice times ten bells is sixty!" |
| 620–720 | cut: close on the giant | all bells ring, the bubble pops (f628); eyes open (f640); big smile (f652); notes float | "Ring! Happy birthday, Grandpa!" |
| 720–800 | cut: wide | the band rings on, the giant beams | |
| 800–900 | wide | page turns to the TableVerse card; baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-03-english-30
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (~80 s on 4 cores; frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english30-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english30-01.mp4 60,180,280,360,420,540,620,720,800 20   # cut QA
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, mouse, craft primitives,
  book, bunting, lamp, floor props, captions and CTA card reused from the approved earlier TableVerse episodes (same
  repo); the giant, bell sticks, bedroom, signs and foreground are new. App icon = verified asset
  `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: England NC KS1–2 (Year 4: multiplying together three numbers; 2 × 6 × 5 = 10 × 6 = 60); CCSS 3.OA.B.5 — see
  context/28.
