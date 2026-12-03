# Sources and claim mapping: batch 2026-12-03-english-30, "Why listening to a narrower slice hears a weaker signal"

Checked 2026-12-03. The files were fetched with curl through the session proxy; sha256 prefixes are of the fetched files.

## History check (actual delivered topics 01–31)
- **Never covered as a core:** receiver noise bandwidth (the noise a receiver collects grows with the width of spectrum it listens to).
- **Adjacent, different mechanism:** batch 27 (english-25, "send farther by slowing down") was about Bluetooth LE Coded **error-correcting code** (8 symbols per bit, coding gain). Batch 10 (english-08) used "bandwidth" to mean data capacity (latency vs bandwidth). This episode is about **thermal noise power ∝ bandwidth** (kTb) and uses a different example (LTE channel widths). Topic kept as requested; adjacency noted. The cover is new ("CUT THE NOISE").

| ID | Source | Type | Status | Key quote (verbatim) |
|---|---|---|---|---|
| S1 | **Recommendation ITU-R P.372-18 (09/2026), "Radio noise"**, https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.372-18-202609-I!!PDF-E.pdf (current version per https://www.itu.int/rec/R-REC-P.372/en) | Primary (ITU-R) | fetched (sha256 `2bb6176d…`) | §1.2.1 eq. (2): "fa = pn / (k T0 b)" with "k: Boltzmann's constant = 1.38 × 10−23 J/K", "T0: reference temperature (K) taken as 290 K", "b: noise power bandwidth of the receiving system (Hz)". Eq. (6): "Pn = Fa + B − 204 dBW … where: Pn = 10 log pn : available power (W), B = 10 log b, and −204 = 10 log k T0." |
| S2 | **3GPP TS 36.101 V20.1.0 (2026-09), "E-UTRA; User Equipment (UE) radio transmission and reception"**, https://www.3gpp.org/ftp/Specs/archive/36_series/36.101/36101-k10.zip | Primary (3GPP specification) | fetched (zip sha256 `9f9a56f5…`) | §7.3 Reference sensitivity: "the throughput shall meet or exceed the requirements for the specified reference measurement channel"; §7.3.1: "The throughput shall be ≥ 95% of the maximum throughput of the reference measurement channels". **Table 7.3.1-1 "Reference sensitivity QPSK PREFSENS"**, E-UTRA Band 1: 5 MHz **−100 dBm**, 10 MHz −97, 15 MHz −95.2, 20 MHz **−94 dBm** (same 6 dB step in e.g. bands 2, 3, 4, 7, 33–40). Annex A.3.2 reference measurement channels (QPSK 1/3): **25** resource blocks at 5 MHz vs **100** at 20 MHz. |

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "How can a radio hear a fainter signal? Listen to less." | S1 | A question and its short answer: less noise bandwidth b → less noise power. |
| 2 | "Noise covers every frequency, like a steady hiss." / "noise at every frequency" | S1 | Thermal noise is referenced per unit bandwidth (k T0 per Hz, −204 dBW/Hz); spread evenly (white) across the radio band. "Every frequency" is a simplification of "evenly across the band". |
| 3 | "Listen to a wider slice, and more noise gets in." | S1 | pn = fa k T0 b: proportional to b. |
| 4 | "A quarter of the slice lets in a quarter of the noise." | S1 | b/4 → pn/4 (−6 dB). |
| 5 | "LTE phones must hear signals four times fainter on five megahertz than twenty." / "LTE minimums, 3GPP TS 36.101" | S2 | Band 1: −100 dBm (5 MHz) vs −94 dBm (20 MHz) = 6 dB = 10^0.6 ≈ 3.98×. These are minimum test requirements (≥ 95% throughput), not typical phone performance. |
| 6 | "So narrow listening hears weaker signals, if the message fits." / "message cut", "fits" | S1, S2 | The 5 MHz test channel carries 25 resource blocks vs 100 at 20 MHz (about a quarter of the data). A slice narrower than the signal cuts the message. |
| 7 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- Noise per cell of slice ND = 0.25; signal heard when signal/noise ≥ 1.5; bars are relative. The LTE beat keeps the same ratio at 20 MHz (signal 2, noise 1) and 5 MHz (signal 0.5, noise 0.25), matching the 6 dB step in S2; "lost in noise" for the 4× fainter signal on 20 MHz is the model's statement, not a test result.

## Not claimed
- That Meshline uses LTE, any channel width, any filter or any particular radio. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Any absolute sensitivity, range or speed figure.
