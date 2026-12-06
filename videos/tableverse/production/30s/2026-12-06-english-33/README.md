# TableVerse — "Come Back, Kite!" (repeating-pattern prediction with the 3 times table: every third bow is blue, so bow 20 is purple; 21 = 3 × 7 is blue) · batch 2026-12-06 · english-33 · 01

Deliverables (this folder):
- `tableverse-30s-english33-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english33-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). A
  squirrel is yanked off its feet, clinging to the string of a grinning runaway kite; headline "COME BACK, KITE!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- the only "equation" text is the payoff sign (3 times table: 3 6 9 12 15 18) and the "21 is 3 × 7" caption
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames)
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (a repeating pattern with the 3 times table instead of the covered 2 × 6 = 12 equal
groups), the cover comparison, the script and the sources are in `context/31-episode-come-back-kite.md`. The QA report
is `qa/QA.md`.

Code base: the approved english-32 renderer (with the BT.709 colour-matrix fix), book, lamp, bunting, captions, CTA
card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/squirrel.mjs`: a cut-paper squirrel with eye, mouth and arm poses, holds, a dangle pose and a bow that pops onto
  its tail.
- `src/kite.mjs`: the kite with a face, fluttering edges and a bridle; paper bows (solid, ghost and glow); knot tags; the
  tent peg; the string.
- The meadow page print (sky, clouds, lilac/teal hills, stripes, tufts, daisies) and a blurred grass-and-dandelion
  foreground.
- The tail path: 20 knots on the ground, then an airborne curve with a ripple.
- Actions: the yank, drop and peg; the runs; the count hops; predicted (ghost) bows; the sign; the montage; bow 20; the
  peg pop and grab; the launch; the 21st bow.
- Music in F major at 100 bpm, with wind, flutter, twang, thunk, patter, pop, chime, zip and whoosh foley
  (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject, for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the squirrel is airborne on the kite string. It yanks on "kite" (f17), drops onto the grass (f20–28) and thunks the tent peg in (f34). The headline folds away (f26–40) | "Come back, kite!" |
| 54–180 | cut: wide | the pegged kite and its long tail across the meadow. Knot tags 1–20 pop along it (f61–80). The squirrel ties bows 1–6: orange, purple, blue, orange, purple, blue (f113–166) | "Its tail needs twenty bows: orange, purple, blue, again and again!" |
| 180–252 | cut: follow | the squirrel races down the tail to knot 20, its bow flicking orange, purple, blue (f184–234). A big "?" pops up (f239) | "Orange, purple or blue for bow twenty?" |
| 252–324 | cut: medium | it races back up to knot 3 and hops: tag 3 turns big and blue, and a predicted blue bow appears (f306); the same at 6 (f324) | "Every third bow is blue: Three! Six!" |
| 324–414 | cut: pan along the tail | the hops continue at 9, 12, 15 and 18 (f342–398), each with a blue tag and a blue bow | "Nine! Twelve! Fifteen! Eighteen!" |
| 414–468 | cut: wide | the sign "3 times table / 3 6 9 12 15 18" stands up on the hill (f420–432), then folds (f456–466) | "The three times table!" |
| 468–558 | cut: close at the tail end | the squirrel hops to 19: the tag turns orange (f474) and an orange bow is predicted (f490). Then 20: purple (f519, f531) | "So nineteen is orange, and twenty is purple!" |
| 558–612 | cut: wide | the squirrel zips back to knot 7 and ties bows 7–19 in a whirl (f566–608) | "Tie them all, quick!" |
| 612–684 | cut: close | bow 20 tied purple (f620), ding and sparkle; the "Yes!" jump (f642). The kite tugs the peg out (f660) and the squirrel grabs the tail end (f666) | "Twenty: purple! Yes!" |
| 684–720 | cut: wide | up, up and away: the kite climbs with all 20 bows, the squirrel dangling from the tail end | "Up, up and away!" |
| 720–810 | cut: close | a 21 tag pops up at the squirrel (f728). On "blue" a blue bow pops onto its own tail (f783) and the 21 tag turns big and blue; it laughs (f788) | "Twenty-one is three times seven: blue!" |
| 810–900 | wide | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-06-english-33
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english33-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english33-01.mp4 54,180,252,324,414,468,558,612,684,720,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english33-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, lamp,
    floor props, captions and CTA card.
  - New in this episode: the squirrel, kite, bows, tags, peg, meadow page and foreground.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/31):
  - England NC KS1–2, Year 2: "order and arrange combinations of mathematical objects in patterns and sequences";
    "count in steps of 2, 3, and 5 from 0".
  - England NC KS1–2, Year 3: "recall and use multiplication and division facts for the 3, 4 and 8 multiplication
    tables".
  - CCSS 4.OA.C.5: "Generate a number or shape pattern that follows a given rule…"
  - CCSS 3.OA.D.9: "Identify arithmetic patterns (including patterns in the addition table or multiplication table)…"
