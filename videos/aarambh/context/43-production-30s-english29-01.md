# 43 — English-29 30 s #01: the Wright brothers and wing warping, "THE TWIST THAT FLEW" (tenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-02-english-29 (the user's brief "NEXT EPISODE — English batch 29, authorized 2 December"; worked on 2026-12-02)
- **Video:** `videos/aarambh/production/30s/2026-12-02-english-29/aarambh-30s-english29-01.mp4`
  - sha256 `57c10c1e0087fc7ed17eb5976e9ad05f7eb2eb46a6f94577358bb8846c96312d`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-02-english-29/aarambh-30s-english29-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate B)
  - sha256 `8dd4398fcb93c30d86ee813c807058435b5118f84a48ca14de5518056e6eeb55`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic suggested:** "How George de Mestral turned burr hooks into Velcro." A cleared portrait and moving VOX scrapbook pages.
- **Thumbnail and frame-zero direction:** "A giant burr catches a loop of cloth beside the portrait. WHY DID IT STICK?"
  - Deliberate art direction: one dominant subject, bold silhouette, tonal separation, strong depth, restrained brand palette and a very large 2–5 word hook readable at 160 px.
  - Make two frame-zero candidates, compare them at phone-grid size and export only the winner. The opening scene must pay off the thumbnail promise.
- **Replacement rule:** "Check actual prior topics and approved app context. If repeated, choose a materially different verified subject within the same genre, including a fresh truthful thumbnail."
- **Keep:** the existing visual style, current app branding, sparse upper safe-zone English captions, English VO, licensed or original music and an app-relevant CTA.
- **Structure:** one visual idea per shot, purposeful motion, hook 0–3 s, proof by 21 s, payoff by 27 s. Verify claims from primary sources.
- **Deliverable:** a real 30.000 s vertical 1080x1920 H.264/yuv420p AAC MP4; full decode and checks of captions, cuts, thumbnail and audio; push the MP4 and first-frame thumbnail to `claude-video/aarambh` at `videos/aarambh/production/30s/2026-12-02-english-29/aarambh-30s-english29-01.mp4`. No paid APIs, Blender or social publishing.

## Pre-flight (2026-12-02)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `50b16e0` (english-28, record 42).
- **No active work** (no render, ffmpeg or audio build processes); batch 28's MP4 on the remote matches record 42. No `2026-12-02-english-29` folder existed; it was created after `test ! -e`.
- **Disk:** 58 GB free. The scratchpad venv, models and `node_modules` survived this time; the narrator check gave the CTA md5 `611764a9…`, unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check and replacement
- **Delivered history:** episode 03 (feedback round, record `14`) was "George de Mestral, burrs and hook-and-loop fasteners". The brief's subject, mechanism (hooks catching loops) and frame-0 idea (a burr catching a loop) all belong to that delivered story.
- **Replacement:** the Wright brothers' wing warping. A grep for wright, "kitty hawk", "wing warp" and harvey over `videos/aarambh` found only a mention of Harvey in record 42's candidate list, so it is fresh.
- **Materially different subject in the same genre:** real inventors, a real portrait, real documents (a letter, the patent drawing, a 1902 photograph), and one mystery answered with one tangible mechanism.
  - Question: "how can a stiff wing twist?" (de Mestral: "why do burrs stick?").
  - Mechanism: warping the wing tips in opposite directions changes their angle, so the side angled up lifts and the machine levels (de Mestral: hooks and loops).
  - Setting: sky, glider, box, kite, Kitty Hawk (no plants, fabric or fasteners).
  - Lesson: test big ideas on something small. This differs from Pasteur's "separate the suspects" (28) and Franklin's "give it a safe path" (27).
  - de Mestral's nature-inspired lesson is not reused; the buzzard appears as Wilbur's observation, not as the lesson.

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Common to both:** the brand palette (deep green, gold, cream); the same hook "THE TWIST / THAT FLEW" (4 words, Inter 800 up to 150 px, cap height about 16 px at 160 px wide); Wilbur's real 1905 portrait as a taped print, tightly cropped (face and collar) so it reads at feed size.
- **Candidate A, "BOX":** a giant twisted cardboard box, top-lit, with gold press arrows and cream up/down arrows.
- **Candidate B, "WING":** a dark glider silhouette seen from below with warped, gold-rimmed tips, against a bright cream-gold sky field; a buzzard far behind and a soft near cloud for depth.
- **First round** (rejected, both): A's twist did not read (it looked like a prism) and nothing said flight; B was a thin dark strip on mid-green with weak tonal separation; the portrait was too small and dark in both.
- **Second round:** compared at 160 px in a 3x2 grid with the last four episodes (`qa/thumbnail_phone_grid.png`).
  - Subject-region luminance sd at 160 px: A 51.7, B 73.4 (`qa/thumbnail_candidates.txt`).
- **Winner: B.**
  - It has the boldest silhouette and the strongest tonal separation.
  - It reads as flight at a glance, matching "THAT FLEW".
  - It stands apart from the last four thumbnails (all deep green with paper prints).
  - The hook animates exactly this glider, paying off the promise.
- **Export:** only B is exported. A exists as a comparison render in `build/cand` (git-ignored) and in the grid; the box appears in the story (scene 3) instead.

## First frame (rule)
- **Frame 0 (t = 0):** candidate B, the dark glider silhouette (rolled −0.2 rad, tips warped 0.42 rad, gold rims) against the bright sky field; a buzzard; Wilbur's portrait; "THE TWIST / THAT FLEW".
- **Promise:** frame 0 shows the twist; the hook animates it (a gust tips the glider further, the twist levels it), so the opening pays off the thumbnail.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 88.6/255.
- **No caption at frame 0:** the first caption appears at 0.22 s.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–4.34 | "A gust can tip a glider. Buzzards recover by twisting their wingtips." | frame-0 composition; gust lines tip the glider further (0.25–1.35); on "twisting" the tips twist harder and it rolls level (3.02–4.02); the buzzard flexes its tips |
| question | 4.65–7.15 | "Wilbur Wright asked: how can a stiff wing twist?" | hard cut with flash (4.59): his portrait (light sweep); a stiff wooden wing frame rattles: "STIFF", "?" |
| proof 1: the box | 7.45–12.63 | "He pressed an empty box at two corners. The other two moved: one up, one down." | push (7.15–7.40) to a cream page: "an empty box"; gold arrows press two corners; stamp "1899 / SUMMER"; the box twists; an up arrow on the rising corner, a down arrow on the falling one |
| proof 2: warping | 12.95–17.94 | "Wings built like that box could warp: the side angled up lifts, leveling the machine." | page turn (12.60–12.95): their real patent drawing (sheet 1, Fig. 1; "their patent, 1906"); the box opens into two wings; the warped glider; "lifts" arrow on the side angled up; it rolls level: "LEVEL" |
| proof 3: tests | 18.25–21.28 | "They tested it on a kite, then gliders at Kitty Hawk." | push (17.95–18.20) to a cream page: a biplane kite on a string, warping as it sways ("1899 / KITE"); the real 1902 Kitty Hawk glider photograph rises in ("1902 / KITTY HAWK") |
| payoff | 21.60–24.10 | "Lesson: test big ideas on something small." | slide (21.25–21.60) to a cream page: a small box in a palm ("small"); a big glider appears ("big"), both twisting together; card "test it small first" (held to 26.7) |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 74 words)
1. A gust can tip a glider. Buzzards recover by twisting their wingtips.
2. Wilbur Wright asked: how can a stiff wing twist?
3. He pressed an empty box at two corners. The other two moved: one up, one down.
4. Wings built like that box could warp: the side angled up lifts, leveling the machine.
5. They tested it on a kite, then gliders at Kitty Hawk.
6. Lesson: test big ideas on something small.
7. Download Aarambh to support livelihood tools.

- **TTS-only spelling:** "Aa-rumbh". No phoneme overrides were needed.
- **Drafting change:** the first S3 ("In 1899, he pressed two corners…; the others moved") ran 6.7 s, so the year moved to an on-screen stamp.

## Sources (accessed 2026-12-02)
- **Wilbur Wright to Octave Chanute, Dayton, 13 May 1900** (transcription, Mississippi State University Wright papers archive): https://invention.psychology.msstate.edu/i/Wrights/library/Chanute_Wright_correspond/May13-1900.html
  - "My observation of the flight of buzzards leads me to believe that they regain their lateral balance, when partly overturned by a gust of wind, by a torsion of the tips of the wings."
  - "If the rear edge of the right wing tip is twisted upward and the left downward the bird becomes an animated windmill and instantly begins to turn".
  - "In the apparatus I intend to employ I make use of the torsion principle."
  - The Library of Congress says the Wrights' letters to Chanute are held in the Octave Chanute Papers. Its essay page returned 403 here.
- **Smithsonian Education, "Wing warping"** (lesson plan): https://smithsonianeducation.org/educators/lesson_plans/wright/wing_warping.html
  - "he idly picked up a cardboard container for a bicycle inner tube, which was empty and open at both ends. Holding the rectangular box in both hands, he pressed down on opposite corners. The other two corners moved simultaneously—one went up and the other went down—but the box otherwise retained its shape."
  - "Imagining the box as a span of wings, he saw that wing tips could be simultaneously warped, perhaps by a system of wires."
  - "In the summer of 1899, the Wrights designed such a system for a biplane kite."
  - "When they were satisfied that the system could be applied to a 'man-carrying' glider, they traveled to Kitty Hawk, North Carolina, to test the glider."
- **O. & W. Wright, U.S. Patent 821,393, "Flying-Machine"** (application filed 23 March 1903; patented 22 May 1906). PDF from patentimages.storage.googleapis.com/pdfs/US821393.pdf, text read with `pdftotext`.
  - "the body of the machine is apt to become unbalanced laterally, one side tending to sink and the other side tending to rise".
  - Each aeroplane "is twisted or distorted … so that each aeroplane-surface is given a helicoidal warp or twist".
  - "the side of the machine presenting the larger angle of incidence will tend to lift or move upward, and this upward movement will restore the lateral balance of the machine."
- **Secondary, consistent:** The Henry Ford, "What if bicycles held the secret to human flight" (search summary: one evening in July 1899, alone in the cycle shop); NASM object record for the 1899 kite reproduction (search summary: 5-foot span; no photographs of the original exist). The NASM page returned 403 here, so its details are not voiced.
- **Images:** Wikimedia Commons "Wilbur Wright 1905.jpg" (Library of Congress; public domain); "Gliding flight, Wright Glider, Kitty Hawk, NC. 1902.10459 A.S..jpg" (Wright Brothers, October 1902; public domain); the patent sheet (U.S. government work).

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - a gust can partly overturn a glider (the letter: "when partly overturned by a gust of wind");
  - buzzards regain balance by a torsion of their wingtips (the letter);
  - the empty inner-tube box pressed at two opposite corners, the other two moving one up and one down (Smithsonian);
  - wings built like that box could warp (Smithsonian: "wing tips could be simultaneously warped");
  - the side with the larger angle of incidence lifts and restores lateral balance (patent);
  - a biplane kite in summer 1899, then a man-carrying glider at Kitty Hawk (Smithsonian); the 1902 glider in flight (photograph).
- **Interpretive:**
  - "how can a stiff wing twist?" frames the problem the box solved;
  - "the side angled up" = "the side presenting the larger angle of incidence";
  - "gliders" spans the 1900–1902 Kitty Hawk gliders; the photo is the 1902 glider.
- **Illustrative:**
  - the glider, kite and box are drawings (the glider is a generic biplane, not a measured Wright machine);
  - the hook's roll and warp angles and the "lifts" arrow are visual aids;
  - "their patent, 1906" dates the grant (filed 1903);
  - the stamp "1899 / SUMMER" follows the Smithsonian's season (The Henry Ford says July).
- **Deliberately not claimed:**
  - the 1903 Flyer or "first flight" (not needed and not on the pages read);
  - the 5-foot kite span (NASM page not opened);
  - Wilbur "twisting" the box (the source says pressed);
  - priority over earlier warping ideas (Chanute later cited Mouillard's 1897 patent);
  - any flight instruction.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** the 1905 portrait (thumbnail print and question page); the real patent drawing (landscape print); the real 1902 Kitty Hawk photograph (taped print, rises in).
- **Look:** deep-green skies and backgrounds, cream paper pages, gold accents; the thumbnail's bright sky field is the one new tonal device; Fraunces/Inter; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 4-word hook, "STIFF", "?", "an empty box", "1899 / SUMMER", "their patent, 1906", "lifts", "LEVEL", "1899 / KITE", "1902 / KITTY HAWK", "small", "big", "test it small first", plus the spoken caption.
- **Depth and meaningful motion:**
  - a 3D glider rolling and warping (simple projection);
  - parallax clouds and gust lines;
  - a 3D box twisting under pressed corners;
  - the box opening into wings;
  - a swaying kite;
  - the photo rising in;
  - a small box and a big glider twisting together.
- **Transitions:** hard cut + flash, push, page turn, push, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 707 px, x 116–884).

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 7.2 MB.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.8 dBTP true peak, LRA 2.9.
- **Clipping:** sample peak −1.76 dBFS, flat factor 0; audio md5 `33fee946c019caab4429d4f985159e58`.
- **First frame:** equals the thumbnail (1.61/255, H.264 only); the thumbnail equals the candidate B render (0.42/255; signature and grain only); mean luminance 88.6/255; wind from 0.00 s; narration placed at 0.05 s (speech onset +0.04 s; first window above −34 dBFS at 0.09 s).
- **Captions** (`qa/caption_bounds.txt`): 12 groups of at most 2 lines; plate x 116–884, y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.03–0.07 s after its placement.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`), 76 words: matches the script word for word except "RM" (Aarambh);
  - small.en, no prompt: word for word except "R.U.M.B";
  - small.en with a name prompt: exact.
- **Sync** (`qa/sync.txt`), 23 events, including:
  - the gust at 0.25 on "gust" (0.32);
  - the twist and level from 3.02 on "twisting" (3.22);
  - "STIFF" at 6.11 on "stiff" (6.26);
  - the press at 7.55 on "pressed" (7.70);
  - the 1899 stamp at 8.22 on "box" (8.32);
  - the box twisting from 9.88 on "The other two moved" (9.98);
  - the up arrow at 11.27 on "up" (11.42); the down arrow at 11.83 on "down" (11.98);
  - the morph at 12.98 on "Wings" (13.08);
  - "lifts" at 15.45 on "side" (15.60);
  - the level from 16.81 on "leveling" (17.16);
  - the kite from 18.00, the push in, on "They tested" (18.30);
  - the Kitty Hawk photo at 19.89 on "gliders" (20.04);
  - the big glider at 22.45 on "big" (22.60);
  - the card at 23.84 on "small" (23.64).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (26 frames incl. t = 0 and the ending); the kite page checked at 18.07, 18.25 and 18.6.
- **Fixes:**
  - **Before the full render:**
    - two thumbnail rounds (see above);
    - scene 4's cloth glider distorted into spikes under a steep camera and large warp, so the warp was reduced to 0.26 and the camera softened;
    - the kite and the stiff wing were enlarged.
  - **After the first full render:** the kite page slid in empty and stayed blank about 0.7 s, so the kite now starts with the push. The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done.
- **Sources:** the 1900 letter was read in the MSU transcription; the Library of Congress essay and the NASM kite page returned 403. The box account comes from the Smithsonian, not from the brothers' own words (the box story is usually traced to Orville's later recollections).
- **Simplifications:**
  - a generic glider model;
  - schematic warping;
  - the 1899 kite drawn (no photo exists);
  - the season "summer" rather than a date.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
