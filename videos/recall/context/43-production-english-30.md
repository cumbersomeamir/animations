# 43 — English-30 (2026-12-03 batch 30): "Why the click?" (how a click torque wrench tells your hand to stop)

**Output:** `videos/recall/production/30s/2026-12-03-english-30/recall-30s-english30-01.mp4` + separate vertical thumbnail
`recall-30s-english30-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "NEXT EPISODE — English batch 30, authorized 3 December … Make one new episode, preserve earlier outputs and let any active prior render
  finish. How a click torque wrench tells your hand to stop. Show a clean mechanical cutaway and verify the mechanism."
- "Thumbnail: macro of the wrench and released spring, WHY THE CLICK?" Two distinct frame-zero candidates compared at 160 px; one dominant
  subject, bold silhouette, high contrast, very large 2–5 word hook, immediate payoff in the opening scene.
- If repeated, choose a substantially different subject with a fresh truthful cover; keep app visuals, branding, feedback, English VO and
  captions, original music, safe text placement, purposeful motion, brief CTA; 30.000 s 1080x1920 H.264/yuv420p AAC; full decode and QA;
  thumbnail and source notes; push; no paid APIs, Blender or social publishing.

## Order of work (facts)
- No prior render active (E29 complete and pushed, 9896518). Environment intact; disk 57 GB free. Sources researched by a sub-agent while
  the folder and geometry were scaffolded (checkpoint 1 pushed on the stop hook's request); checkpoint 2 before the full render.

## Topic check → topic kept (why)
No delivered episode (F01–E29) covers torque wrenches or trip mechanisms. Different from E26 (rotating cam) and E29 (pencil clutch).

## Final script (89 words incl. the CTA, 26.4 s of speech; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98; per-line ASR matched)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why the click? | 0.72 |
| l02 | 2.25 | Set it, pull, and at the right torque it clicks. Then you stop. | 3.28 |
| l03 | 5.75 | Inside the tube, a strong spring pushes a plunger. | 2.87 |
| l04 | 8.80 | It traps a small block against the end of the head's pivot arm. | 3.10 |
| l05 | 12.10 | That holds the head straight, in line with the tube. | 2.54 |
| l06 | 14.85 | Above the setting, the arm wins: it tips the block, pivots, and smacks the tube. Click. | 5.09 |
| l07 | 20.15 | Turning the handle squeezes the spring, so it takes more torque to click. | 3.78 |
| l08 | 24.15 | Let go, and the spring resets it. | 1.73 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(l05 first read "That keeps the head in line with the tube." (5.3 words/s, too fast); l06 first began "Past the setting" — ASR heard "Pass".)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-03)
- **Snap-on, US 7,174,818:** spring-loaded cam plunger traps "a trip block or pawl" against the inner end of the pivot arm; holds the arm
  "aligned substantially coaxially with the tube until the applied torque reaches a level which causes the pivot arm to overcome the
  spring force and pivot, moving its inner end laterally to tip the trip block, camming the cam plunger rearwardly … and allowing the inner
  end of the pivot arm to strike the inner surface of the tube, creating the click"; "When torque is released, the spring drives the parts
  back"; spring pre-compression sets the click torque.
- **CDI US 4,207,783; Tohnichi US 5,617,766; Livermont US 2,887,921** (support); **Snap-on / CDI / Tohnichi instructions** ("Stop pulling and
  allow the wrench to reset"; set by rotating the handle); **ISO 6789-1:2017** (Type II: "physical impulse, with or without audible signal").
- **Facts vs assumptions:** generic trip-block design (makers name parts differently; other types exist); swing angle not in any source
  (drawn small, exaggerated); proportions compressed.

## CTA
Same verified wording as E13–E29: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A rolled diagonal macro at the click; B low close-up of the tube end) compared at 160 px beside
  E27–E29 (`qa/frame0_candidates_phone_grid.png`); **A** chosen and exported (rationale in `docs/STORYBOARD.md`). The hook animates that
  framing: the spring resets the block, then it clicks again, then the camera reveals the whole wrench.
- **Proof:** spring + plunger, trip block + pivot arm, the head held in line (dashed axis), slow-motion break-over and strike ("CLICK!").
  **Payoff:** turning the handle squeezes the spring (more torque to click), and letting go resets it.
- **Preview fixes:** tight first candidates (wider macro), the arm's tip could not reach the tube (striker added), wide shots off-centre
  (axis-centred at a longer distance), the base block cluttering the macro (hidden for the hook).

## Skill adjustments learned this round
- For a rolled diagonal wide shot, keep the axis offset near zero and pull the camera back; the offset that clears the caption in a close-up
  pushes a long object into a corner when wide.
- Voice-over-bed below 16 dB can come from a long pause inside a line (silence lowers the line's voice average), not from loud effects.

## Progress
- 2026-12-03: topic kept; sources verified; two frame-0 candidates (A chosen); narration (two rewrites); scene + choreography; preview
  passes; mix −14.59 LUFS, −1.6 dBTP, voice +15.9…+18.8 dB; checkpoints pushed; full render (one check failed: static run); fixed via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `f77621d1…ddb9`, 7,881,952 bytes; thumbnail sha256 `c4e312f9…435f`.
- 25/25 automated checks pass; narration sync (all 9 lines within 0.1 ms) and caption sync (14 groups, 0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.6 LUFS, −1.5 dBTP, LRA 2.3, 0 clipped samples; ASR WER 0.0; pill captions y 342–465, frame-0 hook y ≈ 354–591 (deliberately large).
- Thumbnail: two candidates compared at 160 px; A exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.39/255); final
  thumbnail re-checked at 160 px beside E28/E29.
- Fix after the full render: `no_static_run_over_2s` failed (2.3 s still in the wide "in line" shot); the bolt now turns while the head
  stays in line; partial re-render of frames 360–440, neighbours md5-identical, re-mux, QA re-run → 25/25, longest static run 16 frames.

## Publishing caption
`production/30s/2026-12-03-english-30/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-03-english-30 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
