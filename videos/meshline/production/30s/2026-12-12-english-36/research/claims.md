# Sources and claim mapping: batch 2026-12-12-english-36, "Why a running microwave can break up a nearby voice"

Checked 2026-12-12. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–37)
The request was "Why radio speech grows choppy as you cross a room: direct and reflected signals can cancel."

**This is a repeat.** It replaced the requested topic.
- **english-14** (row 16, "Why a hand's width can bring the signal back") already taught multipath dead spots: echoes add or cancel, and a small move changes reception.
- The same request was already rejected once as a repeat of row 16, in **english-27** (row 29; replaced with NFC near-field range).
- `context/11-production-format.md` marks multipath dead spots as taken. It also marks the related angles as taken:
  - obstruction, walls and distance, including body, pocket, hand and lift blocking;
  - collision, backoff and turn-taking (rows 17, 19, 21);
  - frequency hopping (row 18);
  - noise bandwidth (row 32).

**Replacement (same genre, one motion experiment): a running microwave oven leaking into the 2.4 GHz band.** A grep of all context, research and briefs for "microwave" and "magnetron" finds no hits. Earlier coverage was different:
- english-07 used a router as background "radio noise" next to a wall.
- english-16 hopped around busy Wi-Fi channels.

What is new here:
- A named non-radio appliance shares the band.
- A legally allowed leak exists.
- The leak falls quickly with distance from the oven. This is not the distance between the two talkers, which stays the same in the map.
- Stopping the source clears the voice.

The user's requested format is kept: choppy speech, one clear walk-away experiment, and a useful step.

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **FCC OET Bulletin 56** (4th ed.), "Questions and Answers about Biological Effects and Potential Hazards of Radiofrequency Electromagnetic Fields", https://transition.fcc.gov/Bureaus/Engineering_Technology/Documents/bulletins/oet56/oet56e4.pdf | Primary (US regulator) | fetched (sha256 `c20badc48b3b…`) | "household microwave ovens, which operate at a frequency of 2450 MHz (2.45 GHz)"; "radiofrequency (or "RF") energy, including radio waves and microwaves" |
| S2 | **NIST SP 800-121 Rev. 2 (upd. 1)**, Guide to Bluetooth Security, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-121r2-upd1.pdf | Primary (US government guide) | fetched (sha256 `72eb105cd5dd…`; same file as english-16) | "Bluetooth operates in the unlicensed 2.4000 gigahertz (GHz) to 2.4835 GHz Industrial, Scientific, and Medical (ISM) frequency band. Numerous technologies operate in this band, including the IEEE 802.11b/g/n wireless loc[al area network standard]" |
| S3 | **47 CFR 18.301** (eCFR), Operating frequencies for ISM equipment, https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-18/subpart-C/section-18.301 | Primary (US regulation) | fetched (sha256 `37d932977948…`) | "ISM frequency … 2450 MHz ± 50.0 MHz" |
| S4 | **21 CFR 1030.10** (eCFR), Microwave ovens, https://www.ecfr.gov/current/title-21/chapter-I/subchapter-J/part-1030/section-1030.10 | Primary (US regulation) | fetched (sha256 `b9a6aeb00017…`) | "shall not exceed 1 milliwatt per square centimeter at any point 5 centimeters or more from the external surface of the oven, measured prior to acquisition by a purchaser, and, thereafter, 5 milliwatts per square centimeter at any such point" |
| S5 | **US FDA**, "Microwave Oven Radiation", https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-oven-radiation | Primary (US regulator) | fetched (sha256 `ee80d79fde78…`) | "they are reflected by metal"; "Microwave energy also decreases dramatically as you move away from the source of radiation. A measurement made 20 inches from an oven would be approximately 1/100th of the value measured at 2 inches from the oven."; "interlock systems that stop the production of microwaves the moment the latch is released or the door is opened" |
| S6 | **Apple Support**, "Resolve Wi-Fi and Bluetooth issues caused by wireless interference", https://support.apple.com/en-us/102319 | Reliable vendor guidance | fetched (sha256 `38dc17d9a8d7…`) | "Bring the Bluetooth devices that are connecting to each other closer together. Avoid using your wireless devices near common sources of interference, such as power cables, microwave ovens, …"; "Both Bluetooth and Wi-Fi devices use the 2.4 GHz band" |

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "Microwave on, and your friend's voice breaks up. Walk away, and it's clear." / cover "BREAKING / UP?" with the running oven (timer counting down) and your phone's speaker breaking up beside it; you walk along the line to "10×" and it plays ("clear ✓"); readout "ovens can interfere: Apple Support" | S6, S5 | Apple names microwave ovens as a common interference source for Wi-Fi and Bluetooth and advises keeping devices away from them. FDA: the leak drops sharply with distance. The scene is illustrative. |
| 2 | "The oven cooks with microwaves at two point four five gigahertz." / a dashed coral route from the oven up to a hump at 2.45 on the band line ("oven 2.45"); readout "ovens run at 2450 MHz: FCC OET Bulletin 56" | S1, S3 | 2450 MHz = 2.45 GHz. The hump's width is illustrative (S3 allows ISM use in 2450 ± 50 MHz). |
| 3 | "Bluetooth and Wi-Fi use that same band." / Bluetooth dots along the whole "2.4 GHz band" line, three Wi-Fi arcs under it, tag "same band"; readout "Bluetooth 2.400–2.4835 GHz: NIST SP 800-121" | S2, S6 | The 2.45 GHz oven frequency lies inside 2.400–2.4835 GHz. Wi-Fi arcs are generic 20 MHz-wide shapes, not a channel plan claim. |
| 4 | "Metal walls keep it in, but a tiny leak is allowed." / close-up: the oven outline lights up ("metal walls"); a dashed zigzag bounces inside; a few small arcs escape at the door seam ("tiny leak"); readout "leak ≤ 5 mW/cm² at 5 cm: 21 CFR 1030.10" | S5, S4 | Microwaves "are reflected by metal"; the federal limit allows up to 1 mW/cm² (new) and 5 mW/cm² (in use) at 5 cm. "Tiny" is relative to the cooking power inside; no leak value is claimed for any oven. |
| 5 | "Up close, that leak can drown your friend. Ten times farther, it's about a hundredth." / you walk back to "1×": the coral leak bar passes the blue "friend" mark, the voice breaks up ("drowned out"); you walk to "10×": the readout counts down to "1/100", the bar drops below the friend mark, "≈ 1/100 of the leak", "clear ✓"; readout "20 in ≈ 1/100 of 2 in: FDA" | S5, S6 | FDA: 10× the distance (2 → 20 inches) ≈ 1/100. The on-screen model is inverse-square (1/d²), which matches that pair. "Can drown" is hedged: whether a leak beats a friend's signal depends on the oven, the distance and the friend's signal (illustrative level). |
| 6 | "So if a voice breaks up, step away from the oven, or wait till it stops." / back at 1×: "breaks up"; you step to 7× ("stepped away ✓", 1/49); the oven's timer reaches 0:00 ("oven stopped", leak "oven off"), and you walk back close and stay clear | S6, S5 | Apple: avoid using wireless devices near microwave ovens. FDA: interlocks stop microwave production when the door opens; a stopped oven produces no microwaves. |
| 7 | Readout header sources (as listed above) | S1, S2, S4, S5, S6 | Attribution only. |
| 8 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- **Leak level** at your phone = 1/d², where d is your distance from the oven's side in "1×" steps (1× → 1, 10× → 1/100). This follows the FDA 2-inch/20-inch example; very close to an oven the real field is not a clean inverse square. The bar uses a log scale so 1/100 stays visible.
- **Friend's level** is a fixed illustrative mark. The friend is drawn at the same distance from both ends of the walk, so walking does not move you closer to them.
- **"Breaking up"** is shown whenever the leak level is above the friend's level. Real devices may cope with some interference (for example by changing channel), so a real call can stay clear nearer the oven or break up farther away.
- **Ripples, hump width and distances** are for the eye. The map is not to scale.

## Not claimed
- That Meshline uses Bluetooth, Wi-Fi, 2.4 GHz or any radio band, or any range. The disclaimer "generic principle, not a product feature" is on screen throughout.
- That microwave ovens are unsafe. The episode only says a small leak is allowed by the standard.
- Any leak value for a specific oven, any dB figure, or that every oven causes interference.
