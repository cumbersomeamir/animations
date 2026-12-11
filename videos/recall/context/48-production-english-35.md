# 48 — English-35 (2026-12-11 batch 35): "Why does this peel?" (why a hook-and-loop fastener holds sideways but peels open)

**Output:** `videos/recall/production/30s/2026-12-11-english-35/recall-30s-english35-01.mp4` + separate vertical thumbnail
`recall-30s-english35-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29–E34).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 35 • 2026-12-11-english-35 • recall. Produce one fresh 30-second English app video on How the Y-shaped zipper slider joins two
  rows of teeth. Check actual delivered history for repeats and replace with a fresh same-genre angle if needed."
- Keep the approved format and feedback; two truthful 160 px cover candidates, the stronger used as frame zero; immediate hook, visual
  proof, payoff, short app CTA; English VO and upper-safe-area English captions; licensed or original music; 30.000 s 1080x1920
  H.264/yuv420p AAC; verify full decode, audio and representative frames; push the MP4 and first-frame thumbnail; keep all old outputs;
  report commit and QA.

## Topic check → replaced (why)
The zipper-slider topic **repeats E25** (2026-11-27, "Same slider, opposite jobs": the slider's Y channel, slanted walls pressing the
staggered rows together so each bump nests in the next hollow, the wedge splitting them). Replaced, as the brief requires, by a fresh
same-genre subject: **why a hook-and-loop fastener holds hard when pulled sideways but peels open easily** (another everyday fastener
cut-away; not covered in F01–E34; E32's magnetic gasket and E33's lock are different mechanisms).

## Order of work (facts)
- No prior work active (E34 complete and pushed, edc489b). Folder scaffolded from E34; sources researched by a sub-agent while the cut-away
  was built; checkpoint bdc12f6 pushed before the full render.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why does this peel? | 0.96 |
| l02 | 2.25 | Tug it sideways, and it holds. Peel the edge, and it rips open. | 3.63 |
| l03 | 6.15 | One strip has tiny tough hooks. The other has soft loops. | 3.38 |
| l04 | 9.80 | Press them together, and the hooks catch the loops. | 2.40 |
| l05 | 12.55 | Pull hard on one hook, and it bends open until the loop slips off. | 3.74 |
| l06 | 16.75 | Tug sideways, and every hook shares the pull at once. | 2.96 |
| l07 | 20.15 | Peel, and only the front row takes the pull, so they let go row by row. | 4.34 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR rewordings: "Why does it peel?" was heard as "Why does appeal?" → "this"; "Each hook holds just a little" had no per-hook source and
picked up a stray word → replaced by l05; "stiff" → "tough" to match the sources.)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-11)
- **de Mestral, US 3,009,235 (1961):** hooks on one element, loops on the other; pressing the faces engages many hooks with many loops;
  releasing many at once needs "a force of a considerable magnitude", "progressively peeling" separates "quite readily". (US 2,717,437 (1955)
  is hook-to-hook, so not cited for hook-and-loop.)
- **Velcro US 4,271,566 (1981):** strong in shear because "the totality of interengagements … must be dislodged at once"; peeling breaks "a
  few of the hook and loop engagements at a time". **Velcro US 4,984,339 (1991):** the hook deforms, the loop slides up and "slips off the
  hook end". **Jeffries & Lentink (ASME AMR 2020)**, **Pugno (APL 2007)**, **Velcro Companies** ("each individual row of hooks"),
  **Lemelson-MIT** ("tough hooks and soft loops").
- **Facts vs assumptions:** hooks drawn huge and few (real: ~120 per cm²); opening angle, loop length and peel angle illustrative; loop
  breakage not shown; no per-hook force or shear/peel ratio narrated; no "corner" claim; burr story verified but not narrated.

## CTA
Same verified wording as E13–E34: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A cut-away mid-peel: the loop tape lifting on a diagonal, lime loaded hooks with stretched loops,
  title on dark space; B close-up of one lime hook bent open with its loop at the tip and a pull arrow) compared at 160 px beside E32–E34
  (`qa/frame0_candidates_phone_grid.png`); **A** chosen (reads as "peel" at once, diagonal tension, clean title space; B read as an
  unidentified hook and its arrow ran through the title). The hook starts on it; the peel runs on.
- **Colour code:** hooks white-grey, loops blue, lime = a hook carrying the pull (all lime in the sideways pull, only the peel line in the peel).
- **Proof:** tapes apart (hooks, loops) → pressed (caught) → one hook pulled until its loop slips off → sideways pull loads every hook at
  once → peel loads only the front row, which lets go column after column. Release clicks are timed from the renderer's own release solution.
- **Preview fixes:** hooks looked cream under the warm key light and loops grey (neutral giant key light, cool-white hooks, saturated blue
  loops); rows too dense (2 rows, wider pitch); the tapes' front faces hid the crooks (cut-away: tapes end just in front of the front row,
  lime cut edges); peeled tape crossed the title (shallower peel, camera); café caption over the hair (camera back and higher); close-up
  arrow reaching the caption (shorter, shrinks as the loop rises); peel camera trailing the action (centred on the peel line).

## Skill adjustments learned this round
- For a cut-away seen from slightly above, end the near slab just in front of the front row or its face hides the interface.
- Under the warm café-style key light, white reads cream and pale blue reads grey: switch the giant set to a neutral key and saturate.

## Progress
- 2026-12-11: topic replaced (E25 repeat); sources verified; narration (ASR rewordings); cut-away + choreography; two frame-0 candidates (A
  chosen); preview passes; mix −14.6 LUFS; checkpoint pushed; full render (all checks passed); one visual fix via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `5b045cf4…48b6`, 10,972,782 bytes; thumbnail sha256 `0d3b95c1…923b`.
- 25/25 automated checks pass; narration sync (all 8 lines within 0.2 ms) and caption sync (14 groups, 0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.6 LUFS, −1.5 dBTP, LRA 2.8, 0 clipped samples; ASR WER 0.0; voice +16.1…+20.2 dB; pill captions y 342–465, frame-0 hook up to y 591;
  longest static run 19 frames.
- Thumbnail: two candidates compared at 160 px; A exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.44/255); final
  thumbnail re-checked at 160 px beside E34/E33.
- Visual-review fix: the peel shot opened on flat tape for ~0.7 s → camera clamp widened so it opens on the peel; partial re-render of
  frames 602–793 (neighbouring frame files not rewritten), re-mux, QA re-run.

## Publishing caption
`production/30s/2026-12-11-english-35/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-11-english-35 && WORKERS=3 ./build.sh` (a physics pass writes `build/physics.json` with the peel
release and catch times before the mix); `TTS=1 ./build.sh` also regenerates narration, word timings and timeline; `python3 make_caption.py`
regenerates the post copy.

## Next
Only on user request.
