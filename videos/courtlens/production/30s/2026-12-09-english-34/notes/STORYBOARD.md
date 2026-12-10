# Storyboard: english-34 "Stuck at discharge?" (30.000 s, 1080x1920)

**Central object:** a hospital exit barred by a red-and-white barrier with an hourglass tag; your suitcase is packed.
Proof follows on two time rings (1 hour, 3 hours) and a wall clock whose red overtime is paid by the insurer. The
payoff returns to the same exit: you ask when the request went in, the clock runs, the barrier lifts and the doors
open. There is one idea per shot and one short label per beat; the voice carries the detail.

## Thumbnail / frame zero: two candidates compared at 160 px [CREATIVE DECISION + VERIFIED CHECK]
- **Brief:** one strong focal point, immediate visual tension, spare large text; the winner is the exact opening frame.
- **Shared hook:** both candidates use "STUCK AT DISCHARGE?" (two lines, large; "DISCHARGE?" highlighted), so the test
  isolates the subject.
- **Candidate A (WINNER):** a big navy hospital exit with a glowing cyan cross; a red-and-white barrier across the
  doors; a hanging hourglass tag; a packed suitcase at the door.
- **Candidate B:** a big wall clock with a red waiting arc, over a "HOSPITAL BILL" sheet stamped "PENDING".
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid with the episode 31–33 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A (final) | B |
    |---|---|---|
    | Headline contrast | 0.85 | 0.85 |
    | Subject RMS contrast | **0.534** | 0.253 |
    | Dark-silhouette pixels | **6893** | 2604 |

- **Decision: A.**
  - At 160 px it reads at once as "I can't get out of the hospital": a cross, a barred door, an hourglass, a suitcase.
  - B splits attention between two objects and adds a second word (PENDING); its clock reads as "time", not "stuck".
- **Fix to A before the decision:** the hourglass tag was enlarged 1.3× so it stays legible at 160 px.
- **Exported:** only A (`courtlens-30s-english34-01-thumbnail.png`, byte-identical to the A render). B is not
  exported; its frame-zero code path stays behind `VARIANT=B`.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–1.6 | Hook (frame 0 = thumbnail) | "Stuck at discharge?" | The barred exit; the hourglass tag swings; slow push-in | caption "STUCK AT DISCHARGE?" (large) |
| 1.6–5.75 | Superhook (opening payoff) | "The doctor says go home, but the insurer hasn't approved your bill." | A "DISCHARGE" note pops in ✓; a "BILL" sheet slides in; a PENDING stamp slams; the barrier rattles | chip |
| 5.75–7.95 | Proof: who says | "India's insurance regulator says:" | Stamp slam: INDIA · IRDAI / HEALTH INSURANCE | — |
| 7.95–16.65 | Proof: the clocks | "insurers must decide a cashless request within one hour, and give final approval within three hours of the hospital's discharge request." | A "1h / CASHLESS" ring fills ✓; it slides left and a "3h / DISCHARGE" ring pops in and fills ✓ | 1 HOUR → 3 HOURS |
| 16.65–21.2 | Proof: who pays | "After that, delay charges are the insurer's, not yours." | A wall clock fills cyan to a "3h" mark, then a red overtime arc creeps past it; a ₹ coin pops out of the red and flies to the INSURER card; YOU gets ✓ | INSURER PAYS |
| 21.2–26.75 | Payoff | "Waiting? Ask when the request went in, and watch the clock." | Back at the exit: "WHEN WAS IT SENT?" bubble; a small clock starts running; the barrier lifts, the doors slide open to daylight ✓ | WATCH THE CLOCK |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene, at the 3-hour ring and when the coin goes to the
insurer), plus SFX on the actions:
- a low accent and quiet waiting ticks under the hook
- note pop and ✓ ping, bill paper, PENDING stamp thud, barrier tap
- IRDAI stamp thud
- ring ticks and chords for ✓ 1h and ✓ 3h
- a low overtime whoosh, coin pop, coin whoosh and clink, chord, ✓ ping
- bubble pop, clock ticks, barrier tap, door whoosh, chord; CTA chord

The voice is ducked over the music.
