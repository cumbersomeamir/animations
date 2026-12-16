# QA — tableverse-30s-english40-01 ("Colder Than Zero!", batch 2026-12-16, english-40)

Final file: `videos/tableverse/production/30s/2026-12-16-english-40/tableverse-30s-english40-01.mp4` (sha256
0e117b985344a7b18492a160cee910e17cd5bbc4c949d08bc6d90c9357a7f77c, 24 953 980 bytes). Thumbnail:
`tableverse-30s-english40-01-thumbnail.png` (sha256 4561fd59…28ed, 2 043 791 bytes) = frame 0 rendered losslessly,
byte-identical to the candidate-B still that was compared (`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR
37.3 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 39 complete on the remote (db3ff40 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-16-english-40` path on the remote. Every check below was run on the final file after the last render and mux.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - the penguins' ice stage is melting: a cracked, sagging slab, a puddle, drips; a panting, sweating sun
  - six little penguins with slushy bricks on their heads; the hero cries; the slush gag (its bricks flop over its
    face like jelly, the others wobble, a slide whistle)
  - a sleepy snow cloud snores in front of the sun; a penguin tickles its nose with a feather on a fishing rod;
    "ah… ah…" ACHOO — six sneezes, each a puff of snow and one degree colder
  - cheers and a party horn at zero, head scratching at "Is zero the bottom?", then three more sneezes
  - frost crackles, the bricks snap hard and clear; the penguins hop and slot their bricks into the wall; the crack
    heals with a sparkle; they hop on stage, the spotlights snap on — "Showtime!" — and they dance; confetti snowflakes
- On screen from the brief: six little penguins, each carrying two ice bricks, rebuilding a cracked snow stage — six
  groups of two are visible throughout: two bricks stacked on each penguin's head, then six columns of two in the stage
  wall, each column tagged with that penguin's scarf colour ("6 penguins carry / 2 ice bricks each!"). The maths was
  replaced because 6 groups of 2 = 12 repeats delivered material (equal groups = feedback-01; 6 × 2 is batch 30's key
  step; pairs/twos in batches 18, 26, 34 and 36; the equal-groups proposal was replaced in batches 17/22/24/25/27/31/
  35/37/38/39). The new topic is negative numbers in context: count back through zero on a thermometer, 2, 1, 0, −1,
  −2, −3; zero is not the bottom. History table and decision: context/38.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: at most
  the frame-0 headline + the current caption; no equation text (the counts are thermometer readings that grow in place;
  the payoff caption states the idea in words).
- Hook (0–1.8 s), visual proof (the level marker and liquid step down one tag per sneeze, through 0 to −3; the cold
  tags light blue; a blue arrow sweeps down past zero; the bricks freeze and the wall is built), payoff ("Zero is not the
  bottom!" with 0 flashing; "Below zero: minus one, minus two, minus three!" with the −1, −2, −3 tags popping on each
  spoken number), CTA "Play and learn tables with TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: cover_measure.txt, thumbnail_check.txt; the 160 px comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (rejected) | candidate B (exported) |
|---|---|---|
| idea | close on the crying hero penguin (yellow scarf) in front of two friends, slushy bricks dripping — "IT'S / MELTING!" | close on the big thermometer at 3 °C beside a panting, sweating sun — "TOO / WARM!" |
| hook length | 2 words, 2 lines | 2 words, 2 lines |
| subject share (pixels that change when the subject is hidden) | 15.4 % | 12.1 % |
| separation (subject vs surround) | ΔE76 10.0, luma Δ 3/255 (pale penguins and ice on a pale-blue page) | ΔE76 24.6, luma Δ 34/255 (red liquid, orange tags and a yellow sun on blue) |
| focal point | three similar penguins share the frame | one tall red thermometer + one round face |
| story fit | the problem VO line 1 states | the cause VO line 2 states ("It's three degrees. Too warm!"); the film opens on it, and VO line 1 plays over it as the camera pulls back to the melting stage |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 px wide and tiled beside the four previous TableVerse covers (english-36…39).
  Both hooks read at that size. B is one clean graphic shape with a readable face and differs from all four previous
  covers; A's penguins blur into the pale page. B is the stronger cover and the only one exported.
- Truthful and paid off at once: the thumbnail is the film's own frame 0 (the film opens on that shot; nothing is staged
  for the cover). "Oh no! The ice stage is melting!" is spoken 0.07–2.00 s; the headline folds away (f26–40) as the
  camera pulls back (f30–54) to the dripping stage; "It's three degrees. Too warm!" follows at 2.13 s.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range, 6.5 Mb/s | pass |
| audio | AAC | AAC LC 48 kHz stereo, 192 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.4 LUFS integrated, LRA 2.5 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −17.1 LUFS, SFX −27.6 LUFS, music −29.1 LUFS. VO RMS is 12.6–28.0 dB above the music inside every one of the 17 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | byte-identical to the candidate-B still; vs decoded frame 0 PSNR 37.3 dB | pass |

## Cuts (evidence: cut_check.txt, camera_move_diffs.txt; `qa/cut_check.py … 54,144,198,252,450,522,612,666,810 18`)
- All 8 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f144 56.8×, f198 50.6×,
  f252 30.9×, f450 23.7×, f522 28.5×, f612 20.1×, f666 22.6×, f810 15.1×.
- f54 is not a cut (0.8×): the pull-back from the cover framing runs continuously from f30 and settles at f54.
- The other large frame-to-frame changes are planned continuous moves, with smooth ramps and no spike
  (camera_move_diffs.txt): the pull-back (f31–54, rising to 21.6 and back), the push-in to the thermometer (f702–748,
  peak 11.7; the single step at f712, 12.3, is the payoff caption gaining its second line) and the page turn
  (f812–835). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 17 clips was checked alone (asr_windows.txt) and matches its line word for word (numbers come back as
  digits or words; "Brrr!" comes back as "B-R-R-R").
- Machine transcript of the delivered MP4, whole file (no human listening was possible in this session): "Oh no, the ice
  stage is melting. It's three degrees, too warm. Ice melts above zero. Tickle the snow cloud. Two, one, zero. Is zero
  the bottom. Minus one, minus two, minus three. B -R -R -R, the bricks freeze hard. Six penguins carry two ice bricks
  each. Show time. Zero is not the bottom. Below zero, minus one, minus two, minus three. Play and learn tables with
  table verse." → the script, English only, nothing extra in the music-only gaps.
- Alignment (asr_words.txt): 14 of 17 rows start within −0.14…+0.18 s of plan; v08 (−0.31 s) and p1 (+0.29 s) are
  Whisper timestamp drift, and in the v10 row Whisper stamps "Play" at 27.44 s, before the clip, so the row lists "and
  learn tables …" ("Play" is in the transcript). The VO stem's own energy onsets are on plan for every clip:
  +0.025…+0.034 s after each planned start (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s.
- Sync (frames from timeline.mjs): each count word follows its sneeze by 6 frames, and the level lands on the tag with
  the word: ACHOO f252 → "Two!" f258; f270 → "One!" f276; f288 → "Zero!" f294; f360 → "Minus one!" f366; f387 →
  "Minus two!" f393; f414 → "Minus three!" f420. "Brrr! The bricks freeze hard!" f456 inside the frost (f440–500). "Six
  penguins carry two ice bricks each!" f526, bricks placed f540–590. "Showtime!" f632 just after the spotlights (f630).
  "Zero is not the bottom!" f668, 0 flashes f672. In p2 the spoken "minus one / two / three" fall at 25.03 / 25.79 /
  26.33 s and the −1 / −2 / −3 tags pop at f750 / f773 / f789 (25.0 / 25.77 / 26.3 s).
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 122–878, y 294–450 (upper safe band)
  - the counts grow in place (2 → 2, 1 → 2, 1, 0!; −1 → −1, −2 → −1, −2, −3!), with the true minus sign U+2212
  - the frame-0 headline folds away (f26–40) before the first caption (f64)
- Other text: the thermometer's "°C" and its number tags 5 … −5 (part of the instrument), and the CTA card.

## Picture (evidence: contact_sheet.png; frames/ — 61 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: too warm / the melting stage / slush gag / tickle the cloud / count back through zero /
  freeze / six groups of two build the wall / showtime / zero is not the bottom / CTA.
- Mechanism correctness, checked in code and on frames (context/38, "Facts"):
  - the thermometer is a number line with equal steps: tag t at y = 920 − 54·t, 0 marked by a dashed line
  - the liquid top and level marker sit on 3 (f0–252), then on 2, 1, 0, −1, −2, −3 after each sneeze, and stay on −3
    to the end (seen at f262, f300, f340, f372, f426, f760, f800)
  - the bricks are slush while the reading is above 0 and freeze only after it is below 0 (frost f440–500)
  - six penguins × two bricks: two stacked bricks per head, then six wall columns of two, each tagged in that penguin's
    scarf colour
- Depth and movement: blurred bakery room → bunting → hinge bar → the polar page (sky, sea, icebergs, drifts) → sun and
  cloud → stage, wall and garland → thermometer → penguins, bricks, rod → snowfall, sneezes, confetti → floor props and
  baker. The penguins hop, wobble, shiver, cheer, scratch heads, place bricks and dance; the cloud snores, sneezes and
  smiles; the sun pants and dims; the slab sags and springs level.
- Fixed during review (stills and contact sheets) before the final render:
  - first layout: penguins tiny and covering the wall, payoff tiles overlapping the pillar → stage raised, penguins and
    bricks larger; the thermometer's own tags pop at the payoff instead of separate tiles
  - cover A showed three identical penguins → the hero steps forward, the others look at it (A still lost on contrast)
  - the sun on cover B smiled → a hot, panting face with three sweat drops
  - confetti flakes covered the "−3" tag at the payoff → confetti never falls over the thermometer

## Issues found and fixed before delivery
1. The proposal repeated equal groups / pairs (6 × 2 = 12). It was replaced by negative numbers in context; the six
   penguins, two bricks each and the cracked stage they rebuild stay, with the groups visible.
2. The single payoff line (5.0 s) was split into "Zero is not the bottom!" + "Below zero: minus one, minus two, minus
   three!" so the tags can pop on each spoken number.
3. "Showtime!" was missing in the whole-file transcript of the first render (present in the VO stem): the six hop-on
   pops landed on the word. The spotlights and the line now come after the pops (f630 / f632); the jackpot moved after
   the last spoken number (f801); the "hmm" moved out from under "Is zero the bottom?" (f353). Re-rendered.
4. The picture issues listed under Picture.
After the fixes the film was fully re-rendered and re-muxed, and every check above was run on the final file.

## Content and claims
- Facts (quoted in context/38): England NC Y4 statutory "count backwards through zero to include negative numbers";
  Y5 "interpret negative numbers in context … including through zero"; Y6 non-statutory "… for measures such as
  temperature"; Y2 measuring temperature (°C) with thermometers; CCSS 6.NS.C.5 "temperature above/below zero …
  explaining the meaning of 0". Water freezes / ice melts at 0 °C.
- The sneezing cloud, the sweating sun and the penguins are fiction (a sneeze does not cool the air). No timed quiz,
  score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 61 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal six groups of two as the idea taught. That is a deliberate
  repeat-avoidance change (documented in context/38); the penguins, two bricks each and the stage are on screen and the
  six groups of two stay visible.
- "Minus one" is used for −1 (the common spoken form); "negative one" is not introduced.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
