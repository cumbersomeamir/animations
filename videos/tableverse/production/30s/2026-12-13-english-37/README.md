# TableVerse — "Drum It Around!" (quarter, half and whole turns: the river parade's duck boat faces the wrong way; four otters grab three floating drums each, and every drum BOOM turns the boat a quarter turn clockwise — two quarter turns make a half turn, four make a whole turn) · batch 2026-12-13 · english-37 · 01

Deliverables (this folder):
- `tableverse-30s-english37-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english37-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). The duck
  boat's worried yellow figurehead close up, beak pointing down the river against the cream parade arrows, two floating
  drums beside it; headline "WRONG / WAY!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text before the payoff: during the proof the count lives in the count captions ("1, 2, 3, 4") and the
  numbered dial wedges; the only summary line, "2 quarters make a half turn. / 4 make a whole turn!", comes with the
  payoff card after the fix
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); every BOOM also lands on a beat; the page turn to the
  CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (quarter / half / whole turns instead of the covered 4 × 3 = 12 equal groups), the cover
comparison, the script and the sources are in `context/35-episode-drum-it-around.md`. The QA report is `qa/QA.md`.

Code base: the approved english-36 renderer (with the english-32 BT.709 colour-matrix fix), book, bunting, captions,
CTA card, floor props and baker (folded flat in close shots). The window behind the book is a daytime sky this time.

New in this episode:
- `src/otter.mjs`: four cut-paper sea otters floating on their backs, seen from above (pink, orange, teal and purple
  caps; eyes open / happy / closed / wide / squeeze / dizzy, mouths smile / open / o / puff / grin; arms at rest, raised
  or sitting on their paws; up to three drums on the tummy); patterned hand drums; the **duck boat** seen from above
  (red hull with a cream stripe, wooden deck, bunting, a striped round canopy, a big yellow duck figurehead with a
  beak, worried / happy / dizzy / wide eyes, a feather-fan tail); swan, frog and fish mini parade boats; the **turn
  dial** (a dashed circle, quarter lines, a start star, one wedge per quarter turn in the drummer's colour, optional
  numbers 1–4, an orange pointer on the rim); boom rings.
- The river page print, seen from above: grassy banks with trees and flowers, ripples, lily pads, cream chevrons
  pointing up the river (the parade's way) and a stone bridge packed with a cheering crowd and bunting.
- Actions: the duck's worried look left and right; the otters pop up with a splash and each catches three drums
  (plop, plop, plop); the wind-up and slam of each BOOM with boom rings and a whirl of water while the boat swings a
  quarter turn (outBack, so it wobbles into place) and the dial fills one wedge; the half-turn cheer; teal and purple
  too excited — BOOM … "Stop!" … BOOM — the whole turn and the dizzy duck; the proof dial (the pointer steps round
  1, 2, 3, 4 back to the start star, the full circle glows; then just two quarters to the parade); the fix while teal
  and purple sit on their paws; hooray, confetti, the parade sets off under the bridge; the payoff card with two mini
  dials (a half turn and a whole turn, each with a mini duck boat).
- Music in G major at 100 bpm (a worried E-minor figure for the wrong-way boat, bouncy splashes, a wind-up into the
  first BOOM, a proud rise for the half turn, a figure that tumbles past its goal for the overshoot, a sad dizzy bar, a
  bare count bar, a figure that goes round and lands back on its first note for the whole turn, a half-way figure, a
  hooray bar and a little parade march), with the river bed, birds, party horns, flap, splashes, plops, big-drum BOOMs,
  whirls, a jingle, a wah-wah, count ticks and chimes, sparkles, page, glint, ding, jackpot and confetti
  (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject (the duck boat), for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the duck boat's worried figurehead facing down the river against the parade arrows; it looks left and right (f6–22); the headline folds away (f26–40) | "The duck boat is facing the wrong way!" |
| 54–144 | cut: full page | the parade (swan, frog and fish boats) waits by the bridge; the four otters pop up with a splash (f64, 72, 80, 88) and each catches three floating drums | "Four otters grab three floating drums each." |
| 144–234 | cut: medium on the left | "Drum it around!" — pink winds up and BOOMs (f180): the boat makes a quarter turn and the dial fills its first quarter | "Drum it around!" "A quarter turn!" |
| 234–306 | cut: medium on the right | orange BOOMs (f234): a half turn — the duck faces the parade; everyone cheers (f250–300) | "A half turn! It faces the parade!" |
| 306–360 | cut: medium | teal BOOMs anyway (f306) … "Stop!" … purple BOOMs (f342): a whole turn, a sad wah-wah | "Stop!" |
| 360–432 | cut: close | the dizzy duck back where it started (f358–428); the otters' jaws drop | "Oh no! A whole turn. Back where we started!" |
| 432–576 | cut: full page | the proof dial: the pointer steps a quarter turn on each count — 1 (f432), 2 (f450), 3 (f468), 4 (f486) — back to the start star; the full circle glows (f504–566) | "One! Two! Three! Four!" "Four quarter turns make a whole turn." |
| 576–630 | cut: medium | the dial resets; just two quarters (f598, f610): the pointer points at the parade | "A half turn is just two quarter turns." |
| 630–684 | cut: medium | pink and orange BOOM once each (f630, f648) while teal and purple sit on their paws; the duck faces the parade; ding; hooray and confetti (f666) | "Hooray! Off to the parade!" |
| 684–810 | cut: medium, tilting up | the parade sets off up the river under the bridge (f690–806); the payoff card pops (f716): a half turn = two quarters, a whole turn = four | "Two quarters make a half turn. Four make a whole turn!" |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-13-english-37
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english37-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english37-01.mp4 54,144,234,306,360,432,576,630,684,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english37-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the otters, drums, duck boat, mini parade boats, turn dial, river page and bridge.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/35):
  - England NC KS1–2, Year 1 statutory: "describe position, direction and movement, including whole, half, quarter and
    three-quarter turns". Year 2 statutory: "… distinguishing between rotation as a turn and in terms of right angles
    for quarter, half and three-quarter turns (clockwise and anti-clockwise)". Year 3 statutory: "… recognise that two
    right angles make a half-turn, three make three quarters of a turn and four a complete turn".
  - CCSS 4.MD.C.5a: an angle is measured "by considering the fraction of the circular arc between the points where the
    two rays intersect the circle".
  - The drumming otters, the duck boat that turns on each BOOM and the river parade are fiction; no claim about real
    otters is made.
