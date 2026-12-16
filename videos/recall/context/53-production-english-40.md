# 53 — English-40 (2026-12-16 batch 40): "Why does it slow at the end?" (why a door closer slows a door just before it shuts)

**Output:** `videos/recall/production/30s/2026-12-16-english-40/recall-30s-english40-01.mp4`, with a separate vertical thumbnail
`recall-30s-english40-01-thumbnail.png` (frame 0 + Recall pill above the title, as E29–E39).

- **Format:** 11, with the 2026-11-13 and 2026-11-15 batch notes.
- **Style:** 15, unchanged (same performer with the E13 legs, café, palette, Fredoka caption pill, English voice, score engine and CTA).
- **Language:** English only.
- Earlier MP4s are preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 40 • 2026-12-16-english-40 • recall. Produce a fresh 30-second English app video. Why a door closer slows a door just before
  it shuts. Show the hydraulic passage in an animated cutaway. Check actual episode history and use a different verified same-genre
  topic if repeated."
- Keep the approved format and feedback.
- Two truthful first-frame thumbnails compared at 160 px; the clearer one becomes frame zero (one strong focal point, visual tension, spare large text).
- Open on the hook, animate tangible proof, give the payoff and a short relevant app CTA.
- English voiceover and upper safe-area English captions only; licensed or original music below the narration.
- Exactly 30.000 s, 1080x1920 H.264/yuv420p + AAC; verify full decode, frames, captions and audio.
- Commit and push the MP4 and first-frame thumbnail, keeping prior outputs; report the commit and QA.

## Topic check → kept
Door closers (the overhead hydraulic closer, its spring, piston, oil, valves or latch speed) appear nowhere in F01–E39. This was checked in
`05-progress.md`, `11-production-format.md`, the episode records and a `git grep` for "closer". The subject is new and was made as
requested. The genre is the same as E37–E39: an everyday object's hidden mechanism, in a cut-away.

## Order of work (facts)
- No prior work was active (E39 complete and pushed, f6a94fc).
- The folder was scaffolded from E39 (hook code removed).
- A research sub-agent gathered sources while the narration and timeline were made.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why does it slow at the end? | 1.23 |
| l02 | 1.60 | Fast at first, then it creeps the last few inches. | 2.63 |
| l03 | 4.50 | Up top, the closer hides a spring and a piston in oil. | 3.30 |
| l04 | 8.00 | Opening the door squeezes the spring. | 1.72 |
| l05 | 10.00 | Let go, and the spring pushes back, but the oil must squeeze out through narrow valves. | 4.97 |
| l06 | 15.30 | Near the end, the piston covers the main port, so oil leaves through a second valve, set to ease the door in. | 6.25 |
| l07 | 21.90 | Two screws, two speeds: one for the swing, one for the last few degrees. | 4.16 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

Narration changes:
- l02 was "It swings shut quickly…"; ASR heard "Its swings".
- l03 was "…a spring, a piston and oil."; the full-mix ASR heard "A piston in oil".
- Both were reworded, and the final ASR is clean.

## Sources (read 2026-12-16; quotes, claim map and facts vs what varies are in the output folder's `docs/SOURCES.md`)
- **US 4,378,612** (Schlage, 1983) [full][verbatim]: "The door continues to close under control of the main speed regulating valve 20 until the piston head 61 passes fluid passage 25. At this point, fluid enters the speed control system only through area 16 and into the latch speed valve port 34 and passes the latch speed regulating valve 10, where it is metered at the latch speed rate."
- **US 10,858,872 B2** (Schlage, 2020) [full][verbatim]:
  - the spring drives the door closed "while the hydraulic fluid resists such movement and slows the door speed";
  - the main speed screw reduces "the effective cross-sectional area" of the passage.
- **US 4,793,023** (Yale, 1988) [full]: wall passages "obscured or opened by a portion of the piston"; latch fast or slow, "adaptable to either alternative".
- **US 5,502,874** (Schlage) [full][verbatim]: latching "during about the last 10 to 15 degrees", and this design latches faster.
- **US 3,220,047** and **US 4,019,220** (check valve) [full].
- **LCN 4050A** [full]: "Latch Speed (L)- this controls door speed during the last few degrees of door closing"; closing time "evenly divided between main speed and latch speed".
- **dormakaba 7300** [full]: "Door should not slam in order to close."
- TS93 / TS Compakt / Norton 7500 (latch zone about 7–15°) and GEZE TS 3000/5000 ("accelerated in the last degrees") were read as variation.
- The ADA 2010 §404.2.8.1 timing rule is context only.

**Facts vs what varies:**
- The latch valve can be set slower (shown; "set to ease the door in") or faster. The narration avoids "every closer" and "always".
- The latch zone varies, so the narration says "the last few degrees".
- One generic, unbranded rack-and-pinion closer is drawn.
- Ports, valves and flow are drawn several times larger than real, and the giant close takes about 11 s (real: about 3–7 s).

## CTA
Same verified wording as E13–E39: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates were compared at 160 px beside E37–E39 (`qa/frame0_candidates_phone_grid.png`).
  - A: the cut-away closer in a 3/4 view, ports glowing, with a lime push arrow and the title on the dark wall.
  - B: the café back-room door mid-swing with its small closer, and the performer watching.
  - **A** was chosen: one focal point with tension (oil pushed through glowing ports), a clean title field; in B the closer is a small box.
- **Colour code:** lime = section outlines, flow dots, port glows, arrows and the café trail; amber oil; blue-grey piston; sage spring; coral only for "main port".
- **Proof sequence:**
  1. Hook: the port is covered and the flow narrows.
  2. Café door: fast, then creeping (trail).
  3. The cover lifts; tags "spring", "piston", "oil".
  4. Opening turns the pinion and squeezes the spring; the check ball opens.
  5. Let go: the ball seats and flow runs through both valves ("valves").
  6. Latch close-up: the piston covers the "main port" and flow continues through the "second valve"; pull back, "eases in".
  7. The two screws turn ("swing", "last few degrees").
- **Closing motion:**
  - It is integrated over time (dxl/dt ∝ −(1 + r·covered)·√(…)), with r solved so the port is covered on "covers" and the door shuts on "in".
  - The door angle comes from slide-track arm kinematics.
  - The foley is timed from the renderer's events in `physics.json`.
- **Preview fixes:**
  - cover state reversed;
  - diagonal 3/4 cameras (the long body would not fit side-on);
  - arm hinge/normal signs fixed;
  - clearer port hand-over;
  - café camera raised;
  - performer turned to watch the door;
  - frame-0 camera moved (title on the plain wall).

## Skill adjustments learned this round
- Integrate a mechanism's motion over time and solve one constant so key events (port covered, door shut) land on spoken cues. This is more truthful than keyframing positions by hand.
- Run ASR on the full mix, not only on single lines. Music and foley can turn "and oil" into "in oil". Reword to a phrase that is true either way rather than fight the mishearing.
- Moving trails drawn from 3D points need the same label-region filter as tags.

## Progress
- 2026-12-16:
  - topic kept (new); sources verified; narration hedged ("set to ease the door in");
  - closer cut-away + café door; two frame-0 candidates (A chosen); preview passes; foley + mix;
  - full render 1: 24/25 (café trail outside the label region) → trail filtered, frames 44–134 re-rendered;
  - full-mix ASR misheard l03 → reworded, physics + mix re-run, frames 128–242 re-rendered (determinism verified both times), re-mux;
  - final QA 25/25; committed and pushed.

## QA summary (verification results; details in the output folder's `qa/QA.md`)
- **Files:**
  - MP4 sha256 `cf4d2237c3a9471e8f709d7d7c0d3172f806b3bfe5c3165148e3fb3236b40028`, 10,360,711 bytes.
  - Thumbnail sha256 `263478a61fba0cb742f94a592bbf91ed37723f632d578ae9ad6a3418a0ac879b`.
- **Streams:**
  - 25/25 automated checks.
  - H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz stereo.
  - Full decode with empty stderr.
- **Audio:** −14.6 LUFS, −1.5 dBTP, LRA 1.8, 0 clipped samples; voice over bed +16.4…+19.4 dB.
- **Sync:** ASR WER 0.0; narration sync 0.0 ms on all 8 lines; 15 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- **Frames:** frame 0 = thumbnail (mean abs. diff 1.45/255 outside the pill rows); longest static run 29 frames; luma 61.5/95.2/145.5.
- **Limits:** audio not heard by ear; motion judged from decoded frames; one closer design shown; latch could also be set faster; timing and sizes exaggerated.
