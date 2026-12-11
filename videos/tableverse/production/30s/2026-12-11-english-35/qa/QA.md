# QA — tableverse-30s-english35-01 ("Who Can Pay 40?", batch 2026-12-11, english-35)

Final file: `videos/tableverse/production/30s/2026-12-11-english-35/tableverse-30s-english35-01.mp4` (sha256
2cba89117d1974ca243c3d8fd9db9fa8040155e756dcde98d1a4c6938dc4e6f2, 22 540 813 bytes). Thumbnail:
`tableverse-30s-english35-01-thumbnail.png` (sha256 735770de…fa09, 2 426 897 bytes) = frame 0 rendered losslessly
(`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 37.0 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 34 complete on the remote (85b25af = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-11-english-35` path on the remote. Every check below was run on the final file after the last render.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"): three tiny dragon characters with distinct sizes and
  personalities (big smug Moss, acrobatic Sky, tiny underdog Ruby); a smug brag that backfires; BZZT + the machine
  spitting coins back onto Moss's head (twice — Sky backflips out of the way and Moss gets bonked again); a dizzy slide
  and a sad wah-wah; giggles at the "tiniest" coins; the underdog's JACKPOT; a glowstone flight, boarding, a balloon
  lift-off and fireworks.
- The brief's three tiny dragons, the number four for each of them, the glowstone and launching the parade float are
  all on screen. The maths was replaced (repeat check: 3 × 4 = 12 equal groups is covered material — feedback-01 and
  batch 22) by coin value with skip counting: four coins each, but 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40 — see context/33
  for the history table and the decision.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, lamp, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: no
  equation text before the payoff (mid-story equation pills were built, then removed before the final render); the only
  equations are on the payoff card.
- Hook (0–1.8 s), visual proof (three dragons pay on the counts, display + 0–40 fill bar, BZZT at 8 and 20, JACKPOT at
  40), payoff (the glowstone launches the float; the card compares 8, 20 and 40), CTA "Play and learn tables with
  TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | the three dragons hold up their four-coin fans (copper 2s, silver 5s, tiny gold 10s) under the machine — "WHO CAN / PAY 40?" | Moss at the slot, bonked by its own coins, red display 8 — "ONLY 8?!" |
| hook length | 4 words, 2 lines | 2 words, 1 line |
| subject share (pixels that change when the subject is hidden) | 17.9 % — all three characters and all three coin types | 6.1 % — one dragon |
| separation (subject vs a 24 px ring) | ΔE76 24.6 (luma Δ 1/255: the dragons separate by hue — green/blue/red on violet-peach) | ΔE76 15.4 (luma Δ 19/255) |
| story fit | asks the question VO line 1 asks; the whole puzzle in one picture | a mid-story joke that needs the setup first |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers (english-31…34). Both hooks read at that size; A's three big dragons and the coin numbers read, B
  is a smaller single character beside a machine. A is the stronger cover and the only one exported. Measured again on
  the final code (frame 0 with Moss's eyes open; B without the removed pill): the decision did not change.
- Truthful and paid off at once: the thumbnail is the film's own frame 0; the price pulses (f14), "Who can pay forty?"
  is spoken 0.07–1.04 s, the headline folds (f26–40) as the camera pulls back to the machine (f30–54), and all three
  dragons try to pay within the next 20 s.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 tags (english-32 colour-matrix fix carried) | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.1 LUFS integrated, LRA 2.1 LU, true peak −2.3 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −16.9 LUFS, SFX −28.3 LUFS, music −30.1 LUFS; VO RMS 14.9–25.1 dB above the music inside every one of the 24 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 37.0 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
All 9 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f54 17.5×, f126 131.7×,
f216 208.4×, f360 14.3×, f486 13.1×, f540 10.4×, f630 20.6×, f666 35.1×, f702 13.5×; f810 is the start of the page
turn (soft transition, 1.6×), as in earlier episodes. The punch-in for Ruby's count was first at f552 (off the grid) and
was moved to f540 (30 beats). The other large frame-to-frame changes are planned motion, not cuts: the fast pull-back
from the cover framing (f34–51), the BZZT flashes and shakes (f312–314, f456–458), the jackpot flash (f614–623) and the
page turn (f819–829). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 24 clips was checked alone before placement and again for this report (asr_windows.txt): each
  matches its line ("Sky's turn.", "Ruby's coins are the tiniest.", "Play and learn tables with Tableverse.", numbers as
  digits). No wording changes were needed.
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "who can pay 40, three tiny
  dragons need a glowstone for their float. They have four coins each. Easy. Moss has the biggest coins. Two, four, six,
  eight, only eight. Sky's turn. Five, 10, 15, 20, only 20. Ruby's coins are the tiniest. 10, 20, 30, 40. Lift off. Four
  coins each, but not the same money. Count what each coin is worth. Play and learn tables with table verse." → the
  script word for word, English only, no hallucinated words.
- Alignment table (asr_words.txt): 20 of 24 rows start within −0.08…+0.19 s of plan. Four rows show Whisper timestamp
  drift, not misplacement: m8 (+0.24 s), s15 (+0.32 s), r30 (+0.27 s) and v12 (the row starts at "and"; "Play" is in the
  whole-file transcript, stamped before the window). The VO stem's own energy onsets are on plan for every clip:
  0.009–0.035 s after each planned start (vo_onsets.txt).
- No clip overlaps (three count / reaction clips were nudged 1–2 frames — v05 f321, s20 f452, v07 f472, r30 f596 — to
  remove 1-frame tail overlaps); the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last
  word ends 29.93 s.
- Mix around the gags: the buzz is short (0.22 s), the sad wah-wah (0.6 s) sits after "Only eight!" (f343) and before "Sky's
  turn!" (f362); Sky's ricochet bonks under "Only twenty!" are lighter and higher; both lines transcribe cleanly in the
  full mix.
- Sync (frames from timeline.mjs): the count words land on the coin drops (m2–m8 f252/270/288/306, s5–s20 f396/414/432
  (+452), r10–r40 f558/576/(596)/612) with the display stepping on the same frames; BZZT f310 / f454 just after the 4th
  coin; "Only eight!" f321 as the coins hit Moss; "Ruby's coins are the tiniest." f496 → giggles f518; JACKPOT f614 on
  "Forty!" (f612); "Lift off!" f662 = the lift start; the card totals ding f726 inside "…not the same money!"; the coins
  glow f790 on "worth".
- Captions: one at a time, ≤ 2 lines, boxes inside x 159–841, y 294–450 (upper safe band); the counts grow in place
  (2 → 2, 4 → 2, 4, 6 → 2, 4, 6, 8); the frame-0 headline folds away (f26–40) on the same frame the first caption
  appears (f40). Other text: the "40" price, display digits, bar marks 10/20/30/40, "GLOWSTONE", "4" tags, "BZZT!",
  "hee hee!", the payoff card.

## Picture (evidence: contact_sheet.png; frames/ — 70 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot (the question / the goal: glowstone → float / four coins each / Moss pays 8 / Sky pays 20 /
  the tiniest coins / Ruby pays 40 / the glowstone flies / lift-off / the comparison card / CTA).
- Mechanism correctness, checked on frames: each fan holds 4 coins (f0, f150); Moss's display steps 2, 4, 6, 8 (f252–306)
  and the bar fills to 8/40 (f316), then BZZT and red 8 (f326); Sky's display 5, 10, 15, 20 (f396–450) and red 20
  (f468); Ruby's 10, 20, 30, 40 (f558–612) with the bar full at 40 (f616); the display resets to 0 between payers
  (f360, f552); the card rows read 4 coins of 2 → 8, of 5 → 20, of 10 → 40 (f726–809).
- Depth and movement: blurred bakery room → bunting → hinge bar → sunset page (sky, sun, clouds, mountains, tents and
  lights, meadow, road) → machine, float → dragons, coins → blurred grass and flowers. Dragons blink, hop, flap, puff,
  fly, get bonked, slide, backflip, giggle, cheer and wave aboard; the balloon sways and rises.
- Fixed from stills and contact sheets before the final render: dragons too small (scales raised); the slot plate read as
  "1" beside the display (now a brass disc with a horizontal slot and a coin + arrow); bar labels hidden by the tray; the
  display reset during "Only eight!" (it now stays red through the line); BZZT covered the price; Sky overlapped Moss;
  close shots wasted the bottom third (cameras lowered); the card covered the float (lift earlier, card lower); the
  dragons crowded on the deck; the "4" tags covered faces; the payoff shot was too small (close lift-off shot added);
  Ruby was cut off (wider S6a + punch-in); Moss blinked on frame 0 (blink phase moved); the card coins' glow washed the
  silver/gold faces to white on "worth" (the halo now sits behind each coin with a small pop); mid-story equation pills
  broke the batch-22 rule (removed); the count caption covered the GLOWSTONE sign in the punch-in (camera lowered); the
  punch-in cut moved onto the beat (f540).

## Issues found and fixed before delivery
1. The proposal repeated equal groups (3 × 4 = 12) → coin value: four coins each, different money (4 × 2, 4 × 5, 4 × 10).
2. Layout, acting, camera and format issues listed under Picture.
3. Audio: clip tail overlaps removed (1–2-frame nudges), buzz shortened, the wah-wah moved clear of the speech, the
   bonks under "Only twenty!" made lighter.
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y1 statutory (value of coins and notes; counting in multiples of twos, fives and tens), Y2
  (combining amounts, the 2, 5 and 10 times tables); CCSS 2.MD.C.8 (money word problems), 2.NBT.A.2 (skip-counting by
  5s and 10s) — quoted in context/33. Arithmetic verified: 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40; only 40 equals the price.
- The coins are fictional and currency-neutral (no £, $ or ¢). The dragons, the machine and the float are fiction. No
  timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 70 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal "four glowstones each" (the dragons find four coins each; one glowstone
  costs 40) — a deliberate repeat-avoidance change, documented in context/33.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
