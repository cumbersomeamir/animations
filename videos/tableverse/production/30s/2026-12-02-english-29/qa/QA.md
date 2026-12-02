# QA — tableverse-30s-english29-01.mp4 ("Only 7 Guests?", pictogram key: each balloon means 5 guests, 7 × 5 = 35)

File: `videos/tableverse/production/30s/2026-12-02-english-29/tableverse-30s-english29-01.mp4` · checked 2026-12-02
sha256 `d1577a0c14b0ec1d9bc53661e073a0b23e0806cc252dc74986989aea870940f1`. Thumbnail:
`tableverse-30s-english29-01-thumbnail.png` (sha256 56571c6d…ce59c3) = frame 0 rendered losslessly (vs the decoded MP4
frame 0: mean difference 1.6 / 2.1 / 2.3 per RGB channel out of 255, PSNR 36.6 dB — H.264 compression only;
`thumbnail_check.txt`).

## Active-work, preservation, duplicate and disk checks
No render, audio, TTS or ASR job was running when the batch started, so there was nothing to wait for; batch 28 was
complete on the remote (56892c1, MP4 + thumbnail; work tree clean). No `2026-12-02-english-29` path existed locally or
remotely. The batch-29 commit adds files only under `production/30s/2026-12-02-english-29/` plus context/27 and the
progress log; every earlier batch is unchanged. Disk: 26 GB free; frames stream from the canvas workers straight into
ffmpeg.

## Topic decision (see context/27)
The proposal (three raccoons × five stepping stones = 15) repeats batch 23's three groups of five (= 15) and
feedback-01's equal groups. A materially different verified subject was chosen: reading a pictogram key (England NC
Y2–Y3 statistics; CCSS 3.MD.B.3) — 7 balloons, each means 5 guests, 7 × 5 = 35. Different core question, setting and
mechanism from batch 28 (area by tiling in a playroom train set). Fresh truthful thumbnail.

## Thumbnail (evidence: thumbnail_check.txt; the comparison grid was kept out of the repo so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: Rocco + tiny cake, "ONLY 7 GUESTS?" | wide: the chart + small Rocco, "HOW MANY GUESTS?" |
| hook size | 156 px type, cap height 110 px = 16.3 px at 160 px wide | 124 px type, 12.9 px at 160 px wide |
| hook length | 3 words | 3 words |
| dominant subject | Rocco + cake = 13.5 % of the frame | 2.8 % of the frame |
| tonal separation | subject luma 139 vs surround 209 (Δ 69/255, after darkening the fur from Δ 59) | Δ 57/255 |
| text contrast | deep #160A64 on #FFFDF8 16.4:1; purple #911FF9 5.5:1 | same |
- Both were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous TableVerse
  thumbnails; A's words and subject read at that size, B's subject did not. A is the only thumbnail exported.
- Depth: blurred bakery room behind the book, the wall/floor page, Rocco, a blurred balloon in the foreground corner.
  Palette: brand violet/purple/lilac with one orange accent; the subject is the darkest large shape.
- Truthful and paid off: the thumbnail is the film's own frame 0; the same shot pulls back (f0–48) to the chart with 7
  balloons while the narrator says "Rocco baked a cake for seven guests"; the key reveal follows at f96.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −17.1 LUFS integrated, LRA 6.2 LU, true peak −2.2 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −17.4 LUFS, SFX −29.2 LUFS, music −28.8 LUFS (original synthesised score, ducked −11 dB under speech) | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 24`)
All nine planned cuts are hard changes on the 24-frame beat grid (frame-difference ratio vs the local median): f48 34×,
f96 101×, f168 85×, f240 27×, f408 44×, f504 52×, f552 36×, f624 101×, f816 16× (start of the page turn). The other large
frame-to-frame changes are planned motion, not cuts: the opening pull-back from Rocco to the chart (f11–44), the 35
guests' sudden comic stare (f512) and the page turn (f823–837). No unplanned jump cuts. (`cut_check.py` now takes the
beat length as an argument; earlier episodes used 18.)

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement: all 15 heard as written.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Rocco baked a cake for
  seven guests, but wait, the key says each balloon means five guests. Pop the balloons and count by fives. Five, ten,
  fifteen, twenty, twenty -five, thirty, thirty -five. Seven balloons times five is thirty -five guests. That tiny cake
  won't do. Roll in the giant cake. Happy birthday Rocco. Play and learn tables with table verse." → matches the script,
  English only, no hallucinated words.
- Window ASR on nine cuts from the MP4 (hook, key, pop, counts, payoff, tiny cake, roll, birthday, CTA): every window
  matches the script.
- VO stem digitally silent in all 16 narration-free gaps (vo_stem_gaps.txt, 2 ms excluded at each clip edge). No clip
  overlaps (the longest count, 22 frames, fits its 24-frame beat); last word ends 29.93 s.
- Sync: the key glows on "the key", its five heads pop in on "five guests"; each balloon pops on its count (f240 +
  24k); the sign drops on "is thirty-five guests"; the stare on "That tiny cake"; the giant cake on "Roll in"; confetti
  on "Happy birthday".
- Captions: one at a time, ≤ 2 lines, boxes inside x 114–886, y 294–450 (upper safe band); the frame-0 headline (y
  300–672) folds away (f30–44) before the first caption; the growing count captions update in place. Other text: the
  7 × 5 = 35 sign and the "=" of the key only.

## Picture (evidence: contact_sheet.png; frames/ — 51 cut, beat and transition frames, 540×960 JPG; extra stills)
- One visual idea per shot (tiny cake / 7 balloons / the key / the plan / the pops / the payoff / the stare / the giant
  cake / the party / CTA).
- Mechanism correctness, checked on frames: 7 identical balloon icons stay on the chart (each pops and remains as the
  icon); the key shows 1 balloon = 5 identical heads; each pop adds exactly one column of 5 identical guest heads under
  its balloon; after the 7th pop there are 35 heads in 7 columns of 5; no other raccoon heads are counted on screen
  (Rocco is the chef, not a guest).
- Depth and movement: blurred bakery room → bunting → party-room page (chart, wall, floor) → guests, Rocco, cakes →
  blurred party balloons; pull-back reveal, pops and tumbling guests, the rolling trolley, confetti.
- Safe areas (by coordinates): in the counting shots the chart spans screen y ≈ 480–806 and the guest columns
  (party hats included) ≈ 789–1145, with Rocco's feet at ≈ 1457; the sign sits at ≈ 1213–1325 in the payoff shot; captions stay above (≤ 450).
- Readability at full resolution: hook 156 px, captions 54 px, sign 66 px; guest heads ≈ 56 px wide in wide shots.

## Issues found and fixed before delivery
1. The proposal repeated three groups of five (batch 23, feedback-01) → pictogram key (documented above).
2. Thumbnail candidates compared at phone-grid size → A chosen; Rocco's fur darkened for tonal separation (Δ 59 → 69).
3. The opening pull-back first ended with the chart hidden under the caption band → re-aimed; the end framing differs
   from shot 2 so the cut at f48 is a real cut.
4. The tiny cake's candle covered Rocco's mouth → the plate sits lower; the tail was reshaped into a bushy striped
   tail; the baker moved to the centre of the floor page, clear of Rocco; guest heads enlarged.
5. The counted words are longer than an 18-frame beat → 75 bpm (24-frame beat) for this episode, so counts don't
   overlap and pops/cuts stay on the grid.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y2 statutory pictograms + notes (many-to-one correspondence, ratios 2, 5, 10); Y3 statutory +
  notes (simple scales 2, 5, 10); CCSS 3.MD.B.3 — quoted in context/27. Arithmetic verified: 7 × 5 = 35 =
  5 + 5 + 5 + 5 + 5 + 5 + 5.
- Multiplication is shown as equal groups (7 columns of 5), per the durable rules; the key is stated, not guessed.
- Raccoons and party are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- Thumbnail legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The subject differs from the brief's proposal (pictogram key instead of the covered three groups of five), so the
  suggested "SAVE THE CAKE!" thumbnail was replaced by a fresh truthful one, as the brief allows.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
