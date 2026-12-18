# Storyboard: courtlens-30s-english41-01 ("No paper bill, no complaint?")

Format: 30.000 s, 1080x1920, 30 fps, in the approved Courtlens series format:
- large two-line hook and upper safe-area captions
- one short pill per beat at most, crossfades, and the unchanged CTA

The minimal-text feedback is applied. One concrete example carries every beat:
- a new ₹3,499 mixer that cracks within a week
- an e-bill on a phone that the store stamps REJECTED

Icons and motion carry the proof; words stay in the captions. Every on-screen amount is the same stylised "₹3,499".
No brand, store, marketplace or payment app is shown. No map of India is drawn.

## Frame zero / thumbnail A/B (compared at 160 px against episodes 39–40; grid in `qa/thumb-compare-160.png`)
| | A: e-bill stamped REJECTED (**winner**) | B: paper bill ✓ vs e-bill ✕ |
|---|---|---|
| Picture | A big phone showing a cyan E-BILL (₹3,499, PAID) with a large red REJECTED stamp across it; a cracked mixer bottom left; red glow | A paper BILL with ✓ on the left and a smaller e-bill phone with a red ✕ badge on the right |
| Focal point | One: the stamped phone | Split between two documents |
| Tension | Your digital bill is rejected | A comparison that needs reading |
| Subject RMS contrast | 0.223 | 0.195 |
| Dark pixels | 1824 | 1630 |
| Red pixels | 455 | 168 |
| Headline contrast | 0.90 | 0.90 |
| At 160 px | Reads at once as "e-bill rejected", which is exactly the hook | Two small documents and a small ✕ |

- **Decision:** A. It has the higher subject contrast and one strong focal point, and the picture states the hook by
  itself. B was not exported.
- In the first A draft the stamp was small (s 0.6). It was enlarged to s 0.86 with a stronger red glow before the
  comparison above.
- The exported PNG is byte-identical to the A render (pixel max-diff 0).
- Hook headline ink on the cover: x 110..890.

## Beats (narration starts: l1 0.05, l2 1.75, l3 6.6, l4 11.95, l5 16.55, l6 20.8, CTA 26.95)
| Time | Narration | Picture |
|---|---|---|
| 0–1.6 | No paper bill, no complaint? | Frame zero (A); slow push-in |
| 1.6–6.4 | Your new mixer broke in a week, and the store says an emailed bill doesn't count. | Rewind: the phone and stamp lift away. The mixer pops in on "mixer"; a crack runs down its jar with smoke and sparks on "broke"; a DAY 7 tile pops on "week"; a shop counter slides in and the mixer moves aside on "store"; an envelope flies onto a rising e-bill phone on "emailed"; a stamper swings in on "doesn't" and slams REJECTED on "count" |
| 6.4–11.75 | Under India's IT Act, a saved electronic record counts as writing in law. | An INFORMATION TECHNOLOGY ACT card slams on; a paper BILL pops in; the e-bill phone springs in beside it with a save badge on "saved" and glows on "electronic record"; the REJECTED stamp is knocked off and "=" appears on "counts"; IN WRITING lands on the card on "writing", with ✓ on both bills |
| 11.75–16.35 | The Consumer Protection Act covers you if you paid, online or offline. | A CONSUMER PROTECTION ACT card; a shield draws on with COVERED on "covers"; a rupee token drops into it with ✓ on "paid"; an online tile (✓) on "online" and an offline shop tile (✓) on "offline" |
| 16.35–20.6 | And it's the Consumer Commission, not the store, that admits a complaint. | A shop on the left; the Commission building with a halo on the right on "Commission"; the shop dims with ✕ on "not the store"; a COMPLAINT sheet flies from the shop side to the Commission and ADMITTED stamps onto it on "admits"; ✓ on "complaint" |
| 20.6–26.75 | So keep the e-bill and the payment message. Digital proof is still proof. | The e-bill phone pops in with ✓ on "e-bill"; a ₹3,499 PAID message bubble with ✓ on "payment message"; a glow on "digital"; pill DIGITAL PROOF on the second "proof" |
| 26.75–30 | Follow Courtlens for everyday Indian law explained. | Unchanged CTA |

## Sound
- **Music:** original synthesized pad (no samples) under the voice, ducked. Chord changes on v2c, store, v3, v4, v5,
  v6, digital and v9.
- **SFX:**
  - opening: rewind whoosh; a pop for the mixer; a crack + low thud as it breaks; a pop for DAY 7; a whoosh for the
    counter; a whoosh + ping as the envelope lands; a whoosh for the stamper and a thud + rustle as REJECTED slams
  - IT Act: a whoosh and a thud for the card; a rustle for the paper bill; a pop + click for the phone and save badge;
    a whoosh as the stamp is knocked off; a pop for "="; a thud and two ✓ plucks for IN WRITING
  - CPA: a whoosh and a thud for the card; a soft whoosh for the shield; a ping for the rupee token; pops and ✓
    plucks for online and offline
  - Commission: a whoosh; pops for the shop and the Commission; a thud for the ✕; a whoosh + rustle as the complaint
    flies; a thud for ADMITTED; a ✓ pluck
  - payoff: pops and ✓ plucks for the phone and the message; a ping for the glow; a thud + pluck for DIGITAL PROOF;
    the CTA whoosh and pluck
- **Level:** mix gain 5.8 dB. A test mix at 6.0 dB measured −15.8 LUFS; 5.8 dB measured −16.0 LUFS, TP −2.4 dBFS,
  LRA 2.9 LU.
