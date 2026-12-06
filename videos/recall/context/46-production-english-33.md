# 46 — English-33 (2026-12-06 batch 33): "Why only this key?" (why only the right key turns a pin-tumbler lock)

**Output:** `videos/recall/production/30s/2026-12-06-english-33/recall-30s-english33-01.mp4` + separate vertical thumbnail
`recall-30s-english33-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29–E32).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 33 • 2026-12-06-english-33 • recall. Produce one fresh English 30-second video … Topic: Why a thermos keeps tea hot, shown as a
  cutaway that isolates the vacuum gap. Approved Recall learning style, no quiz. Verify against actual app delivery history and replace a
  repeat with a substantially different verified same-genre topic."
- Two truthful first-frame thumbnail concepts compared at 160 px, the winner used as frame zero (one strong focal point, immediate visual
  tension, spare large text); hook, build and visual proof, practical payoff, short relevant CTA; English VO and upper safe-area captions;
  original music below narration; purposeful motion; 30.000 s 1080x1920 H.264/yuv420p AAC; check full decode, representative frames, audio
  and captions; commit and push the MP4 and first-frame thumbnail without overwriting past work; report paths, commit and QA.

## Topic check → replaced (why)
The thermos/vacuum-gap topic **repeats E18** (2026-11-15, "A mirror for heat: why a thermos has shiny walls inside" — three heat routes,
vacuum gap stops conduction/convection, silver walls bounce infrared, the top is the weak spot). Replaced, as the brief requires, by a
substantially different verified same-genre subject: **why only the right key turns a pin-tumbler lock** (an everyday mechanism cut-away,
not covered in F01–E32; E31's seat-belt pawl and E28's tape-measure shoe are different mechanisms).

## Order of work (facts)
- No prior work active (E32 complete and pushed, f503d49). Environment intact; disk 56 GB free. Sources researched by a sub-agent (how-it-
  works only; no picking/bypass material) while the folder and geometry were built; checkpoints pushed before the full render.

## Final script (80 words incl. the CTA, 23.0 s of speech before the CTA; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98; per-line ASR matched first time)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why only this key? | 0.94 |
| l02 | 2.30 | The wrong key won't budge. This one turns. | 2.31 |
| l03 | 5.10 | Inside, a plug sits in a fixed shell. | 1.98 |
| l04 | 7.45 | Springs push stacks of pins down across the gap between them. | 3.25 |
| l05 | 11.10 | Each stack is split in two, and the bottom pins differ in length. | 3.46 |
| l06 | 15.05 | The right key lifts every split exactly to the gap. | 2.99 |
| l07 | 18.40 | Nothing crosses it, so the plug can turn. | 2.33 |
| l08 | 21.30 | A copy with one bad cut leaves a pin across, and it jams. | 3.61 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-06)
- **L. Yale Jr., US 31,278 (1861):** springs force the pistons and drivers across; drivers across the joint "prevent it from revolving"; the right
  key brings them to "the intersection of the bolt and the case"; cuts "varied in depth"; "any key except its own".
- **L. Yale Jr., US 48,475 (1865, OCR):** pieces "of different lengths … all in the same line … flush with the periphery of the cylinder".
- **Dolev US 8,950,226:** plug in a body; plug and driver pins of varying lengths; the correct key aligns the touching faces with the shear line
  and the plug rotates; otherwise "at least one … will cross over the shear line and prevent rotation". **Newfrey US 7,104,098:** a cam on the
  plug drives the bolt; drivers block the shear line. **Sloth US 8,646,299.** **ALOA:** "Worn or poorly duplicated key".
- **Facts vs assumptions:** generic 5-pin lock without security features; pin lengths, cuts and the copy's error illustrative; history not narrated.

## CTA
Same verified wording as E13–E32: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A right lime key with every stack on the shear line; B wrong grey key with two red jams) compared at
  160 px beside E30–E32 (`qa/frame0_candidates_phone_grid.png`); **A** chosen for immediate legibility (and truthful to "THIS KEY"); the hook
  starts on it, swings to the front and turns the plug.
- **Proof:** plug and shell, springs pushing drivers across the gap, split stacks with different key-pin lengths, the right key lifting every
  split to the shear line, the plug and cam turning. **Practical payoff:** a copy with one bad cut leaves a pin across and jams.
- **Preview fixes:** the plug half-cylinder faced the camera (wrong half), over-bright brass (darkened), the 90° turn was unreadable in the
  section (hook and turn shots now view the plug face with its lime index mark), café framing (closer on the box, face kept below the caption).

## Skill adjustments learned this round
- A rotation about the viewing plane's axis is unreadable in a section view; cut to (or swing to) a view of the rotating face with a mark.

## Progress
- 2026-12-06: topic replaced (E18 repeat); sources verified; two frame-0 candidates (A chosen); narration (ASR matched first time); scene +
  choreography; preview passes; mix −14.65 LUFS, −1.6 dBTP, voice +16.3…+20.0 dB; checkpoints pushed; full render (all checks passed); one framing fix via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `79e04892…6c68`, 9,678,501 bytes; thumbnail sha256 `28b04ced…97cd`.
- 25/25 automated checks pass; narration sync (all 9 lines within 0.1 ms) and caption sync (13 groups, 0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.7 LUFS, −1.6 dBTP, LRA 2.2, 0 clipped samples; ASR WER 0.0; voice +16.3…+20.0 dB; pill captions y 342–465, frame-0 hook y 354–591;
  longest static run 14 frames.
- Thumbnail: two candidates compared at 160 px; A exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.53/255); final
  thumbnail re-checked at 160 px beside E31/E32.
- Visual-review fix: café caption touching the eyebrows (camera pulled back); partial re-render of frames 65–148 (neighbouring frame files
  not rewritten), re-mux, QA re-run.

## Publishing caption
`production/30s/2026-12-06-english-33/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-06-english-33 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
