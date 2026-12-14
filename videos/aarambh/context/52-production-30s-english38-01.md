# 52 — English-38 30 s #01: Elijah McCoy and his 1872 lubricator (cover "OIL WHILE / IT RUNS") (nineteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch folder:** `videos/aarambh/production/30s/2026-12-14-english-38/`
- **Final file:** `aarambh-30s-english38-01.mp4`
- **Thumbnail:** `aarambh-30s-english38-01-thumbnail.png` (= frame 0)
- **Hashes:** `qa/sha256.txt`

Facts, creative decisions and verification results are kept in separate sections below.

## The brief (persisted so future iterations can follow it)
"Batch 38 • 2026-12-14-english-38 • aarambh. Produce one fresh 30-second English app video. Garrett Morgan and his three-position traffic signal. Use cleared portraiture and distinct VOX scrapbook pages. Check delivered topic history and substitute a verified new same-genre subject if this repeats. Keep the approved app format and feedback. Compare two truthful 160 px thumbnail concepts and use the strongest as frame zero. One striking focal point, sparse large text, immediate hook, animated proof, payoff and short relevant CTA. English narration and upper safe-area English captions only. Use original or licensed music below speech. Render exactly 30.000s at 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the MP4 and first-frame thumbnail to cumbersomeamir/animations branch claude-video/aarambh without overwriting prior work. MP4: videos/aarambh/production/30s/2026-12-14-english-38/aarambh-30s-english38-01.mp4. Complete the render and report the commit and QA."

## Pre-flight (2026-12-14)
- No work was in progress. Batch 37 was complete and pushed (`5c5c02b`; record 51), and no batch-38 folder existed (`test ! -e`).
- 56 GB of disk was free, and the environment had survived (the CTA take's md5 `611764a9c0d221296c83fac17f219cd4` was unchanged).

## Topic check (repeat → replaced)
- Garrett Morgan's traffic signal is episode 09 (english-07, record `20`). It was suggested again once before and replaced (episode 13, Sundback, record `24`), so this is the third suggestion and is replaced again.
- **Replacement: Elijah McCoy, U.S. Patent 129,843 (July 23, 1872), "Improvement in Lubricators for Steam-Engines".** It is the same genre as the brief: an overlooked Black inventor, an improvement to a transport machine, a patent with drawings, a public-domain portrait, and an NIHF page.
  - It is new: there is no McCoy, lubricator, oil-cup or locomotive episode (grep over the context, episodes 01–39).
- **Rejected:**
  - Granville Woods: the NIHF page returned 404, and telegraphy overlaps episode 10 (Morse).
  - Percy Shaw (cat's eyes): no Commons portrait was found.
  - The USDOT history page on Morgan returned 403. It was not worked around (and it was not needed after the replacement).

## Verification (what is documented)
- **National Inventors Hall of Fame, "Elijah McCoy"** (https://www.invent.org/inductees/elijah-mccoy):
  - Inducted 2001. Born May 2, 1844, Colchester, Ontario; died Oct. 10, 1929.
  - "Previously, engines had to be stopped before necessary lubrication could be applied. McCoy's invention made it possible to lubricate engines while they ran."
  - Sent "to school in Edinburgh, Scotland, at age 15 to study mechanical engineering … the title of 'master mechanic and engineer'". Back in the U.S., "widespread discrimination prevented him from finding work as a mechanical engineer". He worked "for the Michigan Central Railroad as a fireman"; his duties "included shoveling coal into the train's furnace and lubricating the engine's moving parts".
  - "the trains needed to be stopped and started". His first patent was in 1872 (the "oil-drip cup"). He held "more than 50 U.S. patents".
  - "Historians believe … engineers began asking for 'the real McCoy'". This is hedged, so it is left out of the video.
- **U.S. Patent 129,843** (Google Patents US129843A, with the USPTO scan PDF):
  - Patented July 23, 1872; Elijah McCoy, Ypsilanti, Michigan; assignor to himself and S. C. Hamlin.
  - Title: "Improvement in Lubricators for Steam-Engines".
  - Parts: A oil cup, B cover, C stem, D tube, E thumb-screw (regulates the flow), G faucet, a rod, b valve, d piston, e spring.
  - "When the steam presses upon the piston the valve rises and allows the oil or other lubricating material used to pass out." The spring forces the rod down and closes the valve when the steam pressure is off.

## Licences and image choices
- **Portrait:** Commons "Elijah McCoy c1895.jpg". The Commons page describes it as a scan from The Henry Ford (accession 96.0.32.48), from a cabinet card in the Burton Historical Collection, Detroit Public Library (bh009592); photographer unknown; 1904 cabinet card from Sexton & Maxwell (St. Louis).
  - It is public domain in the US (published before 1931).
  - The 1280 px thumbnail was fetched after the Commons API returned HTTP 429 (waited, retried once).
  - It is cropped inside the print; the archive's handwriting is left out.
- **Patent:** pages 1 (header and drawing) and 2 (the steam sentence) of the USPTO scan are U.S. patents, public domain.
  - On the page-2 strip, ink fragments of the lines above and below were blanked by connected-component analysis (`tools/cutouts.py`).
- **Not used:**
  - the "retouched" Commons variant (the unretouched scan is preferred);
  - a second 1890s portrait (weaker scan).

## Thumbnail art direction (two candidates, phone-grid comparison)
- A "STOPPED / TO OIL?": a stopped 4-4-0 locomotive (original illustration), oil can at its running gear.
- B "OIL WHILE / IT RUNS": his cup in section (after his drawing), glowing and dripping, with steam in the chest, beside his portrait print.
- Compared at 160 px beside ep37, ep36, ep35, ep34 (`qa/thumbnail_phone_grid.png`):
  - A was revised three times (larger can, shorter spout, silhouetted engine) and stayed murky: subject-region mean 52.3, sd 48.7.
  - B: mean 88.9, sd 46.6, with one lit gold object.
  - B was chosen. Details are in `qa/thumbnail_candidates.txt`.
- A's art became the problem shot, reached by an oil-drop match cut.

## First frame (rule)
- Frame 0 is the finished candidate-B composition: no caption, no fade (mean luminance 64.3/255). Frame 0 differs from the thumbnail by 1.50/255 (H.264 only).
- Audio starts at 0.00 s (steam hiss, bell, drips). Narration is placed at 0.05 s; the first window above −34 dBFS is at 0.08 s.

## Story structure
| time (s) | narration | picture | transition in |
|---|---|---|---|
| 0.00–1.89 | Why did steam trains keep stopping? | cover animates: steam puffs in the chest, oil drips from his cup | — (frame 0) |
| 2.23–3.20 | To be oiled. | the stopped engine, an oil can dripping on the crank pin; STOPPED; camera pulls back to the whole engine | oil-drop match cut (1.89–2.23) |
| 3.58–6.74 | Elijah McCoy trained as an engineer in Scotland, | his portrait develops; TRAINED ENGINEER | steam-cloud wipe (3.20–3.58) |
| 7.06–11.55 | but discrimination kept him a railroad fireman, oiling engines. | the firebox, the shovel tipping coal; ENGINEER → struck through → FIREMAN; an oil can drips | slide (6.74–7.06) |
| 11.85–14.95 | His 1872 patent improved the oil cup. | U.S. 129,843 page 1; "Patented July 23, 1872." and "Improvement" highlighted; camera onto the cup | page turn (11.55–11.85) |
| 15.43–21.09 | Steam pushes a piston, the valve lifts, and oil flows. No steam? A spring shuts it. | the cut-away with his letters: steam fills the chest, the piston rises, the valve opens, oil flows; his page-2 sentence highlighted phrase by phrase; steam dies, the spring shuts the valve; SPRING SHUTS IT | dive into the cup (14.95–15.43) |
| 21.43–23.41 | Engines could be oiled while they ran. | the engine running at dusk, wheels turning, ring on its oil cup; OILED WHILE RUNNING | whoosh (21.09–21.43) |
| 23.73–26.65 | Lesson: automate the chore that stops the work. | his portrait; a MANUAL / AUTO switch flips to AUTO | slide (23.41–23.73) |
| 27.05–30.00 | Download Aarambh to support livelihood tools. | CTA card | slide (26.65–27.05) |

## Final script (English; 70 words)
- S1 0.05 "Why did steam trains keep stopping?"
- S2 2.25 "To be oiled."
- S3 3.60 "Elijah McCoy trained as an engineer in Scotland, but discrimination kept him a railroad fireman, oiling engines."
- S4 11.85 "His 1872 patent improved the oil cup." (TTS "eighteen seventy-two")
- S5 15.45 "Steam pushes a piston, the valve lifts, and oil flows."
- S6 19.10 "No steam? A spring shuts it."
- S7 21.45 "Engines could be oiled while they ran."
- S8 23.75 "Lesson: automate the chore that stops the work."
- S9 27.05 "Download Aarambh to support livelihood tools." (the approved CTA take, byte-identical)

## Sources (accessed 2026-12-14)
- https://www.invent.org/inductees/elijah-mccoy
- https://patents.google.com/patent/US129843A/en (and its USPTO scan PDF on patentimages.storage.googleapis.com)
- https://commons.wikimedia.org/wiki/File:Elijah_McCoy_c1895.jpg

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - trains/engines had to be stopped to be oiled;
  - trained in mechanical engineering in Edinburgh, Scotland;
  - discrimination kept him from engineering work, so he became a fireman whose duties included lubricating;
  - the 1872 patent, titled an "Improvement" in lubricators;
  - the steam/piston/valve/oil mechanism and the closing spring (the patent's text);
  - lubricating engines while they ran (NIHF).
- **Interpretive:**
  - "Why did steam trains keep stopping?" (one reason among others; NIHF's framing);
  - "Lesson: automate the chore that stops the work" (the episode's takeaway).
- **Illustrative:**
  - the locomotive (a generic 4-4-0, not the Michigan Central's engines);
  - the cut-away (after his Fig. 1, simplified);
  - steam clouds, oil drops, firebox and shovel, dusk scene, the switch.
- **Left out:** "the real McCoy" (hedged by NIHF); "invented the lubricator" (the patent's own word is "Improvement").

## Style (rule `25` with both addenda; the approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Scenes:** one idea per scene, with at most one short label per scene (the fireman scene reuses a single pill slot).
- **Prints and pages:** the real portrait and patent pages appear as taped prints, on distinct pages: dark green cover, dusk-brown engine, cream portrait page, dark firebox cab, lab-grey patent page, green cut-away, dusk landscape, lesson page.
- **Transitions:** seven distinct ones: oil-drop match cut, steam-cloud wipe, slide, page turn, dive, whoosh, slide (plus the CTA slide).
- **Captions:** Inter 800 at 54 px, on plates at y 300–460 and x 120–880; 12 groups.
- **Music and SFX:** original procedural pads with sparse plucks, ducked under speech. Each SFX matches a drawn event; times come from `src/cues.json`, and the coal and drip sounds follow the drawn loops.

## QA (final export)
- **ffprobe and decode:**
  - Video: H.264 High yuv420p, 1080x1920, 30/1, 900 frames, 30.000000 s.
  - Audio: AAC LC, 48 kHz stereo, 30.000000 s.
  - All 900 frames decoded; a full decode with `-xerror` gave no errors.
- **Loudness:** −15.0 LUFS, true peak −2.0 dBTP, LRA 2.5 LU. Peak −2.01 dB, flat factor 0 (no clipping).
- **ASR:**
  - tiny.en is word for word apart from "RM" for Aarambh.
  - small.en without a prompt is word for word apart from "R.U.M.B". With a name prompt it is word for word, with no prompt echo (`qa/asr_small_crosscheck.txt`).
  - "Elijah McCoy" is heard correctly by every run.
- **Sync table (`qa/sync.txt`):** 25 events.
  - Word-tied cues lead their words by 0.00–0.15 s in the narration pass.
  - Transitions end at the placed sentence starts.
- **Caption bounds (`qa/caption_bounds.txt`):** widest line 700 px, plate 760 px, inside x 100–900.
- **Stills and contact sheets:** reviewed (`qa/contact_representative.jpg`, `qa/contact_transitions.jpg`). Fixes from the stills review before the full render:
  - The steam in the chest was drawn as blurred blobs that read like a censor smear; it is now drawn as soft cloud puffs.
  - In the cut-away scene the thumb-screw sat under the caption plate, so the scene was moved down and scaled 1.42 → 1.30.
  - The page-2 quote strip showed fragments of the next line; these were blanked, and the strip was trimmed to the text width.

## Remaining limits
- No human listening (ASR checks only).
- The portrait's date is approximate: Commons gives c. 1895, from a 1904 cabinet card.
- The locomotive and the cut-away are illustrations, not the 1872 hardware.
- Network: USDOT returned 403 and was not worked around. The Commons API returned HTTP 429; only a standard thumbnail size was fetched, after a wait.
