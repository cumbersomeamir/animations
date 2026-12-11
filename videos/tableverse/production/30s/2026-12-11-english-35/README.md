# TableVerse — "Who Can Pay 40?" (coin value with skip counting: three tiny dragons have four coins each, but four coins are not the same money — 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40; only Ruby's four 10-coins pay the 40 for the glowstone that launches their parade float) · batch 2026-12-11 · english-35 · 01

Deliverables (this folder):
- `tableverse-30s-english35-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english35-01-thumbnail.png`: frame 0 of the film, from cover candidate A (the winner of two). The
  three tiny dragons — Moss, Sky and Ruby — holding up their four-coin fans (big copper 2s, silver 5s, tiny gold 10s)
  at the glowstone machine; headline "WHO CAN / PAY 40?".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text before the payoff: the totals are shown by the count captions ("2, 4, 6, 8"), the machine's display
  and its 0–40 fill bar; the only equations are on the payoff card (4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40)
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (coin value instead of the covered 3 × 4 = 12 equal groups), the cover comparison, the
script and the sources are in `context/33-episode-who-can-pay-40.md`. The QA report is `qa/QA.md`.

Code base: the approved english-34 renderer (with the english-32 BT.709 colour-matrix fix), book, lamp, bunting,
captions, CTA card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/dragon.mjs`: a cut-paper baby dragon in three colourways (moss green, sky blue, ruby red) — horns, crest, ear
  fins, wings that flap, belly plates, a swishing tail; eyes open / happy / wide / closed / determined / worried / dizzy
  / smug, mouths smile / open / o / grin / laugh / wobble / smug / giggle, arm poses, puff-up and blush; a dragon head
  for the card; and currency-neutral coins stamped 2 (copper), 5 (silver) and 10 (gold) with spin, shadow and glow.
- `src/props.mjs`: the GLOWSTONE vending machine (arched sign with bulbs, window with the crystal, a "40" price
  medallion, a coin slot, the paid display, a 0–40 fill bar marked 10/20/30/40, a tray and hatch), the parade float
  (striped paper balloon with a star, ropes, deck, wheels, flags, a pedestal with a glass dome), the glowstone and tags.
- The sunset meadow page print (violet-to-peach sky, sun, pink clouds, lilac mountains, fair tents and string lights,
  cobbled road, flowers) and a blurred grass-and-flowers foreground.
- Actions: the price pulse; the dashed arrow from the machine window to the float's dome; fans and "4" tags; Moss's
  puff; three flights to the slot; coin tosses on the count words with the display and fill bar stepping; BZZT with the
  red display; coins spat back that bonk Moss (twice — Sky backflips out of the way); Moss's slide and dizzy eyes; the
  giggles; the jackpot; the hatch and the glowstone's flight into the dome; boarding; the lift-off with fireworks; the
  payoff card (dragon heads, four coins each, totals pulsing; the coins glow on "worth").
- Music in D major at 100 bpm (a bouncy parade figure, a new figure every bar), with birds, coin clinks tuned per
  value, buzz, spit, bonk, wah-wah, slide, giggle, jackpot, rise and firework foley (`audio/build_audio.py`).

Render switches: `THUMB_CAND=B` renders the rejected cover candidate, for comparison only. `HIDE_SUBJECT=1` renders
frame 0 without the cover subject, for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the three dragons hold their four-coin fans up under the machine; the "40" pulses (f14); a group blink (f20–22); the headline folds away (f26–40) | "Who can pay forty?" |
| 54–126 | cut: wide | the meadow: the float with an empty glass dome on the left, the machine on the right, the dragons between; a dashed arrow runs from the window to the dome (f82–126), the dome glints (f108) | "Three tiny dragons need a glowstone for their float." |
| 126–216 | cut: close on the dragons | the fans flash (f135), a "4" over every head (f146), they hop on "Easy!" (f170); Moss puffs up, smug (f200–226) | "They have four coins each. Easy!" "Moss has the biggest coins!" |
| 216–360 | cut: close at the slot | Moss flies up (f226–246) and pays on the counts (f252, 270, 288, 306): display 2, 4, 6, 8, the bar fills to the first mark… BZZT (f310), the display turns red; the coins are spat back and bonk Moss ×4 (f320–); Moss slides down dizzy (f338–350) | "Two! Four! Six! Eight!" "Only eight!" |
| 360–486 | cut: medium at the slot | Sky flies up (f362–388) and pays 5, 10, 15, 20 (f396–450); BZZT (f454); Sky backflips out of the way (f462–478) and the coins bonk Moss again | "Sky's turn!" "Five! Ten! Fifteen! Twenty!" "Only twenty!" |
| 486–540 | cut: medium on the queue | Ruby blushes; Moss and Sky giggle "hee hee!" (f518–546); Ruby flies off anyway (f526–) | "Ruby's coins are the tiniest." |
| 540–630 | cut on the beat: punch in at the slot | Ruby arrives (–f552) and pays 10, 20, 30, 40 (f558–612); the bar fills to 40 — JACKPOT (f614), sparkles; the others' jaws drop, then cheer | "Ten! Twenty! Thirty! Forty!" |
| 630–666 | cut: wide | the hatch opens (f630–636), the glowstone flies into the float's dome (f636–662), the dragons hop aboard (f640–664) | — |
| 666–702 | cut: close on the float | the balloon float lifts off (from f662), first fireworks (f684, 700) | "Lift off!" |
| 702–810 | cut: full page | the float in the sky; the payoff card pops (f704): each dragon, its four coins and 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40 (totals ding f726); fireworks (f716, 744); the coins glow (f790) | "Four coins each, but not the same money!" "Count what each coin is worth!" |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-11-english-35
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english35-01-thumbnail.png   # = frame 0 (candidate A, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english35-01.mp4 54,126,216,360,486,540,630,666,702,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english35-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=B node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, lamp,
    floor props, captions and CTA card.
  - New in this episode: the dragons, coins, machine, float, glowstone, sunset meadow page and foreground.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka).
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/33):
  - England NC KS1–2, Year 1: "recognise and know the value of different denominations of coins and notes"; "count,
    read and write numbers to 100 in numerals; count in multiples of twos, fives and tens". Year 2: "recognise and use
    symbols for pounds (£) and pence (p); combine amounts to make a particular value"; "recall and use multiplication
    and division facts for the 2, 5 and 10 multiplication tables…".
  - CCSS 2.MD.C.8: "Solve word problems involving dollar bills, quarters, dimes, nickels, and pennies…"; 2.NBT.A.2:
    "Count within 1000; skip-count by 5s, 10s, and 100s."
  - The coins are fictional and currency-neutral (no £, $ or ¢); no claim about a real currency.
