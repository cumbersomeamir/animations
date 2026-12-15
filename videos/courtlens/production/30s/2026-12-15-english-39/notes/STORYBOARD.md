# Storyboard: courtlens-30s-english39-01 ("No refund, ever?")

Format: 30.000 s, 1080x1920, 30 fps, in the approved Courtlens series format:
- large two-line hook and upper safe-area captions
- one short pill per beat at most, crossfades, and the unchanged CTA

The minimal-text feedback is applied. One concrete example (a ₹18,000 prepaid 12-month gym membership with a "no
refunds" contract) carries every beat. Icons carry the proof; words stay in the captions.

## Frame zero / thumbnail A/B (compared at 160 px against episodes 37–38; grid in `qa/thumb-compare-160.png`)
| | A: stamped card (**winner**) | B: dumbbell on the receipt |
|---|---|---|
| Picture | A navy-and-cream GYM MEMBERSHIP card (12 MONTHS · ₹18,000) with a big red NO REFUND stamp across its lower half; a dumbbell beneath; red glow | A ₹18,000 receipt pinned under a big dumbbell; red glow |
| Focal point | One: the red NO REFUND stamp | The dumbbell |
| Tension | The refund is stamped out | Money trapped under the weight (abstract) |
| Subject RMS contrast | 0.293 | 0.251 |
| Dark pixels | 3450 | 3192 |
| Red pixels | 702 | 0 |
| Headline contrast | 0.87 | 0.87 |
| At 160 px | Reads at once as "gym card, no refund", which is exactly the hook | Reads as "gym + receipt"; the no-refund idea depends on the headline |

- **Decision:** A. It has higher subject contrast and the only red accent, and the picture states the hook by itself.
  B was not exported.
- An early A draft had the stamp over the price row. The card was redesigned so the stamp lands on clear space before
  the comparison above.
- The exported PNG is byte-identical to the A render (`cmp`).
- Hook headline ink on the cover: x 106..887.

## Beats (narration starts: l1 0.05, l2 1.35, l3 7.0, l4 12.2, l5 17.25, l6 21.0, CTA 26.95)
| Time | Narration | Picture |
|---|---|---|
| 0–1.3 | No refund, ever? | Frame zero (A); slow push-in |
| 1.3–3.05 | You prepaid a year of gym, | Rewind: the stamp lifts away, the card rises; a ✓ PAID badge on "prepaid"; a 12-month calendar springs in on "year"; months 1–2 tick cyan on "gym" |
| 3.05–4.5 | moved cities in month two, | A red pin hops along a dashed arc to a new city on "moved"; the other ten months grey out with red slashes on "month"; month 2 pulses on "two" |
| 4.5–6.75 | and the contract says no refunds. | The calendar folds away and the card drops back to centre on "contract"; its fine print highlights red; a rubber stamp hovers and slams NO REFUND on "no refunds" (impact lines, shake, red glow) |
| 6.75–11.95 | India's Consumer Protection Act calls one-sided terms an unfair contract. | Card CONSUMER PROTECTION ACT (7.0); a balance appears level below, then tips to one side on "one-sided" (9.34); UNFAIR CONTRACT stamps in red on "unfair contract" (10.64) |
| 11.95–16.95 | Like a penalty far bigger than the gym's loss, or an unreasonable condition. | Tile 1: a tall red PENALTY bar shoots up on "penalty/bigger"; a tiny cyan LOSS bar on "loss". Tile 2 slides in: a TERMS sheet; a red squiggle under one clause on "condition", a ✕ badge, then the pill ONE-SIDED |
| 16.95–20.75 | A State Consumer Commission can declare such terms void. | The stamped gym card; a commission building rises above it on "Commission"; a navy stamp swings in from the right on "declare" and strikes on "void": a line through NO REFUND, VOID on top, a ring, then the pill NULL AND VOID |
| 20.75–26.75 | So before you pay, ask for the full terms in writing, and keep every receipt. | A phone showing the membership and a PAY ₹18,000 button; a finger hovers over PAY with a red "wait" ring on "pay" and backs off; the full TERMS sheet slides in on "ask"; the phone turns into a camera and photographs it on "writing" (flash, ✓); a ₹18,000 RECEIPT slides up on "keep", ✓ on "receipt" |
| 26.75–30 | Follow Courtlens for everyday Indian law explained. | Unchanged CTA |

## Sound
- **Music:** original synthesized pad (no samples) under the voice, ducked. Chord changes on v2c, contract, v3, v4,
  v5, v6, writing and v9.
- **SFX:**
  - opening: rewind whoosh; a ✓ pluck for PAID; a page flap for the calendar; two pops for months 1–2
  - the move: a whoosh and a tick for the pin; a soft whoosh as ten months grey out; a ping on "two"
  - the slam: a whoosh as the card drops, page rustle, a whoosh, then a thud + crack for NO REFUND
  - the Act: a stamp thud, a pop for the balance, a creak + thud as it tips, a thud for UNFAIR CONTRACT
  - terms: pops for the tiles, a whoosh for the penalty bar, a low pluck for the loss, a pen scratch for the squiggle,
    a thud for ✕, a pop for ONE-SIDED
  - void: a pop for the building, a whoosh as the stamp swings in, a thud + crack for VOID, a ✓ pluck
  - payoff: a tap and a soft ping at PAY, page rustle, the camera shutter, ✓ plucks for the terms and the receipt,
    and the CTA pluck
- **Level:** mix gain 7.0 dB. A test mix at 6.0 dB measured −17.0 LUFS; 7.0 dB measured −16.1 LUFS, TP −2.4 dBFS.
