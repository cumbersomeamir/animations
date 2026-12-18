# Progress — TableVerse (com.tensorblue.tableverse)

Session branch: `claude-video/tableverse` · Workspace: `videos/tableverse/` only · Session title: "TableVerse — Production Video"

## Verified facts (from assets/listing.json + context; hashes re-checked against 03-assets.json)
- Name: TableVerse · Package: com.tensorblue.tableverse · Android · Education · Rated for 3+ · Author: Tensorblue AI.
- Listing description (used verbatim in the end card): "Learn multiplication tables through stories, practice and fun challenges."
- icon.png sha256 0ad7f267…9561 and listing.json sha256 e2f9f0da…ad26db match 03-assets.json.
- Icon content: purple/orange number-7 mascot, yellow ×, cyan orbit ring, indigo space background.
- Unknown / not claimed: learning outcomes, pricing, ratings, downloads, endorsements, specific in-app UI or features beyond the listing sentence.

## Creative decisions (proposals, refined in this session)
- Format: original stickman + "Seven" buddy (simplified original drawing in the icon mascot's colours) in a small space-planet world; palette sampled from the icon (indigo, purple, orange, yellow #F6C555, cyan).
- Story arc (cause → effect): a giant "7 × 8" block crashes down → kid freezes in ice ("Brain freeze!") → Seven knocks the ice apart → Seven stomps the block, which bursts into 8 rows of 7 sleepy stars (the *story*) → kid bounces on a trampoline 8 times, each high-five wakes a row while the counter climbs 7…56 and the VO counts in sevens (the *practice*) → three blocks drop (7×3, 7×5, then the giant 7×8 rematch) and get smashed: 21, 35, 56 (the *fun challenge*) → high five, stars swirl into the icon's orbit ring → end card: real app icon, TableVerse wordmark, verbatim listing line, "Explore on Google Play" (text only, no store badge/logo).
- No app UI is shown (none verified); the stars/blocks are explicitly stylised illustration.
- Narration: local Kokoro-82M (Apache-2.0) voice af_heart; captions mirror VO for sound-off viewing.
- Music/SFX: fully procedural (numpy/scipy synthesis), 120 BPM so the 8 practice apexes land on beats (every 30 frames).
- Typography: Fredoka (SIL OFL 1.1) via @fontsource/fredoka.

## Implementation (paths relative to videos/tableverse/)
- `source/src/timeline.mjs` — single source of truth for frames, VO placement, captions, SFX events → `source/timeline.json`.
- `source/src/scene.mjs` — per-frame pure-function scene; `characters.mjs` (FK stickman rig, expressions, headband follow-through; Seven buddy); `props.mjs` (blocks + triangle-shard shatter physics, ice, stars, trampoline, particles, captions); `render.mjs` (CLI, worker-thread renderer piping RGBA to ffmpeg).
- `source/audio/tts.py` (narration), `source/audio/build_audio.py` (music, SFX, ducking, mix).

## Commands
```
cd videos/tableverse/source
npm ci                                   # @napi-rs/canvas 1.1.0, @fontsource/fredoka 5.2.10 (exact pins)
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx==0.6.1 soundfile
# model files: kokoro-v1.0.onnx (sha256 7d5df8ec…a6c5), voices-v1.0.bin (sha256 bca610b8…bf7d)
#   from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
/tmp/tts/bin/python -I audio/tts.py --model <model-dir>          # -> audio/narration/*.wav (committed)
node src/render.mjs --timeline                                    # -> timeline.json
python3 -m venv /tmp/av && /tmp/av/bin/pip install -r audio/requirements.txt
/tmp/av/bin/python -I audio/build_audio.py                        # -> build/mix.wav
node src/render.mjs --video --workers 4                           # -> build/video.mp4
```

## Checks so far
- Stills inspected for every scene (hook, story, practice, challenge, celebrate, CTA) at thumbnail and full-res crops.
- Fixed: block invisible at frame 0; hook framing too bottom-heavy; kid too small; reach arm hidden behind the head (high-five read as a point); ring stars in transit read as dark specks; over-strong white flashes; high-five overlap; VO overlap between "Fifty-six!" and the challenge line (line shortened to "A fun challenge!", moved to frame 567).

## 2026-11-02 feedback round — "Four Groups of Three" (ACTIVE)
Durable rules + style recipe: 08-format-and-style.md. Episode brief, narration, fact sources: 09-episode-four-groups-of-three.md.
- Facts: multiplication-as-equal-groups and the commutative example verified in CCSS 3.OA.A.1 / 3.OA.B.5
  (thecorestandards.org, retrieved 2026-11-02). App claim limited to the listing sentence.
- Creative decisions: tabletop flip-stage pop-up book (top-hinged page turns), cut-paper baker with brass split-pin
  joints, 12 apples visible from the first second (crate heap 3/4/5), exactly 3 per basket, single glow per completed
  group, TOTAL flip-card 0→3→6→9→12, page turn, same 12 apples into 3 tins of 4, recount badges 1–12, drawing page
  (3 circles × 4 dots), TableVerse end card with the verified icon. CTA line adjusted to "Play and learn tables
  together with TableVerse." so it addresses parent + child.
- Voice: Kokoro af_bella 0.7 + am_puck 0.3, en-us, 0.98 (cached local model; Meshline/Recall files not accessed —
  other apps are out of scope, so the voice was re-synthesised from the stated recipe).
- Paths: videos/tableverse/production/30s/2026-11-02-feedback-round/ (src/, audio/, qa/, README.md);
  deliverable tableverse-30s-feedback-01.mp4 in that folder.
- Earlier work preserved: 30 s stickman (source/, silent render source/build/video.mp4 + mix), 15 s Manim test
  (tests/15s/, unrendered — see 07).

## Verification — feedback-01 (final file, 2026-11-02)
- tableverse-30s-feedback-01.mp4 sha256 0da083fa…72fc: 30.000 s (format/video/audio), 900 frames @ 30/1, h264 High
  yuv420p 1080×1920, AAC 48 kHz stereo; full decode 0 errors; −15.5 LUFS, −1.5 dBTP; captions in y 355–505.
- Narration: whole-file ASR matches script (offsets −0.01…+0.19 s); counts verified by window ASR "3 | 6 | 9 | 12";
  trailing ASR words after the CTA confirmed as hallucination over the final chord (tail ASR clean).
- Fixed in QA: card hidden under lifted apples; TOTAL flip lag (now completes on the glow frame); small recount badges;
  last-caption fade; CTA wording; per-piece shadow restore. Full re-render after fixes. Details: production/…/qa/QA.md.
- Earlier stickman picture+mix muxed for preservation at output/tableverse-30s.mp4 (30.000 s, clean decode; never
  fully QA'd; superseded).

## 2026-11-13 batch english-13 — "The Missing Row Trick" (delivered)
Brief + script + sources: 10-episode-missing-row-trick.md. Rules updated in 08 (Theory of Marketing, pacing,
caption window x 100–900 / y 230–1500, thumbnail, depth).
- Facts: CCSS 3.OA.A.3 (arrays), 3.OA.B.5 (distributive example), 3.OA.C.7 from the official CCSS PDF
  (retrieved 2026-11-13; HTML site returned a bot check).
- Creative: cupcake tray (7 × 6) with a real hinge after row 5; perspective hinges for every move, depth of field,
  parallax at beats, lamp key light; baker operates a pull-tab; flaps "5 × 6 = 30", "2 × 6 = 12", "30 + 12 = 42",
  tag "7 × 6 = ?" → 42, takeaway "5 × 6 + 2 × 6"; CTA = user's original line.
- Voice: same narrator (Kokoro af_bella 0.7 + am_puck 0.3, en-us, 0.98; cached model hashes verified).
- Paths: production/30s/2026-11-13-english-13/ (src/, audio/, qa/, README.md);
  tableverse-30s-english13-01.mp4 (sha256 dd3b84f5…bed4) + tableverse-30s-english13-01-thumbnail.png.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.0 LUFS, −1.6 dBTP;
  ASR transcript of the final MP4 matches the script; 42-cupcake count checked across contact sheet + 42 frames.
  Listening check is machine-only (ASR + meters).

## 2026-11-14 batch english-14 — "Nine Hides Inside Ten" (delivered)
Brief, episode history table, script, sources: 11-episode-nine-hides-inside-ten.md.
- Topic check: new strategy (take one group away from a ten-fact, 9 × 8 = 10 × 8 − 8); prior episodes taught equal
  groups/rearrangement (feedback-01) and split-and-add (english13-01). Visual variation: cookies, backward fold,
  flip card, music in F.
- Facts: CCSS 3.OA.A.3, 3.OA.B.5, 3.NBT.A.3, 3.OA.D.9 (official CCSS PDF, sha256 2d28ded2…).
- Creative: 10 × 8 cookie sheet (80); flip card 9 × 8 = ? → 10 × 8 = ? → 10 × 8 = 80 → 9 × 8 = ? → 9 × 8 = 72;
  untimed noticing pause; row 10 drops on a hinge strip and folds back (visible, greyed); flap 80 − 8 → 80 − 8 = 72 →
  10 × 8 − 8; closing nine-row sweep; CTA = user's line. Same narrator recipe; narration line "leaves seventy-two"
  replaced by "Seventy-two are left." after a clarity check.
- Paths: production/30s/2026-11-14-english-14/ — tableverse-30s-english14-01.mp4 (sha256 0797aa41…b74d) +
  tableverse-30s-english14-01-thumbnail.png; src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −15.6 LUFS, −1.5 dBTP; ASR
  transcript of the final MP4 matches the script; 80-cookie count checked on contact sheet + 42 frames. Machine-only
  listening check.

## 2026-11-15 batch english-15 — "Two Equal Groups" (delivered)
Brief, topic decision, history table, script, sources: 12-episode-two-equal-groups.md.
- Topic decision: requested 6 × 7 = 42 repeats english13-01's fact (7 × 6 = 42) → kept the requested doubling
  strategy, structure and first frame but used 6 × 8 = 24 + 24 = 48.
- New rule applied: frame 0 = finished hook image + "SPLIT IT. SOLVE IT." (also the thumbnail); hook audio at 0.07 s.
- Creative: 6 × 8 donut sheet (48) split after row 3 on a hinge strip; ghost outline proves the groups are equal;
  flaps "3 × 8 = 24" ×2; card 6 × 8 = ? → 24 + 24 = 48 → 6 × 8 = 48; "× 2" on "double it"; groups close into one
  sheet; music in D. Macarons rejected in QA (unreadable at phone size) → donuts.
- Paths: production/30s/2026-11-15-english-15/ — tableverse-30s-english15-01.mp4 (sha256 43b526afaa20e074c810759b7bdf3e900cd0198978d7ee5cd6e9ddc95c5a5c76) +
  tableverse-30s-english15-01-thumbnail.png (= frame 0).
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −15.9 LUFS, −1.5 dBTP; ASR
  transcript matches script; 48-donut count on contact sheet + 41 frames. Machine-only listening check.

## 2026-11-15 batch english-16 — "Pack in Sevens" (delivered)
Brief, topic decision, history table, script, sources: 13-episode-pack-in-sevens.md.
- Topic decision: requested 9 × 7 = 70 − 7 ("ten groups, a creature steals one") repeats english14-01's strategy
  (9 × 8 = 80 − 8) → kept the creature, nine groups of exactly seven, the reversible story, format and CTA; taught
  division as the reverse of multiplication (63 ÷ 7 = 9 ⇔ 9 × 7 = 63). Hook words "HOW MANY PACKS?" (truthful;
  nothing escapes in this story).
- Facts: CCSS 3.OA.A.2, 3.OA.A.4, 3.OA.B.6, 3.OA.C.7 (official PDF, re-read 2026-11-15).
- Creative: 9 × 7 golden star-cookie tray (63); see-through hinged pack lids (cookies always visible); original
  cut-paper mouse on split pins pulls each lid shut by a ribbon; tags 1–9; card 63 ÷ 7 = ? → 63 ÷ 7 = 9 →
  9 × 7 = 63 → ? × 7 = 63 → 9 × 7 = 63; lids open in a wave and pack again; lamp moved to the window side;
  music in B-flat. Same narrator recipe; frame 0 = pack 1 closed + mouse pulling pack 2 (thumbnail).
- Commands: see production/30s/2026-11-15-english-16/README.md (npm ci; tts.py; render --timeline;
  build_audio.py; render --video --workers 4; render --thumb; bash qa/run_qa.sh <asr-python>).
- Paths: production/30s/2026-11-15-english-16/ — tableverse-30s-english16-01.mp4 (sha256 a648d835fc14c0ac9e6c3e442dc62345b4dd4fbd724470dec09f09a22ac594f5) +
  tableverse-30s-english16-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −15.9 LUFS, −1.5 dBTP; ASR
  transcript matches script (count and CTA confirmed by window ASR); 63-cookie count on contact sheet + 45 frames.
  Machine-only listening check.
- QA fixes: opaque wraps hid cookies → clear lids; lilac-looking stars → golden; mouse enlarged, lamp moved, ribbon;
  frame 0 restaged; long caption split; softer glow (details in qa/QA.md).

## 2026-11-15 batch english-17 — "The Robot That Packs in Tens" (delivered)
Brief, topic decision, history table, script, sources: 14-episode-robot-packs-in-tens.md.
- Topic decision: requested 6 × 4 = 3 × 4 doubled repeats english15-01's strategy (six fact = three fact doubled)
  → as the brief allows, a fresh alternate in the same genre: child-robot mini-story, identical rows packed fast,
  the brief's 3 × 4 = 12 fact, teaching multiplication by a multiple of ten: 4 × 30 = 4 × 3 tens = 12 tens = 120
  (ten tens make a hundred). Frame-0 words "TOO MANY TO COUNT?" (truthful; no doubling in this story).
- Facts: CCSS 3.NBT.A.3, 2.NBT.A.1a, 3.OA.B.5, 3.OA.A.1 (official PDF, re-read 2026-11-15).
- Creative: original cut-paper robot (wheels, screen face, antenna bulb, split-pin arms) — dizzy at frame 0, light
  bulb, zooms through rows 2–4, scratches its head in the pause, dances, rolls aside for the CTA; 120 chocolate-chip
  cookies (4 rows × 2 × 15) → 12 clear tubes of 10 (all ten slices visible); tags 1–12; pop-up hundred crate (10
  tubes, "100") + "20"; card 4 × 30 = ? → 120 → 4 × 3 = 12 → 4 × 30 = 120; music in A. Same narrator recipe.
- Commands: see production/30s/2026-11-15-english-17/README.md (npm ci; tts.py; render --timeline;
  build_audio.py; render --video --workers 4; render --thumb; bash qa/run_qa.sh <asr-python>).
- Paths: production/30s/2026-11-15-english-17/ — tableverse-30s-english17-01.mp4 (sha256 b7f6fd402c25f901c14ac802afde336f76ae43f27baf34e0472d338f42247005) +
  tableverse-30s-english17-01-thumbnail.png (= frame 0); src/ (robot.mjs new), audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −15.4 LUFS, −1.5 dBTP; ASR
  transcript matches script (one hallucinated "Ten tens." in a narration-free gap, VO stem silent there; counts and
  CTA confirmed by window ASR); 120-cookie / 10-per-tube count on contact sheet + 53 frames. Machine-only listening.
- QA fixes: arm angle wrap; arms in front of head; belly gauge removed; robot enlarged; tube caps hid end slices →
  respaced; robot cleared the CTA badge; end-card pop masked "Play" → moved (details in qa/QA.md).

## 2026-11-15 batch english-18 — "All in Pairs" (delivered)
Brief, topic decision, history table, script, sources: 15-episode-all-in-pairs.md.
- Topic decision: requested 7 × 6 = 5 × 6 + 2 × 6 = 30 + 12 = 42 is english13-01 exactly (same fact, split, totals)
  → as the brief allows, a fresh alternate in the same genre: pirate rescue with seven boats, visible counts and the
  approved robot as Captain Robot, teaching the table pattern "4 × any number is even" (every four is two pairs),
  shown as 4 × 7 = 28 = 14 pairs. Frame-0 words "SEVEN BOATS. ALL IN PAIRS?".
- Facts: CCSS 3.OA.D.9, 2.OA.C.3, 3.OA.A.1 (official PDF, re-read 2026-11-15).
- Creative: paper sea; seven rowboats × four identical sailor friends (28); pairs step together and get waist rope
  loops; boats counted by pairs with "2" badges (2…14); 14 pairs jump aboard the rescue ship (yellow-"×" flag); empty
  boats sink; ship sails closer; deck = 7 columns of four (two pairs each); card 4 × 7 = ? → 28 → "4 × any = even";
  robot puppet with a new pirate hat option; no bakery floor props; music in E-flat. Same narrator recipe.
- Commands: see production/30s/2026-11-15-english-18/README.md (npm ci; tts.py; render --timeline;
  build_audio.py; render --video --workers 4; render --thumb; bash qa/run_qa.sh <asr-python>).
- Paths: production/30s/2026-11-15-english-18/ — tableverse-30s-english18-01.mp4 (sha256 dc5bbbbfcdcf19d23ed6ecb240020353b4b96155f412ede3e365ee9dff8e4b19) +
  tableverse-30s-english18-01-thumbnail.png (= frame 0); src/ (pirates.mjs new, robot.mjs + hat), audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −15.8 LUFS, −1.5 dBTP; ASR
  transcript matches script (hook, count and CTA confirmed by window ASR); 28-friend / 4-per-boat / 14-pair counts on
  contact sheet + 45 frames. Machine-only listening.
- QA fixes: friends enlarged; cloud-like crests → low waves; empty boats sink; ship sails closer and deck regrouped
  into columns of four; hand ropes → waist loops with pairs stepping together; ship shifted inside x ≈ 970.
- Session note: the worker restarted mid-build; work resumed from the files on disk (nothing lost).

## 2026-11-17 batch english-19 — "Seven or Zero?" (delivered)
Brief, topic decision, history table, script, sources: 16-episode-seven-or-zero.md.
- Topic decision: requested 9 × 6 = 10 × 6 − 6 repeats english14-01's "ten groups minus one" (9 × 8 = 80 − 8) → a
  genuinely different topic in the same genre: groups of one and groups of zero (7 × 1 = 7, 7 × 0 = 0; any number × 0
  = 0), with visibly counted equal groups. Frame-0 words "SEVEN OR ZERO?".
- Facts: CCSS 3.OA.A.1, 3.OA.D.9, Glossary Table 3 (multiplicative identity); zero case from the equal-groups meaning
  (no named zero property in Table 3 — noted).
- Creative: seven cut-paper gift boxes on two shelves, one star cookie each, "1" badges; the approved english-16 mouse
  (new belly / sleepy / chewing options) leaps from a mouse hole and eats each cookie in three bites (badge 1 → 0);
  card 7 × 0 = ? → 7 × 1 = 7 → 7 × 0 = ? → 7 × 0 = 0 → any × 0 = 0; hinged box fronts fold down to show every box is
  empty; mouse naps; approved baker and floor props; music in E major. Same narrator recipe.
- Commands: see production/30s/2026-11-17-english-19/README.md (npm ci; tts.py; render --timeline;
  build_audio.py; render --video --workers 4; render --thumb; bash qa/run_qa.sh <asr-python>).
- Paths: production/30s/2026-11-17-english-19/ — tableverse-30s-english19-01.mp4 (sha256 78ffd877c2dc4a6a4df3d209a2b06f94fde1dc8d7a343404a2a8aca80bb7058f) +
  tableverse-30s-english19-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.5 LUFS, −1.4 dBTP; ASR
  transcript matches script (a repeated phrase hallucinated in the narration-free nap; VO stem silent there, window
  ASR hears no script words); hook, payoff and CTA confirmed by window ASR; 7 boxes / 1 → 0 per box checked on contact
  sheet + 50 frames. Machine-only listening.
- QA fixes: shorter boxes + bigger cookies; mouse hole fills the lower stage; mouse mirrored beside the cookie so
  bites show; hinged fronts give the takeaway visible proof (details in qa/QA.md).

## 2026-11-18 continuation session (account load-balancing) — see 17-continuation-2026-11-18.md
- User expressly moved TableVerse to a new isolated Code session (info account exhausted). Same repo/branch/workspace.
  Remote tip was english-19; no batch-20/21 output existed → both start fresh. Toolchain re-created in the scratchpad
  (Kokoro model hashes re-verified). New standing feedback: "Not happy with genre at all, has to entertain the child."

## 2026-11-17 batch english-20 — "More Boxes, More Cookies?" (delivered 2026-11-18)
Brief, topic decision, history table, script, sources: 18-episode-more-boxes-more-cookies.md.
- Topic decision: requested "8 × 3 as twice 4 × 3" = english15-01's doubling strategy (also rejected for batch 17) →
  kept the cookie-shop mouse, 4 → 8 boxes, 8 × 3 and the 24-cookie payoff; taught double-and-halve (8 × 3 = 4 × 6:
  double the boxes, cut each box in half, same total). Frame-0 words "MORE BOXES, MORE COOKIES?".
- Facts: CCSS 3.OA.A.1, 3.OA.B.5 (associative), 3.OA.C.7; England NC KS1–2 PDF (sha256 cfae407f…a1e4) Y3/Y6 notes.
- Creative (entertainment first): sneaky mouse with a giant cut-paper saw; tiptoe, glint, super-leap, sawing with
  sawdust and "Zip!" ×4, halves slide into two columns, drumroll, count 3…24 (card shows one number at a time), cartoon
  take (eyes pop, dizzy, topples), halves rejoin as four sixes and split again, wink; approved baker laughs; G-major
  plucked score; boing / saw / crack / drumroll / slide-whistle / whirl / thud SFX. Same narrator recipe.
- Commands: see production/30s/2026-11-17-english-20/README.md (npm ci; tts.py; render --timeline; build_audio.py;
  render --video --workers 4; render --thumb; ASR_CACHE=… bash qa/run_qa.sh <asr-python>).
- Paths: production/30s/2026-11-17-english-20/ — tableverse-30s-english20-01.mp4 (sha256 97237a184b918a4845e1447fec1a9c0cd9eaddcab6197acb5d72dd0083dcda22) +
  tableverse-30s-english20-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.5 LUFS, −2.2 dBTP; ASR
  transcript matches script (window ASR: hook, saw, 4 zips, count 3…24, takeaway, CTA); VO stem silent in gaps;
  captions x 129–871 / y 240–396; 24 cookies on contact sheet + 55 frames. Machine-only listening.
- QA fixes: bigger mouse; saw grip/tilt; wider column gap; hook motion; "halve" → "cut … in half" (homophone of
  "have"); rasp/glint moved off words; card raised + in front of shelves; zoom capped; mux headroom (qa/QA.md).

## 2026-11-18 batch english-21 — "The Octopus's Square Picnic" (delivered)
Brief, topic decision, history table, script, sources: 19-episode-octopus-square-picnic.md.
- Topic decision: requested 7 × 4 = 28 (seven picnic baskets of four oranges) = english18-01 (seven boats of four
  friends, 4 × 7 = 28) → a genuinely different subject in the same genre: square numbers (4 × 4 = 16; rows = columns;
  a number times itself makes a square). Kept octopus, picnic baskets, four oranges each, grouping, clear count, funny
  payoff, one number at a time. Frame-0 words "A SQUARE OF ORANGES?".
- Facts: Oak National Academy KS2 "Represent a square number" (definitions quoted); England NC KS1–2 Y5; CCSS 2.G.A.2,
  3.OA.A.3, 3.OA.A.4, 3.OA.D.9.
- Creative (entertainment first): new cut-paper octopus (src/octopus.mjs) on a paper seaside page with a gingham
  blanket; holds 4 baskets, tips them, oranges roll into two piles on the sand, a basket lands on its head as a hat
  (bonk, dizzy, camera bump); arms carry four oranges per row; hat-scratch pause; arms measure 4 across / 4 down with
  rings; dashed square pops; count 4/8/12/16 in the caption; card 4 × 4 = 16; square dance + wink; C-major score.
- Commands: see production/30s/2026-11-18-english-21/README.md (same pipeline as english-20; render ≈ 1.5 min).
- Paths: production/30s/2026-11-18-english-21/ — tableverse-30s-english21-01.mp4 (sha256 df97c821845d7ee7c7bb31f4ea13cabf2be1fd56adc35ae348c783881d57f21f) +
  tableverse-30s-english21-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.1 LUFS, −2.2 dBTP; ASR
  transcript matches script (window ASR: hook, "Uh oh", measure + count, payoff, CTA; one hallucinated "Square." in the
  narration-free dance, VO stem silent there); captions x 206–794 / y 240–396; 16 oranges on contact sheet + 58 frames.
  Machine-only listening.
- QA fixes: mess moved to the sand (no hidden oranges); baskets resized/spaced; across-arm route; measuring rings;
  bigger octopus + visible dance arms; "Uh-oh" → "Uh oh" (narrator read "Oh") (details in qa/QA.md).

## 2026-11-19 batch english-22 — "Too Many Aliens!" (delivered)
Brief (verbatim essentials), topic decision, history table, script, sources: 20-episode-too-many-aliens.md.
- Session check first: batch 20 and 21 were complete and pushed (116ab82); nothing checkpointed or pending; no
  batch-22 output existed. Toolchain still in the session scratchpad (Kokoro hashes as before).
- Topic decision: requested "three lifts with four aliens in each, 3 × 4 = 12" = feedback-01's "three groups of four
  still make twelve" → kept moon hotel, three lifts of four seats, the squashed impatient tiny alien, "TOO MANY ALIENS!"
  frame 0, twelve aliens counted once, 3 × 4 = 12 only at the payoff; the tiny alien is the 13th, so the new idea is
  the leftover (remainder): 12 seats for 13 aliens leaves 1 over.
- Facts: CCSS 3.OA.A.1, 3.OA.C.7, 4.OA.A.3 (remainders interpreted), 4.NBT.B.6; England NC KS1–2 Y5 (interpret
  remainders).
- Creative (entertainment first): new cut-paper alien puppet (src/alien.mjs); moon-hotel lobby; sliding-door lifts;
  rule-of-three squeeze gags (pop, belly-bounce, antenna stretch + twang); foot taps on the beat; dings tuned to an
  A-flat chord; reveal + count with group outlines; spotlight on number thirteen; payoff sign + left-over ring; the
  empty lift comes back and the tiny alien sprawls across the seats. Hard cuts on the 100 bpm beat grid; 2.0×
  close-ups drawn straight at camera scale (2× textures); baker folds flat in close-ups; moon-rock foreground.
- New format rules from this brief (apply from now on): captions centred y 372 (band ≈ 280–460); at most one short
  headline + the current caption — no persistent equation card, the equation only at the payoff; hard cuts on the
  beat; music ducked −11 dB under speech.
- Commands: see production/30s/2026-11-19-english-22/README.md (render ≈ 70 s).
- Paths: production/30s/2026-11-19-english-22/ — tableverse-30s-english22-01.mp4 (sha256 13ddac27c48d047c017b94ec7feba5fd5b7e51ea8e1558ab21d6245a57aac856) +
  tableverse-30s-english22-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.5 LUFS, −2.2 dBTP; whole-file
  ASR matches the script exactly; nine window ASR cuts match; VO stem silent in all gaps; captions x 156–844 /
  y 294–450; 12 + 1 aliens on contact sheet + 68 frames. Machine-only listening; frame-based viewing.
- QA fixes: sharper/closer close-ups; packed frame 0; baker folds in close-ups; group outlines on the count;
  "Four aliens in each lift" → "Each lift has four aliens" (heard as "left"); deeper ducking (details in qa/QA.md).

## 2026-11-21 batch english-23 — "Is It Time Yet?" (delivered 2026-11-22)
Brief (verbatim essentials), topic decision, history table with core questions, script, sources:
21-episode-is-it-time-yet.md.
- Session check first: batch 22 complete and pushed (e5bd16e); nothing checkpointed or pending; no batch-23 output
  existed. Toolchain still in the session scratchpad (Kokoro hashes unchanged).
- Topic decision: proposal "five carriages × three pillows = 15" = equal groups (feedback-01; also counted in batch 22)
  → unrelated subject in the genre: telling time in fives on a clock (each number the big hand passes = 5 more minutes;
  three jumps = 3 × 5 = 15). Differs from batch 22 in core question ("Is it time yet?" vs "Why is there never room?"),
  setting (enchanted cloud station + station clock vs moon-hotel lifts) and mechanism (time interval on a clock face vs
  grouping with a remainder). Kept: sleepy dragon, cloud train, giant pillow gag, frame-0 dragon under the huge pillow,
  15 only at the payoff (sign 3 × 5 = 15 to match "three jumps of five"), CTA. Frame-0 words "IS IT TIME YET?".
- Facts: CCSS 2.MD.C.7, 3.MD.A.1, 3.OA.A.1, 3.OA.C.7; England NC KS1–2 Y2 (time to five minutes; minutes in an hour).
- Creative (entertainment first): new cut-paper sleepy dragon + giant pillow (src/dragon.mjs); approved robot as station
  conductor (new cap option); cloud-station page; station clock with springing big hand and five-minute wedges; snore,
  yawn, early rush and pillow jam (boing), whistle, toothpaste squeeze and cork pop, window wave, train departs; payoff
  sign; "each number is five more" demo; beat-synced hard cuts; D-flat score that drops out for the snore.
- Commands: see production/30s/2026-11-21-english-23/README.md (render ≈ 80 s).
- Paths: production/30s/2026-11-21-english-23/ — tableverse-30s-english23-01.mp4 (sha256 63d6cab83c4af8e823236f5e1d198d6568ee491efd94178d8f07f7cdf3e43b8d) +
  tableverse-30s-english23-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −17.0 LUFS, −2.2 dBTP; whole-file
  ASR matches the script exactly; eight window ASR cuts match; VO stem silent in all gaps; captions x 125–875 /
  y 294–450; clock times and wedges checked on contact sheet + 59 frames. Machine-only listening; frame-based viewing.
- QA fixes: close-shot opening for frame 0; baker folds in close shots; dragon face framing; wide framing for the jam
  and boarding shots (clock clear of captions); whistle after "aboard"; pause after "Wake up" (details in qa/QA.md).

## 2026-11-23 batch english-24 — "How Far Around?" (delivered)
Brief (verbatim essentials), topic decision, history table with core questions and settings, script, sources:
22-episode-how-far-around.md.
- Session check first: remote = local e730cfb (batch 23 complete); nothing checkpointed or pending; no batch-24 output
  existed. Toolchain still in the session scratchpad.
- Topic decision: proposal "a tiny lift delivers twelve stars, three trips of four (3 × 4 = 12)" = feedback-01's three
  groups of four AND batch 22's three lifts of four → unrelated subject in the genre: the perimeter of a square (one side
  8 hops, four equal sides, 4 × 8 = 32; "the distance around is the perimeter: four times one side"). Differs from
  batch 23 in core question ("How far around?" vs "Is it time yet?"), setting (vertical-city rooftop vs cloud station) and
  mechanism (length around a shape with equal sides vs time interval on a clock). Kept: the funny star hero, the
  enchanted vertical city, the approved mouse (starter) and baker, a tiny-lift cameo. Frame-0 words "HOW FAR AROUND?".
- Facts: Oak National Academy Y4 perimeter lessons (definition; multiply side by number of sides for regular polygons,
  applied to a square); CCSS 3.MD.D.8, 4.MD.A.3, 3.OA.C.7; England NC KS1–2 Y3–Y4.
- Creative (entertainment first): new cut-paper star character (src/star.mjs); vertical-city page; square roof garden
  with 32 hop stones; hops with springs, "Oof!" flop, the measured side rotating about the centre onto the other sides,
  equal-side ticks, cartwheel speed lap with afterimages + counts by eights, confetti, payoff sign, perimeter light,
  wink; B-major score; beat-synced cuts.
- Commands: see production/30s/2026-11-23-english-24/README.md (render ≈ 90 s).
- Paths: production/30s/2026-11-23-english-24/ — tableverse-30s-english24-01.mp4 (sha256 70cffa76a3a01aaa6dc90cf3d04246c7a541d169b0709e2079e4a008d27a1d80) +
  tableverse-30s-english24-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.6 LUFS, −2.2 dBTP; whole-file
  ASR matches the script; eight window ASR cuts match; VO stem silent in all gaps; captions x 135–865 / y 294–450;
  geometry checked on contact sheet + 56 frames. Machine-only listening; frame-based viewing.
- QA fixes: decluttered frame 0 (mouse on a balcony, flag away from the star, balloons moved); "Phew!" → "Oof!".

## 2026-11-27 batch english-25 — "When's the Big Boom?" (delivered)
Brief (verbatim essentials), duplicate check, topic decision, history table with core questions and settings, script,
sources: 23-episode-whens-the-big-boom.md.
- Session check first: remote = local d9a02d6 (batch 24 complete); no 2026-11-27-english-25 path locally or remotely;
  nothing checkpointed. Toolchain still in the session scratchpad.
- Topic decision: proposal "three frogs × four drumbeats = 12 before the lily-pad stage sinks" = equal groups 3 × 4
  (feedback-01, batch 22) → unrelated subject in the genre: common multiples heard as rhythm (Big Frog every 2 beats,
  Little Frog every 3 beats; together on 6 = 2 × 3, again on 12). Differs from batch 24 in core question ("When do they
  hit together?" vs "How far around?"), setting (dusk frog pond vs vertical-city rooftop) and mechanism (two
  skip-counting patterns on a beat line vs equal sides × length). Kept: frog band, lily-pad stage, twelve audible and
  visible beats, the stage sinking after beat 12. Frame-0 words "WHEN'S THE BIG BOOM?".
- Facts: CCSS 4.OA.B.4; England NC Y2 (steps of 2 and 3), Y5–Y6 (multiples, common multiples). Arithmetic checked.
- Creative (entertainment first): cut-paper frog drummers + drums (src/frog.mjs); dusk-pond page; lily-pad stage with a
  paper wave in front; twelve numbered pads with a firefly landing one pad per beat; orange/cyan hit-dot rows and glowing
  "together" columns; BOOM starburst, leap, splash; payoff sign; dashed prediction dots under 12; the stage sinks with
  bubbles and pops up; F#-major score whose bars start on counted beat 1; drum/boom/splash/gurgle foley.
- Commands: see production/30s/2026-11-27-english-25/README.md (render ≈ 70 s).
- Paths: production/30s/2026-11-27-english-25/ — tableverse-30s-english25-01.mp4 (sha256 0d824a8dd60d1070568734470ceace90d96ff3712d06ed211a0fd07c54ba4660) +
  tableverse-30s-english25-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 yuv420p, AAC 48 kHz, 0 decode errors, −16.5 LUFS, −2.2 dBTP; whole-file ASR
  matches the script; nine window ASR cuts match (the "Why six?" cut is spelled "Y6" by the transcriber; full file and
  isolated VO say "Why six?"); VO stem silent in all 15 gaps; captions x 120–880 / y 294–450; beat placement and hit
  dots checked on contact sheet + 62 frames + stills. Machine-only listening; frame-based viewing.
- QA fixes: v03 moved 4 frames; overlapping hit rings → dot rows; count captions update in place; reframed wide shots,
  hook and beat-line close-up (dots higher in frame); drums −2–3 dB; payoff caption condensed to fit the box.

## 2026-11-29 batch english-26 — "How Many Costumes?" (delivered)
Brief (verbatim essentials), duplicate/disk check, topic decision, history table with core questions and settings,
script, sources: 24-episode-how-many-costumes.md.
- Session check first: remote = local 7b067aa (batch 25 delivered; its files left untouched); no 2026-11-29-english-26
  path locally or remotely; disk 27 GB free (frames stream into ffmpeg; no temp-space workaround needed).
- Topic decision: proposal "ten lanterns in two rows of five, regrouped into five pairs as the stage turns" = the same
  objects regrouped into swapped equal groups (feedback-01; batch 20) → substantially different question in the genre:
  a correspondence problem (England NC Y3/Y4) "How many different costumes from 4 hats and 5 scarves?" — not 4 + 5 = 9;
  each hat goes with every scarf: 4 rows of 5 = 20. Differs from batch 25 in core question, setting (penguin theatre vs
  frog pond) and mechanism (hat-row × scarf-column pairing vs multiples on a beat line). Kept: penguins (star + tiny crew
  photographer), stage, turning stage with lantern rim lights. Frame-0 words "HOW MANY COSTUMES?".
- Facts: England NC Y3 statutory + note ("3 hats and 4 coats, how many different outfits?"), Y4 statutory, Y2 tables;
  CCSS 3.OA.A.1, 3.OA.C.7. Arithmetic checked.
- Creative (entertainment first): cut-paper penguin with front/edge/back turning views (src/penguin.mjs); theatre page
  with costume board; the revolving stage, star, crew camera and placard stand on the flat floor page; "?" hook; "Nine?
  No!" head shake + the nine things bounce; five spins ending on the beat with flash and flying photos; rows zip on 5,
  10, 15, 20; row/column pulses; placard 4 × 5 = 20; photo wave, spotlight, confetti, bow; floor puppets fold at the CTA;
  G-major score with a pickup so snap 1 and the row count land on downbeats; shutter/zip/confetti foley.
- Commands: see production/30s/2026-11-29-english-26/README.md (render ≈ 85 s).
- Paths: production/30s/2026-11-29-english-26/ — tableverse-30s-english26-01.mp4 (sha256 40d36aa7a12be4a6a53e53212564b7873839da69a8d404d7d75655b75f2951b6) +
  tableverse-30s-english26-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.9 LUFS, −2.2 dBTP; whole-file
  ASR matches the script except the homophone "No" → "know" (same on the isolated VO stem; mixed window and clip give
  "No"); ten window ASR cuts match; VO stem silent in all 18 gaps; captions x 126–874 / y 294–450; costume grid checked
  on contact sheet + 63 frames + stills. Machine-only listening; frame-based viewing.
- QA fixes: floor-page relayout (bigger star and board); floor puppets fold at the CTA; v06 spaced from "Twenty!"; boing
  moved off "No!"; spins end facing front on the beat.

## 2026-11-30 batch english-27 — "Can We Reach Pip?" (delivered)
Brief (verbatim essentials), batch-26/duplicate/disk checks, topic decision, history table with core questions and
settings, script, sources: 25-episode-can-we-reach-pip.md.
- Session check first: batch 26 already complete on the remote (ccef369, MP4 + thumbnail; work tree clean) — nothing to
  finish; no 2026-11-30-english-27 path locally or remotely; disk 27 GB free (frames stream into ffmpeg).
- Topic decision: proposal "tiny bats carry three lanterns each to light four caves, 4 × 3 = 12" = feedback-01's four
  groups of three → substantially different question in the genre: multiplicative comparison (CCSS 4.OA.A.1–2, Table 2
  "Compare"; England NC Y3–4 scaling): a chain of 7 lanterns reaches the first ledge, Pip is 3 times as far down → 3
  chains of 7 → 3 times as many lanterns, 3 × 7 = 21. Differs from batch 26 in core question, setting (bat cave vs
  penguin theatre) and mechanism (copying a unit chain into a line 3 times as long, 1-vs-3 comparison vs a pairing
  grid). Kept: tiny bat family, lanterns, caves, funny rescue. Frame-0 words "PIP IS STUCK!".
- Facts: CCSS 4.OA.A.1, 4.OA.A.2, Table 2 Compare example; England NC Y3 statutory + notes, Y4. Arithmetic checked.
- Creative (entertainment first): cut-paper bats (hanging upside down / flying, wing beats) and paper lanterns
  (src/bat.mjs); cave cut-away page; test chain feeding down to the first ledge; span copies with numbered brackets;
  kids fly three chains in (7, 14, 21); one-vs-three comparison; sign 3 × 7 = 21; Pip climbs the lanterns (tracking
  shot); hug and loop; A minor → A major score; clink/flutter foley; bakery floor props left out.
- Commands: see production/30s/2026-11-30-english-27/README.md (render ≈ 75 s); new qa/cut_check.py for cut QA.
- Paths: production/30s/2026-11-30-english-27/ — tableverse-30s-english27-01.mp4 (sha256 f4c84183cd2e18837e5f2869bcc0f93693c392248e30c2db4c57edf2e6c5d1aa) +
  tableverse-30s-english27-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, 0 decode errors, −16.7 LUFS, −2.3 dBTP; whole-file
  ASR matches the script; nine window ASR cuts match; VO stem silent in all 13 gaps; captions x 156–844 / y 294–450;
  all 9 planned cuts measured as hard cuts on beat-grid frames (frame-difference ratios 42–423×), no unplanned jump cuts;
  mechanism checked on contact sheet + 59 frames + stills. Machine-only listening; frame-based viewing.
- QA fixes: bigger bats / raised Pip ledge / floor props removed; sign folds before the rescue close-up; "Pip is stuck"
  and "Pip is safe" reworded after "Pippa" transcriptions; invisible f270 cut made a real cut (distinct framing).

## 2026-12-01 batch english-28 — "Stop That Train!" (delivered)
Brief (verbatim essentials), active-render/duplicate/disk checks, topic decision, history table with core questions and
settings, script, sources: 26-episode-stop-that-train.md.
- Session check first: no render/audio/TTS process active (nothing to finish); batch 27 complete on the remote (8641a8d,
  MP4 + thumbnail; tree clean); no 2026-12-01-english-28 path locally or remotely; disk 27 GB free.
- Topic decision: proposal "six train cars × two glowworms = 12" = equal groups to 12 (feedback-01, batch 22) and groups
  of two (batch 18) → substantially different verified topic: area by tiling (CCSS 3.MD.C.5–7; England NC Y4 "find the
  area of rectilinear shapes by counting squares" + notes "relate area to arrays and multiplication"; Y5): a frame 6
  squares long and 5 rows tall holds 5 × 6 = 30 square cushions = its area. Differs from batch 27 in core question,
  setting (playroom train set vs bat cave) and mechanism (covering a 2-D frame row by row vs copying a unit length).
  Kept: runaway toy train, tunnel, glowworm jar (decoration), funny rescue. Frame-0 words "STOP THAT TRAIN!".
- Creative (entertainment first): new cut-paper toy train (no face; src/train.mjs) with the approved robot driver
  (conductor cap) and the approved mouse crew; brake lever snaps off; cushions thrown from a box land row by row with
  length/height tags; 6, 12, 18, 24, 30; rows pulse; sign 5 × 6 = 30; area sweep square by square; the train tips over
  the summit, races round and bonks into the soft wall (camera shake); E-flat score; uphill-chug foley.
- Commands: see production/30s/2026-12-01-english-28/README.md (render ≈ 65 s); qa/cut_check.py for the cut QA.
- Paths: production/30s/2026-12-01-english-28/ — tableverse-30s-english28-01.mp4 (sha256 9bccfaf9bf66343988e833d23eb5a30ecfb9cd084d7eb50d820ef1f59127fa0e) +
  tableverse-30s-english28-01-thumbnail.png (= frame 0); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, full decode of the final file 0 errors, −17.1 LUFS,
  −2.5 dBTP; whole-file ASR matches the script; ten window ASR cuts match; VO stem silent in all 15 gaps; captions
  x 142–858 / y 294–450; all 9 planned cuts are hard cuts on the beat grid (17–120×), no unplanned jump cuts; cushion
  grid checked on contact sheet + 55 frames + stills. Machine-only listening; frame-based viewing.
- QA fixes: "Boing! Saved!" → "Bonk! Saved by the cushions!"; stronger frame 0 (train further out, closer two-level
  framing); brake-snap close-up with the lever flying off.

## 2026-12-02 batch english-29 — "Only 7 Guests?" (delivered)
Brief (verbatim essentials), active-work/duplicate/disk checks, topic decision, thumbnail comparison, history table,
script, sources: 27-episode-only-7-guests.md.
- Session check first: no job active; batch 28 complete on the remote (56892c1, MP4 + thumbnail; tree clean); no
  2026-12-02-english-29 path locally or remotely; disk 26 GB free (frames stream into ffmpeg).
- Topic decision: proposal "three raccoons × five stepping stones = 15" = batch 23's three groups of five and
  feedback-01's equal groups → materially different verified subject: reading a pictogram key (England NC Y2 statutory
  pictograms + notes "many-to-one correspondence … simple ratios 2, 5, 10"; Y3 statutory + notes "simple scales";
  CCSS 3.MD.B.3 scaled picture graphs): 7 balloons, each means 5 guests → 7 × 5 = 35. Differs from batch 28 in core
  question, setting (raccoon party vs playroom train set) and mechanism (pictogram key vs tiling). Kept: raccoons,
  birthday cake, a rolling (giant) cake. Fresh truthful thumbnail.
- Thumbnail: candidates A (close Rocco + tiny cake, "ONLY 7 GUESTS?", 156 px) and B (chart + small Rocco, "HOW MANY
  GUESTS?", 124 px) compared in a 160 px phone grid beside the last four thumbnails and measured (cap height 16.3 vs
  12.9 px at 160 px; subject area 13.5 % vs 2.8 %; luma Δ 69 after darkening the fur) → A exported only; the grid stays
  in the session scratchpad, not the repo. The opening shot pulls back from the thumbnail to the chart.
- Creative: cut-paper raccoon chef Rocco + party-hat guests + chart balloons + tiny/giant cakes (src/raccoon.mjs);
  pull-back reveal; key close-up; balloons pop on the beat and 5 guests tumble into each column (5 … 35); sign
  7 × 5 = 35; comic stare and gulp; the giant cake rolls in; candles, horn, confetti; D-major score at 75 bpm (24-frame
  beat, because the counted words run 19–22 frames); qa/cut_check.py takes the beat length as an argument.
- Commands: see production/30s/2026-12-02-english-29/README.md (render ≈ 80 s).
- Paths: production/30s/2026-12-02-english-29/ — tableverse-30s-english29-01.mp4 (sha256 d1577a0c14b0ec1d9bc53661e073a0b23e0806cc252dc74986989aea870940f1) +
  tableverse-30s-english29-01-thumbnail.png (= frame 0, candidate A); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, full decode of the final file 0 errors, −17.1 LUFS,
  −2.2 dBTP; whole-file ASR matches the script; nine window ASR cuts match; VO stem silent in all 16 gaps; captions
  x 114–886 / y 294–450; all 9 planned cuts are hard cuts on the 24-frame grid (16–101×), no unplanned jump cuts;
  thumbnail = decoded frame 0 (PSNR 36.6 dB); columns of 5 checked on contact sheet + 51 frames + stills.
  Machine-only listening; frame-based viewing; no OCR in this session.

## 2026-12-03 batch english-30 — "Sixty Bells for Grandpa Giant" (delivered)
Brief (verbatim essentials), active-work/duplicate/disk checks, topic decision, cover comparison, history table,
script, sources: 28-episode-sixty-bells.md.
- Session check first: no job active; batch 29 complete on the remote (ff48ce9, MP4 + thumbnail; tree clean); no
  2026-12-03-english-30 path locally or remotely; disk 26 GB free (frames stream into ffmpeg).
- Topic decision: proposal "four baskets of four bells = 16" = batch 21's 4 × 4 and feedback-01's equal groups →
  substantially different subject: multiplying three numbers / associative law (England NC Y4 statutory "multiplying
  together three numbers", notes "(2 × 3) × 4 = 2 × (3 × 4)" and "2 x 6 x 5 = 10 x 6 = 60"; CCSS 3.OA.B.5): 6 mice × 2
  sticks × 5 bells → 2 × 5 = 10 → 6 × 10 = 60 bells for Grandpa Giant's 60th. Differs from batch 29 in core question,
  setting (giant's bedroom vs raccoon party) and mechanism (regrouping three factors into tens vs a pictogram key). Kept:
  the mouse orchestra (approved mouse), bells, the sleeping giant's smile, the near-drop (now the cover).
- Cover: A (close, mouse on the giant's nose bridge, bell stick tipping, "DON'T DROP IT!", 156 px) vs B (wide bedroom,
  "60 BELLS? SHH!", 140 px) on a 160 px phone grid with the last four covers + measured (cap 16.3 vs 14.7 px; subject
  7.4 % vs 0.9 %; Δ luma 16 → 36 after moving the mouse onto the dark bridge, gold bells, spotlight, lilac cap band) →
  A only; grid kept in the scratchpad. The stick is caught on "drop" at 0.9 s.
- Creative: new giant (nightcap, beard, snore bubble, waking eyes, big smile) + bell sticks (muted/lit/ringing) in
  src/giant.mjs; six approved mice on the headboard; dizzy one-by-one count; pairing into ten-blocks with "10" tags;
  signs 2 × 5 = 10 → 6 × 10 = 60; the ring, bubble pop and wake; F-major score at 90 bpm (20-frame beat; longest count
  19 frames); handbell jingle foley.
- Commands: see production/30s/2026-12-03-english-30/README.md (render ≈ 80 s).
- Paths: production/30s/2026-12-03-english-30/ — tableverse-30s-english30-01.mp4 (sha256 628def2f2a10ea5d035b93729c5f9b2bfe9dc55b8a77465464f316b8d60434d8) +
  tableverse-30s-english30-01-thumbnail.png (= frame 0, candidate A); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, full decode of the final file 0 errors, −16.7 LUFS,
  −2.2 dBTP; whole-file ASR matches the script; nine window ASR cuts match; VO stem silent in all 15 gaps; captions
  x 174–826 / y 294–450 (two shortened after an overflow); signs ≤ y 1496 in every shot (raised after first sitting at
  ≈ 1700); all 9 cuts hard on the 20-frame grid (20–191×); thumbnail = decoded frame 0 (PSNR 35.2 dB); groups checked
  on contact sheet + 53 frames + stills. Machine-only listening; frame-based viewing; no OCR in this session.

## 2026-12-04 batch english-31 — "Seven Crabs Save the Castle" (delivered)
Brief (verbatim essentials), active-work/duplicate/disk checks, topic decision, cover comparison, history table,
script, sources: 29-episode-seven-crabs.md.
- Session check first: no job active; batch 30 complete on the remote (98ff6e4, MP4 + thumbnail; tree clean); no
  2026-12-04-english-31 path locally or remotely; disk 26 GB free (frames stream into ffmpeg).
- Topic decision: proposal "four crabs × three shells, four visible groups = 12" = feedback-01's equal groups 4 × 3 = 12
  → unrelated verified subject: prime numbers (England NC Y5 statutory "establish whether a number up to 100 is prime
  and recall prime numbers up to 19"; CCSS 4.OA.B.4 "Determine whether a given whole number in the range 1–100 is prime
  or composite"): 7 crabs try equal rows of 2, 3 (one left over), 4, 5, 6 (gaps, "Nope!"); only one long row of 7 works,
  7 = 1 × 7 → that row is the crab wall that stops the wave. Differs from batch 30 in core question, setting (beach
  before a wave vs giant's bedroom) and mechanism (testing row sizes vs regrouping three factors). Kept: crab crew,
  sandcastle, looming wave, determined tiny crab, "SAVE THE CASTLE!" cover.
- Cover: A (close, captain crab claws up under the curling wave, "SAVE THE CASTLE!", 156 px) vs B (wider castle + small
  crab, "BIG WAVE, TINY CRAB!", 140 px) on a 160 px phone grid with the last four covers + measured (cap 16.3 vs 14.7 px;
  subject 3.6 % vs 0.9 %; Δ luma 30 → 35 after moving the captain to the water's edge) → A only; grid kept in the
  scratchpad. Opening shot pays it off: snaps on "Save the castle!", look back at the wave 1.2 s, whistle 2.3 s, pull
  back to the castle.
- Creative: new cut-paper crab (split-pin claws, captain's cap, whistle, rain cloud, fish hat; src/crab.mjs), beach,
  castle, wave with curling foam lip, splash and foam wash (src/beach.mjs); row formations with dashed gaps, X stamps and
  a spotlight; sign 7 = 1 × 7 + PRIME! stamp; the crab wall, crash (music drops out) and fish hat; A-minor → C-major
  score at 100 bpm (18-frame beat); surf, scuttle, buzzer, snap and crash foley.
- ASR-driven rewording (each re-checked alone, on the VO stem and in the mix): "Rows of two" → "Two in each row?";
  "Four, five, six?" → three "…? Nope!" clips; "line up in equal rows" → "make equal rows"; "one times seven" →
  "one times… seven!" (the s sounds merged even on the isolated stem); "A crab wall!" → "Crab wall!" + clacks after it.
- Commands: see production/30s/2026-12-04-english-31/README.md.
- Paths: production/30s/2026-12-04-english-31/ — tableverse-30s-english31-01.mp4 (sha256 f323369bb013199ba63d9fe9a73c75d87c8075d88b19b50abe2d318ffbbebcd9) +
  tableverse-30s-english31-01-thumbnail.png (= frame 0, candidate A; sha256 851b8d41…b932); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p, AAC 48 kHz, full decode of the final file 0 errors, −16.5 LUFS,
  −2.2 dBTP; whole-file ASR matches the script; ten window ASR cuts match; VO stem silent in all 13 gaps; captions
  x 208–792 / y 294–450; all 13 cuts hard on the 18-frame grid (4.8–79×; the crash cut first 3.6× "soft", fixed);
  thumbnail = decoded frame 0 (PSNR 34.0 dB); crab counts, gaps (1, 2 / 1, 3, 5) and the sign checked on contact sheet
  + 67 frames + stills. Machine-only listening; frame-based viewing; no OCR in this session.

## 2026-12-05 batch english-32 — "Escape the Croc!" (delivered)
Brief (verbatim), start checks, topic decision, cover comparison, history table, script, sources:
30-episode-escape-the-croc.md.
- Session check first: no job active; batch 31 complete on the remote (0fa713d = local HEAD; tree clean); no
  2026-12-05-english-32 path locally or remotely; disk 25 GB free.
- Topic decision: proposal "three frogs × five stepping stones, 3 × 5 = 15" = batch 23's 3 × 5 = 15 + the stepping-stone
  brief batch 29 replaced + feedback-01's equal groups (frogs at a pond = batch 25's setting) → materially different
  verified angle: fractions of a set by fair sharing (England NC Y2 statutory "recognise, find, name and write fractions
  1/3 … of a … set of objects", notes "connect unit fractions to equal sharing"; Y3 "fractions of a discrete set of
  objects"; CCSS 3.OA.A.2 "the number of objects in each share"): 15 stones in one heap dealt one at a time to 3 frogs
  (5 rounds) → 3 equal shares of 5 → ⅓ of 15 = 5 → each share thrown in as one row → 3 rows of 5 = 3 × 5 = 15 → hop home;
  the croc bites a stone. New setting: jungle river with a goofy purple croc. Differs from batch 31 in core question,
  setting and mechanism.
- Cover: A (close, scared frog with a stone + croc's open jaws, "ESCAPE THE CROC!", 156 px) vs B (wide island, croc eyes
  only, "CROC ALERT!", 140 px) on a 160 px grid with english-28…31 + measured (cap 16.3 vs 14.7 px; subject 9.4 % vs
  0.9 %; Δ luma 22 vs 5, ΔE76 44.9 vs 14.2) → A only. Opening shot pays it off: snap on "croc", leap, pull back.
- Creative: new cut-paper croc (src/croc.mjs), river props + tags (src/river.mjs), english-25 frog adapted
  (src/frog.mjs), jungle-river page, island, dealing/rings/⅓ tags, sign ⅓ of 15 = 5 → 3 × 5 = 15, throws into rows,
  crossing, lunge, crunch burst, dizzy croc; E-minor → G-major score at 100 bpm (counting figure climbs per round;
  music drops out for the crunch); river, chomp, clack, patter, crunch, bubbles foley (audio/build_audio.py).
- ASR-driven rewording: "Hop, hop, hop!" → "Jump! Jump! Jump! Home!"; "Crunch! Ouch!" → "Crunch! Ouch, my teeth!".
- Pipeline finding + fix: src/render.mjs encoded BT.601 pixels into a bt709-tagged stream (players show a slight
  colour shift vs the thumbnail; english-31 confirmed the same: 34.0 dB as tagged vs 37.2 dB as BT.601). This episode's
  render.mjs adds `-vf scale=out_color_matrix=bt709:out_range=tv` → thumbnail vs frame 0 30.8 → 37.4 dB. Copy this
  render.mjs into future episodes. Earlier deliveries were not re-encoded.
- Commands: see production/30s/2026-12-05-english-32/README.md.
- Paths: production/30s/2026-12-05-english-32/ — tableverse-30s-english32-01.mp4 (sha256 e63e3d24182b145ac7ca493ffbf75b62d8a9a8c7cb303e382cb699134749369b) +
  tableverse-30s-english32-01-thumbnail.png (= frame 0, candidate A; sha256 bf7002e3…c411); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (bt709), AAC 48 kHz, full decode of the final file 0 errors,
  −16.9 LUFS, −2.2 dBTP; whole-file ASR matches the script word for word; all 15 clips + VO stem match; VO stem silent
  in all 16 gaps; captions x 208–792 / y 294–450; all 11 cuts hard on the 18-frame grid (7.3–77.5×); thumbnail =
  decoded frame 0 (PSNR 37.4 dB); stone counts (heap 15, 5 rounds × 3, piles 5/5/5, 3 rows × 5) and both signs checked
  on contact sheet + 60 frames + stills. Machine-only listening; frame-based viewing; no OCR in this session.

## 2026-12-06 batch english-33 — "Come Back, Kite!" (delivered)
Brief (verbatim), start checks, topic decision, cover comparison, history table, script, sources:
31-episode-come-back-kite.md.
- Session check first: no job active; batch 32 complete on the remote (6f6043b = local HEAD = origin; tree clean); no
  2026-12-06-english-33 path locally or remotely; disk 25 GB free. Delivery history verified on the branch: 21 tracked
  MP4s (feedback-01, english13-01 … english32-01).
- Topic decision: proposal "two kite tails × six bows, 2 × 6 = 12" = feedback-01's equal groups + batch 15's two equal
  groups (doubling) + 2 × 6 = 12 already in english-13 (7 × 6 = 30 + 12) and batch 25 (12 = 2 × 6) → substantially
  different verified same-genre topic: predicting an item of a repeating pattern with the 3 times table (England NC Y2
  statutory "order and arrange combinations of mathematical objects in patterns and sequences", "count in steps of 2, 3,
  and 5 from 0"; Y3 "recall and use multiplication and division facts for the 3, 4 and 8 multiplication tables"; CCSS
  4.OA.C.5, 3.OA.D.9): one tail, 20 knots, bows orange, purple, blue, again and again → every third bow is blue → blue at
  3, 6, 9, 12, 15, 18 → 19 orange, 20 purple → the squirrel at the tail end is place 21 = 3 × 7: blue. Kept: runaway kite,
  squirrel, paper bows, rush before launch. New setting: spring meadow. Differs from batch 25 (common multiples) and
  batch 22 (remainder) in core question and strand.
- Cover: A (close, squirrel dragged up by the kite string, "COME BACK, KITE!", fitted 139 px) vs B (wide meadow, tail
  with tags 1–20, squirrel under "?", "BOW 20?", 176 px) on a 160 px grid with english-29…32 + measured (subject 7.8 % vs
  1.2 %; Δ luma 25 vs 16; ΔE76 48.9 vs 53.5; cap 14.4 vs 18.2 px — B's hook is larger, but it has no focal point) → A
  only. Opening shot pays it off: yank on "kite", drop, peg thunk, pull back.
- Creative: new cut-paper squirrel (src/squirrel.mjs), kite + bows/ghost bows + tags + peg + string (src/kite.mjs),
  meadow page, tail path (ground → air), count hops with predicted blue bows, sign "3 times table / 3 6 9 12 15 18",
  montage, peg pop, launch, blue 21st bow on the squirrel's tail; F-major score at 100 bpm (count chime climbs per
  multiple of 3); wind, flutter, twang, thunk, patter, pop, chime, zip, whoosh foley (audio/build_audio.py). All 17
  narration clips matched at the first take (no rewording).
- Commands: see production/30s/2026-12-06-english-33/README.md (new: qa/stems_check.py writes stem_loudness.txt +
  vo_stem_gaps.txt).
- Paths: production/30s/2026-12-06-english-33/ — tableverse-30s-english33-01.mp4 (sha256 a9f9ec96e7369e2f2e72702ae2a5162d9da7d113a7cabde59a4dcf2bfbb70107) +
  tableverse-30s-english33-01-thumbnail.png (= frame 0, candidate A; sha256 5b59418f…cb5e); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 matrix = tag), AAC 48 kHz stereo, full decode of the final
  file 0 errors, −16.3 LUFS, −2.2 dBTP; stems VO −17.1 / SFX −28.1 / music −28.6 LUFS, VO 14.1–25.2 dB above the music
  in every line; whole-file ASR matches the script word for word; all 17 clips + VO stem match; VO stem silent in all 18
  gaps; captions x 194–806 / y 294–450; all 11 cuts hard on the 18-frame grid (11.5–57.9×); thumbnail = decoded frame 0
  (PSNR 38.0 dB); bow colours (1–6, predicted blues at 3…18, 19 orange, 20 purple, 13–20 tied in order, blue 21) and the
  sign checked on contact sheet + 66 frames + stills. Machine-only listening; frame-based viewing; no OCR in this session.

## 2026-12-09 batch english-34 — "Light the Bridge!" (delivered)
Brief (verbatim), start checks, topic decision, cover comparison, history table, script, sources:
32-episode-light-the-bridge.md.
- Session check first: no job active; batch 33 complete on the remote (65af45c = local HEAD = origin; tree clean); no
  2026-12-09-english-34 path locally or remotely; disk 25 GB free; context 00–04 unchanged since 30eac74. Delivery
  history verified on the branch: 22 tracked MP4s (feedback-01, english13-01 … english33-01).
- Topic decision: proposal "a fox lights four wagons with two lanterns each" = 4 × 2 = 8 equal groups (feedback-01's
  model; batch 27's replaced brief "four caves, three lanterns each"; 4 × 2 inside batch 20's regrouping; lanterns in
  batches 26–27) → substantially different verified same-genre topic: counting in steps of 2 on a number line and jumps
  vs posts (posts = jumps + 1 on an open line; England NC Y2 statutory "count in steps of 2, 3, and 5 from 0…", "…including
  the number line", 2 times table, problems in contexts, length in m; CCSS 2.MD.B.6): a 14 m bridge with a post every
  2 m = 7 jumps of 2 m (7 × 2 = 14) but 8 posts (0 … 14); the 4 wagons × 2 lanterns = 8 lanterns are exactly enough.
  Kept: fox, four wagons, two lanterns each, dark bridge, lighting it to cross. Never taught before (batch 24 counted hops
  on a closed square, stones = hops; no episode counted posts vs gaps).
- Cover: A (close, frightened fox at the dark bridge, glowing owl eyes, "TOO DARK!", fitted 159 px) vs B (wide bridge at
  the uh-oh, "1 LANTERN / LEFT?", 156 px) on a 160 px grid with english-30…33 + measured (subject 4.9 % vs 0.6 %; Δ luma
  79 vs 71; ΔE76 52.3 vs 45.7; cap 16.3 vs 16.1 px) → A only. Opening shot pays it off: blink + hoot on "cross", fright
  jump, owl reveal, pull back.
- Creative: new cut-paper fox with lantern stick + kits (src/fox.mjs); lanterns, posts, tags, wagons, owl
  (src/bridge.mjs); night gorge page with plank bridge; per-frame darkness layer with light holes per lit lantern; 7
  hops with dashed arcs; "1" tag; dashed "?" lantern on post 0; post counters 1–8, jump counters 1–7, "+1"; wagons
  crossing. A minor → C major score at 100 bpm (rests on "Uh-oh!"), crickets, hoot, creak, glow, clink, chime foley.
  All 18 narration clips matched at the first take (no rewording).
- Fixes during the batch: cover framing (z 3.0), darker bridge + owl on post 1, stick halos, stick slots from the far
  end, "?" ghost lantern, punch-in at f666 (cut ratio 5.8 → 66.2), page-clamp camera snap at f775 removed, boing under
  "Uh-oh" removed + music rest + cricket silence.
- Commands: see production/30s/2026-12-09-english-34/README.md (run_qa.sh, cut_check.py with cuts
  54,162,252,288,432,486,522,576,666,720,756,810 and beat 18, asr_windows.py, stems_check.py).
- Paths: production/30s/2026-12-09-english-34/ — tableverse-30s-english34-01.mp4 (sha256 a95c11462087638d94a3f426bcb015452d45c9cc449ad538fc1b31a19b8939fa, 17 264 815 bytes) +
  tableverse-30s-english34-01-thumbnail.png (= frame 0, candidate A; sha256 6700aa78…c1a4); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC 48 kHz stereo, full decode of the final file 0
  errors, −16.1 LUFS, −2.2 dBTP; stems VO −17.0 / SFX −27.8 / music −30.7 LUFS, VO 13.8–24.1 dB above the music in every
  line; whole-file ASR matches the script word for word except "Two" (homophone of "Too") and "oh" for "Uh-oh" (clip,
  VO stem and every stem pair give "Uh-oh"; beds 24–34 dB below); all 18 clips + VO stem match; VO-stem onsets 0.03–0.04 s
  after plan for all 18 clips; VO stem silent in all 19 gaps; captions x 147–853 / y 294–450; all 12 cuts hard on the
  18-frame grid (13.4–453.1×); thumbnail = decoded frame 0 (PSNR 38.5 dB); 8 posts / tags 0–14 / 7 arcs / counters 1–8 /
  8 lanterns checked on contact sheet + 70 frames + stills. Machine-only listening; frame-based viewing; no OCR.

## 2026-12-11 batch english-35 — "Who Can Pay 40?" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
33-episode-who-can-pay-40.md.
- Checks: batch 34 complete on the remote (85b25af = local HEAD = origin after a fetch); no 2026-12-11-english-35 path on
  the remote. Delivery history verified on the branch: 23 tracked episode MP4s (feedback-01, english13-01 …
  english34-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "three tiny dragons find four glowstones each" = 3 × 4 = 12 equal groups (feedback-01's
  model; batch 22's fact; the replaced proposal of batches 17, 22, 24, 25, 27, 31) → substantially different verified
  same-genre topic: coin value with skip counting — four coins each are not the same money (4 × 2 = 8, 4 × 5 = 20,
  4 × 10 = 40; England NC Y1 statutory "recognise and know the value of different denominations of coins and notes",
  "count in multiples of twos, fives and tens"; Y2 combining amounts, 2/5/10 tables; CCSS 2.MD.C.8, 2.NBT.A.2). Kept:
  three tiny dragons, four each, the glowstone, launching the parade float. Never taught before (no money episode;
  nearest: batch 29 pictogram key, batch 20 same total / different groupings). Coins are currency-neutral (2/5/10).
- Cover: A (the three dragons with their coin fans under the price, "WHO CAN / PAY 40?") vs B (Moss bonked at the slot,
  red 8, "ONLY 8?!") on a 160 px grid with english-31…34 + measured (subject 17.9 % vs 6.1 %; ΔE76 24.6 vs 15.4; luma
  Δ 1 vs 19 — A separates by hue) → A only. Re-measured on the final code; same decision.
- Creative: new cut-paper baby dragons in three colourways + currency-neutral coins (src/dragon.mjs); GLOWSTONE vending
  machine with price medallion, slot, display and 0–40 fill bar, parade balloon float, glowstone (src/props.mjs);
  sunset parade meadow page. Gags: smug brag, BZZT + coins spat back onto Moss (twice; Sky backflips), dizzy slide,
  wah-wah, giggles at the "tiniest" coins, JACKPOT, glowstone flight, boarding, lift-off with fireworks; payoff card
  4 × 2 = 8 / 4 × 5 = 20 / 4 × 10 = 40 with glowing coins. D-major score at 100 bpm; coin clinks tuned per value.
  All 24 narration clips matched at the first take (no rewording).
- Fixes during the batch: dragon/coin scale; slot read as "1" (brass disc + horizontal slot); bar labels; display held
  red through "Only eight/twenty"; BZZT placement; queue overlap; close-shot framing (ground near screen 1650); card vs
  float; deck spacing; "4" tags above heads; close lift-off shot; wider S6a + punch-in; Moss's frame-0 blink; VO tail
  overlaps (v05 f321, s20 f452, v07 f472, r30 f596); short buzz, wah-wah moved clear of speech, lighter bonks under
  "Only twenty!"; punch-in cut moved from f552 to the beat (f540); card-coin glow washed the faces white (halo now
  behind + pop); mid-story equation pills removed (batch-22 rule: equation only at the payoff); punch-in camera lowered
  so the caption clears the GLOWSTONE sign.
- Commands: see production/30s/2026-12-11-english-35/README.md (run_qa.sh, cut_check.py with cuts
  54,126,216,360,486,540,630,666,702,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 76 s (4 workers).
- Paths: production/30s/2026-12-11-english-35/ — tableverse-30s-english35-01.mp4 (sha256 2cba89117d1974ca243c3d8fd9db9fa8040155e756dcde98d1a4c6938dc4e6f2, 22 540 813 bytes) +
  tableverse-30s-english35-01-thumbnail.png (= frame 0, candidate A; sha256 735770de…fa09); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC 48 kHz stereo, full decode of the final file 0
  errors, −16.1 LUFS, −2.3 dBTP, LRA 2.1 LU; stems VO −16.9 / SFX −28.3 / music −30.1 LUFS, VO 14.9–25.1 dB above the
  music in every clip; whole-file ASR matches the script word for word; all 24 clips + VO stem match; VO-stem onsets
  0.009–0.035 s after plan; no clip overlaps; VO stem silent in every gap; captions x 159–841 / y 294–450; 9 hard cuts
  on the 18-frame grid (10.4–208.4×) + the soft page turn at f810; thumbnail = decoded frame 0 (PSNR 37.0 dB); display
  totals 8 / 20 / 40, 4 coins per fan and the card rows checked on contact sheet + 70 frames + stills. Machine-only
  listening; frame-based viewing; no OCR.

## 2026-12-12 batch english-36 — "The Mirror Path" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
34-episode-the-mirror-path.md.
- Checks: batch 35 complete on the remote (7d443c7 = local HEAD = origin after a fetch); no 2026-12-12-english-36 path on
  the remote. Delivery history verified on the branch: 24 tracked episode MP4s (feedback-01, english13-01 …
  english35-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "five fireflies light two paper lanterns each" = 5 × 2 = 10 equal groups / counting in twos
  (feedback-01's model; 2 × 5 = 10 was batch 30's key step; counting in twos with lanterns was batch 34; batch 26's
  replaced proposal was ten lanterns regrouped into five pairs) → substantially different verified same-genre topic:
  line symmetry — every lantern needs a mirror twin across the middle line, same height and same distance from the
  line; folding on the line proves it (England NC Y2 statutory "line symmetry in a vertical line"; Y4 statutory lines of
  symmetry + "complete a simple symmetric figure"; CCSS 4.G.A.3). 5 × 2 = 10 kept only as the payoff tally of the pairs.
  Never taught before (searched "symmetr" / "mirror" in all context files and READMEs): first geometry episode, first
  fold-based proof.
- Cover: A (the lost moth with a tear on the dark path, "LOST IN / THE DARK!") vs B (the first fold with four crosses
  and one tick, "DO THEY / MATCH?") on a 160 px grid with english-32…35 + measured on the final code (subject 9.2 % vs
  19.8 %; ΔE76 45.4 vs 13.5; luma Δ 104 vs 10) → A only (B's marks are unreadable at 160 px and it needs the setup).
- Creative: new cut-paper moth, five scarfed fireflies and paper lanterns (src/moth.mjs); the moonlit meadow page with a
  red moon gate; a vertical-hinge folding flap (front in strips, back as one mirrored translucent image) as the proof.
  Gags: the hurried toss, the zigzag and BONK, dizzy stars, four buzzing crosses and one tick, lilac's bow, the escort
  up the mirror path, banner + fireworks. F-major score at 100 bpm (D-minor lost figure, palindromic mirror figure,
  count bells). Desk lamp dropped (nothing lantern-like off the page). v06 rewritten before any picture ("The lanterns
  don't match!" was untrue — lilac already matches → "Only one pair matches!"); all 16 clips matched their lines.
- Fixes during the batch: firefly head colour; moth sad brows; path colour/width; flap-back strip seams (single affine
  mirrored draw); fold-helper fireflies clipped by the page (drawn unclipped); tan band below the bookArt canvas in two
  tilt shots (fy + 960/z must stay ≤ 1920); lantern-drop discontinuity at the count landings; mint vs fold 2 timing;
  lilac's bow over tag 8; equal-distance arrows under the moth; lantern rings flashing all festival; the escort formation
  covered the banner's "2" → gate ring below the banner, yellow loops round the moth, gate shot z 1.72–1.78.
- Commands: see production/30s/2026-12-12-english-36/README.md (run_qa.sh, cut_check.py with cuts
  54,144,198,252,360,486,594,684,756,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 65 s (4 workers).
- Paths: production/30s/2026-12-12-english-36/ — tableverse-30s-english36-01.mp4 (sha256 a8bec522d20b81b471978e9712ec0f3e15e9fb60853c0e5a23192ec2b10eeb1f, 25 315 647 bytes) +
  tableverse-30s-english36-01-thumbnail.png (= frame 0, candidate A; sha256 fd9ce045…6299); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC 48 kHz stereo, full decode of the final file 0
  errors, −16.1 LUFS, −2.2 dBTP, LRA 2.5 LU; stems VO −17.3 / SFX −24.9 / music −28.3 LUFS, VO 14.7–24.0 dB above the
  music in every clip; all 16 clips + whole-file ASR match the script word for word, except a hallucinated "Five, four."
  in the 25.3–27.9 s music gap (VO stem digitally silent; nothing with VAD; stems alone give only p ≤ 0.17 non-speech
  tokens — qa/asr_gap_check.txt); VO-stem onsets +0.007…+0.034 s after plan; no clip overlaps; VO stem silent in every
  gap; captions x 195–805 / y 294–450; 9 hard cuts on the 18-frame grid (7.1–40.1×), f54 a continuous pull-back (0.8×);
  thumbnail = decoded frame 0 (PSNR 38.9 dB); fold 1 = 4 crosses + 1 tick, fold 2 = 5 ticks, count tags 2–10, banner
  clear of the fireflies — checked on contact sheet + 74 frames + stills. Machine-only listening; frame-based viewing;
  no OCR.

## 2026-12-13 batch english-37 — "Drum It Around!" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
35-episode-drum-it-around.md.
- Checks: batch 36 complete on the remote (bbc2983 = local HEAD = origin after a fetch); no 2026-12-13-english-37 path
  on the remote. Delivery history verified on the branch: 25 tracked episode MP4s (feedback-01, english13-01 …
  english36-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "four otters each grab three floating drums" = "show four groups of three" (4 × 3 = 12) is
  feedback-01's exact topic ("Four Groups of Three"); 3 × 4 = 12 was batch 22's fact; the equal-groups proposal was
  replaced in batches 17, 22, 24, 25, 27, 31, 35; drums were batch 25's counters → substantially different verified
  same-genre topic: quarter, half and whole turns — each drum BOOM turns the duck boat a quarter turn clockwise; two
  quarter turns = a half turn (faces the parade), four = a whole turn (back where it started) (England NC Y1 statutory
  whole/half/quarter/three-quarter turns; Y2 statutory quarter/half/three-quarter turns clockwise and anti-clockwise;
  Y3 statutory "two right angles make a half-turn … four a complete turn"; CCSS 4.MD.C.5a). Never taught before
  (searched quarter/half/whole turn, clockwise, rotation, right angle, compass, coordinate: only the baker's "pivot
  rotations" style note matched). The four otters with three drums each stay on screen as the setup.
- Cover: A (the worried duck figurehead facing down the river against the up-river arrows, "WRONG / WAY!") vs B (the
  dizzy duck in the full dial, "TOO / FAR!") on a 160 px grid with english-33…36 + measured on the final code (subject
  10.5 % vs 5.6 %; ΔE76 53.7 vs 35.4; luma Δ 21 vs 4) → A only (one focal point, visible tension; B is busy and needs
  the story first).
- Creative: new top-down cut-paper sea otters, drums, duck boat, swan/frog/fish mini boats and a turn dial
  (src/otter.mjs); the river page seen from above with parade arrows and a stone bridge with a crowd (src/scene.mjs).
  Gags: the worried duck, splash-and-plop drum catches, wind-up BOOMs with boom rings and a wobbling quarter turn, the
  half-turn cheer, teal and purple too excited (BOOM … "Stop!" … BOOM), wah-wah, the dizzy spiral-eyed duck and the
  otters' dropped jaws, the proof dial, teal and purple sitting on their paws, hooray, confetti, the parade departing
  under the bridge, the payoff card with half/whole mini dials. G-major score at 100 bpm (E-minor worried figure, a
  round-and-home figure for the whole turn, a half-way figure, a bare count bar, a parade march). The daytime window
  replaces the night one. sfx_horn and sfx_bigdrum now read a `pitch` param.
- Fixes during the batch: muddy dial wedge colours (cream underlay + stronger colour); "wide" brows read as a mouth when
  the boat faced up (brows only for "worried"); the duck tail looked like a crown (feather fan); the live dial flashed
  a sliver of the next wedge during each outBack wobble (`dialFill` eases without overshoot); v05 ran into teal's BOOM
  (VO + caption moved f250 → f244); the rejected payoff take v11b removed from tts.py, narration.json and the clips.
- Commands: see production/30s/2026-12-13-english-37/README.md (run_qa.sh, cut_check.py with cuts
  54,144,234,306,360,432,576,630,684,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 70 s (4 workers).
- Paths: production/30s/2026-12-13-english-37/ — tableverse-30s-english37-01.mp4 (sha256 65c5e0788aa9babf4fabe6423df6c1b44d4c1164a7b323e1c2bca7c58454ce1a, 30 132 815 bytes) +
  tableverse-30s-english37-01-thumbnail.png (= frame 0, candidate A; sha256 6eaac807…f17d); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC 48 kHz stereo, full decode of the final file 0
  errors, −16.1 LUFS, −2.1 dBTP, LRA 1.8 LU; stems VO −16.9 / SFX −25.3 / music −29.4 LUFS, VO 15.4–24.7 dB above the
  music in every clip; all 16 clips + whole-file ASR + VO-stem ASR match the script word for word (no gap
  hallucination this time); VO-stem onsets +0.007…+0.033 s after plan; no clip overlaps; VO stem silent in every gap;
  captions x 127–873 / y 294–450; 9 hard cuts on the 18-frame grid (15.4–78.3×), f54 a continuous pull-back (0.8×);
  thumbnail = decoded frame 0 (PSNR 37.5 dB); headings down → left → up → right → down per BOOM, proof dial 1–4 back to
  the start star, half dial 2 quarters pointing at the parade, payoff card half/whole — checked on contact sheet + 65
  frames + stills. Machine-only listening; frame-based viewing; no OCR.

## 2026-12-14 batch english-38 — "Level the Feast!" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
36-episode-level-the-feast.md.
- Checks: batch 37 complete on the remote (6463a61 = local HEAD = origin after a fetch); no 2026-12-14-english-38 path
  on the remote. Delivery history verified on the branch: 26 tracked episode MP4s (feedback-01, english13-01 …
  english37-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "three hedgehogs load five berries each … grouping solves the problem" (3 × 5 = 15 equal
  groups) = feedback-01's equal-groups model; 3 × 5 = 15 was batch 23's and batch 32's fact; the equal-groups proposal
  was replaced in batches 17, 22, 24, 25, 27, 31, 35, 37; other grouping ideas taken too (bundling in tens 17, making
  ten 30, sharing 32, pairs 18) → new verified same-genre topic: the meaning of the equals sign — "=" means "the same on
  both sides"; 5 + 3 = 4 + 4 (England NC Y1 statutory "read, write and interpret mathematical statements involving
  addition (+), subtraction (–) and equals (=) signs"; Y5 statutory "… understanding the meaning of the equals sign",
  non-statutory "equals sign to indicate equivalence … 13 + 24 = 12 + 25"; CCSS 1.OA.D.7; CCSS Table 1 note "always does
  mean is the same number as"). Never taught before (searched equal sign, equals sign, balance, seesaw, number bond,
  hedgehog, berr: no hits). Three hedgehogs, berries in visible groups and the lantern feast stay on screen.
- Cover: A (the table tipped hard down on the left, a steep deep-violet diagonal, worried hedgehogs, "IT'S /
  TIPPING!") vs B (Sprout hanging from the high end, "HANG ON, / SPROUT!") on a 160 px grid with english-34…37 +
  measured on the final code (subject 8.4 % vs 7.9 %; ΔE76 26.4 vs 19.0; luma Δ 44 vs 28) → A only. The first
  measurement (cream cloth: ΔE76 9.6 / 11.8) led to the deep-violet cloth and a tighter cover framing.
- Creative: new cut-paper hedgehogs (Bramble, Hazel, Sprout), berries, trays, lanterns, mice (src/hedgehog.mjs); the
  dusk clearing page, oak branch, berry bush and the hanging feast table that tilts like a balance (src/scene.mjs:
  target tilt 4° per berry of difference through a precomputed damped swing; Sprout hanging = a bigger load). Gags:
  the tipping table, Sprout hanging on and riding it over (slide whistle), "Sprout, you're not a berry!", the counts
  glowing on the trays, the wah-wah, Sprout rolling into the berry bush and back with berries on his spines, four
  flicks stepping the table level, the lanterns lighting, 5 + 3 = 4 + 4 with a big "=", confetti. D-major score at
  100 bpm (B-minor worried figure, a figure that climbs one step per berry, a palindrome under the "="). The small
  hedgehog was renamed Pip → Sprout (ASR heard "Pipped"/"Pips"; Pip was also batch 27's character).
- Fixes during the batch: Sprout's paws now stretch to the plank when hanging; one sitting position after his fall;
  Bramble and Hazel no longer nose to nose; cream cloth → deep violet (cover ΔE76 9.6 → 26.4); cover framing tightened
  and the starting tilt steepened (−22°); the flick shot widened so both trays and tags stay in frame; docs corrected
  after measuring the swing (the hook table bobs −22° → −13° → −16° rather than swinging further down).
- Commands: see production/30s/2026-12-14-english-38/README.md (run_qa.sh, cut_check.py with cuts
  54,144,252,360,414,504,594,684,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 74 s (4 workers).
- Paths: production/30s/2026-12-14-english-38/ — tableverse-30s-english38-01.mp4 (sha256 27612c666eea21eb7598060c6a6a506d232bd994acd56e1b43eff2db17864097, 24 942 632 bytes) +
  tableverse-30s-english38-01-thumbnail.png (= frame 0, candidate A; sha256 aa2a1c0b…6a37); src/, audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC 48 kHz stereo 192 kb/s, full decode of the
  final file 0 errors, −16.7 LUFS, −2.2 dBTP, LRA 3.1 LU; stems VO −16.8 / SFX −27.8 / music −27.4 LUFS, VO 14.9–24.0 dB
  above the music in every clip; all 15 clips + whole-file ASR + VO-stem ASR match the script word for word; VO-stem
  onsets +0.013…+0.034 s after plan; no clip overlaps; VO stem silent in every gap; captions x 119–881 / y 294–450;
  8 hard cuts on the 18-frame grid (12.3–157.4×), f54 a continuous pull-back (0.7×); thumbnail = decoded frame 0 (PSNR
  35.6 dB); tilt −16° for 8 vs 4, steps to level per berry, within ±0.6° from f620 before "5 + 3" (f632) — checked on
  contact sheet + 60 frames + stills + the tilt model. Machine-only listening; frame-based viewing; no OCR.

## 2026-12-15 batch english-39 — "Along, Then Up!" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
37-episode-along-then-up.md.
- Checks: batch 38 complete on the remote (fca8e14 = local HEAD = origin after a fetch, with its MP4 + thumbnail); no
  2026-12-15-english-39 path on the remote. Delivery history verified on the branch: 27 tracked episode MP4s
  (feedback-01, english13-01 … english38-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "four mice each sew three stars onto a kite" (4 × 3 = 12 equal groups) = feedback-01's exact
  model and fact ("Four Groups of Three"); 3 × 4 = 12 was batch 22's fact; the equal-groups proposal was replaced in
  batches 17, 22, 24, 25, 27, 31, 35, 37, 38 → new verified same-genre topic: coordinates in the first quadrant — a
  position on a grid is a pair of numbers, the first says how far ALONG, the second how far UP; (4, 3) ≠ (3, 4)
  (England NC Y4 statutory "describe positions on a 2-D grid as coordinates in the first quadrant", non-statutory
  "read, write and use pairs of coordinates, for example (2, 5)"; CCSS 5.G.A.1). Never taught before (searched
  coordinat, quadrant, ordered pair: only pixel-position mentions and batch 37's search note). Four mice, three stars
  each in their own kite panel (groups visible, count shown not taught), the lost owl and the kite guiding her home stay.
- Cover: A (the teary owl close at the corner of the dark nest-box frame, "WHICH / HOUSE?") vs B (the grumpy squirrel
  in the wrong box (3, 4) with the owl, "WRONG / HOUSE!") on a 160 px grid with english-35…38 + measured on the final
  code (subject 4.2 % vs 2.7 %; luma Δ 93 vs 79; ΔE76 55.7 vs 46.3) → A only. B also echoed batch 37's "WRONG WAY!".
- Creative: new cut-paper owl (baby + Mum; open, teary, happy, closed, wide, dizzy eyes; flap; hug), nest boxes, a
  grumpy squirrel in a nightcap with an acorn, four mice in pink/orange/teal/purple scarves with needles, a cream
  four-panel kite with three stars per panel in each mouse's colour (src/owl.mjs; src/hedgehog.mjs removed); the
  moonlit page, a 20-box nest frame as the grid with stumps 0–5 along and plaques 1–4 up (src/scene.mjs). Gags: the
  wrong path up 4 / along 3, knock-knock, "Oops! Wrong house!", acorn bonk, dizzy tumble, zip-zip sewing, the kite
  stepping along the stumps and up the column with the mice hopping below, Mum's hug and hearts, the squirrel's smiling
  wave, the (4, 3) card with an orange "along" arrow + mice hopping the stumps and a teal "up" arrow + plaques lighting,
  confetti stars. F-major score at 100 bpm (bar 2 climbs then repeats for "up 4 … along 3"; bar 10 the other way round;
  bare count bars so the chimes carry the counts; bar 9 rests under "Home!").
- Fixes during the batch: teary brows read as angry → sad brows; sewing close-up too small/low → z 2.0, fy 1222; the
  squirrel small and hidden by the wing → SQ_S 1.1, knock point moved left; mouse troop cramped → s 0.85, spacing 42;
  the kite tail covered the stumps → the tail streams back-left; the squirrel's wave still held the acorn → acorn
  option; giggle SFX moved f650 → f676. New continuous camera clamp in scene.mjs (fx clamped to
  [BOOK.x + 540/z, BOOK.x + BOOK.w − 540/z], 540 when the page is narrower than the screen) — no snap at z 1.06.
  TTS wording: "Four along!" → "Four! Along!", "onto a kite" → "on a big kite", "Four along, three up" → "Four along,
  then three up."
- Commands: see production/30s/2026-12-15-english-39/README.md (run_qa.sh, cut_check.py with cuts
  54,126,252,396,504,594,684,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 81 s (4 workers).
- Paths: production/30s/2026-12-15-english-39/ — tableverse-30s-english39-01.mp4 (sha256 7f19d8bb8c9de6d9e639b2edf304e01a4e87b647566bb57cb6782f4cb4ed50a3, 23 954 245 bytes) +
  tableverse-30s-english39-01-thumbnail.png (= frame 0, candidate A; sha256 1f2b762d…f2ae, 2 238 780 bytes); src/,
  audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC LC 48 kHz stereo 194 kb/s, full decode of the
  final file 0 errors, −16.3 LUFS, −2.2 dBTP, LRA 2.8 LU; stems VO −16.9 / SFX −26.3 / music −27.4 LUFS, VO 13.8–24.3 dB
  above the music in every clip; all 16 clips transcribe to the script alone (v05 "sew" → homophone "so"); VO-stem
  onsets +0.007…+0.034 s after plan; no clip overlaps; VO stem silent in every gap (peaks 0.000000); captions x 119–881 /
  y 294–450; 7 hard cuts on the 18-frame grid (10.3–149.3×), f54 a continuous pull-back (0.9×); thumbnail = decoded
  frame 0 (PSNR 40.0 dB); the kite centre sits on each grid point (0,0) → (4,0) → (4,3) and the wrong path ends at
  (3, 4) — checked in code, on the contact sheet and on 69 frames. The whole-file long-form ASR drops "Home!" (22.06 s)
  although the VO stem, a 20.0–23.2 s excerpt of mix.wav and of the MP4 audio, and a whole-file VAD transcript all
  contain it (qa/asr_vad_check.txt) → a Whisper segmentation artefact, not a mix problem. Machine-only listening;
  frame-based viewing; no OCR.

## 2026-12-16 batch english-40 — "Colder Than Zero!" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
38-episode-colder-than-zero.md.
- Checks: batch 39 complete on the remote (db3ff40 = local HEAD = origin after a fetch, with its MP4 + thumbnail); no
  2026-12-16-english-40 path on the remote. Delivery history verified on the branch: 28 tracked episode MP4s
  (feedback-01, english13-01 … english39-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "six little penguins each carry two ice bricks" (6 × 2 = 12 equal groups / pairs) =
  feedback-01's equal-groups model; 6 × 2 was batch 30's key step; pairs/twos in batches 18, 26, 34, 36; the
  equal-groups proposal was replaced in batches 17, 22, 24, 25, 27, 31, 35, 37, 38, 39 → new verified same-genre topic:
  negative numbers in context — count back through zero on a thermometer, 2, 1, 0, −1, −2, −3; zero is not the bottom
  (England NC Y4 statutory "count backwards through zero to include negative numbers"; Y5 "interpret negative numbers
  in context … including through zero"; Y6 non-statutory "… for measures such as temperature"; CCSS 6.NS.C.5). Never
  taught before (searched negative, minus, below zero, thermomet, temperat, count back, through zero, °C: only batch
  14's "ten groups minus one" and code comments). Six penguins with two bricks each (groups visible: two per head, then
  six wall columns of two in scarf colours; count shown not taught) and the cracked stage they rebuild stay. Caveat:
  penguins + a stage appeared in batch 26 (penguin theatre, hats × scarves) — new question, mechanism and setting here.
- Cover: A (the crying hero penguin close, "IT'S / MELTING!") vs B (the thermometer at 3 °C + a panting, sweating sun,
  "TOO / WARM!") on a 160 px grid with english-36…39 + measured on the final code (subject 15.4 % vs 12.1 %; luma Δ 3 vs
  34; ΔE76 10.0 vs 24.6) → B only. Frame 0 is the film's opening shot (nothing staged for the cover).
- Creative: new cut-paper penguins in six scarf colours, slush/hard ice bricks with snowflake tags, a jelly-slush blob,
  a snow cloud (sleep/awake/ah/choo/happy), a hot paper sun (src/penguin.mjs; src/owl.mjs removed); the polar page,
  the ice stage with a cracked sagging slab and a six-column wall, the thermometer as a vertical number line (54 px per
  degree), frost, puddle, spotlights (src/scene.mjs). Gags: drips and tears, the slush flop, the snoring cloud tickled
  with a feather on a fishing rod, "ah… ah…" ACHOO ×6 (one degree per sneeze), a party horn at zero, head scratching at
  "Is zero the bottom?", frost crackle, bricks slotted two by two, the slab springing level, hop-on, spotlights,
  "Showtime!", dancing, confetti snowflakes; payoff tags −1, −2, −3 pop on the spoken numbers. G-major score at 100 bpm
  (bare count bars so the descending chimes carry 2, 1, 0 / −1, −2, −3; a march in pairs; a bar stepping down below 0).
  New SFX: drip, tickle, inhale, sneeze, dchime (descending), frost, spot.
- Fixes during the batch: first layout too small (penguins covering the wall, tiles over the pillar) → stage raised,
  bigger penguins and bricks, the thermometer's own tags pop at the payoff; cover A's three identical penguins → hero
  steps forward (still lost on contrast); the cover sun smiled → panting hot face; confetti covered the "−3" tag →
  confetti never over the thermometer; the payoff line (5.0 s) split into p1 + p2 to sync the tags; "Showtime!" masked
  by the six hop-on pops in the first render (absent from the whole-file ASR, present in the VO stem) → spotlights and
  the line moved after the pops (SPOT 630, v08 f632), jackpot f801 after the last number, "hmm" f353 out from under v05;
  full re-render.
- Commands: see production/30s/2026-12-16-english-40/README.md (run_qa.sh, cut_check.py with cuts
  54,144,198,252,450,522,612,666,810 and beat 18, asr_windows.py, stems_check.py). Render ≈ 101–105 s (4 workers).
- Paths: production/30s/2026-12-16-english-40/ — tableverse-30s-english40-01.mp4 (sha256 0e117b985344a7b18492a160cee910e17cd5bbc4c949d08bc6d90c9357a7f77c, 24 953 980 bytes) +
  tableverse-30s-english40-01-thumbnail.png (= frame 0, candidate B; sha256 4561fd59…28ed, 2 043 791 bytes); src/,
  audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC LC 48 kHz stereo 192 kb/s, full decode of the
  final file 0 errors, −16.4 LUFS, −2.2 dBTP, LRA 2.5 LU; stems VO −17.1 / SFX −27.6 / music −29.1 LUFS, VO 12.6–28.0 dB
  above the music in every clip; all 17 clips transcribe to the script alone ("Brrr" → "B-R-R-R") and the whole-file
  transcript is the full script; VO-stem onsets +0.025…+0.034 s after plan; no clip overlaps; VO stem silent in every
  gap (peaks 0.000000); captions x 122–878 / y 294–450; 8 hard cuts on the 18-frame grid (15.1–56.8×), f54 a
  continuous pull-back (0.8×), the push-in and page turn smooth ramps; thumbnail = candidate-B still byte for byte, vs
  decoded frame 0 PSNR 37.3 dB; the level marker sits on 3, 2, 1, 0, −1, −2, −3 in turn (code + stills). Machine-only
  listening; frame-based viewing; no OCR.

## 2026-12-18 batch english-41 — "Not Ivy, IV!" (delivered)
Brief (verbatim), checks, topic decision, cover comparison, history table, script, sources:
39-episode-not-ivy-iv.md.
- Checks: batch 40 complete on the remote (d13d7d1 = local HEAD = origin after a fetch, with its MP4 + thumbnail); no
  2026-12-18-english-41 path on the remote. Delivery history verified on the branch: 29 tracked episode MP4s
  (feedback-01, english13-01 … english40-01) + the unrelated first test output/tableverse-30s.mp4.
- Topic decision: proposal "three raccoons each load four lanterns onto a night train" (3 × 4 = 12 equal groups) =
  feedback-01's "Four Groups of Three" (4 × 3, then 3 groups of 4) and batch 22's 3 × 4 = 12; the equal-groups proposal
  was replaced in batches 17, 22, 24, 25, 27, 31, 35, 37, 38, 39, 40 → new verified same-genre topic: reading Roman
  numerals — I = 1, V = 5; I before V takes one away (IV = 4), I after V adds one (VI = 6) (England NC Y3 statutory
  "… using Roman numerals from I to XII"; Y4 statutory "read Roman numerals to 100 (I to C) …"; Y5 "read Roman numerals
  to 1000 (M) …"; CCSS has none). Never taught before (searched "roman", "numeral": only ordinary digits and code).
  Three raccoons, four lanterns each and the night train stay (groups visible: four lanterns on each carriage's four
  hooks in the raccoon's colour, the windows glow, a "4" over each carriage; count shown not taught). Caveats: raccoons
  in batch 29 (party, pictogram), trains in batches 23 (clock) and 28 (area), lanterns on wagons in batch 34 — new
  question, mechanism and setting here. A 24-hour-clock idea was dropped (too close to batch 23's train + clock).
- Cover: A (close on the puzzled red raccoon under the gold "IV" plaque, "WHAT'S / IV?") vs B (the dark train + three
  raccoons with unlit lanterns, "NO / LIGHTS!") on a 160 px grid with english-38…40 (qa/cover_grid160.png) + measured
  on the final code (subject 6.6 % vs 16.2 %; luma Δ 56 vs 44; ΔE76 29.7 vs 25.2) → A only. Frame 0 is the film's
  opening shot.
- Creative: new cut-paper raccoons (mask, striped tail, neckerchiefs red/teal/yellow, dizzy eyes, an ivy crown), paper
  lanterns (dim/lit), ivy leaves and bunches, train wheels, steam puffs (src/raccoon.mjs; src/penguin.mjs removed); the
  moonlit station page, the night train (plaques, lantern rails with four hooks, windows that light, an engine with a
  headlamp), crates, the thought bubble, the proof card, the "4" badges, two stacked payoff cards over the train rolling
  away (src/scene.mjs). Gags: head scratching, "Ivy?" (light bulb, scamper, tug, ivy toss, a puff of leaves, ivy out of
  every window, an ivy crown kept all film), "Six?" (letters swap in a thought bubble, six lanterns on four hooks, the
  rail snaps, a bonk, dizzy stars), the I hopping in and kicking a lantern to the dizzy raccoon, "All aboard!" (hops in,
  waving at the windows, whistle, steam). B-flat-major score at 100 bpm (a rest for "Ivy?", a stop at the snap, thin/bare
  bars under the count chimes, three groups of four rising notes). New SFX: steam, rustle, leafburst, swish, flick,
  toot (+ quiet options for clink and chug).
- New tools: src/craft.mjs spacedText/spacedWidth (Fredoka kerns "IV" into an "N" shape: IV/VI are drawn letter by
  letter with a 0.13 em gap in label, measure and the headline); qa/sfx_vo_overlap.py (every SFX's audible span vs the
  narration spans; flags one-word lines); qa/asr_clip_windows.py (each line cut from the MP4 with its neighbouring gaps
  and transcribed alone).
- Fixes during the batch: "IV" read as "N" → letter gap; proof card too wide → narrower, centred, camera eased; the
  kicked lantern flew off-frame → it flies to the bonked teal raccoon; loading shot too wide → closer, bigger lanterns,
  "4" badges; payoff side-by-side cards too small and a tiny far train shown while the real one was still in view →
  stacked IV/VI cards with large lanterns over the real train rolling away (far train removed); weak ivy gag → ivy out of
  the windows; SFX moved off "Ivy?", "Six?", "All aboard!", "V is five." and the payoff's "less"/"more" (sound plan
  re-timed: ivy run, six tosses, snap/bonk, five pops after "V is five.", I hop, kick, board after the line, short
  chug); "Three!"/"Four!" ran together (0.03 s) → counts on an even 17-frame beat (422/439/456/473), v09 f492; full
  re-render.
- Commands: see production/30s/2026-12-18-english-41/README.md (run_qa.sh, sfx_vo_overlap.py, cut_check.py with cuts
  126,216,306,522,612,666,810 and beat 18, asr_windows.py, asr_clip_windows.py, stems_check.py). Render ≈ 66–69 s (4
  workers).
- Paths: production/30s/2026-12-18-english-41/ — tableverse-30s-english41-01.mp4 (sha256 76f3a83042281e69b90b6f9f513a4f97489b9abbd6bfff7803b19e7d9a1f61de, 20 121 125 bytes) +
  tableverse-30s-english41-01-thumbnail.png (= frame 0, candidate A; sha256 b60e80e6…17bb, 2 263 599 bytes); src/,
  audio/, qa/, README.md.
- Verified: 30.000 s, 900 frames, H.264 High yuv420p (BT.709 tags), AAC LC 48 kHz stereo 193 kb/s, full decode of the
  final file 0 errors, −16.5 LUFS, −2.2 dBTP, LRA 2.7 LU; stems VO −17.0 / SFX −26.7 / music −27.3 LUFS, VO 14.7–26.5 dB
  above the music in every clip; all 18 clips transcribe to the script alone; the whole-file transcript is the full
  script except "Six?" (v05), which long-form Whisper skips in the mix AND the clean VO stem (no SFX on it; heard as
  "6." in its own window of the delivered MP4); VO-stem onsets +0.007…+0.034 s after plan; no clip overlaps; VO stem
  silent in every gap; captions x 208–792 / y 294–450; 7 hard cuts on the 18-frame grid (20.3–171.3×), the pull-back,
  card pop-ins and page turn smooth ramps; thumbnail = candidate-A still byte for byte, vs decoded frame 0 PSNR 37.2 dB;
  five lanterns under V, the I to its left, four left after one goes; IV card 4 + empty slot, VI card 6 (code +
  frames). Machine-only listening; frame-based viewing; no OCR.

## Unresolved / next
- Await user review of english20-01 … english41-01 (all attached in chat and pushed). No further episode started.
- Briefs 20–41 each repeated covered maths; replacements are documented in context/18–39. Any next brief must also differ
  from batch 41's Roman-numerals subject (a moonlit station, a night train whose plaques ask for IV lanterns, three
  raccoons, "Ivy?" and an ivy toss, "Six?" and a snapped lantern rail, V is five, I before V takes one away, IV = 4 and
  VI = 6, three raccoons hanging four lanterns each, all aboard), batch 40's negative-numbers subject (a melting ice stage on a polar sea, a thermometer counted back through zero
  2, 1, 0, −1, −2, −3, "Is zero the bottom?", a sweating sun, a sneezing snow cloud tickled with a feather, six
  penguins with two ice bricks each, a showtime), batch 39's coordinates subject (a lost little owl, a moonlit nest-box frame as the grid, (4, 3) vs (3, 4), a
  grumpy squirrel in the wrong box, four mice sewing three stars each on a kite, "along, then up"), batch 38's
  equals-sign / balance subject (three hedgehogs, berries, a hanging feast table as a balance, lantern
  feast at dusk, 8 vs 4 not the same, 5 + 3 = 4 + 4), batch 37's quarter/half/whole-turn subject (duck boat facing the wrong way, four otters, drums as BOOM turns,
  river parade, turn dial, 2 quarters = half, 4 = whole), batch 36's line-symmetry fold subject (lost moth, five fireflies, paper lanterns, moon festival, mirror twins,
  5 pairs = 10), batch 35's coin-value subject (three tiny dragons, glowstone vending machine, parade float, 4 × 2 / 4 × 5 /
  4 × 10), batch 34's jumps-vs-posts number line (fox, lantern bridge, night), batch 33's repeating-pattern /
  3-times-table kite-and-squirrel meadow subject and batch 32's fair-sharing / fractions-of-a-set croc subject (core
  question, setting, mechanism) and from earlier topics.
- Format reminder (batch 22 rule, re-applied in batch 35): at most one frame-0 headline + the current caption; no
  equation text before the payoff.
- "Uh-oh" transcribes as "Oh" in the english-34 full mix (clean in stems); if a human listen finds it unclear, re-time
  or re-voice v06 and remux (picture unaffected).
- Start the next episode from english-41's src/render.mjs (same as english-39's/40's) (carries english-32's BT.709 colour-matrix fix);
  english-41's craft.mjs adds the IV/VI letter gap (spacedText). Camera note:
  english-39's, english-40's and english-41's scene.mjs clamp fx continuously to the page ([BOOK.x + 540/z, BOOK.x + BOOK.w − 540/z], 540 when the
  page is narrower than the screen), so the old "keep fx at 540 when z crosses 1.06" snap no longer applies there; earlier
  episodes' scenes still need it. Run QA cut_check with the actual SHOTS list; every hard cut must be a multiple of the
  beat. bookArt is only 1920 tall: keep fy + 960/z ≤ 1920.
- The whole-file ASR can hallucinate words over long music-only gaps (english-36: "Five, four." at 25 s) and can drop
  short words after a pause (english-39: "Home!" at 22.06 s); confirm with the VO stem (gap check / stem ASR), a VAD
  re-transcription and an excerpt transcription before treating it as a mix problem.
- SFX that coincide with a short spoken word can hide it from the whole-file ASR (english-40: six hop-on pops on
  "Showtime!"); keep dense SFX clusters off one-word lines.
- Keep SFX off one-word lines from the start: run qa/sfx_vo_overlap.py (english-41) after every audio build. Long-form
  Whisper can still skip a lone one-word question with no SFX on it (english-41: "Six?" missing from both the mix and
  the clean VO stem); confirm with qa/asr_clip_windows.py on the delivered MP4 before treating it as a mix problem.
