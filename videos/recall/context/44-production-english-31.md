# 44 — English-31 (2026-12-04 batch 31): "Why it locks!" (why a retractable seat belt moves freely until you tug it)

**Output:** `videos/recall/production/30s/2026-12-04-english-31/recall-30s-english31-01.mp4` + separate vertical thumbnail
`recall-30s-english31-01-thumbnail.png` (= frame 0 + Recall pill above the hook, as E29/E30).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "NEXT EPISODE — English batch 31, authorized 4 December … Produce exactly one new episode. Preserve earlier outputs and let any active
  prior work finish. Why a retractable seat belt moves freely until you tug it. Use a sourced cutaway of one locking mechanism and
  distinguish belt-sensitive from vehicle-sensitive designs. Cover: belt caught by a giant pawl, WHY IT LOCKS."
- Check delivered topic history (unrelated verified subject if repeated); keep app visuals, brand, feedback, supported CTA; verify all
  claims; two visually distinct frame-zero candidates chosen at 160 px (legibility, one striking subject, bold contrast, 2–5 word truthful
  hook); pay off the promise in the opening shot; English narration/captions, safe upper captions, sparse type, meaningful motion, original
  music; 30.000 s 1080x1920 H.264/yuv420p AAC; thumbnail, sources, QA; full decode, captions, audio; push; no paid APIs, Blender, publishing.

## Order of work (facts)
- No prior work active (E30 complete and pushed, 64c23a5). Environment intact; disk 57 GB free. Sources researched by a sub-agent while the
  folder and geometry were scaffolded (checkpoints 1–2 pushed, on the stop hook's request); checkpoint 3 before the full render.

## Topic check → topic kept (why)
No delivered episode (F01–E30) covers seat belts or inertia locking. E28's reel spring is related only in the rewind; the question here is
the lock and its two sensing designs.

## Final script (82 words incl. the CTA, 23.4 s of speech before the CTA; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why it locks! | 0.80 |
| l02 | 2.30 | Pull slowly, it glides. Tug, and it stops dead. | 2.93 |
| l03 | 5.45 | Inside, the belt wraps around a spool, kept snug by a spring. | 3.69 |
| l04 | 9.35 | A toothed wheel turns with it. | 1.39 |
| l05 | 10.95 | Belt-sensitive: tug fast, and that wheel lags behind. | 3.34 |
| l06 | 14.50 | The lag swings a big pawl into the spool's teeth. | 2.45 |
| l07 | 17.20 | Vehicle-sensitive: brake hard or tilt, and a steel ball rolls. Its arm catches the wheel. | 5.63 |
| l08 | 23.05 | Same lag, same lock. Ease off, and it lets go. | 3.04 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(ASR heard "Why it locks." as "Why it looks" and "winds" as "wins": l01 became "Why it locks!" and l03 "wraps around"; "pawl" is heard as
the homophone "paw" — kept, the caption spells it.)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-04)
- **NSK Autoliv, US 6,726,141 (the mechanism drawn):** "the webbing can be played out freely"; the ratchet wheel's "rotation … is delayed with
  respect to the webbing-pay-out-direction rotation of the winding shaft"; "the ball weight 29 is caused to roll to thereby oscillate the
  sensor arm 28… meshingly engaged with the one of the teeth 19 a of the ratchet wheel 19"; a slight take-up rotation clears the pawl.
- **TRW, US 5,014,926:** rewind spring; heavy flyweight "lags behind rotation of the spool"; steel-ball inertia weight; "both web sensitive and
  vehicle sensitive". **Key Safety, US 7,384,014:** "The typical ELR … includes both". **Katsuyama, US 4,485,986:** free at ≤ 0.3 G; self-unlocking.
- **FMVSS No. 209 S3/S4.3(j):** ELR definition (vehicle acceleration or webbing movement); lock by 0.7 g within 25 mm; webbing-sensitive no
  lock ≤ 0.3 g; optional 45° tilt lock. **71 FR 51522:** dual-sensing ELRs. **EU 2000/3/EC Annex I** (R16 values): single vs multiple sensitivity.
- **Facts vs assumptions:** one simplified mechanism (many use a two-stage sensor chain); not all retractors have both sensors; thresholds
  differ by regulation (not narrated); lag/tilt/speeds exaggerated.

## CTA
Same verified wording as E13–E30: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A three-quarter close-up; B front-on with the strap rising and the giant pawl biting the teeth)
  compared at 160 px beside E28–E30 (`qa/frame0_candidates_phone_grid.png`); **B** chosen and exported. The hook starts from that framing,
  releases the belt, then a sharp tug locks it again.
- **Belt visibility:** seen down the spool axis the webbing is edge-on, so above the guide slot it is drawn turned flat to the viewer (as a
  belt turns at a guide), with lime edges.
- **Proof:** spool, rewind spring (from behind), sensor wheel, belt-sensitive lag (lime arc between the spool's and the wheel's marks), the
  pawl biting, then vehicle-sensitive (tilt, ball rolls, arm catches the wheel, same lock). **Payoff:** ease off → it lets go and pays out
  freely again.
- **Preview fixes:** first candidates hid the belt and crowded the title (recomposed, strap turned flat, frame plate darkened, base/sensor
  hidden for the cover), the amber disc became a toothed sensor wheel after the sources (shared wheel, F), the rewind spring moved outside
  the far plate so it can be seen, the lag arc drew off-screen (re-centred camera, smaller radius), the vehicle shot lost the arm to the
  tilt (re-centred).

## Skill adjustments learned this round
- Check how a flat part (a belt, a strap) faces the camera; along its own axis it disappears — turn it where the real object turns.
- When ASR mishears a hook word, test 3–4 phrasings of just that line before committing the timeline.

## Progress
- 2026-12-04: topic kept; sources verified; two frame-0 candidates (B chosen); narration (two rewrites); scene + choreography; preview
  passes; mix −14.56 LUFS, −1.6 dBTP, voice +15.6…+20.0 dB; checkpoints pushed; full render (all checks passed first time); final QA; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `e3ced9c4…a1e8`, 9,631,549 bytes; thumbnail sha256 `7d325be2…fe1e`.
- 25/25 automated checks pass on the first full render; narration sync (all 9 lines within 0.2 ms) and caption sync (15 groups,
  0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.6 LUFS, −1.5 dBTP, LRA 1.7, 0 clipped samples; ASR WER 0.048 (homophones paw/pawl, break/brake, tooth/toothed + one insertion);
  pill captions y 342–465, frame-0 hook y 354–591; longest static run 20 frames.
- Thumbnail: two candidates compared at 160 px; B exported; frame 0 = thumbnail (pill rows excluded: mean abs diff 1.42/255); final
  thumbnail re-checked at 160 px beside E29/E30.

## Publishing caption
`production/30s/2026-12-04-english-31/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-04-english-31 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
