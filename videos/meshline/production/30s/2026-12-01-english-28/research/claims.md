# Sources and claim mapping: batch 2026-12-01-english-28, "Why raising an antenna can bring a signal back"

Checked 2026-12-01. The files were fetched with curl through the session proxy; sha256 prefixes are of the fetched files.

## History check (actual delivered topics 01–29)
- **Never covered:** Fresnel-zone clearance (an obstacle that does not block the straight line still costs signal).
- **Adjacent, different mechanism:** 07 and 14 were about signal absorbed through walls; 16 was multipath; 25–29 covered other topics. This episode's obstacle sits below the line of sight. Topic kept as requested; adjacency noted.

| ID | Source | Type | Status | Key quote (verbatim) |
|---|---|---|---|---|
| S1 | **Recommendation ITU-R P.526-16 (11/2025), "Propagation by diffraction"**, https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.526-16-202511-I!!PDF-E.pdf | Primary (ITU-R) | fetched (sha256 `7647c3cb…`) | §2.1: "the intervening space can be subdivided by a family of ellipsoids, known as Fresnel ellipsoids, all having their focal points at A and B" / "As a practical rule, propagation is assumed to occur in line-of-sight (LoS), i.e. with negligible diffraction phenomena if there is no obstacle within the first Fresnel ellipsoid." / Eq. (3): Rn = 550·[n·d1·d2/((d1+d2)·f)]^½ "where f is the frequency (MHz) and d1 and d2 are the distances (km)… ellipsoid radius (m)". §4.1: "h: height of the top of the obstacle above the straight line joining the two ends of the path. If the height is below this line, h is negative" / Eq. (31): "J(ν) = 6.9 + 20 log(√((ν – 0.1)² + 1) + ν – 0.1) dB" for ν greater than −0.78. |
| S2 | **Recommendation ITU-R P.530-14 (02/2012), "Propagation data and prediction methods required for the design of terrestrial line-of-sight systems"**, https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.530-14-201202-S!!PDF-E.pdf | Primary (ITU-R) | fetched (sha256 `f4b49e0b…`) | "Diffraction theory indicates that the direct path between the transmitter and the receiver needs a clearance above ground of at least 60% of the radius of the first Fresnel zone to achieve free-space propagation conditions." |
| S3 | Meshline listing (`assets/listing.json`) | App fact | approved asset | "Private nearby messaging that keeps moving, even when the internet does not."; operatingSystem ANDROID; price 0. Antenna, range and radio are **unknown and not claimed**. |

## Worked numbers (computed from S1)
- **Zone size:** first-zone radius at mid-path, 100 m path at 2.4 GHz: 550·√(0.05·0.05/(0.1·2400)) = **1.78 m** ("almost two meters").
- **Edge on the line:** ν = √2·h/R1 = 0, so J(0) = 6.9 + 20·log(√1.01 − 0.1) = **6.0 dB**, leaving about 25% of the power ("about three quarters" lost).
- **Hook state:** obstacle 0.2·R1 below the line, so ν = −0.28, J = 3.7 dB, about 43% left ("under half"). The line of sight is clear, yet the signal is weak.
- **After raising:** obstacle 0.65·R1 below the line (beyond S2's 60%), so ν = −0.92 < −0.78 and J = 0 (free space, "full").

## Claim → source (final narration)
| Line | Kind | Source |
|---|---|---|
| "You can see the other radio, yet the signal is weak. Why?" | Hook (illustrative scenario; real question) | S1 (obstacle inside the first ellipsoid while below the line) |
| "Radio needs more room than a line of sight." | Fact (simplified) | S1 §2.1 |
| "It travels through a football-shaped zone around the straight line." | Fact (simplified: the first Fresnel ellipsoid around the direct path) | S1 §2.1 |
| "Over a hundred meters at two point four gigahertz, it bulges almost two meters out." | Fact (computed: 1.78 m radius at mid-path) | S1 eq. (3) |
| "An edge just touching the line costs about three quarters of the power." | Fact (computed: J(0) ≈ 6 dB) | S1 §4.1, eq. (31) |
| "So raise the antennas until most of the zone is clear." | Useful payoff (about 60% clearance gives free-space conditions) | S2; S1 §2.3 and §2.5 (0.6 of the first Fresnel zone) |
| "Download Meshline for private nearby messages, even offline." | CTA | S3. On screen: "Download free · Android" (listing: price 0, Android). No antenna, range or radio claim about Meshline; the diagram is veiled under the CTA. |

## Illustrative choices (on screen: "Illustrative map · not to scale · generic principle, not a product feature")
- **Heights are exaggerated** (labelled on screen). The 100 m span and the ≈ 1.8 m radius are drawn to their ratio along the zone's profile only.
- **The hill** is a single smooth obstacle treated as a knife edge for the readout. P.526 has more exact methods for rounded or multiple obstacles.
- **The readout** is computed from eq. (31) at every frame (`src/fresnel.mjs: received()`), so the words "under half", "a quarter" and "full" match the computed values.
