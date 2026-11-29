# 41 · English episode 26 (30 s) — "Fourteen hundred tonnes. Five centimeters to spare." (ITER's seventh tokamak sector module)

Output: `videos/media-diet/production/30s/2026-11-29-english-26/media-diet-30s-english26-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english26-01.jpg` = frame 0. Batch 26 (authorised 29 Nov 2026). Start check: remote tip
b794264 (batch 25 delivered, all 53 files present — nothing of batch 25 was left unfinished; only its RAM scratch was cleared by the
container restart); no batch-26 folder, commit or checkpoint anywhere — not a duplicate. Session user videos2@tensorblue.com (CLAUDE.md
lists info@tensorblue.com; noted, unchanged).

## Brief (verbatim essentials)
"Pick a real primary-source technology announcement dated within 72 hours of 29 November where possible. Explain one visually dramatic
hardware mechanism. Prefer a launch with a public demonstration or measurement. If needed use the newest clearly dated relevant primary
source. Avoid outage, robot fall, charging and asteroid-impact repeats." Read delivered history and app notes first; keep the approved
style, branding and feedback; verify claims; strong truthful first frame, one question and tangible visual mechanism, purposeful
animation with depth, minimal large text, upper safe-zone English captions, clear English voiceover over original music; hook 0–3 s,
proof through 21 s, payoff by 27 s, brief relevant CTA; 30.000 s 1080×1920 H.264/yuv420p + AAC; thumbnail, source/QA notes; check disk
early and use streaming/temporary space; preserve earlier outputs; push. No Blender, paid APIs or social publishing.

## Subject (actual), topic-history check and feedback applied
ITER Newsline "A tight squeeze" (operation 25–26 Nov 2026): the seventh of nine tokamak sector modules (~1,400 t with rig, 16+ m tall;
vacuum-vessel sector + thermal shield + two TF coils) was, for the first time, lowered between two installed modules with < 5 cm per side.
Mechanism: lowered with a 140 mm radial offset — wedges narrow inward, so the offset opens gaps on both sides (geometrically 140 mm ×
sin 20° ≈ 48 mm, matching ITER's tightest 48 mm); a 4-hour descent with stops to damp a 10–15 mm swing (gaps never < 30 mm); TIPI
in-pit tables then position it to 0.5 mm. Candidate B (metal-powder afterburner ground test, reported 28 Nov) rejected: thin primary
sourcing, energy-density mechanism overlaps english-16. No prior episode covered fusion, cranes or precision fits; new question, setting
(paper tokamak pit) and mechanism (wedge geometry + pendulum damping).
Feedback applied: a dramatic, measurable engineering feat ("1,400 tonnes, 5 cm to spare") + one surprising, verifiable "how" (back it
out 14 cm and the wedge makes its own room) + a concrete payoff (geometry made the room; precision closes it).

## Story and pacing
frame 0 / thumbnail: the 1,400-tonne wedge module hangs from the crane rig above the ring of installed modules and the slot it must fill
+ "1,400 TONNES. / 5 CM TO SPARE." + chip "illustration · ITER tokamak pit, 26 Nov 2026" → 3.24–6.82 s wide: the crane over the ring
("7th of 9 sector modules" + "ITER · module #9 · 16 m tall · landed 26 Nov 2026") → 6.82–9.52 s top view: the hanging module turns to
line up with the slot ("a wedge into a wedge") → 9.52–11.63 s gold lines show the slice edges converging on the centre ("slices narrow
inward") → 11.63–16.47 s the module shifts outward (×10, labelled), cyan gaps open on both sides, descent begins ("14 cm out → ≈ 5 cm
each side" + "geometry: 14 cm × sin 20° ≈ 4.8 cm · offset shown ×10") → 16.47–18.3 s side view: the hanging module sways; arrows;
pause ("swing: 10–15 mm" + "4-hour descent with stops to damp the sway") → 18.3–21.22 s descent to the floor ("never below 3 cm") →
21.22–22.91 s wide top view, seven of nine in place ("7 of 9 in place · 280°") → 22.91–26.21 s in-pit tables slide it the last 14 cm
inward ("within 0.5 mm") → 26.21–30 s CTA.

## Narration = captions (approved English voice) — 82 words, 27.5 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Fourteen hundred tonnes. Five centimeters to spare. (hook; caption from frame 0: "1,400 TONNES. / 5 CM TO SPARE.") |
| V2 | 3.34 | This week, fusion engineers lowered this between two others. |
| V3 | 6.92 | So how do you squeeze a wedge between two wedges? |
| V4 | 9.62 | Ring slices narrow toward the middle. |
| V5 | 11.73 | So they lowered it 14 centimeters outward, opening about 5 on each side. |
| V6 | 16.57 | They paused to stop the swing, and the gap never dropped below 3 centimeters. |
| V7 | 21.32 | Geometry made the room. Then tables nudge it into place, within half a millimeter. |
| V8 | 26.31 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.43) |
Every take checked by Whisper medium: "ITER" was heard as "Iter"/"IDER", so the name is on screen only; "tonnes" is transcribed "tons"
(handled in the ASR word map); "slide it home" was heard as "slide at home", so the payoff says "nudge it into place".

## Operational (disk)
The container restarted on 29 Nov (RAM disk empty) with the root disk at ~14.5 MB free; the disk checkout (62dc6a7) was not fetched into
or modified. As for batches 24–25, the episode is produced entirely in RAM: a sparse partial clone at /dev/shm/repo26 (context, assets,
.claude, this folder), frames, audio, encode (CRF 20), QA and Git push from that clone; Chromium temp files in RAM.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 c872a2c24b8ea9793cf67fbba96be6cb8a825bfc07e1f24edf54a1c6c33d1a5a (30.8 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −1.9 dBTP; captions ink y 345–509,
x 194–887; labels x 202–878, y 1342–1476; 0 violations; caption↔speech 10/10; Whisper per line 1.0 (single pass 0.988: a word-tally
quirk on "3"); 14 chunk starts continuous. Thumbnail = frame 0 as JPEG (SHA-256 6717bea8…f808), mean abs diff vs encoded frame 0 =
1.84/255. Limits: illustrative proportions and ×10 offset; generic paper models; not yet watched or listened to by a human.
