# 53 · English episode 38 (30 s) — "5.5 hours, nonstop." (Energy Singularity's HH70 tokamak: 19,835 s of steady plasma beats a 2003 record)

- **Output:** `videos/media-diet/production/30s/2026-12-14-english-38/media-diet-30s-english38-01.mp4` (30.000 s, 1080×1920, 30 fps,
  H.264 yuv420p + AAC).
- **Thumbnail:** `…/thumbnail-english38-01.jpg` = frame 0 (the winning frame-zero candidate B).
- **Batch:** 38 (14 Dec 2026).
- **Start check:**
  - The checkout was at the remote tip 5c568b9 (batch 37 delivered).
  - The episode-29 dependencies were intact and nothing was rendering.
  - There was no batch-38 folder, commit or checkpoint anywhere.
  - The session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Produce one fresh 30-second English app video. Cover a dated primary-source technology announcement from the last 72 hours, with one
measurable change and concrete visual proof. Use a clearly dated recent story if needed. Check delivered topic history and substitute a
verified new same-genre subject if this repeats. Keep the approved app format and feedback. Compare two truthful 160 px thumbnail
concepts and use the strongest as frame zero. One striking focal point, sparse large text, immediate hook, animated proof, payoff and
short relevant CTA. English narration and upper safe-area English captions only. Use original or licensed music below speech."

Delivery requirements:
- Exactly 30.000 s, 1080×1920, H.264/yuv420p + AAC.
- Verify full decode, frames, audio and captions.
- Commit and push the MP4 and the first-frame thumbnail without overwriting prior work.

## Subject (actual), dates, recency, topic-history check and feedback applied

### Subject
Energy Singularity's English release, dated 11 Dec 2026:
- At 5:23 p.m. Beijing time on 11 Dec 2026, HH70 (the first all-high-temperature-superconducting tokamak, Shanghai) achieved 19,835 s
  (about 5 h 30 min) of steady-state, long-pulse plasma operation in its 10,699th experiment.
- That beats the 18,974 s record that Japan's TRIAM-1M had held since 2003, by 861 s (about 14 min).
- Compared with the 11,339 s run days earlier: plasma current 14.6 kA → 18.7 kA, energy turnover 0.844 GJ → 1.422 GJ (TRIAM-1M: about
  15 kA and 0.11 GJ).
- The difficulty, in the release's words: wall impurities accumulate, radiation losses grow, the plasma is diluted, and in severe cases
  it can undergo radiative collapse. An AI-based real-time diagnostic and control system does state identification, early warning and
  real-time adjustment.

### Recency
- The run was about 74 h old at research time (14 Dec, about 11:15 UTC), right at the 72-hour edge.
- The news peg is Interesting Engineering, 13 Dec 2026, 22:33 UTC, inside the window. It also says no electricity or net energy gain was
  demonstrated.
- So this uses the brief's "clearly dated recent story" fallback, with a first-party date and time.

### Repeat check
- context/11 and the records were searched for HH70, Energy Singularity, TRIAM, superconduct, fusion, tokamak and plasma. The only fusion
  episode is english-26: ITER's 1,400 t sector module lowered with 5 cm of clearance. That was an assembly-logistics story with no plasma
  or record.
- This episode's machine, number, mechanism (wall impurities → radiation → collapse, held off by real-time control) and set pieces are
  all new. The tokamak is built from scratch.
- Candidates set aside:
  - perovskite-silicon "35.5 % record" (Interesting Engineering laser-supplier feature, no primary source or record holder);
  - Kodak microfilm (product PR);
  - spiderweb touch sensors (smaller);
  - typhoon-proof offshore wind-solar platform (no primary source found);
  - items older than 72 h or repeats (Discord's Rust client, the Aurora data centre, the iodine thruster, Voyager 1, Mars Odyssey);
  - Gemini's hallucination figure (vendor benchmark).

### Feedback applied
("More powerful, trendy… not hit or miss")
- A high-interest field (fusion) with a single huge number in the hook ("5.5 HOURS, NONSTOP").
- A record bar beaten on screen as the measurable proof.
- A mechanism shown as it is spoken: the wall lights, atoms break off and drift in, they glow, heat arrows leave, the plasma shrinks, and
  a control trace dips and recovers.
- An honest limit and payoff ("no electricity yet, but power plants must run for hours").

### Format rule honoured
No decorative motion:
- Nothing moves except what the line describes. The plasma is static except when the narration dims or shrinks it.
- The counter, bars, atoms, arrows, trace, bulb, cable and clock are each triggered by their words.
- No ambient particles. The glow sprites are static.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only B exported)
- **B (winner, default):** a close view of the vessel's cut face.
  - The glowing plasma cross-section (white-hot core to magenta edge) sits inside the tiled steel wall ring.
  - An amber D-coil frames it on a dark backdrop.
  - Hook "5.5 HOURS," / "NONSTOP" (136 px, gold first line); chip "illustration · tokamak cross-section, not to scale".
- **A (rejected, `?hook=A`):** the whole cutaway machine from high in front.
  - The plasma ring with its bright core shows through the open quarter, between the coils and the central column.
  - Same hook; chip "illustration · tokamak cutaway, not to scale".
- **160-px phone grid** beside the english-34…37 thumbnails:

  | measure | A | B |
  |---|---|---|
  | hook cap height | ≈ 14.7 px | ≈ 14.7 px |
  | hook contrast | 18.4 : 1 | 19.8 : 1 |
  | focal contrast (99th percentile ÷ median luminance of the subject band) | 2.4 | 4.0 |
  | edge density | 0.18 | 0.14 |

  B wins. It is one bright focal "eye" that reads at a glance. A's coils, column and plinth compete with the ring.
- Changes from the first preview: B pulled back slightly so more dark vacuum surrounds the plasma; the vessel cut-face ring darkened.
- That exact frame opens the film. The same cross-section returns in S4–S6.

## Story and pacing (8 shots, cuts on caption boundaries)
1. **0–2.11, hook (B).**
2. **2.11–6.59, wide cutaway tokamak** on the desk (plasma ring visible through the open quarter). Labels: "11 Dec 2026" → "HH70 ·
   Shanghai" → a seconds counter running to "19,835 s nonstop". Chip: "Energy Singularity, 11 Dec 2026 · illustration".
3. **6.59–10.09, record card "LONGEST TOKAMAK RUN"** (0–6 h axis to scale). The TRIAM-1M · Japan · 2003 bar grows to 18,974 s on
   "twenty-three-year-old". The HH70 · Shanghai · 2026 bar grows past it to 19,835 s, and the 861 s margin lights gold with "+14 min"
   ("record held since 2003" → "beaten by 14 minutes").
4. **10.09–14.05, close on the cut face.** The wall's tile lining lights gold on "wall" ("the wall"). On "atoms it sheds", 16 gold atoms
   break off the lining one after another and drift into the plasma, where they stay ("wall atoms build up inside").
5. **14.05–17.31, tighter.** The atoms glow on "glow" ("trapped atoms glow"). Orange arrows carry heat from them out to the wall on
   "radiating" ("heat radiates away") and the plasma dims. On "collapse" it shrinks to about 60 % ("the plasma can collapse").
6. **17.31–21.90, a desk monitor in front of the cut face** ("PLASMA STATE"). The trace is drawn live. On "warning signs" it dips gold
   with a warning mark while the plasma dims slightly ("AI spots warning signs"). On "adjusts" it turns green and recovers, a check mark
   appears and the plasma returns to full size ("adjusts in real time").
7. **21.90–25.79, wide on the machine.** On "no electricity" a cable draws out to a bulb that pops up and stays dark ("no electricity
   yet"). On "power plants" a clock dial pops up, and on "run for hours" its arc fills to 5.5 h ("plants must run for hours"). Chip:
   "Interesting Engineering, 13 Dec: no net energy gain".
8. **25.79–30, CTA:** the Media Diet sign flips up, with the machine still in the background.

## Narration = captions (approved English voice) — 76 words, 26.32 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Five and a half hours, nonstop. (hook cue from frame 0 to the first cut: "5.5 HOURS," / "NONSTOP") |
| V2 | 2.19 | On December eleventh, a Shanghai fusion machine held plasma that long, (two cues; caption "December 11") |
| V3 | 6.67 | beating a twenty-three-year-old record by fourteen minutes. (caption "23-year-old … 14 minutes") |
| V4 | 10.17 | The wall is the enemy: atoms it sheds build up in the plasma. (two cues) |
| V5 | 14.13 | They glow, radiating heat away, and can collapse it. (two cues) |
| V6 | 17.39 | An AI controller spots warning signs and adjusts in real time. (two cues) |
| V7 | 21.98 | No electricity yet, but power plants must run for hours. |
| V8 | 25.87 | Follow Media Diet for the physics behind the headlines. (CTA, ends 28.99) |

Whisper medium per take matches the script, with numbers written as digits.

Draft changes:
- **V2 v1** ("…held its plasma that long on December eleventh") was heard as "that longed on", so it was reordered to start with the
  date.
- **V5 v1** ("and can make it collapse") was trimmed to "and can collapse it" to fit the timing.
- **Hook:** "5½" was replaced by "5.5" because the ½ glyph is not certain in Space Grotesk.

## Operational
- Dependencies are symlinked from episode 29; frames and the encode are on disk; scratch is in the session scratchpad.
- The Energy Singularity release (energysingularity.cn) and the Interesting Engineering article were saved and read directly.
- Script and build sequence: voice → starts (V1 at 0.05 s; gaps 0.30–0.40 s) → cues → audio → film.js (header + english-29 renderer
  core + episode body) → render with 4 resumable chunk workers (all 900 frames in one pass).
- QA: `SKIP_FRAMES=1 bash build/build.sh`, run twice (the second after one pad chord was lowered) → thumbnail → JPEG.

## QA / limits (final export; details in the output folder's QA.md)
- **File:** SHA-256 9781276200b726892484739242ee2d275c1b42a219573d556741415a29f934e0 (15.2 MB, CRF 20).
- **Stream:** 900 frames; video, audio and container all 30.000 s; H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng).
- **Decode and loudness:** full decode clean; −15.0 LUFS / −2.0 dBTP.
- **Layout:** caption ink y 352–596, x 185–893; labels x 202–877, y 1341–1476; 0 violations.
- **Captions and speech:** caption↔speech 12/12; Whisper word recall 1.0 on the full pass and per line.
- **Audio levels:** music 13.2–16.6 dB under speech.
- **Motion:** 15 chunk starts continuous; full 900-frame spike scan clean.
- **Thumbnail:** frame 0 = candidate B as JPEG (SHA-256 ded0a7bd…55a83f). Mean abs diff vs the encoded frame 0 = 1.95/255.
- **Cuts:** 2.11 · 6.59 · 10.09 · 14.05 · 17.31 · 21.90 · 25.79 s.

**Fixes:**
- One pad chord lowered after the stem check (V4 music 10.1 → 13.4 dB under speech).
- Preview passes, listed in QA.md: wide shots pulled back, a layered plasma core, depth-tested atoms, the monitor re-placed, the
  bulb/cable/clock reframed, candidate B switched to the cross-section.

**Limits:**
- The run was about 74 h old at research time (the "clearly dated recent story" fallback).
- The figures are the company's own. There was no electricity or net gain.
- The tokamak, atoms, arrows, trace and props are illustrative.
- Not yet watched or listened to by a human.
