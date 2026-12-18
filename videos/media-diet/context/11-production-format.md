# 11 · Production format (30 s educational shorts) — durable context for future rounds

Approved 2026-11-02 (round production-30s-2026-11-02). Applies to Media Diet 30 s educational productions.
Do not create automation from this file; it is reference for future sessions.

## Channel genre (locked)
Tech news and breakthroughs, with explanations of everyday technology. One useful, sourced explanation per video;
a viewer who never installs the app still learns something correct. No ads, no store CTA, no invented claims.

## Exact skill (read-only art direction)
- URL: https://github.com/lemomo-ai/lemo-opuscar/blob/main/styles/visual-investigation/STYLE.md
- Module: `styles/visual-investigation` ("Visual Investigation — Style Prompt"); fetched raw 2026-11-02,
  sha256 9b39ebaa00c3d77ae544d7453e99b79caf4dfaae1d37798b1f995a5578aac30b (138 lines). Nothing cloned or executed;
  its demo tools (`footage.py`, `readcheck.mjs`, `mix.py`…) were NOT used — our own equivalents are original code.
- Kept: cold investigation bench; one event clock read inside the picture (`T+xx.x`, freezes and changes form at cuts);
  one finding per layout; uncertainty drawn (dashed = "may / depends"); freeze → circle (clockwise 0.5 s) → magnify;
  re-typeset transcriptions labelled `transcription` with the decisive line highlighted (multiply α 0.6, wiped L→R);
  short mono source tags above each frame; known/unresolved board (here KNOWN / DEPENDS) held ≥ 2.5 s; evidence-map ending
  with full source credits; elements cut in ≤ 0.1 s with a 3-frame white flash; hard cuts on a 0.5 s grid; no dissolves,
  bounces or scale pops; only drawn things animate progressively; camera static with slow push ≤ 1.022; something
  changes every second; sound palette (low D bed + room tone, quiet pizzicato Dm–B♭–Gm–A, clock tick per event second,
  procedural foley, voice ducking ≈ −9 dB); facts file mapping every claim.
- Adapted (brief overrides the style): portrait 1080×1920 instead of 1920×1080; app palette instead of greyscale + red
  (the single pointing accent is the icon's magenta); captions upper-centre instead of bottom subtitles; voice blend
  af_bella/am_puck instead of am_michael; no archival footage exists for an everyday-tech topic, so "sources" are official
  documents (transcribed) and drawn schematics (marked `schematic`); no presenter/mascot.

## Recurring scene rules
- One continuous scene language: a navy **examination bench** (rounded mat x 64–1016, y 512–1592, 48 px grid, ruler ticks)
  on which evidence objects are laid out; layouts change only on hard cuts.
- Objects are drawn line work: isometric **exploded stacks** for device internals, generic control buttons, props as
  schematic line art. Generic icons only (no OS screenshots, no brand logos).
- One event clock per film. Freeze = waves/clock stop + white flash + ring.
- Every factual layout carries its source tag; every inference/uncertainty is dashed or labelled.
- Ending: evidence map (sources linked to the object) + subtle signature (icon 64 px + "Media Diet" + "tech, explained").

## Palette (sampled from assets/icon.png → roles)
| role | value |
|---|---|
| ground | `#04061f` (icon navy `#000219` lifted) |
| bench / panels | `#0a0e36` / `#0e1345` |
| hairlines | `#2a2f72` (icon deep blue `#24287e`) |
| text / secondary / ticks | `#ECEAF6` / `#9094c4` / `#4a4f80` |
| **the one pointing accent** (rings, leaders, highlights, ✓, strike-through, sync lines) | `#fe4092` (icon magenta) |
| active / transmitting state | `#2addfa` (icon cyan) |
| uncertain / maybe | `#a359fa` dashed (icon violet) |
| off | `#3a3f6e` |
| paper (transcriptions) / ink | `#E6E4F0` / `#14163a` |

## Type
Space Grotesk 700 (captions 46 px), Inter 600 (labels 24–32 px), IBM Plex Mono 400/600 (tags 21–22 px, clock 64 px),
Source Serif 4 Italic (quoted originals 36–39 px). All OFL via @fontsource (pinned in package.json).

## Caption & safe areas (portrait 1080×1920)
- Top 0–300 px: nothing. Captions: upper-centre, **text ink y 350–470**, x 80–1000, max 2 short lines, word groups split
  into separate cues rather than squeezed (2-line baselines 394/452, 1-line baseline 424, 46 px, 10 px shadow).
- Essential content inside the bench, x 96–984, y 520–1580 (survives the ≤ 1.022 push); nothing essential below y 1600
  (platform overlay region). Checked per frame by `build/bounds_check.py` from the page's `window.TEXTS()`.
- Cue boundaries snap to real pauses in the narration (`build/cues.py`).

## Audio configuration
- Voice: Kokoro-82M v1.0 via kokoro-onnx 0.6.1 (PyPI, MIT) — model `kokoro-v1.0.onnx`
  (sha256 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5), voices `voices-v1.0.bin`
  (sha256 bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d), from github.com/thewh1teagle/kokoro-onnx
  release `model-files-v1.0`; weights Apache-2.0 (hexgrad/Kokoro-82M). Style vector = 0.7·af_bella + 0.3·am_puck,
  speed 0.98, lang en-us, espeak-ng phonemes (espeakng-loader). 24 kHz → 48 kHz (soxr), HPF 70 Hz, trimmed.
  NOTE: the "Meshline" cached model referenced in the brief was not present in this container; the same public model and
  the stated configuration were re-created here. Kokoro output was deterministic across runs in this session.
  Narration takes are committed (`audio/narration/*.wav`) as build inputs.
- Music/foley: synthesized in `build/audio.py` (no samples). Bed ≈ 30 dB under voice, ducking ≈ −9 dB under voice.
- Master: two-pass EBU R128 `loudnorm` to −15 LUFS integrated with a −2.0 dBTP ceiling before AAC (AAC overshoot adds ≈ 0.3–0.7 dB; delivered −1.9 dBTP). Accepted band −14…−16 LUFS, TP ≤ −1 dBTP.
- Check: one ASR + timing pass on the final export (faster-whisper base.en, offline). The agent cannot listen; ASR is
  the intelligibility proxy and the user should listen before posting.

## Timing template (30.000 s, 900 frames)
Hook 0–3 s · visible setup 3–8 s · mechanism/story 8–23 s · takeaway 23–29 s · elegant end 29–30 s.
Speech ≈ 24 s max (≈ 67 words at Kokoro speed 0.98), ≥ 0.3 s air between lines, last line ends ≥ 2 s before 30.0.

## Delivery
`videos/media-diet/production/30s/<date>/media-diet-30s-production-NN.mp4` + publishing-caption.txt, SOURCES.md (facts
file), LICENSES.md, QA.md, qa/ evidence; brief/script/storyboard/QA summary in context/12-… per production.
H.264 High yuv420p 1080×1920 30/1 fps, AAC-LC 48 kHz stereo 192 kb/s, exactly 30.000 s, faststart.

## Updates from the user's feedback (batch-02, 2026-11-02) — latest feedback overrides earlier style details
- 30s-01 (airplane mode) was reviewed and accepted; keep its identity (bench, palette, type, captions, signature) and
  never regenerate a used topic. Each new episode gets a **fresh storyboard with purposeful transitions** — no trims,
  recolours or re-cuts of old output.
- **No decorative motion disconnected from narration.** Every animated element must be triggered by, or illustrate, the
  line being spoken (e.g. waves only travel when the voice talks about them; ambient dust/particles are not used).
- Show the mechanism through scene changes (object → cutaway → chart → contrast → verdict → practical check → map),
  one finding per layout, cuts on the 0.5 s grid at narration boundaries.
- Word budget 65–80 words for a natural 30 s at speed 0.98 (≈ 22.5–25 s of speech); tighten the draft only for accuracy and timing.
- Sound may **demonstrate** the mechanism (event-linked, always under the voice), e.g. a rumble that drops when anti-noise
  engages, a leak hiss that stops when a seal closes.
- Keep the accepted app identity; no new characters or mascots in this production format.
- Caches to reuse (not committed): `production/30s/2026-11-02/.cache/{venv,models}` (Kokoro model/voices, faster-whisper
  base.en) and `production/30s/2026-11-02/node_modules` — later batches symlink them (`.cache/venv`, `.cache/models`,
  `node_modules`) so no re-download or re-install is needed; build/QA scripts are copied per episode.

## Episode log
| # | folder | topic | status |
|---|---|---|---|
| 01 | production/30s/2026-11-02/ | What airplane mode actually switches off | delivered, reviewed |
| 02 | production/30s/2026-11-02-batch-02/ | How noise cancelling headphones create quiet | delivered (context/13-production-30s-02.md) |
| feedback-01 | production/30s/2026-11-02-feedback-round/ | How a warehouse robot finds its way when GPS cannot help inside (Layered Tech Cutaway) | delivered (context/14-production-30s-feedback-01.md) |
| round02-01 | production/30s/2026-11-03-round-02/ | How emergency satellite messaging reaches help when there is no mobile signal (Layered Tech Cutaway, accepted recipe unchanged) | delivered (context/15-production-30s-round02-01.md) |
| hindi03-01 | production/30s/2026-11-03-hindi-03/ | Hindi news episode: iOS 27.2 adds Google's invisible SynthID watermark to iPhone AI images — how to check (Layered Tech Cutaway; Hindi Kokoro voice + Devanagari captions) | delivered (context/16-production-30s-hindi03-01.md) |
| hindi04-01 | production/30s/2026-11-04-hindi-04/ | Hindi news episode: Google Play Store (2 Nov 2026) reminds you if Play Protect stays off — what it does, how to keep it on | delivered (context/17-production-30s-hindi04-01.md) |
| feedback05-01 | production/30s/2026-11-05-feedback-05/ | Hindi news episode: Android screen-share privacy now blanks login/payment fields in Chrome (rollout from 14 Oct 2026, Android 15+) — how to check your version | delivered (context/18-production-30s-feedback05-01.md) |
| english06-01 | production/30s/2026-11-06-english-06/ | English news episode: Chrome's enhanced autofill suggests details from Gmail in forms (Google, 28 Oct 2026; U.S., Gemini in Chrome + Personal Intelligence) | delivered (context/19-production-30s-english06-01.md) |
| english07-01 | production/30s/2026-11-06-english-07/ | English news episode: WhatsApp Events invites now reach friends who aren't on WhatsApp — RSVP without the app, Events Home, address only after replying (Meta, 5 Nov 2026; rolling out over the following weeks) | delivered (context/20-production-30s-english07-01.md) |
| english08-01 | production/30s/2026-11-07-english-08/ | English news episode: text a recipe photo to Alexa for Shopping and the ingredients land in your cart — before/after, invite-only in the U.S. (Amazon, 6 Nov 2026) | delivered (context/21-production-30s-english08-01.md) |
| english09-01 | production/30s/2026-11-08-english-09/ | English news episode: your own Spotify on United seatback screens — Wi-Fi without a pass, QR scan, pick up where you left off, password stays on the phone, auto logout; Starlink planes first (Spotify, 5 Nov 2026) | delivered (context/22-production-30s-english09-01.md) |
| english10-01 | production/30s/2026-11-09-english-10/ | English news episode: Meta's Muse spaces — describe a school dashboard and it adds school-email events to your calendar, keeps itself updated; live wherever Muse is, no sharing yet (Meta, 6 Nov 2026) | delivered (context/23-production-30s-english10-01.md) |
| english11-01 | production/30s/2026-11-09-english-11/ | English news episode: Instagram's teen-detection AI goes global — suspected teens moved into Teen Account protections even with an adult birthday; Facebook rolling out, Threads later this year (Meta, 9 Nov 2026) | delivered (context/24-production-30s-english11-01.md) |
| bean45-01 | production/45s/2026-11-10-bean/ | Special 45 s physics explainer (user's Chicago Bean event, Sun 8 Nov 2026): how many people would move the Bean seven inches — real footage opening, imaginary loose-Bean model (μs 0.5, 300 N assumed) ≈ 1,600, real answer needs anchor strength | delivered (context/25-production-45s-bean-01.md) |
| english12-01 | production/30s/2026-11-11-english-12/ | English explainer under the approved feedback rules: why is 500 km/h so hard? BYD YANGWANG U9 Xtreme 503.17 km/h single-direction run (1 Nov 2026, FIA-recognised 6 Nov 2026) — drag ∝ v², power ∝ v³, 4 × 555 kW, heat, one-way caveat | delivered (context/27-production-30s-english12-01.md) |
| english13-01 | production/30s/2026-11-13-english-13/ | English explainer: why would a walking robot need wheels? Boston Dynamics' wheeled Atlas testbed ("Atlas on a Roll", 9 Nov 2026) — motor stress test, torque–speed limit, sim-to-real motor models | delivered (context/28-production-30s-english13-01.md) |
| english14-01 | production/30s/2026-11-14-english-14/ | English explainer: how can disorder beat a perfect pattern? MIT/Northeastern scale-rich network metamaterials (Nature, 11 Nov 2026) — localization in lattices, Euler buckling, beams of many sizes share damage | delivered (context/29-production-30s-english14-01.md) |
| english15-01 | production/30s/2026-11-15-english-15/ | English explainer: how do you catch this? SpaceX's first Starship upper-stage tower catch (Flight 15, 14 Nov 2026) — rocket-equation estimate, belly-first air braking, flip and burn, pins on the arms, heat shield as the constraint; first-frame rule applied | delivered (context/30-production-30s-english15-01.md) |
| english16-01 | production/30s/2026-11-15-english-16/ | English explainer: Ten fans. No jet fuel. COMAC CE-25A 19-seat electric airliner, first crewed flight (14 Nov 2026) — why only ~400 km: ~50x energy per kilo, ~2x efficiency back, batteries don't get lighter; short hops first | delivered (context/31-production-30s-english16-01.md) |
| english17-01 | production/30s/2026-11-15-english-17/ | English explainer: No joints. Just tension. Colorado State's TeCoBot tensegrity robots that link up by their claws (Nature Machine Intelligence, 11 Nov 2026; disclosed as just outside 72 h) — rods push out, the web pulls in; load spreads so it bends instead of breaking; loops around pipes; human-piloted for now | delivered (context/32-production-30s-english17-01.md) |
| english18-01 | production/30s/2026-11-15-english-18/ | English explainer: Copper isn't magnetic. Jake Rogers' 3D-printed mini hoverboard floating over copper (YouTube, 13 Nov 2026 UTC) — spinning magnets drive eddy currents whose field pushes back (Faraday/Lenz); stop spinning, it drops; limit: outward pull on each magnet (creator's estimate ≈ 6 kgf); needs motion + metal | delivered (context/33-production-30s-english18-01.md) |
| english19-01 | production/30s/2026-11-17-english-19/ | English explainer: Tiny label. Big problem. Genesis AI's model ran two robot arms that packed and taped a box for TechCrunch (17 Nov 2026) but struggled to peel a tiny label on a rerun — thin-film peel law (≈ 66× force at 10° vs 90°), lift the first edge; sensor gloves; hands last weeks; takeaway: lift a corner, pull steep | delivered (context/34-production-30s-english19-01.md) |
| english20-01 | production/30s/2026-11-17-english-20/ | English explainer: 24 hours to say hello. Voyager 1 reaches one light-day from Earth (NASA, 18 Nov 2026) — inverse-square spreading, < 10⁻¹⁸ W at Earth (estimate), narrow beam + 70 m DSN dishes, RTG −4 W/yr; bigger ears beat a louder voice (feedback: trendier, stronger topic) | delivered (context/35-production-30s-english20-01.md) |
| english21-01 | production/30s/2026-11-18-english-21/ | English explainer: This drill has no bit. Quaise's millimeter-wave drilling and Google's 50 MW superhot-geothermal deal (17 Nov 2026) — ~25 °C per km wrecks bits, super-hot water carries more energy, a fusion-style beam vaporizes rock; catch: first wells use ordinary drills; Earth's heat for data centers day and night | delivered (context/36-production-30s-english21-01.md) |
| english22-01 | production/30s/2026-11-19-english-22/ | English explainer: Five minutes. What's the catch? BYD Flash Charging — Tai 9 (Ti 9) launch 19 Nov 2026 claim (10→70 % in 5 min, 66.48 kWh LFP) vs Abu Dhabi press demo measured 5:17 / 8:57 — lithium plating, Joule heat ∝ I², battery sets the pace; five-minute claims mean the middle | delivered (context/37-production-30s-english22-01.md; QA.md; thumbnail .jpg) |
| english23-01 | production/30s/2026-11-21-english-23/ | English explainer: Kicked flat. How does it get up? ReLoco preprint (arXiv 2611.23916, 18 Nov 2026; HUST + Beijing Innovation Center of Humanoid Robots) — 64.5 kg Tiangong 3.0 kicked 47 times while standing: 34 falls → 34 autonomous get-ups (mean 2.64 s), 5 no fall, 8 safety cut-outs; first principles: CoM over the support area, hands' share → 0 N then stand; 400 N simulated head lift faded to 0; payoff: proves recovery, not toughness (kick force not measured) | delivered (context/38-production-30s-english23-01.md; QA.md; thumbnail .jpg) |
| english24-01 | production/30s/2026-11-23-english-24/ | English explainer: The safety net spread the crash. Microsoft's post-incident report (20 Nov 2026) on the 12 Nov 2026 Microsoft 365 / Outlook outage — a latent Windows defect froze busy gateway servers; automatic rerouting moved their load onto fewer servers and cascaded (over 80 % of North American servers unresponsive within two hours, then every region); payoff: rerouting needs spare room — planned walled-off gateway pools | delivered (context/39-production-30s-english24-01.md; QA.md; thumbnail .jpg) |
| english25-01 | production/30s/2026-11-27-english-25/ | English explainer: We hit an asteroid. Here's the scar. ESA Hera's first close views (25 Nov 2026): DART (2022, 579 kg at 6.1 km/s) left Dimorphos (151 m) with a stadium-sized crater across its face, tumbling; orbit 33 min shorter — first principles: ejecta recoil like rocket exhaust, β = 3.61 (Cheng et al., Nature 2023), so the rubble did most of the pushing; payoff: good news for planetary defence | delivered (context/40-production-30s-english25-01.md; QA.md; thumbnail .jpg) |
| english26-01 | production/30s/2026-11-29-english-26/ | English explainer: Fourteen hundred tonnes. Five centimeters to spare. ITER's seventh tokamak sector module (landed 26 Nov 2026; ITER Newsline "A tight squeeze"): ~1,400 t lowered between two installed modules — first principles: wedges narrow inward, a 140 mm radial offset opens ≈48 mm per side (140 × sin 20°); stops damp the 10–15 mm swing (gaps ≥ 30 mm); payoff: in-pit tables to 0.5 mm | delivered (context/41-production-30s-english26-01.md; QA.md; thumbnail .jpg) |
| english27-01 | production/30s/2026-11-30-english-27/ | English explainer: A thousand-degree fire. Ten minutes. Still walking. Fire-suit robot dog, Suzhou fire-station test 25 Nov 2026 (HIT Suzhou institute + Longjia Aerospace Materials; Science and Technology Daily via IT之家; SCMP) — 5–6 mm suit adapted from Long March 5 thermal protection; first principles: layers reflect, block and char/absorb heat; measured (developers): battery bay ~45 °C vs ~200 °C lithium danger; payoff: fabric next for firefighters | delivered (context/42-production-30s-english27-01.md; QA.md; thumbnail .jpg) |
| english28-01 | production/30s/2026-12-01-english-28/ | English explainer: Same Switch 2. One battery's glued in. One isn't. iFixit teardown of the revised European Switch 2 (reported by The Verge 30 Nov 2026) — launch model: battery on adhesive foam, pry tools + isopropyl alcohol (iFixit 2025); revised EU model: standard Phillips screwdriver; first principles: whole-face adhesive bond vs a few-point screwed clamp; cause: EU Battery Regulation user-replaceable rule (18 Feb 2027); payoff: a home fix, Europe only for now | delivered (context/43-production-30s-english28-01.md; QA.md; thumbnail .jpg)
| english29-01 | production/30s/2026-12-02-english-29/ | English explainer: Same AI. Five times faster? Amazon Trainium3SR (aboutamazon.com, 1 Dec 2026) — decode reads every weight for every token, so memory beside the chip (HBM) limits speed; memory inside (SRAM) is far faster; Amazon's figures: Ergo > 400 → up to 2,200 output tokens/s; payoff: Trainium3 reads the prompt, the SRAM chip writes the reply; two frame-zero candidates compared at phone-grid size, A exported | delivered (context/44-production-30s-english29-01.md; QA.md; thumbnail .jpg)
| english30-01 | production/30s/2026-12-03-english-30/ | English explainer: Why white pixels? Fujifilm X-T6 (Fujifilm release, 2 Dec 2026) — the new X-Trans CMOS 6 HR sensor's phase-detection pixels are white (sensitive to red and blue as well as green; the X-T5's were green); first principles: a colour filter absorbs the colours it blocks; Fujifilm: AF works one stop darker = half the light; payoff: focus locks in a dim room; frame-zero candidates A (macro mosaic) vs B (sensor + loupe) at 160 px, B exported | delivered (context/45-production-30s-english30-01.md; QA.md; thumbnail .jpg)
| english31-01 | production/30s/2026-12-04-english-31/ | English explainer: Cement in twenty seconds? UC Berkeley microwave carbon-plasma cement (Nature, online 25 Nov, issue 3 Dec 2026; release 30 Nov) — microwaves drive charge to carbon-fibre tips, sparks merge into ~2,400 °C plasma, the raw meal melts and becomes clinker within ~20 s (kiln ~1 h at ~1,450 °C); payoff: ~90% less CO2 with recycled concrete + clean power; frame-zero A (fibre-tip plasma macro) vs B (lab microwave) at 160 px, A exported | delivered (context/46-production-30s-english31-01.md; QA.md; thumbnail .jpg)
| english32-01 | production/30s/2026-12-05-english-32/ | English explainer: Faster than sound? Bombardier Global 8000 (Bombardier, 3 Dec 2026) — two Guinness titles: Mach 0.95 top speed (fastest civilian aircraft since Concorde) and a Mach 1.031 certification test flight with a NASA F/A-18 chase; first principles (NASA Glenn): near Mach 1 flow over the wing goes supersonic, a shock wave forms and drag jumps — the sound barrier — so jets don't cruise near Mach 1; frame-zero A (jet + vapour cone) vs B (Mach gauge past 1.0) at 160 px, B exported | delivered (context/47-production-30s-english32-01.md; QA.md; thumbnail .jpg)
| english33-01 | production/30s/2026-12-06-english-33/ | English explainer: Sails that spin? China's six-rotor-sail Ro-Ro ship for Airbus parts (CCTV News citing CSSC, via Global Times, 4 Dec 2026) — first principles (NASA Glenn): a spinning cylinder drags the air along, flow faster on one side and slower on the other, the airflow bends and the push acts at 90° to the wind; on the ship it points forward; payoff: builder says main-engine power −15 to −20% in ideal seas; frame-zero A (ship's rotor towers) vs B (rotor from above, bent flow, sideways push) at 160 px, B exported | delivered (context/48-production-30s-english33-01.md; QA.md; thumbnail .jpg)
| english34-01 | production/30s/2026-12-09-english-34/ | English explainer: 912 miles, no refill? Hyundai NEXO's Guinness record for the longest hydrogen fuel-cell drive without refueling, 1,468.95 km in Japan (Hyundai, 9 Dec 2026) — first principles (US DOE / AFDC): the anode catalyst splits H2 into protons and electrons, only protons cross the membrane so electrons detour through the motor, both meet oxygen as water; a battery adds bursts of power and recaptures braking energy; payoff: over 2× the 720 km certified range and +108.55 km on Toyota's 2021 record; frame-zero A (glowing cutaway SUV) vs B (inside one cell) at 160 px, A exported | delivered (context/49-production-30s-english34-01.md; QA.md; thumbnail .jpg)
| english35-01 | production/30s/2026-12-11-english-35/ | English explainer: A battery of air? China Energy Engineering's 350 MW "Nengchu-1" salt-cavern compressed-air storage plant in Tai'an, first grid connection 10 Dec 2026 (Science and Technology Daily / CCTV News citing CEEC) — mechanism (CEEC/CCTV; PNNL): spare power pumps air into an old salt cavern about 1 km down, the compression heat is kept in hot-water tanks, at peak hours the reheated air spins a turbine; payoff: 8 h in, 4 h out, 350 MW × 4 h = 1.4 million kWh, no fuel burned, over 70% back; frame-zero A (full cutaway) vs B (close on the cavern) at 160 px, A exported | delivered (context/50-production-30s-english35-01.md; QA.md; thumbnail .jpg)
| english36-01 | production/30s/2026-12-12-english-36/ | English explainer: One wheel short. NASA's 2001 Mars Odyssey ended its mission after more than 25 years at Mars, end-of-mission command 7 Dec 2026 (NASA Mars blog 8 Dec; NASA Perseverance update 11 Dec 2026) — mechanism (NASA/JPL 2023; NASA 19 Nov 2026): reaction wheels spin inside the body and the craft turns the opposite way; it needs three and launched with four; one failed 2013, one Nov 2026, two left; hydrazine thrusters stood in until a tank-pressure drop on 6 Dec; payoff: two left, one short; frame-zero A (orbiter in front of Mars) vs B (close on the four wheels) at 160 px, B exported | delivered (context/51-production-30s-english36-01.md; QA.md; thumbnail .jpg)
| english37-01 | production/30s/2026-12-13-english-37/ | English explainer: Bendy beats stiff. University of Michigan flexible-tail flapping foil for wave-powered robot boats (J. Fluids Eng., online 27 Nov 2026, DOI 10.1002/jofe.70004; arXiv:2608.06561, 6 Aug 2026; New Atlas 12 Dec 2026) — a foil heaved in still water with rigid, fully flexible and half-flexible tails: the fully flexible tail gives up to ~164% higher thrust per watt in every condition; each stroke sheds vortices that form a jet, rigid-tail vortices crowd together and decay, the lagging soft tail spaces them out and the jet lasts; limit: still water, one fin on a rig; frame-zero A (robot boat on a wave, bent soft fins) vs B (lab-fin macro) at 160 px, A exported | delivered (context/52-production-30s-english37-01.md; QA.md; thumbnail .jpg)
| english38-01 | production/30s/2026-12-14-english-38/ | English explainer: 5.5 hours, nonstop. Energy Singularity's HH70 all-HTS tokamak (company release 11 Dec 2026; Interesting Engineering 13 Dec 2026) — 19,835 s of steady plasma beats the 18,974 s record TRIAM-1M had held since 2003 by ~14 min; wall atoms build up, radiate heat and can collapse the plasma; AI real-time control warns and adjusts; no electricity yet. Frame zero = candidate B (glowing plasma cross-section). Record context/53 | delivered 14 Dec 2026: 30.000 s, 900 frames, −15.0 LUFS, 0 layout violations, captions 12/12, ASR 1.0, music 13.2–16.6 dB under speech; thumbnail = frame 0 |
| english39-01 | production/30s/2026-12-15-english-39/ | English explainer: Built with no anode. KAIST anode-free lithium-metal cell (KAIST release 14 Dec 2026; Nature Communications doi 10.1038/s41467-026-79429-1; Interesting Engineering 15 Dec 2026) — lithium plates onto bare copper on the first charge and piles up unevenly, lumps react lithium away; added LiBF4's anions grip the copper first, before charging, like primer on a wall, so lithium lands flat and dense; 1.29 Ah pouch cell: 2.6x the standard-electrolyte capacity after 100 cycles. Frame zero = candidate A (cell cross-section with the empty anode slot). Record context/54 | delivered 15 Dec 2026: 30.000 s, 900 frames, −15.1 LUFS, 0 layout violations, captions 12/12, ASR 1.0, music 13.4–17.4 dB under speech; thumbnail = frame 0 |
| english40-01 | production/30s/2026-12-16-english-40/ | English explainer: A fourth color. LG Quad Color Micro RGB AI TV (LG release, Seoul, 16 Dec 2026; The Verge 16 Dec 2026) — screens mix shades from red, green and blue, and three lights only reach colors inside their triangle on the color chart; vivid sea and sky blue-greens fall outside; LG adds cyan light sources beside the other three, a fourth corner stretches the triangle toward them; LG puts its color area at up to 130% of BT.2020 (LG claim, area ratio). Frame zero = candidate B (color chart, triangle stretched to a cyan corner). Record context/55 | delivered 16 Dec 2026: 30.000 s, 900 frames, −15.1 LUFS, 0 layout violations, captions 9/9, ASR 1.0, music 13.2–16.0 dB under speech; thumbnail = frame 0 |
| english41-01 | production/30s/2026-12-18-english-41/ | English explainer: Nuclear clock. Physics World's 2026 Breakthrough of the Year (17 Dec 2026): the first nuclear clocks (PTB / TU Wien; Tsinghua) — top clocks tick with light that makes electrons jump, but stray fields nudge outer electrons; the nucleus, about 100,000 times smaller, is far harder to nudge; thorium-229's nucleus flips with ultraviolet laser light tuned to a millionth of an electron volt; in Vienna a thorium clock ran on its own for over 24 hours (PTB release / Nature, 7 Oct 2026). Frame zero = candidate B (bench: violet beam through a glowing crystal before a 24-hour dial). Record context/56 | delivered 18 Dec 2026: 30.000 s, 900 frames, −15.2 LUFS, 0 layout violations, captions 9/9, ASR 1.0, music 14.4–17.4 dB under speech; thumbnail = frame 0 |

## APPROVED FEEDBACK RULES (11 Nov 2026) — supersede conflicting rules below
See context/26-approved-feedback-rules-2026-11-11.md (Theory of Marketing structure, 0–3/3–5/5–21/21–27/27–30 s pacing, separate
2–4-word thumbnail, captions within x 100–900 / y 230–1500, one visual idea at a time, sequential diagrams, verified sources in notes,
announcement vs prototype vs shipped, Bean-episode quality benchmark).

## FORMAT UPGRADE (feedback round, 2026-11-02) — supersedes conflicting rules above
User feedback: the flat Visual Investigation card look was judged too weak/flat. From this round on, every new Media Diet
30 s episode uses the **"Layered Tech Cutaway"** style recipe below. Earlier sections stay valid only where they do not
conflict (sourcing discipline, one finding per beat, no decorative motion, voice config, delivery specs).

### Style recipe: Layered Tech Cutaway (the style is the craft — a rendering library is not the style)
- Reference reviewed by the user: https://www.instagram.com/p/DfOg0TEDoTk/ — taken from it: warm tactile layered sets,
  jointed cut-out props, real-looking paper edges and cast shadows, distinct locations, narrative scene progression.
  Its folklore story is NOT Media Diet content; Claude could not open Instagram from this environment and works from the
  user's description.
- **World:** a genuinely dimensional handcrafted paper miniature of the episode's subject (e.g. a warehouse), standing on a
  layered paper table: walls/shelves stand above the floor; laminated two-tone card walls with visible stacked paper
  edges; paper grain (bump + fibre texture) and slight per-card tint variation; real cast shadows from a low warm key light
  placed so shadows fall toward the camera; cool brand-coloured stock (navy/violet/lavender/cyan/magenta from the icon).
- **Props are jointed and physical:** hinged roofs that lift, maps that unfold panel by panel, crates that slide and settle,
  paper path strips that flip — the mechanism is acted out by objects, never by a presenter or mascot.
- **Cutaway grammar:** remove/cut a wall to see inside (cut edges in a light pink "section" colour), lift lids, open boxes.
- **Camera:** a distinct set-up per beat (exterior low/3-4 angle, interior close, oblique overhead, high 3-4 over a desk
  prop, low aisle), at least five meaningful cuts per 30 s; eased crane/dolly moves only — never a lens drifting over a
  static page, no camera bobbing; restrained depth of field (bokeh focus on the subject, small aperture; overheads nearly sharp).
- **Sensing/measurement effects are the measurement:** e.g. one lidar sweep computed by ray casting against the set, dots
  only where rays hit; no decorative looping lines; stylised, not a dangerous-beam demo.
- **Labels:** only useful steps, no dense labelling; at most one small readout when it carries the idea (e.g. a stopwatch).
- **Signature/CTA:** a small physical paper sign with the app icon + "Media Diet" in the final 3–4 s, voiced CTA
  ("Follow Media Diet for technology explained."); no intrusive ad, no invented app capability.
- Implementation used (replaceable): three.js 0.170 (shadow-mapped MeshStandardMaterial paper, BokehPass, MSAA target),
  SwiftShader in headless Chromium; 2-D overlay canvas for captions/readouts; ≈ 2.8 s/frame on 4 CPU cores.

### Caption & safe areas (supersedes the y 350–470 rule)
- Leave y < 300 clear of meaningful text. Captions in the upper safe region below account overlays: **ink y 340–520,
  x 90–990, max two readable lines (50 px Space Grotesk 700), no overlaps**, soft dark band behind for legibility.
- Keep crucial diagrams/mechanism out of side and bottom UI areas (mechanism action roughly x 120–960, y 540–1550).
- Re-render if text is small, obstructed, or a scene is static.

### Audio (additions)
- Music subtle and sustained; **no repetitive loops or ostinatos** (removed after feedback); voice clearly upfront.
- Foley tied to on-screen physical events (paper rustle, taps on cuts, pulse ticks, one sweep sound per real scan).
- Voice unchanged: Kokoro-82M v1.0 af_bella 0.7 + am_puck 0.3, speed 0.98, en-us (cached model reused).

### Script rules (additions)
- Strong opening question, mechanism narrated as it is shown, clear takeaway, short natural CTA in the last 3–4 s.
- Express material qualifications briefly inside the relevant sentence (e.g. "a lidar-equipped robot", not "all robots");
  no long generic disclaimers, no filler, no motivational claims.

### Delivery path for feedback rounds
`videos/media-diet/production/30s/2026-11-02-feedback-round/media-diet-30s-feedback-01.mp4`; production notes, code and
QA stay in the repo; only finished MP4s go to a local review folder.
