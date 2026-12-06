# 47 — English-33 30 s #01: Margaret Knight's paper-bag machine, "HER IDEA. HIS CLAIM." (fourteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-06-english-33 (the user's brief "Batch 33 • 2026-12-06-english-33 • aarambh"; worked on 2026-12-06)
- **Video:** `videos/aarambh/production/30s/2026-12-06-english-33/aarambh-30s-english33-01.mp4`
  - sha256 `92bc5f6af7a91025223a7fc91285daf4e38aad2c7d71e7b6b5916b814f5571dc`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-06-english-33/aarambh-30s-english33-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate B)
  - sha256 `4646de2d2b02feec1b0ef0b92598100a487d48897cdc0fd30ddf3d580bdb2628`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "Josephine Cochrane and the rack-and-water-jet idea behind her dishwasher." Cleared portrait and distinct VOX scrapbook pages.
- **Repeat rule:** "Verify against actual app delivery history and replace a repeat with a substantially different verified same-genre topic. Retain the approved app-specific creative format and feedback."
- **Cover:** compare two truthful first-frame thumbnail concepts at 160 px and use the winner as frame zero: one strong focal point, immediate visual tension, spare large text.
- **Structure:** hook, build and visual proof, practical payoff, short relevant CTA.
- **Keep:** English voiceover and English upper safe-area captions only; original or licensed music below narration; purposeful motion.
- **Deliverable:** exactly 30.000 s, 1080x1920 H.264/yuv420p with AAC; check full decode, representative frames, audio and captions; commit and push the MP4 and first-frame thumbnail to the existing branch without overwriting past work, at `videos/aarambh/production/30s/2026-12-06-english-33/aarambh-30s-english33-01.mp4`; report paths, commit and QA.

## Pre-flight (2026-12-06)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `a72dd82` (english-32, record 46).
- **No active work;** no `2026-12-06-english-33` folder existed; it was created after `test ! -e`. 57 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (repeat found; topic replaced)
- **Delivered history:** episode 12 (english-10, record `23`) was "Josephine Cochran's 1886 hand-operated dish-washing machine (U.S. Patent 355,139)": water pressure instead of scrubbing, wire racks fitted to plates, glasses and knives in a crate, soapy jets from a hand-lever pump while the crate turned, a hot rinse. That is exactly the briefed rack-and-water-jet idea, so a second Cochrane episode would repeat it.
- **Replacement:** Margaret E. Knight (1838–1914) and her flat-bottomed paper-bag machine (U.S. Patent 116,842, 1871). A grep for knight, paper bag, Annan and interference over `videos/aarambh` found nothing in any delivered episode.
- **Same genre:** a 19th-century inventor, a household object everyone uses, her own patent drawings as proof, a practical lesson (as in episodes 08, 09, 12, 13, 15).
- **Substantially different:** a different person, object and mechanism (folding a paper tube's end into a flat bottom), and a new kind of story: a rival claim and the records that settled it. The lesson ("keep a record of your work") differs from every earlier lesson.
- **Not used:** the popular claim that Annan argued a woman could not understand the machine. NIHF repeats it, but ASME calls it a myth and says his only argument was that his version was different, so it is left out. The 12-year-old loom-guard story is also left out (details lost; not needed).

## Verification (what is documented)
- **Primary, read directly:**
  - U.S. Patent 116,842, Margarett E. Knight, of Boston, "Improvement in Paper-Bag Machines", dated July 11, 1871 (USPTO full-image PDF, 6 pages).
    - Specification: "a machine for the manufacture of flat or satchel-bottom bags from a continuous tube of paper fed from a roll over a former, and cut, folded, pasted, and delivered".
    - "Fig. 9 is a perspective view of the finished bag. Figs. 10, 11, and 12 show the successive folds of the paper tube."
    - Signed at Boston, 9 November 1869.
  - Her original drawing sheets (U.S. National Archives, NAID 12007669, via Wikimedia Commons). Sheet 1 carries the stamp "PATENTED JUL 11 1871" and, at its foot, the pencil note "Interference declared with Chas. F. Annan, Sep. 13 1870" (read on the scan; the contrast-raised clipping is in the video).
- **Secondary, institutional:**
  - National Inventors Hall of Fame (inducted 2006): before her machine "most paper bags were V-shaped paper cones that functioned more like envelopes"; flat-bottomed bags "could only be made manually"; her machine could "feed, cut, and fold the paper automatically and, most importantly, form the squared bottom"; 1867 Columbia Paper Bag Co., machine working in 1868; she "provid[ed] the original blueprints", won and received the patent in 1871.
  - ASME (Michael Abrams): envelope bags "glued at the bottom in a V-shape"; a wooden model, then an iron one built with machinists; machinist Charles Anan saw it; "witnesses from each of the three machine shops testifying … coupled with several years worth of drawings and plans"; the "woman couldn't invent it" argument is a myth.
  - Lemelson-MIT: 1867 Springfield, 1868 machine, Charles Annan "tried to steal the idea", "her original blueprints", patent 1871.
  - Wikipedia (as a pointer to the above): envelope-shaped machine-made bags "could not stand on their bases"; interference filed in autumn 1870; evidence of "blueprints, journals, and models, and a number of witnesses".

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Candidate A, "WHOSE / MACHINE?":** Fig. 1 of sheet 1 as light engraved lines on deep green, the gear train gold.
- **Candidate B, "HER IDEA. / HIS CLAIM.":** Fig. 9, the patent's finished bag, coloured as kraft paper under its own ink lines, one lit object.
- **Round 1:** A was a tangle of fine lines at 160 px, so it became a gear-train close-up with heavier lines. B's glow read lime on green, so it was warmed; the bag was enlarged, tilted more and kept inside the frame edges.
- **Final at 160 px:** subject-region luminance A mean 118.2, sd 49.6; B mean 108.9, sd 45.6. A's higher spread comes from many fine lines, not a clearer subject (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: B.** One solid object reads at once; four words in two colours carry the conflict; distinct from the last four covers. The hook animates the same bag.

## First frame (rule)
- **Frame 0 (t = 0):** candidate B, the kraft bag of Fig. 9 lit on deep green, "HER IDEA." cream / "HIS CLAIM." gold.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 72.7/255; a paper rustle and soft bell from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s; the portrait arrives at 0.25 s.
- **Promise and payoff:** the two names under the bag (0.70 and 1.10 s) set up the question "whose was it?", answered at 20.06 s (PATENTED JUL 11 1871) and 20.89 s (her name on the printed patent).

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.76 | "A machinist claimed Margaret Knight's paper-bag machine as his own." | frame-0 composition; her 1912 photo (0.25); the pencil "Chas. F. Annan" tag from her drawing lands (0.70), then her inked "Margaret E. Knight" (1.10); his name turns gold and the bag is pulled toward it on "his own" (3.18) |
| build: the problem | 4.25–8.20 | "Back then, paper bags folded like envelopes and couldn't stand up." | hard cut with flash (4.19) to a flat envelope-style bag on a shelf; stamp "1860s" (4.45); its V seam traced in gold (6.26); it tips over and lands flat (7.32) |
| proof 1: the machine | 8.55–12.62 | "Her machine cut, folded and glued flat bottoms from a paper tube." | push (8.25–8.50) to her sheet 3: Fig. 10 (the tube), a knife line (9.02), Fig. 11 (9.74), Fig. 12 + paste glow (10.58) as a flipbook of her own folds; the finished bag (Fig. 9) rises (10.86); the tube highlighted (11.96) |
| proof 2: the records | 13.00–18.25 | "To prove it was hers, she brought her drawings, models and witnesses from the machine shops." | slide (12.65–12.97) to her sheet 1; the pencil note ringed and enlarged (13.12); "Chas. F. Annan" then "Sep. 13 1870" highlighted, stamp "1870" (13.44); sheets 2 and 3 fan out, pill "drawings" (14.96), "models" (15.55), "witnesses" (16.30) |
| payoff | 18.60–21.91 | "In 1871, she won, and the patent was hers." | page turn (18.32–18.65) to the printed patent: "No. 116,842, dated July 11, 1871." with "July 11, 1871." highlighted (18.74); the "PATENTED JUL 11 1871" stamp from her sheet slams in (20.06); "MARGARETT E. KNIGHT," highlighted and her portrait (20.89) |
| lesson | 22.35–25.74 | "Lesson: keep a record of your work. It can prove what's yours." | slide (22.00–22.35): her drawing sheet; ring on "record" (23.20); arrow to the PATENTED stamp on "prove" (24.64); card "keep a record" (25.25, held to 26.65) |
| CTA | 27.05–29.82 | "Download Aarambh to support livelihood tools." | CTA slide (26.65–27.05): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 76 words)
1. A machinist claimed Margaret Knight's paper-bag machine as his own. (0.05)
2. Back then, paper bags folded like envelopes and couldn't stand up. (4.25)
3. Her machine cut, folded and glued flat bottoms from a paper tube. (8.55)
4. To prove it was hers, she brought her drawings, models and witnesses from the machine shops. (13.00)
5. In 1871, she won, and the patent was hers. (18.60; TTS text "In eighteen seventy-one")
6. Lesson: keep a record of your work. It can prove what's yours. (22.35)
7. Download Aarambh to support livelihood tools. (27.05; the established CTA take)
- **No phoneme overrides.** espeak voices "patent" with a US glottal stop (PAT-nt): tiny.en hears "pattern", small.en hears "patent".

## Sources (accessed 2026-12-06)
- **[PAT]** M. E. Knight, "Improvement in Paper-Bag Machines", U.S. Patent 116,842, July 11, 1871 (specification and 3 drawing sheets): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/0116842
- **[NARA]** "Patent Drawing for Margaret E. Knight's Bag Machine", U.S. National Archives, NAID 12007669 (Wikimedia Commons, pages 1–3)
- **[NIHF]** National Inventors Hall of Fame, "Margaret E. Knight": https://invent.org/inductees/margaret-e-knight
- **[ASME]** ASME, "Margaret Knight": https://www.asme.org/topics-resources/content/margaret-knight
- **[LEM]** Lemelson-MIT, "Margaret Knight": https://lemelson.mit.edu/resources/margaret-knight
- **[WP]** Wikipedia, "Margaret E. Knight" (pointer; claims used only where the sources above agree)
- **[POR]** Wikimedia Commons, "Margaret knight boston sunday post march 31 1912 p.45.jpg" (Boston Sunday Post, 31 March 1912; public domain)

## Claim map (documented, interpretive, illustrative)
- **"A machinist claimed Margaret Knight's paper-bag machine as his own"**: [NARA] sheet 1, "Interference declared with Chas. F. Annan, Sep. 13 1870" (an interference decides which of two claimants invented the same thing first); [ASME] "another machinist, Charles Anan"; [LEM], [NIHF] he tried to steal her design. "As his own" = he claimed to be the inventor.
- **"Back then, paper bags folded like envelopes and couldn't stand up"**: [NIHF] "most paper bags were V-shaped paper cones that functioned more like envelopes"; [ASME] "envelopes … glued at the bottom in a V-shape"; [WP] "could not stand on their bases". "1860s" on screen: she joined the Columbia Paper Bag Co. in 1867 [NIHF, LEM].
- **"Her machine cut, folded and glued flat bottoms from a paper tube"**: [PAT] "flat or satchel-bottom bags from a continuous tube of paper … cut, folded, pasted"; Figs. 10–12 "the successive folds of the paper tube"; Fig. 9 "the finished bag".
- **"To prove it was hers, she brought her drawings, models and witnesses from the machine shops"**: [ASME] "witnesses from each of the three machine shops … several years worth of drawings and plans"; [LEM], [NIHF] "her original blueprints"; [WP] "blueprints, journals, and models, and a number of witnesses". The models are not pictured (no cleared image); the pill names them.
- **"In 1871, she won, and the patent was hers"**: [PAT] "Letters Patent No. 116,842, dated July 11, 1871", issued to Margarett E. Knight; [NARA] stamp "PATENTED JUL 11 1871"; [NIHF], [ASME] she won.
- **Lesson:** interpretive and practical: her drawings, models and witnesses decided the interference.
- **Illustrative:** the envelope bag is an original drawing of the type described; Fig. 9 is coloured (the patent drawing is black ink); the flipbook aligns her Figs. 10–12 on the tube; the knife line and paste glow mark the patent's cut and paste steps.
- **Not voiced:** the "a woman couldn't understand it" argument (disputed); "first woman patent holder" (false; that headline is cropped off the 1912 photo); "the work of 30 people" (single source); Queen Victoria's decoration (uncertain).

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** her three NARA drawing sheets (aged paper, stamps, the pencil note); the printed specification; the 1912 photo.
- **Look:** deep-green backgrounds, cream paper pages, gold accents; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words beyond the period print: the 4-word hook, "1860s", "1870", one pill at a time ("drawings", "models", "witnesses"), "keep a record", the CTA.
- **Meaningful motion:** two name tags pulling at one bag; an envelope bag tipping over; her own folds as a flipbook, then the finished bag rising; a pencil note pulled out of her drawing and highlighted; sheets fanning out; a stamp slamming in; an arrow from record to patent.
- **Transitions:** hard cut + flash, push, slide, page turn, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 649 px, x 145–855); 14 groups of at most 2 lines.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 6,926,376 bytes.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −2.0 dBTP true peak, LRA 2.0.
- **Clipping:** sample peak −1.98 dBFS, flat factor 0; audio md5 `54f105a63ccda0ce3a61a2c08274ff5c`.
- **First frame:** equals the thumbnail (1.49/255, H.264 only); the thumbnail equals the candidate B render (0.43/255; signature and grain only); mean luminance 72.7/255; narration placed at 0.05 s (first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 14 groups of at most 2 lines; plate x 145–855, y 300–460; first caption at 0.22 s.
- **Narration:** placements 0.05 / 4.25 / 8.55 / 13.00 / 18.60 / 22.35 / 27.05 s; ends 3.76 / 8.20 / 12.62 / 18.25 / 21.91 / 25.74 / 29.82 s; no overlaps.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): word for word except "pattern" (patent) and "RM" (Aarambh);
  - small.en, no prompt: word for word except "R.U.M.B." (Aarambh);
  - small.en with a name prompt: exact (`qa/asr_small_crosscheck.txt`).
- **Sync** (`qa/sync.txt`), 29 events, each 0.04–0.13 s before its word, including: Annan's tag 0.70 on "claimed" (0.80); her tag 1.10 on "Margaret" (1.20); his name gold 3.18 on "his" (3.26); the seam 6.26 on "envelopes" (6.36); the tip 7.32 on "couldn't" (7.40); knife 9.02 on "cut" (9.12); Fig. 11 9.74 on "folded" (9.84); Fig. 12 10.58 on "glued" (10.68); the bag 10.86 on "flat" (10.96); the note 13.12 on "prove" (13.22); "drawings" 14.96 (15.06); "witnesses" 16.30 (16.40); "July 11, 1871" 18.74 on "1871" (18.84); the stamp 20.06 on "won" (20.18); her name 20.89 on "patent" (21.04); ring 23.20 on "record" (23.30); arrow 24.64 on "prove" (24.76); card 25.25 on "yours" (25.30).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (39 frames incl. t = 0, every transition and the ending).
- **Fixes:**
  - **Before the first full render:**
    - the two thumbnail rounds above;
    - the printed-patent clippings were re-cut from the PDF at full resolution (the half-size crop was unreadable on a phone);
    - highlighter extents were set from measured word boundaries ("dated" had been half-highlighted, "KNIGHT" cut);
    - the claimant tag was re-cropped to "Chas. F. Annan" and a stray highlight box removed;
    - the falling envelope bag was moved so it lands inside the frame.
  - **After the first full render:** the envelope bag was enlarged (the shot was sparse). The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps and audio statistics; no human listening was done. "Patent" is voiced with a US glottal stop (PAT-nt).
- **Portrait:** the only cleared photo found is the 1912 newspaper halftone (she is 74 and small in the frame), used as a circular crop. Its inaccurate headline is cropped off.
- **Images:** the bag colouring and the envelope-bag drawing are illustrative; the "models" have no image.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
