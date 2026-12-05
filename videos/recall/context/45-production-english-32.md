# 45 — English-32 (2026-12-05 batch 32): "A magnet in the seal." (how a refrigerator door gasket grips with a flexible magnet)

**Output:** `videos/recall/production/30s/2026-12-05-english-32/recall-30s-english32-01.mp4` + separate vertical thumbnail
`recall-30s-english32-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29–E31).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 32 • 2026-12-05-english-32 • recall. Produce one new English 30-second app video … Topic: How a refrigerator door gasket grips with
  a flexible magnet. Preserve the approved Recall style and educational format. Check actual past deliveries … use a materially different
  verified angle if this repeats one."
- Two truthful frame-zero candidates compared at 160 px; choose the clearest (one strong focal point, immediate visual tension, spare large
  text); use that exact opening frame, then hook, visual proof, payoff and short app CTA; English VO and captions only, safe placement,
  original music below narration, purposeful motion; 30.000 s 1080x1920 H.264/yuv420p AAC; verify full decode, frames, audio, captions;
  commit and push the MP4 and first-frame thumbnail without overwriting previous outputs; report the commit and QA.

## Order of work (facts)
- No prior work active (E31 complete and pushed, f1a43d8). Environment intact; disk 56 GB free. Sources researched by a sub-agent while the
  folder and geometry were scaffolded (checkpoints 1–2 pushed); checkpoint 3 before the full render.

## Topic check → topic kept (why)
No delivered episode (F01–E31) covers door gaskets, flexible magnets or the inside-release rule. E14 (fridge as a heat pump) asked a
different question; E06 (compass interference) is magnetism of a different kind.

## Final script (85 words incl. the CTA, 25.7 s of speech; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | A magnet in the seal. | 1.08 |
| l02 | 2.30 | This soft seal holds the door shut. No latch. | 2.81 |
| l03 | 5.30 | Inside the hollow rubber runs a flexible magnet strip. | 3.33 |
| l04 | 8.85 | Its poles swap in stripes, so it only grips up close. | 3.11 |
| l05 | 12.15 | Closing, it reaches out and clamps onto the steel. | 2.66 |
| l06 | 15.00 | The bellows flexes over every bump to seal in the cold. | 2.97 |
| l07 | 18.20 | So why a magnet? American law says fridges must open from the inside. | 4.60 |
| l08 | 23.00 | It seals tight, yet a push pops it open. | 2.47 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR heard "alternate in stripes" as "all turn it in stripes" and "Why a magnet? US safety rules…" as "While a magnet, U.S. …": five
phrasings were tested; l04 became "swap in stripes", l07 "So why a magnet? American law says…".)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-05)
- **Baermann US 3,400,964:** a hollow plastic gasket with a flexible permanent magnet strip inside creates the holding force; barium ferrite in
  a flexible binder. **Baermann US 2,959,832:** poles run lengthwise and "alternate transversely"; for sealing refrigerator doors.
- **B.F. Goodrich US 3,184,807:** magnet pocket; flexible gasket and magnet accommodate irregularities; "dual function of a door seal and a
  latch"; opened with "ten pounds or less". **Cowles US 3,159,885:** prevents passage of air; opened by a small force from inside so children
  are not trapped; no separate latch. **GE US 3,359,053:** bellows. **GE US 4,653,819 / Westinghouse US 3,132,386:** the magnet "reaches out"
  just before the door is completely closed. **RJF US 5,428,332:** alternating poles; half the pull at ≈ 0.3 mm (generic samples).
- **15 U.S.C. 1211; 16 CFR 1750** (≤ 66.7 N / 15 lb at the latch edge); **CPSC #5072** ("usually a magnetic latch").
- **Facts vs assumptions:** generic profile; pole layouts vary; the hinge side often has no magnet; a knob release is also allowed; no source
  says the magnet pulls the whole door shut (only the last reach is shown); gaps and motion exaggerated.

## CTA
Same verified wording as E13–E31: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A cross-section from above with the striped magnet hovering a gap above the steel and cold air
  leaking; B macro of the magnet's cut end) compared at 160 px beside E29–E31 (`qa/frame0_candidates_phone_grid.png`); **A** chosen and
  exported. The hook starts on that frame and pays it off: the door closes and the magnet clamps on (1.25 s).
- **Proof:** the strip inside the ghosted rubber, the alternating poles and their short reach (lift → field fades → snaps back), the reach
  just before closing, the bellows flexing. **Payoff:** why a magnet (the inside-release law), and a push pops the seal open.
- **Preview fixes:** pale materials washed out (darker foam/liner, brighter steel), cabinet drawn as a full slab (now a flange with an open
  cold interior), oblique views confusing (near-orthographic section views from above), the strip shot showed only a pale column (door cut
  away + rubber ghosted).

## Skill adjustments learned this round
- A cross-section reads best as a near-orthographic view (a long lens far away) with every part cut at one plane.
- When the hidden part is long (a strip inside a profile), ghost the outer part rather than cut it.

## Progress
- 2026-12-05: topic kept; sources verified; two frame-0 candidates (A chosen); narration (two rewrites after ASR tests); scene +
  choreography; preview passes; mix −14.64 LUFS, −1.6 dBTP, voice +16.4…+18.4 dB; checkpoints pushed; full render (all checks passed first time); final QA; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `3e8ff863…5117`, 6,254,802 bytes; thumbnail sha256 `c059f0df…a51b`.
- 25/25 automated checks pass on the first full render; narration sync (all 9 lines within 0.1 ms) and caption sync (13 groups,
  0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.7 LUFS, −1.5 dBTP, LRA 2.4, 0 clipped samples; ASR WER 0.0; voice +16.4…+18.4 dB; pill captions y 342–465, frame-0 hook y 365–580;
  longest static run 8 frames.
- Thumbnail: two candidates compared at 160 px; A exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.65/255); final
  thumbnail re-checked at 160 px beside E30/E31.

## Publishing caption
`production/30s/2026-12-05-english-32/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-05-english-32 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
