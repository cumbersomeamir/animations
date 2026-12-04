# QA — tableverse-30s-english31-01.mp4 ("Seven Crabs Save the Castle", prime numbers: 7 = 1 × 7 only)

File: `videos/tableverse/production/30s/2026-12-04-english-31/tableverse-30s-english31-01.mp4` · checked 2026-12-04
sha256 `f323369bb013199ba63d9fe9a73c75d87c8075d88b19b50abe2d318ffbbebcd9` (21 703 807 bytes). Thumbnail:
`tableverse-30s-english31-01-thumbnail.png` (sha256 851b8d41…b932) = frame 0 rendered losslessly (vs the decoded MP4
frame 0: mean difference 3.3 / 2.8 / 3.5 per RGB channel out of 255, PSNR 34.0 dB — H.264 compression only;
`thumbnail_check.txt`).

## Active-work, preservation, duplicate and disk checks
No render, audio, TTS or ASR job was running when the batch started, so there was nothing to wait for; batch 30 was
complete on the remote (98ff6e4, MP4 + thumbnail; work tree clean). No `2026-12-04-english-31` path existed locally or
remotely. The batch-31 commit adds files only under `production/30s/2026-12-04-english-31/` plus context/29 and the
progress log; every earlier batch is unchanged. Disk: 26 GB free; frames stream from the canvas workers into ffmpeg.

## Topic decision (see context/29)
The proposal (four crabs × three shells, four visible groups = 12) repeats feedback-01's equal groups 4 × 3 = 12. An
unrelated verified subject in the genre was chosen: prime numbers (England NC Y5 statutory "establish whether a number
up to 100 is prime and recall prime numbers up to 19"; CCSS 4.OA.B.4 "Determine whether a given whole number in the
range 1–100 is prime or composite"): seven crabs try equal rows of 2, 3, 4, 5 and 6 and always leave a crab over or a
gap; only one long row of 7 works, 7 = 1 × 7, and that row becomes the crab wall that saves the castle. Different core
question, setting and mechanism from batch 30 (three-number multiplication in a giant's bedroom). The brief's cover
idea (looming wave, one determined tiny crab, "SAVE THE CASTLE!") was kept, and it is true to the film.

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: the captain crab, claws up, the wave's foam lip curling over him — "SAVE THE CASTLE!" | wider: castle, wave and a small crab on the sand — "BIG WAVE, TINY CRAB!" |
| hook size | 156 px type, cap height 110 px = 16.3 px at 160 px wide | 140 px type, 14.7 px at 160 px wide |
| hook length | 3 words | 4 words |
| dominant subject | one bold orange-red crab silhouette, 3.6 % of the frame, inside the dark wave mass | crab 0.9 % of the frame |
| tonal separation (cover subject vs a 24 px ring around it) | luma 117 vs 82, Δ 35/255; RGB [176,100,107] vs [65,80,149] — complementary orange on blue (first Δ 30 with the crab's lower half over sand: fixed by moving the captain to the water's edge and reframing) | Δ 34/255 but at 0.9 % size, over light sand |
| text contrast | deep #160A64 on #FFFDF8 16.4:1; purple #911FF9 5.5:1 | same |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers (english-27…30); A's hook, the white foam teeth over the dark wave and the orange crab with raised
  claws read at that size; B's crab disappears. A is the only cover exported.
- Depth: blurred bakery room behind the book → hinge bar → beach page (sky, wave) → the crab at the water's edge.
- Truthful and paid off immediately: the thumbnail is the film's own frame 0; the opening shot keeps the framing while
  the wave rises, the captain snaps both claws on "Save the castle!" (f4, f12), looks back up at the wave on "A big wave
  is coming!" (f36) and blows his whistle (f70); the pull-back (f34–72) shows the castle he is defending.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.5 LUFS integrated, LRA 2.8 LU, true peak −2.2 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.2 LUFS, SFX −27.7 LUFS, music −28.5 LUFS (original synthesised score, ducked −11 dB under speech; music silent for the crash 21.45–23.3 s) | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
All 13 planned cuts are hard changes on the 18-frame beat grid (frame-difference ratio vs the local median): f72 28.6×,
f162 79.3×, f252 13.0×, f324 19.9×, f360 15.9×, f396 28.3×, f432 65.2×, f522 49.5×, f612 55.6×, f666 4.8×, f720 25.1×,
f756 21.9×, f810 27.8× (start of the page turn). f666 has the lowest ratio because the cut lands inside the planned
crash motion (toppling lip, splash, camera shake: high local median) — it still registers as a cut; it first measured
3.6× ("soft") and was sharpened with a punch-in framing and a cleaner impact frame. The other large frame-to-frame
changes are planned motion, not cuts: the headline fold and pull-back (f39–58), the topple/splash/shake (f662–679) and
the page turn (f820–829). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement; four lines were reworded after mishearings (see context/29: "Rose of
  two", "456", "line up and equal rows", "time seven", "a crab will") and the replacements were re-checked alone, on the
  isolated VO stem and in the mix.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Save the castle. A big
  wave is coming. Quick seven crabs make equal rows. Two in each row. One crab is left over. Three in each row, left over
  again. Four, nope. Five, nope. Six, nope. Only one long row of seven works. Seven is a prime number, just one times.
  Seven, crab wall, hold on tight. Castle saved, nice hat captain. Play and learn tables with table verse." → matches the
  script (the full stop after "times" is the narrator's suspense pause), English only, no hallucinated words.
- Window ASR on ten cuts from the MP4 (hook, crew, twos, threes, nope, row, prime, wall, saved, CTA): every window
  matches the script. (In the per-clip alignment table of asr_words.txt the CTA's first word "Play" is timed just before
  its window, so that row starts at "and"; the whole-file transcript and the CTA window both contain "Play".)
- VO stem digitally silent in all 13 narration-free gaps (vo_stem_gaps.txt). No clip overlaps; last word ends 29.93 s.
- Sync: claw snaps on "Save the castle"; the look back on "wave"; whistle just before "Quick"; six crabs pop on "seven crabs";
  the scurry on "make equal rows"; rows of two form on "Two in each row" and the lone crab is spotlit on "One crab"; the
  rain cloud on "Left over again"; each X + buzzer lands on its "Nope"; the long row locks and dings on "works"; the sign
  stands on "Seven is a prime number", the PRIME! stamp on "prime"; "1" glows on "one", "7" on the final "seven"; the
  claws reach out on "wall" and lock between "wall" and "Hold" (the clacks and drum roll start after the word); the
  crash at 22.2 s; confetti on "Castle saved"; the fish lands just before "Nice hat, Captain".
- Captions: one at a time, ≤ 2 lines, boxes inside x 208–792, y 294–450 (upper safe band); the frame-0 headline folds
  away (f30–44) before the first caption (f44). Other text: the sign "7 = 1 × 7" and the PRIME! stamp only.

## Picture (evidence: contact_sheet.png; frames/ — 67 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot (the threat / the crew / rows of 2 / rows of 3 / 4 / 5 / 6 / the long row / 7 = 1 × 7 /
  the wall / the crash / saved / the hat / CTA).
- Mechanism correctness, checked on frames: exactly 7 crabs from the pop on (the captain + six); rows of 2 → 2, 2, 2
  and 1 with one dashed gap; rows of 3 → 3, 3 and 1 with two dashed gaps; rows of 4 → 4 + 3 with one X; rows of 5 →
  5 + 2 with three X's; rows of 6 → 6 + 1 with five X's; one row of 7 with no gaps; the sign reads 7 = 1 × 7.
- Depth and movement: blurred bakery room → bunting → beach page (sky, sun, gulls, wave) → the crabs → the castle →
  blurred bucket and spade; the rising wave, pops, scurry, formations, the sulking crab and rain cloud, X stamps, the
  claw lock, the topple, crash, splash and receding foam, the leaping fish.
- Readability at full resolution: hook 156 px, captions 54 px (screen space); sign 72 px and PRIME! 46 px in book space,
  enlarged 1.3× by the sign shot's camera; crabs ≈ 120 px or more claw to claw in the counting shots (claw span ≈ 190
  units × crab scale 0.62 × camera zoom ≥ 1.05; the captain is 0.9).
- Fixed from contact sheets before the final render: the wave did not loom (taller wave, longer foam fingers, reframed
  hook); crabs overlapped in rows (smaller crabs, wider spacing); the PRIME! stamp covered the "7" (moved above the
  right corner); the sign showed in the close-up (folds away on "saved"); the cap and the fish covered the eyes (drawn
  smaller / higher); a facepalm read badly (replaced with a droop, frown and rain cloud, drawn above the row in front);
  foam spikes sat on the sand for two frames after the crash (wave clipped above the crab line and stopped at impact).

## Issues found and fixed before delivery
1. The proposal repeated feedback-01's equal groups 4 × 3 = 12 → prime numbers.
2. Cover: the crab's lower half sat over sand (Δ 30) → captain moved to the water's edge and reframed (Δ 35); A chosen
   over B at 160 px.
3. Five ASR mishearings → reworded lines (context/29), each re-checked.
4. The crash cut measured "soft" (3.6×) → punch-in framing and a cleaner impact frame (4.8×, "cut").
5. Layout and acting issues listed under Picture.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y5 statutory (prime numbers; "establish whether a number up to 100 is prime and recall prime
  numbers up to 19"), Y6 ("identify common factors, common multiples and prime numbers"); CCSS 4.OA.B.4 — quoted in
  context/29. Arithmetic verified: 7 = 2 × 3 + 1 = 3 × 2 + 1; rows of 4, 5, 6 leave gaps of 1, 3, 5; only 1 × 7.
- "Prime" is shown as the array idea children meet in KS2 / Grade 4: a number of objects that can be arranged in equal
  rows only as one single row (factor pair 1 × number). The film does not claim anything about 1 or about other numbers.
- The crabs, the wave and the fish are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 67 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- The transcriber writes "Four/Five/Six" either as words or digits depending on context; this is formatting, the words
  are heard correctly.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The subject differs from the brief's proposal (prime numbers instead of the covered 4 × 3 = 12 equal groups).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
