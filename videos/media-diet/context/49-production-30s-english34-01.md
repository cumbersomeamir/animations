# 49 · English episode 34 (30 s) — "912 miles, no refill?" (Hyundai NEXO's hydrogen range record and how a fuel cell makes power)

Output: `videos/media-diet/production/30s/2026-12-09-english-34/media-diet-30s-english34-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english34-01.jpg` = frame 0 (winning frame-zero candidate A). Batch 34 (9 Dec 2026).
Start check: disk intact (checkout at the remote tip 3638521, batch 33 delivered; episode-29 dependencies intact); nothing rendering; no
batch-34 folder, commit or checkpoint anywhere. Session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Choose verified recent tech news and explain one measurable mechanism using a dated primary source. Check past deliveries for repeats
and preserve approved creative format and app feedback. Compare two truthful 160px thumbnails and use the winner as frame zero. Hook,
visual proof, payoff and relevant CTA." English narration and upper safe-area captions; original or licensed music; exactly 30.000 s
1080×1920 H.264/yuv420p + AAC; verify full decode, frames, captions and audio; push MP4 + frame-zero thumbnail, preserving older work.

## Subject (actual), topic-history check and feedback applied
Hyundai Motor Company newsroom, "SEOUL, December 9, 2026": NEXO set the Guinness World Record for the "Longest distance by a
hydrogen-powered fuel cell electric vehicle (FCEV) without refueling" — 1,468.95 km (912 miles) on public roads in Japan, three
production-spec NEXOs, 4–6 Nov 2026; "more than twice NEXO's certified driving range in Korea of 720 kilometers"; beats the previous
record of 1,360.4 km (Toyota Motor North America, Aug 2021). Mechanism (US DOE "Fuel Cells", "Parts of a Fuel Cell"; DOE AFDC FCEV
pages): anode catalyst splits H2 into protons and electrons; the membrane conducts only positive ions and blocks electrons, so electrons
take the external circuit (the motor); at the cathode they unite with oxygen and the protons as water and heat; a battery adds bursts of
power and recaptures braking energy. No delivered episode covered hydrogen or fuel cells (context/11 searched).
Candidates set aside: Linghang tunnel-boring machine (no measurable result yet), "Haiyan" mini ground-effect craft (unquantified), a 100C
battery report and cold EV charging (battery repeats), an exascale benchmark (abstract), a fusion update (no result).
Feedback applied ("more powerful, trendy… not hit or miss"): a record number anyone grasps, a car on screen from frame 0, and one
mechanism with a visible "aha" (electrons forced to detour through the motor), paid off with a zero-based chart.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only A exported)
- A (winner, default): glowing cutaway SUV on a road — three H₂ tanks, fuel-cell stack, battery, vapour at the tailpipe; hook
  "912 MILES," / "NO REFILL?"; chip "illustration · fuel-cell SUV, layout illustrative".
- B (rejected, `?hook=B`): top view inside one cell (anode | membrane | cathode) with protons crossed and electrons in the wire to a
  motor; same hook.
- 160-px phone grid beside the english-30…33 thumbnails: hook ≈ 14.7 px cap height on both; hook contrast A 19.5 : 1, B 19.3 : 1; focal
  contrast A 9.4 vs B 9.5; edge density A 0.15 vs B 0.14 — a metric tie, so judged on read-at-a-glance: A is instantly "a car + 912
  miles", B reads as a diagram that needs study and resembles the last four thumbnails (all close-up diagrams) → A.
- That exact frame opens the film; the same cutaway returns at 17.37–21.62 s as the power-flow proof.

## Story and pacing (8 shots, cuts on caption boundaries)
0–2.50 hook (A) → 2.50–5.87 the paper SUV cruising ("Guinness World Record" + "Hyundai, 9 Dec 2026: longest FCEV drive without
refueling") → 5.87–9.92 push from a fuel-cell stack into one cell; six H₂ split at the anode catalyst into protons (+) and electrons (−)
("H₂ → protons + electrons" + DOE chips) → 9.92–14.47 protons cross the membrane, electrons bounce off it (red flash on "membrane"), the
wire lights and electrons run through a spinning motor ("membrane: protons only" → "electrons power the motor" + DOE chip) → 14.47–17.37
closer on the cathode: three O₂ split; protons + electrons + O form six H₂O droplets that drift out ("+ oxygen → water" + DOE chip) →
17.37–21.62 side cutaway: gold chevrons fuel cell → motor; cyan battery → motor during the burst (nose lifts, road speeds up); braking
reverses the flow (green motor → battery, wheels glow red, battery level rises) ("battery: bursts of power" → "braking energy → battery"
+ AFDC chip) → 21.62–25.77 payoff chart: certified 720 km, NEXO bar grows past the dashed 2 × 720 = 1,440 line to 1,468.95; old record
1,360.4 appears and the extra 108.55 km glows ("over 2× its certified range" → "+108.55 km on the old record" + chips) → 25.77–30 CTA sign.

## Narration = captions (approved English voice) — 68 words, 25.91 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Nine hundred twelve miles, no refill? (hook cue from frame 0 to the first cut: "912 MILES," / "NO REFILL?") |
| V2 | 2.60 | Hyundai's hydrogen Nexo just set a Guinness record. (caption "NEXO") |
| V3 | 5.95 | Its fuel cell splits hydrogen into protons and electrons. |
| V4 | 10.00 | Only protons cross the membrane, so electrons detour through the motor. |
| V5 | 14.55 | Then both meet oxygen and become water. |
| V6 | 17.45 | A battery adds bursts of power and recaptures braking energy. |
| V7 | 21.70 | Over twice its certified range, beating Toyota's record. |
| V8 | 25.85 | Follow Media Diet for the physics behind the headlines. (CTA, ends 28.97) |
Whisper medium per take: exact except "braking" heard as its homophone "breaking" and "912" written as digits.
Script changes: first draft 84 words / 31.0 s → tightened to 68 words; the hook "912 miles without refueling?" would have shrunk to ≈ 60 px
at the 720-px hook width, so V1 became "…no refill?" (record title: "without refueling") to keep ≈ 110 px hook text.

## Operational
Dependencies symlinked from episode 29; frames and encode on disk; scratch in the session scratchpad. Hyundai release and DOE/AFDC pages
saved and read directly.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 32c66d87594c87fe71ef5509a34f4e1d99dca62323179a7ea11ea80ec63e9b24 (14.0 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −2.0 dBTP; captions ink y 352–597,
x 190–894; labels x 190–890, y 1348–1478; 0 violations; caption↔speech 8/8; Whisper word recall 1.0 full pass and per line (912 and
braking/breaking normalised); music 11.0–17.1 dB under speech; 14 chunk starts continuous; full 900-frame spike scan clean. Thumbnail =
frame 0 = candidate A as JPEG (SHA-256 a31305b4…91b1), mean abs diff vs encoded frame 0 = 1.88/255. Cuts 2.50 · 5.87 · 9.92 · 14.47 ·
17.37 · 21.62 · 25.77 s.
Fixes: script tightened, framing passes, cutaway clarity, and a circuit fade that popped at 16.0 s (chunks 240–539 re-rendered; see QA.md).
Limits: record drive (Japan) vs certified range (Korea) measured differently (stated on screen); mechanism from US DOE pages, illustrated
generically; SUV and layout illustrative; not yet watched or listened to by a human.
