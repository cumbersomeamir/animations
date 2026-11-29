# QA — tableverse-30s-english26-01.mp4 ("How Many Costumes?", correspondence: 4 hats × 5 scarves = 20, not 4 + 5 = 9)

File: `videos/tableverse/production/30s/2026-11-29-english-26/tableverse-30s-english26-01.mp4` · checked 2026-11-29
sha256 `40d36aa7a12be4a6a53e53212564b7873839da69a8d404d7d75655b75f2951b6`. Thumbnail:
`tableverse-30s-english26-01-thumbnail.png` (sha256 90cab93e…bd126c4) = frame 0 rendered losslessly (vs the decoded
MP4 frame 0: mean difference 2.5 / 4.1 / 4.5 per RGB channel out of 255, PSNR 31.4 dB — H.264 compression of paper
grain and fine pattern only; `thumbnail_check.txt`).

## Duplicate, preservation and disk checks
Remote `claude-video/tableverse` = local 7b067aa before starting; no `2026-11-29-english-26` path anywhere; nothing in
earlier episode folders (including batch 25) was modified — the batch-26 commit adds files only under
`production/30s/2026-11-29-english-26/` plus context/24 and the progress log. Disk: 27 GB free at start and end; frames
stream from the canvas workers straight into ffmpeg, so no large intermediate files.

## Topic decision (see context/24)
The proposal (ten lanterns in two rows of five regrouped into five pairs) repeats the regrouping of feedback-01 and
batch 20. A substantially different question was chosen: a correspondence problem (England NC Y3/Y4) — how many
different costumes from 4 hats and 5 scarves (4 × 5 = 20, not 4 + 5 = 9). Different core question, setting and
mechanism from batch 25 (common multiples on a beat line in a frog pond). Penguins, stage and the turning stage kept.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.9 LUFS integrated, LRA 3.3 LU, true peak −2.2 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.1 LUFS, SFX −29.9 LUFS, music −29.9 LUFS (original synthesised score, ducked −11 dB under speech) | pass |

## First frame
Frame 0 is the finished hook image: the penguin star on its revolving stage under the costume board — four hats on
pegs, five scarves on hooks, the board still empty, a paper "?" by its head; headline "HOW MANY COSTUMES?" (3 words) —
no logo, fade, black or empty setup. Hook audio from 0.07 s; the wrong guess is rejected at 3.7–6.5 s, the answer is
built 9.0–18.7 s and stated at 19.0–21.9 s.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement: all 17 heard as written.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "How many different
  costumes? Four hats and five scarves. Nine know that just counts the hats and scarves. Try the top hat with every
  scarf. One, two, three, four, five. One hat makes five costumes. And every hat gets all five scarves. Five, ten,
  fifteen, twenty. Four hats times five scarves is twenty costumes. Not nine, twenty, show time. Play and learn tables
  with table verse." → matches the script, English only, no hallucinated words, except "No!" written as the homophone
  "know".
- That homophone was investigated: the boing for the head shake first sat on the word and was moved after it, but the
  full-file pass still writes "know". The isolated VO stem from 0 to 6.7 s also gives "Nine know", while the mixed MP4
  window 3.5–6.7 s gives "9. No." and the clip alone gives "No," — so the transcriber picks the spelling from the
  preceding words; nothing masks it (SFX stem silent, music 18 dB under the voice at that moment, measured). The caption
  shows "No!" and the penguin shakes its head on the word. Recorded as a transcriber homophone, not a human listen.
- Window ASR on ten cuts from the MP4 (hook, nine, top hat, snaps, one hat, every hat, rows, payoff, showtime, CTA):
  every window matches the script.
- VO stem digitally silent in all 18 narration-free gaps (vo_stem_gaps.txt, 2 ms excluded at each clip edge). No clip
  overlaps; last word ends 29.93 s. "Twenty!" in the row count starts 2 frames after its beat because "Fifteen!" runs
  19 frames (one beat = 18).
- Sync: each snap's spin ends facing front on the beat with the flash and the count (f270–342); each later row of photos
  zips on in the 8 frames up to its count (f498–542) while the stage spins to that row's hat; row 1 glows on "five
  costumes"; rows pulse on "Four hats", columns on "five scarves", the placard on "is twenty".
- Captions: one at a time, ≤ 2 lines, boxes inside x 126–874, y 294–450 (brief: upper safe band); the frame-0 headline
  folds away before the first caption; the growing count captions update in place. Other text: the 4 × 5 = 20 placard
  and the frame-0 "?" only.

## Picture (evidence: contact_sheet.png; frames/ — 63 cut, beat and transition frames, 540×960 JPG; extra stills)
- Cuts on the beat at f54, 108, 144, 198, 360, 432, 558, 666, 810; one idea per shot.
- Mechanism correctness, checked on frames: every photo shows the hat of its row and the scarf of its column (row 1 top
  hat, row 2 crown, row 3 party hat, row 4 beanie; columns red, orange, green, blue, purple); 5 photos after the snaps,
  10 / 15 / 20 after the row counts; each pair appears once; the star wears the matching costume on each snap and row
  count (f270, f504, f540).
- Depth: blurred bakery room → bunting → upright theatre page (curtains, valance, board) → flat floor page (revolving
  stage with rim lights, star, crew camera, placard) → blurred theatre seats; the star turns through a back view; photos
  fly in an arc in front of everything.
- Safe areas (by coordinates): the board's content (scarf hooks down to the last photo row) spans screen
  y ≈ 457–1100 in the wide shots, below the caption boxes (≤ 450) in every shot; only the board's decorative top frame
  edge passes under the caption band. The placard ends at y ≈ 1480; the revolving stage's front edge reaches
  y ≈ 1510–1610 (not vital); crew and baker are decoration.
- Readability at full resolution: headline 84 px, captions 54 px, placard 70 px; photo cells 118 × 98 px world
  (≈ 124 px on screen in wide shots, ≈ 153 px in the row close-up).

## Issues found and fixed before delivery
1. The proposal repeated the covered regrouping (feedback-01, batch 20) → correspondence problem (documented above).
2. First layout: penguin and photos too small, bottom third empty floor → the revolving stage, star, camera crew and
   placard moved onto the flat floor page (the style recipe's stage floor) and the board enlarged.
3. The star, placard and spotlight stayed over the end card → the floor puppets fold flat and the spotlight/confetti
   fade during the page turn.
4. "Twenty" and "Four hats" were back to back → v06 moved to 19.0 s (row/column pulses and placard moved with it).
5. The boing sat on "No!" → moved just after the word.
6. On the row counts the star was caught edge-on mid-spin → every spin now ends facing front on its beat.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Year 3 statutory "correspondence problems in which n objects are connected to m objects" and its
  note "3 hats and 4 coats, how many different outfits?"; Year 4 "harder correspondence problems"; CCSS 3.OA.A.1 —
  quoted in context/24. Arithmetic verified: 4 × 5 = 20 = 5 + 5 + 5 + 5; 4 + 5 = 9 counts things, not costumes.
- Multiplication is shown as equal groups (4 rows of 5 photos), per the durable rules.
- Penguins, theatre and photos are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 63 sampled frames + stills, not real-time playback).
- The subject differs from the brief's proposal (correspondence instead of the covered regrouping).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
