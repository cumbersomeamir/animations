# QA — tableverse-30s-english33-01.mp4 ("Come Back, Kite!", repeating-pattern prediction with the 3 times table: bow 20 is purple; 21 = 3 × 7)

File: `videos/tableverse/production/30s/2026-12-06-english-33/tableverse-30s-english33-01.mp4` · checked 2026-12-06
sha256 `a9f9ec96e7369e2f2e72702ae2a5162d9da7d113a7cabde59a4dcf2bfbb70107` (22 898 320 bytes). Thumbnail:
`tableverse-30s-english33-01-thumbnail.png` (sha256 5b59418f…cb5e, 2 274 532 bytes) = frame 0 rendered losslessly
(vs the decoded MP4 frame 0: mean difference 1.7 / 1.7 / 2.2 per RGB channel out of 255, PSNR 38.0 dB — H.264 and
4:2:0 chroma only; `thumbnail_check.txt`).

## Active-work, preservation, duplicate and disk checks
No render, audio, TTS or ASR job was running when the batch started; batch 32 was complete on the remote (6f6043b =
local HEAD = origin/claude-video/tableverse, MP4 + thumbnail; work tree clean). No `2026-12-06-english-33` path existed
locally or remotely. The batch-33 commit adds files only under `production/30s/2026-12-06-english-33/` plus context/31
and the progress log; every earlier batch is unchanged. Disk: 25 GB free; frames stream from the canvas workers into
ffmpeg.

## Topic decision (see context/31)
The proposal (two kite tails × six bows, 2 × 6 = 12) repeats delivered material: two equal groups is feedback-01's
equal-groups model and batch 15's "two equal groups" (doubling a known fact with 6), and 2 × 6 = 12 is already the
english-13 missing row (7 × 6 = 30 + 12) and 12 = 2 × 6 in batch 25. A substantially different verified topic in the same genre was used:
**predicting the nth item of a repeating pattern with the 3 times table** (England NC Y2 statutory "order and arrange
combinations of mathematical objects in patterns and sequences" and "count in steps of 2, 3, and 5 from 0"; Y3 "recall
and use multiplication and division facts for the 3 … multiplication tables"; CCSS 4.OA.C.5 "Generate a number or
shape pattern that follows a given rule. Identify apparent features of the pattern that were not explicit in the rule
itself."). One tail, 20 knots, bows in the rule orange, purple, blue, again and again → every third bow is blue → the
blue bows sit at 3, 6, 9, 12, 15, 18 (the 3 times table) → 18 is blue, so 19 is orange and 20 is purple → bow 20 is
tied purple → the squirrel holding the tail end is position 21 = 3 × 7: blue. Kept: runaway kite, squirrel, paper bows
on the tail, the rush before launch. No earlier episode used a kite, a squirrel or a repeating pattern; it differs from
batch 25 (common multiples of 2 and 3 on numbered lily pads) and batch 22 (a remainder) in core question and strand.

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: a squirrel yanked off its feet, clinging to the string of a grinning runaway kite (shake marks) — "COME BACK, KITE!" | wide: the meadow, the pegged kite, the tail with knot tags 1–20, the squirrel at knot 20 under a "?" — "BOW 20?" |
| hook size | 139 px type (fitted), cap height 97 px = 14.4 px at 160 px wide | 176 px type, 18.2 px at 160 px wide |
| hook length | 3 words | 2 words |
| focal point / tension | one: the airborne squirrel and the escaping kite, 7.8 % of the frame | squirrel 1.2 % of the frame among 20 tags and a long tail; no motion, a calm scene |
| separation (subject vs a 24 px ring) | luma 154 vs 179 (Δ 25/255); colour russet/violet [186,146,137] vs grass [146,194,121], ΔE76 48.9 | Δ 16/255, ΔE76 53.5 (same colours, tiny subject) |
| text contrast | deep #160A64 on #FFFDF8 16.4:1; purple #911FF9 5.5:1 | purple 5.5:1 |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers (english-29…32). A's hook, the squirrel and the kite read at that size; in B the squirrel and the
  "?" become specks and the tags turn into a dotted line. A is the only cover exported.
- Honest trade-off: B's hook is larger (18.2 vs 14.4 px cap height) and its colour distance is slightly higher, but the
  subject is too small to carry a focal point or tension; A wins on one focal point and immediate tension.
- Truthful and paid off at once: the thumbnail is the film's own frame 0; on "Come back, kite!" the squirrel yanks the
  string on "kite" (f17), drops back onto the grass (f20–28), thunks the tent peg in (f34) and the camera pulls back to
  the pegged kite and its long tail (f30–54).
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 matrix (tag and pixels agree) | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.3 LUFS integrated, LRA 2.7 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −17.1 LUFS, SFX −28.1 LUFS, music −28.6 LUFS; VO RMS 14.1–25.2 dB above the music inside every spoken line (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 38.0 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
All 11 planned cuts are hard changes on the 18-frame beat grid (frame-difference ratio vs the local median): f54 11.5×,
f180 57.9×, f252 17.5×, f324 20.2×, f414 16.5×, f468 20.0×, f558 45.1×, f612 28.7×, f684 25.3×, f720 17.4×, f810
16.4× (start of the page turn). The other large frame-to-frame changes are planned motion, not cuts: the peg thunk and
the fast pull-back from the cover framing (f34–49) and the page turn (f824–825). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 17 clips was checked alone before placement; every clip matched its line at the first take, so no
  wording changes were needed.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Come back, kite. Its tail
  needs 20 bows. Orange, purple, blue again and again. Orange, purple or blue for bow 20. Every third bow is blue.
  Three, six, nine, 12, 15, 18, the three times table. So 19 is orange and 20 is purple. Tie them all quick. 20, purple,
  yes. Up, up, and away. 21 is three times seven. Blue. Play and learn tables with table verse." → matches the script
  word for word, English only, no hallucinated words (digits vs words is transcriber formatting).
- Per-clip ASR (all 17 clips alone), the delivered MP4 and the isolated VO stem: every clip matches its line.
- Alignment table (asr_words.txt): 14 of 17 clips start within −0.07…+0.08 s of the planned start. Three rows show
  Whisper timestamp drift, not misplacement — the VO stem's own energy onsets are on plan: c15 (Whisper +0.32 s;
  stem onset 12.64 s vs planned 12.60 s), v09 "Up" (Whisper 22.74 s; stem onset 23.03 s vs 23.00 s) and v11 "Play"
  (Whisper 27.46 s, so the row starts at "and"; stem onset 28.01 s vs 27.93 s; the whole-file transcript contains
  "Play").
- VO stem digitally silent in all 18 narration-free gaps (vo_stem_gaps.txt). No clip overlaps; last word ends 29.93 s.
- Sync (frames from timeline.mjs, word onsets from the clip timings and the VO stem): the yank on "kite" (word f16, yank
  f17); knot tag 20 pops inside "twenty" (f75–84, tag f80); bows 1–3 are tied on "orange" (f114 / tie f113), "purple"
  (f130 / f131), "blue" (f141 / f142), bows 4–6 on "again and again" (f150, f158, f166); the running squirrel's bow
  changes colour on "orange", "purple", "blue" (words f190, f210, f223 / blips f191, f212, f226); the "?" on "twenty"
  (f238 / f239); each count hop lands on its word (c3–c18 at f306/324/342/360/378/398 = the hops); the sign stands on
  "three times table" (f420–432); 19 turns orange on "nineteen" (f474) and its predicted bow pops on "orange" (f490);
  20 on "twenty" (f519) and its bow on "purple" (f531); bow 20 tied on "Twenty" (f616–620), ding on "purple"; the "Yes!"
  jump on "yes" (f642); the 21 tag on "twenty-one" (f724–728); the blue bow on the squirrel's tail on "blue" (f782 /
  f783).
- Captions: one at a time, ≤ 2 lines, boxes inside x 194–806, y 294–450 (upper safe band); the pattern line grows with
  the speech (orange, → orange, purple, → orange, purple, blue…), the count grows in place (3 → 3, 6 → … → 3, 6, 9, 12,
  15, 18!); the frame-0 headline folds away (f26–40) before the first caption (f60). Other text: knot tags 1–20 (and
  21), the sign "3 times table / 3 6 9 12 15 18" only.

## Picture (evidence: contact_sheet.png; frames/ — 66 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot (the runaway / the tail and its rule / the question / every third bow / the table / the
  prediction / tie them all / bow 20 and the escape / the launch / number 21 / CTA).
- Mechanism correctness, checked on frames: bows 1–6 orange, purple, blue, orange, purple, blue (f166); the predicted
  blue bows appear exactly at knots 3, 6, 9, 12, 15, 18 and the count tags turn big and blue at those knots only
  (f306–413); the sign reads 3 6 9 12 15 18; the predicted bows at 19 (orange) and 20 (purple) (f490, f531); in the
  close shots after the montage the tied bows read 20 purple, 19 orange, 18 blue, 17 purple, 16 orange, 15 blue,
  14 purple, 13 orange (f620–680) — the rule holds on every visible knot; the airborne tail carries the 20 bows in
  order (code: `BOW_COL(i)`: i mod 3 = 1 orange, 2 purple, 0 blue) and the squirrel at the end gets the blue 21st bow
  with a blue 21 tag (f783–809).
- Depth and movement: blurred bakery room → bunting → hinge bar → meadow page (sky, clouds, lilac/teal hills, stripes,
  tufts, daisies) → kite, string, peg, tail, bows, tags and squirrel (bows behind/in front of the squirrel by depth) →
  blurred grass and a dandelion; the kite flutters and bobs, the squirrel yanks, runs, hops the count, zips through the
  montage, jumps for joy, grabs the tail end and flies.
- Readability at full resolution: hook 139 px, captions 54 px (screen space); count tags and bows in book space
  enlarged 1.1–2.2× by the camera; the squirrel ≈ 190–290 px tall (feet to ear tips) in the medium and close shots.
- Fixed from stills and contact sheets before the final render: ghost (predicted) bows were too faint (white outline,
  stronger fill, dashed dark outline); the squirrel's tail hid bows 19/20 (it now stands behind the line, bows in
  front); the sign intruded into the montage close shot (folds at f456–466); the payoff shot was too wide (close shot
  added at f720); the 21 tag hid the blue tail bow (tag moved); air tags overlapped (they shrink, looser end spacing);
  the "?" overlapped the squirrel's face (moved); the peg teleported (it now flips upright, then flies out); tags
  overlapped the squirrel's body (tags moved below the line).

## Issues found and fixed before delivery
1. The proposal repeated two equal groups / 2 × 6 = 12 → repeating-pattern prediction with the 3 times table.
2. Layout and acting issues listed under Picture.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y2 statutory (patterns and sequences; counting in steps of 3 from 0), Y2 notes (patterns of shapes),
  Y3 statutory (3 times table facts); CCSS 4.OA.C.5 and 3.OA.D.9 — quoted in context/31. Arithmetic verified: blue at
  every multiple of 3 up to 20 → 3, 6, 9, 12, 15, 18 (6 blue bows); 19 = 18 + 1 → orange; 20 = 18 + 2 → purple;
  21 = 3 × 7 → blue.
- The kite, the squirrel and the launch are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 66 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The winning cover's hook is smaller than the rejected one's (14.4 vs 18.2 px cap height at 160 px).
- The subject differs from the brief's literal proposal (one tail of 20 bows and a 3-colour pattern instead of two
  tails × six bows).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
