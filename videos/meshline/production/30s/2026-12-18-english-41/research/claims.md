# Sources and claim mapping: batch 2026-12-18-english-41, "Why a radio battery sags in the cold"

Checked 2026-12-18. All files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed. Graph values were read by eye from the handbook's figures and are rounded.

## History check (actual delivered topics 01–42)
The request was "Why a handheld radio battery can sag in cold weather."

**This is not a repeat; the topic was kept.**
- A grep of context, research and briefs for "cold", "temperature", "internal resistance", "lithium", "alkaline" and "battery" finds no episode on cold batteries.
- The closest delivered topic is english-24 (row 26, "Why a weak signal drains your battery faster"). It is about airtime and transmit power draining charge. This episode is about something else: cold raises a cell's internal resistance, so its voltage dips under load while the charge is still there.
- Same genre as the rest of the series: a handheld radio, an everyday failure, one physical mechanism, and an offline CTA.

## Sources
| # | Source | File (sha256 prefix) | Used for |
|---|---|---|---|
| S1 | Energizer, "Alkaline Manganese Dioxide Handbook and Application Manual" (©2018), https://data.energizer.com/pdfs/alkaline_appman.pdf | `alkaline_appman.pdf` (`03dcd59e7cc2`) | Cold slows the chemistry and ion mobility; internal resistance rises; the voltage drop depends on current × resistance; no capacity is lost; warming restores performance; fig. 11 (resistance vs temperature, fresh AA); fig. 5 (AA at 250 mA in the cold) |
| S2 | Energizer, "Cylindrical Primary Lithium Handbook and Application Manual" (L91/L92), https://data.energizer.com/pdfs/lithiuml91l92_appman.pdf | `lithiuml91l92_appman.pdf` (`69330eae0792`) | Supporting: cold also lowers lithium-cell operating voltage, and capacity is not lost |
| S3 | 3M PELTOR LiteCom BRS Headsets technical datasheet (MT53H7*4600-NA, 2013), distributor copy: https://www.psicompany.com/man-prod-info/3M-Peltor/PeltorLiteComBrochure.pdf (3M's own multimedia URLs returned 403 to the proxy) | `dl4.pdf`, saved from that URL (`6faae95756d6`) | A real 2×AA two-way radio headset draws more current when transmitting than when receiving |

## Key quotes
- S1, "Temperature Effects on Performance": "The recommended operating temperature range for alkaline batteries is -18° C to 55° C." / "As the temperature decreases, the diffusion of the fuels will decrease resulting in lower performance." / "The Alkaline-Manganese Dioxide cell can operate at temperatures as low as –20oC however this performance will be significantly lower (fig. 5)."
- S1, same section: "Cold temperatures and their subsequent slowing of the chemical kinetics reactions impact the internal resistance (Ri) of the cell. High drain rates in cold environments will cause a large voltage drop due to the higher battery Ri."
- S1, same section: "No capacity is actually lost due to cold temperatures; rather it is more difficult to access the full potential of the battery due to the slowing of the electrochemical reactions." Flashlight example: "if this flashlight is taken indoors and allowed to warm up for several hours, its performance would return to normal."
- S1, "Internal Resistance": "The voltage drop of a battery under load is a function of total effective resistance and current drain rate." (Worked example in S1: 1 A × 0.1 Ω = 0.1 V drop.) / "Cold temperatures cause the electrochemical reactions that take place within the battery to slow down and will reduce ion mobility in the electrolyte. Subsequently, effective resistance will rise as ambient temperatures drops." / "The graph (fig. 11) shows the effect of temperature on the total effective resistance of a fresh Energizer® AA/LR6 alkaline battery."
- S2: "Cold temperatures also lower the operating voltage … Battery capacity is not lost due to cold temperature use".
- S3: "Battery type: 2x AA alkaline (3.0 V) or NiMH (2.4 V)"; "Operation mode: Half duplex"; "Power consumption: Standby: <80 mA Receiving: <85 mA Transmitting: <210 mA".

## Graph readings (S1, approximate)
- **Fig. 11, fresh AA total effective resistance:** about 0.9 Ω at −40 °C, **0.4 Ω at −20 °C**, 0.23 Ω at 0 °C, **0.16 Ω at 20 °C**, 0.09 Ω at 40 °C. So −20 °C vs 20 °C is about 2.5×, safely "more than doubles".
- **Fig. 5, AA at 250 mA continuous:** time to 0.9 V is about 7.4 h at 20 °C, 3.5 h at 0 °C and 1 h at −20 °C (used as background only, not on screen).

## Claim map (narration → source)
| Line | Spoken | Source |
|---|---|---|
| l1 | "Full battery indoors. In the cold, it can cut out as you talk." | Hook scenario, explained by l2–l6. S1 (high drain in the cold causes a large voltage drop) |
| l2 | "Cold slows the chemistry, so internal resistance rises." | S1 ("slowing of the chemical kinetics reactions impact the internal resistance"; "effective resistance will rise as ambient temperatures drops") |
| l3 | "Talking draws more current; that resistance drops the voltage." | S3 (transmit < 210 mA vs receive < 85 mA); S1 ("voltage drop … is a function of total effective resistance and current drain rate") |
| l4 | "Chill a fresh AA to minus twenty: its resistance more than doubles." | S1 fig. 11 (≈0.16 Ω at 20 °C → ≈0.4 Ω at −20 °C, fresh AA) |
| l5 | "Voltage sags below what the radio needs. The charge isn't lost." | S1 (capacity rated "to a specific cutoff voltage"; "No capacity is actually lost due to cold temperatures"); S2 |
| l6 | "Keep spares in an inner pocket. Warm again, they work again." | S1 (taken indoors and warmed, "its performance would return to normal"). Keeping spares warm is the practical step that follows; body warmth is the generic way to warm them |
| l7 | "Download Meshline for private nearby messages, even offline." | `assets/listing.json` (description; Android; price 0) |

On-screen source lines: "2×AA radio headset: 3M PELTOR LiteCom" (current readout: "< 85 mA" receive, "< 210 mA" transmit), "Energizer Alkaline Handbook, fig. 11" (resistance readout: "≈ 0.16 Ω" at 20 °C, "≈ 0.4 Ω" at −20 °C), "Energizer Alkaline Handbook" (battery check).

## Model notes (illustrative, not measurements)
- One model drives every view: resistance R(T) is interpolated from the fig. 11 readings (0.40 Ω at −20 °C, 0.23 Ω at 0 °C, 0.16 Ω at 20 °C). Current is 85 mA listening and 210 mA talking (S3 maxima). The gauge shows 1 − I·R/120 as a fraction of no-load voltage.
- The scale factor 120 deliberately **amplifies** the drop so it is visible. One cell's real drop at 210 mA is about 0.034 V warm and 0.084 V at −20 °C (I·R). The gauge positions and the dashed "radio needs" line are illustrative ("illustrative scale" in the readout; footer "Illustrative · not to scale").
- The real drop that cuts a radio out comes from cold resistance and the device's cutoff voltage. That cutoff differs by device and is not stated. Resistance also rises as a cell discharges (S1), which makes it worse in practice.
- Ion dots slow with mobility (0.16/R). The resistor zigzag widens with R. The four charge segments stay full throughout, because the charge is not lost.
- The thermometer track (indoors +20 °C, outside −20 °C, warmed back to +20 °C in the pocket) is schematic. S1 says warming takes "several hours" for a cold flashlight; the video compresses this and does not state a time.

## Not claimed
- Nothing about which radio, band, battery or range Meshline uses. The listing names no radio or band; it only says "Private nearby messaging that keeps moving, even when the internet does not." The footer says "generic principle, not a product feature".
- No claim about any specific radio's cutoff voltage, battery life or cold rating.
- No claim that every chemistry behaves identically. The numbers are for a fresh Energizer AA alkaline cell (S1 fig. 11). S2 only supports the general direction for lithium cells.
- No warming time, temperature limit or safety advice beyond keeping spares warm in an inner pocket.
