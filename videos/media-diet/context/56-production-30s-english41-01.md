# 56 · English episode 41 (30 s) — "Nuclear clock." (Physics World's 2026 Breakthrough of the Year: a clock that ticks with an atom's nucleus; the Vienna thorium clock ran on its own for over 24 hours)

- **Output:** `videos/media-diet/production/30s/2026-12-18-english-41/media-diet-30s-english41-01.mp4` (30.000 s, 1080×1920, 30 fps,
  H.264 yuv420p + AAC).
- **Thumbnail:** `…/thumbnail-english41-01.jpg` = frame 0 (the winning frame-zero candidate B).
- **Batch:** 41 (18 Dec 2026).
- **Start check:**
  - The checkout was at the remote tip ea1e06d (batch 40 delivered).
  - The episode-29 dependencies and the scratch tools were intact, and nothing was rendering.
  - There was no batch-41 folder, commit or checkpoint anywhere.
  - The session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Produce a fresh 30-second English app video. Recent primary-source tech news with a tangible measurable mechanism. Prefer past 72
hours or use a clearly dated recent story. Guard against repeated topics using the actual episode history. Keep the approved
app-specific format and feedback. Compare two truthful thumbnails at 160px and use the best as frame zero. Strong focal point, sparse
text, immediate hook, animated proof, payoff and short app CTA. English narration and upper safe-area English captions only, original or
licensed music."

Delivery requirements:
- Exactly 30.000 s, vertical 1080×1920, H.264/yuv420p with AAC.
- Verify full decode, frames, audio and captions.
- Push the MP4 and the first-frame thumbnail, preserving earlier outputs.

## Subject (actual), dates, recency, topic-history check and feedback applied

### Subject
Physics World (Hamish Johnston, 17 Dec 2026), "Builders of the first nuclear clocks share the Physics World 2026 Breakthrough of the
Year".
- **The award:** to two independent teams for creating the first nuclear clocks, chosen by the Physics World editorial team:
  - Peik / Schumm at PTB and TU Wien;
  - Ding at Tsinghua University.
- **The mechanism (Physics World):** in an atomic clock the quantum states belong to the electron orbitals; a nucleus is "about 100,000
  times smaller than atoms" and "much less likely to be affected by electromagnetic noise".
- **The result (PTB release, 7 Oct 2026, two Nature papers):**
  - The laser had to match thorium-229's transition "to within one millionth of an electron volt". Thorium-229 has two very close
    nuclear states, so a laser can flip it.
  - The Vienna clock, built with PTB's laser and TU Wien's thorium-doped calcium fluoride crystals, "could operate stably for over 24
    hours without user intervention". It was compared with an optical atomic clock at BEV–PTP.
  - Its stability "does not yet set any world records" against the best optical atomic clocks.
- **Background:**
  - PTB 2024 (Phys. Rev. Lett. 132, 182501): 148.38 nm, 8.356 eV, vacuum UV.
  - Tsinghua (Nature, online 7 Oct 2026): a 148-nm continuous-wave vacuum-UV laser.

### Recency
- The award article is dated 17 Dec 2026, about one day old at research time (18 Dec), so it is inside the 72-hour window.
- The underlying result is clearly dated: 7 Oct 2026 (PTB release, Nature).

### Repeat check
No delivered episode covers clocks, timekeeping, metrology, atomic or nuclear transitions, laser spectroscopy or thorium. context/11 was
searched for clock, time, atomic, nuclear, laser, thorium, PTB and metrology.
- **Nearest:** english-26 (ITER) and english-38 (HH70 tokamak) are fusion energy, and english-20 (Voyager) is signal delay.
- **Candidates set aside (SOURCES.md):**
  - Gemini Live Duplex 1 (16 Dec): a benchmark score, not a physical mechanism.
  - NASA X-59 50th flight (16 Dec): too close to english-32's sound barrier, and a flight count.
  - MetOp-SG-B1 launch: outcome unconfirmed.
  - D-Wave 17-qubit system: secondary sources only.
  - WeRide right-hand-drive robotaxi: no mechanism.
  - Chip investments: finance.
  - HKUST elastocaloric cooler, NICT deep-UV micro-LED, Kyoto 600 °C SiC transistor: older than the window.

### Feedback applied
("More powerful, trendy… not hit or miss")
- The year's headline physics award, a two-word hook ("NUCLEAR / CLOCK").
- The mechanism is acted out by objects as it is spoken:
  - an electron hops on "jump";
  - field ribbons sweep and the tick gauge wobbles on "nudged";
  - the camera dives to the still nucleus on "nucleus";
  - a violet beam flips it on "flips";
  - a pointer settles into a hair-thin notch on "millionth";
  - the 24-hour dial goes round and past while the lock lamp stays green.
- Sound demonstrates the mechanism:
  - steady ticks, then ticks that wobble in time and pitch when the electrons are nudged;
  - steady low ticks for the nucleus;
  - a glide that rings only in the notch;
  - 24 ticks round the dial and a lock chime.

### Format rule honoured
No decorative motion. Every animated element follows a word:
- the beam on "light", the electron hop on "jump", the ribbons and gauge wobble on "nudged";
- the dive on "nucleus", the ribbons passing the still nucleus on "harder";
- the beam and flip on "flips", the energy-card dot on "flips", the pointer on "tuned" and "millionth";
- the crystal glow on "thorium", the lock lamp on "clock", the dial on "ran" … "hours", and the sign on the CTA.

The slow electron orbit and the nucleus's slow turn are the model's idle state, kept small. There are no ambient particles. Camera
moves are eased push-ins per shot.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- **B (winner, default):** a paper lab bench.
  - A violet laser beam lights a crystal on a post, with a white 24-hour dial (hand just past 24) and a green "locked" lamp.
  - Hook "NUCLEAR" / "CLOCK" (150 px, gold first line).
  - Chip "illustration · Physics World · 17 Dec 2026".
- **A (rejected, `?hook=A`):** the atom cut away, a violet beam lighting its nucleus inside the orbit rings.
- **160-px phone grid** beside the english-36…39 thumbnails:

  | measure | A | B |
  |---|---|---|
  | hook cap height | ≈ 14.7 px | ≈ 14.7 px |
  | hook contrast | 17.6 : 1 | 17.8 : 1 |
  | focal contrast (99th percentile ÷ median luminance of the subject band) | 6.5 | 8.9 |
  | edge density | 0.10 | 0.11 |

- **Why B wins:** at 160 px the white dial is one clear subject, and "NUCLEAR" over a clock face reads as the story. A's translucent
  shell raises the background, and its small nucleus loses focus.
- **Changes from the first preview:**
  - The dial face was re-printed upright; the first version's numerals were rotated.
  - The bench was framed wider so the dial fits.
  - The beam after the crystal was removed.
  - A was framed lower so the atom clears the hook.
- That exact frame opens the film, and S7 returns to the bench for the 24-hour run.

## Story and pacing (8 shots, cuts on caption boundaries)
1. **0–3.25, hook (B).** The bench: beam, glowing crystal, dial, green lock lamp.
2. **3.25–6.41, atom cut-away.** An orange clock laser reaches the inner electron on "light"; on "jump" the electron hops out to the next
   ring with a flash; the tick-rate gauge stands steady. Big label "atomic clock". Chip "illustration · atom not to scale".
3. **6.41–9.41, same atom.** On "nudged" amber field ribbons sweep through, the rings and electrons wobble and the gauge needle jitters
   ("fields shift the tick"). Chip "stray electric and magnetic fields · illustration".
4. **9.41–14.14, dive to the centre.**
   - On "nucleus" the camera pushes through the cut-away and the shells fade. On "100,000" the label "≈ 100,000× smaller".
   - On "harder" the ribbons pass the nucleus: it stays still while the electron beside it wobbles.
   - Chip "Physics World: a nucleus is ~100,000× smaller than an atom".
5. **14.14–17.57, close on the nucleus.** On "Thorium's" the label "thorium-229"; on "flips" a violet ultraviolet beam reaches it, the
   nucleus glows and the dot on the energy card ("two close states") steps from ground to excited. Chip "PTB: two very close nuclear
   states · vacuum-UV laser".
6. **17.57–20.27, upright laser-color scale.** On "tuned" the pointer climbs and hunts; on "millionth" it settles exactly in the
   hair-thin thorium-229 notch, its lamp lights, and the camera pushes in on the notch ("within 1 millionth eV"). Chip "PTB: the laser
   must match the nucleus that closely".
7. **20.29–24.71, the bench.**
   - On "Vienna" the beam switches on ("PTB + TU Wien"); on "thorium" the crystal glows; on "clock" the lock lamp turns green.
   - On "ran" the 24-hour dial's hand sweeps round, filling a green arc; on "24" it passes the top ("24 h+ on its own") and runs on to
     about 25 h while the lamp stays green.
   - Chip "illustration · Nature, 7 Oct 2026 · vs an atomic clock".
8. **24.71–30, CTA:** the Media Diet sign flips up in front of the atom.

## Narration = captions (approved English voice) — 76 words, 26.18 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Physics World's breakthrough of the year: a nuclear clock. (hook cue from frame 0 to the first cut: "NUCLEAR" / "CLOCK") |
| V2 | 3.33 | Top clocks tick with light that makes electrons jump. |
| V3 | 6.49 | But outer electrons get nudged by stray fields. |
| V4 | 9.49 | The nucleus, about a hundred thousand times smaller, is far harder to nudge. (two cues; caption "about 100,000") |
| V5 | 14.22 | Thorium's nucleus flips with ultraviolet laser light, tuned to a millionth of an electron volt. (two cues) |
| V6 | 20.37 | In Vienna, a thorium clock ran on its own for over twenty-four hours. (caption "24 hours") |
| V7 | 24.79 | Follow Media Diet for the physics behind the headlines. (CTA, ends 27.91) |

Whisper medium transcribed every take exactly ("100,000", "24" as digits).

Timing:
- Line gaps are 0.28 s. A first pass at 0.25 s tripped the audio script's 0.25-s overlap guard, so all starts and events were shifted.

## Operational
- Dependencies are symlinked from episode 29; scratch is in the session scratchpad.
- Sources were read through web fetches on 18 Dec 2026:
  - the Physics World award article;
  - the PTB release on EurekAlert;
  - the Google, NASA and HKUST pages for the set-aside candidates.
- Script and build sequence:
  1. voice → starts → word timestamps (Whisper) → cues → audio, with a stem check before rendering;
  2. film.js = header + english-29 renderer core + episode body; the english-40 desk-mat tiling fix is kept;
  3. render with 4 resumable chunk workers.
- Preview fixes before the render:
  - The shell cut-edge rims were made faint; at full strength they read as extra orbits.
  - The nucleus close-ups were re-aimed so they sit mid-frame instead of under the label.
  - The energy card was made smaller and moved off the nucleus.
  - The tuning scale was stood upright, because a flat scale could not fit the portrait frame; the pointer moved to a side rail so the
    notch stays visible, and the title was printed along the scale.
  - The gauge was raised on a stand and moved into frame.
  - The lock lamp was moved toward the centre.
- Music: chords under speech at 0.08–0.09 gain. The stem check gave 14.4–17.4 dB under speech, so nothing was lowered.

## QA / limits
Final export `media-diet-30s-english41-01.mp4` (SHA-256 be062882d310a7e6a8b227a414c6eab5e39341880512ee68fb6524becbd8b45b,
12,893,361 bytes): H.264 High yuv420p 1080×1920 30 fps, **900 frames**, video / audio / container **30.000 s**, AAC 48 kHz stereo
(eng); full decode clean (exit 0, no errors); **−15.2 LUFS**, true peak −1.8 dBTP, LRA 2.5 LU; captions ink y 342–612, x 196–885,
labels x 180–899, y 1340–1476, **0 layout violations**; caption ↔ speech **9/9**; Whisper word recall **1.0** full pass and per line;
music **14.4–17.4 dB** under speech per line; 0 one-frame spikes, 15 chunk starts continuous (the only large non-cut change is the
field-ribbon sweep in S4, frames 392–423, checked frame by frame); contact sheets inspected.
Thumbnail `thumbnail-english41-01.jpg` = frame 0 = candidate B (SHA-256 740e9fbbff67147a6d4e3eecbca51e4fcd303a96923e011d4abbc80cf30290a7).
Render: one pass of 900 frames, no re-renders (english-40 desk-mat fix kept).
Limits: the thorium clock "does not yet set any world records" (PTB) and is not claimed to beat atomic clocks; "100,000× smaller" is
Physics World's round size ratio, not a stability ratio; atom, nucleus (13 balls), fields, gauge, scale, bench and dial are labelled
illustrations, not to scale; the award is shared with Tsinghua University (named in SOURCES.md and the caption, not on screen); not yet
watched or listened to by a human. Details: production/30s/2026-12-18-english-41/QA.md.
