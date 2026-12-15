# TableVerse — "Along, Then Up!" (coordinates in the first quadrant: a lost little owl's home is the nest box at (4, 3) on a moonlit nest-box frame; she flies up 4 and along 3 to a grumpy squirrel's box, (3, 4); four mice sew three stars each on a kite and fly it 4 along, then 3 up — "The first number goes along. The second goes up!") · batch 2026-12-15 · english-39 · 01

Deliverables (this folder):
- `tableverse-30s-english39-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english39-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). The
  little owl, lost and teary, at the corner of the dark nest-box frame, looking up at the boxes; headline "WHICH /
  HOUSE?".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text at all; the address "(4, 3)" is the problem statement (spoken and captioned at f64), and the card
  "(4, 3)" with its coloured 4 (along) and 3 (up) is the payoff (from f700)
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (coordinates instead of the covered 4 groups of 3 = 12), the cover comparison, the script
and the sources are in `context/37-episode-along-then-up.md`. The QA report is `qa/QA.md`.

Code base: the approved english-38 renderer (with the english-32 BT.709 colour-matrix fix), book, bunting, captions,
CTA card, floor props and baker (folded flat in close shots). The page clamp of the camera is now continuous in zoom
(the bounds meet at x 540 when the page just fills the frame), so a shot may cross z 1.06 at any fx.

New in this episode:
- `src/owl.mjs`: a round cut-paper owl facing the viewer (baby and Mum) — heart-shaped face, ear tufts, amber eyes that
  look around; eyes open / teary (sad brows, brimming tears) / happy / closed / wide / dizzy; beating wings, a hug;
  a wooden nest box (roof, round hole, perch, warm light inside); a grumpy squirrel in a nightcap leaning out of a hole
  with an acorn (or smiling and waving); a little mouse in profile with a scarf, needle and hop; a diamond kite with
  four panels (one per mouse colour), three sewn stars per panel, a glow and a bow tail.
- `src/scene.mjs`: the moonlit page (night sky, a sleepy paper moon, violet and blue hills, a meadow with night flowers
  and fireflies) and the **nest-box frame as the coordinate grid**: five posts and four rails, the side post and the
  bottom rail in pale wood as the axes with arrow tips, a brass bolt at the origin, 20 nest boxes on the crossings
  (i 1–5, j 1–4), tree stumps 0–5 along the bottom and plaques 1–4 up the side. Column i is at x 230 + 145·i, row j at
  y 1250 − 150·j; every position on screen comes from these two functions.
- Actions: the teary owl, sniff and hopeless flap; the axis numbers ripple; her wrong flight up 4 (four wing-beats, the
  plaques light) and along 3 (lines flash down to the stumps), with a pink dotted trail; knock, knock; the squirrel pops
  out, throws an acorn, bonk, dizzy stars, tumble; four mice bounce up and sew three stars each (12 pops, one panel per
  mouse); the kite lights; the mice point along, then up; lift-off; the kite's centre steps exactly from point to point
  (a ring marks the point) along the bottom — each stump glows, the mice hop along below holding the string, the owl
  one step behind — then up column 4 — each row flashes across to its plaque — leaving a gold dotted path; the home box
  lights, the kite floats aside, the owl's last step; Mum pops up behind the box, a hug, hearts; the squirrel smiles and
  waves; the payoff card (4, 3), an orange arrow along with the mice hopping along the stumps 1–4, a teal arrow up with
  the plaques 1–3 lighting; confetti stars.
- Music in F major at 100 bpm (a falling D-minor figure for the lost owl, a warm arpeggio, a figure that climbs for "up
  4" and then repeats one note for "along 3", a comic tumble, a stitching figure, a take-off leap, two bare count bars,
  a warm hug bar, a "home" bar that rests under "Home!", a bar that repeats one note and then climbs for "the first
  number goes along, the second goes up", and the CTA resolution), with crickets, hoots, a sniff, flaps and blips,
  knocks, a pop and "nope", whoosh, bonk, slide-whistle tumble and bump, thread zips and sparkles, glow and jingle, a
  gust, count ticks, chimes and hops, a ding, a flutter, Mum's pop and hoot, a jingle and giggle, card pops and glows,
  confetti, a jackpot and the page (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject (the owl, and the squirrel for B), for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the lost, teary owl at the corner of the dark nest-box frame; a sniff (f20), a hopeless flap (f26); the headline folds away (f26–40) | "Oh no! The little owl is lost!" |
| 54–126 | full page | the moonlit frame of 20 nest boxes, stumps 0–5 and plaques 1–4 ripple; a hoot (f98) | "Her home is at four, three." |
| 126–252 | cut: follow the flight, then pull back | up 4 (f134–167, plaques 1–4 light), along 3 (f176–198, lines flash down to stumps 1–3), pink trail; knock, knock (f206, 212); the squirrel (f216), acorn (f224), bonk (f230), tumble to the meadow (f232–252) | "Up four... along three..." "Oops! Wrong house!" |
| 252–396 | cut: close on the meadow | four mice sew three stars each into their own kite panel (f272–344); the kite lights (f336); the mice point along, then up; the dizzy owl cheers up | "Four mice sew three stars each on a big kite!" "Along the corridor, then up the stairs!" |
| 396–504 | cut: medium, panning right | lift-off to the corner (f398–408); the kite lands on 1, 2, 3, 4 along (f418, 436, 454, 472), each stump glows, the mice hop along below, the owl one step behind; the gold path | "One! Two! Three! Four! Along!" |
| 504–594 | cut: medium | the kite lands on rows 1, 2, 3 of column 4 (f514, 532, 550), each row flashes across to its plaque; the box at (4, 3) lights (f562), the kite floats aside, the owl's last step (f566–576) | "One! Two! Three up!" |
| 594–684 | cut: close on home | Mum pops up (f604), a hug (f610), hearts; the squirrel smiles and waves (f640) | "Four along, then three up. Home!" |
| 684–810 | cut: full page, slow push | the card (4, 3) (f700); the 4 turns orange, the along arrow, the mice hop along the stumps 1–4 (f714); the 3 turns teal, the up arrow, plaques 1–3 light (f752); confetti stars | "The first number goes along. The second goes up!" |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-15-english-39
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english39-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english39-01.mp4 54,126,252,396,504,594,684,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english39-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the owls, squirrel, mice, star kite, nest boxes, the nest-box frame grid and the moonlit page.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/37):
  - England NC KS1–2, Year 4 statutory ("Geometry – position and direction"): "describe positions on a 2-D grid as
    coordinates in the first quadrant"; non-statutory: "They read, write and use pairs of coordinates, for example
    (2, 5) …".
  - CCSS 5.G.A.1: "… the first number indicates how far to travel from the origin in the direction of one axis, and the
    second number indicates how far to travel in the direction of the second axis …".
  - "Along the corridor, then up the stairs" is a common classroom saying, not curriculum text. The owls, the squirrel,
    the nest-box frame and the sewing mice are fiction.
