# Sources and claim mapping: batch 2026-12-13-english-37, "Why a faraway AM station comes in after dark"

Checked 2026-12-13. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–38)
The request was "Why a radio signal can reach a street just around a corner through diffraction."

**This is a repeat.** It replaced the requested topic.
- **english-28** (row 30, "Why raising an antenna can bring a signal back") already taught diffraction at an edge: the first Fresnel zone, and an edge on the line costs about 6 dB.
- The same kind of request ("radio waves bend around a sharp edge") was already replaced once as a repeat of row 30, in **english-29** (row 31; replaced with Wi-Fi round-trip-time ranging). See `context/11-production-format.md`, the notes for batch english-29.
- Related angles also marked taken: obstruction, walls and distance (incl. body/pocket/lift blocking), multipath (16), hills and terrain shadows (35, never a core topic), collision/backoff, hopping (18), noise bandwidth (32), coding/FEC, squelch, interference (07, 18, 32, 38).

**Replacement (same genre, "how far a radio signal reaches", a different mechanism): sky-wave propagation, why AM reaches much farther at night.**
- A grep of all context, research and briefs for "ionos", "skywave", "sky wave", "AM station", "D layer" and "at night" finds no earlier episode on it.
- What is new: the ionosphere, the D layer absorbing by day and fading at night, a signal returning to Earth far beyond the ground wave, and a test anyone can do (scan the AM dial after dark).
- It keeps the requested shape: a signal reaching somewhere it "shouldn't" (beyond the horizon instead of around a corner), a clear mechanism, an animated proof and a useful payoff.

## Sources
| # | Source | File (sha256 prefix) | Used for |
|---|---|---|---|
| S1 | NOAA JetStream, "Learning Lesson: AM in the PM", https://www.noaa.gov/jetstream/learning-lesson-am-in-pm (fetched as noaa.gov/node/8424; US government work) | `noaa_8424.html` (`8fec3e195a4b`) | Ground wave by day; D layer absorbs AM; at night the D layer disappears and the signal bounces off the ionosphere back to Earth; many 100s of miles at night; listen after sunset |
| S2 | NOAA Space Weather Prediction Center, "Ionosphere", https://www.swpc.noaa.gov/phenomena/ionosphere (canonical www.spaceweather.gov/phenomena/ionosphere) | `swpc_iono.html` (`672a574629c1`) | The ionosphere is ionised by solar EUV and x-rays; D, E and F layers; it reflects radio waves; the night side has much less ionisation |
| S3 | 47 CFR 73.14 (eCFR), AM broadcast definitions | `ecfr73_14.html` (`8e040fb70aba`) | AM band 535–1705 kHz; nighttime = local sunset to sunrise; primary service = groundwave, secondary service = skywave |
| S4 | 47 CFR 73.182 (eCFR), AM engineering standards | `ecfr73_182.html` (`53663537ecc0`) | Supporting only: the rules protect stations' nighttime skywave service, i.e. skywave reception at night is a regulated, ordinary effect |

The FCC "AM stations at night" consumer page returned HTTP 403 to the proxy and was not used.

## Key quotes
- S1: "During the daytime, the distance the AM radio signal travels is the distance the ground wave travels, based upon the power of the transmitter. The signal also reaches the ionosphere. The D-Layer of the ionosphere plays an interesting role. While there are no radio signals reflected off this layer, it does absorb AM radio signals."
- S1: "At night, the D-Layer disappears, and the transmitted signal can then bounce off the ionosphere and return back to the Earth."
- S1: "Demonstrate that AM radio signals can travel many 100s of miles at night." (It suggests listening in the evening after sunset, or early morning before sunrise.)
- S2: the ionosphere lies "between 80 and about 600 km where Extreme UltraViolet (EUV) and x-ray solar radiation ionizes" the atmosphere, and "reflects and modifies radio waves used for communication and navigation"; it has "D, E, and F-layers"; the night side has "much less ionization than the day-side".
- S3: "AM broadcast band. The band of frequencies extending from 535 to 1705 kHz."; "Nighttime. The period of time between local sunset and local sunrise."; "Secondary service area. Means the service area of a broadcast station served by the skywave …"

## Claim map (narration → source)
| Line | Spoken | Source |
|---|---|---|
| l1 | "After dark, a faraway station plays. At noon, it's gone." | S1 (100s of miles at night; daytime range = ground wave) |
| l2 | "By day, AM signals mostly hug the ground." | S1 ("the distance the AM radio signal travels is the distance the ground wave travels") |
| l3 | "Signals heading up get absorbed low in the ionosphere, by the D layer." | S1 ("The signal also reaches the ionosphere … it does absorb AM radio signals"); S2 (D layer is the lowest layer) |
| l4 | "Without sunlight, that layer fades away at night." | S1 ("At night, the D-Layer disappears"); S2 (solar EUV/x-ray ionisation; night side much less ionised) |
| l5 | "Now signals bounce off the ionosphere, landing hundreds of miles away." | S1 ("bounce off the ionosphere and return back to the Earth"; "many 100s of miles at night"); S3 (skywave service) |
| l6 | "Try it: scan the AM dial after dark for faraway stations." | S1 (listening activity after sunset); S3 (AM band shown on the dial as 535–1705 kHz) |
| l7 | "Download Meshline for private nearby messages, even offline." | `assets/listing.json` (description; Android; price 0) |

On-screen readout source lines: "heard after dark: NOAA lesson", "D layer absorbs AM: NOAA lesson", "less ionization at night: NOAA SWPC", "skywave service: 47 CFR 73.14", "AM band 535–1705 kHz: 47 CFR 73.14".

## Model notes (illustrative, not measurements)
- Side view on a gently curved ground. Layer heights, the curvature, the station-to-listener distance and the ray angles are schematic, not to scale (footer: "Illustrative side view · not to scale").
- The D layer is drawn as one band that is present by day and fades through sunset. In reality it weakens over the evening rather than switching off, and some absorption can remain.
- The reflecting layer is labelled "ionosphere (higher layers)". The episode does not name the E or F layer as the reflector.
- "hundreds of miles" is the NOAA lesson's wording, not a computed range. Real reach depends on the frequency, power, season, solar activity and the station's licensed nighttime operation (some stations reduce power or sign off at sunset, S1).

## Not claimed
- Nothing about which radio, band, range or propagation Meshline uses. The listing names no radio or band; it only says "Private nearby messaging that keeps moving, even when the internet does not." The footer says "generic principle, not a product feature".
- No claim that every AM station is heard at night, or that FM, Wi-Fi or Bluetooth behave this way.
- No specific station, city or distance is named.
