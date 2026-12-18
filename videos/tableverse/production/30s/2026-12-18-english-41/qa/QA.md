# QA — tableverse-30s-english41-01 ("Not Ivy, IV!", batch 2026-12-18, english-41)

Final file: `videos/tableverse/production/30s/2026-12-18-english-41/tableverse-30s-english41-01.mp4` (sha256
76f3a83042281e69b90b6f9f513a4f97489b9abbd6bfff7803b19e7d9a1f61de, 20 121 125 bytes). Thumbnail:
`tableverse-30s-english41-01-thumbnail.png` (sha256 b60e80e6…17bb, 2 263 599 bytes) = frame 0 rendered losslessly,
byte-identical to the candidate-A still that was compared (`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR
37.2 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 40 complete on the remote (d13d7d1 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-18-english-41` path on the remote. Every check below was run on the final file after the last render and mux.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - a moonlit station; the night train has no lights; the red raccoon scratches his head at the "IV" plaque
  - ivy gag: a light bulb, "Ivy?", a scamper to the planter, a tug, an armful of ivy tossed at the carriage — a puff of
    leaves, ivy out of every window, an ivy crown he wears for the rest of the film; the teal raccoon giggles
  - six gag: in the teal raccoon's thought bubble I V swaps to V I — "Six?" — six lanterns onto four hooks, the rail
    sags and snaps, the lanterns tumble, one bonks him (dizzy stars) — "Oops! Too many!"
  - the proof card's I hops in and kicks a lantern away; the dizzy raccoon catches it and hugs it
  - three raccoons toss their lanterns up, the windows glow, "All aboard!", three hops into the carriages, three
    waving faces at the windows, a whistle and steam, the train rolls away under the payoff; confetti stars
- On screen from the brief: three raccoons each load four lanterns onto a night train before it leaves — three groups
  of four are visible: each raccoon tosses four lanterns onto the four hooks of its own carriage (lanterns in that
  raccoon's colour), each set lights up, the carriage's windows glow and a "4" badge pops over it (f554, f574, f594);
  the train then leaves with three lit groups of four ("3 raccoons hang / 4 lanterns each!"). The maths was replaced
  because 3 groups of 4 = 12 repeats delivered material (feedback-01 "Four Groups of Three", 3 groups of 4; batch 22's
  3 × 4 = 12; the equal-groups proposal was replaced in batches 17/22/24/25/27/31/35/37/38/39/40). The new topic is
  reading Roman numerals: V is five; an I before the V takes one away (IV = 4), after it adds one (VI = 6). History
  table and decision: context/39.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). Batch-22 rule kept: at most
  the frame-0 headline + the current caption; no equation text (the count grows in place; the payoff caption states the
  rule in words).
- Hook (0–1.8 s), visual proof (five lanterns under the V; the I lands to its left and one lantern leaves; 1, 2, 3, 4
  glow with badges; "IV is 4!"), payoff (IV card: four lanterns and an empty slot, "4"; VI card: the sixth lantern pops
  in, "6"), CTA "Play and learn tables with TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: cover_measure.txt, cover_grid160.png, thumbnail_check.txt)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close on the red raccoon scratching his head under his carriage's gold "IV" plaque; the teal raccoon with an unlit lantern — "WHAT'S / IV?" | the whole dark train and the three raccoons holding unlit lanterns — "NO / LIGHTS!" |
| hook length | 2 words, 2 lines | 2 words, 2 lines |
| subject share (pixels that change when the subject is hidden) | 6.6 % | 16.2 % |
| separation (subject vs surround) | ΔE76 29.7, luma Δ 56/255 (pale fur, white muzzle and a gold plaque on a dark plum and navy page) | ΔE76 25.2, luma Δ 44/255 |
| focal point | one big puzzled face + one gold plaque | three small raccoons, a long train; the baker and the floor take the bottom third |
| story fit | the question the film answers ("What's IV?"); the VO's first two lines play over it as the camera pulls back | the problem VO line 1 states |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 px wide and tiled beside the three previous TableVerse covers (english-38…40),
  `cover_grid160.png`. Both hooks read at that size; A is the clearer single subject and differs from the previous
  covers. A is the stronger cover and the only one exported (B is reproducible with `THUMB_CAND=B`).
- "IV" legibility: in the first review stills "IV" in Fredoka kerned into a shape that read as "N" (headline, plaques
  and captions). Every IV / VI is now drawn letter by letter with a 0.13 em gap (`src/craft.mjs`); checked on the 160 px
  grid and on the frames.
- Truthful and paid off at once: the thumbnail is the film's own frame 0 (the film opens on that shot; nothing is staged
  for the cover). "The night train has no lights!" is spoken 0.07–1.51 s; the headline folds away (f40–52) as the camera
  pulls back (f30–54) to the dark train; "Each carriage needs eye vee lanterns." follows at 2.00 s with all three
  plaques in view.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range, 5.2 Mb/s | pass |
| audio | AAC | AAC LC 48 kHz stereo, 193 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.5 LUFS integrated, LRA 2.7 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −17.0 LUFS, SFX −26.7 LUFS, music −27.3 LUFS. VO RMS is 14.7–26.5 dB above the music inside every one of the 18 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | byte-identical to the candidate-A still; vs decoded frame 0 PSNR 37.2 dB | pass |

## Cuts (evidence: cut_check.txt, camera_move_diffs.txt; `qa/cut_check.py … 126,216,306,522,612,666,810 18`)
- All 7 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f126 109.4×, f216 20.3×,
  f306 27.6×, f522 171.3×, f612 34.1×, f666 52.2×, f810 58.6×.
- The other large frame-to-frame changes are planned continuous moves, with smooth ramps and no spike
  (camera_move_diffs.txt): the pull-back from the cover framing (f31–53, rising to ~25 and back as the headline folds
  away), the proof card popping up (f307–313), the two payoff cards popping up (f671–676, f738–742) and the page turn
  (f812–835). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, asr_clip_windows.txt, vo_onsets.txt, vo_stem_gaps.txt, sfx_vo_overlap.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 18 clips was checked alone (asr_windows.txt) and matches its line (numbers come back as digits or
  words; "eye vee" and "Ivy" both come back as "IV" or "Ivy" — the homophone is the joke).
- Machine transcript of the delivered MP4, whole file (no human listening was possible in this session): "The night
  train has no lights. Each carriage needs IV lanterns. IV. Not IV silly. Oops, too many. V is five. I before V, take
  one away. One, two, three, four. IV is four. Three raccoons hang four lanterns each. All aboard. I before V, one less
  four. I after V, one more six. Play and learn tables with Tableverse." → the script, English only, nothing extra in
  the music-only gaps — except "Six?" (v05), which long-form Whisper skips.
- "Six?" check: the same skip happens on the isolated VO stem (asr_windows.txt, vo.wav), so it is not caused by the
  mix; no sound effect overlaps the line (sfx_vo_overlap.txt: 0 one-word-line overlaps); VO is 17.0 dB above the
  music inside it. Cut out of the delivered MP4 with its neighbouring gaps (7.25–9.32 s) and transcribed alone,
  it comes back as "6." at 7.25 s (asr_clip_windows.txt). Every other line also comes back in its own window ("Ivy",
  "Not Ivy Silly", "One", "Two.", "Three.", "Four.", "IV is for." (homophone), "I'll aboard." (heard as such in the window;
  "All aboard." in the whole file)).
- Alignment (asr_words.txt): all 17 transcribed rows start within −0.13…+0.18 s of plan (v05 is the skipped row); in
  the v04 row Whisper
  stamps "Not" at 5.88 s, before the clip, so the row lists "IV silly" ("Not" is in the transcript), and in the v12 row
  "Play" is stamped at 27.42 s, so the row lists "and learn tables …". The VO stem's own energy onsets are on plan for
  every clip: +0.007…+0.034 s after each planned start (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s. The count words sit on an even 17-frame beat (f422, 439, 456, 473), each with its lantern glow and badge.
- Sound effects vs speech (sfx_vo_overlap.txt; every effect's audible span above −30 dB of its own peak against the
  narration spans): none lands on a one-word line ("Ivy?", "Six?"); the count lines carry their own tick + rising
  chime by design (as in the approved english-40 count); the remaining overlaps are soft tails or single quiet
  effects under longer lines (the lantern clinks under v10, ding tails), and every such line is transcribed in full.
- Sync (frames from timeline.mjs): the light bulb f128 with "Ivy?" f130; the puff of leaves f180, "Not ivy, silly!"
  f188; the letters swap f222–230, "Six?" f232; the snap f270 and bonk f276, "Oops! Too many!" f281; "V is five." f310,
  five lanterns f334–350; the I lands f360, "I before V? Take one away!" f368, the kick f388 (just before "take" at
  ~13.06 s); "Eye vee is four!" f492, the 4 badge f504 ("four" at ~16.78 s); "I before V? One less: four!" f674 — the
  fifth lantern floats away f699 ("less" ~23.52 s), the 4 badge f712 ("four" ~23.74 s); "I after V? One more: six!"
  f741 — the sixth lantern pops in f766 ("more" ~25.70 s), the 6 badge f775 ("six" ~25.86 s).
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 208–792, y 294–450 (upper safe band)
  - the count grows in place (1 → 1, 2 → 1, 2, 3 → 1, 2, 3, 4!); IV / VI drawn with the letter gap
  - the frame-0 headline folds away (f40–52) before the first caption (f60)
- Other text: the brass plaques ("IV"), the big letters and number badges on the proof and payoff cards, and the CTA
  card.

## Picture (evidence: contact_sheet.png; frames/ — 62 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: no lights / what's IV / ivy / six / V is five, take one away, 1–4 / three groups of four /
  all aboard / IV vs VI / CTA.
- Mechanism correctness, checked in code and on frames (context/39, "Facts"):
  - the proof card shows exactly five lanterns under the V before the I arrives; the I lands to the LEFT of the V; one
    lantern leaves (a dashed empty slot stays) and four remain, badged 1–4
  - the payoff IV card shows four lanterns and one empty slot (the fifth floats away on "one less"), the VI card six
    lanterns (the sixth pops in on "one more")
  - each carriage gets exactly four lanterns on four hooks; three carriages → three groups of four (shown, not taught)
- Depth and movement: blurred bakery room → bunting → hinge bar → the night page (sky, stars, moon, two hill layers,
  lamp post) → steam → the train → platform → crates, raccoons, lanterns, ivy → cards and confetti → floor props and
  baker. The raccoons scratch heads, shrug, run, tug, toss, hop, wobble dizzily, cheer and wave; the rail sags and snaps;
  the windows and headlamp light; the wheels turn as the train rolls.
- Fixed during review (stills and contact sheets) before the final render:
  - "IV" read as "N" everywhere → letter gap for IV / VI
  - the proof card was too wide for its shot (edges at the frame edge) → narrower card, lanterns centred, camera eased
  - the fifth lantern flew to a raccoon outside the frame → it flies to the bonked teal raccoon, who hugs it
  - the loading scene was a wide shot with tiny lanterns → a closer shot, larger lanterns and a "4" badge over each lit
    carriage
  - the payoff cards (side by side) had tiny lanterns and touched the frame edge; a tiny "far train" appeared while the
    real train was still in view → two stacked full-width cards (IV over VI) with large lanterns, and the real lit
    train rolls away slowly beneath them; the far train was removed
  - the ivy gag read weakly (only a roof garland) → ivy bursts out of every window of that carriage

## Issues found and fixed before delivery
1. The proposal repeated equal groups (3 × 4 = 12). It was replaced by reading Roman numerals (IV and VI); the three
   raccoons, four lanterns each and the night train stay, with the groups visible.
2. Sound effects were first placed on or next to one-word lines (a ding on "Ivy?", scamper taps and clinks against
   "Six?", hops on "All aboard!", a rise on "V is five.", pops on "more"). All were moved into the gaps, shortened or
   removed (the lanterns leaving / arriving in the payoff are silent), and `qa/sfx_vo_overlap.py` was added to check
   it.
3. "Three!" and "Four!" ran together (0.03 s apart) in the first render → the count was re-timed to an even 17-frame
   beat, and "IV is four!" moved 2 frames later. Re-rendered.
4. The picture issues listed under Picture.
After the fixes the film was fully re-rendered and re-muxed, and every check above was run on the final file.

## Content and claims
- Facts (quoted in context/39): England NC Y3 statutory "… using Roman numerals from I to XII"; Y4 statutory "read Roman
  numerals to 100 (I to C) …"; Y5 "read Roman numerals to 1000 (M) …". CCSS has no Roman numerals (cited from the NC
  only). I = 1, V = 5, IV = 4, VI = 6 (standard modern reading); clock faces often show IIII — not claimed otherwise.
- The raccoons, the ivy mix-up and the night train are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 62 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Long-form Whisper drops the one-word "Six?" in both the mix and the clean VO stem; it is recognised in its own window
  of the delivered mix and in the clip. A human listen is still the final word on it.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal three groups of four as the idea taught. That is a deliberate
  repeat-avoidance change (documented in context/39); the raccoons, four lanterns each and the night train are on
  screen and the three groups of four stay visible.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
