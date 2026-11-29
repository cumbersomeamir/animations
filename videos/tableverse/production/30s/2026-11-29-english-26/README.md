# TableVerse — "How Many Costumes?" (correspondence: 4 hats × 5 scarves = 20 costumes, not 4 + 5 = 9) · batch 2026-11-29 · english-26 · 01

Deliverables (this folder):
- `tableverse-30s-english26-01.mp4` — 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, English VO + captions.
- `tableverse-30s-english26-01-thumbnail.png` — frame 0 of the film (the hook image is the thumbnail): the penguin star
  on its revolving stage under the costume board (4 hats, 5 scarves), headline "HOW MANY COSTUMES?".

Style: approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`) with the entertainment-first feedback
(`context/17`) and the format rules set in batch 22 (`context/20`): captions centred at y 372, one headline (frame 0
only), the only equation is the payoff placard, hard cuts on the 100 bpm beat grid, 2× page texture for close shots,
music ducked −11 dB under speech. The pop-up theatre follows the recipe literally: the upright page is the backdrop
(curtains, valance, costume board), the flat page is the stage floor (revolving stage, star, crew camera, placard).
Brief, topic decision (correspondence instead of the covered regrouping), script, sources:
`context/24-episode-how-many-costumes.md`. QA: `qa/QA.md`.
Code base: the approved english-25 renderer, book, lamp, bunting, captions, CTA card and baker (folded flat in close
shots); new: cut-paper penguin puppet with a turning front/edge/back view, four hats, five scarves, mini portraits and
the crew's box camera (`src/penguin.mjs`); theatre page with the costume board; revolving stage with rim lights;
photo flights, slots, hat-row / scarf-column guide lines and pulses; placard; spotlight and confetti; theatre-seat
foreground; shutter, zip and confetti foley; music in G major.

## Shot / scene table (frames @ 30 fps; cuts on the beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | medium (frame 0 = thumbnail) | star under the board, "?" by its head; headline folds (f32–46); hats light (f50–59) | "How many different costumes?…" |
| 54–108 | cut: wide | scarves light one by one (f69–85) | "…Four hats and five scarves!" |
| 108–144 | cut: close | "Nine?" wide eyes; head shake + boing (f130–146) | "Nine? No!" |
| 144–198 | cut: medium | the nine things bounce in turn (f146–186) | "That just counts the hats and scarves." |
| 198–360 | cut: medium | top hat on (f222); slots appear (f232); five spins ending on the beat, flash, photo flies to row 1 (f270–352) | "Try the top hat with every scarf!" "One! … Five!" |
| 360–432 | cut: close | row 1 glows (f381) | "One hat makes five costumes." |
| 432–558 | cut: wide | slots for rows 2–4 (f440); row 1 pulses (f486); spins + rows zip on (f498–542) | "And every hat gets all five scarves:" "Five! Ten! Fifteen! Twenty!" |
| 558–666 | cut: wide | rows pulse (f570), columns pulse (f590), placard 4 × 5 = 20 (f614) | "Four hats times five scarves is twenty costumes!" |
| 666–810 | wide | items wiggle (f676); photo wave (f699); spotlight, confetti, bow, baker cheers (f712) | "Not nine. Twenty! Showtime!" |
| 810–900 | wide | page turns to the TableVerse card; floor puppets fold flat; baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-11-29-english-26
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav
node src/render.mjs --video --workers 4           # -> build/video.mp4 (~85 s on 4 cores; frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english26-01-thumbnail.png   # = frame 0
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts
```

## Sources & licences
- Picture: original code in `src/` (own cut-paper renderer on @napi-rs/canvas, MIT). Baker, craft primitives, book,
  bunting, lamp, captions and CTA card reused from the approved earlier TableVerse episodes (same repo); penguins, hats,
  scarves, camera, theatre, board, revolving stage, placard, confetti and foreground are new. App icon = verified asset
  `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: established narrator — Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1, blend af_bella 0.7 + am_puck 0.3,
  en-us, speed 0.98; model files kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy), no samples, no loop.
- Facts: England NC KS1–2 (Year 3–4 correspondence problems, Year 2 tables); CCSS 3.OA.A.1, 3.OA.C.7 — see context/24.
