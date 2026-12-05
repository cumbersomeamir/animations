# QA — tableverse-30s-english32-01.mp4 ("Escape the Croc!", fractions of a set: ⅓ of 15 = 5; 3 rows of 5 = 15)

File: `videos/tableverse/production/30s/2026-12-05-english-32/tableverse-30s-english32-01.mp4` · checked 2026-12-05
sha256 `e63e3d24182b145ac7ca493ffbf75b62d8a9a8c7cb303e382cb699134749369b` (22 699 303 bytes). Thumbnail:
`tableverse-30s-english32-01-thumbnail.png` (sha256 bf7002e3…c411, 2 326 062 bytes) = frame 0 rendered losslessly
(vs the decoded MP4 frame 0: mean difference 1.9 / 1.7 / 2.2 per RGB channel out of 255, PSNR 37.4 dB — H.264 and
4:2:0 chroma only; `thumbnail_check.txt`).

## Active-work, preservation, duplicate and disk checks
No render, audio, TTS or ASR job was running when the batch started; batch 31 was complete on the remote (0fa713d =
local HEAD, MP4 + thumbnail; work tree clean). No `2026-12-05-english-32` path existed locally or remotely. The
batch-32 commit adds files only under `production/30s/2026-12-05-english-32/` plus context/30 and the progress log;
every earlier batch is unchanged. Disk: 25 GB free; frames stream from the canvas workers into ffmpeg.

## Topic decision (see context/30)
The proposal (three frogs × five stepping stones, 3 × 5 = 15) repeats batch 23's payoff 3 × 5 = 15, the "three groups
of five stepping stones" brief that batch 29 already replaced, and feedback-01's equal groups. A materially different
verified angle was used: fractions of a set through fair sharing (England NC Y2 statutory "recognise, find, name and
write fractions 1/3 … of a … set of objects", notes "connect unit fractions to equal sharing"; Y3 "fractions of a
discrete set of objects"; CCSS 3.OA.A.2 "the number of objects in each share"). 15 stones in one heap are dealt one at
a time to 3 frogs (five rounds) → 3 equal shares of 5 → each share is one third, ⅓ of 15 = 5 → each frog lays its share
as one row of the path → 3 rows of 5, 3 × 5 = 15. No earlier episode taught fractions or the sharing model; it differs
from batch 31 (primes, beach) in core question, setting and mechanism.

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: a scared frog clutching a stone, the croc's jaws wide open right behind it — "ESCAPE THE CROC!" | wide: island, three frogs, the heap, the croc's eyes peeking from the water — "CROC ALERT!" |
| hook size | 156 px type, cap height 110 px = 16.3 px at 160 px wide | 140 px type, 14.7 px at 160 px wide |
| hook length | 3 words | 2 words |
| focal point / tension | one: the open jaws aimed at the frog; 9.4 % of the frame | croc = two specks, 0.9 % of the frame; calm scene |
| separation (subject vs a 24 px ring) | luma 137 vs 159 (Δ 22/255); colour purple [151,129,181] vs teal [87,177,188], ΔE76 44.9; white teeth/eye, dark-pink mouth | Δ 5/255, ΔE76 14.2 |
| text contrast | deep #160A64 on #FFFDF8 16.4:1; purple #911FF9 5.5:1 | same |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers (english-28…31); A's hook, the purple jaws on teal water and the frog read at that size; B's croc
  disappears. A is the only cover exported. A's brightness contrast is modest (Δ 22); its separation comes from hue
  (purple on teal) and the white/dark-pink mouth detail — noted honestly as the weakest measure of the cover.
- Cover framing tightened before the final render (camera centre 360,1040 → 345,1068) so the jaws and the frog sit
  higher and the croc's head is not cropped at the left edge.
- Truthful and paid off immediately: the thumbnail is the film's own frame 0; the jaws snap shut on "croc" (f16), the
  frog leaps clear with its stone (f13–31), the croc sinks to its eyes and the pull-back (f30–54) shows the island,
  the heap and the home log across the river.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, tagged bt709 (matrix now matches, see below) | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.9 LUFS integrated, LRA 2.8 LU, true peak −2.2 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.2 LUFS, SFX −26.7 LUFS, music −28.5 LUFS; VO RMS 13.4–19.4 dB above the music inside every spoken line (original synthesised score, ducked −11 dB under speech; music silent for the crunch 22.15–23.15 s: −35 dBFS residual tail) | pass |
| colour | thumbnail = film frame 0 | first encode: systematic shift (PSNR 30.8 dB; decoded frame darker by ~5/255 in R and G) because swscale converted RGB→YUV with BT.601 while the stream was tagged bt709 (decoding that file as BT.601 gave 37.8 dB). Fixed in `src/render.mjs` (`-vf scale=out_color_matrix=bt709:out_range=tv`) and re-encoded: 37.4 dB, offsets ≤ 1.4/255 | pass (fixed) |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
All 11 planned cuts are hard changes on the 18-frame beat grid (frame-difference ratio vs the local median): f54 18.1×,
f144 77.5×, f216 16.3×, f288 55.0×, f378 51.9×, f450 34.1×, f504 40.4×, f594 33.6×, f666 7.3×, f720 32.9×, f810 25.9×
(start of the page turn). f666 has the lowest ratio because it lands inside the lunge/bite motion (high local median);
it still registers as a cut. The other large frame-to-frame changes are planned motion, not cuts: the snap, leap and
pull-back (f33–50), the follow move up the path while the frogs hop (f609–655), the crunch burst and camera jolt
(f669–676) and the page turn (f820–829). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement; two lines were reworded after mishearings ("Hop, hop, hop!" → "is a
  pop-hop" → "Jump! Jump! Jump! Home!"; "Crunch! Ouch!" → "Crunch out" → "Crunch! Ouch, my teeth!") and re-checked
  alone, on the isolated VO stem and in the mix.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Escape the croc. Build a
  path home with 15 stones. Share them fairly between three frogs. One, two, three, four, five. Three equal shares,
  five each. Each share is one third. One third of 15 is five. Three rows of five. Three times five is 15. Jump, jump,
  jump home. Crunch, ouch, my teeth. Stones are not snacks croc. Play and learn tables with table verse." → matches the
  script word for word, English only, no hallucinated words.
- Per-clip ASR (all 15 clips alone), the delivered MP4 and the isolated VO stem: every clip matches its line (v09 alone
  spells "Croc" as "crock", the same word by sound; digits vs words is transcriber formatting).
- Alignment table (asr_words.txt): every clip's first word within −0.13…+0.21 s of its planned start; the CTA row starts
  at "and" because Whisper times "Play" at 27.46 s, before its window — the VO stem shows the CTA starting at 27.96 s
  (first-word-after-a-long-pause timestamp drift; the whole-file transcript contains "Play").
- VO stem digitally silent in all 16 narration-free gaps (vo_stem_gaps.txt). No clip overlaps; last word ends 29.93 s.
- Sync (frames from timeline.mjs, word times from the clip timings): jaws snap on "croc" (f16); door glows on "home"
  (f54); heap tag on "fifteen" (f64); frogs wave on "three frogs" (f134); each dealing round lands on its count word
  (c1–c5 at f179/197/215/233/251, rounds f180/198/216/234/252); sparkle on "five each" (f323); ⅓ tags on "one third"
  (f364); the sign stands on "One third of fifteen" (f386) and glows on "five" (f423); rows glow on "Three rows" (f508);
  the sign flips on "three times" (f538–550; "three times" at f542); ding on "fifteen" (f574); the frogs take off as
  "Jump!" starts (f596/603/614); the bite (f668) just before "Crunch!" (f671); the frogs laugh on "Stones are not
  snacks" (f724).
- Captions: one at a time, ≤ 2 lines, boxes inside x 208–792, y 294–450 (upper safe band); the dealing count grows in
  place (1 → 1, 2 → … → 1, 2, 3, 4, 5!); the frame-0 headline folds away (f26–40) before the first caption (f42). Other
  text: the heap tag 15, count tags 1–5, the ⅓ tags, the 5 tags on the rows and the sign ⅓ of 15 = 5 / 3 × 5 = 15 only.

## Picture (evidence: contact_sheet.png; frames/ — 60 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot (the threat / the task / dealing 1–2 / dealing 3–5 / equal shares and ⅓ / the sign / the
  throw / rows and 3 × 5 / the crossing and lunge / the crunch / the laugh / CTA).
- Mechanism correctness, checked on frames: the heap holds 15 stones (rows 5-4-3-2-1); each round moves exactly one
  stone to each frog's pile (tags 1 … 5) and the heap is empty after round 5; the three piles hold 5 each; the sign
  reads ⅓ of 15 = 5; each frog's 5 stones land as one row in its colour (violet, orange, cyan dots); 3 rows × 5 stones
  on screen; the sign then reads 3 × 5 = 15; the frogs hop all 15 stones (the route winds row to row).
- Depth and movement: blurred bakery room → bunting → hinge bar → jungle-river page (sky, sun, leaf layers, waterfall,
  far bank) → the log, island, stones, frogs and croc (depth-sorted) → blurred cattails and lily pad; flowing water
  dashes, the snap and leap, the deal flights, pile glow, plops and ripples, hops, the lunge, crunch burst and tooth
  chips, dizzy stars, sinking bubbles.
- Readability at full resolution: hook 156 px, captions 54 px (screen space); count/⅓/5 tags and the sign in book space
  enlarged 1.08–1.84× by the camera; frogs ≈ 155 px tall (eyes to feet) in the first dealing shot (zoom 1.5), larger in the closer shots.
- Fixed from contact sheets before the final render: the croc's open mouth read as a flat wedge (rounded throat,
  tongue, more lower jaw, tilt, foam collar); the frogs were small (scale 0.55); the sign collided with the crossing
  caption (now folds away at f594–604); the lunge shot cropped the croc's eyes (camera end moved right, croc moved
  25 px left); the crunch close-up hid the croc's eyes and cut the frogs (reframed); the crunch lacked an impact
  (starburst, tooth chips, squeezed "ouch" eyes added); the dealing shots showed too much floor page (camera raised).

## Issues found and fixed before delivery
1. The proposal repeated 3 × 5 = 15 / three groups of five → fair sharing and fractions of a set, ending in 3 × 5 = 15.
2. Two ASR mishearings → reworded lines, each re-checked.
3. Colour-matrix mismatch in the encoder (BT.601 pixels tagged bt709) → fixed in src/render.mjs, film re-encoded.
4. Layout and acting issues listed under Picture.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y2 statutory (fractions 1/3 … of a set of objects; 2, 5 and 10 multiplication facts), Y2 notes
  (unit fractions connected to equal sharing), Y3 statutory (fractions of a discrete set of objects) and notes (unit
  fractions as operators and division); CCSS 3.OA.A.2 — quoted in context/30. Arithmetic verified: 5 rounds × 3 frogs
  = 15; 15 ÷ 3 = 5; ⅓ of 15 = 5; 3 × 5 = 15 with the same 15 stones.
- The frogs, the croc and the stone bite are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 60 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The cover's luma separation (Δ 22) is lower than batch 31's (Δ 35); the subject is carried by hue and size.
- The subject differs from the brief's literal proposal (it adds fair sharing and ⅓ before 3 × 5 = 15).
- Earlier episodes' MP4s were encoded with the same BT.601-pixels / bt709-tag mismatch (checked on english-31: its frame 0
  matches its thumbnail at 34.0 dB decoded as tagged, 37.2 dB decoded as BT.601); they were not re-encoded (outputs
  preserved as delivered).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
