# Sources and claim mapping: batch 2026-12-05-english-32, "How a mountain repeater hears and talks at once"

Checked 2026-12-05. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files.

## History check (actual delivered topics 01–33)
The request was "how a mountain radio repeater relays a message past an obstructing ridge". Its general framing **repeats earlier work**:
- **Batch 02** ("Why a walkie-talkie can work when the internet is down") already showed it: "a hill blocks a route, and a repeater station extends it". Its line 5 was "Some radio systems use repeaters to reach farther."
- **english-22:** two short hops vs one long hop (relays).
- **english-28:** raising an antenna over a hill (Fresnel zone).

**Materially different angle used:** *how* the repeater relays. It receives on one channel and **simultaneously** retransmits on another. A duplexer filter keeps its own loud output from deafening its receiver, so one antenna can do both. The real example is the US GMRS channel plan (467 MHz in, 462 MHz out).

None of these were covered before:
- input/output channel pairs;
- simultaneous retransmission;
- the duplexer;
- the GMRS frequencies.

The ridge is kept only as the setting. The cover is new ("OVER THE RIDGE").

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **47 CFR §95.303 Definitions** (eCFR, Part 95 Subpart A, as of 2026-12-01), https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-95/subpart-A/section-95.303 (fetched via the eCFR versioner API) | Primary (US federal regulation) | fetched (sha256 `87d9d663…`) | "Repeater station. A station in a fixed location used to extend the communications range of mobile stations, hand-held portable units and control stations by receiving their signals on one channel (the input channel) and simultaneously retransmitting these signals on another channel (the output channel), typically with higher transmitting power from a favorable antenna location (typically high above the surrounding terrain)." |
| S2 | **47 CFR §95.1763 GMRS channels; §95.1767 GMRS transmitting power limits** (eCFR, Part 95 Subpart E, as of 2026-12-01), https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-95/subpart-E | Primary (US federal regulation) | fetched (sha256 `a4ca2016…`) | See the S2 quotes below the table. |
| S3 | **US Forest Service, "Using VHF Telemetry To Transmit Data From Remote Sites"**, Ted Etter, MTDC 0671-2344, December 2006, https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm06712344/index.htm | Primary (US government technical publication) | fetched (sha256 `efec769e…`) | See the S3 quotes below the table. |
| S4 | **EMR Corporation 65544/SNC(CT) pass-notch antenna duplexer datasheet** (2015), as hosted by a distributor: https://www.talleycom.com/images/pdf/65544_SNC-CT_data.pdf | Primary (manufacturer datasheet) | fetched (sha256 `1a4357ed…`) | "EMR pass-notch duplexers allow for the simultaneous use of a transmitter and receiver on a single common antenna." Frequency band 440–512 MHz; offset 3–10 MHz; "Isolation Tx-Rx (Min. / Typ.) 80 / 85 dB"; input power max 150 W. |
| S5 | **Decibel Products, "About Duplexers"** (booklet, © 1970), scan hosted at https://www.repeater-builder.com/antenna/db/pdfs/db-about-duplexers.pdf | Primary (manufacturer booklet; OCR of a scan, so quotes are partial) | fetched (sha256 `e7dddea7…`) | See the S5 quotes below the table. |

**S2 quotes (GMRS rules):**
- (a) "462 MHz main channels. Only mobile, hand-held portable, repeater, base and fixed stations may transmit on these 8 channels." Channels: 462.5500–462.7250 MHz.
- (c) "467 MHz main channels. Only mobile, hand-held portable, control and fixed stations may transmit on these 8 channels. Mobile, hand-held portable and control stations may transmit on these channels only when communicating through a repeater station or making brief test transmissions". Channels: 467.5500–467.7250 MHz.
- §95.1767(a)(1): "The transmitter output power of mobile, repeater and base stations must not exceed 50 Watts."

**S3 quotes (US Forest Service, 2006):**
- "line-of-sight communications typically permit operation for more than 50 miles, but a steep ridge between a site and the repeater can cut operating distances down to a few miles."
- "The radios typically transmit 4 to 5 watts of radiofrequency power compared with the 20 to 50 watts broadcast by many repeaters."
- The project links data loggers "in mountainous regions" through the Forest Service's VHF repeaters.

**S5 quotes (Decibel Products, 1970):**
- "A duplex system requires the use of two frequencies"
- "The reason for using two antennas (or a single antenna and duplexer) in a duplex system is to obtain 'isolation' between the transmitter and receiver."
- Without isolation, the receiver "would be severely desensitized (performance degraded)".

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "A ridge blocks your radio." / coral × where the straight path meets the ridge; "no signal" | S3 | A steep ridge can cut a 50+ mile line-of-sight link to a few miles. The scene places the friend behind the ridge, beyond that. |
| 2 | "The repeater on the peak hears and talks at once." / cover "OVER THE RIDGE" | S1 | "receiving… on one channel… and simultaneously retransmitting… on another", "from a favorable antenna location (typically high above the surrounding terrain)". |
| 3 | "A steep ridge can cut a fifty-mile link to a few miles." / readout "line of sight 50+ miles", "steep ridge a few miles", "US Forest Service, 2006" | S3 | The source says "more than 50 miles" and "down to a few miles". |
| 4 | "So it hears on one channel and resends on another." / tags "in: one channel", "out: another"; readout lanes "hearing" and "talking" busy together | S1 | The definition's input channel and output channel, retransmitting simultaneously. |
| 5 | "A filter stops its loud output from deafening its receiver." / cutaway: one antenna, duplexer (filter), transmitter, receiver, "loud output", "≥ 80 dB isolation" | S4, S5, S2/S3 | See the claim 5 detail below the table. |
| 6 | "In US GMRS, radios send on four sixty-seven, repeaters on four sixty-two." / tags "467 MHz in", "462 MHz out", "US GMRS rules"; readout "in · 467 MHz", "out · 462 MHz", "US GMRS, 47 CFR 95" | S2 | See the claim 6 detail below the table. |
| 7 | "So your words cross the ridge while you're still talking." / voice tokens stream from "you" over the peak to "friend" while "you" keeps transmitting | S1 | "simultaneously retransmitting". The relay does not wait for the caller to finish. |
| 8 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

**Claim 5 (duplexer):**
- **Filter:** a duplexer is a filter that lets one antenna transmit and receive at the same time, with Tx–Rx isolation of at least 80 dB (S4).
- **Deafening:** without isolation the receiver is "severely desensitized" (S5). "Deafening" is the plain-English word for that.
- **Loud output:** repeaters transmit 20–50 W versus 4–5 W hand-helds (S3), and the GMRS limit is 50 W (S2).

**Claim 6 (GMRS channels):**
- Hand-helds may transmit on the 467 MHz main channels only when communicating through a repeater. Repeaters transmit on the 462 MHz main channels (and may not transmit on the 467 MHz main channels).
- Spoken "four sixty-seven" / "four sixty-two" is short for those channel groups; "MHz" appears on screen.

## Model on screen (not measured)
- **The ridge shadow** is drawn with straight-line geometry from the caller's antenna. Diffraction, which can bend some signal over an edge (see english-28), is ignored. The figure is illustrative.
- **The duplexer cutaway** is a block diagram after a maker's datasheet. It is not that product's layout. "≥ 80 dB" is that datasheet's minimum Tx–Rx isolation; other duplexers differ.
- **The readout lanes** (sine traces) only show "busy / idle", not real signals.

## Not claimed
- That Meshline uses repeaters, GMRS, any frequency, a duplexer or any particular radio. The disclaimer "generic principle, not a product feature" is on screen throughout.
- That every repeater uses GMRS frequencies. GMRS is named as one regulated example. Other services use other pairs.
- Anything about licensing requirements. Not mentioned.
