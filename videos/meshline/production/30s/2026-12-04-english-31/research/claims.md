# Sources and claim mapping: batch 2026-12-04-english-31, "How a train underground gets radio from a leaky cable"

Checked 2026-12-04. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files.

## History check (actual delivered topics 01–32)
- **Never covered:** leaky feeder / radiating cable, tunnel or underground radio. A grep for "leaky", "feeder" and "tunnel" across `context/` and every earlier `research/` folder found nothing.
- **Nearest earlier topics, each a different mechanism:**
  - english-28: Fresnel zone, raising an antenna.
  - english-29: Wi-Fi RTT timing.
  - english-30: noise bandwidth.
- **Decision:** the requested topic is kept, with the requested cover ("THE CABLE IS AN ANTENNA").
- **Example choice:** the brief says "underground train". London Underground pages (TfL, Science Museum, Boldyn) were checked first; they were either refused (HTTP 403) or did not describe a leaky feeder. So the episode uses the primary-sourced example instead: rail haulage in US underground mines (US Bureau of Mines, 1980). No metro or operator is named or implied.

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **RFS RADIAFLEX® RLK114-50CPR datasheet** (rev E, 22 Jul 2026), https://www.rfsworld.com/pim/product/pdf/RLK114-50CPR | Primary (manufacturer datasheet) | fetched (sha256 `dcdb6405…`) | See S1 quotes below the table. |
| S2 | **US Bureau of Mines, "An Evaluation of Leaky Feeder Communication in Underground Mines"** (Updyke, Muhler, Turnage; Contract J0199048; June 1980), https://stacks.cdc.gov/view/cdc/9044/cdc_9044_DS1.pdf | Primary (government research report) | fetched (sha256 `9912e8bb…`) | See S2 quotes below the table. |
| S3 | **Recommendation ITU-R M.1075 (1994), "Leaky feeder systems in the land mobile services"**, https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.1075-0-199409-W!!PDF-E.pdf | Primary (ITU-R; since withdrawn, used only for general principle) | fetched (sha256 `fdeb28e3…`) | See S3 quotes below the table. |
| S4 | NIOSH, Jacksha et al., SME preprint 18-030 (2018), "Data transport over leaky feeder systems using Internet-Protocol-enabled land mobile radios", https://stacks.cdc.gov/view/cdc/227654/cdc_227654_DS1.pdf | Primary (NIOSH research) | fetched (sha256 `20895f19…`) | Background only: leaky feeder systems remain in use underground ("leaky feeder communication systems may be the only available means…"). Not quoted on screen. |

**S1 quotes (RFS datasheet):**
- "RADIAFLEX® functions as a distributed antenna to provide communications in tunnels, mines and large building complexes"
- "Slots in the copper outer conductor allow a controlled portion of the internal RF energy to be radiated into the surrounding environment. Conversely, a signal transmitted near the cable will couple into the slots and be carried along the cable length."
- Construction:
  - inner conductor "Corrugated Copper Tube";
  - cellular polyethylene foam dielectric;
  - outer conductor "Overlapping Copper Strip";
  - "Groups of vertical slots at short intervals";
  - halogen-free polyolefin jacket.
- Longitudinal loss: 3.83 dB/100 m at 800 MHz.
- "performance in building or tunnel environments may deviate from figures based on free space method."

**S2 quotes (Bureau of Mines, 1980):**
- "As a general principal, radio waves do not propagate well through underground tunnels and mines at frequencies ordinarily used for communications"
- "attenuation expressed in decibels (dB) varies linearly with distance. Measurements also show very large losses associated with corners, bends"
- Table 2.1 (415 MHz, vertical): straight line 908 ft; one bend 369 ft.
- "the cable is intentionally designed or chosen to 'leak' radio frequency fields all along its length… Conversely, the leaky feeder cable can pick up radio transmissions from mobile units… In effect, the leaky feeder cable acts as a very long antenna system"
- "a series of closely spaced slots has been cut into the sheath along one side of the cable"
- "The most common use of two-way radio communications underground utilizing a leaky feeder cable has been for the direction of traffic on railway systems. Use of the leaky feeder system allows continuous communications between rail vehicles and a dispatcher."
- Example: a Rocky Mountain mine with "15 miles of railroad, most of which runs underground", using a 150 MHz leaky feeder for locomotive haulage.

**S3 quotes (ITU-R M.1075):**
- "conventional methods of propagation are inadequate in an underground or confined environment"
- Used "in confined spaces, such as tunnels, mines".
- "Line amplifiers or repeaters can be inserted at frequent intervals to compensate for line losses in the leaky feeder".

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "How does a train underground get radio? The cable is the antenna." / cover "THE CABLE IS AN ANTENNA" | S2, S1 | S2: "acts as a very long antenna system", and railway traffic was the most common use. S1: "functions as a distributed antenna… in tunnels, mines". |
| 2 | "Radio fades fast in tunnels, and bends make it worse." / graph "no cable", "bend", "fades fast" | S2, S3 | S2: radio does not propagate well underground; dB loss grows linearly with distance; very large losses at bends (908 ft straight vs 369 ft after one bend). The graph is labelled "illustrative" and is a sketch, not S2's data. |
| 3 | "So tunnels run a cable with slots in its metal shield." / cutaway: copper core, foam, metal shield, jacket, "slots" | S1, S2 | The layers follow S1's construction: corrugated copper tube, PE foam, slotted copper outer conductor, jacket. "metal shield" is a plain-English name for the outer conductor. Footnote on screen: "radiating cable, after a maker's datasheet". S2 notes that other leaky designs exist (e.g. loose braid); the slotted type is shown as one example. |
| 4 | "Signal leaks out all along it, and replies leak back in." / arcs out of the slot groups; reply envelopes run back along the cable | S1, S2 | S1: "radiated into the surrounding environment… a signal transmitted near the cable will couple into the slots". S2: "leak… all along its length… can pick up radio transmissions from mobile units". |
| 5 | "In US mines, leaky cables kept underground trains talking to dispatchers." / tags "US mine railway (1980 study)", "← dispatcher" | S2 | Direction of railway traffic was the most common use; the system allows "continuous communications between rail vehicles and a dispatcher". Example: a Rocky Mountain mine with 15 miles of mostly underground railroad. Past tense, as in the 1980 report. |
| 6 | "One long cable becomes an antenna that follows the train." / tag "the cable is the antenna" | S2, S1 | "a very long antenna system" (S2); "distributed antenna" (S1). "Follows the train" means the cable runs the whole route, so the antenna is beside the train wherever it is. |
| 7 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- **Graph:**
  - The coral "no cable" line falls linearly, then drops at a bend.
  - The blue "leaky cable" line stays high with a small ripple.
  - Both are drawn shapes, not data.
  - In practice the cable itself loses signal along its length (S1: about 3.8 dB/100 m at 800 MHz), and amplifiers are added at intervals to make up for it (S3). The sketch idealises this, and is labelled "illustrative" throughout.
- **Animation:** the train, tunnel, rock, arcs and envelopes are illustrative, and not to scale.

## Not claimed
- That Meshline uses leaky feeders, cables, or any particular radio, frequency or range. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Anything about a named metro, operator or city system. The London Underground was not used, because no primary source could be read (403).
- Any absolute range, loss or coverage figure on screen.
