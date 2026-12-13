# QA — tableverse-30s-english37-01 ("Drum It Around!", batch 2026-12-13, english-37)

Final file: `videos/tableverse/production/30s/2026-12-13-english-37/tableverse-30s-english37-01.mp4` (sha256
65c5e0788aa9babf4fabe6423df6c1b44d4c1164a7b323e1c2bca7c58454ce1a, 30 132 815 bytes). Thumbnail:
`tableverse-30s-english37-01-thumbnail.png` (sha256 6eaac807…f17d, 2 281 656 bytes) = frame 0 rendered losslessly
(`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 37.5 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 36 complete on the remote (bbc2983 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-13-english-37` path on the remote. Every check below was run on the final file after the last render.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - a big duck boat with a worried face, facing the wrong way while the whole parade waits
  - four otters in coloured caps who pop up with a splash and catch three drums each on their tummies (plop, plop, plop)
  - every drum BOOM swings the boat round a quarter turn with a wobble, boom rings and a whirl of water
  - the half turn gets a cheer — then teal and purple are too excited: BOOM … "Stop!" … BOOM — a whole turn, a sad
    wah-wah and a dizzy duck with spiral eyes while the otters' jaws drop
  - the fix: pink and orange drum once each while teal and purple sit on their paws; hooray, confetti, and the parade
    sets off under a bridge packed with a cheering crowd
- On screen from the brief: four otters, three floating drums each (four groups of three, shown as the setup), the
  river parade being rescued. The maths was replaced, because 4 × 3 = 12 as equal groups is feedback-01's exact topic
  ("Four Groups of Three") and the replaced proposal of batches 17/20/22/24/25/27/35. The new topic is quarter, half and
  whole turns: each BOOM is a quarter turn clockwise; two quarter turns make a half turn; four make a whole turn, back
  where you started. The history table and the decision are in context/35.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: at most
  the frame-0 headline + the current caption; no equation text before the payoff (the count is in the count captions
  "1, 2, 3, 4" and the numbered dial wedges; the summary "2 quarters make a half turn. / 4 make a whole turn!" comes with
  the payoff card at f712).
- Hook (0–1.8 s), visual proof (the live BOOM turns with the dial filling one wedge per BOOM, the overshoot to a whole
  turn, then the proof dial: 1, 2, 3, 4 quarter turns back to the start star; just two quarters to the parade), payoff
  (the fix, the parade departs, the card: half = 2 quarters, whole = 4), CTA "Play and learn tables with TableVerse."
  (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | the duck boat's worried figurehead close up, beak pointing down the river against the cream parade arrows, drums floating beside it — "WRONG / WAY!" | the dizzy duck after the whole turn inside the full four-colour dial, otters at the edges — "TOO / FAR!" |
| hook length | 2 words, 2 lines | 2 words, 2 lines |
| subject share (pixels that change when the duck boat is hidden) | 10.5 % — one big face | 5.6 % — a small duck inside a big dial |
| separation (subject vs a 24 px ring) | ΔE76 53.7, luma Δ 21/255 (a yellow-red boat on blue water) | ΔE76 35.4, luma Δ 4/255 (the boat on the pastel dial) |
| story fit | the problem VO line 1 states; paid off at once | the overshoot (f360+); needs the setup first, and as frame 0 it would freeze a mid-story state under VO line 1 |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 px wide and tiled beside the four previous TableVerse covers (english-33…36). Both
  hooks read at that size. A's worried face and the up-arrows against its beak read at once (one focal point, visible
  tension). B's dizzy duck is small and the dial and cut-off otters make it busy. A is the stronger cover and the only
  one exported (measured on the final code).
- Truthful and paid off at once: the thumbnail is the film's own frame 0.
  - "The duck boat is facing the wrong way!" is spoken 0.07–1.82 s; the duck looks left and right (f6–22).
  - The headline folds away (f26–40) as the camera pulls back to the whole river page (f30–54).
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range (english-32 colour-matrix fix carried), 7.8 Mb/s | pass |
| audio | AAC | AAC LC 48 kHz stereo, 192 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.1 LUFS integrated, LRA 1.8 LU, true peak −2.1 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −16.9 LUFS, SFX −25.3 LUFS, music −29.4 LUFS. VO RMS is 15.4–24.7 dB above the music inside every one of the 16 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 37.5 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 54,144,234,306,360,432,576,630,684,810 18`)
- All 9 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f144 78.3×, f234 22.2×,
  f306 20.0×, f360 28.6×, f432 74.0×, f576 44.6×, f630 15.5×, f684 15.4×, f810 17.7×.
- f234, f306 and f630 are also BOOM frames: the cut lands on the drum hit (the BOOMs at f180, 234, 306, 342, 630 and
  648 are all multiples of 18).
- f810 is a cut to the full page on the beat, and the page turn to the CTA starts on the same frame (f810–834).
- f54 is not a cut (0.8×): the pull-back from the cover framing runs continuously from f30 and settles into the full-page
  shot at f54.
- The other large frame-to-frame changes are planned motion, not cuts: the fast pull-back (f34–53), each BOOM's boom
  rings and quarter turn (f180–186, f235–240, f307–312, f342–347, f631–635, f648–653), the payoff card's pop (f718–719)
  and the page turn (f818–831). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 16 clips was checked alone (asr_windows.txt), and each matches its line word for word.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "The duck boat is facing
  the wrong way. Four otters grab three floating drums each. Drum it around. A quarter turn. A half turn, it faces the
  parade. Stop. Oh, no, a whole turn. Back where we started. One, two, three, four. Four quarter turns, make a whole
  turn. A half turn is just two quarter turns. Hooray off to the parade. Two quarters, make a half turn. Four, make a
  whole turn. Play and learn tables with table verse." → the script word for word, English only, nothing extra in the
  music-only gaps. The VO stem alone gives the same words.
- Alignment table (asr_words.txt): 13 of 16 rows start within −0.14…+0.13 s of plan. Three rows show Whisper timestamp
  drift, not misplacement: v07 (−0.29 s), q3 (+0.20 s) and q4 (+0.24 s). In the v12 row Whisper stamps "Play" at
  27.44 s, before the clip starts, so the row lists "and learn tables …"; "Play" is in the transcript. The VO stem's own
  energy onsets are on plan for every clip: +0.007…+0.033 s after each planned start (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s.
- Sync (frames from timeline.mjs):
  - "Drum it around!" f144; pink's BOOM f180 and the quarter turn f181–195; "A quarter turn!" f198
  - orange's BOOM f234; "A half turn! It faces the parade!" f244–301, ending before teal's BOOM at f306 (v05 was moved
    6 frames earlier so the drum does not land on "parade")
  - "Stop!" f312 between teal's BOOM (f306) and purple's (f342); "Oh no! A whole turn." f356, as the whole turn settles
  - the count words land on the pointer steps: "One!" f432, "Two!" f450, "Three!" f468, "Four!" f486
  - "two quarter turns" 19.84–20.30 s (f595–609) on the two half-turn steps (f598, f610)
  - the fix BOOMs f630, f648, ding f663, "Hooray!" f666; the payoff line f712 with the card (f716)
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 127–873, y 294–450 (upper safe band)
  - the counts grow in place (1 → 1, 2 → 1, 2, 3 → 1, 2, 3, 4)
  - the frame-0 headline folds away (f26–40) before the first caption (f62)
- Other text: the numbers 1–4 on the proof dial's wedges (f428–630) and the CTA card.

## Picture (evidence: contact_sheet.png; frames/ — 65 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: wrong way / the otters and their drums / BOOM, a quarter / BOOM, a half / too far / dizzy /
  four quarters make a whole / two make a half / the fix / the parade and the payoff card / CTA.
- Mechanism correctness, checked on frames and in code (context/35, "Facts"):
  - the boat's heading starts at 90° (bow down, against the up-river arrows) and each BOOM adds exactly 90°: down →
    left → up → right → down, i.e. clockwise on screen (6 → 9 → 12 → 3 → 6 o'clock)
  - after two BOOMs the bow points up the river at the parade (f250); after four it is back pointing down (f357)
  - the live dial fills one quarter wedge per BOOM in the drummer's colour; the dial fill eases without the boat's
    wobble, so no frame shows part of the next wedge (fixed during review)
  - the proof dial's pointer steps a quarter on each count and after four is back at the start star (f486–504); the
    half-turn dial stops after two quarters pointing up at the parade (f610)
  - the fix: two BOOMs from facing down = a half turn, facing the parade (f663)
  - the payoff card: a half turn = two wedges, pointer up; a whole turn = four wedges, pointer back at the start
- Depth and movement:
  - layers, back to front: the blurred bakery room with a daytime window → bunting → hinge bar → the river page (banks,
    trees, ripples, lily pads, parade arrows) → the mini parade boats → the dial → the duck boat and otters → the bridge
    with its crowd → the floor props
  - the otters bob, pop up, catch, wind up and slam, cheer, gasp and sit on their paws; the duck looks around, worries,
    gets dizzy and beams; the boat wobbles into each turn and sails off; confetti
- Fixed from stills and contact sheets before the final render:
  - the dial wedge colours were muddy on the water (cream underlay + stronger colour)
  - the duck's "wide" brows read as a mouth when the boat faced up (brows only for "worried")
  - the duck's tail looked like a crown (now a fan of three rounded feathers)
  - the live dial flashed a sliver of the next wedge's colour during each turn's wobble
  - v05 ran into teal's BOOM (moved 6 frames earlier)

## Issues found and fixed before delivery
1. The proposal repeated equal groups 4 × 3 = 12 (feedback-01's topic). It was replaced by quarter, half and whole
   turns; the four otters with three drums each stay as the setup.
2. A second take of the payoff line ("Half turn: two quarters! Whole turn: four!") was synthesised and rejected in
   favour of "Two quarters make a half turn. Four make a whole turn!" (clearer); the rejected clip was deleted.
3. The picture and timing issues listed under Picture.
After the fixes the film was fully re-rendered, and every check above was run on the final file.

## Content and claims
- Facts (quoted in context/35):
  - England NC Year 1 statutory: whole, half, quarter and three-quarter turns
  - England NC Year 2 statutory: rotation as a turn; quarter, half and three-quarter turns (clockwise and
    anti-clockwise)
  - England NC Year 3 statutory: two right angles make a half-turn … four a complete turn
  - CCSS 4.MD.C.5a: an angle is measured by the fraction of the circular arc
- Geometry verified in code (`heading(f)` = 90 + 90 per completed BOOM; 2 × 90° = 180° = a half turn; 4 × 90° = 360° =
  a whole turn) and on frames.
- The drumming otters, the turning duck boat and the river parade are fiction. No timed quiz, score, pressure or
  learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 65 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal "four groups of three". That is a deliberate repeat-avoidance change
  (documented in context/35); the four otters with three drums each are on screen.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
