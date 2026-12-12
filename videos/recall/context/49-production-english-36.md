# 49 — English-36 (2026-12-12 batch 36): "Why is this pipe bent?" (how the U-bend under a sink keeps sewer gas out)

**Output:** `videos/recall/production/30s/2026-12-12-english-36/recall-30s-english36-01.mp4` + separate vertical thumbnail
`recall-30s-english36-01-thumbnail.png` (= frame 0 + Recall pill above the title, as E29–E35).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 36 • 2026-12-12-english-36 • recall. Produce one fresh 30-second English app video. How a toilet cistern float stops the water.
  Show a clean cutaway from flush to valve closure in the approved Recall style. Check actual delivered topic history and use a
  substantially different verified same-genre subject if this repeats."
- Keep the approved format and app feedback; two truthful 160 px thumbnail concepts, the strongest as frame zero (striking focal point,
  sparse large text); clear hook, animated visual proof, useful payoff, short relevant CTA; English narration and upper-safe-area English
  captions; licensed or original music below speech; 30.000 s 1080x1920 H.264/yuv420p + AAC; verify full decode, audio, captions and
  representative frames; push the MP4 and first-frame thumbnail; preserve previous outputs; report commit and QA.

## Topic check → replaced (why)
The cistern-float topic **repeats E27** (2026-11-30, "Who turns the water off?": the float rides up, its arm pivoted at the valve presses a
plunger + washer onto the inlet, leverage against the supply pressure, flush → float drops → refill). Replaced by a substantially
different, verified same-genre subject: **how the U-bend (trap) under a sink keeps sewer gas out** — a plumbing cut-away from flow to
closure, but the closure is the water itself (no float, lever or valve). No drain-trap / U-bend / sewer-gas / trap-seal topic in F01–E35.

## Order of work (facts)
- No prior work active (E35 complete and pushed, ffdc92d). Folder scaffolded from E35; sources gathered by two research sub-agents while the
  narration and timeline were made; the City of Phoenix and University of Pittsburgh PDFs were read locally (pdftotext).

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why is this pipe bent? | 1.19 |
| l02 | 2.25 | Your sink drains to the sewer, but it doesn't stink. The secret is this bend. | 4.32 |
| l03 | 6.90 | Pour water in, and it pushes the old water out. | 2.76 |
| l04 | 10.00 | When it stops, the dip stays full. | 1.65 |
| l05 | 12.05 | Sewer gas comes up the drain, but it can't get past the water. | 3.29 |
| l06 | 15.75 | So the water is the seal. No valve, no moving parts. | 3.14 |
| l07 | 19.30 | Leave it unused, and it can dry out and let the smell in. Run the tap to refill it. | 4.95 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR rewording: "The trick is this U." was heard as "The trek is this you." → "The secret is this bend.")

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-12)
- **City of Phoenix Water Services, Guidance Supplement 9** [raw]: the trap's standing water is "a barrier against sewer gas … entering
  your home through the sink drain"; it "may have evaporated due to infrequent use"; pouring water restores "a full water seal".
- **University of Pittsburgh EH&S 03-010 "Dry Sink Traps"** [raw]: traps are water-filled "to create a seal"; "Without the water seal …
  sewer gas is drawn into the room"; run or pour water to keep traps from drying out.
- **IPC 2024** [fetch]: §1002.4 liquid seal 2–4 in; §1002.4.1 evaporation; §1002.3 "Traps that depend on moving parts to maintain the
  seal" are prohibited; §1002.2 self-scouring; ch. 2 depth of trap seal; §901.2 venting. **ICC Building Safety Journal** (2026-05-26) and
  **South Davis Sewer District** (2026-01-19) [fetch] as support.
- **Facts vs assumptions:** gas drawn as violet puffs (invisible in reality); old water drawn darker; the drying is a time-lapse (no rate
  claimed); sizes, speeds and the level trap arm illustrative; the vent is drawn, not narrated.

## CTA
Same verified wording as E13–E35: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A the whole trap at 3/4 view: a bold blue U of water in lime cut edges, violet gas pressing on
  it, title over the top; B close-up of the gas cloud on the outlet's water, title on dark space) compared at 160 px beside E33–E35
  (`qa/frame0_candidates_phone_grid.png`); **A** chosen (the U reads instantly as the bent pipe the title asks about; B's crop hides the
  bend and reads as an abstract curve).
- **Colour code:** water blue (old water darker during the push), gas violet, lime = cut edges and the seal (surface lines, level lines).
- **Proof:** pour (old water pushed over the weir) → stays full → gas stops at the water → the seal (weir and dip lines) → unused: dries
  below the dip, gas rushes through and out of the drain → the tap refills it, gas stops again. Foley is timed from the renderer's water
  events (tap on/off, stream hits, seal break, refill).
- **Preview fixes:** the giant tap's neck was a flat arc (rebuilt as a half-loop gooseneck); gas puffs too pale on the light pipe interior
  (stronger violet, darker interior); café face under the caption (camera aimed higher); a pan down to the trap swept the face through the
  caption (replaced by a hard cut to an under-sink shot); slanted seal lines (front view, lines drawn level); a see-through gap where the
  arm joins the stack (the arm now reaches into the open stack); foley too loud under l03/l05/l07 (beds lowered to ≥ 15 dB below voice); after the first full render, smell puffs drifted up
  into the caption band at ~22.5–24.5 s (the escaping gas now spills sideways over the basin rim and fades; full re-render).

## Skill adjustments learned this round
- To show a moving dye front in a liquid along a bent pipe, colour a strip mesh per vertex by arc length and clip the levels per leg.
- Never pan a café shot down through the caption band; cut instead.

## Progress
- 2026-12-12: topic replaced (E27 repeat); sources verified; narration (one ASR rewording); trap cut-away + gas simulation + café sink;
  two frame-0 candidates (A chosen); preview passes; foley + mix; full render 1 passed all checks; visual review found the escaping smell rising into the caption band → path
  kept below it; full render 2 (final) passed all checks first time; final QA passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- MP4 sha256 `52c087beedc35c17f50316045f087b75a9dc5e581ec1abd315f9dd5f6d3f62fc`, 7,692,141 bytes; thumbnail sha256
  `4df6147bae7afa07a689a229abbec8fddac2f68135835ac32ea4af4497444dfa`.
- 25/25 automated checks; H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz
  stereo; full decode with empty stderr; −14.7 LUFS, −1.6 dBTP, LRA 3.2, 0 clipped samples; voice over bed +15.2…+20.2 dB.
- ASR WER 0.0; narration sync within 0.1 ms on all 8 lines; 15 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- Frame 0 = thumbnail (mean abs. diff 1.43/255 outside the pill rows); longest static run 7 frames; luma 54.6/75.1/131.9.
- Limits: audio not heard by ear; motion judged from decoded frames; gas drawn visible; drying is a time-lapse (no rate claimed).
