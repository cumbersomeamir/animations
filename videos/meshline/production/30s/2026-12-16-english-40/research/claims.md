# Sources and claim mapping: batch 2026-12-16-english-40, "Why they hear you less than you hear them"

Checked 2026-12-16. All files were fetched with curl through the session proxy (ITU-R PDFs; eCFR versioner API, Title 47 as of 2026-12-01). The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–41)
The request was "Why a narrow street between tall buildings can make a handheld radio sound clear in one spot and noisy a few steps away."

**This is a repeat.** It replaced the requested topic.
- Clear in one spot and broken a few steps away is **multipath**: reflections from walls add or cancel. **english-14** (row 16, "Why a hand's width can bring the signal back") already taught it.
- The same subject has now been requested and replaced three times before: in 29 (NFC), in english-36 (a microwave oven, notes "third time") and with the topic rule in production-format notes (line 344). Walls, obstruction and distance are also marked as fully covered (notes line 248). Corner diffraction is taken (30, replaced in 31 and 37).
- Also checked: building entry loss through coated glass and foliage loss were considered. They were dropped because both are obstruction losses (covered). Doppler appears only as a cited paper title in english-20.

**Replacement (same genre, handheld radio in a town, a different mechanism): link asymmetry. You can hear the base station loud and clear while it barely hears you, because the path loses the same both ways but the two radios send very different power.**
- A grep of context, research and briefs for "reciproc", "asymmetr", "can't hear you", "95.567" and "95.1767" finds no earlier episode on it.
- english-34 (repeater) covered hearing and talking at once on two channels. english-21 (hidden terminal) covered collisions. Neither covers one-way loudness.
- It keeps the requested setting: a street with tall buildings, a handheld radio, and a place where the call works or not.

## Sources
| # | Source | File (sha256 prefix) | Used for |
|---|---|---|---|
| S1 | Recommendation ITU-R P.1812-8 (09/2025), "A path-specific propagation prediction method for point-to-area terrestrial services in the frequency range 30 MHz to 6 GHz", https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.1812-8-202509-I!!PDF-E.pdf | `P.1812-8.pdf` (`0c106ef6d2df`) | The path is the same both ways |
| S2 | Recommendation ITU-R P.341-7 (08/2019), "The concept of transmission loss for radio links", https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.341-7-201908-I!!PDF-E.pdf | `P.341-7.pdf` (`de081d63d66e`) | Loss = power sent ÷ power arriving |
| S3 | 47 CFR § 95.1767 "GMRS transmitting power limits" (eCFR, current 2026-12-01) | `95.1767.xml` (`19ac9b4735b3`) | Base station up to 50 W |
| S4 | 47 CFR § 95.567 "FRS transmit power" (eCFR, current 2026-12-01) | `95.567.xml` (`8dc0dff3ba31`) | Family (FRS) walkie-talkie up to 2 W |
| S5 | 47 CFR § 95.1731 "Permissible GMRS uses" and § 95.531 "Permissible FRS uses" (eCFR, current 2026-12-01) | `95.1731.xml` (`d1bb8e631842`), `95.531.xml` (`a6b40a21b461`) | A base and a family walkie-talkie may talk to each other |

## Key quotes
- S1 §1 (scope text before the method): "The propagation model of this method is symmetric in the sense that it treats both radio terminals in the same manner. From the model's perspective, it does not matter which terminal is the transmitter and which is the receiver." S1 also notes that its location-variability statistics could make it look non-reciprocal, but they "could, in principle, be applied at either end of the path".
- S2 §1.5, total loss of a radio link: "The ratio, usually expressed in decibels, between the power supplied by the transmitter of a radio link and the power supplied to the corresponding receiver in real installation, propagation and operational conditions." (§1.2/1.3 define basic and transmission loss as the same kind of ratio, "between the power radiated by the transmitting antenna and the power that would be available" at the receiver.)
- S3 (a)(1): "The transmitter output power of mobile, repeater and base stations must not exceed 50 Watts." (462/467 MHz main channels.)
- S4: "Each FRS transmitter type must be designed such that the effective radiated power (ERP) on channels 8 through 14 does not exceed 0.5 Watts and the ERP on channels 1 through 7 and 15 through 22 does not exceed 2.0 Watts."
- S5 § 95.1731: a GMRS station may be used "for two-way plain language voice communications with other GMRS stations and with FRS units". § 95.531(c): FRS units "may also be used to communicate with General Mobile Radio Service (GMRS) stations."

## Claim map (narration → source)
| Line | Spoken | Source |
|---|---|---|
| l1 | "The base station comes in loud and clear. You answer; it barely hears you." | Hook scenario, explained by l2–l5. S5 (base and family walkie-talkie may talk) |
| l2 | "The path between you is the same both ways." | S1 (symmetric: "it does not matter which terminal is the transmitter") |
| l3 | "Same path, same loss. What differs is the power sent." | S1 + S2 (loss is the ratio of power sent to power arriving, the same for either direction) |
| l4 | "US rules allow a base up to fifty watts; a family walkie-talkie, two watts." | S3 (a)(1) 50 W; S4 2.0 W ERP (channels 1–7, 15–22) |
| l5 | "So the quiet direction isn't the path. It's the weaker sender." | S2: arriving = sent ÷ loss; same loss (S1), less sent → less arriving |
| l6 | "Can't be heard? Move closer. The weaker radio sets the range." | Loss grows with path distance (S2 §1.1, NOTE eq. (1): free-space loss "Lbf = 20 log (4πd/λ) dB", rising with distance d); the direction with less power sent fails first, so it limits two-way range |
| l7 | "Download Meshline for private nearby messages, even offline." | `assets/listing.json` (description; Android; price 0) |

On-screen source lines: "path: same both ways · ITU-R P.1812-8", "loss = sent ÷ arriving · ITU-R P.341-7", "base: 47 CFR 95.1767", "walkie-talkie: 47 CFR 95.567".

## Model notes (illustrative, not measurements)
- The two limits are stated as the rules state them. The GMRS figure is transmitter output power, the FRS figure is ERP. No ratio is spoken. The readout bars show the two watt figures linearly (50 and 2), labelled "up to 50 W" and "2 W".
- The level curves use one illustrative loss shape for both directions, 20·log10(1 + d/0.5) on a dB scale. The starting levels (47 and 33 on the drawn scale, a 14 dB gap like 50 W vs 2 W) and the "just audible" line are illustrative. Real loss depends on terrain, buildings, antennas and noise at each end.
- Pulse size follows the same level mapping in both directions. Walkie-talkies take turns (one talks at a time), so the scene alternates directions, except in the frame-zero summary and the CTA.
- Moving closer from 11.6 to 6.4 grid units is schematic (footer: "Illustrative · distances not to scale").

## Not claimed
- Nothing about which radio, band, power or range Meshline uses. The listing names no radio or band; it only says "Private nearby messaging that keeps moving, even when the internet does not." The footer says "generic principle, not a product feature".
- No claim that both ends always have the same antenna, noise or receiver sensitivity. Those can also differ, which is a separate cause of one-way links not covered here.
- No claim about licensing, channels or legal use beyond the quoted power limits and permitted communications.
- No numeric range or distance.
