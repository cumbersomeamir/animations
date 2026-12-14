# TableVerse — "Level the Feast!" (the meaning of the equals sign: the lantern-feast table hangs from an oak branch like a balance; three hedgehogs' berries — 5 + 3 on one tray, 4 on the other — tip it; Sprout brings 4 more and it levels: 5 + 3 = 4 + 4, "equals means the same on both sides") · batch 2026-12-14 · english-38 · 01

Deliverables (this folder):
- `tableverse-30s-english38-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english38-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). The
  feast table tipped hard down on the left — a steep deep-violet diagonal, the heavy tray of red berries low, the
  light tray high — with the three worried hedgehogs below; headline "IT'S / TIPPING!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text before the payoff: during the proof the counts live in the count captions ("5, 6, 7, 8", "4") and
  the number tags above the trays (8 and 4, then 5, 6, 7, 8 as the berries land); "5 + 3" and "4 + 4" with the "="
  between them appear only at the payoff (from f632)
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (the equals sign instead of the covered 3 × 5 = 15 equal groups), the cover comparison,
the script and the sources are in `context/36-episode-level-the-feast.md`. The QA report is `qa/QA.md`.

Code base: the approved english-37 renderer (with the english-32 BT.709 colour-matrix fix), book, bunting, captions,
CTA card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/hedgehog.mjs`: three cut-paper hedgehogs in profile — Bramble (orange scarf), Hazel (pink scarf and bow) and
  little Sprout (teal scarf, leaf hat); eyes open / happy / closed / wide / worried / squeeze, mouths smile / grin /
  open / o / flat; arms that point, cheer or stretch up to hang on; squash; curling into a spinning spiky ball with
  berries stuck on top; berries on the spines; red berries with a leaf cap and a glow ring; wooden trays with a leaf
  liner; paper lanterns that light up; mouse guests with lantern poles.
- `src/scene.mjs`: the dusk clearing page (a peach-to-violet sky with early stars, plum and olive hills, a mossy meadow
  with fallen leaves, two autumn trees), the old oak branch with leaf clusters and eight hanging lanterns, the berry
  bush, and the **hanging feast table**: a plank with a deep-violet scalloped cloth on a rope bridle from a ring under
  the branch, turning about the ring like a balance. Its tilt comes from a precomputed damped swing toward a target of
  4° per berry of difference (heavier side down; 0 when the sides match); Sprout hanging on is a bigger load.
- Actions: the tipped table bobbing on its ropes at the start; Sprout's crouch, jump, hang (the table swings right over), let-go and
  bump; the giggles; the counts glowing on the trays (the dice five lights at once, then six, seven, eight; the square of
  four); the number tags; Sprout curling up and rolling into the bush (it shakes, leaves fly) and rolling back with four
  berries on his spines; four flicks, each berry arcing into the right tray and tipping the table a step closer to level;
  the tags turning into 5 + 3 and 4 + 4 with a big "=" between them; the lanterns lighting one by one; confetti and the
  cheering feast.
- Music in D major at 100 bpm (a worried B-minor figure for the tipping table, a warm arpeggio, a jumping figure for
  Sprout's ride, a comic bar, a bare count bar, a sparse "not the same" bar, a rolling run, a figure that climbs one step
  per flicked berry, a bright "level" bar, a palindrome figure under the "=", a feast bar and the CTA resolution), with
  crickets and birds, rope creaks and swings, the flap, squeak, boing, grab, slide whistle, bump, count ticks and chimes,
  tag pops, a wah-wah, squish, rolls, bush crunches, twangs and plops, a ding and sparkle, lantern glows, a jackpot,
  jingle, confetti, a giggle and the page (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject (the table, and Sprout for B), for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the feast table tipped hard down on the left, bobbing on its ropes (−22° → −13° → −16°), the worried hedgehogs below; the headline folds away (f26–40) | "Oh no! The feast table is tipping!" |
| 54–144 | cut: full page | the lantern-feast clearing at dusk: the tilted table, three hedgehogs, unlit lanterns, mice guests; Sprout gets an idea | "Three hedgehogs brought berries for the lantern feast." |
| 144–252 | cut: medium on the right | Sprout jumps (f152), grabs the high end (f162) and hangs on — the table swings over the other way — lets go (f198), bump (f212); the others giggle | "Sprout, you're not a berry!" |
| 252–360 | cut: close on the left tray | "Count each side!" — the dice five glows (f288), then six (f306), seven (f324), eight (f342); tag 8 (f346) | "Count each side!" "Five! Six! Seven! Eight!" |
| 360–414 | cut: close on the right tray | the square of four glows (f362); tag 4 (f366) | "Four!" |
| 414–504 | cut: wide | tags 8 and 4; the 4 shakes, wah-wah; Sprout curls up (f476) and rolls into the berry bush (f482–504) | "Eight and four are not the same!" "Sprout needs four more berries!" |
| 504–594 | cut: medium | the bush shakes; Sprout rolls back with four berries on his spines (f520–536), uncurls and flicks them onto the right tray (f546, 552, 558, 564): the tag counts 5, 6, 7, 8 and the table steps level (f572) | "Four and four make eight." |
| 594–684 | cut: medium | level: the tag 5 + 3 (f632), the "=" (f672); the lanterns light one by one (f620–664) | "Level! Five plus three is the same as four plus four!" |
| 684–810 | cut: wide, slow push | 4 + 4 (f686): 5 + 3 = 4 + 4 across the balance; the feast — confetti, cheering hedgehogs, mice and baker; both trays glow on "both sides" (f764) | "Equals means the same on both sides." |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-14-english-38
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english38-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english38-01.mp4 54,144,252,360,414,504,594,684,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english38-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the hedgehogs, berries, trays, lanterns, mice, berry bush, the hanging feast table and the dusk
    clearing page.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/36):
  - England NC KS1–2, Year 1 statutory: "read, write and interpret mathematical statements involving addition (+),
    subtraction (–) and equals (=) signs". Year 5 statutory: "… including understanding the meaning of the equals sign";
    non-statutory: "Pupils use and explain the equals sign to indicate equivalence … (for example, 13 + 24 = 12 + 25 …)".
  - CCSS 1.OA.D.7: "Understand the meaning of the equal sign, and determine if equations involving addition and
    subtraction are true or false." CCSS Table 1, note 1: the = sign "always does mean is the same number as".
  - The hedgehogs, the hanging feast table and the berries carried on spines are fiction; no claim about real
    hedgehogs is made.
