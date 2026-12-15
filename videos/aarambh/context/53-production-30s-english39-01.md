# 53 — English-39 30 s #01: Maria Telkes and the Dover Sun House (cover "SUNSHINE / AT NIGHT?") (twentieth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch folder:** `videos/aarambh/production/30s/2026-12-15-english-39/`
- **Final file:** `aarambh-30s-english39-01.mp4`
- **Thumbnail:** `aarambh-30s-english39-01-thumbnail.png` (= frame 0)
- **Hashes:** `qa/sha256.txt`

Facts, creative decisions and verification results are kept in separate sections below.

## The brief (persisted so future iterations can follow it)
"Batch 39 • 2026-12-15-english-39 • aarambh. Produce one fresh 30-second English app video. Maria Telkes and the Dover Sun House that stored solar heat in salt. Use cleared portraiture and distinct VOX scrapbook pages. Check actual prior deliveries and substitute a verified fresh same-genre angle if needed. Preserve approved format and feedback. Compare two truthful thumbnails at 160 px and use the stronger as frame zero. Strong focal point, little text, immediate hook, animated proof, payoff and relevant app CTA. English voiceover and upper safe-area English captions only. Original or licensed music below narration. Render exactly 30.000s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the finished MP4 and first-frame thumbnail on cumbersomeamir/animations branch claude-video/aarambh, keeping prior deliveries. MP4: videos/aarambh/production/30s/2026-12-15-english-39/aarambh-30s-english39-01.mp4. Finish render and report commit and QA."

## Pre-flight (2026-12-15)
- No work was in progress. Batch 38 was complete and pushed (`3a9577a`; record 52), and no batch-39 folder existed (`test ! -e`).
- 56 GB of disk was free, and the environment had survived (the CTA take's md5 `611764a9c0d221296c83fac17f219cd4` was unchanged).

## Topic check (kept)
- No delivered episode covers Telkes, solar heating, Glauber's salt, heat storage or the Sun House (grep over the context and the batch folders' text and JSON, episodes 01–40), so the briefed topic was kept.
- It is the same genre as recent episodes: an overlooked inventor, a practical energy idea, her own patents, a cleared portrait, and an NIHF page.

## Verification (what is documented)
- **National Inventors Hall of Fame, "Maria Telkes"** (https://www.invent.org/inductees/maria-telkes):
  - Inducted 2012. Born Dec. 12, 1900; died Dec. 2, 1995.
  - "At MIT, she worked on the Dover Sun House, which employed a method using sodium sulphates to store energy from the sun."
  - Her NIHF patent is "Solar Thermal Storage Systems", U.S. 3,986,969.
- **PBS American Experience, "Capturing the Sun Queen"** and **"The Marvelously Inventive Life of Mária Telkes"**:
  - Glauber's salt "remains solid until it reaches 90 degrees Fahrenheit, at which point it liquifies"; "when the salt recrystallizes, it releases the stored heat".
  - Salt in drums inside the home's walls; fans blew the heated air through the house via ducts. The house was two-bedroom and wedge-shaped, with a second storey of 18 south-facing windows backed by black-painted panels.
  - "Christmas Eve 1948, the home's new inhabitants moved into what came to be known as the Dover Sun House."
  - "for two and a half New England winters, silently and successfully kept its occupants warm". Then the salt "stratified permanently into solid and liquid components, requiring the bins to be replaced", "corrosive, and began to leak from its metal containers".
  - The house was a collaboration with architect Eleanor Raymond and patron Amelia Peabody.
- **USPTO, "A solar life"** (https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life):
  - Glauber's salt (sodium sulfate) as the heating element; Raymond and Peabody; built on Peabody's estate in Dover, Massachusetts; the Nemethy family lived there.
  - The salt "corroded their containers until they leaked irreparably"; by 1954 the experiment "ultimately proved unsuccessful".
  - She received "more than 20 patents". The 1956 portrait is credited to the Library of Congress.
- **Lemelson-MIT** (https://lemelson.mit.edu/resources/maria-telkes): she designed the heating system for the Dover house (built 1948, designed by Raymond, sponsored by Peabody). Energy was stored chemically by the crystallization of a sodium sulfate solution, and fans distributed the heat.
- **U.S. 2,595,905**, M. Telkes, "Radiant Energy Heat Transfer Device" (application Aug. 29, 1946; patented May 6, 1952). Column 2 reads: "found that the substance known as Glauber's salt, the deca-hydrate of sodium sulfate, is particularly suited for use in the heating of houses; it has a melting point of 90° F., and a relatively high heat of fusion of 103 B. t. u. per pound."
- **U.S. 2,677,664**, M. Telkes, "Composition of Matter for the Storage of Heat" (filed Feb. 19, 1951; patented May 4, 1954):
  - Fig. 1 is a heat-storage bin of containers.
  - Figs. 2–3 are containers of Na₂SO₄ + H₂O + borax; borax prevents undercooling.
- **Wikipedia (secondary, not cited in the caption):** day and night air paths, and the 1954 replacement by oil heat. It is consistent with the sources above.

## Licences and image choices
- **Portrait:** Commons "Maria Telkes NYWTS.jpg": "Dr. Maria Telkes half-length portrait, facing front", 4 September 1956; New York World-Telegram & Sun staff photographer; LOC P&P NYWT&S collection, cph.3c13268.
  - "No known restrictions": a work for hire by a staff photographer made before 1968, donated to LOC.
  - loc.gov and hdl.loc.gov returned 403 to the automated request. This was not worked around; the licence statement was read on the Commons file page.
  - The Commons upload server returned HTTP 429 twice. After a 90 s wait, the 960 px standard thumbnail was fetched (200).
  - It is cropped inside the print.
- **Patents:** USPTO scans as served by Google Patents. They are U.S. patents and public domain.
  - The 2,595,905 quote strip had ink fragments of the line above, the line below and the next column blanked by connected-component analysis (`tools/cutouts.py`).
- **Not used:** LIFE photos of the house by Ralph Morse (not public domain); a Commons category for the house (404).

## Thumbnail art direction (two candidates, phone-grid comparison)
- A "SUNSHINE / AT NIGHT?": a glass jar of salt crystals glowing with stored light on moonlit snow under a crescent moon.
- B "STORED / SUNSHINE": her 1956 portrait print beside the jar, on green.
- Compared at 160 px beside ep38, ep37, ep36 and ep35 (`qa/thumbnail_phone_grid.png`):
  - A's first render put the cream headline on white snow. The snow was darkened under the headline and the crystals redrawn as prisms; A's subject region then measured mean 91.7, sd 71.2.
  - B measured mean 114.7, sd 65.2, and repeats ep38's layout.
  - A was chosen. Details are in `qa/thumbnail_candidates.txt`.
- The jar is a metaphor. A match cut at 2.3 s turns it into the container drawn in her 1951 patent.

## First frame (rule)
- Frame 0 is the finished candidate-A composition: no caption, no fade. Frame 0 differs from the thumbnail only by H.264 encoding; see QA.
- Audio starts at 0.00 s (wind, glass shimmer, bell). Narration is placed at 0.05 s.

## Story structure
| time (s) | narration | picture | transition in |
|---|---|---|---|
| 0.00–2.33 | How do you heat a house with sunshine at night? | the jar glows on night snow, a slow push-in; the headline gives way to the caption | — (frame 0) |
| 2.73–3.92 | Store it in salt. | her 1951 drawing sheet, starting tight on the Fig. 3 container and pulling back; "STORAGE OF HEAT" highlighted; ring on Fig. 3; GLAUBER'S SALT | match cut, jar → container (2.33–2.73) |
| 4.28–9.15 | In 1948, Maria Telkes heated a Massachusetts house this way. | her 1956 portrait with a light sweep; pill slot 1948 → DOVER, MASSACHUSETTS | slide (3.92–4.28) |
| 9.63–16.40 | Sunlit panels heated air, and fans blew it past drums of Glauber's salt. The salt melted, soaking up heat. | the house in section by day: sunlight on the collector, air dots round the duct loop, fans; ring on the bin of six drums; GLAUBER'S SALT; zoom into the bin; the crystals melt into a warm liquid; her 1946 patent text with "Glauber's salt", "melting point of 90° F." and "heating of houses" highlighted | sun-ray reveal (9.15–9.63) |
| 16.98–20.00 | At night, it crystallized again, giving the heat back. | the same section at night with the family in the rooms; the liquid recrystallizes; warm air flows from the bin into both rooms | in-scene sunset, the camera pulls out (16.40–16.98) |
| 20.48–23.00 | It warmed a family for two and a half winters. | the south front in snow at night, 18 dark upper panels, lit windows with the family; three winter badges fill (the third half) | snow white-out (20.00–20.48) |
| 23.40–26.65 | Lesson: save what's plentiful for when it's scarce. | her portrait; the jar between a sun and a moon fills from the sun, then glows out toward the moon | page turn (23.00–23.40) |
| 27.05–30.00 | Download Aarambh to support livelihood tools. | CTA card | slide (26.65–27.05) |

## Final script (English; 73 words)
- S1 0.05 "How do you heat a house with sunshine at night?"
- S2 2.75 "Store it in salt."
- S3 4.30 "In 1948, Maria Telkes heated a Massachusetts house this way." (TTS "nineteen forty-eight", "Telkesh", the Hungarian pronunciation)
- S4 9.65 "Sunlit panels heated air, and fans blew it past drums of Glauber's salt." (phoneme override ɡlˈɔːbɚz → ɡlˈaʊbɚz)
- S5 14.50 "The salt melted, soaking up heat."
- S6 17.00 "At night, it crystallized again, giving the heat back."
- S7 20.50 "It warmed a family for two and a half winters."
- S8 23.40 "Lesson: save what's plentiful for when it's scarce."
- S9 27.05 "Download Aarambh to support livelihood tools." (the approved CTA take, byte-identical)

## Sources (accessed 2026-12-15)
- https://www.invent.org/inductees/maria-telkes
- https://www.pbs.org/wgbh/americanexperience/features/sun-queen-capturing-the-sun-queen
- https://www.pbs.org/wgbh/americanexperience/features/sun-queen-marvelously-inventive-life-maria-telkes
- https://www.uspto.gov/learning-and-resources/journeys-innovation/historical-stories/solar-life
- https://lemelson.mit.edu/resources/maria-telkes
- https://patents.google.com/patent/US2595905A/en and https://patents.google.com/patent/US2677664A/en (with their USPTO scan PDFs)
- https://commons.wikimedia.org/wiki/File:Maria_Telkes_NYWTS.jpg

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - the house was in Massachusetts (Dover) and occupied from 1948;
  - sunlit collector panels heated air;
  - fans moved the air past containers (drums) of Glauber's salt;
  - the salt melts near 90 °F, storing heat, and recrystallizes, releasing it;
  - she designed the heating system;
  - it kept its occupants (a family) warm for two and a half winters.
- **Interpretive:**
  - "How do you heat a house with sunshine at night?" (the hook);
  - "Maria Telkes heated a Massachusetts house this way" (her system did; the house was Raymond's design and Peabody's funding, credited in the caption note);
  - "Lesson: save what's plentiful for when it's scarce" (the episode's takeaway).
- **Illustrative:**
  - the jar (a metaphor);
  - the house section (simplified, not the plans: six drums stand for the bins in the walls);
  - the winter front (18 panels after PBS);
  - the badges, sky, snow and lesson panel.
- **Left out:**
  - "first solar-heated house" (contested);
  - the later failure in the narration (in the caption note instead, so the video makes no claim of lasting success);
  - the 1975 NIHF patent.

## Style (rule `25` with both addenda; the approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Scenes:** one idea per scene, with at most one short label per scene (fixed pill slots with changing text).
- **Prints and pages:** the real portrait and patent pages appear as taped prints on distinct pages: night-snow cover, lab-grey patent page, cream portrait page, sky-and-snow house section (day → night), night winter front, lesson page, green CTA.
- **Transitions:** six distinct ones: match cut, slide, sun-ray reveal, in-scene sunset, snow white-out, page turn (plus the CTA slide).
- **Captions:** Inter 800 at 54 px, on plates at y 300–460; 13 groups.
- **Music and SFX:** original procedural pads with sparse plucks, ducked under speech. Each SFX matches a drawn event; times come from `src/cues.json`.

## QA (final export)
- **ffprobe and decode:**
  - Video: H.264 High yuv420p, 1080x1920, 30/1, 900 frames, 30.000000 s.
  - Audio: AAC LC, 48 kHz stereo, 30.000000 s.
  - All 900 frames decoded; a full decode with `-xerror` gave no errors.
- **Loudness:** −15.1 LUFS, true peak −2.1 dBTP, LRA 2.0 LU. Peak −2.13 dB, flat factor 0 (no clipping).
- **First frame:** frame 0 differs from the thumbnail by 1.47/255 (H.264 only). Mean luminance is 60.1/255 (a night scene, no fade). The first audio window above −34 dBFS is at 0.09 s.
- **ASR:**
  - small.en without a prompt is word for word apart from "R.U.M.B" for Aarambh. It writes the name as spoken, "Telkesh".
  - small.en with a name prompt is word for word, with no prompt echo (`qa/asr_small_crosscheck.txt`).
  - tiny.en (`qa/asr_final.txt`) also gives "Stored in salt" for "Store it in salt" and "scares" for "scarce" under the music bed, plus "RM". small.en hears both correctly.
- **Sync table (`qa/sync.txt`):** 30 events.
  - Word-tied cues lead their words by 0.05–0.15 s in the narration pass.
  - Transitions end at the placed sentence starts.
- **Caption bounds (`qa/caption_bounds.txt`):** 13 groups; widest line 664 px; plate 724 px, at x 138–862 and y 300–460; padding ≥ 30 px.
- **Stills and contact sheets:** reviewed (`qa/contact_representative.jpg`, `qa/contact_transitions.jpg`). Fixes before the final render:
  - The cover's cream headline sat on white snow; the snow is now moonlit blue and darkens under the text.
  - The crystals read as bow-ties; they were redrawn as prisms.
  - The patent sheet was enlarged (w 640 → 700).
  - A set sun's rays showed above the night ground; the sun now fades fully and sets lower.
  - The patent label was invisible on the snow; it is now drawn in dark ink.
  - The lesson panel was enlarged.
- **Fix after the first full render:** the lesson caption "plentiful for when it's scarce." was 782 px wide, leaving the plate under 30 px of padding. It was split into two groups ("Lesson: save / what's plentiful", then "for when it's scarce."), and the video was re-rendered. Audio cues were unchanged (identical `src/cues.json`).

## Remaining limits
- No human listening (ASR checks only); the "Telkesh" pronunciation in particular is unchecked by ear.
- The house section and winter front are illustrations after published descriptions, not the actual plans or photographs.
- Network: loc.gov returned 403 and was not worked around (the licence was read on Commons). Commons returned HTTP 429; only a standard thumbnail size was fetched, after a wait.
