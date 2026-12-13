# QA: CalMeter English 30 s english-37, oats rolled vs plain instant (about the same protein and fibre per 40 g dry; the sugar in a flavoured packet), "SAME / OAT?" (batch 37, 2026-12-13)

## Outputs
**Final output:** `videos/nutriai/production/30s/2026-12-13-english-37/nutriai-30s-english37-01.mp4`
sha256 `8b3af86c056010fe63b199ba8f7477bafb9f208770fdd62a553fbe34a9891a85` · 18467348 bytes · status: final.

**Thumbnail:** `nutriai-30s-english37-thumbnail.png`.
- It is the winning candidate's first-frame composition: 1080×1920 RGB, 1590299 bytes, sha256 `1edffde325a0f872c2fbbb0b99e1b025c2b1277d7410da3b89644419c12c9899`.
- It was exported (rgb24) from a fresh `node render.mjs --thumb` of the committed sources.
- Text bounds (`qa/text-bounds-thumbnail.txt`): "SAME" in white and "OAT?" in yellow; ink spans x 273–802, y 483–800, inside the 100–940 / 480–1450 zone.

**Exported first frame:** `qa/first-frame.png`.
- It is the same composition, with the smaller in-video headline.
- Pre-encode, frame 0 and the thumbnail are pixel-identical below the headline (rows 900–1920, mean difference 0.000; `qa/frame0-vs-thumbnail.txt`).
- In the MP4, the mean difference from the pre-encode frame is 1.56/255, which is encoder noise.

## Pre-check
- Batch 36 was complete and pushed (`3064e8e0`). The working tree was clean.
- No `2026-12-13*` or `english-37` folder existed before this batch.
- Topic: the requested frozen vs fresh peas (similar protein and fibre) was replaced as a repeat of english-29 (frozen vs fresh peas: "Nutrition barely changes: about eighty calories per hundred grams, frozen or fresh") and english-14 (green peas vs edamame, protein per 100 g). The replacement is oats, rolled vs plain instant. Oats appear only as idea 6 in `08-educational-strategy.md` and as the cancelled, never-published oats round of 2026-11-02, from which nothing is used. See `SOURCES.md`.

## Thumbnail and frame-zero selection
Two distinct, truthful frame-zero candidates were rendered with `node render.mjs --thumb` and `--thumb --candB`. They were compared at 160 px wide and as the centre tile of a 3×3 feed of this app's last eight thumbnails, english-29 to english-36, at 130 px cells (`qa/thumbnail-candidates/phone-grid-compare.png`, `measures.txt`, `candidate-B.png`; A is the exported thumbnail; script `source/qa_thumbs.py`).

**A (winner):** one oat flake with a worried face and flailing arms, pressed flat under a big steel roller on a leaf-green stage. Headline: "SAME / OAT?".
- One strong focal point (the roller pressing down on the flake) with visible tension. At 130–160 px the roller, the flattened flake and the two-word headline still read.
- The question is truthful and open: the narration answers it ("Same oat. Instant is steamed longer and rolled thinner").
- Leaf green is new to the feed. The neighbours are navy, navy, teal, violet, navy, burgundy, amber and raspberry.

**B (rejected):** a thick rolled flake and a thin instant flake flexing at each other across a lightning bolt; "THICK / OR THIN?".
- Two similar subjects split the focus, and the rim-thickness difference it depends on does not read at 160 px.
- B measured slightly higher at 160 px: tonal spread 0.285 vs 0.269, subject-band spread 0.286 vs 0.258. Background around the headline was equal (0.243). The higher spread comes from two subjects, not from clarity, so the single focal point won.

Only A was exported. The opening pays it off from that exact frame: the roller lifts (0.27 s) and the flake springs back as a thick "ROLLED" flake. A second flake drops in and a smaller roller slams it thin ("INSTANT", 1.57 s).

## Machine checks
| Check | Result (on the exported MP4) |
|---|---|
| Streams (`qa/ffprobe.json`) | H.264 High, yuv420p, 1080×1920, 30/1 fps, **900 frames**, 30.000000 s · AAC LC 48 kHz stereo 30.000000 s · container 30.000000 s |
| Full decode (`qa/decode.log`) | 0 error lines (empty log) |
| Loudness (`qa/loudness.txt`) | −15.0 LUFS integrated, LRA 3.5 LU, true peak −1.5 dBFS |
| Black / freeze (`qa/black-freeze.txt`) | 0 black events; 0 freeze events at the default threshold and 0 at the stricter n = 0.003 scan |
| Captions (`qa/text-bounds.txt`) | 1 130 caption runs, **0** outside x 100–900 / y 280–460 (ink x 128–872, y 291–459); ≤ 2 lines |
| Headlines / CTA | 2 746 label runs and 106 CTA runs, **0** outside x 100–940 / y 480–1450 (labels x 141–936, y 485–1442); CTA wordmark x 424–802, y 1308–1371 |
| Narration / caption sync (`qa/sync.txt`, `qa/sync-stem.txt`) | 25 of 28 caption lines are within ±0.25 s by base.en word timestamps. For the others, base.en misplaced the first word ("Instant is" −0.38 s, "Under one." +0.39 s) or merged it into the previous phrase ("flavoured packets."). On the voice stem, searched from inside the preceding pause, they are in range: "Instant is" −0.06 s, "Under one." +0.01 s, "flavoured packets." −0.01 s; also "and 4 of fibre" +0.10 s and "Rolled oats" −0.02 s. **28 of 28** within ±0.25 s. |
| Intelligibility | See below. |
| Audio balance (`qa/audio-balance.txt`, `qa/spoken-numbers-balance.txt`, `qa/spectrogram.png`) | See below. |
| Visual review | Every 6th frame of the whole final encode (150 frames on five numbered sheets) was inspected, and after the last two fixes, frames 294 and 664–676 again. Also `qa/contact-sheet.png` (one frame per second) and `qa/transitions.png`: frames 150–168 whip, 366–384 zoom-dive into the oats, 534–552 vertical whip, 746–764 whip, 810–834 CTA wipe. |
| Facts | USDA SR Legacy FDC 173904, 171661 and 173907 (SR28 rows) and the Harvard Nutrition Source "Oats" page. Every on-screen number matches `research/oats-calculations.txt`. See `SOURCES.md`. |

**Intelligibility.**
- base.en with VAD on the full MP4 (`qa/asr-final-mp4.txt`) is verbatim: "Rolled oats or instant, which packs more protein and fiber. It's nearly a tie. Per 40 grams dry, USDA lists about 5 grams of protein and 4 of fiber in each. Same oat. Instant is steamed longer and rolled thinner, so it cooks in a minute or two. The catch flavored packets. A maple one has about 13 grams of sugar. Plain oats under one. Pick your speed and keep it plain. Track your nutrition with calmeter."
- small.en on the full MP4 (`qa/asr-final-small.txt`) gives the same words with two differences:
  - It hears the opening "or" as "are" ("Rolled oats are instant").
  - In two of three full-file runs, including the committed `qa/asr-final-small.txt`, it appended "For more information, please visit www.calm.com" over the closing music. This is a known Whisper hallucination on music-only tails, and no such words are in the narration.
- small.en on the first 29.2 s (`qa/asr-tail-check.txt`) gives the narration without the invented sentence, brand as "calmeter".
- small.en on the first 3.6 s of the same MP4, the hook line on its own, gives "rolled oats or instant". The "are" in the full-file pass is a decoding effect of that pass, not masking. Before that test, the hook foley was trimmed anyway (issue 6).
- Take pass (`qa/asr-takes.txt`): every take is verbatim on small.en and on base.en, apart from punctuation, US spellings ("fiber", "flavored"), digits vs words, and the brand spelling ("Calmetre", "calmeter"). The CTA is the same cached take as english-22..36 (`cmp`: byte-identical to english-36's T9).

**Audio balance.**
- Median voice-to-background ratio while speaking is 19.6 dB. **No** 50 ms window has the voice above −32 dBFS with the ratio under 6 dB; one did before the two whooshes were moved off the start of "The catch" and "Pick your speed" (issue 7).
- Background between lines has a median of −38.8 dBFS (max −34.9). Pre-master sample peak is −3.0 dBFS; no clipping.
- Spoken numbers (`qa/spoken-numbers-balance.txt`), median voice-to-background in 50 ms windows: "40" 24.8 dB, "5" 23.3, "4" 13.8, "a minute or two" 15.7, "13" 21.1, "one" 14.9. Over windows with the voice above −32 dBFS, the minimum is 7.9 dB ("one"). No foley sits on a spoken number: the gram-block ticks come right after "five" and "four", the packet tear before "maple", and the "1–2 MIN" ding after "two". Every number is transcribed correctly by both models.
- The bed is the accepted original chord bed, transposed down a major third for this episode (`audio/mix.py`, foley seed 37). No new sound kinds were added; this episode uses creak, swish, boing, tick, thud, ticks, chime, whoosh, hiss, tear and sprinkle.

## Story timing
- **Hook 0–5.2 s:** frame 0 is the thumbnail composition: a flake pressed under a roller, "SAME / OAT?".
  - The roller lifts (0.27 s); the flake springs back thick and hops left ("ROLLED", 0.67 s).
  - A second flake drops in at the right (1.33 s) and a smaller roller slams it thin (1.57 s); the roller leaves and "INSTANT" pops (1.93 s). The headline fades at 1.67–1.93 s.
  - "WHO PACKS MORE?" (1.93 s) while the two flakes flex their arms in turn. "≈ TIE!" (4.33 s): they hop together and a burst flashes between them.
- **USDA 5.2–12.3 s:** a whip to a light-blue kitchen.
  - Two bowls of oats (rolled left, instant right), each with its own flake character inside, land on two scales during the whip (5.27 and 5.43 s). The scales count to 40 g (5.67–6.2 s).
  - "PER 40 g DRY" (5.67 s), then "USDA" (7.43 s).
  - "PROTEIN" (8.6 s): orange gram blocks drop and stack, 1 block = 1 g, the top block cut to the fraction (5.26 and 4.77); chips "5.3 g" / "4.8 g" (9.53 s).
  - "FIBRE" (10.2 s): green blocks stack to 4.04 and 4.00; chips "4.0 g" / "4.0 g" (11.0 s).
  - "≈ SAME" (11.37 s): the scale displays turn yellow and both flakes raise their arms and hop.
- **Mill 12.3–18.0 s (illustrative):** a zoom-dive into the instant bowl, out onto a warm orange mill.
  - Two identical groats pop in above two steel roller pairs: "SAME OAT" (12.6 s).
  - Both are steamed (13.67 s) with timer rings; the left stops early (14.33 s) and the right keeps going: "STEAMED LONGER" (14.2 s).
  - "ROLLED THINNER" (15.07 s): each groat drops into its rollers (wide gap left, narrow gap right) with a flash, and a thick flake and a thin flake come out below.
  - A stopwatch sweeps over the thin flake (16.2 s) and "1–2 MIN" pops (16.6 s) as it cheers.
- **Catch 18.0–25.1 s:** a vertical whip to a lilac counter with a bowl of oats on each side, each with a flake character.
  - "THE CATCH" (18.23 s); a kraft packet with a maple-leaf mark drops in (18.87 s): "FLAVOURED".
  - It tears open (20.13 s), tips over the left bowl and pours sugar (20.4–21.9 s): "MAPLE PACKET", then "13 g SUGAR!" on "thirteen" (21.5 s). The sugar heap grows next to the flake, which turns worried.
  - The packet slides away and a "13 g" chip appears over the heap (22.4 s).
  - "PLAIN?" (23.5 s), "PLAIN OATS", then "UNDER 1 g" with a "< 1 g" chip over the right bowl, whose flake hops (24.27 s).
- **Payoff 25.1–27.1 s:** a whip back to the leaf-green stage: a bowl of rolled and a bowl of instant oats, each with its flake, and a stopwatch between them.
  - "PICK YOUR SPEED" (25.33 s); "KEEP IT PLAIN ✓" (26.13 s) as both flakes cheer and sparkles rise.
- **CTA 27.1–30 s:** a rotating square wipe; the thick and the thin flake high-five (28.2 s), then the CalMeter seal and white wordmark. Narration runs 27.3–28.7 s.

## Brief and feedback
- The request's own criteria are kept on the replacement topic:
  - Comparable plain portions: 40 g dry each, plus one plain 28 g packet for the sugar line.
  - Verified data: three USDA SR Legacy rows and a Harvard page, each checked against the saved source.
  - Tactile food characters: oat flakes, groats, a packet and a stopwatch, with faces and arms.
- One question (does instant oatmeal give less protein and fibre than rolled?) is answered with USDA values per 40 g dry and the published processing difference. The useful payoff is that the real difference is added sugar in flavoured packets.
- One headline at a time, plus the current caption.
  - Captions are 80 px (auto-fit ≥ 60). Headlines are 120–180 px, capped at 720 px wide.
  - The main numbers are 5.3 vs 4.8 g protein, 4.0 vs 4.0 g fibre, 13 g vs under 1 g sugar.
- Six scenes are joined by a whip, a zoom-dive, a vertical whip and a whip, then a wipe to the CTA.
- Depth comes from sunbursts, a top vignette, the stage floor, counters, ceramic bowls, soft shadows, glows and steam.
- Motion: roller lift and slam, hopping and flexing flakes, bowls landing with squash, scales counting, gram blocks dropping and stacking, steam clouds and timer rings, groats dropping through spinning rollers, flakes popping out, a stopwatch sweep, a packet that tears and pours, a growing sugar heap, cheering, sparkles and a high-five.
- No food is called good or bad. The payoff is a choice ("pick your speed, and keep it plain"), with its limits stated in `SOURCES.md`.
- English narration and upper safe-area English captions only.
- The music is the original synthesized chord bed below the speech.
- CTA: "Track your nutrition with CalMeter."

## Issues found and fixed
1. **Topic.** Frozen vs fresh peas repeats english-29 (frozen peas, "nutrition barely changes") and english-14 (peas, protein). It was replaced by rolled vs plain instant oats, after a history search found oats only as a strategy idea and in the cancelled, unpublished 2026-11-02 round.
2. **Sources.** The Whole Grains Council URL returned 404 and was discarded. The first HTML-to-text pass of the Harvard page produced no text, because the script/style regex missed tags with attributes; after the fix, all nine excerpts were found as exact substrings.
3. **Bowl mounds.** The shared pile layout stacked leftover flakes into tall single-file towers. `oatBowl` now scatters flakes under a parabolic dome.
4. **Scale at phone size.** The USDA, mill and catch scenes were too small, with large empty bands. All three were enlarged (bowls 360–380 px, rollers r = 100, groats 260 px, a packet 380 px), and the USDA flake characters moved into their bowls.
5. **Hook geometry.**
   - The first roller sat over the pressed flake's face, and both rollers stayed visible at the top after lifting. They now rest on the flake and lift 1 700 px.
   - The second roller now accelerates into the slam.
   - The "INSTANT" chip appeared under the departing roller; it now appears after the roller leaves.
   - Drops land on their sound frame: the landing curve starts 12 frames before the event.
   - Arm raises are capped.
6. **Hook foley over speech.** A boing, a tick and a thud sat on "oats or instant". The ticks were removed, the second flake's drop and slam moved into the pause after "instant" (frames 40 and 47), and the press creak and hop were lowered to −40 dB.
7. **Whooshes.** Two transition whooshes overlapped the first word of a line, one at 18.2 s ("The catch"). They now end before the voice; 0 tight windows remain.
8. **Word timing.** Kinetic labels were checked against the take word timestamps:
   - "≈ TIE!" moved to "tie" (frame 130).
   - "ROLLED THINNER" moved to "rolled" (452).
   - "13 g SUGAR!" moved to "thirteen" (645).
   - The bowl thuds moved before "Per 40" (158/163).
   - The ding moved after "two" (520).
9. **Packet.** It poured to the right of the bowl; it now tips counter-clockwise over the bowl, with the stream starting at its open end. Its torn strip flew up into the label band; the strip now flies sideways.
10. **Bounds.** The first full render had 1 185 label runs outside the 100–940 / 480–1450 zone:
    - The right-hand name labels and chips sat at x 780–790.
    - The scale displays were at y 1547–1643.
    - Several wide headlines overshot to x 1004.
    The name and chip column moved to x 760, the USDA scales were raised to y 1290, and wide headlines were capped at 720 px. Final: 0 runs outside.
11. **Clutter (dense review).** The "13 g" chip faded in under the departing packet, so it is delayed by 8 frames. The USDA name labels sat close to the gram values, so they moved up 12 px. The video was re-rendered and those frames re-inspected.

## Remaining limits (honest)
- USDA SR Legacy rows are averages with small sample counts (fibre n = 2 for plain instant, sugars n = 3 for the maple packet). Energy values are calculated (n = 0) and not used.
- "Nearly a tie" covers protein and fibre only. The plain instant row is fortified and has more sodium (220 vs 6 mg per 100 g), and Harvard notes different effects on blood sugar; none of that is claimed either way.
- The flavoured packet is one row, maple and brown sugar, 43 g. Other flavours and brands differ, and no brand is named.
- The mill scene (steam, timers, roller gaps) and rim thickness are illustrative. The gram blocks, chips and scale readouts are exact.
- small.en hears the opening "or" as "are" in its full-file pass, and in two of three runs it invented a sentence over the music tail. base.en is verbatim, and small.en is verbatim on the hook alone and on the first 29.2 s.
- No human watch or listen took place. All checks above are machine checks plus my own frame review.

## Commands
Run from `source/`:
1. `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
2. `python3 assemble.py`
3. `python audio/mix.py`
4. `node render.mjs` (≈ 40 s)
5. `./master.sh`
6. `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
7. `python3 qa_sync.py > ../qa/sync.txt`
8. `python qa_stem.py "Rolled oats=0.0" "and 4 of fibre=9.66" "Instant is=13.3" "flavoured packets.=18.85" "Under one.=24.15"` (→ `../qa/sync-stem.txt`)
9. `python qa_audio.py > ../qa/audio-balance.txt` (plus the spoken-number windows in `../qa/spoken-numbers-balance.txt`)
10. `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
11. `python qa_thumbs.py` (the decision is appended to `measures.txt` afterwards)
12. `node render.mjs --still 0` and the frame-0 comparison (`../qa/frame0-vs-thumbnail.txt`)
