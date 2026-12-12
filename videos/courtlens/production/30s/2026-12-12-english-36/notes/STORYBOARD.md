# Storyboard: english-36 "Too young for this film?" (30.000 s, 1080x1920)

**Central object:** a cinema screen showing a big UA 16+ badge, with a velvet rope keeping a kid (with popcorn) out.
- **Proof:** three UA badges (7+, 13+, 16+) point to a parent holding a child's hand, and the usher's stop hand is
  crossed out. Then a red "A" badge slams in with an 18+ padlock, and a penalty notice counts up to ₹10,000 with a coin
  per child.
- **Payoff:** UA 16+ ✓ next to the family vs A next to the padlock: CHECK THE LABEL.
- **Text:** one idea per shot and one short label per beat; the voice carries the detail.

## Thumbnail / frame zero: two candidates compared at 160 px [CREATIVE DECISION + VERIFIED CHECK]
- **Brief:** one strong focal point, immediate visual tension, spare large text; the winner is the exact opening frame.
- **Shared hook:** both candidates use "TOO YOUNG FOR THIS FILM?" (two lines, large; "YOUNG" highlighted), so the test
  isolates the subject.
- **Candidate A:** a cinema ticket with a UA 16+ stub, a kid's hand holding it, a large gloved usher's stop hand, an
  "AGE 12" sticker and a row of seats.
- **Candidate B (WINNER):** a dark cinema screen with a glowing UA 16+ badge, a red velvet rope on brass posts, and a
  kid with popcorn in front of the rope.
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid with the episode 33–35 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A | B (final) |
    |---|---|---|
    | Headline contrast | 0.87 | 0.87 |
    | Subject RMS contrast | 0.235 | **0.343** |
    | Dark pixels | 2197 | **3855** |
    | Warm/red pixels | 378 | 1302 |

- **Decision: B.**
  - At 160 px the dark screen with its bright badge is a single, high-contrast focal point, and the rope reads at once
    as "kept out".
  - A splits attention across five small elements (ticket text, glove, kid's hand, sticker, seats).
- **Fix to B before the decision:** the kid first stood behind the rope, i.e. already inside. They were moved in front
  of it and lifted clear of the bottom UI zone.
- **Exported:** only B (`courtlens-30s-english36-01-thumbnail.png`, byte-identical to the B render). A is not
  exported; its code path stays behind `VARIANT=A`.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–1.55 | Hook (frame 0 = thumbnail) | "Too young for this film?" | UA 16+ screen, rope, kid with popcorn; slow push-in | caption "TOO YOUNG FOR THIS FILM?" (large) |
| 1.55–6.1 | Superhook (opening payoff) | "Your kid is twelve, the film is UA sixteen-plus, and the cinema says no." | Rewind: the screen empties, the rope sinks, the kid leaves. The kid walks back in with popcorn; "AGE 12" pops; UA 16+ stamps onto the screen with a glow; the rope posts spring up; a gloved stop hand slides in with a red glow | chip |
| 6.1–8.05 | Proof: the law | "India's Cinematograph Act says:" | Stamp slam: CINEMATOGRAPH ACT / FILM RATINGS | — |
| 8.05–16.05 | Proof: UA is guidance | "UA seven, thirteen and sixteen-plus are guidance for parents, and only parents or guardians can enforce it, not the cinema." | UA 7+, 13+ and 16+ pop in on the words; dashed lines run to a parent-and-child pictogram; halo ✓; the usher's hand slides in and gets ✕ | PARENTS DECIDE |
| 16.05–22.45 | Proof: A is adults only | "But A-rated films are adults only, with penalties up to ten thousand rupees per child, per show." | A red "A" slams in with a shockwave; an 18+ padlock swings; the PENALTY · UP TO notice counts ₹0 → ₹10,000; three kids pop in, each with a ₹ coin | — |
| 22.45–26.75 | Payoff | "So UA is your call; A-rated means eighteen-plus." | UA 16+ with the family and ✓ vs A with the 18+ padlock | CHECK THE LABEL |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene, at PARENTS DECIDE and at the ₹10,000 count),
plus SFX on the actions:
- a faint hall hum and a low accent under the hook; a rewind whoosh
- the kid's footsteps (taps), sticker pop, rating stamp thud with a ping, rope posts rising (whoosh and clank), the
  stop hand's thud
- the Act stamp thud
- three badge pops with rising pings, a guidance whoosh, chords, the hand slide and tap
- the A slam, padlock clank, notice paper, coins counting, one coin per child
- payoff pop, chord, thud and clank, label chord; CTA chord

The voice is ducked over the music.
