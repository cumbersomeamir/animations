# 54 — English-41 (2026-12-18 batch 41): "Who winds this watch?" (how a self-winding watch's rotor moves when you move)

**Output:** `videos/recall/production/30s/2026-12-18-english-41/recall-30s-english41-01.mp4`, with a separate vertical thumbnail
`recall-30s-english41-01-thumbnail.png` (frame 0 + Recall pill above the title, as E29–E40).

- **Format:** 11, with the 2026-11-13 and 2026-11-15 batch notes.
- **Style:** 15, unchanged (same performer with the E13 legs, café, palette, Fredoka caption pill, English voice, score engine and CTA).
- **Language:** English only.
- Earlier MP4s are preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 41 • 2026-12-18-english-41 • recall. Produce a fresh 30-second English app video. How a mechanical self-winding watch rotor
  moves when you move. Show one clear cutaway. Check actual delivered history and substitute a verified new same-genre topic if repeated."
- Preserve the approved app format and feedback.
- Two truthful thumbnails compared at 160 px; the stronger becomes frame zero (one strong focal point, spare large text).
- Hook, animated proof, payoff and a short relevant CTA.
- English narration and upper safe-area English captions only; original or licensed music below speech.
- Exactly 30.000 s, 1080x1920 H.264/yuv420p + AAC; verify full decode, frames, captions and audio.
- Push the MP4 and first-frame thumbnail on `claude-video/recall`, preserving prior outputs; report the commit and QA.

## Topic check → kept
Watches, rotors, oscillating weights and self-winding appear nowhere in F01–E40. This was checked in `05-progress.md`,
`11-production-format.md`, the episode records and a `git grep` ("watch", "rotor", "self-winding", "automatic", "mainspring"); the only
"watch" hit is an unrelated on-screen "WATCH!" in `12-production-30s-01.md`. The subject is new and was made as requested. The genre is
the same as E37–E40: an everyday object's hidden mechanism, in a cut-away.

## Order of work (facts)
- No prior work was active (E40 complete and pushed, baf4ee6).
- The folder was scaffolded from E40 (closer code removed; `web/watch.js` new).
- A research sub-agent gathered sources while the narration and timeline were made.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Who winds this watch? | 1.05 |
| l02 | 1.60 | You do, just by moving your arm. | 1.63 |
| l03 | 4.00 | Inside, a heavy half-moon rotor turns freely on a center pivot. | 3.83 |
| l04 | 8.20 | Gravity pulls its heavy edge down, so when you swing your arm, the watch turns around it. | 4.94 |
| l05 | 13.45 | That motion drives tiny gears that wind the mainspring tighter. | 3.37 |
| l06 | 17.10 | In many watches, reversing wheels make both directions wind. | 3.70 |
| l07 | 21.20 | Off your wrist, the wound spring gently unwinds, keeping it ticking overnight. | 4.55 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

Narration changes:
- v1 had "spins freely", "Gravity keeps it hanging down…", "Turn either way, and reversing wheels…" and "…the spring slowly unwinds…".
- They were tightened for accuracy ("turns freely"; gravity pulls the heavy edge down; "In many watches", because some wind one way only).
- "slowly unwinds" was heard as "springs slowly" by ASR → "gently unwinds"; per-line and full-mix ASR are clean.

## Sources (read 2026-12-18; quotes, claim map and facts vs what varies are in the output folder's `docs/SOURCES.md`)
- **ETA 2824-2 Technical Communication** [full][verbatim]: parts "Oscillating weight", "Ball bearing", "Reversing wheel", "Auxiliary reversing wheel", "Ratchet wheel driving wheel", "Ratchet wheel"; "Minimum power reserve 38 h".
- **ETA product pages** [full]: 2824-2 "Self-winding mechanism, bidirectional"; 7750 "Self-winding mechanism, unidirectional".
- **US 6,543,929 B1** [full][verbatim]: "Generally, the rotor can rotate 360° in either direction."; "arm movements cause the rotor to swing back and forth inertially in both directions"; "36-48 hours, whether worn or not".
- **US 10,338,527 B2** (Swatch Group) [full][verbatim]: "either in a single direction of rotation only or in both directions of rotation"; flat: "the effect of gravity is negligible"; 5 barrel turns ≈ 500 rotor turns.
- **EP 4 121 822 A1** (Cartier) [full][verbatim]: horizontal, "the unbalance of the mass does not generate any torque at the axis."
- **US 9,811,053 B2** (Audemars Piguet) [full][verbatim]: the barrel arbor is driven "always in the direction of winding, whatever the direction of movement of the oscillating weight is."
- **Horopedia, Oscillating weight** (secondary) [full][verbatim]: "a half-disc (sometimes a little less) pivoting freely"; "drawn toward the ground by the effect of gravity".
- Support / variation: US 8,573,832 B2 (slip spring), US 4,057,885 A (heavy-metal segment), Seiko Magic Lever, Pellaton CH 284 841, Powermatic 80; Harwood US 1,576,120 and Science Museum items (history, not narrated).

**Facts vs what varies:**
- Some automatics wind one way only, so "In many watches".
- Gravity only acts when the watch is not flat; inertia also matters. The narration names gravity; the gravity shot is upright.
- One generic, unbranded bidirectional movement is drawn; ratio (~4.5:1 drawn vs ~100:1 real), rotor and balance speeds are illustrative.

## CTA
Same verified wording as E13–E40: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates at 160 px beside E38–E40 (`qa/frame0_candidates_phone_grid.png`).
  - A: the cut-away watch big in frame, the rotor mid-swing with a lime trail, title on the dark field.
  - B: the café performer mid-stride with the watch on the swinging arm.
  - **A** was chosen: one focal point with tension; in B the watch is a few pixels on a wrist.
- **Colour code:** lime = section outline, rotor rim and bearing, trails, arrows, clutch glows, tags; brass rotor and balance; steel wheels.
- **Proof sequence:**
  1. Hook: the rotor swings in the rocking case (trail).
  2. Café: the arm swings as the performer walks; the wrist is lifted to look.
  3. The caseback lifts; "rotor"; flicked round once ("turns freely"); "pivot".
  4. Front-on: the rotor hangs ("gravity" arrow); the case rocks around it (turn arc).
  5. Close-ups riding with the case: rotor see-through; wheels turn; ratchet ticks; "mainspring" coils tighter.
  6. The two reversing wheels glow in turn; "always one way".
  7. Off the wrist: case still; the spring "unwinds"; the balance keeps "ticking".
- **Motion:** the case angle is integrated from amplitude/frequency keys; the rotor is a fixed-step simulation (gravity, bearing drag, one
  flick); its relative turn drives the drawn train and the spring. Pawl-tick times and the rotor speed envelope are exported for the foley.

## Skill adjustments learned this round
- For a part that moves relative to a moving body (rotor in a rocking case), let the close-up camera ride with the body: the relative motion then reads as the wheels turning, not the whole frame swinging.
- Export the sound-relevant state from the simulation (tooth crossings, speed envelope) so the foley follows the picture exactly.
- `qa.py` lists only the first 20 label violations; scan the full layout log before re-rendering so all offenders are fixed in one pass.
- Clamp screen-space arrows/arcs to the label region rather than relying on the camera; a simulated part can swing them out.

## Progress
- 2026-12-18:
  - topic kept (new); sources verified; narration hedged ("In many watches");
  - cut-away watch + café wrist swing; two frame-0 candidates (A chosen); preview passes; foley + mix;
  - full render 1: 24/25 (gravity arrow past y 1460) → arrow clamped, tag moved, frames 243–399 re-rendered; then the turn arc was found outside x 900 → moved over the case top, frames 357–399 re-rendered; re-mux;
  - final QA 25/25; committed and pushed.

## QA summary (verification results; details in the output folder's `qa/QA.md`)
- **Files:**
  - MP4 sha256 `980eea16e7d31dbd62aa454e3810ba816059b2039ae460fd61832665a4823dae`, 19,495,702 bytes.
  - Thumbnail sha256 `4f038eac9f158b87b3c7550ecfc97eced2a3289d72c5108996ca36c18d690ef1`.
- **Streams:**
  - 25/25 automated checks.
  - H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz stereo.
  - Full decode with empty stderr.
- **Audio:** −14.6 LUFS, −1.6 dBTP, LRA 2.6, 0 clipped samples; voice over bed +16.6…+20.6 dB.
- **Sync:** ASR WER 0.025 (only "main spring" for "mainspring"); narration sync 0.0 ms on all 8 lines; 14 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- **Frames:** frame 0 = thumbnail (mean abs. diff 1.53/255 outside the pill rows); longest static run 16 frames; luma 47.2/98.6/158.0.
- **Limits:** audio not heard by ear; motion judged from decoded frames; one bidirectional design shown; inertia not narrated; ratio, rotor, balance and spring speeds illustrative.
