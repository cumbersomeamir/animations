# Storyboard: english-30 "Stolen? Your loss?" (30.000 s, 1080x1920)

**Central object:** your banking app showing a debit you never made. The opening pays off the cover: the alert pulses
and the money flies out through a broken lock. The rule is then shown as a 3-working-day window ending in a ₹0 shield,
followed by a 10-day credit back, the bank's burden of proof, and the shared-OTP exception. There is one idea per shot
and one short label per beat; the voice carries the detail.

## Thumbnail / frame zero: two candidates compared at 160 px [CREATIVE DECISION + VERIFIED CHECK]
- **Brief:** one dominant subject, a bold silhouette, high contrast, a very large 2–5 word hook, and an immediate
  payoff in the opening scene.
- **Shared hook:** both candidates use "STOLEN? YOUR LOSS?" (≈130–150 px, two lines, glyph top y≈293), so the test
  isolates the subject.
- **Candidate A (WINNER):**
  - a navy phone (bold silhouette) with a big red "DEBITED −₹20,000" alert
  - the balance ₹4,000 in red
  - a broken red padlock badge breaking out of the phone's corner (depth)
  - a red-tinted pool of light
- **Candidate B:** a fishing hook on a line from the right edge, pulling a ₹ note out of the phone (a phishing
  metaphor); balance ₹4,000.
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid between the episode 26–29 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A | B |
    |---|---|---|
    | Headline contrast | 0.86 | 0.86 |
    | Subject RMS contrast | **0.294** | 0.206 |
    | Dark-silhouette pixels | **1228** | 751 |
    | Red-accent pixels | **2052** | 203 |

- **Decision: A.**
  - "DEBITED −₹20,000" stays legible at 160 px.
  - It has the strongest figure–ground separation.
  - **Truthfulness:** B's phishing hook implies the viewer was tricked into giving away credentials. That is exactly
    the case where the loss *is* theirs (para 68(1)), so B would mis-cue the answer.
- **Defects fixed before the comparison:**
  - B's line first crossed the headline; it now enters from the right edge below it.
  - Both first showed a ₹24,000 balance beside a "−₹20,000 debited" alert; they now show the post-debit ₹4,000.
- **Exported:** only A (`courtlens-30s-english30-01-thumbnail.png`, byte-identical to the A render). B is not
  exported; its code path stays behind `VARIANT=B`.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–1.95 | Hook (frame 0 = thumbnail) | "Stolen online. Your loss?" | Phone: DEBITED −₹20,000, balance ₹4,000, broken padlock | caption "STOLEN? YOUR LOSS?" (large) |
| 1.95–4.25 | Superhook | "A debit you never made hits your account." | The alert pulses with a double beep; ₹ notes fly out of the phone through the broken lock | chip |
| 4.25–6.15 | Proof: rule | "RBI's rules for banks say:" | Stamp slam: RBI / ONLINE FRAUD | — |
| 6.15–11.65 | Proof: the window | "if it's no fault of yours or the bank's, report it within three working days, and you lose nothing." | YOU and BANK cards each get a ✓ (not at fault); they rise; a WORKING DAYS strip 1–5 with days 1–3 bracketed; the days light up; your finger reports on day 2; a ₹0 shield springs up | YOU LOSE ₹0 |
| 11.65–14.55 | Proof: credit | "The bank must credit it back within ten working days." | A 10 WORKING DAYS bar fills; a ₹ note flies back into the phone; the balance rolls ₹4,000 → ₹24,000 ✓ | CREDITED BACK |
| 14.55–17.1 | Proof: burden | "And if it blames you, the bank has to prove it." | YOU and BANK cards; a red "?" swings at you, then a PROOF sheet lands on the bank's side ✓ | BANK MUST PROVE |
| 17.1–21.85 | Proof: exception | "Shared your OTP? Then the loss is yours, until you report it." | An "OTP 4829" bubble; notes keep leaking out and the balance falls… until REPORTED stops it ✓ | LOSS UNTIL REPORTED ✕ |
| 21.85–26.75 | Payoff | "Strange debit? Report it to your bank right away." | The phone with the alert; your finger taps a big cyan REPORT button; ✓ | REPORT IT TODAY |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene) plus SFX on the actions:
- alert beeps, money whooshes
- stamp thud
- ✓ pops, day ticks, tap, shield ping, chord
- bar fill, money-back whoosh
- "?" pop, PROOF paper
- OTP pop, leak whooshes, report click
- REPORT tap, chord

The voice is ducked over the music.
