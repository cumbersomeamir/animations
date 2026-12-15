# Sources and claim mapping: batch 2026-12-15-english-39, "Why the same radio hears less in a city"

Checked 2026-12-15. The ITU-R file was fetched with curl through the session proxy. The sha256 prefix is of the fetched file; it matches the copy cited in english-30. Copies are not committed.

## History check (actual delivered topics 01–40)
The request was "Why a receiver can hear more noise when its bandwidth widens."

**This is a repeat.** It replaced the requested topic.
- **english-30** (row 32, "Why listening to a narrower slice hears a weaker signal") already taught it. It covered noise power ∝ bandwidth (ITU-R P.372, pn = fa·k·T0·b), "a quarter of the slice lets in a quarter of the noise", and LTE reference sensitivity at 5 vs 20 MHz.
- Related angles also marked taken (production-format rows): error-correcting code and slowing down to reach farther (27), squelch and the receive threshold (36), one interfering device in the band, a microwave oven (38), sky waves (39), rain loss vs frequency (40).

**Replacement (same genre, "noise vs a weak signal", a different mechanism): man-made noise sets the noise floor, so the same radio hears less in a city than in the countryside.**
- A grep of all context, research and briefs for "man-made", "noise floor", "city noise", "rural" and "power line" finds no earlier episode on it.
- english-30 used only P.372's thermal term (kT0 per hertz) and bandwidth. This episode uses P.372's man-made noise part: what produces the noise, how it differs by environment, and that it falls with distance from the sources.
- english-36 was one in-band device switching on and off (an oven at 2450 MHz). This episode is about the broadband floor made by many sources together, and how it differs by place.
- It keeps the requested shape. Signal and noise are shown together, and the receiver hears more noise, here because of where it is rather than how wide it listens.

## Source
| # | Source | File (sha256 prefix) | Used for |
|---|---|---|---|
| S1 | Recommendation ITU-R P.372-18 (09/2026), "Radio noise", https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.372-18-202609-I!!PDF-E.pdf | `p372.pdf` (`2bb6176db61e`) | What man-made noise comes from; city vs rural medians (Table 1); noise adding up from many sources; noise falling with distance |

## Key quotes (S1)
- Definition of radio noise: "A time-varying electromagnetic phenomenon having components in the radio-frequency range, apparently not conveying information and which may be superimposed on, or combined with, a wanted signal."
- Scope, man-made noise: "aggregated unintended radiation from electrical machinery, electrical and electronic equipment and networks, power transmission lines, powerline communication, wireless power transfer, industrial, scientific, and medical (ISM) equipment, or from internal combustion engine ignition".
- NOTE 5: the man-made noise data "are intended to be representative of the environmental category, with typical levels of electrical and electronic activity operating normally, at typical distances for that environment."
- Part 6: "AWGN man-made noise may be observed when a large number of individual sources of comparable intensity and at sufficient distance of the receiver add up." "The dominance of one category depends on the intensity of the sources and their distance to the observer."
- §6.1.1, eq. (17): "Fam = c – d log f". "With f expressed in MHz, c and d take the values given in Table 1. Note that equation (17) is valid in the range 0.3 to 250 MHz for all the environmental categories except those of curves D and E".
- Table 1: City (curve A) c 76.8, d 27.7; Residential (B) 72.5, 27.7; Rural (C) 67.2, 27.7; Quiet rural (D) 53.6, 28.6; Galactic (E) 52.0, 23.0.
- Table 2 (decile deviations, dB): City, variation with time upper 11.0 / lower 6.7, with location 8.4; Rural 9.2 / 4.6, location 6.8.
- §6.2 (indoor model, 80 MHz to 2 GHz): "Generally, noise levels decrease at higher frequencies and greater distances, while they increase with a higher number of noise sources."

## Computed values (S1, Table 1)
| Quantity | Result |
|---|---|
| City minus rural median, any f in 0.3–250 MHz (same d = 27.7) | 76.8 − 67.2 = **9.6 dB** = 10^0.96 = **9.1×** in noise power (spoken "about nine times") |
| Example at 150 MHz | City Fam = 76.8 − 27.7·log10(150) = 16.5 dB above kT0b; rural = 6.9 dB; difference 9.6 dB |
| Readout bars | city 1.0, rural 1/9.12 = 0.11 (linear power) |

"Typically" in l4 means the median. Real values vary around it by several dB with time and place (Table 2).

## Claim map (narration → source)
| Line | Spoken | Source |
|---|---|---|
| l1 | "Downtown, a faint call drowns in hiss. Out of town, it comes through." | S1 Table 1 (a call whose level sits between the rural and city noise floors). The call level is an illustrative model choice: 9 dB above the rural floor, 0.6 dB under the city floor |
| l2 | "Engines, power lines and electronics all leak radio noise." | S1 scope (unintended radiation from engine ignition, power transmission lines, electrical and electronic equipment); "leak" = unintended radiation |
| l3 | "Packed into a city, they add up. The noise floor rises." | S1 Part 6 (many sources "add up"); Table 1 (city is the highest category) |
| l4 | "Typically, city radio noise is about nine times rural levels." | S1 Table 1 medians: +9.6 dB = 9.1×, valid 0.3–250 MHz |
| l5 | "The call is just as strong; the noise around it grew." | Model: the same call level in both lanes (symmetric scene). S1 definition: noise "superimposed on, or combined with, a wanted signal" |
| l6 | "Faint call? Step away from engines, power lines and electronics." | S1 §6.2 (noise levels "decrease at … greater distances"); Part 6 (dominance depends on "distance to the observer") |
| l7 | "Download Meshline for private nearby messages, even offline." | `assets/listing.json` (description; Android; price 0) |

On-screen source lines: "noise sources: ITU-R P.372-18", "Table 1, ITU-R P.372-18", "0.3–250 MHz: ITU-R P.372-18", "falls with distance: ITU-R P.372-18".

## Model notes (illustrative, not measurements)
- The side view (town, hill, countryside) is schematic and not to scale (footer: "Illustrative · distances not to scale"). Both listeners are drawn the same distance from the caller, so the call arrives equally strong.
- The panel lanes show power on one dB scale across a slice of frequency. The noise ripple (±2.4 dB) and the call's level and width are illustrative. Only the floor step between the lanes (+9.6 dB) is the sourced number.
- The hook readout bars (downtown about 0.86, out of town about 0.1) are illustrative. The line 4 bars use the sourced ratio (1 : 0.11).
- In the payoff, the listener steps into a park. The static thins and the call turns "clearer" (comparative). How much a real step helps depends on the sources and the distance.

## Not claimed
- Nothing about which radio, band, range or propagation Meshline uses. The listing names no radio or band; it only says "Private nearby messaging that keeps moving, even when the internet does not." The footer says "generic principle, not a product feature".
- No claim that the ×9 figure holds outside 0.3–250 MHz, indoors, or for any specific device or city.
- No claim that stepping away always restores a call, or about how far to step.
- No quiet-rural or galactic comparison (those curves have different validity in S1).
