# 45 — English-31 30 s #01: Janaki Ammal and the sugarcane × maize hybrid, "THE SECRET IN CANE" (twelfth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-04-english-31 (the user's brief "NEXT EPISODE — English batch 31, authorized 4 December"; worked on 2026-12-04)
- **Video:** `videos/aarambh/production/30s/2026-12-04-english-31/aarambh-30s-english31-01.mp4`
  - sha256 `8cc7695c0c2ee75d67fb47acbb02282c943043fa7c84575b167d1bb612cf0fe5`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-04-english-31/aarambh-30s-english31-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate A)
  - sha256 `17b53a24780c5cfed897e38cccaff9340efdac10a1738eb05b6ded5a2b6bcf19`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "How Janaki Ammal's chromosome research helped explain sugarcane traits." Verify the historical achievement from authoritative sources and use a cleared portrait.
- **Cover:** "a glowing sugarcane cross-section beside her portrait, THE SECRET IN CANE." Two visually distinct frame-zero candidates, chosen at 160 px for immediate legibility, one striking subject, bold contrast and a 2–5 word truthful hook; pay off the promise in the opening shot.
- **Replacement rule:** "Check actual delivered topic history. If repeated choose an unrelated verified subject in the established app genre."
- **Keep:** approved app-specific visuals, current brand, latest feedback and the supported CTA; English narration and captions; safe upper captions; sparse type; meaningful motion; original or licensed music. Verify all claims.
- **Deliverable:** a real 30.000 s 1080x1920 H.264/yuv420p AAC MP4 with a first-frame thumbnail, sources and QA (full decode, captions, audio); push `videos/aarambh/production/30s/2026-12-04-english-31/aarambh-30s-english31-01.mp4` to `claude-video/aarambh`. Exactly one new episode; preserve earlier outputs; let active prior work finish. No paid APIs, Blender or social publishing.

## Pre-flight (2026-12-04)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `d73bbfc` (english-30, record 44).
- **No active work** (no render, ffmpeg, audio or TTS processes); no `2026-12-04-english-31` folder existed; it was created after `test ! -e`. 58 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical to batch 30 (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (not repeated)
- A grep for janaki, ammal, sugarcane, "sugar cane", chromosom, saccharum and botanist over `videos/aarambh` found nothing, and the episode log in `11` (32 episodes) has no botanist, no sugarcane and no chromosome story. The brief's topic was therefore kept.
- **Same genre:** a real scientist, a cleared portrait, real archival material (her portrait and signature), one question answered with one tangible, countable mechanism.
- **Lesson:** "to explain the outside, count what's inside". This differs from Harvey's "trust what you can test" (30), the Wrights' "test it small first" (29) and Pasteur's "separate the suspects" (28).

## Choosing the story (what "helped explain sugarcane traits" can truthfully mean)
- **Authoritative sources found:** the INSA biographical memoir (her career and sugarcane cytogenetics) and her own 1972 *Heredity* paper with D. Jagathesan and T. V. Sreenivasan (the sugarcane × maize hybrid). Both were read in full.
- **Popular claims not voiced:** that she "sweetened a nation" or bred high-yielding Indian sugarcane varieties. These come from secondary sources (Smithsonian magazine, Wikipedia citing a popular book); the Smithsonian page was blocked here and the ICAR-SBI site was unreachable, so neither was verified against a primary or institutional source.
- **Chosen story:** the 1938 sugarcane × maize cross. Every step is documented in the two sources read: one seedling, its chromosome count (40 + 10 + 2), the count matching both parents' halves, and the later finding that irregular cell division probably restricted its growth. That last step is the "trait explained by chromosomes".

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Common to both:** the brand palette (deep green, gold, cream); the same hook "THE SECRET / IN CANE" (4 words, Inter 800 up to 168 px, cap height about 18 px at 160 px wide); her 1938 portrait as a taped print cropped to face and collar.
- **Candidate A, "CUT CANE":** a giant cane stalk comes at the viewer; its cut face glows gold-white from within, with light rays and five glowing gold chromosomes in the pith (dark, dramatic).
- **Candidate B, "LENS":** a flat, face-on cross-section on a bright cream field; a gold magnifying lens reveals glowing chromosomes in a cell (bright, graphic).
- **Round 1 (both revised):** A's node rings were thin and its chromosomes too small; B's lens showed a green blob. A got bolder node bands, cylinder shading, larger chromosomes and a bigger portrait; B got twelve larger chromosomes.
- **Round 2:** subject-region luminance at 160 px: A mean 151.7, sd 59.7; B mean 171.3, sd 44.9. A's lower-left-to-upper-right diagonal repeated episode 30's arm, so A was mirrored (stalk receding to the upper left, portrait bottom-left): final A sd 60.1 (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: A.**
  - It has the strongest tonal separation (a glowing face on deep green), one dominant subject, a bold silhouette and depth.
  - It is the briefed cover, and the glowing chromosomes make "the secret" literal and truthful.
  - B's cream halo repeats episode 29's cover device; mirrored A also stands apart from episode 30.
  - The first line ("Janaki Ammal counted the chromosomes inside sugarcane cells.") pays it off at once.
- **Export:** only A is exported. B exists as a comparison render in `build/cand` (git-ignored) and in the grid; its lens returns in the lesson scene.

## First frame (rule)
- **Frame 0 (t = 0):** candidate A: the stalk, its glowing cut face with gold chromosomes, light rays, her portrait, "THE SECRET / IN CANE".
- **Promise and payoff:** the hook animates the same cane: the glowing face opens into a cell (0.97 s) and a counter runs to 80 chromosomes as they appear (1.12–3.66 s).
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 96.5/255; a soft shimmer from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.91 | "Janaki Ammal counted the chromosomes inside sugarcane cells." | frame-0 composition with a slow push-in; the face opens into a cell; chromosomes appear as a counter runs 0 → 80 ("chromosomes") |
| question | 4.30–5.88 | "Could sugarcane cross with maize?" | hard cut with flash (4.24): a cane and a maize plant side by side ("sugarcane", "maize"); "×" lights up (4.88); "?" (5.38) |
| proof 1: the cross | 6.25–9.96 | "In 1938, she tried. One seedling survived." | push (5.95–6.20) to a cream page: her portrait (light sweep) and signature; stamp "1938 / COIMBATORE" (6.36); maize pollen drifts onto a cane flower ("maize pollen", 7.42); one seedling sprouts in a pot ("1 seedling", 8.50) |
| proof 2: the count | 10.35–14.30 | "It held forty cane chromosomes, ten from maize, and two extras." | dive into the seedling (10.00–10.32): its cell; 40 green chromosomes ("40 … cane", 10.67), 10 gold ("+ 10 … maize", 12.39), 2 coral ("+ 2 … extras", 13.37); "= 52" (13.98) |
| proof 3: both parents | 14.70–17.37 | "The count matched both parents: a true hybrid." | page turn (14.35–14.70): "cane: 80" and "maize: 20 + 2"; arrows "half: 40" (14.99) and "half: 10 + 2" (15.23) deliver the hybrid cell, "52 = 40 + 10 + 2"; stamp "TRUE HYBRID" (16.49) |
| trait explained | 17.75–22.68 | "Later, she and colleagues found that uneven cell division likely held back its growth." | push (17.45–17.70): "their 1972 study"; a dividing cell pulls apart; one chromosome lags and turns coral: "UNEVEN DIVISION" (19.71); the short, many-shooted hybrid with "likely" (20.88) and a down arrow "held back" (21.45) |
| payoff | 23.00–26.14 | "Lesson: to explain the outside, count what's inside." | slide (22.65–23.00) to a cream page: a cane plant ("outside", 24.21); a lens over its stalk shows the chromosomes ("inside", 24.97); card "count what's inside" (25.57, held to 26.7) |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 67 words)
1. Janaki Ammal counted the chromosomes inside sugarcane cells.
2. Could sugarcane cross with maize?
3. In 1938, she tried. One seedling survived.
4. It held forty cane chromosomes, ten from maize, and two extras.
5. The count matched both parents: a true hybrid.
6. Later, she and colleagues found that uneven cell division likely held back its growth.
7. Lesson: to explain the outside, count what's inside.
8. Download Aarambh to support livelihood tools.

- **TTS-only spelling:** "Aa-rumbh". **Phoneme override:** "dʒænˈæki ˈæməl" → "dʒˈɑːnəki ˈæməl" (JAH-nuh-kee).
- **Drafting changes:** the first draft ran about 2 s long (S1–S7 26.1 s), so "hidden", "really" and "Decades" were cut and S3/S4 shortened. S6 gained "that" ("found that uneven cell division …") because the narrator paused after "division" and the sentence otherwise read like a list.

## Sources (accessed 2026-12-04)
- **INSA (Indian National Science Academy) Biographical Memoir, "Edavaleth Kakkat Janaki Ammal (1897–1984)"**: https://www.insaindia.res.in/BM/BM13_8808.pdf (PDF, text read with `pdftotext`).
  - "taking up the position of Geneticist in 1934 at the internationally well known Sugarcane Breeding Station (now Sugarcane Breeding Institute) at Coimbatore. She worked here during the years 1934-39. She initiated and did pioneering cytological work on sugarcane and allied species."
  - "She laid the foundation for cytogenetical studies on Saccharum and allied genera, including interspecific and intergeneric hybrids."
  - "Another interesting intergeneric cross that she successfully made was between S officinarum (Vellai) with 2n = 80 chromosomes and the sweet corn Zea mays (golden beauty) with 2n = 20 + B chromosomes. Two seedlings were obtained from the above cross of which one survived". The hybrid "flowered after 40 years during the seventies and its hybrid nature was again confirmed from floral studies".
  - Her publication list includes "A Saccharum × Zea Cross", *Nature* 142, 618–619 (1938) and "Intergeneric hybrids of Saccharum. Saccharum × Zea", *J. Genetics* 41 (1941).
- **E. K. Janaki Ammal, D. Jagathesan and T. V. Sreenivasan, "Further studies in Saccharum-Zea hybrid. I. Mitotic studies", *Heredity* 29 (1972), 141–142** (received 2 August 1971): https://www.nature.com/articles/hdy197213 (free PDF, read with `pdftotext`).
  - "The same variety of S. officinarum was pollinated with Zea mays var. Golden Beauty which had two additional B chromosomes, by E. K. Janaki Ammal in 1938. A single seedling was the outcome. It had 52 chromosomes, being the sum of the haploid complements of Saccharum (n = 40) and of Zea (n = 10) with the two B chromosomes of maize".
  - "Tillering was most abundant and the plant which was clonally propagated survived 30 years but without producing any inflorescence."
  - "S. officinarum var. Vellai has 80 somatic chromosomes".
  - "Anaphase was seen in 133 cells and out of these 85 were normal. Others showed abnormalities such as bridges in 40 cells, fragments and lagging chromosomes."
  - Summary: "A hybrid between sugarcane and maize, perhaps the widest plant cross ever made, was raised in 1938. It had the expected 40+10 chromosomes and in addition two B chromosomes." "Growth was probably restricted by irregular mitosis."
- **Not read (cited only through the two sources above):** the 1938 *Nature* letter and the 1941 *J. Genetics* paper (nature.com paywall; the access agent was redirected to a login). Smithsonian magazine's profile (blocked by a bot check) and ICAR-SBI pages (host unreachable through the proxy) were also not read.
- **Images (Wikimedia Commons file pages read via the API and raw wikitext):**
  - "E K Janaki Ammal.jpg" (454x594): "Source=The Modern Review. February 1938", author unknown, `{{PD-India}}`.
  - "Janaki Ammal's signature.png" (212x48): "obtained from the guest book of John Innes, John Innes Archives", `{{PD-signature|India}}`.
  - Rejected: "Botanist Janaki Ammal.jpg", a historical photograph ("Janaki at University of Michigan") uploaded in 2020 as `{{own}}` under CC BY-SA 4.0; the own-work claim is implausible, so it is not cleared.

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - she counted chromosomes in sugarcane (INSA: "pioneering cytological work on sugarcane"; "cytogenetical studies on Saccharum");
  - she crossed sugarcane (S. officinarum Vellai) with maize pollen in 1938, at the Sugarcane Breeding Station, Coimbatore (Heredity; INSA, 1934–39);
  - one seedling survived (INSA: two obtained, one survived; Heredity: "A single seedling was the outcome");
  - 40 chromosomes from cane, 10 from maize, plus two B chromosomes of maize = 52 (Heredity);
  - the parents: Vellai 2n = 80; maize 2n = 20 plus two B chromosomes (Heredity; INSA);
  - abundant tillering (many shoots); irregular divisions (bridges, lagging chromosomes) and "Growth was probably restricted by irregular mitosis" (Heredity 1972, with colleagues).
- **Interpretive:**
  - "The count matched both parents: a true hybrid" = Heredity's "the expected 40+10 chromosomes" (each parent's half) and INSA's "its hybrid nature was again confirmed";
  - "two extras" = the two maize B chromosomes;
  - "likely" = "probably"; "held back its growth" = "growth was … restricted";
  - "Later" = the 1971–72 study ("their 1972 study" on screen);
  - the lesson generalises her method: explain a plant's traits by counting its chromosomes.
- **Illustrative:**
  - the hook's count to 80 shows noble cane's number (Vellai 2n = 80) as an example of what she counted;
  - all cells, chromosome shapes, colours and positions; the pollen arc; the pot; the clump; the dividing cell;
  - the cane flower plume and the maize plant are generic drawings.
- **Deliberately not claimed:**
  - that she bred commercial or high-yielding varieties or "sweetened" Indian sugar (secondary claims, not verified here);
  - that the hybrid was useful in farming (it was sterile; it flowered only after gibberellin treatment in 1969–70);
  - that chromosomes explain why it did not flower (the 1972 paper ties non-flowering to the inflorescence staying inside the leaf, not to chromosomes);
  - any biography beyond the work (degrees, honours), which was not needed.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** her 1938 portrait (cover print and 1938 page, with a light sweep) and her signature (1938 page).
- **Look:** deep-green backgrounds, cream paper pages, gold accents; cane greens, maize gold and a coral accent for the extras and the lagging chromosome; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 4-word hook, the counter and "chromosomes", "sugarcane", "maize", "×", "?", "1938 / COIMBATORE", "maize pollen", "1 seedling", "40 + 10 + 2 = 52", "cane", "maize", "extras", "cane: 80", "maize: 20 + 2", "half: 40", "half: 10 + 2", "52 = 40 + 10 + 2", "TRUE HYBRID", "their 1972 study", "UNEVEN DIVISION", "likely", "held back", "outside", "inside", "count what's inside", plus the spoken caption.
- **Depth and meaningful motion:** a stalk receding in perspective with light rays; the cut face opening into a cell; chromosomes appearing as they are counted; swaying plants; pollen drifting; a seedling growing; a dive into its cell; groups of chromosomes arriving; halves flowing from each parent; a cell dividing with a lagging chromosome; a lens revealing the inside.
- **Transitions:** hard cut + flash, push, dive, page turn, push, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 649 px, x 145–855).

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −2.0 dBTP true peak, LRA 2.8.
- **Clipping:** sample peak −1.99 dBFS, flat factor 0; audio md5 `9a1f117c9d88fe64e77dc6a416075025`.
- **First frame:** equals the thumbnail (1.54/255, H.264 only); the thumbnail equals the candidate A render (0.43/255; signature and grain only); mean luminance 96.5/255; shimmer from 0.00 s; narration placed at 0.05 s (first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 15 groups of at most 2 lines; plate x 145–855, y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.02–0.04 s after its placement.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): matches the script word for word except the names ("Johnocky Amel", "RM") and "sugar cane" split in two;
  - small.en, no prompt: word for word except "Johnickie Ammel" and "Rump" (`qa/asr_small_crosscheck.txt`);
  - small.en with a name prompt ("Janaki Ammal. Aarambh."): exact.
- **Sync** (`qa/sync.txt`), 29 events, including:
  - the cell opening at 0.97 and the counter from 1.12 on "counted" (1.02), reaching 80 at 3.66 after "cells" (3.46);
  - "×" at 4.88 on "cross" (4.98); "?" at 5.38 on "maize" (5.48);
  - the 1938 stamp at 6.36 on "1938" (6.46); the pollen at 7.42 on "she tried" (7.52); the seedling at 8.50 on "One" (8.60);
  - 40 at 10.67 on "forty" (10.82); + 10 at 12.39 on "ten" (12.54); + 2 at 13.37 on "two" (13.52); = 52 at 13.98 after "extras" (13.78);
  - the halves at 14.99 on "matched" (15.14) and 15.23 on "both" (15.38); TRUE HYBRID at 16.49 on "true" (16.64);
  - UNEVEN DIVISION at 19.71 on "uneven" (19.86); "likely" at 20.88 on "likely" (20.98); "held back" at 21.45 on "held" (21.60);
  - "outside" at 24.21 on "outside" (24.36); the lens at 24.97 on "count" (25.12); the card at 25.57 on "inside" (25.62).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (33 frames incl. t = 0, every transition and the ending); the parents page checked at 14.75, 15.5, 16.0 and 16.9.
- **Fixes:**
  - **Before the full render:**
    - two thumbnail rounds and the mirror (see above);
    - the hook's cell enlarged; the 1938 page's plants enlarged and "1 seedling" moved off the maize;
    - on the parents page, "52" over the busy cell became a pill below it;
    - an unsourced dashed "full height" comparison was removed from scene 6;
    - the lesson's "outside" label moved clear of the card.
  - **After the first full render:**
    - the dive drew over the previous frame without clearing it (a ghost appeared in out-of-order stills; in sequence it was the previous frame), so the canvas is now cleared first;
    - the hybrid cell and "52 = 40 + 10 + 2" showed before the arrows delivered the halves, so they now arrive after the second arrow.
    - The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done. The name pronunciation (JAH-nuh-kee AM-uhl) is an anglicised approximation.
- **Portrait clearance:** public domain in India (`PD-India`); the US status was not established (possible URAA restoration of a 1938 Indian photograph). See the batch README before any US-targeted use.
- **Sources:** the 1938 *Nature* letter was not read (paywall); its content enters only through her own 1972 paper and the INSA memoir. Popular claims about her sugarcane varieties were not verified and not used.
- **Simplifications:** schematic cells and chromosomes; the "inside / outside" lesson is a generalisation of her method.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
