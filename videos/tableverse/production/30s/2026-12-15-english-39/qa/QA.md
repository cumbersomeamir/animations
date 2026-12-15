# QA — tableverse-30s-english39-01 ("Along, Then Up!", batch 2026-12-15, english-39)

Final file: `videos/tableverse/production/30s/2026-12-15-english-39/tableverse-30s-english39-01.mp4` (sha256
7f19d8bb8c9de6d9e639b2edf304e01a4e87b647566bb57cb6782f4cb4ed50a3, 23 954 245 bytes). Thumbnail:
`tableverse-30s-english39-01-thumbnail.png` (sha256 1f2b762d…f2ae, 2 238 780 bytes) = frame 0 rendered losslessly
(`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 40.0 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 38 complete on the remote (fca8e14 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-15-english-39` path on the remote. Every check below was run on the final file after the last render and mux.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - a lost little owl, teary at the corner of a big moonlit frame of 20 nest boxes (sleepy neighbours blink in holes)
  - her own try goes wrong: up 4, along 3, knock knock — a grumpy squirrel in a nightcap pops out, throws an acorn,
    bonk, dizzy stars, and she tumbles down to the meadow
  - four mice bounce up to a big kite and sew three stars each into their own panel, zip, sparkle; the kite lights
  - the mice fly the kite: it steps along the bottom, then up the column, the owl one step behind, a gold path behind
  - home: the box lights, Mum pops out, a big hug with hearts; even the squirrel smiles and waves
  - the payoff card (4, 3) with an orange "along" arrow and a teal "up" arrow; the mice hop along the stumps; confetti
- On screen from the brief: four mice, each sewing three stars onto a kite (visible groups: one panel per mouse, in
  that mouse's colour, three stars in each — 4 panels × 3 stars), a lost owl, and the kite guiding her home. The maths
  was replaced, because 4 groups of 3 = 12 is feedback-01's exact topic and fact ("Four Groups of Three"), 3 × 4 = 12 is
  batch 22's fact, and the same equal-groups proposal was replaced in batches 17/22/24/25/27/31/35/37/38. The new topic
  is coordinates in the first quadrant: the first number goes along, the second goes up, so (4, 3) is not (3, 4). The
  history table and the decision are in context/37.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: at most
  the frame-0 headline + the current caption; no equation text (the address "(4, 3)" is the spoken problem statement in
  the f64 caption; the card "(4, 3)" is the payoff, from f700; the counts live in the count captions and the glowing
  axis numbers).
- Hook (0–1.8 s), visual proof (the wrong path up 4, along 3 ends at the squirrel's box; the kite's centre lands on
  each point 4 along, then 3 up, and ends at the home box), payoff ("Four along, then three up. Home!" and the card
  (4, 3): "The first number goes along. The second goes up!"), CTA "Play and learn tables with TableVerse."
  (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close on the little owl, lost and teary at the corner of the dark nest-box frame, looking up at the boxes — "WHICH / HOUSE?" | the grumpy squirrel leaning out of the wrong box (3, 4), acorn raised, the owl beside him — "WRONG / HOUSE!" |
| hook length | 2 words, 2 lines | 2 words, 2 lines |
| subject share (pixels that change when the subject is hidden) | 4.2 % — one big warm shape, centred | 2.7 % — two small characters among 20 boxes |
| separation (subject vs a 24 px ring) | ΔE76 55.7, luma Δ 93/255 (a warm brown owl on a deep blue night) | ΔE76 46.3, luma Δ 79/255 |
| story fit | the problem VO line 1 states ("Oh no! The little owl is lost!"); paid off at once | the mistake at f222; needs the setup first, and as frame 0 it would freeze a mid-story state under VO line 1; "WRONG …!" echoes batch 37's "WRONG WAY!" |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 px wide and tiled beside the four previous TableVerse covers (english-35…38). Both
  hooks read at that size. A's owl is one clear focal shape with a readable sad face; B's owl and squirrel are tiny at
  that size. A is the stronger cover and the only one exported (measured on the final code; both candidate stills are
  byte-identical to the ones compared).
- Truthful and paid off at once: the thumbnail is the film's own frame 0.
  - "Oh no! The little owl is lost!" is spoken 0.07–1.67 s while she sits teary at the corner.
  - The headline folds away (f26–40) as the camera pulls back to the whole frame (f30–54); "Her home is at four,
    three." follows at 2.13 s.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range (english-32 colour-matrix fix carried), 6.2 Mb/s | pass |
| audio | AAC | AAC LC 48 kHz stereo, 194 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.3 LUFS integrated, LRA 2.8 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −16.9 LUFS, SFX −26.3 LUFS, music −27.4 LUFS. VO RMS is 13.8–24.3 dB above the music inside every one of the 16 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 40.0 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 54,126,252,396,504,594,684,810 18`)
- All 7 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f126 64.3×, f252 13.1×,
  f396 41.6×, f504 37.9×, f594 67.4×, f684 149.3×, f810 10.3×.
- f810 is a cut to the full page on the beat, and the page turn to the CTA starts on the same frame (f810–834).
- f54 is not a cut (0.9×): the pull-back from the cover framing runs continuously from f30 and settles into the
  full-page shot at f54.
- The other large frame-to-frame changes are planned camera moves, not cuts: the pull-back (f32–53), the camera
  following the owl's flight up the side and along the top row (f132–171, f185–200), the pull-back with her tumble
  (f234–251), caption swaps during the S5 pan (f450, f468) and the page turn (f818–828). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, asr_vad_check.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 16 clips was checked alone (asr_windows.txt), and each matches its line word for word (numbers come
  back as digits or words; v05 "sew" comes back as its homophone "so").
- Machine transcript of the delivered MP4, whole file (no human listening was possible in this session): "Oh no, the
  little owl is lost. Her home is at 4 -3. Up 4, along 3. Oops, wrong house. 4 mice, so 3 stars each on a big kite.
  Along the corridor, then up the stairs. 1 -2 -3 -4 along. 1 -2 -3 up. 4 along, then 3 up. The first number goes
  along. The second goes up. Play and learn tables with table verse." → the script, English only, nothing extra in the
  music-only gaps, except that this long-form pass drops "Home!" at the end of v07.
  - "Home" is in the film: the VO stem alone stamps "home." at 22.06 s (asr_windows.txt); the same MP4 audio
    transcribed with VAD segmentation gives "… Four along, then three up. Home. The first number goes along …"
    (asr_vad_check.txt), and a 20.0–23.2 s excerpt of the MP4 audio ends "… 3 up. Home". So it is Whisper's long-form
    segmentation dropping a short word after a pause, not a mix problem.
  - Fixed on the way anyway: the giggle SFX was moved from f650 (on "Home!") to f676 (after v07 ends at f670), and the
    music rests for the first three eighths of bar 9 (21.6–22.5 s) under "Home!".
- Alignment table (asr_words.txt): 12 of 16 rows start within −0.07…+0.13 s of plan. Four rows show Whisper timestamp
  drift, not misplacement: v04 (−0.27 s), a2 (−0.20 s), u2 (−0.20 s) and v07 (−0.26 s). In the v10 row Whisper stamps
  "Play" at 27.42 s in the full mix, before the clip starts, so the row lists "and learn tables …"; "Play" is in the
  transcript. The VO stem's own energy onsets are on plan for every clip: +0.007…+0.034 s after each planned start
  (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s.
- Sync (frames from timeline.mjs):
  - "Up four..." f132 with the four wing-beats up (f134–167); "...along three..." with the three along (f176–198)
  - "Oops! Wrong house!" f218 as the squirrel pops out (f216)
  - "Four mice sew three stars each …" f258; the 12 stars pop f272–344 (mouse k, star j at f272 + 18k + 6j)
  - the count words land on the kite's arrivals: "One!" f414 → it lands on 1 at f418; "Two!" f432 → f436; "Three!"
    f450 → f454; "Four! Along!" f468 → f472; "One!" f510 → row 1 at f514; "Two!" f528 → f532; "Three up!" f546 → f550
  - "Four along, then three up. Home!" f612 with the hug (f610)
  - "The first number goes along." f704 → the 4 turns orange and the along arrow f714; "The second goes up!" (v08 from
    25.1 s) → the 3 turns teal and the up arrow f752
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 119–881, y 294–450 (upper safe band)
  - the counts grow in place (1 → 1, 2 → 1, 2, 3 → 1, 2, 3, 4 along!; 1 → 1, 2 → 1, 2, 3 up!)
  - the frame-0 headline folds away (f26–40) before the first caption (f64)
- Other text: the axis numbers 0–5 (stumps) and 1–4 (plaques), part of the grid; the payoff card "(4, 3)" (f700–812)
  and the CTA card.

## Picture (evidence: contact_sheet.png; frames/ — 69 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: lost / the frame and the address / the wrong path and the bonk / sew the star kite / along /
  up and home / the hug / the first number along, the second up / CTA.
- Mechanism correctness, checked on frames and in code (context/37, "Facts"):
  - every grid position comes from column x = 230 + 145·i and row y = 1250 − 150·j; equal steps both ways; the origin
    (0, 0) is the corner bolt above the 0 stump
  - the wrong path: up 4 then along 3 ends on (3, 4), the squirrel's box; the plaques 1–4 light as she passes each row
    and lines flash from columns 1–3 down to their stumps
  - the kite's spar crossing sits exactly on each grid point it lands on — (1, 0), (2, 0), (3, 0), (4, 0), (4, 1),
    (4, 2), (4, 3) — with a ring marking the point; the gold path runs along the bottom rail, then up column 4
  - the home box is (4, 3), a different box from the squirrel's (3, 4); both are visible together in the payoff
  - 4 mice × 3 stars: each panel holds exactly three stars in its mouse's colour
- Depth and movement:
  - layers, back to front: the blurred bakery room → bunting → hinge bar → the moonlit page (sky, moon, stars, hills,
    meadow) → the frame with its boxes and numbers → Mum, the home box and its light → trails, arrows and number glows
    → squirrel → kite and string → mice → owl, acorn, hearts → card → fireflies and confetti → the floor props and baker
  - the owl flaps, flies, tumbles, sits dizzy, follows and hugs; the mice bounce, sew, point, run, hop and cheer; the
    kite lifts, steps and floats; neighbours blink; stars twinkle; fireflies drift
- Fixed during review (stills and contact sheets) before the final render:
  - the teary brows read as angry (inner ends low) → sad brows (inner ends high)
  - the sewing close-up was small and low in the frame → tighter (z 2.0) and centred on the kite
  - the squirrel was small and hidden behind the owl's wing → larger, and the owl knocks from further left
  - the mouse troop was cramped → larger mice, wider spacing
  - the kite tail hung over the number stumps during the count → it streams back between them

## Issues found and fixed before delivery
1. The proposal repeated equal groups 4 × 3 = 12 (feedback-01's exact topic; batch 22's fact). It was replaced by
   coordinates in the first quadrant; the four mice, the three stars each, the kite and the lost owl stay.
2. Three narration lines were reworded after machine-transcribing the first takes ("Four along!" → "Four! Along!",
   "onto a kite" → "on a big kite", "Four along, three up" → "Four along, then three up"); see context/37.
3. "Home!" was missing in the whole-file transcript; the giggle was moved off it and the music rests under it (the word
   was present in the VO stem and in the VAD and excerpt transcripts all along). Picture unchanged by this audio fix.
4. The picture issues listed under Picture.
After the fixes the film was fully re-rendered and re-muxed, and every check above was run on the final file.

## Content and claims
- Facts (quoted in context/37):
  - England NC Year 4 statutory: describe positions on a 2-D grid as coordinates in the first quadrant
  - England NC Year 4 non-statutory: read, write and use pairs of coordinates, for example (2, 5)
  - CCSS 5.G.A.1: the first number tells how far to travel from the origin along one axis, the second along the other
- Positions verified in code and on frames ((4, 3) = 4 along, then 3 up; (3, 4) is a different box). "Along the
  corridor, then up the stairs" is presented as a saying, not as curriculum text.
- The owls, the squirrel, the nest-box frame and the sewing mice are fiction. No timed quiz, score, pressure or learning
  guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 69 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal "four mice each sew three stars" as equal groups. That is a deliberate
  repeat-avoidance change (documented in context/37); the mice, stars, kite and owl are on screen and the groups stay
  visible.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
