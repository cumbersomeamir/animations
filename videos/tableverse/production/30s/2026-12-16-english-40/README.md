# TableVerse — "Colder Than Zero!" (negative numbers in context: the penguins' ice stage is melting at 3 °C; a snow cloud's sneezes count the thermometer back through zero — 2, 1, 0, −1, −2, −3 — "Is zero the bottom?"; the bricks freeze hard, six little penguins carry two ice bricks each to rebuild the stage; "Zero is not the bottom! Below zero: minus one, minus two, minus three!") · batch 2026-12-16 · english-40 · 01

Deliverables (this folder):
- `tableverse-30s-english40-01.mp4`: 30.000 s, 1080×1920, 30 fps, H.264 yuv420p + AAC, with English VO and captions.
- `tableverse-30s-english40-01-thumbnail.png`: frame 0 of the film, from cover candidate B (the winner of two). The big
  paper thermometer at 3 °C beside a panting, sweating sun; headline "TOO / WARM!".

Style: the approved **Pop-up Counting Storybook** (`context/08-format-and-style.md`), with the entertainment-first
feedback (`context/17`) and the format rules set in batch 22 (`context/20`, `05-progress`):
- captions centred at y 372
- one headline, on frame 0 only, sized for the cover
- no equation text at all; the thermometer readings are the counts ("2, 1, 0!", "−1, −2, −3!"), and the payoff caption
  says the idea in words ("0 is not the bottom! / Below 0: −1, −2, −3!")
- hard cuts on the beat grid (100 bpm, so one beat is 18 frames); the page turn to the CTA is the one soft transition
- 2× page texture for close shots
- music ducked −11 dB under speech

The brief, the topic decision (negative numbers instead of the covered 6 groups of 2 = 12), the cover comparison, the
script and the sources are in `context/38-episode-colder-than-zero.md`. The QA report is `qa/QA.md`.

Code base: the approved english-39 renderer (with the english-32 BT.709 colour-matrix fix and the continuous page clamp
of the camera), book, bunting, captions, CTA card, floor props and baker (folded flat in close shots).

New in this episode:
- `src/penguin.mjs`: a round cut-paper penguin facing the viewer (scarf in one of six colours, flippers that lift,
  eyes open / teary / happy / closed / wide / squeeze, tears, open beak, hop, lean, shiver); an ice brick (slush sag and
  drips, or hard and clear; glow; a scarf-colour snowflake tag); a slush "jelly" blob; paper snowflakes; a snow cloud
  (sleep / awake / "ah…" / "choo!" / happy, puff and squash); a paper sun (hot: panting with sweat drops; dimmed when
  the cloud covers it).
- `src/scene.mjs`: the polar page (sky that cools from warm to cold, a paper sea with icebergs and drifts), the ice stage
  (pillars, arch with icicles, snowflake garland, a floor slab that is cracked and sags until the wall is built), the
  stage wall of six columns × two rows (column k at x 450 + 100·k), the puddle that freezes, and the **thermometer as a
  vertical number line**: 54 px per degree (y = 920 − 54·t), tags 5 … −5, a dashed zero line, liquid + level marker.
- Actions: drips and a sniffle; the hero steps back into the line; the slush gag (bricks flop like jelly, wobble); the
  snow cloud drifts over the sun and snores; a feather on a fishing rod tickles it; "ah… ah…"; six sneezes, each a puff
  of snow and one degree down (2, 1, 0, −1, −2, −3), the tag lighting as the level lands on it; cheers at zero, head
  scratching at "Is zero the bottom?"; the blue arrow sweeps down past zero; frost crackles, the bricks turn hard and
  clear, the puddle freezes; each penguin hops and slots its two bricks into its own column (six columns of two); the
  slab springs level and the crack heals; the six hop onto the stage, the spotlights snap on, they dance; payoff on the
  thermometer: 0 flashes, the −1, −2, −3 tags pop with the spoken numbers; confetti snowflakes (never over the
  thermometer).
- Music in G major at 100 bpm (a falling E-minor figure for the melting stage, a lazy hot bar, a comic slip, a rising
  "ah… ah…" bar, two bare count bars, a high icy bar, a march in pairs, a fanfare, a warm payoff bar, a bar that steps
  down below zero, and the CTA resolution), with a chilly breeze, drips, a sniffle, a glow, squish, slide-whistle
  wobble, gust, snore, whoosh, feather tickle, "ah… ah…", cartoon sneezes, ticks + descending chimes, a party horn and
  bells, a "hmm", frost crackle and sparkles, hops and ice clinks, a clunk, pops, a spotlight, a ding, glows,
  confetti, a jackpot and the page (`audio/build_audio.py`).

Render switches: `THUMB_CAND=A` renders the rejected cover candidate (close on the crying penguin), for comparison
only. `HIDE_SUBJECT=1` renders frame 0 without the cover subject (the sun and the thermometer liquid for B, the hero
penguin for A), for the tonal-separation measurement.

## Shot / scene table (frames @ 30 fps; cuts on the 18-frame beat)
| frames | shot | on screen | VO |
|---|---|---|---|
| 0–54 | close (frame 0 = thumbnail), pull back from f30 | the thermometer at 3 °C and the panting, sweating sun; drips; the headline folds away (f26–40); pull back to the whole page | "Oh no! The ice stage is melting!" |
| 54–144 | full page | the cracked, sagging stage, six penguins with slushy bricks, the hero crying; the 3 tag pulses, the sun glows (f72) | "It's three degrees. Too warm!" |
| 144–198 | cut: close on the penguins | the slush gag: the hero's bricks flop over its face (f152), the others wobble (f170–190); the snow cloud drifts in | "Ice melts above zero." |
| 198–252 | cut: medium on the cloud | the cloud snores; the feather rod (f204), tickle (f214–242), "ah… ah…" (f232) | "Tickle the snow cloud!" |
| 252–450 | cut: medium on the thermometer and cloud | ACHOO ×3: the level steps 3 → 2 → 1 → 0 (f258, 276, 294); cheers and a horn at zero; head scratching; ACHOO ×3: −1, −2, −3 (f366, 393, 420), the blue arrow | "Two!" "One!" "Zero!" "Is zero the bottom?" "Minus one!" "Minus two!" "Minus three!" |
| 450–522 | cut: close on the stage | frost (f440–500): the bricks turn hard and clear, the puddle freezes | "Brrr! The bricks freeze hard!" |
| 522–612 | cut: medium on the wall | each penguin slots its two bricks into its own column (f540 … f590): six columns of two; the slab pops level, the crack heals (f600) | "Six penguins carry two ice bricks each!" |
| 612–666 | cut: medium on the stage | the six hop on (f614–641), the spotlights snap on (f630), they dance | "Showtime!" |
| 666–810 | cut: full page, then a push in to the thermometer | 0 flashes (f672); confetti snowflakes; the −1, −2, −3 tags pop (f750, 773, 789) with the blue arrow | "Zero is not the bottom!" "Below zero: minus one, minus two, minus three!" |
| 810–900 | full page | the page turns to the TableVerse card (f810–834); the baker waves | "Play and learn tables with TableVerse." |

## Reproduce
```
cd videos/tableverse/production/30s/2026-12-16-english-40
npm ci                                            # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
/tmp/tts/bin/python -I audio/tts.py --model <dir with kokoro-v1.0.onnx + voices-v1.0.bin>   # optional: clips committed
node src/render.mjs --timeline                    # -> timeline.json (shared by picture + sound)
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt   # + faster-whisper for qa ASR
/tmp/av/bin/python -I audio/build_audio.py        # -> build/mix.wav, build/stems/, build/vo_spans.json
node src/render.mjs --video --workers 4           # -> build/video.mp4 (frames stream into ffmpeg)
node src/render.mjs --thumb tableverse-30s-english40-01-thumbnail.png   # = frame 0 (candidate B, the default)
ASR_CACHE=<model cache> bash qa/run_qa.sh <python-with-faster-whisper>   # mux + QA artefacts (incl. full decode)
/tmp/av/bin/python -I qa/cut_check.py tableverse-30s-english40-01.mp4 144,198,252,450,522,612,666,810 18
/tmp/av/bin/python -I qa/asr_windows.py <model cache> audio/narration/*.wav tableverse-30s-english40-01.mp4 build/stems/vo.wav
/tmp/av/bin/python -I qa/stems_check.py           # -> qa/stem_loudness.txt, qa/vo_stem_gaps.txt
THUMB_CAND=A node src/render.mjs --still 0 --out <scratch dir>   # the rejected cover, for comparison only
```

## Sources & licences
- Picture: original code in `src/`, an own cut-paper renderer on @napi-rs/canvas (MIT).
  - Reused from the approved earlier TableVerse episodes (same repo): baker, craft primitives, book, bunting, floor
    props, captions and CTA card.
  - New in this episode: the penguins, ice bricks, snow cloud, sun, ice stage, thermometer and the polar page.
  - App icon: the verified asset `videos/tableverse/assets/icon.png` (sha256 0ad7f267…9561), end card only.
- Font: Fredoka, SIL Open Font License 1.1 (@fontsource/fredoka); its glyph set includes the minus sign U+2212 and the
  degree sign U+00B0 used in the captions and tags.
- Voice: the established narrator.
  - Kokoro-82M v1.0 (Apache-2.0) via kokoro-onnx 0.6.1; blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98.
  - Model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d).
- Music and SFX: original, synthesised in `audio/build_audio.py` (numpy/scipy); no samples, no loop.
- Facts (see context/38):
  - England NC KS1–2, Year 4 statutory: "count backwards through zero to include negative numbers"; Year 5: "interpret
    negative numbers in context, count forwards and backwards with positive and negative whole numbers, including
    through zero"; Year 6 non-statutory: "… positive and negative integers for measures such as temperature."
  - CCSS 6.NS.C.5: "… temperature above/below zero … explaining the meaning of 0 in each situation."
  - Water freezes / ice melts at 0 °C. The sneezing cloud, the sweating sun and the penguins are fiction.
