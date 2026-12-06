# 48 · English episode 33 (30 s) — "Sails that spin?" (China's six-rotor-sail Airbus parts ship and the spinning-cylinder push)

Output: `videos/media-diet/production/30s/2026-12-06-english-33/media-diet-30s-english33-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english33-01.jpg` = frame 0 (winning frame-zero candidate B). Batch 33 (6 Dec 2026).
Start check: disk intact (checkout at the remote tip a61e8ec, batch 32 delivered; episode-29 dependencies intact); nothing rendering; no
batch-33 folder, commit or checkpoint anywhere. Session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Pick a dated primary-source technology announcement from the last 72 hours. Lead with a concrete surprising visual and prove one
mechanism and measurable change. Use a clearly dated recent story if necessary. Verify against actual app delivery history and replace a
repeat with a substantially different verified same-genre topic. Retain the approved app-specific creative format and feedback. Compare
two truthful first-frame thumbnail concepts at 160px and use the winner as frame zero: one strong focal point, immediate visual tension,
spare large text. Show the hook, build and visual proof, practical payoff, and short relevant CTA." English VO and upper safe-area English
captions only; original/licensed music below narration; purposeful motion; exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; check full
decode, representative frames, audio and captions; commit and push MP4 + first-frame thumbnail without overwriting past work.

## Subject (actual), topic-history check and feedback applied
Global Times, published 4 Dec 2026, relaying CCTV News citing China State Shipbuilding Corporation: "The world's first roll-on/roll-off
ship equipped with six rotor sails was delivered in Shanghai on Friday"; custom-built to carry Airbus aircraft components; six
chimney-shaped rotor sails; "Under ideal sea conditions, the sails can reduce main engine power consumption by 15 to 20 percent."
Mechanism (NASA Glenn, "Lift of a Rotating Cylinder"): the spinning surface entrains the flow — assisted on one side, opposed on the other —
the streamlines turn and the force is perpendicular to the flow. No delivered episode covered ships, sails or spinning-cylinder lift.
Candidates set aside: optical "time reflection" (Science; abstract), humanoid-robot pricing (robot repeat, no mechanism).
Feedback applied ("more powerful, trendy… not hit or miss"): a visual most viewers have never seen (sails that spin), one physical idea
shown as streamlines, and the builder's number as a two-bar chart.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- A (rejected, `?hook=A`): the ship's bow rotor towers from deck height with gold spin rings and wind streaks; hook "SAILS THAT" / "SPIN?".
- B (winner, default): one rotor seen from above, bent streamlines (cyan fast side, pink slow side), gold spin ring, green sideways push
  arrow; same hook.
- 160-px phone grid beside the english-29…32 thumbnails: hook ≈ 14.7 px cap height on both; hook contrast A 18.4 : 1, B 17.2 : 1; focal
  contrast (99th-pct vs median luminance, subject zone) B 15.1 vs A 8.1; edge density (clutter) B 0.16 vs A 0.18 → B (one focal point,
  immediate tension: why does spinning push sideways?). At 160 px A reads as a row of columns.
- That exact frame opens the film; V2 pays off the promise at 1.55 s (the real ship with six spinning rotor sails), and the same top view
  returns as the mechanism proof at 8.07–16.85 s.

## Story and pacing (8 shots, cuts on caption boundaries)
0–1.45 hook (B) → 1.45–5.39 generic paper Ro-Ro ship at sea, six striped rotor towers spinning; spin rings appear on "rotor" ("6 rotor
sails" + "CSSC via CCTV News · delivered 4 Dec 2026") → 5.39–8.07 bow view of the front rotor pair spinning while wind streaks cross
("spinning in a cross-wind") → 8.07–12.79 the rotor from above: it spins up on "drags", streamlines crowd on the right (fast, cyan) and
spread on the left (slow, pink) ("← slower · faster →" + NASA Glenn chip) → 12.79–16.85 the wake turns on "bends" and a green push arrow
grows at 90° to the wind on "pushes" ("push at 90° to the wind" + NASA Glenn chip) → 16.85–20.27 top view of the ship: wind arrows point
up, six green arrows point forward on "forward", a gold drive arrow grows on "drive" ("the push points forward") → 20.27–25.91 payoff:
two-bar "ENGINE POWER" chart, the "sails on" bar drops from 100 % into the 80–85 % band ("15–20% less engine power" + "builder's figure,
ideal seas (CSSC via CCTV News)") → 25.91–30 CTA sign.

## Narration = captions (approved English voice) — 83 words, 26.05 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Sails that spin? (hook cue from frame 0 to the first cut: "SAILS THAT" / "SPIN?") |
| V2 | 1.55 | China just delivered an Airbus parts ship with six rotor sails. |
| V3 | 5.47 | Each tall cylinder spins in the passing wind. |
| V4 | 8.15 | Its surface drags the air along: faster on one side, slower on the other. |
| V5 | 12.87 | That bends the airflow and pushes the cylinder sideways to the wind. |
| V6 | 16.93 | Point that push forward, and the wind helps drive the ship. |
| V7 | 20.35 | The builder says that cuts main engine power fifteen to twenty percent, in ideal seas. (caption "15 to 20 percent") |
| V8 | 25.99 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.11) |
Every take transcribed exactly by Whisper medium.

## Operational
Dependencies symlinked from episode 29; frames and encode on disk; scratch in the session scratchpad. Global Times page saved and read
directly; NASA Glenn page read via the web-fetch agent.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 103aa4a124eef5ea41c2425d97ec5229764d7699ecfe365debc5dc5408ae2620 (16.9 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −1.9 dBTP; captions ink y 353–595,
x 186–896; labels x 200–878, y 1341–1478; 0 violations; caption↔speech 8/8; Whisper word recall 1.0 full pass and per line; music
10.9–21.2 dB under speech; 14 chunk starts continuous; full 900-frame spike scan clean. Thumbnail = frame 0 = candidate B as JPEG
(SHA-256 a30752ac…c752), mean abs diff vs encoded frame 0 = 2.21/255. Cuts 1.45 · 5.39 · 8.07 · 12.79 · 16.85 · 20.27 · 25.91 s.
Fixes: portrait relayout, potential-flow streamlines, framing passes (see QA.md).
Limits: builder's figure for ideal seas; mechanism from NASA's guide, illustrated generically; rotor layout illustrative; not yet watched
or listened to by a human.
