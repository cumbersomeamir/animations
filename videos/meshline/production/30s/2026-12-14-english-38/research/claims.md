# Sources and claim mapping: batch 2026-12-14-english-38, "Why rain fades a satellite dish but barely touches nearby radio"

Checked 2026-12-14. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–39)
The request was "Why holding a radio higher sometimes clears an obstruction."

**This is a repeat.** It replaced the requested topic.
- **english-28** (row 30, "Why raising an antenna can bring a signal back") already taught it. Raising the antenna lifts the path clear of the obstruction (first Fresnel zone); an edge on the line costs about 6 dB.
- Getting past terrain was also handled in **english-32** (row 34, a mountain repeater) and **english-35** (row 37, a hill's radio shadow and the strip of direct signal through a gap).
- Related angles also marked taken (production-format rows): walls (07, 14), multipath (16), polarization (28), hopping, noise bandwidth and microwave interference (18, 32, 38), squelch (36), sky waves (39).

**Replacement (same genre, "what weakens a radio signal on its way", a different mechanism): rain attenuation versus frequency.**
- Rain was never covered. It appears only as a planned title in `context/08-educational-strategy.md` ("Why walls, bodies and rain soak up radio signals"); the walls part was done in english-12 (row 14) and feedback-05 (row 07).
- A grep of all context, research and briefs for "rain fade", "rain atten", "downpour", "P.838", "P.618" and "satellite dish" finds no earlier episode on it.
- What is new: rain absorbs and scatters radio, much more at higher frequencies. A 12 GHz satellite TV signal loses about 276 times more per km than a 2.4 GHz Bluetooth signal in the same downpour, so a short nearby link barely notices rain.
- It keeps the requested shape: a path, an obstruction on it (here a downpour) and a visual proof of what gets through.

## Sources
| # | Source | File (sha256 prefix) | Used for |
|---|---|---|---|
| S1 | ITU-R P.838-3 (03/2005), "Specific attenuation model for rain for use in prediction methods", https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.838-3-200503-I!!PDF-E.pdf | `p838.pdf` (`3ab7482993e5`) | γ = k·R^α; the coefficient tables; every loss number on screen |
| S2 | ITU-R P.618-14 (08/2023), Earth-space propagation | `p618.pdf` (`9812e7f34bd8`) | Rain absorbs and scatters; this is especially important above about 10 GHz |
| S3 | ITU-R BO.1659-1, rain attenuation in the broadcasting-satellite service | `bo1659.pdf` (`04bf4a0c0d8c`) | The 12 GHz band is widely used for satellite broadcasting; attenuation can restrict availability |
| S4 | 47 CFR 25.202 (eCFR), https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-47?part=25&section=25.202 (US government work) | `u_ce0f52.html` (`5f95870dd485`) | Direct Broadcast Satellite downlink 12.2–12.7 GHz |
| S5 | NIST SP 800-121 Rev. 2 (upd. 1), Guide to Bluetooth Security (US government work; already cited in english-36) | sha `72eb105cd5dd…` (english-36 claims) | Bluetooth band 2.4000–2.4835 GHz |
| S6 | Viasat, "How weather can affect satellite communications" (2020), viasat.com | `viasat.html` (`7b1b7d5bb79b`) | Industry statement that heavy rain affects satellite service and that higher bands are more affected |

The AMS Glossary page for rain rates returned HTTP 403 to the proxy, and the NWS glossary has no rain-rate definition. So the episode says "downpour" and labels the model rate (50 mm/h) instead of calling it "heavy rain" by a formal threshold. The Viasat page also says rain fade is caused by "water molecules", which is loose wording; it is not quoted.

## Key quotes
- S2: losses on Earth-space paths include "absorption in atmospheric gases; absorption, scattering and depolarization by hydrometeors (water and ice droplets in precipitation, clouds, etc.)… all of which are especially important at frequencies above about 10 GHz".
- S3: "the atmospheric absorption and rain attenuation in the BSS bands from 17.3 GHz onwards are much larger than those in the 12 GHz band which is widely used for BSS"; "the propagation attenuation may place a heavy restriction on service availability".
- S4: "The following frequencies are available for use by the Direct Broadcast Satellite service: 12.2-12.7 GHz: Space-to-Earth."
- S5: Bluetooth operates in the 2.4000–2.4835 GHz ISM band.
- S6: "Heavy rain and snow can certainly affect service, although the amount of disruption can vary a great deal. Typically, though, weather impacts are short-lived."; "Higher-frequency bands tend to be more affected by rain"; "Longer wavelengths are less susceptible to rain fade".
- S1: "The specific attenuation γR (dB/km) is obtained from the rain rate R (mm/h) using the power-law relationship γR = k R^α".

## Computed values (S1, Tables 1–4 coefficients; circular polarisation k = (kH + kV)/2, α = (kH·αH + kV·αV)/(2k))
| Case | Result |
|---|---|
| 12 GHz, 50 mm/h | H 2.436, V 1.975, circular **2.190 dB/km** (shown "≈ 2.2 dB/km"). 3 km: 6.57 dB (shown "−6.6 dB"; drawn amplitude 10^(−6.57/20) = 0.469) |
| 2.4 GHz, 50 mm/h | H 0.0095, V 0.0068, circular **0.0079 dB/km** (shown "≈ 0.008 dB/km"). 3 km: 0.024 dB (shown "−0.02 dB"; amplitude 0.997) |
| 2.4 GHz, 100 m, 50 mm/h | worst polarisation (H) 0.00095 dB (shown "< 0.001 dB") |
| Ratio 12 / 2.4 GHz, 50 mm/h | circular **276**, H 257, V 292 |
| Ratio across both bands (12.2–12.7 vs 2.400–2.4835 GHz, H/V/circular) | **over 200 for every rate ≥ 4 mm/h** (minimum 208 at 4 mm/h; 242 at 50; 252 at 100). Below 200 only in light rain (≈ 180 at 1 mm/h), which is why the line says "in a downpour" |
| Wavelength λ = c/f | 12 GHz **2.50 cm** (12.2–12.7 GHz: 2.46–2.36 cm); 2.4 GHz **12.49 cm** (2.4835 GHz: 12.07 cm). Ratio **5.0** |

The table coefficients were cross-checked against S1's own Table 5 (2 GHz kH 0.0000847, αH 1.0664; 2.5 GHz 0.0001321, 1.1209; 12 GHz 0.02386, 1.1825).

## Claim map (narration → source)
| Line | Spoken | Source |
|---|---|---|
| l1 | "A downpour can fade a satellite dish. Nearby phone radio barely notices." | S6 (heavy rain affects satellite service); S2 (rain loss important above ~10 GHz); S1 (2.4 GHz over 100 m in 50 mm/h: < 0.001 dB) |
| l2 | "Rain soaks up radio, most at high frequencies." | S2 (absorption and scattering by precipitation, especially above ~10 GHz); S1 (γ rises steeply with frequency); S6 |
| l3 | "Satellite TV rides twelve gigahertz waves, two and a half centimeters long." | S3 ("the 12 GHz band which is widely used for BSS"); S4 (DBS 12.2–12.7 GHz); λ = c/f = 2.50 cm at 12 GHz |
| l4 | "Bluetooth's two point four gigahertz waves are five times longer." | S5 (2.4000–2.4835 GHz); λ = 12.49 cm at 2.4 GHz; 12.49 / 2.50 = 5.0 |
| l5 | "In a downpour, satellite waves lose over two hundred times more." | S1 (ratio 276 at 50 mm/h; > 200 for every rate ≥ 4 mm/h, both bands, either polarisation) |
| l6 | "So rain alone won't stop a short nearby link." | S1 (2.4 GHz, 100 m, 50 mm/h: < 0.001 dB) |
| l7 | "Download Meshline for private nearby messages, even offline." | `assets/listing.json` (description; Android; price 0) |

On-screen source lines: "rain affects satellite service: Viasat", "absorbed + scattered: ITU-R P.618", "sat TV 12.2–12.7 GHz: 47 CFR 25.202", "Bluetooth 2.400–2.4835 GHz: NIST", "loss per km: ITU-R P.838-3", "100 m: < 0.001 dB (ITU-R P.838-3)".

## Model notes (illustrative, not measurements)
- The street scene (satellite, cloud, house with a dish, two phones) is schematic and not to scale (footer: "Illustrative · distances not to scale").
- The lab panel's "inside 3 km of downpour (50 mm/h)" is a model box chosen to make the loss visible. No real path length through rain is claimed. The drawn wave amplitudes come from the computed 3 km losses (0.469 and 0.997).
- The two lab waves keep the true 5:1 wavelength ratio (0.5 vs 2.5 sheet units). Their absolute size is not to scale.
- Losses use circular polarisation (the average of H and V). Satellite TV commonly uses circular or linear polarisation; the "over 200×" claim holds for either.
- Raindrops are drawn as streaks. No drop size or drop count is claimed.
- The satellite beam's "fading" bar in the hook is a visual of fluctuating signal, not a measured value.

## Not claimed
- Nothing about which radio, band, range or propagation Meshline uses. The listing names no radio or band; it only says "Private nearby messaging that keeps moving, even when the internet does not." The footer says "generic principle, not a product feature".
- No claim that rain never matters at 2.4 GHz over long links, or that walls, bodies or wet foliage don't (those are separate losses; "rain alone").
- No claim about how often satellite TV drops out or for how long; no provider, dish size or location is named.
