# 47 — English-34 (2026-12-09 batch 34): "Why so hot?" (why a bike pump warms up during compression)

**Output:** `videos/recall/production/30s/2026-12-09-english-34/recall-30s-english34-01.mp4` + separate vertical thumbnail
`recall-30s-english34-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29–E33).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 34 • 2026-12-09-english-34 • recall. Produce one fresh 30-second English app video. Why a bike pump warms up during compression.
  Show a cutaway in the approved Recall style. Check actual prior deliveries and substitute a verified new same-genre topic if repeated."
- Retain the approved format and feedback; two truthful first-frame thumbnails compared at 160 px, the strongest used as frame zero; striking
  hook, visual proof, payoff, short app CTA; English VO and upper safe-area captions; licensed or original music; 30.000 s 1080x1920
  H.264/yuv420p AAC; verify full decode, captions, image and sound; push the MP4 and frame-zero thumbnail without overwriting past work;
  report commit and QA.

## Topic check → kept (why)
No delivered episode (F01–E33) explains why compressing a gas heats it. E14 (fridge heat pump) has one line, "a compressor squeezes it hotter
than the room", as one step of the fridge cycle; this episode is about the mechanism itself (molecules leaving a moving piston faster, work
becoming heat, fast = no time for heat to leak) and diesel ignition — a materially different question. Kept as requested.

## Order of work (facts)
- No prior work active (E33 complete and pushed, 01aabc5). Folder scaffolded from E33; sources researched by a sub-agent while the cut-away
  and molecule simulation were built; checkpoints 1–2 pushed before the full render.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why so hot? | 0.82 |
| l02 | 2.30 | Pump a bike tire fast, and the barrel warms up. | 2.83 |
| l03 | 5.35 | Inside, air is countless tiny molecules, bouncing off the walls. | 4.06 |
| l04 | 9.62 | Push the piston down, and each molecule that hits it bounces back faster. | 4.44 |
| l05 | 14.28 | Faster molecules mean hotter air. Your push turns into heat. | 3.58 |
| l06 | 18.08 | Pump fast, and the heat can't escape in time. | 2.51 |
| l07 | 20.82 | Diesel engines squeeze air until it's hot enough to light fuel, with no spark plug. | 4.97 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-09)
- **UVA (Fowler & Xiong), 1D One-Atom Gas:** the atom "gains speed when it bounces off the moving piston"; speed after = before + 2 × piston
  speed; "enough to explain why a gas heats when we compress it".
- **NASA Glenn** (kinetic theory; temperature = mean kinetic energy; adiabatic = no heat transfer); **OpenStax University Physics 2** §2.2,
  §3.4, §3.6 (KE ∝ T; adiabatic compression raises temperature).
- **UCSB demo 52.24 Fire syringe:** quick press → "insufficient time for heat to flow out"; the work adds to internal energy; "familiar to
  anyone who has used a bicycle pump"; diesel engines "do not have a spark ignition". **U. Sydney Bicycle Pump** (Q ≈ 0, work → thermal
  energy). **UMD/Stony Brook I5-21** (pump end warms noticeably; "not due to friction").
- **US DOE EERE** ("Air heats up when it's compressed"; diesel fuel "ignites on its own") and **DOE AFDC** (fuel ignited by the high
  temperatures of air compressed by the piston). Feynman I-39 quotes read from a mirror (official page blocked), supporting only.
- **Facts vs assumptions:** 72 slow molecules stand in for ~10²² at ~500 m/s; piston speed exaggerated relative to the molecules; the speed
  mixing stands in for molecule–molecule collisions; the diesel cylinder reuses the barrel (camera rolled 180°) with illustrative compression;
  friction and hot air leaving through the hose not narrated.

## CTA
Same verified wording as E13–E33: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A front cut-away, piston pressing on a glowing orange pocket of hot molecules under a clean dark
  title area; B close-up of one molecule rebounding off the piston among dimmed molecules) compared at 160 px beside E31–E33
  (`qa/frame0_candidates_phone_grid.png`); **A** chosen (one focal point, squeeze = tension, high contrast, clean title space; B busy at
  160 px). The hook starts on it; the push continues and the heat flares.
- **Proof:** a deterministic molecule simulation (energy-keeping wall bounces, speed gained only off the moving piston, speed mixing) drives
  the warm tint; a lime featured molecule with trail and speed arrow shows the single faster bounce; "your push" arrow on the rod turns into
  heat; a fast plunge shows heat staying in. **Payoff:** diesel ignition without a spark plug.
- **Preview fixes:** piston shadow on the lime cut edges (edges no longer receive shadows); half-blue cover gas (energy-keeping speed mixing,
  narrower start speeds, tighter colour ramp); ASR heard "a tire" as "attire" (line reworded); narration too long (diesel lines merged);
  café caption grazing the hair (camera aimed higher); l07 voice over bed 15.7 dB (ignition and whoosh lowered); vague tag "barely leaks
  out" → "heat stays in".

## Skill adjustments learned this round
- Lime cut-edge geometry should cast but not receive shadows, or moving parts print dark blobs on it.
- A molecule cloud needs a speed-mixing step to read as one temperature; without it, cold and hot dots coexist and the colour story fails.
- Keep every heat cue on one code: walls/tint must not glow before the gas warms. With a 180°-rolled camera, re-check what now sits under
  the caption band (the action end moves to the top).

## Progress
- 2026-12-09: topic kept (E14 check); sources verified; two frame-0 candidates (A chosen); narration (one ASR reword); scene, simulation +
  choreography; preview passes; mix −14.6 LUFS, −1.6 dBTP; checkpoints pushed; full render (all checks passed); one visual fix via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `366e5cde…e557`, 11,210,803 bytes; thumbnail sha256 `a2a7c012…83f2`.
- 25/25 automated checks pass; narration sync (all 8 lines within 0.2 ms) and caption sync (14 groups, 0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.6 LUFS, −1.5 dBTP, LRA 2.6, 0 clipped samples; ASR WER 0.0; voice +16.2…+17.7 dB; pill captions y 342–465, frame-0 hook up to y 591;
  longest static run 7 frames.
- Thumbnail: two candidates compared at 160 px; A exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.51/255); final
  thumbnail re-checked at 160 px beside E33/E32.
- Visual-review fix: diesel shot walls glowed red under blue (cool) molecules and the head/flame sat behind the caption → wall glow rises
  with the squeeze, camera pulled back and lowered; partial re-render of frames 622–793 (neighbouring frame files not rewritten), re-mux,
  QA re-run.

## Publishing caption
`production/30s/2026-12-09-english-34/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-09-english-34 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
