# QA — tableverse-30s-english34-01 ("Light the Bridge!", batch 2026-12-09, english-34)

Final file: `videos/tableverse/production/30s/2026-12-09-english-34/tableverse-30s-english34-01.mp4` (sha256 and size in
context/05-progress.md, batch-34 entry). Thumbnail: `tableverse-30s-english34-01-thumbnail.png` (sha256 6700aa78…c1a4,
1 919 438 bytes) = frame 0 rendered losslessly (`thumbnail_check.txt`; vs the decoded MP4 frame 0 PSNR 38.5 dB, the
difference being H.264 + 4:2:0 chroma only).

Start of the session: batch 33 complete on the remote (65af45c = local HEAD = origin/claude-video/tableverse, MP4 +
thumbnail; work tree clean). No `2026-12-09-english-34` path existed locally or remotely. Every check below was run on
the final file after the last render.

## Brief compliance
- Entertainment first (feedback "has to entertain the child"): a scare gag (glowing eyes in the dark → only a sleepy
  owl), a hopping fox with a lantern stick, kits peeking from bouncing wagons, a "Done!" that isn't ("Uh-oh!" — the music
  and the crickets stop dead), a dashed "?" lantern on the dark first post, a zip back, the eighth lantern, a happy hoot
  and the wagons rolling across a glowing bridge.
- The brief's fox, four wagons, two lanterns each and the dark bridge are all on screen; 4 × 2 = 8 lanterns is the setup
  and the payoff. The maths taught was replaced (repeat check: equal groups 4 × 2 is covered material) by jumps vs posts
  on a number line — see context/32 for the history table and the decision.
- Approved format kept: Pop-up Counting Storybook (book page, hinge bar, bunting, lamp, baker, floor props, cream caption
  cards, frame-0 headline card, CTA page turn to the icon + "TableVerse" + "on Google Play").
- Hook (0–1.8 s), visual proof (number line, 7 hops, 7 arcs, 8 counters, "+1"), payoff (8 lanterns light 8 posts; the
  wagons cross), CTA "Play and learn tables with TableVerse." (27.93–29.93 s).

## Cover / thumbnail (evidence: thumbnail_check.txt; the comparison grid stayed in the session scratchpad, so only the winner is exported)
| check | candidate A (exported) | candidate B (rejected) |
|---|---|---|
| idea | close: the fox at the mouth of the dark bridge, fur on end, wide eyes, fright marks; two glowing eyes on the next post — "TOO DARK!" | wide: the bridge at the uh-oh moment, seven lanterns lit, post 0 dark, the fox far right with one lantern and a "1" tag — "1 LANTERN / LEFT?" |
| hook size | 159 px type (fitted), cap height 110 px = 16.3 px at 160 px wide | 156 px type, 16.1 px at 160 px wide |
| hook length | 2 words | 3 words |
| focal point / tension | one: a frightened fox and eyes in the dark, 4.9 % of the frame | the fox is 0.6 % of the frame at the edge of a wide diagram; no tension |
| separation (subject vs a 24 px ring) | luma 164 vs 85 (Δ 79/255); colour [203,158,119] vs night [99,79,110], ΔE76 52.3 | Δ 71/255, ΔE76 45.7 |
| text contrast | purple #911FF9 on #FFFDF8 5.5:1 | deep #160A64 16.4:1 + purple 5.5:1 |
- Both candidates were scaled to 160 × 284 (Lanczos) and tiled in a 3 × 2 phone grid beside the four previous
  TableVerse covers (english-30…33). A's hook, the fox and the glowing eyes read at that size, and it is the only dark
  cover among bright ones; in B the fox and the "1" become specks and the tags a dotted line. A wins on every measure
  and is the only cover exported.
- Truthful and paid off at once: the thumbnail is the film's own frame 0; on "Too dark to cross!" the eyes blink (f17)
  and hoot (f20), the fox leaps (f18–34), the owl flaps into the light onto post 0 (f26–44), the camera pulls back
  (f30–54).
- No OCR tool is installed in this session: readability was judged on the 160 px grid and by the measurements above.

## Delivery spec (evidence: ffprobe.json, video_stream.txt, audio_stream.txt, format_duration.txt, full_decode.log, loudness.txt, stem_loudness.txt)
| check | required | measured | result |
|---|---|---|---|
| duration | exactly 30.000 s | format 30.000000 s; video 30.000000 s; audio 30.000000 s | pass |
| frames / rate | 900 @ 30 fps | nb_read_frames=900, r_frame_rate=30/1 | pass |
| video | 1080×1920 H.264 yuv420p | h264 High, 1080×1920, yuv420p, tv range, BT.709 matrix/transfer/primaries (tag and pixels agree) | pass |
| audio | AAC | AAC 48 kHz stereo | pass |
| full decode of the final file | no errors | `ffmpeg -v error -i … -f null -` → 0 error lines | pass |
| loudness / clipping | voice clear, no clipping | −16.1 LUFS integrated, LRA 2.5 LU, true peak −2.2 dBTP | pass |
| stem balance | music below a clear voice | stems as mixed: VO −17.0 LUFS, SFX −27.8 LUFS, music −30.7 LUFS; VO RMS 13.8–24.1 dB above the music inside every spoken line (original synthesised score, ducked −11 dB under speech) | pass |
| thumbnail = frame 0 | same image | identical bytes to the candidate-A still; vs decoded frame 0 PSNR 38.5 dB | pass |

## Cuts (evidence: cut_check.txt, `qa/cut_check.py … 18`)
All 12 planned cuts are hard changes on the 18-frame beat grid (frame-difference ratio vs the local median): f54 21.0×,
f162 134.1×, f252 108.9×, f288 57.0×, f432 13.4×, f486 70.4×, f522 205.8×, f576 453.1×, f666 66.2×, f720 164.6×,
f756 79.2×, f810 19.6× (start of the page turn). The other large frame-to-frame changes are planned motion, not cuts:
the hoot jolt and the fright jump (f20–26), the fast pull-back from the cover framing (f36–52) and the page turn
(f819–827). No unplanned jump cuts.

## Narration and captions (evidence: asr_words.txt, asr_windows.txt, vo_stem_gaps.txt, caption_bounds.txt; faster-whisper base.en, local)
- Every one of the 18 clips was checked alone before placement; every clip matched its line at the first take, so no
  wording changes were needed (asr_windows.txt repeats the per-clip check: v06 → "Uh-oh, one lantern left, and the
  start is still dark.").
- Machine transcript of the delivered MP4 (no human listening was possible in this session): "Two dark to cross, 14
  meters of bridge, with a post every two meters, four wagons, two lanterns each, eight lanterns, hang one every two
  meters, two, four, six, eight, ten, twelve, fourteen, seven jumps of two, done, oh, one lantern left, and the start is
  still dark. Count the posts, eight, seven jumps but eight posts, always one more post, eight lanterns, just right. Play
  and learn tables with table verse." → the script word for word, English only, no hallucinated words, with two
  transcriber artefacts: "Two" for the homophone "Too" (the clip alone transcribes "Too dark to cross"), and "oh" for
  "Uh-oh" (see below).
- "Uh-oh": the clip alone and the isolated VO stem transcribe "Uh-oh"; VO + SFX and VO + music each transcribe
  "Uh-oh"; only the full mix gives "Oh" ("oh, oh" in a 4 s window). The beds are 24–34 dB below the VO on that word
  (16.55–16.85 s: VO −13.7/−14.3 dBFS, SFX −38.6/−41.0, music −48.4/−37.6). To give it room the music rests and the
  cricket bed falls silent on "Uh-oh!", and the boing that sat on it was removed. I judge it a transcriber limit on
  an interjection, not masking, but it could not be confirmed by ear.
- Alignment table (asr_words.txt): 14 of 18 rows start within −0.03…+0.22 s of plan. Four rows show Whisper timestamp
  drift, not misplacement: c2 (Whisper 9.86 s), v07b "Eight" (merged into the next line), v08 (21.68 s) and v10 (the
  row starts at "and"; the whole-file transcript contains "Play"). The VO stem's own energy onsets are on plan for every
  clip: 0.03–0.04 s after each planned start (c2 10.23 s, v07b 21.56 s, v08 22.23 s, v10 27.96 s).
- VO stem digitally silent in all 19 narration-free gaps (vo_stem_gaps.txt). No clip overlaps; last word ends 29.93 s.
- Sync (frames from timeline.mjs, word onsets from the clip timings): blink + hoot on "cross" (word f16 / f17, f20); 14 m
  arrow on "Fourteen" (f56); tags pop on "post" (f109 / f109); 2 m bracket on "two" (f126 / f126); wagons bounce on
  "wagons" (f163 / f163); lantern pairs flash on "lanterns" (f184 / f184); the 8 lanterns hop onto the stick on "Eight"
  (f215 / f216); each hop lands on its count word (c2–c14 at f306/324/342/360/378/396/414 = the landings); "Done!" (f477
  / f477); uh-oh (f500 / f498); the "1" on "lantern" (f516 / f514); the dashed "?" on "start" (f551 / f548); counters
  begin on "posts" (f599 / f600); "Eight!" (f646 / f646); arcs glow on "jumps" (f674 / f668–680); posts glow on
  "eight" (f691 / f691); "+1" on "one" (f728 / f729); the eighth lantern on "post" (f740 / f742); the wagons start on
  "lanterns" (f762 / f762).
- Captions: one at a time, ≤ 2 lines, boxes inside x 147–853, y 294–450 (upper safe band); the count grows in place
  (2 → 2, 4 → … → 2, 4, 6, 8, 10, 12, 14!); the frame-0 headline folds away (f26–40) before the first caption (f56).
  Other text: tags 0–14, "14 m", "2 m", the yellow "1", post counters 1–8, jump counters 1–7, "+1", "?", "hoo!".

## Picture (evidence: contact_sheet.png; frames/ — 70 cut, beat and event frames, 540×960 JPG; extra stills)
- One visual idea per shot (the scare / the bridge as a number line / 4 wagons × 2 lanterns / the plan / hops in twos /
  done / one left / the dark start / count the posts / 7 jumps vs 8 posts / the extra post / the crossing / CTA).
- Mechanism correctness, checked on frames: 8 posts with tags 0, 2, 4, 6, 8, 10, 12, 14 (f140); the 14 m arrow spans
  post 0 to post 14; the 2 m bracket spans posts 0–2 m; 8 lanterns on 4 wagons (2 each, f175) → 8 on the stick (f240);
  each hop k lands at post 2k and hangs one lantern (f306–431), leaving dashed arcs; after 7 hops posts 2…14 are lit and
  post 0 is dark with one lantern still on the stick (f477–548); counters 1–8 sit one per post (f646), jump counters 1–7
  one per arc (f680), "+1" at post 0 (f729); after f742 all 8 posts carry a lit lantern and the stick is empty.
- Depth and movement: blurred bakery room → bunting → hinge bar → night page (stars, moon, clouds, pine hills, gorge,
  river, cliffs) → bridge, posts, rope rails → wagons, kits, owl, fox, lanterns → a darkness layer with holes cut by every
  lit lantern → luminous marks → blurred reeds and fireflies. The fox bristles, jumps, hops, dusts its paws, zips; the
  kits shiver and cheer; the owl flaps, blinks and hoots; the lanterns swing.
- Readability at full resolution: hook 159 px, captions 54 px (screen space); tags, counters and lanterns in book space
  enlarged 1.04–2.3× by the camera; the fox ≈ 120 px tall at the widest shot and ≈ 340 px in the cover close-up.
- Fixed from stills and contact sheets before the final render: frame 0 framed the fox too small (camera z 2.3 → 3.0);
  the bridge was not dark enough for "TOO DARK!" and the owl floated in mid-air (darker gradient, owl on post 1, its
  body nearly black until the reveal); the halos of the 8 stick lanterns washed the fox's face white (dimmer, smaller);
  the 14 m arrow and the bracket cluttered the wagon shot (they now fold at f156–162); the leftover lantern hid behind
  the fox's head (stick slots now fill from the far end; the stick lifts and the lantern grows on "Uh-oh", with a "1"
  tag); the dark start needed a visible gap (dashed "?" lantern on post 0); the owl's eye-glow was on in a lit shot
  (now only in the dark beats); the hop shot was too wide (z 1.42 → 1.6); the cut at f666 was nearly invisible (ratio
  5.8 → punch-in on the arcs, 66.2×); a pan crossing the page-clamp threshold made the camera snap at f775 (pan removed;
  verified gone in cut_check.txt).

## Issues found and fixed before delivery
1. The proposal repeated equal groups (4 × 2 = 8) → jumps vs posts on a number line, with 4 × 2 = 8 lanterns kept as
   setup and payoff.
2. Layout, acting and camera issues listed under Picture.
3. "Uh-oh" heard as "Oh" in the mix: boing removed, music rest and cricket silence on the word (transcriber limit remains
   — see Narration).
After the fixes the film was fully re-rendered and every check above was run on the final file.

## Content and claims
- Facts: England NC Y2 statutory (counting in steps of 2 from 0; the number line; the 2 times table; problems in
  contexts; measuring length in m); CCSS 2.MD.B.6 — quoted in context/32. Arithmetic verified: posts at 0, 2 … 14 m = 8
  posts; 14 ÷ 2 = 7 jumps, 7 × 2 = 14; posts = jumps + 1 = 8; 4 wagons × 2 lanterns = 8 lanterns = 7 hung in the hops
  + 1 on post 0.
- The fox, the owl and the bridge are fiction. No timed quiz, score, pressure or learning guarantee.
- App claim limited to the CTA "Play and learn tables with TableVerse." + verified icon and "on Google Play".

## Checks not performed / limitations
- I could not watch or listen as a person: listening is machine-based (ASR + loudness/peak meters + stem inspection) and
  the picture check is frame-based (contact sheet + 70 sampled frames + stills + the frame-difference cut check, not
  real-time playback).
- "Uh-oh" transcribes as "Oh" in the full mix (clean in every stem pair and alone); not confirmed by ear.
- Cover legibility was judged visually on a 160 px grid and by measurement; no OCR and no test inside a real feed.
- The episode is darker overall than earlier ones (a night story); the payoff brightens it, but phone-brightness
  viewing was not tested.
- The maths differs from the brief's literal 4 × 2 equal groups (kept as setup/payoff, not as the lesson).
- Not tested on an actual phone or inside a social platform's UI overlay; safe areas were checked by coordinates.
