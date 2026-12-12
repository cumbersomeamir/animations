# TableVerse — "The Mirror Path" (line symmetry: five fireflies bring two paper lanterns each to light a lost moth's way to the moon festival, but their path wobbles; folding the page on the middle line proves which lanterns have a mirror twin — same height, same distance from the line — and five pairs make ten lanterns, 5 × 2 = 10) · batch 2026-12-12 · english-36 · 01

Deliverables (this folder):
- `tableverse-30s-english36-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english36-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). The lost
  moth on its leaf at the bottom of the dark path, sad eyes, a tear, drooping antennae; headline "LOST IN / THE DARK!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text before the payoff: during the proof the tally lives in the count captions ("2, 4, 6, 8, 10!") and
  the number tags on the middle line; the only equation, 5 × 2 = 10, is the festival banner after the second fold
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (line symmetry instead of the covered 5 × 2 = 10 equal groups / counting in twos), the
cover comparison, the script and the sources are in `context/34-episode-the-mirror-path.md`. The QA report is
`qa/QA.md`.

Code base: the approved english-35 renderer (with the english-32 BT.709 colour-matrix fix), book, bunting, captions,
CTA card, floor props and baker (folded flat in close shots). The desk lamp was left out of this episode so that nothing
off the page looks like one of the lanterns.

New in this episode:
- `src/moth.mjs`: a cut-paper moth (fluffy collar, lilac and pink wings with eye spots, feathery antennae; eyes open /
  sad / happy / closed / wide / dizzy, mouths smile / sad / o / open / wobble, a tear, drooping antennae, blush); five
  fireflies (peach heads, plum bodies, scarves in pink, orange, yellow, lilac and mint, glowing tails, lilac wears
  glasses); paper lanterns in the five colours with stakes, swing, ghost (twin-spot) and pulse states; tick and cross
  marks; number tags.
- The moonlit meadow page print (night sky with stars, the moon, clouds, a ridge, festival tents and string lights, a
  teal meadow, a narrowing violet path with flowers, mushrooms and bell flowers, the moth's leaf, the red moon gate).
- A vertical-hinge **folding flap**: the right half of the page folds over the middle line (front drawn in strips, the
  back as one mirrored, translucent tracing-paper image that shows the right-half lanterns), with a flap shadow and the
  cream under-page — the fold is the proof.
- Actions: the fireflies' arrival and show-off; the hurried tosses (each pair lands on pop-up stakes and lights); the
  moth's zigzag, BONK, tumble and dizzy stars; yellow draws the middle line with its tail; lilac and mint pull the page
  edge for both folds; crosses and the single tick; the twin demo (ghost twin spot, dashed level line, equal arrows from
  the line); the count, each stray carried to its twin spot on the beat with a number tag; lilac's bow; five ticks; the
  fly-up with rows flaring; the festival banner, fireworks and a mirror-pair dance at the gate.
- Music in F major at 100 bpm (a falling D-minor figure for the lost moth, a palindromic "mirror" figure under the twin
  rule, bare bars under the count bells, a soaring lift for the fly-up), with crickets, sniffles, flutters, tosses,
  thunks, glows, bonk, slide, nope buzzes, dings, page, chimes, jackpot, sparkles and fireworks
  (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject, for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the lost moth on its leaf, a tear, sniffles (f10, f32); the headline folds away (f26–40); the fireflies fly in (from f30) | "This little moth is lost in the dark!" |
| 54–144 | cut: full page | the night meadow and the far moon gate; the five fireflies arrive (–f96) and each lifts its two unlit lanterns (f100–132) | "Five fireflies bring two lanterns each." |
| 144–198 | cut: close on the path | a dashed arrow up the path (f138–170); the hurried tosses, two lanterns per firefly landing and lighting (f150–194) | "Light a path to the moon festival!" |
| 198–252 | cut: medium | the moth takes off (f200), zigzags after the lights… BONK into the mint lantern in the path (f236), the lantern swings | "Whoa! A wobbly path!" |
| 252–360 | cut: full page | the moth tumbles back to its leaf, dizzy (f238–302); yellow draws the middle line (f284–300); lilac and mint fold the page (f304–322): four crosses, one tick (f324–336); unfold (f344–358) | "Fold the page on the middle line." "Only one pair matches!" |
| 360–486 | cut: close on the left half | pink pulls up its stray (f382); the dashed twin spot (f400); the level line (f428–442) and equal arrows (f452–470); the line pulses (f476) | "Each lantern needs a mirror twin: same height, same distance from the line." |
| 486–594 | cut: medium, tilting up the path | each stray carried to its twin spot on the beat with a tag on the line: 2 (f504), 4 (f522), 6 (f540), 8 — lilac bows (f558), 10 (f576) | "Two! Four! Six! Eight! Ten!" |
| 594–684 | cut: full page | the tags fold away (f598–608); fold 2 (f614–632): five ticks (f634–646); unfold (f654–672) | "Fold again. A perfect match!" |
| 684–756 | cut: medium, tilting up | the moth flies straight up the middle (f688–752), the fireflies escort it in mirror pairs, each row of lanterns flares as it passes | "Five pairs, ten lanterns: a mirror path!" |
| 756–810 | cut: close at the gate | the banner 5 × 2 = 10 (f748); the fireflies open into a ring below it (yellow loops round to the front); fireworks (f766, 780, 794) | — |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-12-english-36
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english36-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english36-01.mp4 54,144,198,252,360,486,594,684,756,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english36-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the moth, fireflies, lanterns, marks, the moonlit meadow page, the moon gate and the folding
    flap.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/34):
  - England NC KS1–2, Year 2 statutory: "identify and describe the properties of 2-D shapes, including the number of
    sides and line symmetry in a vertical line". Year 4 statutory: "identify lines of symmetry in 2-D shapes presented
    in different orientations"; "complete a simple symmetric figure with respect to a specific line of symmetry".
  - CCSS 4.G.A.3: "Recognize a line of symmetry for a two-dimensional figure as a line across the figure such that the
    figure can be folded along the line into matching parts. Identify line-symmetric figures and draw lines of
    symmetry."
  - The moth, the fireflies carrying lanterns and the moon festival are fiction.
