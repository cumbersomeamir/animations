# 51 · English episode 36 (30 s) — "One wheel short." (why NASA's 2001 Mars Odyssey ended its mission: reaction wheels 4 → 2, needs 3)

Output: `videos/media-diet/production/30s/2026-12-12-english-36/media-diet-30s-english36-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english36-01.jpg` = frame 0 (winning frame-zero candidate B). Batch 36 (12 Dec 2026).
Start check: disk intact (checkout at the remote tip 4bad5fc, batch 35 delivered; episode-29 dependencies intact); nothing rendering; no
batch-36 folder, commit or checkpoint anywhere. Session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Produce a fresh 30-second English app video. Verify a dated primary-source tech announcement from the last 72 hours, and explain one
measurable change. Use a clearly dated recent story if needed. Check actual delivered topics and substitute a fresh same-genre angle if
repeated. Preserve approved creative format and feedback. Compare two truthful 160px thumbnails and use the strongest as frame zero.
Immediate hook, animated visual proof, payoff and short relevant CTA. English narration and upper safe-area English captions only. Use
original or licensed music under voice." Exactly 30.000 s 1080×1920 H.264/yuv420p + AAC; verify full decode, frames, audio and captions;
commit and push MP4 + first-frame thumbnail without overwriting past work.

## Subject (actual), topic-history check and feedback applied
NASA Science Mars blog, 8 Dec 2026: the 2001 Mars Odyssey orbiter has come to the end of its mission. The reaction wheel that
malfunctioned in early November is no longer viable; Odyssey launched with four wheels, one failed in 2013, leaving two working; at
least three are needed to orient the spacecraft. The team hoped to continue on hydrazine thrusters, but a propellant-tank pressure drop
on 6 Dec (expected when nearly empty) left "a day or two of fuel"; the end-of-mission command sequence was sent on 7 Dec. NASA's
Perseverance update of 11 Dec 2026 (inside the 72-hour window) confirms Odyssey "ceased operations" on 7 Dec after "more than 25 years of
Mars exploration". Mechanism: NASA/JPL (15 Mar 2023) — the wheels spin inside the body and "create torque that causes Odyssey to move in
the opposite direction"; NASA (19 Nov 2026) — without three wheels the craft "must rely solely on its hydrazine thrusters".
Repeat check: context/11 has no Mars Odyssey, Mars orbiter, reaction-wheel or angular-momentum episode (searched odyssey, mars, reaction
wheel, momentum). Candidates set aside: Perseverance back on its primary radio (a fix, weaker change), EPFL light-programmable photonic
chip (secondary, abstract), floating wind-to-hydrogen platform (hydrogen repeat risk), Kodak microfilm revival, Airbus tanker fuel saving,
delivery-drone noise (article gone), Voyager 1 data (english-20 repeat).
Feedback applied ("more powerful, trendy… not hit or miss"): a 25-year Mars mission ending this week; a one-line riddle hook paid off in
words and pictures ("two left: one short"); one visible mechanism (wheel one way, craft the other) and one measurable change (4 → 2, needs 3).

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- B (winner, default): close inside the see-through gold body — four reaction wheels, the two dead ones crossed out in red, two spinning
  cyan wheels, the orange tank; hook "ONE WHEEL" / "SHORT." (134 px); chip "illustration · NASA 2001 Mars Odyssey, not to scale".
- A (rejected, `?hook=A`): the whole orbiter (wing, dish, boom, cutaway body) in front of the Mars globe and its orbit ring; same hook/chip.
- 160-px phone grid beside the english-32…35 thumbnails: hook ≈ 14.7 px cap height on both; hook contrast A 17.0 : 1, B 16.7 : 1; focal
  contrast A 7.8 vs B 10.0; edge density A 0.13 vs B 0.15 → B: the two red crosses and two live wheels read at a glance as "wheels
  failed", while A's crosses shrink to dots inside a small box against a busy Mars.
- That exact frame opens the film; the same end state returns in S7.

## Story and pacing (8 shots, cuts on caption boundaries)
0–1.47 hook (B) → 1.47–6.34 Mars desk globe with a polar orbit ring; a small Odyssey laps it with a gold trail ("end of mission · 7 Dec
2026" → counter "at Mars: 2001 → 2026" → "over 25 years at Mars" + NASA chip) → 6.34–9.89 the big orbiter slews to aim, its gold body
turns see-through and three wheels spin up ("aiming = turning the craft" → "reaction wheels inside" + NASA/JPL chip) → 9.89–13.10 from
above: one wheel spins clockwise (cyan arc) while the whole craft yaws counter-clockwise in proportion (gold arc) ("wheel spins one way"
→ "craft turns the other way" + NASA/JPL chip) → 13.10–15.89 three axis arrows each light one wheel, then the spare pops in ("needs 3
to aim" → "launched with 4" + NASA chip) → 15.89–20.72 tally card: four spinning wheels; the 2013 wheel coasts to a stop and turns red,
then the Nov 2026 wheel; the two survivors drop into the three "needed to aim" slots and the empty third slot pulses red with "?"
("2013: one wheel fails" → "Nov 2026: another fails" → "2 left · needs 3" → "one wheel short" + NASA chip) → 20.72–25.60 the orbiter in
front of Mars: thrusters puff, the orange tank fades, a scale-less tank-pressure dial drops ("thrusters burn hydrazine to aim" → "6 Dec:
tank pressure drops" + NASA chip) → 25.60–30 CTA sign.

## Narration = captions (approved English voice) — 76 words, 25.40 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | One wheel short. (hook cue from frame 0 to the first cut: "ONE WHEEL" / "SHORT.") |
| V2 | 1.55 | NASA just ended Mars Odyssey, after over twenty-five years at Mars. (caption "25") |
| V3 | 6.42 | To aim, it spins reaction wheels inside its body. |
| V4 | 9.97 | Spin a wheel one way, and the craft turns the other. |
| V5 | 13.18 | It needs three to aim. It launched with four. |
| V6 | 15.97 | One failed in twenty thirteen, another in November. Two left: one short. (caption "2013"; two cues) |
| V7 | 20.80 | So thrusters burned hydrazine to aim, until the tanks ran nearly dry. (two cues) |
| V8 | 25.68 | Follow Media Diet for the physics behind the headlines. (CTA, ends 28.80) |
Whisper medium per take: exact (numbers as digits). Hook "ONE WHEEL / SHORT." renders at 134 px within the 720-px hook width.

## Operational
Dependencies symlinked from episode 29; frames and encode on disk; scratch in the session scratchpad. NASA Science blog pages (8 Dec,
11 Dec, 19 Nov 2026) and the NASA/JPL 2023 fuel article saved and read directly; Ars Technica (9 Dec) read for context.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 959330caa3ac6e780c4574aaeede2e7e46c556f154d1a6e4848b9070ab97c260 (15.9 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −1.9 dBTP; captions ink y 354–594,
x 187–896; labels x 188–893, y 1343–1476; 0 violations; caption↔speech 10/10; Whisper word recall 1.0 full pass and per line (spoken
numbers ↔ digits normalised); music 10.9–21.8 dB under speech; 15 chunk starts continuous; full 900-frame spike scan clean. Thumbnail =
frame 0 = candidate B as JPEG (SHA-256 aa1baf8e…96bb7), mean abs diff vs encoded frame 0 = 2.10/255. Cuts 1.47 · 6.34 · 9.89 · 13.10 ·
15.89 · 20.72 · 25.60 s.
Fixes: two source chips were too wide (172 label violations in the first build) → shortened, chunks 240–479 re-rendered, 0 violations;
preview passes on dish, foil, tally card, arc and dial (see QA.md).
Limits: NASA's 8 Dec post is just outside 72 h (11 Dec post inside it confirms the end); no fuel gauge, so the dial is scale-less tank
pressure; wheel/craft ratio, year counter and which wheels are crossed out are illustrative; not yet watched or listened to by a human.
