# Sources and claim mapping: batch 2026-12-11-english-35, "How a gap between hills brings a radio call back"

Checked 2026-12-11. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–36)
The request was "Terrain shielding and how a gap between hills changes offline radio reception". A grep of all context, research and production notes for terrain, shielding, shadow, diffraction, valley, saddle, gap and hill finds hills only as a setting or a side point:
- **Batch 02** (row 02): one line, "Buildings, hills and interference can weaken the signal", before a repeater is introduced.
- **english-28** (row 30): raising an antenna so an edge clears the first Fresnel zone (knife-edge diffraction, height). english-29 replaced a diffraction request as a repeat of it.
- **english-32** (row 34): a ridge shadow as the setting for a repeater; its notes say diffraction was ignored and "avoid [the hilltop repeater] as a core next time".

**Not a repeat; kept.** No episode made terrain shielding its subject, and none showed a gap. This episode is about the horizontal geometry: a hill's radio shadow, the strip of direct signal through a gap, and moving **sideways** (not up, and with no repeater) to line the gap up. Height, Fresnel clearance and repeaters are left out on purpose.

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **Garmin Rino 120 Owner's Manual**, Appendix "What is FRS?", section "FRS Limitations", https://static.garmin.com/pumac/Rino120_OwnersManual.pdf | Primary (manufacturer manual, FRS/GMRS handheld radio) | fetched (sha256 `e6ce6098fa38…`) | "If you are operating in an urban environment or in varying terrain such as canyons or mountains, some features act as obstructions limiting the maximum reception range of your FRS radio. The UHF FRS frequencies are "line of sight," meaning that the signals do not follow the surface of the earth, but instead radiate in a straight line from the transmitting antenna. If there is an obstruction between the transmitting FRS radio and the receiving FRS radio, the signal will not be received." Also: "If the area between you and another FRS operator is free of obstructions, operation up to two miles can be achieved." |
| S2 | **NTIA Report 86-200, "Quantifying the Effects of Terrain for VHF and Higher Frequency Application"**, H.T. Dougherty and E.J. Dutton, US Department of Commerce, July 1986, https://its.ntia.gov/publications/download/86-200_ocr.pdf | Primary (US government technical report; OCR of a scan) | fetched (sha256 `a3bc64c22777…`) | "the terrain (land or sea) can introduce the propagation mechanisms of reflection, diffraction, attenuation, and scattering." / "For example, terrain can shield a system's terminal. That is, the likelihood of interference to or from another cochannel or adjacent-channel system can be substantially reduced by the diffraction losses caused by the intervening terrain. This can often be achieved by site selection and the positioning of the terminal's antenna." |
| S3 | **ATIS Telecom Glossary, "shadow loss"**, https://glossary.atis.org/glossary/shadow-loss/ | Primary (standards-body glossary) | fetched (sha256 `ae1d9ba9294a…`) | "1. The attenuation caused to a radio signal by obstructions in the propagation path." |

Searched and not used: ITU-R P.1406, P.1812 and P.2001 (no plain statement on gaps), an NBS ridge-diffraction report and hobby/vendor pages. No primary source describing a specific mountain gap was found, so the gap claim is derived from S1–S3 (below).

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "Behind these hills your radio goes quiet. Step sideways and your friend is back." / cover "FIND THE / GAP"; you in the hatched shadow with a coral × on the speaker ("quiet"); you slide into the lit strip, the speaker plays ("friend ✓") | S1, S2, derived | S1: an obstruction between the radios means "the signal will not be received". S2: the hill's effect is a loss; reception can change with "the positioning of the terminal's antenna". Sideways is enough when it puts the gap on the straight line (claim 4). |
| 2 | "Their signal travels in straight lines, so a hill casts a shadow." / straight rays from the friend's antenna; rays that meet a hill stop (coral dot); the rays that pass through the gap carry on; hatched "radio shadow" behind each hill | S1, S3 | "radiate in a straight line from the transmitting antenna"; shadow loss is "attenuation caused … by obstructions in the propagation path". |
| 3 | "That's terrain shielding: the hill blocks the direct path." / the direct line from the friend's antenna to yours meets the hill ("direct path blocked", ×); hill outlined coral; tag "terrain shielding"; readout "terrain shielding: NTIA Report 86-200" | S2, S1 | "terrain can shield a system's terminal … by the diffraction losses caused by the intervening terrain". |
| 4 | "But a gap between two hills lets a strip of signal through." / gap bracket between the two hill edges; a strip fills between the two straight lines that graze those edges ("strip of signal"); readout "shadow loss = obstruction in the path: ATIS" | Derived from S1 + S3 | Inside the strip the straight line to the friend passes through the gap, so there is no obstruction in the path (S1) and no shadow loss from the hills (S3). The strip widens with distance because the lines spread from one antenna. |
| 5 | "Inside the strip, you hear your friend. Step out, and they're gone." / you walk into the strip ("heard ✓"; readout "in line with the gap", "heard ✓ (direct path)"), then out to the right, where the line meets the other hill ("gone"; "not heard: path blocked") | S1, derived | Same rule as claims 1–4; checked numerically for every drawn position (`clearAt` in `src/gap.mjs`). |
| 6 | "So when hills block you, move until the gap lines up with your friend." / from behind the right hill you move left; the direct line turns from blocked (×) to clear through the gap ("gap lined up ✓", "heard ✓") | S2, S1 | "site selection and the positioning of the terminal's antenna" changes terrain effects; a clear straight path is needed (S1). |
| 7 | Readout header: "straight lines: Garmin FRS guide" (to 9.9 s), "terrain shielding: NTIA Report 86-200" (to 13.6 s), "shadow loss = obstruction in the path: ATIS" | S1, S2, S3 | Attribution only. |
| 8 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- **Straight-line geometry only.** Shadows and the strip are drawn by casting straight lines from the friend's antenna past the hill outlines. Real shadow edges are soft: diffraction over and around the edges (S2) and reflections can still bring a weaker signal into the shadow, so "quiet" is a simplification of "much weaker, may not be received" (S1). The strip's edges are drawn with a soft glow for that reason.
- **Top-down map, not to scale.** The hills, gap width, distances and how far "sideways" is are illustrative. In real terrain the strip may be many metres to kilometres wide depending on distances; the episode gives no numbers.
- **The ripples** from the friend's radio are drawn only where a straight path exists; their spacing and speed are for the eye, not a real wavelength.
- **A narrow gap** can still cost signal (clearance; see english-28). The episode does not claim that every gap gives full strength.

## Not claimed
- That Meshline uses FRS, GMRS, any radio band, or any range. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Any distance, dB value or walking distance.
- That a shadow always means zero signal, or that moving sideways always works (the gap must line up between you and the other radio).
