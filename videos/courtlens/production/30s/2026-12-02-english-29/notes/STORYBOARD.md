# Storyboard: english-29 "₹99 to cancel?" (30.000 s, 1080x1920)

**Central object:** your phone's CANCEL ORDER button with a ₹99 tag hanging off it. The opening pays off the thumbnail
(you tap; the FEE ₹99 drops in). The rule is then a balance that must level. There is one idea per shot and one short
label per beat; the voice carries the detail.

## Thumbnail / frame zero: art direction and A/B test [CREATIVE DECISION + VERIFIED CHECK]
- **Brief applied:**
  - one dominant subject, a bold silhouette, tonal separation, strong depth, a restrained palette
  - a very large 2–5 word hook readable at 160 px wide
  - two frame-zero candidates, compared at phone-grid size; export only the winner
- **Hook size:** this episode's hook headline is set at ≈150 px over two lines (glyph top y≈294, below the y<280
  account-UI zone; bottom ≈555). Earlier hooks were 90 px. The thumbnail's series chip sits under it at y 590.
- **Candidate A (WINNER):** "₹99 TO CANCEL?"
  - a navy phone (bold dark silhouette, tilted −3°) whose light screen carries one giant red CANCEL ORDER pill
  - a cream ₹99 price tag hangs off the button in front of the phone edge (depth)
  - a warm pool of light with slightly darker edges (tonal separation)
  - palette: navy / red accent / cream / paper
- **Candidate B:** "PAY TO CANCEL?" A kraft isometric parcel with red CANCELLED tape and a hanging ₹99 tag.
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid between the episode 25–28 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A | B |
    |---|---|---|
    | Headline contrast | 0.87 | 0.87 |
    | Subject RMS contrast | **0.267** | 0.153 |
    | Dark-silhouette pixels | **1151** | 0 |
    | Red-accent pixels | 1393 | 1000 |

- **Decision: A.**
  - The CANCEL button names the action the app is charging for, and still reads at 160 px.
  - Its navy frame gives the strongest figure–ground separation.
  - The tag in front adds depth.
  - In B the CANCELLED tape is clipped by the tag, and a parcel can read as a return/refund story.
- **Exported:** only A (`courtlens-30s-english29-01-thumbnail.png`, byte-identical to the A candidate render). B was
  not exported; its code path stays in `src/scene.js` behind `VARIANT=B` for reproducibility.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–2.05 | Hook (frame 0 = thumbnail) | "Cancelled your order. Now a fee?" | The phone, the giant red CANCEL ORDER button, the ₹99 tag swinging in front | caption "₹99 TO CANCEL?" (≈150 px) |
| 2.05–5.45 | Superhook | "The app wants ninety-nine rupees, just for cancelling." | Your finger taps CANCEL (the button depresses); a red FEE ₹99 toast drops onto the screen; the tag jerks and grows | chip |
| 5.45–7.3 | Proof: rule | "India's e-commerce rules say:" | Stamp slam: INDIA / E-COMMERCE RULES | — |
| 7.3–15.35 | Proof: the balance | "an app can't charge you to cancel, unless it bears similar charges when it cancels your order itself. Same rule, both ways." | A balance: YOU pan holds ₹99, APP pan empty, so the beam tips; ✕ on your ₹99 (ONE-WAY FEE); a ₹99 drops into the APP pan and the beam levels; ✓ on yours; ⇄ arrows | ONE-WAY FEE ✕ → SAME BOTH WAYS ✓ |
| 15.35–18.7 | Payoff: check | "Got that fee? Ask if the app pays when it cancels." | A CANCELLATION POLICY card (YOU CANCEL ₹99 / APP CANCELS ₹0); a magnifier slides onto ₹0; ✕ | CHECK BOTH WAYS |
| 18.7–26.75 | Payoff: complain | "If not, complain to its grievance officer. They must acknowledge your complaint within forty-eight hours." | An envelope flies into the GRIEVANCE OFFICER card; a 48h clock ring fills; ✓ | WITHIN 48 HOURS |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene and at the beam levelling) plus SFX on the actions:
- tap, toast whoosh and pop
- stamp thud
- beam creak, refusal pop, ₹99 clank, chord, arrows whoosh
- magnifier whoosh, pop
- envelope whoosh, paper, clock ticks, chord

The voice is ducked over the music.
