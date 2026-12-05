# Storyboard: english-32 "No bill under ₹200?" (30.000 s, 1080x1920)

**Central object:** a counter receipt printer. The bill starts to print and is torn off; later it prints because you
asked; at closing time the day's small sales merge into one invoice. There is one idea per shot and one short label
per beat; the voice carries the detail.

## Thumbnail / frame zero: two candidates compared at 160 px [CREATIVE DECISION + VERIFIED CHECK]
- **Brief:** one strong focal point, immediate visual tension, spare large text; the exact opening frame is the cover.
- **Shared hook:** both candidates use "NO BILL UNDER ₹200?" (two lines, ≈110–150 px; glyph top y≈300), so the test
  isolates the subject.
- **Candidate A (WINNER):** a big navy receipt printer showing ₹150 with a red ✕ status light; only a torn, zig-zag
  stub sticks out of the paper slot; a large red ✕ badge beside it.
- **Candidate B:** a red dashed "₹200" line across the frame, a small kraft shopping bag with a ₹150 tag below it, and
  a receipt drifting away above it with a ✕.
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid between the episode 28–31 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A (final) | B |
    |---|---|---|
    | Headline contrast | 0.85 | 0.85 |
    | Subject RMS contrast | **0.53** | 0.139 |
    | Dark-silhouette pixels | **4852** | 73 |

- **Decision: A.**
  - It has one dominant, bold silhouette; the torn stub and red ✕ carry the tension at a glance.
  - B splits attention across three small elements and has weak figure–ground.
- **Iterations of A before the decision:**
  - the printer was enlarged and raised
  - the torn stub was made visible
  - the big ✕ was added
  - a hanging ₹150 tag was removed because it repeated the display
- **Exported:** only A (`courtlens-30s-english32-01-thumbnail.png`, byte-identical to the A render). B is not
  exported; its code path stays behind `VARIANT=B`.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–2.0 | Hook (frame 0 = thumbnail) | "No bill under two hundred rupees?" | The printer at ₹150, a torn stub, a red ✕ | caption "NO BILL UNDER ₹200?" (large) |
| 2.0–6.2 | Superhook (opening payoff) | "You spend a hundred and fifty, and the shop says it's too small for a bill." | The bill starts printing ("BILL"); on "too small for a bill" the cashier's hand tears it off and the ✕ returns | chip |
| 6.2–8.55 | Proof: rule | "India's GST rules say:" | Stamp slam: INDIA · GST / SMALL-SALE INVOICE | — |
| 8.55–16.45 | Proof: the exception and its limit | "a registered shop can skip the invoice under two hundred rupees, only if you don't ask for one. Ask, and they must give it to you." | A red dashed ₹200 line draws across above the ₹150 printer; a dotted ghost receipt (skipped); "BILL, PLEASE?" pops; the printer prints the BILL and its light turns ✓ | ASK, AND GET IT |
| 16.45–21.95 | Proof: day end | "And the skipped sales still go on one combined invoice at the end of the day." | A "CLOSING TIME" banner; the day's six small slips fly in, then merge into one DAY INVOICE ✓ | ONE INVOICE, DAY END |
| 21.95–26.75 | Payoff | "Small purchase? Just say: bill, please." | "BILL, PLEASE." bubble; the printer prints the bill; ✓ | JUST ASK |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene, at "ask" and at the merge) plus SFX on the actions:
- printer ticks, a paper rip
- stamp thud
- ghost whoosh, line pop, bubble pop, print ticks, chord
- slip paper, closing thud, merge whoosh
- bubble pop, print ticks, chord

The voice is ducked over the music.
