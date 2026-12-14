# QA — tableverse-30s-english38-01 ("Level the Feast!", batch 2026-12-14, english-38)

Final file: `videos/tableverse/production/30s/2026-12-14-english-38/tableverse-30s-english38-01.mp4` (sha256
27612c666eea21eb7598060c6a6a506d232bd994acd56e1b43eff2db17864097, 24 942 632 bytes). Thumbnail:
`tableverse-30s-english38-01-thumbnail.png` (sha256 aa2a1c0b…6a37, 2 493 705 bytes) = frame 0 rendered losslessly
(`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 35.6 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 37 complete on the remote (6463a61 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-14-english-38` path on the remote. Every check below was run on the final file after the last render.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - a lantern feast in a dusk clearing whose table hangs from an oak branch — and tips hard down on one side
  - three hedgehogs with scarves (one with a bow, little Sprout with a leaf hat), worried, giggling, cheering
  - Sprout's fix #1: he jumps up and hangs on the high end — the table swings right over the other way (slide whistle)
    — he lets go and lands on his bottom: "Sprout, you're not a berry!"
  - Sprout's fix #2: he curls into a spiky ball, rolls into the berry bush (it shakes, leaves fly) and rolls back with
    four berries stuck on his spines; he flicks them onto the tray one by one — twang, plop — and the table steps level
  - the payoff: 5 + 3 = 4 + 4 across the balance, the lanterns light one by one, confetti, the feast begins
- On screen from the brief: three hedgehogs, berries, the lantern-festival feast; grouping still solves it — the
  berries sit in groups you can see at a glance (a dice five + three, a square of four, then a second square of four)
  and counting each side is what shows the sides are not the same. The maths was replaced, because 3 hedgehogs × 5
  berries = 15 as equal groups repeats feedback-01's topic (equal groups) and batch 23's and batch 32's fact
  (3 × 5 = 15), and the same equal-groups proposal was replaced in batches 17/22/24/25/27/31/35/37. The new topic is the
  meaning of the equals sign: "=" means "the same on both sides" (5 + 3 = 4 + 4). The history table and the decision
  are in context/36.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: at most
  the frame-0 headline + the current caption; no equation text before the payoff (the counts are in the count captions
  "5, 6, 7, 8" and "4" and the number tags; "5 + 3", "=" and "4 + 4" appear only from f632, after the table is level).
- Hook (0–1.8 s), visual proof (count each side; 8 and 4 tip the balance; each added berry tips it a step closer to
  level; 8 and 8 balance), payoff (5 + 3 = 4 + 4 across the balance: "Equals means the same on both sides."), CTA "Play
  and learn tables with TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | the feast table tipped hard down on the left — a steep deep-violet diagonal, the heavy tray of red berries low, the light one high — the worried hedgehogs below — "IT'S / TIPPING!" | Sprout hanging from the high right end of the table — "HANG ON, / SPROUT!" |
| hook length | 2 words, 2 lines | 3 words, 2 lines |
| subject share (pixels that change when the subject is hidden) | 8.4 % — one big diagonal | 7.9 % — the table + a small hedgehog at the page edge |
| separation (subject vs a 24 px ring) | ΔE76 26.4, luma Δ 44/255 (a deep-violet table on a peach sky) | ΔE76 19.0, luma Δ 28/255 |
| story fit | the problem VO line 1 states; paid off at once | Sprout's ride (f162+); needs the setup first, and as frame 0 it would freeze a mid-story state under VO line 1 |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- First measurement with a cream tablecloth: A ΔE76 9.6 (luma Δ 1/255), B 11.8 — the table melted into the sunset. The
  cloth was recoloured deep violet with yellow dots (brand violet) and the cover framing tightened before the choice.
- Both candidates were scaled to 160 px wide and tiled beside the four previous TableVerse covers (english-34…37). Both
  hooks read at that size. A's violet diagonal with its low, heavy tray is one clear problem shape; B's Sprout is small
  and pinned to the right edge of the page. A is the stronger cover and the only one exported (measured on the final
  code).
- Truthful and paid off at once: the thumbnail is the film's own frame 0.
  - "Oh no! The feast table is tipping!" is spoken 0.07–1.94 s while the tipped table bobs on its ropes
    (−22° at frame 0, −13° at f20, settling at −16°).
  - The headline folds away (f26–40) as the camera pulls back to the whole clearing (f30–54).
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range (english-32 colour-matrix fix carried), 6.4 Mb/s | pass |
| audio | AAC | AAC LC 48 kHz stereo, 192 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.7 LUFS integrated, LRA 3.1 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −16.8 LUFS, SFX −27.8 LUFS, music −27.4 LUFS. VO RMS is 14.9–24.0 dB above the music inside every one of the 15 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 35.6 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 54,144,252,360,414,504,594,684,810 18`)
- All 8 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f144 157.4×, f252 30.3×,
  f360 108.6×, f414 137.5×, f504 82.0×, f594 28.8×, f684 33.4×, f810 12.3×.
- f810 is a cut to the full page on the beat, and the page turn to the CTA starts on the same frame (f810–834).
- f54 is not a cut (0.7×): the pull-back from the cover framing runs continuously from f30 and settles into the full-page
  shot at f54.
- The only other large frame-to-frame changes are planned motion, not cuts: the fast pull-back (f33–52) and the page
  turn (f818–829). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 15 clips was checked alone (asr_windows.txt), and each matches its line word for word (numbers come
  back as digits or words).
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Oh no, the feast table is
  tipping. Three hedgehogs brought berries for the lantern feast. Sprout you're not a berry. Count each side. Five,
  six, seven, eight, four. Eight and four are not the same. Sprout needs four more berries. Four and four make eight.
  Level five plus three is the same as four plus four. Equals means the same on both sides. Play and learn tables with
  table verse." → the script word for word, English only, nothing extra in the music-only gaps. The VO stem alone gives
  the same words.
- Alignment table (asr_words.txt): 12 of 15 rows start within −0.13…+0.15 s of plan. Three rows show Whisper timestamp
  drift, not misplacement: c4 (+0.21 s), v07 (−0.27 s) and v08 (+0.22 s). In the v10 row Whisper stamps "Play" at
  27.46 s in the full mix, before the clip starts, so the row lists "and learn tables …"; "Play" is in the transcript
  (the VO stem alone stamps it at 27.94 s). The VO stem's own energy onsets are on plan for every clip: +0.013…+0.034 s
  after each planned start (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s.
- Sync (frames from timeline.mjs):
  - "Oh no! The feast table is tipping!" f2 while the tipped table bobs
  - Sprout grabs the high end f162, lets go f198, lands f212; "Sprout, you're not a berry!" f218
  - the count words land on the glows: "Five!" f288 (the dice five lights at once), "Six!" f306, "Seven!" f324,
    "Eight!" f342; "Four!" f362 (the square lights at once)
  - "Eight and four are not the same!" f418 with the shaking 4 tag and the wah-wah (f440–462)
  - the four flicks land f554, 560, 566, 572 (tag 5, 6, 7, 8; the table steps level); "Four and four make eight." f580
  - "five plus three" 20.82–21.56 s (f625–647) → the "5 + 3" tag f632; "the same" 22.36–22.48 s → the "=" f672; "four
    plus four" 22.82–23.22 s (f685–697) → the "4 + 4" tag f686
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 119–881, y 294–450 (upper safe band)
  - the counts grow in place (5 → 5, 6 → 5, 6, 7 → 5, 6, 7, 8), then "4"
  - the frame-0 headline folds away (f26–40) before the first caption (f64)
- Other text: the number tags above the trays (8 and 4 from f346/f366; the right one counts 5, 6, 7, 8 as the berries
  land), the payoff tags 5 + 3 and 4 + 4 with the "=" (f632–812) and the CTA card.

## Picture (evidence: contact_sheet.png; frames/ — 60 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: it's tipping / the feast and the berries / Sprout's ride / count the left / count the
  right / not the same — off to the bush / four more, step by step to level / level: 5 + 3 = 4 + 4 / the feast / CTA.
- Mechanism correctness, checked on frames and in code (context/36, "Facts"):
  - left tray 5 + 3 = 8 berries, right tray 4, then 4 + 4 = 8; all berries identical; both trays 290 px from the pivot
  - target tilt = 4° per berry of difference (heavier side down): 8 vs 4 → 16° (f414–546, settled), then 12°, 8°, 4°
    after each flick (settled to within 0.002° of −16° over f414–545); 8 vs 8 → level: the target is 0 from f572 and the
    swing stays within ±1.4° from f594 and ±0.6° from f620, before the "5 + 3" tag (f632)
  - while Sprout hangs on (f162–198) the table swings over the other way (up to +33°), then back when he lets go
  - the tags match the trays at every step (8 / 4 → 5, 6, 7, 8); the payoff reads 5 + 3 = 4 + 4 only once level
- Depth and movement:
  - layers, back to front: the blurred bakery room → bunting → hinge bar → the clearing page (sky, stars, hills,
    meadow, trees) → the oak branch with lanterns → mice → the hanging table → the berry bush → the hedgehogs → the
    flying berries and tags → confetti → the floor props and baker
  - the table swings and settles; the lanterns sway; Sprout jumps, hangs, falls, rolls, flicks and hops; the hedgehogs
    worry, giggle, point and cheer; the mice raise their lanterns; confetti
- Fixed during review (geometry checks in code, then stills and contact sheets) before the final render:
  - Sprout's paws did not reach the plank when hanging (arms can now stretch, and he hangs from his paws)
  - Sprout landed at a different place from where he later curled up (one sitting position)
  - Bramble and Hazel stood nose to nose (both now face the table)
  - the cream tablecloth melted into the sunset (deep-violet cloth; cover separation ΔE76 9.6 → 26.4)
  - the cover framing cropped the heavy tray (tighter, higher framing; a steeper starting tilt, −22°)
  - the flick shot cropped the left tray and its tag (wider framing)

## Issues found and fixed before delivery
1. The proposal repeated equal groups 3 × 5 = 15 (feedback-01's model; batches 23 and 32's fact). It was replaced by
   the meaning of the equals sign; the three hedgehogs, the berries and the lantern feast stay.
2. The small hedgehog was first named "Pip"; the machine transcript heard "Pipped" / "Pips" in every take, so he was
   renamed Sprout and the affected clips were re-synthesised and re-checked.
3. The picture issues listed under Picture.
After the fixes the film was fully re-rendered, and every check above was run on the final file. (A last code cleanup
removed a no-op block and corrected comments and the S1 scene name; frames 440, 650, 700 and the thumbnail re-render
byte-identical, and the regenerated timeline.json differs from the one the audio was built from only in that scene
name.)

## Content and claims
- Facts (quoted in context/36):
  - England NC Year 1 statutory: read, write and interpret statements with the equals (=) sign
  - England NC Year 5 statutory: understanding the meaning of the equals sign; non-statutory: the equals sign indicates
    equivalence (13 + 24 = 12 + 25)
  - CCSS 1.OA.D.7: understand the meaning of the equal sign; CCSS Table 1 note: = "always does mean is the same number
    as"
- Arithmetic verified in code and on frames (5 + 3 = 8, 4 + 4 = 8, 8 ≠ 4). The balance is a simple model (tilt
  proportional to the difference), labelled as such in context/36.
- The hedgehogs, the hanging feast table and the berries carried on spines are fiction. No timed quiz, score,
  pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 60 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal "load five berries each" as equal groups. That is a deliberate
  repeat-avoidance change (documented in context/36); the three hedgehogs, berries and lantern feast are on screen.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
