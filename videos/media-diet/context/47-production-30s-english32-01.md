# 47 · English episode 32 (30 s) — "Faster than sound?" (Bombardier Global 8000 and the sound barrier)

Output: `videos/media-diet/production/30s/2026-12-05-english-32/media-diet-30s-english32-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english32-01.jpg` = frame 0 (winning frame-zero candidate B). Batch 32 (5 Dec 2026).
Start check: container restarted, disk intact (checkout at the remote tip a49ef93, batch 31 delivered; episode-29 dependencies intact;
~50 GB free); nothing rendering; no batch-32 folder, commit or checkpoint anywhere. Session user videos2@tensorblue.com (CLAUDE.md lists
info@tensorblue.com; noted, unchanged).

## Brief (verbatim essentials)
"Choose a verified technology announcement from the past 72 hours, grounded in a dated primary source, and show one concrete mechanism
and measurable change. If necessary use a clearly dated recent story. Check actual past deliveries in this app branch and use a
materially different verified angle if this repeats one. Preserve the app's established creative format and feedback. Make two truthful
frame-zero thumbnail candidates and compare at 160px. Choose the clearest one: one strong focal point, immediate visual tension, spare
large text. Use that exact opening frame, then hook, visual proof, payoff and short app CTA." English VO and captions only, readable safe
placement, licensed/original music below narration, purposeful motion; 30.000 s 1080×1920 H.264/yuv420p + AAC; verify full decode,
frames, audio and captions; commit and push MP4 + first-frame thumbnail without overwriting earlier outputs; report commit and QA.

## Subject (actual), topic-history check and feedback applied
Bombardier news release, 3 Dec 2026: the Global 8000 holds two Guinness World Records titles — Fastest Civilian Aircraft ("top speed of
Mach 0.95 … fastest civilian aircraft in the world since the Concorde") and Fastest Civilian Aircraft Test Flight ("accompanied by a NASA
F/A-18 chase plane, repeatedly reached speeds exceeding Mach 1.02, up to Mach 1.031", certification testing). Mechanism (NASA Glenn,
"Mach Number"): near Mach 1 the local speed over parts of the aircraft exceeds the speed of sound, shock waves form and drag rises — the
sound barrier — so aircraft do not cruise near Mach 1. Candidates compared: Celtic Interconnector (EirGrid; change not until 2028), NAU
moisture-swing air capture (no measured result yet). Earlier aviation episodes covered rocket recovery (15) and electric-airliner range
(16); transonic shock waves are a new angle.
Feedback applied: a famous threshold (the sound barrier), a record anyone can feel (a business jet nearly at Mach 1, past it in tests),
one physical idea, and primary numbers on screen.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- A (rejected, `?hook=A`): the generic jet in a vapour cone with shock rings over paper clouds; hook "FASTER THAN" / "SOUND?".
- B (winner, default): a Mach gauge, needle past the red 1.0 line, readout "1.031" in a red pill; same hook.
- 160-px phone grid beside the english-27…31 thumbnails: hook ≈ 12 px cap height and ≈ 16–20 : 1 contrast on both; focal contrast
  (99th-pct vs median luminance) B ≈ 12.3 vs A ≈ 9.6; edge density (clutter) B 0.14 vs A 0.19 → B (one focal point, instant tension:
  the needle in the red).
- That exact frame opens the film; the opening shot pays the promise off at once (V2 names the jet and the records at 1.55 s), the
  mechanism follows, and the payoff returns to the same gauge climbing 0.95 → 1.031 beside the jet at 23.6–24.4 s.

## Story and pacing (8 shots, cuts on caption boundaries)
0–1.45 hook (B) → 1.45–5.39 generic jet over paper clouds; two record medals pop on "two" ("2 Guinness speed records" + "Bombardier,
3 Dec 2026 · generic jet model") → 5.39–9.52 airfoil cutaway: flow speeds up while the Mach tag rises 0.70 → 0.95; on "supersonic" the
flow over the top turns red ("over the wing: Mach > 1") → 9.52–13.25 a shock line stands on the wing at "appears", the drag arrow shoots
out at "drag" ("shock wave → drag jumps" + NASA Glenn chip) → 13.25–15.48 Mach ruler with a red drag wall at 1.0 ("drag wall near
Mach 1" + "NASA Glenn: aircraft do not cruise near Mach 1") → 15.48–20.96 proof: a mini jet slides along the ruler to 0.95 ("Mach 0.95
top speed" + "fastest civilian aircraft since Concorde (Bombardier)") → 20.96–26.09 payoff: the jet with a grey chase fighter; the gauge
climbs 0.95 → 1.031 into the red, a vapour cone and shock rings form ("test record: Mach 1.031" + "certification testing · NASA F/A-18
chase plane") → 26.09–30 CTA sign.

## Narration = captions (approved English voice) — 73 words, 26.5 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Faster than sound? (hook cue from frame 0 to the first cut: "FASTER THAN" / "SOUND?") |
| V2 | 1.55 | Bombardier's Global 8000 just set two speed records. |
| V3 | 5.47 | Near the speed of sound, air over the wing goes supersonic first. |
| V4 | 9.60 | A shock wave appears, and drag shoots up: the sound barrier. |
| V5 | 13.33 | So jets don't cruise near Mach one. (caption "Mach 1") |
| V6 | 15.56 | It tops out at Mach 0.95, the fastest civilian plane since Concorde. |
| V7 | 21.04 | In tests, chased by a NASA jet, it hit Mach 1.031. |
| V8 | 26.17 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.29) |
Every take transcribed exactly by Whisper medium ("shock wave forms" heard "waveforms" → "appears"; "won" heard "one" → "set").

## Operational
Dependencies symlinked from episode 29; frames and encode on disk; scratch in the session scratchpad. Bombardier's site refuses scripted
downloads; its release was read through the web-fetch agent (quotes in SOURCES.md).

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 688575d60a76dd5f3a66c6915ba89848057c55cd870504c634655dd3c88b8ded (17.4 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.0 LUFS / −1.9 dBTP; captions ink y 368–573,
x 189–891; labels x 202–876, y 1346–1478; 0 violations; caption↔speech 8/8; Whisper per line 1.0 (full pass 0.987: "drags shoots");
14 chunk starts continuous; full 900-frame spike scan clean. Thumbnail = frame 0 = candidate B as JPEG (SHA-256 1a9782ea…42f0), mean abs
diff vs encoded frame 0 = 1.71/255. Cuts 1.45 · 5.39 · 9.52 · 13.25 · 15.48 · 20.96 · 26.09 s.
Fixes: candidate geometry/framing, two script rewordings, framing passes, hook readout fixed at 1.031 (frames 0–59 re-rendered, rebuilt).
Limits: Bombardier's figures; mechanism from NASA's guide, illustrated generically; not yet watched or listened to by a human.
