# 54 — English-40 30 s #01: Dorothy Vaughan, from human computer to FORTRAN programmer (cover "COMPUTERS / WERE PEOPLE") (twenty-first episode under the 2026-11-17 feedback addendum in `25`)

- **Batch folder:** `videos/aarambh/production/30s/2026-12-16-english-40/`
- **Final file:** `aarambh-30s-english40-01.mp4`
- **Thumbnail:** `aarambh-30s-english40-01-thumbnail.png` (= frame 0)
- **Hashes:** `qa/sha256.txt`

Facts, creative decisions and verification results are kept in separate sections below.

## The brief (persisted so future iterations can follow it)
"Batch 40 • 2026-12-16-english-40 • aarambh. Produce a fresh 30-second English app video. Katherine Johnson and the orbital calculations she checked for John Glenn. Use cleared archival portraits and distinct VOX scrapbook page transitions. Check actual episode history and use a different verified same-genre topic if repeated. Keep approved app-specific creative format and feedback. Compare two truthful first-frame thumbnails at 160px and use the clearer as frame zero, with one strong focal point, visual tension and spare large text. Open on the hook, animate tangible proof, give the payoff and short relevant app CTA. English voiceover and English upper safe-area captions only. Licensed or original music below narration. Render exactly 30.000 seconds, vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, representative frames, captions and audio. Commit and push MP4 and first-frame thumbnail to cumbersomeamir/animations branch claude-video/aarambh, preserving prior outputs. MP4: videos/aarambh/production/30s/2026-12-16-english-40/aarambh-30s-english40-01.mp4. Finish render and report commit and QA."

## Pre-flight (2026-12-16)
- Batch 39 was complete and pushed (`52ec723`; record 53); no batch-40 folder existed (`test ! -e`). The CTA take's md5 `611764a9c0d221296c83fac17f219cd4` was unchanged.

## Topic check (replaced)
- **Repeat found:** Katherine Johnson's hand-check of the orbital calculations for John Glenn's 1962 flight is episode 05 (hindi-03, 2026-11-03; record `16-production-30s-hindi03-01.md`; `production/30s/2026-11-03-hindi-03/`).
- **Replacement (same genre: an overlooked NASA/NACA "human computer", archival NASA evidence):** Dorothy Vaughan, head of the segregated West Area Computers, who became an expert FORTRAN programmer when electronic computers arrived. No delivered episode covers Vaughan, the West Area Computers, the IBM 704, punched cards or FORTRAN (grep over the context and batch folders).
- The angle differs from ep05: not one calculation for one flight, but a profession replaced by machines and a person who learned the new tool.

## Verification (what is documented)
- **NASA, "Dorothy Vaughan"** (Margot Lee Shetterly; https://www.nasa.gov/people/dorothy-vaughan/):
  - Born Sept. 20, 1910; B.A. mathematics, Wilberforce, 1929; hired by NACA Langley in December 1943; retired 1971; died Nov. 10, 2008.
  - "head of the NACA's segregated West Area Computing Unit from 1949 until 1958"; "In 1949, Dorothy Vaughan was promoted to lead the group, making her the NACA's first black supervisor".
  - With Vera Huckel and Sara Bullock she wrote "a handbook for algebraic methods for calculating machines".
  - "In 1958, when the NACA made the transition to NASA, segregated facilities, including the West Computing office, were abolished. Dorothy Vaughan and many of the former West Computers joined the new Analysis and Computation Division (ACD), a racially and gender-integrated group on the frontier of electronic computing. Dorothy Vaughan became an expert FORTRAN programmer".
  - It does NOT say she taught her staff FORTRAN.
- **NASA History, "When the Computer Wore a Skirt: Langley's Computers, 1935–1970"** (https://www.nasa.gov/history/langleys-computers-1935-1970/):
  - "Before the development of electronic computers, the term 'computer' referred to people, not machines. It was a job title".
  - Work "done by hand, using slide rules, curves, magnifying glasses, and basic calculating machines, like the Marchant or the more popular Friden".
  - "With the introduction of the first electronic computers, human computers took on programming duties as well".
  - Captions: "Computer at her work with microscope and the Friden calculating machine. (LRC-1952-B701_P-74753)"; "Floor plan of West Area Cafeteria in 1944 with segregated facilities. (Source: NASA Langley Engineering Drawing Files)".
- **NASA Image and Video Library LRC-1957-B701_P-05391**, "IBM 704 Computer Operations", Langley, 1957-12-16, NACA/Taub; the named staff do not include Vaughan.
- **The drawing:** NACA LD-13899 sheet 42, "West Area Cafeteria, Bldg. No. 1227", drawn 8-8-44. Labels include "COLORED DINING ROOM" and "WHITE DINING ROOM", and separate colored/white wash rooms.

## Licences and image choices
- **Portrait:** the header photo of the NASA biography, cropped inside its vignette. No third-party credit on the page; NASA images are generally not subject to U.S. copyright. Undated.
  - Commons has "File:Dorothy Vaughan 2.jpg" (NASA on The Commons, PD), probably the same photo. Its metadata request returned HTTP 429; one retry after a long wait also returned 429, so it was left unconfirmed and the NASA page is the credited source.
- **Photos:** NASA LRC-1952-B701_P-74753 (from the NASA History page; the NASA image API had no entry and its asset host returned 403, not worked around) and LRC-1957-B701_P-05391 (images.nasa.gov).
- **Drawing:** U.S. government work (NACA); cropped at 1/2.5, toned ink on cream; the title block is a second small print.
- **Not used:** the film's scenes and claims; a group photo credited only as "NASA" whose crop duplicates the portrait.

## Thumbnail art direction (two candidates, phone-grid comparison)
- A "COMPUTERS / WERE PEOPLE": the 1952 photo of a Langley computer at her Friden, as a large taped print.
- B "SHE WAS / THE COMPUTER": her portrait in front of a dimmed print of the 1957 IBM 704 room.
- Compared at 160 px beside ep39, ep38, ep37 and ep36 (`qa/thumbnail_phone_grid.png`). First render: A's print overlapped the headline; it was raised and cropped tighter (A mean 130.2, sd 77.1; B 156.5, 71.7).
- A chosen: a person at a machine under the word COMPUTERS carries the tension in the image itself, both headline lines fit at full size, and it is the only full-photo cover in the last five. Details in `qa/thumbnail_candidates.txt`.

## First frame (rule)
- Frame 0 is the finished candidate-A composition: no caption, no fade (difference from the thumbnail 1.38/255, H.264 only).
- Audio starts at 0.00 s (room tone, distant calculator clicks, a bell). Narration is placed at 0.05 s.

## Story structure
1. 0–2.0 s hook: the 1952 photo, "COMPUTERS / WERE PEOPLE" (push-in, light sweep).
2. 2.0–3.9 s punched-card wipe → the IBM 704 room at Langley, 1957; ring on the console; pill "IBM 704" ("What happened when machines arrived?").
3. 3.9–10.6 s slide → her portrait page; pill slot "1949" → "FIRST BLACK SUPERVISOR".
4. 10.0–12.9 s page turn → the 1944 cafeteria drawing; "COLORED / DINING ROOM" then "WHITE / DINING ROOM" highlighted; title block print.
5. 12.5–16.8 s rise → a pencil computing sheet and a desk calculating machine (ILLUSTRATION): keys 2-1-7-5 pressed, the register rolls to 4730625 (2.175²).
6. 16.5–21.6 s whip → the drawing stamped "ABOLISHED 1958"; the IBM 704 print slides in with her small portrait; ring on the console.
7. 21.3–24.1 s dive into the console → a punched card (ILLUSTRATION): `Q = 0.5*RHO*V**2` punched column by column in IBM 704 card code; pill "FORTRAN"; pull back to the whole card.
8. 23.8–26.9 s page drop → lesson page: her portrait; the calculating machine → arrow → the card, "NEW TOOL"; gold ring at "learn it".
9. 26.7–30 s CTA slide.

## Final script (English; 63 words + a 6-word CTA)
| id | start | text |
|---|---|---|
| S1 | 0.05 | Computers used to be people. What happened when machines arrived? |
| S2 | 3.95 | Dorothy Vaughan learned to program them. |
| S3 | 6.25 | In 1949, she became the first Black supervisor of the segregated West Area Computers. |
| S4 | 12.90 | They did research math by hand, with calculating machines. |
| S5 | 16.85 | When that office closed in 1958, she moved to electronic computing, |
| S6 | 21.65 | becoming an expert FORTRAN programmer. |
| S7 | 24.15 | Lesson: when a new tool arrives, learn it. |
| S8 | 27.05 | Download Aarambh to support livelihood tools. |
- The first draft (28.8 s of speech) was shortened in S3 and S5 to leave the CTA its slot.

## Sources (accessed 2026-12-16)
- NASA, "Dorothy Vaughan": https://www.nasa.gov/people/dorothy-vaughan/
- NASA History, "When the Computer Wore a Skirt: Langley's Computers, 1935–1970": https://www.nasa.gov/history/langleys-computers-1935-1970/
- NASA, "From Computers to Leaders: Women at NASA Langley": https://www.nasa.gov/general/from-computers-to-leaders-women-at-nasa-langley/ (background)
- NASA, "Computer Conducts Data Analysis": https://www.nasa.gov/image-article/computer-conducts-data-analysis/ (background)
- NASA Image and Video Library, LRC-1957-B701_P-05391.

## Claim map (documented, interpretive, illustrative)
- Documented (NASA): "computers" were people; she led the West Area Computers from 1949, the NACA's first Black supervisor; the unit was segregated; work by hand with calculating machines; in 1958 the West Computing office was abolished; she joined ACD, electronic computing; she became an expert FORTRAN programmer.
- Interpretive: "Dorothy Vaughan learned to program them" (= became an expert FORTRAN programmer); "When that office closed" (= abolished); the lesson line.
- Illustrative (marked on screen): the calculating machine, the computing sheet and its numbers, the punched card and its statement.
- Archival but not of her: the 1952 Friden photo, the 1957 IBM 704 photo (other staff).
- Deliberately omitted: teaching her staff FORTRAN; any claim about the Scout program or her management bids.

## Style (rule `25` with both addenda; the approved animation-direction skill, editorial "Vox scrapbook" mode)
- One idea per scene, at most one short label (the pill slot changes text); real portrait and archival prints; distinct transitions: punched-card wipe, slide, page turn, rise, whip pan, dive, page drop, CTA slide.
- Captions: Inter 800 54 px, plate inside x 100–900, y 300–460, padding ≥ 30 px.

## QA (final export)
- ffprobe: H.264 High, yuv420p, 1080x1920, 30 fps, 900 frames, 30.000 s; AAC LC 48 kHz stereo, 30.000 s. 900 frames decoded; full decode with `-xerror`: no errors.
- Loudness: −15.0 LUFS integrated, −2.0 dBTP, LRA 1.8 LU; peak −2.04 dB; flat factor 0.
- First frame = thumbnail (1.38/255); frame-0 luminance 81/255; first audio above −34 dBFS at 0.07 s.
- Captions (`qa/caption_bounds.txt`): 12 groups, widest line 719 px, plate x 111–889, padding true. The first group ("Computers used to be people.") measured 800 px at the first full render; it was split into two lines and the video re-rendered.
- ASR: tiny.en (`qa/asr_final.txt`) hears every word except "Vaughn" (homophone), "for trend" (FORTRAN) and "RM" (Aarambh). small.en without a prompt is word for word apart from the app name ("R.U.M.B"); with a name prompt it is word for word (`qa/asr_small_crosscheck.txt`).
- Sync table (`qa/sync.txt`): 23 events; word-tied events (pills, highlights, stamp, rings) lead their words by 0.06–0.12 s, and each transition lands on its sentence or phrase.
- Contact sheets reviewed: `qa/contact_representative.jpg`, `qa/contact_transitions.jpg`.
- Hashes: MP4 sha256 `276423f43fbce6c37a3318e1f150133425563404422c866cb763a215fbb7234d`; thumbnail `68c37d733f29cca31dd72d803798df128d32c97cae978723f812f7747ffcf28e`.

## Remaining limits
- No human listening (ASR checks only).
- The portrait is undated; its Commons record could not be read (HTTP 429).
- The calculating machine and punched card are illustrations, not her equipment or her code.
