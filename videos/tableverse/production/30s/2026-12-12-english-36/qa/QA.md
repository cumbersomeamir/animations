# QA — tableverse-30s-english36-01 ("The Mirror Path", batch 2026-12-12, english-36)

Final file: `videos/tableverse/production/30s/2026-12-12-english-36/tableverse-30s-english36-01.mp4` (sha256
a8bec522d20b81b471978e9712ec0f3e15e9fb60853c0e5a23192ec2b10eeb1f, 25 315 647 bytes). Thumbnail:
`tableverse-30s-english36-01-thumbnail.png` (sha256 fd9ce045…6299, 2 223 249 bytes) = frame 0 rendered losslessly
(`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 38.9 dB, the difference being H.264 + 4:2:0 chroma only).

Start state: batch 35 complete on the remote (7d443c7 = local HEAD = origin/claude-video/tableverse after a fetch); no
`2026-12-12-english-36` path on the remote. Every check below was run on the final file after the last render.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"):
  - a sniffling lost moth with a tear; five fireflies with distinct colours and scarves (lilac wears glasses) who show
    off their lanterns
  - a hurried toss that builds a crooked path; the moth's zigzag flight and a BONK into a lantern in the middle of the
    path, a tumble and dizzy stars
  - the page itself folding as the test: four buzzing crosses and a single tick
  - the fireflies carrying each stray to its twin spot on the count bells, and lilac's bow (its pair was right all
    along)
  - "A perfect match!", the flight up the mirror path with rows flaring, the banner, fireworks and a dance at the gate
- On screen from the brief: five fireflies, two paper lanterns each, the stranded moth, the moon festival. The maths was
  replaced, because 5 × 2 = 10 as equal groups / counting in twos is covered material (feedback-01, batches 26 (brief),
  30, 34). The new topic is line symmetry: every lantern needs a mirror twin across the middle line, at the same height
  and the same distance from the line, and folding on the line proves it. 5 × 2 = 10 survives only as the payoff tally
  of the pairs. The history table and the decision are in context/34.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play"). The desk lamp was left
  out so that nothing off the page looks like a lantern. Batch-22 rule kept: at most the frame-0 headline + the current
  caption; no equation text before the payoff (the tally is in the count captions and the number tags on the line; the
  only equation is the festival banner 5 × 2 = 10 at f748).
- Hook (0–1.9 s), visual proof (the folds: 4 crosses + 1 tick, then the twin rule, the count to 10, then 5 ticks),
  payoff (the moth flies up the mirror path to the festival; "Five pairs, ten lanterns: a mirror path!"), CTA "Play and
  learn tables with TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | the lost moth on its leaf on the dark path, sad eyes, a tear, drooping antennae — "LOST IN / THE DARK!" | the first fold (f340 state): the page folded on the middle line, four red crosses, one green tick — "DO THEY / MATCH?" |
| hook length | 4 words, 2 lines | 3 words, 2 lines |
| subject share (pixels that change when the subject is hidden) | 9.2 % — one big character | 19.8 % — the folded flap with ten small lanterns |
| separation (subject vs a 24 px ring) | ΔE76 45.4, luma Δ 104/255 (a pale moth on the dark violet path) | ΔE76 13.5, luma Δ 10/255 (a cream flap on a light page) |
| story fit | the emotional problem VO line 1 states; paid off at once | the proof step; needs the setup first, and as frame 0 it would freeze the f340 state under VO line 1 |
| text colours | deep #160A64 + purple #911FF9 on cream #FFFDF8 (16.4:1 / 5.5:1) | same |
- Both candidates were scaled to 160 px wide (area filter) and tiled beside the four previous TableVerse covers
  (english-32…35). Both hooks read at that size. A's moth and its sad face read at once. B's crosses and tick shrink to
  a few pixels and the folded page reads as clutter. A is the stronger cover and the only one exported (measured on the
  final code).
- Noted: english-34's cover was also a night scene ("TOO DARK!"). A differs in character, palette (violet/teal vs
  brown/black) and hook.
- Truthful and paid off at once: the thumbnail is the film's own frame 0.
  - "This little moth is lost in the dark!" is spoken 0.07–1.92 s, with sniffles at f10 and f32.
  - The headline folds away (f26–40) as the camera pulls back to the whole night meadow (f30–54).
  - The fireflies arrive with their lanterns from f30.
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, BT.709 primaries/transfer/matrix, tv range (english-32 colour-matrix fix carried) | pass |
| audio | AAC | AAC 48 kHz stereo, 193 kb/s | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.1 LUFS integrated, LRA 2.5 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −17.3 LUFS, SFX −24.9 LUFS, music −28.3 LUFS. VO RMS is 14.7–24.0 dB above the music inside every one of the 16 spoken clips (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 38.9 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
- All 9 hard cuts are on the 18-frame beat grid (frame-difference ratio vs the local median): f144 40.1×, f198 13.4×,
  f252 18.5×, f360 24.0×, f486 35.7×, f594 26.2×, f684 16.2×, f756 7.1×, f810 18.3×.
- f810 is a cut to the full page on the beat, and the page turn to the CTA starts on the same frame (f810–834).
- f54 is not a cut (0.8×): the pull-back from the cover framing runs continuously from f30 and settles into the full-page
  shot at f54.
- The other large frame-to-frame changes are planned motion, not cuts: the fast pull-back (f36–52), the flap passing
  edge-on in fold 1 and unfold 1 (f312–313, f352–353), and the same in fold 2 and unfold 2 (f624, f664–665). No
  unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, asr_gap_check.txt, vo_onsets.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 16 clips was checked alone (asr_windows.txt), and each matches its line ("Only one pair matches.",
  "Each lantern needs a mirror twin.", "Same height, same distance from the line.", "Play and learn tables with
  Tableverse.").
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "This little moth is lost
  in the dark. Five fireflies bring two lanterns each. Light a path to the moon festival. Whoa, a wobbly path. Fold the
  page on the middle line. Only one pair matches. Each lantern needs a mirror twin. Same height, same distance from the
  line. Two, four, six, eight, 10. Fold again, a perfect match. Five pairs, 10 lanterns, a mirror path. [Five, four.]
  Play and learn tables with table verse." → the script word for word, English only.
- The bracketed "Five, four." is not in the film; it is an ASR hallucination in the 25.3–27.9 s gap (festival music and
  fireworks, no narration). Evidence (asr_gap_check.txt):
  - the VO stem is digitally silent there (vo_stem_gaps.txt)
  - re-transcribing that excerpt of the final MP4 gives nothing with VAD
  - the music and SFX stems alone give only low-confidence non-speech tokens (p ≤ 0.17) and nothing with VAD
- Alignment table (asr_words.txt): 13 of 16 rows start within −0.15…+0.19 s of plan. Three rows show Whisper timestamp
  drift, not misplacement: v04 (−0.25 s), c10 (+0.26 s) and v11 (−0.27 s). The VO stem's own energy onsets are on plan
  for every clip: +0.007…+0.034 s after each planned start (vo_onsets.txt).
- No clip overlaps; the VO stem is digitally silent in every narration-free gap (vo_stem_gaps.txt); the last word ends
  29.93 s.
- Sync (frames from timeline.mjs):
  - "Whoa! A wobbly path!" f214 starts the zigzag; BONK f236 just after "path"
  - "Fold the page…" f262 as yellow draws the line (f284–300); fold 1 f304–322
  - "Only one pair matches!" f326, two frames after the marks (f324)
  - "same height" 14.1–14.7 s on the level line (f428–442); "same distance from the line" on the equal arrows
    (f452–470); "line" on the line pulse (f476)
  - the count words land on the lantern landings: "Two!" f504, "Four!" f522, "Six!" f540, "Eight!" f558 (lilac's bow),
    "Ten!" f576
  - "a perfect match" 21.1 s ≈ f633 on the five ticks (f634–646)
  - "a mirror path" 24.6–25.3 s (f738–758), as the moth reaches the gate; banner f748
- Captions:
  - one at a time, ≤ 2 lines, boxes inside x 195–805, y 294–450 (upper safe band)
  - the counts grow in place (2 → 2, 4 → … → 2, 4, 6, 8, 10!)
  - "Fold again." gains its second line "A perfect match!" on the word (f634)
  - the frame-0 headline folds away (f26–40) before the first caption (f62)
- Other text: the number tags 2–10 on the middle line (f504–608), the banner "5 × 2 = 10" (f748–), the CTA card.

## Picture (evidence: contact_sheet.png; frames/ — 74 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot: lost / the lanterns / the toss / the wobble and BONK / the fold test / the twin rule / the
  count / the second fold / the mirror path / the festival / CTA.
- Mechanism correctness, checked on frames and in code (context/34, "Facts"):
  - after the toss, four strays are off their mirror spots and the lilac pair is already mirrored
  - fold 1 shows four crosses and exactly one tick, on lilac (f330)
  - the twin spot is at the same height as pink's left lantern and the same distance from the line (f400–470)
  - each stray lands on its twin spot (f504–590)
  - fold 2 lands every right-half lantern on its left twin: five ticks (f640)
  - the final pairs sit 326 / 272 / 220 / 177 / 138 px either side of x = 540 at equal heights
- Depth and movement:
  - layers, back to front: the blurred bakery room → bunting → hinge bar → night page (stars, moon, clouds, ridge, tents
    and lights, meadow, path) → the lanterns with ground glow → the moth and fireflies (drawn over the page edge during
    the folds) → the floor props
  - the moth flaps, sniffles, flies, tumbles and dances; the fireflies hover, toss, pull the page, carry, bow and escort;
    the lanterns swing and flare
- Fixed from stills and contact sheets before the final render:
  - the firefly heads were too dark on the night sky
  - the moth's "sad" brows read as angry
  - the path was too pale and wide
  - vertical strip seams on the flap's back (now one mirrored image)
  - fold-helper fireflies hidden by the page clip
  - a tan band at the bottom of two tilt shots (cameras lowered)
  - a lantern-drop jump at the count landings
  - the mint firefly overlapped fold 2
  - lilac's bow covered tag "8"
  - the equal-distance arrows were hidden by the moth
  - the lantern rings flashed all through the festival
  - at the festival the escort formation covered the banner's "2". The fireflies now open into a ring below the banner,
    yellow loops round the moth instead of through it, and the gate shot is pushed in slightly (z 1.72–1.78).

## Issues found and fixed before delivery
1. The proposal repeated equal groups / counting in twos (5 × 2 = 10). It was replaced by line symmetry, proved by
   folding the page; 5 × 2 = 10 is kept only as the tally of the pairs.
2. VO line v06 was first "The lanterns don't match!", which was untrue because one pair already matches. It became "Only
   one pair matches!" before any picture was made.
3. The layout, acting and camera issues listed under Picture.
After the fixes the film was fully re-rendered, and every check above was run on the final file.

## Content and claims
- Facts (quoted in context/34):
  - England NC Year 2 statutory: line symmetry in a vertical line
  - England NC Year 4 statutory: identify lines of symmetry; complete a simple symmetric figure with respect to a
    specific line of symmetry
  - CCSS 4.G.A.3: a line of symmetry folds a figure into matching parts
- Geometry verified in code (`flapPt` at θ = π maps x = 540 + d to 540 − d at the same y) and on frames. Arithmetic:
  5 pairs × 2 lanterns = 10.
- The moth, the lantern-carrying fireflies and the festival are fiction. No timed quiz, score, pressure or learning
  guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + the verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person. Listening was machine-based (ASR + loudness/peak meters + stem inspection).
  The picture check was frame-based (contact sheet + 74 sampled frames + stills + the frame-difference cut check), not
  real-time playback.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The maths differs from the brief's literal "two lanterns each" count. That is a deliberate repeat-avoidance change
  (documented in context/34); the five fireflies with two lanterns each are on screen.
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
