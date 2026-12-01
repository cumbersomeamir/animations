# QA — tableverse-30s-english28-01.mp4 ("Stop That Train!", area by tiling: 5 rows of 6 = 5 × 6 = 30 squares)

File: `videos/tableverse/production/30s/2026-12-01-english-28/tableverse-30s-english28-01.mp4` · checked 2026-12-01
sha256 `9bccfaf9bf66343988e833d23eb5a30ecfb9cd084d7eb50d820ef1f59127fa0e`. Thumbnail:
`tableverse-30s-english28-01-thumbnail.png` (sha256 af8a225e…142195) = frame 0 rendered losslessly (vs the decoded MP4
frame 0: mean difference 1.7 / 2.6 / 2.9 per RGB channel out of 255, PSNR 34.6 dB — H.264 compression only;
`thumbnail_check.txt`).

## Active-render, preservation, duplicate and disk checks
No render, audio or TTS process was running when the batch started (`ps`), so there was nothing to finish; batch 27
was complete on the remote (8641a8d, MP4 + thumbnail; work tree clean). No `2026-12-01-english-28` path existed locally
or remotely. The batch-28 commit adds files only under `production/30s/2026-12-01-english-28/` plus context/26 and the
progress log; every earlier batch is unchanged. Disk: 27 GB free at start and end; frames stream from the canvas workers
straight into ffmpeg (no large intermediates).

## Topic decision (see context/26)
The proposal (six cars × two glowworms = 12) repeats equal groups to 12 (feedback-01, batch 22) and groups of two
(batch 18). A substantially different verified topic was chosen: area by tiling (CCSS 3.MD.C.5–7; England NC Y4–5) — a
frame 6 squares long and 5 rows tall holds 5 × 6 = 30 square cushions, its area. Different core question, setting and
mechanism from batch 27 (multiplicative comparison with lantern chains in a bat cave).

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −17.1 LUFS integrated, LRA 5.5 LU, true peak −2.5 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.0 LUFS, SFX −28.3 LUFS, music −28.0 LUFS (original synthesised score, ducked −11 dB under speech) | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py`)
Mean absolute luma difference between consecutive frames of the delivered MP4 at every planned cut vs the median of the
20 surrounding frames: f54 38×, f108 54×, f216 25×, f324 32×, f414 86×, f576 17×, f612 120×, f666 62×, f810 53× (start of
the page turn) — all nine planned cuts are hard changes on beat-grid frames. The only other large frame-to-frame changes
are the planned camera shake and burst on the bonk (f648–655) and the page turn (f819–826); no unplanned jump cuts.

## First frame
Frame 0 is the finished hook image: the runaway toy train leaving the tunnel with the robot driver waving its arms,
and the empty crash frame below; headline "STOP THAT TRAIN!" (3 words) — no logo, fade, black or empty setup. Hook audio
from 0.07 s; the question is asked by 6.4 s, answered by 13.9 s, explained 14.1–19.0 s, resolved with the bonk at 21.6 s.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement: all 14 heard as written (after the rewording below).
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Stop that train. Its
  brakes are broken. Quick, build a cushion wall in this frame. How many square cushions will fill it? One row fits six.
  The frame is five rows tall. Six, twelve, eighteen, twenty -four, thirty. Five rows of six. Five times six is thirty.
  The wall's area is thirty squares. Bonk saved by the cushions. Play and learn tables with table verse." → matches the
  script, English only, no hallucinated words.
- Window ASR on ten cuts from the MP4 (hook, quick, how many, one row, five rows tall, counts, payoff, area, bonk, CTA):
  every window matches the script.
- Fixed before delivery: "Boing! Saved!" was heard as "Buying saved" (alone and with "Boing boing!") → "Bonk! Saved by
  the cushions!" (heard correctly alone and in the mix).
- VO stem digitally silent in all 15 narration-free gaps (vo_stem_gaps.txt, 2 ms excluded at each clip edge). No clip
  overlaps; last word ends 29.93 s. "Thirty!" starts 4 frames after its beat because "Twenty-four!" runs 22 frames.
- Sync: the lever snaps on "brakes are broken"; the frame glows on "this frame"; the bottom row lands during "One row
  fits six" with its length tags; the height tags count up on "five rows tall"; each row lands on its count (f324–396,
  beat grid); rows pulse on "five rows of six", the sign on "five times six"; one square glows on "area", then all 30;
  "Bonk!" right after the impact (f648 → VO f654).
- Captions: one at a time, ≤ 2 lines, boxes inside x 142–858, y 294–450 (upper safe band); the frame-0 headline folds
  away before the first caption; the growing count captions update in place. Other text: the 5 × 6 = 30 sign and the
  small length/height tags (1–6, 1–5) only.

## Picture (evidence: contact_sheet.png; frames/ — 55 cut, beat and transition frames, 540×960 JPG; extra stills)
- One visual idea per shot (runaway / brake snaps / the frame and the question / one row and five rows / rows fill /
  area / tipping over / race and bonk / saved / CTA).
- Mechanism correctness, checked on frames: the frame's inside is exactly 6 × 5 cushion squares; every cushion is the
  same size and colour; the bottom row has 6, then rows 2–5 add 6 each (12, 18, 24, 30 on the counts); no gaps or
  overlaps once filled; length tags 1–6 under the bottom row, height tags 1–5 beside the rows; the counted cushions are
  the only cushions on screen (the supply stays inside the box).
- Depth and movement: blurred bakery room → bunting → playroom page (wallpaper, felt hill, two-level track, frame, shelf)
  → train, cushions, mice → blurred toy blocks; cushions fly in arcs and squash on landing; smoke puffs; wheels turn; the
  wall jiggles and the camera shakes on the bonk.
- Safe areas (by coordinates): in the wide shots the filled frame spans screen y ≈ 1002–1380 (tags to ≈ 1405); in the
  medium area shot y ≈ 800–1304 with the sign at ≈ 622–757; captions stay above (≤ 450). In the frame-0 hook the empty
  frame reaches y ≈ 1700 (nothing is counted yet). Nothing vital at the right edge (mice and box are decoration).
- Readability at full resolution: headline 84 px, captions 54 px, sign 66 px, tags 24 px; cushions 72 px world
  (≈ 76 px on screen in wide shots, ≈ 97 px in the area shot, ≈ 112 px in the frame close-up).

## Issues found and fixed before delivery
1. The proposal repeated equal groups to 12 and groups of two → area by tiling (documented above).
2. "Boing! Saved!" heard as "Buying saved" → "Bonk! Saved by the cushions!".
3. Frame 0 showed the train mostly inside the tunnel, small in a wide shot → the train starts further out and the hook is
   a closer two-level shot (train above, empty frame below); the brake-snap shot became a real close-up on the cab, with
   the lever visibly flying off.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: CCSS 3.MD.C.5, 3.MD.C.6, 3.MD.C.7a–b; England NC Y4 statutory "find the area of rectilinear shapes by counting
  squares" + notes "relate area to arrays and multiplication"; Y5 area of rectangles — quoted in context/26. Arithmetic
  verified: 5 × 6 = 30 = 6 + 6 + 6 + 6 + 6.
- Multiplication is shown as equal groups (5 equal rows of 6 squares), per the durable rules; the unit is a square
  cushion (an improvised unit square), no standard units claimed.
- Train, crew and rescue are fiction; the engine has no face (no existing character). No timed quiz, score, pressure or
  learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 55 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- The subject differs from the brief's proposal (area instead of the covered six groups of two).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
