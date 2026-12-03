# QA — tableverse-30s-english30-01.mp4 ("Sixty Bells for Grandpa Giant", 6 × 2 × 5: pair 2 × 5 = 10, then 6 × 10 = 60)

File: `videos/tableverse/production/30s/2026-12-03-english-30/tableverse-30s-english30-01.mp4` · checked 2026-12-03
sha256 `628def2f2a10ea5d035b93729c5f9b2bfe9dc55b8a77465464f316b8d60434d8`. Thumbnail:
`tableverse-30s-english30-01-thumbnail.png` (sha256 f557f001…e09b) = frame 0 rendered losslessly (vs the decoded MP4
frame 0: mean difference 2.0 / 3.5 / 2.8 per RGB channel out of 255, PSNR 35.2 dB — H.264 compression only;
`thumbnail_check.txt`).

## Active-work, preservation, duplicate and disk checks
No render, audio, TTS or ASR job was running when the batch started, so there was nothing to wait for; batch 29 was
complete on the remote (ff48ce9, MP4 + thumbnail; work tree clean). No `2026-12-03-english-30` path existed locally or
remotely. The batch-30 commit adds files only under `production/30s/2026-12-03-english-30/` plus context/28 and the
progress log; every earlier batch is unchanged. Disk: 26 GB free; frames stream from the canvas workers into ffmpeg.

## Topic decision (see context/28)
The proposal (four baskets of four bells = 16) repeats batch 21's square number 4 × 4 and feedback-01's equal groups. A
substantially different subject was chosen: multiplying three numbers by pairing the friendly two first (England NC Y4
statutory + its example 2 × 6 × 5 = 10 × 6 = 60; CCSS 3.OA.B.5): 6 mice × 2 sticks × 5 bells = 6 × 10 = 60. Different core
question, setting and mechanism from batch 29 (pictogram key at a raccoon party). Fresh truthful cover built on the
brief's own near-drop.

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: mouse on the giant's nose, bell stick tipping — "DON'T DROP IT!" | wide bedroom, giant + mouse band — "60 BELLS? SHH!" |
| hook size | 156 px type, cap height 110 px = 16.3 px at 160 px wide | 140 px type, 14.7 px at 160 px wide |
| hook length | 3 words | 3 words |
| dominant subject | the giant's face fills most of the frame; mouse + tipping bells = 7.4 % | everything small; mouse + bells = 0.9 % |
| tonal separation (cover subject vs its surround) | luma 172 vs 136, Δ 36/255 (first Δ 16: fixed by moving the mouse onto the dark nose bridge, bright-gold bells, a hook spotlight, a lilac cap band) | Δ 35/255 at 0.9 % size |
| text contrast | deep #160A64 on #FFFDF8 16.4:1; purple #911FF9 5.5:1 | same |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers; A's hook and its tipping gold bells read at that size, B's subject did not. A is the only cover
  exported.
- Depth: blurred bakery room behind the book → bedroom page → the giant's face → the lit mouse and bells; restrained
  palette (slate blue, violet/lilac, one gold accent, the pink nose).
- Truthful and paid off immediately: the thumbnail is the film's own frame 0; the stick keeps tipping and is caught on
  "drop" (f28, 0.9 s), and the next shot shows the reason (Grandpa Giant's 60th, 60 bells).
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.7 LUFS integrated, LRA 5.4 LU, true peak −2.2 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.0 LUFS, SFX −27.6 LUFS, music −29.1 LUFS (original synthesised score, ducked −11 dB under speech) | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 20`)
All nine planned cuts are hard changes on the 20-frame beat grid (frame-difference ratio vs the local median): f60 20×,
f180 191×, f280 144×, f360 34×, f420 145×, f540 101×, f620 126×, f720 44×, f800 23× (start of the page turn). The other
large frame-to-frame changes are planned motion, not cuts: the hook spotlight fading as the headline folds (f51–59), the
sticks snapping together into ten-blocks (f346–347) and the page turn (f808–820). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement: all 14 heard as written.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "SHH, don't drop it.
  Grandpa Giant turns 60 today. The mice need 60 bells, 6 mice 2 sticks each, 5 bells on every stick. Too many to count
  one by one. Pair up the sticks, 2 fives make 10. 10, 20, 30, 40, 50, 60, 6 mice times 10 bells is 60. Ring Happy
  Birthday Grandpa. Play and learn tables with Tableverse." → matches the script, English only, no hallucinated words.
- Window ASR on nine cuts from the MP4 (hook, sixty, groups, pair, tens, counts, payoff, ring, CTA): every window
  matches the script.
- VO stem digitally silent in all 15 narration-free gaps (vo_stem_gaps.txt, 2 ms excluded at each clip edge). No clip
  overlaps (the longest count, 19 frames, fits its 20-frame beat); last word ends 29.93 s.
- Sync: the catch on "drop"; the mice pop on "six mice", the sticks go up on "two sticks each", one stick's five bells
  light on "five bells on every stick"; the dizzy spark on "one by one"; the pairing clunk on "Pair up the sticks"; the
  first ten-block and the 2 × 5 = 10 sign on "Two fives make ten"; each ten-block rings on its count (f420 + 20k); the
  6 × 10 = 60 sign on "ten bells is sixty"; the ring, the bubble pop and the wake on "Ring! Happy birthday".
- Captions: one at a time, ≤ 2 lines, boxes inside x 174–826, y 294–450 (upper safe band); the frame-0 headline folds
  away (f40–54) before the first caption; the growing count captions update in place. Fixed: two captions were wider than
  the box ("Grandpa Giant turns 60 today." and "Too many to count one by one?") → short forms "Grandpa Giant turns 60!"
  and "Too many to count?". Other text: the two signs and the small "10" tags on the ten-blocks.

## Picture (evidence: contact_sheet.png; frames/ — 53 cut, beat and transition frames, 540×960 JPG; extra stills)
- One visual idea per shot (near-drop / the birthday and the band / the groups / count or pair / two fives make ten /
  the tens / sixty / the smile / party / CTA).
- Mechanism correctness, checked on frames: 6 mice; each holds 2 sticks; every stick has exactly 5 identical bells
  (muted until rung); pairing puts each mouse's 2 sticks side by side inside one frame (2 × 5 = 10, tagged "10"); the
  counts light the six ten-blocks one at a time, 10 → 60; no other bells are on screen.
- Depth and movement: blurred bakery room → bunting → bedroom page (window, headboard, pillow, quilt) → the giant → the
  mice and bells → blurred bedposts; the tipping stick, hops, the dizzy spin, the snap into pairs, ringing bells, the
  snore bubble, the wake.
- Safe text placement (by coordinates): the two signs stand on the quilt and end at screen y ≤ 1496 in every shot that
  shows them (counting shot 1369–1496, sixty shot 1302–1420, smile close-up 1276–1455, party 1266–1378 — first placed
  lower, reaching ≈ 1700, and fixed); the "10" tags stay below the caption band (≥ 463); captions ≤ 450.
- Readability at full resolution: hook 156 px, captions 54 px, signs 68 px, tags 22 px; bells ≈ 30 px wide in the
  counting shot.

## Issues found and fixed before delivery
1. The proposal repeated 4 × 4 = 16 (batch 21) and equal groups (feedback-01) → three-number multiplication.
2. Cover: the hook mouse was small and blended into the pink nose and white brows → closer hook shot, mouse on the dark
   nose bridge, bright-gold bells, spotlight, lilac cap band (Δ 16 → 36); A chosen over B at 160 px.
3. Unrung bells looked the same as rung ones → muted until rung, "10" tags on counted ten-blocks.
4. Two captions overflowed the box → shortened.
5. The signs sat in the bottom UI zone in two shots → raised onto the quilt and the two framings adjusted (≤ y 1496).
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y4 statutory "multiplying together three numbers" + notes (associative law; 2 × 6 × 5 = 10 × 6 =
  60); CCSS 3.OA.B.5 and Table 3 — quoted in context/28. Arithmetic verified: 6 × 2 × 5 = 6 × 10 = 60 = 12 × 5.
- Multiplication is shown as equal groups throughout (equal sticks of 5, equal pairs of sticks, six equal tens).
- The giant, his birthday and the mice are fiction; the giant is a generic friendly character, not an existing one. No
  timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 53 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The subject differs from the brief's proposal (three-number multiplication instead of the covered 4 × 4).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
