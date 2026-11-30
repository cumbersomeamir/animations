# Sources and claim mapping: batch 2026-11-30-english-27, "Why tap to pay only works when you almost touch"

Checked 2026-11-30. The files were fetched with curl through the session proxy; sha256 prefixes are of the fetched files.

## Topic choice (actual delivered topics 01–28 checked)
- **Requested:** why a radio may receive a clear signal on one side of a room and a weak one a step away: two reflected paths adding and cancelling.
- **Already covered:** this is exactly episode 16 (english-14, "Why a hand's width can bring the signal back": multipath dead spots, echoes add or cancel, 2.4 GHz wave ≈ 12 cm).
- **Chosen instead (substantially different question, same genre):** why tap to pay only works when you almost touch. NFC's near-field magnetic coupling fades so fast with distance that it is short-range by design. Never covered; different mechanism (inductive near field, not interference of reflections), setting (a reader and a phone in cross-section) and payoff.

| ID | Source | Type | Status | Key quote (verbatim) |
|---|---|---|---|---|
| S1 | **Android Developers, "NFC basics"**, https://developer.android.com/develop/connectivity/nfc/nfc | Primary (platform documentation) | fetched (sha256 `ce0b1e2e…`) | "NFC is a set of short-range wireless technologies, typically requiring a distance of 4 cm or less to initiate a connection." |
| S2 | **NFC Forum, "NFC Technology"**, https://nfc-forum.org/learn/nfc-technology | Primary (standards body) | fetched (sha256 `c1196f04…`) | "Near Field Communication (NFC) is a contactless communication technology operating over a radio using a base frequency of 13.56 MHz with a typical range of up to 2cm… In addition to data connections, NFC is unique in that one side can also transmit power over the connection allowing for battery-less operating modes." |
| S3 | **Report ITU-R SM.2153-9 (07/2022), "Technical and operating parameters and spectrum use for short-range radiocommunication devices"**, https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-SM.2153-9-2022-PDF-E.pdf | Primary (ITU-R) | fetched (sha256 `f08128f5…`) | §3.11: "Inductive loop systems are communication systems based on magnetic fields generally at low RF frequencies." Its tables list 13.553–13.567 MHz for RFID and inductive applications. |
| S4 | **CEPT ECC Report 208 (approved 31 January 2014), "Impact of RFID devices using the band at 13.56 MHz on radio services"**, https://docdb.cept.org/download/1123 | Primary (CEPT regulator report) | fetched (sha256 `12f9bd72…`) | "Several RFID systems can operate in a given small area and re-using the same 13.56 MHz channel because of the fast roll-off of the field strength of 60 dB/decade in the near field area limiting the activation area to 1–1.5 m range. The fast roll-off region ends off at the crossover point at λ/2π or approx. 3.5 m where the far-field region with a roll-off of 20 dB/decade starts." |
| S5 | Meshline listing (`assets/listing.json`) | App fact | approved asset | "Private nearby messaging that keeps moving, even when the internet does not."; operatingSystem ANDROID; price 0. NFC, payments and radio are **unknown and not claimed**. |

## Claim → source (final narration)
| Line | Kind | Source |
|---|---|---|
| "Why does tap to pay only work when you almost touch?" | Hook (real question) | S1, S2 |
| "Because NFC is built to reach just a few centimeters." | Fact (4 cm or less; typical up to 2 cm) | S1, S2 |
| "The reader and the phone each have a coil of wire." | Fact (simplified: inductive loop antennas) | S3 (inductive loop systems based on magnetic fields), S2 (13.56 MHz) |
| "The reader's magnetic field links the two coils, but it fades very fast." | Fact | S3; S4 (60 dB/decade roll-off in the near field) |
| "Each doubling of distance cuts the field to about an eighth, then a sixty-fourth." | Fact, derived: 60 dB/decade means field ∝ 1/distance³, so ×2 distance gives about ⅛ (−18 dB) and ×4 gives about 1/64. Holds at distances beyond the coil's own size; right at contact the drop is gentler. | S4 |
| "So hold your phone close, right over the reader's mark." | Useful payoff (reasoned from S1 and S4) | S1, S4 |
| "Download Meshline for private nearby messages, even offline." | CTA | S5. On screen: "Download free · Android" (listing: price 0, Android). No NFC, payment or radio claim about Meshline; the diagram is veiled under the CTA. |

## Scope notes
- **Radio comparison (not narrated):** in S4, the far field rolls off at only 20 dB/decade (1/distance), which is why ordinary radio links reach much farther.
- **Security (not claimed):** the short range is not a security guarantee, so the episode makes no security claim.

## Illustrative choices (on screen: "Illustrative map · not to scale · generic principle, not a product feature")
- **Scale:** the cm axis is exaggerated (0.36 cells per cm). The ruler marks 2, 4, 8 and 16 cm; the "≤ 4 cm" band is S1's figure.
- **Field lines** are a magnetic-dipole sketch (r = L·sin²θ), with brightness fading outward.
- **The readout** uses (4 cm / gap)³, so it is 1× at 4 cm, 1/8 at 8 cm and 1/64 at 16 cm. It is relative, with no units.
- **The reader** is generic: no payment-network or NFC Forum marks. Its "mark" is a plain ring.
