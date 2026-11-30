# QA — tableverse-30s-english27-01.mp4 ("Can We Reach Pip?", 3 times as far, 3 times as many lanterns: 3 × 7 = 21)

File: `videos/tableverse/production/30s/2026-11-30-english-27/tableverse-30s-english27-01.mp4` · checked 2026-11-30
sha256 `f4c84183cd2e18837e5f2869bcc0f93693c392248e30c2db4c57edf2e6c5d1aa`. Thumbnail:
`tableverse-30s-english27-01-thumbnail.png` (sha256 d083e212…f1fecf) = frame 0 rendered losslessly (vs the decoded MP4
frame 0: mean difference 1.4 / 4.0 / 2.7 per RGB channel out of 255, PSNR 35.7 dB — H.264 compression only;
`thumbnail_check.txt`).

## Batch-26 status, preservation, duplicate and disk checks
Batch 26 was already complete on the remote (ccef369: `tableverse-30s-english26-01.mp4` + thumbnail; work tree clean),
so there was nothing to finish. No `2026-11-30-english-27` path existed locally or remotely. The batch-27 commit adds
files only under `production/30s/2026-11-30-english-27/` plus context/25 and the progress log; batches 25 and 26 are
unchanged. Disk: 27 GB free at start and end; frames stream from the canvas workers straight into ffmpeg (no large
intermediates).

## Topic decision (see context/25)
The proposal (4 caves × 3 lanterns, 4 × 3 = 12) is feedback-01's four groups of three. A substantially different
question was chosen: multiplicative comparison — Pip is 3 times as far down as one 7-lantern chain reaches, so the line
needs 3 times as many lanterns: 3 × 7 = 21 (CCSS 4.OA.A.1–2, Table 2 "Compare"; England NC Y3–4 scaling). Different
core question, setting and mechanism from batch 26 (combinations of hats and scarves in a penguin theatre).

## Technical (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.7 LUFS integrated, LRA 5.6 LU, true peak −2.3 dBTP | pass |
| stem balance | soundtrack below a clear voice | stems as mixed: VO −16.6 LUFS, SFX −29.4 LUFS, music −28.4 LUFS (original synthesised score, ducked −11 dB under speech) | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py`)
Mean absolute luma difference between consecutive frames of the delivered MP4 at every planned cut, vs the median of the
20 surrounding frames:

| cut | beat grid | difference | local median | ratio |
|---|---|---|---|---|
| f54 | yes | 46.1 | 0.83 | 56× |
| f90 | yes | 80.3 | 0.48 | 167× |
| f198 | yes | 55.7 | 0.33 | 169× |
| f270 | yes | 29.8 | 0.67 | 45× |
| f414 | yes | 31.4 | 0.74 | 42× |
| f540 | yes | 46.8 | 0.37 | 127× |
| f576 | yes | 24.2 | 0.06 | 423× |
| f666 | yes | 55.2 | 0.49 | 112× |
| f810 | yes | 27.1 | 0.29 | 93× (start of the page turn) |

All nine planned cuts are hard changes on beat-grid frames. The only other large frame-to-frame changes are the planned
tracking shot up the rescue line (f606–631, the camera following Pip's climb) and the page turn itself (f820–826); there
are no unplanned jump cuts. Fixed during QA: shots 4 and 5 first had identical framing, so the planned cut at f270 was
invisible (an ffmpeg scene-detection pass found no change there); shot 5 now frames the rescue line closer.

## First frame
Frame 0 is the finished hook image: the cave cut-away with the worried bat family under the rim, the first ledge and
Pip far below on the bottom ledge; headline "PIP IS STUCK!" (3 words) — no logo, fade, black or empty setup. Hook audio
from 0.07 s; the problem is set by 8.4 s, solved 10.8–17.9 s and resolved with the rescue at 19.1–23.7 s.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every clip was checked alone before placement: all 12 heard as written (after the two rewordings below).
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Oh no, our pip is stuck way
  down there. Our lantern chain has seven lanterns, but it only reaches the first ledge. Pip is three times as far down.
  So we need three chains of seven, seven, 14, 21, three times as many lanterns, three times seven is 21. Grab on pip,
  up you come. Hooray, you are safe, Pip. Play and learn tables with Tableverse." → matches the script, English only,
  no hallucinated words.
- Window ASR on nine cuts from the MP4 (hook, chain, three times, need, counts, payoff, grab, hooray, CTA): every
  window matches the script.
- Fixed before delivery: "Oh no! Pip is stuck…" was transcribed in its window as "Pippa's stuck" → "Oh no! Our Pip is
  stuck…"; "Hooray! Pip is safe!" was heard as "Pippa safe" → "Hooray! You are safe, Pip!" (both heard correctly alone
  and in the mix).
- VO stem digitally silent in all 13 narration-free gaps (vo_stem_gaps.txt, 2 ms excluded at each clip edge). No clip
  overlaps; last word ends 29.93 s.
- Sync: lanterns light as they emerge while "seven lanterns" is said; the chain stops on "reaches"; the span copies drop
  on "three times as far down"; each chain clips on its count (f324, f360, f396, beat grid); the comparison glows on
  "three times as many lanterns"; the sign on "three times seven"; Pip grabs on "Grab on, Pip!" and climbs on "Up you
  come!".
- Captions: one at a time, ≤ 2 lines, boxes inside x 156–844, y 294–450 (upper safe band); the frame-0 headline folds
  away before the first caption; the growing count captions update in place. Other text: the 3 × 7 = 21 sign and the
  span tags 1–3 only.

## Picture (evidence: contact_sheet.png; frames/ — 59 cut, beat and transition frames, 540×960 JPG; extra stills)
- One visual idea per shot (problem / Pip / one chain / three times as far / three chains / comparison / grab / climb /
  hooray / CTA).
- Mechanism correctness, checked on frames: the test chain has 7 lanterns and ends level with the first ledge; the two
  copies have the same length and the third ends at Pip's ledge; each rescue chain has 7 lanterns; after the third clip
  the line has 21 lanterns and its bottom ring is at Pip's ledge; the comparison shows 1 chain (orange bracket) beside 3
  chains (cyan brackets); every lantern is identical (counted objects stay identical and visible).
- Depth and movement: blurred bakery room → bunting → cave page (rim, walls, ledges, crystals) → chains and bats →
  blurred stalagmites; chains feed down and swing as they are flown in; wing beats on split pins; the camera tracks up
  the line with Pip.
- Safe areas (by coordinates): in the wide shots the chains span screen y ≈ 546–1397 and Pip sits at y ≈ 1355; in the
  rescue-line shot the line ends at y ≈ 1447; captions stay above (≤ 450). Nothing vital at the right edge or bottom
  (stalagmites and the baker are decoration; the baker folds flat in close shots).
- Readability at full resolution: headline 84 px, captions 54 px, sign 66 px; lanterns ≈ 27 × 34 px world (≈ 28–33 px on
  screen in wide shots, ≈ 50 px in close shots).

## Issues found and fixed before delivery
1. The proposal repeated four groups of three (feedback-01) → multiplicative comparison (documented above).
2. First layout: bats and Pip too small, and Pip's close-up showed mostly the floor page → shorter spans (Pip's ledge
   raised), bigger bats, bakery floor props left out, span tags moved off the chain.
3. The sign stayed up into the rescue close-up (cut off at the frame edge) → it folds away before the cut at f540.
4. "Pip is stuck" / "Pip is safe" run together in transcription → reworded (see Narration).
5. Shots 4 and 5 had identical framing (invisible cut at f270) → distinct closer framing for shot 5.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: CCSS 4.OA.A.1 and 4.OA.A.2, Table 2 "Compare"; England NC Y3 statutory scaling problems and notes ("four times
  as high, eight times as long") — quoted in context/25. Arithmetic verified: 3 × 7 = 21 = 7 + 7 + 7.
- Multiplication is shown as equal parts (3 equal chains of 7), per the durable rules; the comparison language is
  "3 times as far / 3 times as many".
- Bats, cave and rescue are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 59 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- The subject differs from the brief's proposal (multiplicative comparison instead of the covered four groups of three).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
