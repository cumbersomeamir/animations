# Storyboard: courtlens-30s-english40-01 ("No cash, only UPI?")

Format: 30.000 s, 1080x1920, 30 fps, in the approved Courtlens series format:
- large two-line hook and upper safe-area captions
- one short pill per beat at most, crossfades, and the unchanged CTA

The minimal-text feedback is applied. One concrete example (a ₹640 restaurant bill and a cashier who pushes your notes
back past a "UPI ONLY" stand) carries every beat. Icons and motion carry the proof; words stay in the captions.

The banknotes are stylised colour blocks with a "₹" value (500 / 100 / 20). The ₹10 coin is a plain bimetallic disc.
Neither copies a real design. No map of India is drawn: "anywhere in India" is shown with location pins only.

## Frame zero / thumbnail A/B (compared at 160 px against episodes 38–39; grid in `qa/thumb-compare-160.png`)
| | A: notes under a no-cash sign (**winner**) | B: hand pushes notes past a UPI stand |
|---|---|---|
| Picture | A fan of rupee notes (₹500 in front) under a big red prohibition ring and slash; a small UPI ONLY stand bottom right; red glow | A UPI ONLY QR stand; a hand from above pushing a small fan of notes away; a red ✕ badge |
| Focal point | One: the red ring over the notes | Split between the stand, the hand and the notes |
| Tension | Your cash is banned | Your cash is pushed away (needs a second look) |
| Subject RMS contrast | 0.228 | 0.192 |
| Dark pixels | 1798 | 2331 |
| Red pixels | 3283 | 698 |
| Headline contrast | 0.89 | 0.89 |
| At 160 px | Reads at once as "no cash", which is exactly the hook | The hand and the QR merge into one shape |

- **Decision:** A. It has the higher subject contrast and a single strong red focal point, and the picture states the
  hook by itself. B was not exported.
- In the first A draft the UPI stand sat under the ring's edge, hiding its label. It was moved clear to (CX+330, 1660)
  before the comparison above.
- The exported PNG is byte-identical to the A render (`cmp`).
- Hook headline ink on the cover: x 114..883.

## Beats (narration starts: l1 0.05, l2 1.75, l3 7.65, l4 12.55, l5 15.65, l6 20.1, CTA 26.95)
| Time | Narration | Picture |
|---|---|---|
| 0–1.6 | No cash, only UPI? | Frame zero (A); slow push-in |
| 1.6–4.95 | Dinner's done, the bill is 640 rupees, | Rewind: the sign fades and the notes drop away. An empty plate pops in on "dinner"; it slides aside as the BILL slides in on "bill"; the total counts ₹0 → ₹640 on "640" |
| 4.95–7.3 | and the cashier pushes your notes back. | Your notes slide up beside the bill on "cashier"; a UPI ONLY stand pops up on "pushes"; a hand enters from the right (below the caption band) and pushes the notes down and away on "notes … back"; a red no-cash sign slams over them (shake, red glow) |
| 7.3–12.3 | Under the RBI Act, rupee notes are legal tender anywhere in India. | A RESERVE BANK OF INDIA ACT card slams on as the line starts; a ₹500 note springs in below on "rupee"; LEGAL TENDER stamps onto the card on "legal" and the note glows; six location pins pop in around it on "anywhere" |
| 12.3–15.4 | That means they're valid by law to pay what you owe. | The BILL (₹640) on the left; your notes on the right; "=" and a matching ₹640 on "valid"; the notes glow on "law", slide onto the bill on "pay", ✓ on "owe", then the pill VALID PAYMENT |
| 15.4–19.75 | Coins count too, but only up to a thousand rupees at once. | Coins drop one by one onto a growing stack; a ₹10 coin face with ✓ on "count"; it fades on "only"; a dashed limit line labelled ₹1,000 draws across the top of the stack on "thousand"; one red coin too many lands above the line with ✕ on "once", then the pill COINS: UP TO ₹1,000 |
| 19.75–26.75 | So once you've eaten, the exact amount in valid notes is a lawful way to pay. | The plate returns and is whisked away on "eaten"; a dark bill tray with the BILL slides in; notes ₹500, ₹100, ₹20, ₹20 are counted onto it on "exact / amount / valid notes", with a running total reaching ₹640 (cyan, ✓) on "notes"; pill LAWFUL PAYMENT on "lawful" |
| 26.75–30 | Follow Courtlens for everyday Indian law explained. | Unchanged CTA |

## Sound
- **Music:** original synthesized pad (no samples) under the voice, ducked. Chord changes on v2c, cashier, v3, v4,
  v5, v6, lawful and v9.
- **SFX:**
  - opening: rewind whoosh; a pop for the plate; a whoosh + page rustle as the bill slides in; quick ticks while the
    total counts, and a soft ping at ₹640
  - the push: page rustle as the notes slide up; a pop for the UPI stand; a whoosh for the hand; a thud + crack for
    the no-cash sign
  - the Act: a stamp thud for the card; a pop for the note; a thud and a pluck for LEGAL TENDER; six soft pops for
    the pins
  - value: page rustles for the bill and notes; a pop for "="; a ping for the glow; a whoosh as they merge; a ✓
    pluck
  - coins: a small metallic ping + tap per coin landing (11); a ping and ✓ pluck for the ₹10 coin; a whoosh for the
    limit line; a ping + thud for the extra coin's ✕; a pop for the pill
  - payoff: a whoosh as the plate goes; page rustle for the tray; a rustle + tick per note counted; a ✓ pluck at
    ₹640; a soft thud for LAWFUL PAYMENT; the CTA pluck
- **Level:** mix gain 6.0 dB. A test mix at 7.0 dB measured −15.1 LUFS; 6.0 dB measured −16.0 LUFS, TP −2.4 dBFS.
