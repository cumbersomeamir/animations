# 46 — English-32 30 s #01: Mary Anning and the stones in the ichthyosaur's belly, "WHAT'S INSIDE?" (thirteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-05-english-32 (the user's brief "Batch 32 • 2026-12-05-english-32 • aarambh"; worked on 2026-12-05)
- **Video:** `videos/aarambh/production/30s/2026-12-05-english-32/aarambh-30s-english32-01.mp4`
  - sha256 `e262ab9ad7029acebb0cc23b920e6043a5433e88b541183e8bd680eb6a380005`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-05-english-32/aarambh-30s-english32-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate B)
  - sha256 `48652022b6d0ea154a41eeeda36b5d051c1090ae830c933f638765d49c4067e4`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "Mary Anning and the ichthyosaur skeleton she helped uncover." Use cleared archival images and the approved VOX scrapbook.
- **Repeat rule:** "Check actual past deliveries in this app branch and use a materially different verified angle if this repeats one. Preserve the app's established creative format and feedback."
- **Cover:** two truthful frame-zero thumbnail candidates compared at 160 px; choose the clearest (one strong focal point, immediate visual tension, spare large text); use that exact opening frame, then hook, visual proof, payoff and a short app CTA.
- **Keep:** English voiceover and captions only, readable safe caption placement, licensed or original music below narration, purposeful motion.
- **Deliverable:** 30.000 s vertical 1080x1920 H.264/yuv420p with AAC; verify full decode, frames, audio and captions; commit and push the MP4 and first-frame thumbnail on the existing app branch without overwriting previous outputs, at `videos/aarambh/production/30s/2026-12-05-english-32/aarambh-30s-english32-01.mp4`; report the commit and QA.

## Pre-flight (2026-12-05)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `54bc618` (english-31, record 45).
- **No active work;** no `2026-12-05-english-32` folder existed; it was created after `test ! -e`. 58 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (repeat found; angle changed)
- **Delivered history:** episode 21 (english-19, record `33`) was "Mary Anning and her first ichthyosaur, A MONSTER IN THE CLIFF?": the five-metre skeleton, locals' "monster" and scientists' "crocodile", Joseph's skull (1811) and Mary's body (1812), the name *Ichthyosaurus* (an extinct sea reptile), Home's 1814 skull plate as frame 0, *Duria Antiquior* and her 1823 plesiosaur letter. Batch 25 (record `39`) also suggested Mary Anning and was replaced by Leavitt because its mechanism and cover repeated episode 21.
- **This brief's rule differs:** keep the subject and change the angle. A grep for coprolite, bezoar, Buckland and dung over `videos/aarambh` found nothing, so the angle is fresh.
- **New angle:** the "bezoar stones" inside ichthyosaur skeletons. The question is new ("what did it eat?" rather than "what is this skeleton?"); so are the mechanism (an object's position in the body identifies it as dung, and its contents reveal diet), the evidence (Buckland's 1829 paper, which reports her observation and names her) and every picture except her portrait (Buckland's pages and plates, Conybeare's 1824 restoration). Ep 21's frame-0 idea (the skull and its eye) is not reused.
- **Lesson:** "where a clue lies can tell you what it is". This differs from "count what's inside" (31), "test what's written" (30), "test it small first" (29) and "separate the suspects" (28).

## Verification (what is documented)
- **Primary source, read in full:** W. Buckland, "On the Discovery of Coprolites, or Fossil Faeces, in the Lias at Lyme Regis, and in other Formations", read 6 Feb 1829, *Transactions of the Geological Society of London*, 2nd ser., vol. 3, pp. 223–236, Pls. XXVIII–XXXI (Internet Archive scan `transactionsofge23geol`, OCR text and page images; plates from BHL pages 36239898 and 36239900).
- **Secondary, institutional:** the Geological Society's online exhibition "Coprolites, recognised 1824" (Anning recognised them "as early as 1824", found them "within the abdomens of the ichthyosaurs", scale and bone fragments of fish); BHL blog (Costantino, 2015) on Buckland crediting Anning by name, with the 1829 read date and 1835 volume date; NHM "What is a coprolite?" (Buckland confirmed they were fossilised faeces).
- **Date note:** the paper was read in 1829 and appears in vol. 3 of the 2nd series (the volume's completion is dated 1835; the Geological Society cites the paper as 1829). The narration says "In 1829 … named them": the read date is printed on the paper and the name "Coprolites" is in its title.

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Candidate A, "BELLY":** a rib-cage close-up of Conybeare's 1824 restoration drawn light-on-dark, one gold stone glowing inside the ribs with a gold ring; "STONES IN / ITS BELLY".
- **Candidate B, "STONE":** Buckland's large coprolite (Pl. XXIX fig. 1) as one giant lit subject on a diagonal with a glowing gold crack; "WHAT'S / INSIDE?".
- **Round 1:** A's whole skeleton was small and thin, so it became a rib-cage close-up; B's crack was recoloured gold (it read lime on green) and kept inside the stone; B's stone was moved right to clear the portrait.
- **Final at 160 px:** subject-region luminance A mean 87.1, sd 55.0; B mean 143.4, sd 61.3 (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: B.** One bright subject reads at once at 160 px; the crack gives immediate tension; two words; distinct from the last four covers (no portrait, diagonal stalk, arm, glider or glassware). A's composition returns as the hook's end frame.

## First frame (rule)
- **Frame 0 (t = 0):** candidate B: the giant stone, its glowing crack, "WHAT'S / INSIDE?".
- **Promise and payoff:** her portrait arrives at 0.25 s; on "inside ichthyosaur skeletons" (2.32–4.30 s) the same stone shrinks into the 1824 skeleton's rib cage and is ringed; at 11.1 s it is broken open.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 85.9/255; a low glow and crackle from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–4.44 | "Mary Anning kept finding strange stones inside ichthyosaur skeletons." | frame-0 composition; her portrait (0.25); the stone sinks into the skeleton's rib cage and is ringed (2.32–4.30) |
| proof 1: the name | 4.80–7.19 | "Collectors at Lyme called them bezoar stones." | hard cut with flash (4.74) to a cream page: a clipping of Buckland's first paragraph, "collectors of fossils at Lyme Regis" highlighted (4.87); his Pl. XXVIII stones; stamp "LYME REGIS" (5.49); "Bezoar stones" highlighted and light over the plate (6.20) |
| proof 2: where | 7.45–10.67 | "She found them in the belly of almost every complete skeleton." | push (7.15–7.40): the 1824 skeleton print; her words as Buckland printed them, three clippings: "Miss Anning informs me" (7.69), a stone appears in the ribs and "within the ribs or near the pelvis" is highlighted with a leader line (8.40), "of almost every perfect skeleton" (8.80); "W. Buckland, 1829, reporting what she told him" |
| proof 3: inside | 10.95–13.66 | "Broken open, they held fish scales and bones." | dive into the stone (10.60–10.92); it cracks (11.08), the halves part and Buckland's cut section (Pl. XXVIII fig. 12) rises (11.18); rings on the fish-scale sections ("fish scales", 12.24); "bones" (13.02) |
| proof 4: diet | 14.00–16.47 | "Some even held bones of smaller ichthyosaurs." | push (13.70–13.95): his largest coprolite with ichthyosaur vertebrae (Pl. XXIX figs 4–5); rings on the vertebrae, "ichthyosaur backbone" (14.64); a smaller ichthyosaur (the restoration, small) with a leader line (15.28) |
| payoff | 16.75–22.98 | "In 1829, William Buckland named them coprolites, fossil dung, crediting her finds." | page turn (16.47–16.80) to clippings of his paper: "[Read Feb. 6th, 1829.]" + stamp "1829" (16.88); "W. BUCKLAND" (18.48); "Coprolites" + pill "COPROLITES" (19.52); "Fossil Fæces" + "= fossil dung" (20.88); "the skill and industry of Miss Mary Anning" + her portrait (21.76) |
| lesson | 23.30–25.80 | "Lesson: where a clue lies can tell you what it is." | slide (22.95–23.30): the skeleton print with the stone in the belly, ring and "in the belly" (23.74); an arrow to the stone, "fossil dung" (25.14); card "check where it lies" (25.45, held to 26.7) |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 71 words)
1. Mary Anning kept finding strange stones inside ichthyosaur skeletons. (0.05)
2. Collectors at Lyme called them bezoar stones. (4.80)
3. She found them in the belly of almost every complete skeleton. (7.45)
4. Broken open, they held fish scales and bones. (10.95)
5. Some even held bones of smaller ichthyosaurs. (14.00)
6. In 1829, William Buckland named them coprolites, fossil dung, crediting her finds. (16.75; TTS text "In eighteen twenty-nine")
7. Lesson: where a clue lies can tell you what it is. (23.30)
8. Download Aarambh to support livelihood tools. (27.10; the established CTA take)
- **Phoneme overrides:** "ichthyosaur" ˈɪkθiəsˌɔːɹ (espeak gave "ICK-thee-AH-sor"); "bezoar" bˈiːzɔːɹ (espeak gave "BEZ-or").

## Sources (accessed 2026-12-05)
- **[BUCK]** W. Buckland (1829), "On the Discovery of Coprolites, or Fossil Faeces, in the Lias at Lyme Regis, and in other Formations", *Trans. Geol. Soc. London* 2nd ser. 3: 223–236, Pls. XXVIII–XXXI. https://archive.org/details/transactionsofge23geol (pp. 223–225 leaves n242–n244; plate explanations), https://www.biodiversitylibrary.org/page/36239898 and /36239900 (Pls. XXVIII, XXIX)
- **[CONY]** W. D. Conybeare (1824), Pl. XLIX "Restoration of the Plesiosaurus dolichodeirus and Ichthyosaurus communis", fig. 6, *Trans. Geol. Soc. London* 2nd ser. 1. https://archive.org/details/transactionsofge210geol (leaf n620)
- **[GSL]** The Geological Society, "Coprolites, recognised 1824": https://www.geolsoc.org.uk/the-library/online-exhibitions/mary-anning-and-the-geological-society/pterosaurs-coprolites-and-sepia/coprolites/
- **[BHLB]** G. Costantino (2015), "Uncovering the Truth about Fossil Feces: Buckland, Anning, and Coprolites", BHL blog: https://blog.biodiversitylibrary.org/2015/10/uncovering-truth-about-fossil-feces
- **[NHM]** Natural History Museum, "What is a coprolite?": https://www.nhm.ac.uk/discover/what-is-a-coprolite.html
- **[POR]** Wikimedia Commons, "Mary Anning painting.jpg" (NHM, before 1842; `{{PD-old}}`), as in record 33.

## Claim map (documented, interpretive, illustrative)
- **"kept finding strange stones inside ichthyosaur skeletons"**: [BUCK] p. 224, "since her attention has been directed to these bodies, she has found them within the ribs or near the pelvis of almost every perfect skeleton of Ichthyosaurus which she has discovered"; [GSL] "frequently finding them within the abdomens of the ichthyosaurs she found". "Strange" is narration colour.
- **"Collectors at Lyme called them bezoar stones"**: [BUCK] p. 223, "long been known to the collectors of fossils at Lyme Regis … bodies which have been called Bezoar stones".
- **"in the belly of almost every complete skeleton"**: [BUCK] p. 224 (above): "within the ribs or near the pelvis" is rendered as "in the belly"; "perfect" as "complete".
- **"Broken open, they held fish scales and bones"**: [BUCK] pp. 224–225 (sections; "scales, and occasionally the teeth and bones, of fishes"), Pl. XXVIII fig. 12 ("transverse sections of fish-scales"); [BHLB] "when the coprolites were broken open, they sometimes contained fossilized fish bones, scales, and the bones of smaller ichthyosaurs". The narration does not say who broke them.
- **"Some even held bones of smaller ichthyosaurs"**: [BUCK] p. 225, "the bones are chiefly vertebrae of fishes and of small Ichthyosauri"; Pl. XXIX figs 4–5, "vertebrae of Ichthyosaurus"; "may have devoured the small and weaker individuals of their own species".
- **"In 1829, William Buckland named them coprolites, fossil dung"**: [BUCK] title and "[Read Feb. 6th, 1829.]"; the paper calls them "petrified faeces" of saurians. "Dung" translates "faeces".
- **"crediting her finds"**: [BUCK] p. 224, "supplied to various collectors by the skill and industry of Miss Mary Anning" and "Miss Anning informs me"; [BHLB] "Buckland recognized Mary Anning by name".
- **Lesson:** interpretive: Buckland's case for their origin rests on their position in the skeletons ("The certainty of the origin I am now assigning to these Coprolites, is established by their frequent presence in the abdominal region", p. 224) and on their contents.
- **Illustrative, not one specimen:** the opening stone is Pl. XXIX fig. 1 (a large coprolite with fish scales); "broken open" parts that stone and shows Pl. XXVIII fig. 12 (a section of another coprolite). The stone placed in the 1824 restoration's ribs is a graphic marker; its size is roughly in scale with Buckland's "two to four inches" for a few-metre animal.
- **Not voiced:** that she was the first to understand them (popular, and only a local fossil hunter's view on the NHM page); the 1824 date of her recognition (GSL) — true but not needed; the spiral intestine inference; *Duria Antiquior* (used in ep 21).

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** Buckland's 1829 pages as clippings with a gold highlighter; his lithographed Pls. XXVIII and XXIX; Conybeare's 1824 restoration (as a print, and as light lines on dark); the NHM portrait.
- **Look:** deep-green backgrounds, cream paper pages, gold accents, a warm brown "lit stone" scene; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 2-word hook, highlighted phrases in the period print, "LYME REGIS", "W. Buckland, 1829, reporting what she told him", "fish scales", "bones", "ichthyosaur backbone", "1829", "COPROLITES", "= fossil dung", "in the belly", "fossil dung", "check where it lies", the CTA.
- **Depth and meaningful motion:** the stone shrinking into the rib cage; prints settling; highlighter strokes timed to the words; a leader from the stone to her words; a dive into the stone; a crack, the halves parting and the section rising; rings on scales and vertebrae; clippings arriving in reading order.
- **Transitions:** hard cut + flash, push, dive, push, page turn, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 649 px, x 145–855); 16 groups of at most 2 lines.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −2.0 dBTP true peak, LRA 2.7.
- **Clipping:** sample peak −1.99 dBFS, flat factor 0; audio md5 `03c24039f83ebebb8ea139d2f4b22309`.
- **First frame:** equals the thumbnail (1.49/255, H.264 only); the thumbnail equals the candidate B render (0.42/255; signature and grain only); mean luminance 85.9/255; glow from 0.00 s; narration placed at 0.05 s (first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 16 groups of at most 2 lines; plate x 145–855, y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.02–0.06 s after its placement; no sentence overlaps the next (S6 ends 22.98, S7 starts 23.30).
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): word for word except "bees or" (bezoar), "ichthyosores" (once), "copper lights" (coprolites) and "RM" (Aarambh);
  - small.en, no prompt: word for word except "bezor" and "R.U.M.B" (`qa/asr_small_crosscheck.txt`);
  - small.en with a name prompt: exact (it appends a stray "ichthyosaur," after the end, a prompt echo).
- **Sync** (`qa/sync.txt`), 28 events, including:
  - the stone sinking into the ribs from 2.32 on "inside" (2.42);
  - the Lyme highlight at 4.87 on "Collectors" (4.92); the stamp at 5.49 on "Lyme" (5.54); "Bezoar stones" at 6.20 on "bezoar" (6.28);
  - the stone in the ribs and "within the ribs …" at 8.40 on "belly" (8.52); "of almost every perfect skeleton" at 8.80 on "almost" (8.90);
  - the crack at 11.08 and split at 11.18 on "Broken open" (11.18–11.72); scale rings at 12.24 on "fish" (12.34); "bones" at 13.02 on "bones" (13.12);
  - vertebra rings at 14.64 on "bones" (14.74); the smaller ichthyosaur at 15.28 on "smaller" (15.38);
  - "1829" at 16.88 on "1829" (17.00); "W. BUCKLAND" at 18.48 on "William" (18.54); "Coprolites" at 19.52 on "coprolites" (19.62); "Fossil Fæces" at 20.88 on "fossil" (20.98); her name and portrait at 21.76 on "crediting" (21.86);
  - "in the belly" at 23.74 on "where" (23.84); "fossil dung" at 25.14 on "what" (25.26); the card at 25.45 on "is" (25.50).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (37 frames incl. t = 0, every transition and the ending).
- **Fixes:**
  - **Before the full render:**
    - the two thumbnail rounds above;
    - the document crops were too small to read on a phone, so each became one-line clippings at about 1:1 scale (Buckland's paragraph, her three lines, the title, byline, read date and credit);
    - highlighter extents were re-measured on a pixel grid of each page;
    - the portrait moved clear of the cover stone; the "smaller ichthyosaur" was enlarged and its leader routed below the pill.
  - **After the first full render:** the page turn into the 1829 page revealed an empty page for 0.3 s, so the read-date clipping now arrives with the turn. The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done. "Bezoar" is voiced BEE-zor (one common English pronunciation).
- **Portrait:** the same NHM painting as episode 21 (the only period portrait; the 1847 Donne copy could not be fetched because Commons' image server refused this session's downloads).
- **Archival treatment:** "broken open" combines two of Buckland's figures (see the claim map); the skeleton is Conybeare's 1824 restoration (right half of a fold-out plate), not a specimen she found.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
