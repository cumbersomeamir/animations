# 48 — English-34 30 s #01: Alexander Fleming and the mould that dissolved his germs, "WHAT KILLED THE GERMS?" (fifteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-09-english-34 (the user's brief "Batch 34 • 2026-12-09-english-34 • aarambh"; worked on 2026-12-09)
- **Video:** `videos/aarambh/production/30s/2026-12-09-english-34/aarambh-30s-english34-01.mp4`
  - sha256 `54875a5f7e0312c876e45da2ac4224fc7cfba7f1e2b2d19772018991670047b0`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-09-english-34/aarambh-30s-english34-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate A)
  - sha256 `557befe6c5e0d9d3e235bc3de06b0b8abc8ed0bc74c0bd334384e0fc84765e10`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "Percy Spencer and the experiments that led to microwave cooking. Verify the popular candy-bar anecdote and use cleared portraiture with distinct VOX scrapbook pages."
- **Repeat rule:** "Check the branch and actual episode history, then substitute a fresh verified same-genre subject if this repeats a delivered episode. Retain approved app-specific creative format and feedback."
- **Cover:** compare two truthful first-frame thumbnail concepts at 160 px and use the stronger one as frame zero, with immediate visual tension, a single focal point and spare large text.
- **Structure:** hook, buildup and visual proof, practical payoff, short relevant CTA.
- **Keep:** English narration and English upper safe-area captions only; original or licensed music below voice; sparse text; purposeful motion.
- **Deliverable:** exactly 30.000 s at 1080x1920 H.264/yuv420p with AAC; check full decode, frames, audio and captions; commit and push the finished MP4 and first-frame thumbnail to this app branch without overwriting previous deliveries, at `videos/aarambh/production/30s/2026-12-09-english-34/aarambh-30s-english34-01.mp4`; report commit, paths and QA.

## Pre-flight (2026-12-09)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, clean, at `c42a402` (english-33, record 47).
- **No active work;** no `2026-12-09-english-34` folder existed; it was created after `test ! -e`. 57 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (repeat found; topic replaced)
- **Delivered history:** episode 11 (english-09, record `22`) was "Percy Spencer, radar magnetrons and microwave cooking (U.S. Patent 2,495,429)", including the candy-bar story attributed and contrasted with his dated patent. Spencer was also suggested for episode 30 (english-28) and replaced there by Pasteur. A third treatment would repeat episode 11.
- **Replacement:** Alexander Fleming (1881–1955) and the 1928 observation behind penicillin, told from his own 1929 paper. A grep for fleming, penicillin, goodyear and vulcani over `videos/aarambh` found nothing in any delivered episode.
- **Same genre and angle:** a famous scientist, a famous "lucky accident" story, checked against the person's own record (as episode 11 checked the candy bar against Spencer's patent), with a practical lesson.
- **Substantially different:** a different person, field and object (a culture plate, not a magnetron); a different proof (his photograph and drawing of the plates); a new lesson ("when something odd happens at work, don't ignore it; test it"). Nearest earlier subjects: Pasteur (ep 30, broth and dust) and Tu Youyou (ep 26, a medicine from a plant); neither shares the person, object or mechanism.
- **Also considered:** Charles Goodyear and the hot-stove story (vulcanised rubber). Set aside because his patent has no drawing and no cleared image would give a strong cover object.
- **Popular anecdote, checked:** the familiar version says Fleming came back from a holiday to an untidy bench and found a mould killing germs on a forgotten dish. His 1929 paper confirms the core: culture-plates "set aside on the laboratory bench", "necessarily exposed to the air", "contaminated", and "around a large colony of a contaminating mould the staphylococcus colonies became transparent and were obviously undergoing lysis". In 1945 he called it "a chance observation". The paper says nothing about a holiday, an open window or a tray of discarded plates; those details were not used. The usual retelling also skips that Florey and Chain's team made it a medicine, which the episode adds.

## Verification (what is documented)
- **Primary, read directly:**
  - **[P1929]** A. Fleming, "On the antibacterial action of cultures of a penicillium, with special reference to their use in the isolation of B. influenzæ", British Journal of Experimental Pathology 10(3):226–236 (received 10 May 1929), Internet Archive scan of the June 1929 issue (PDF pp. 38–50), read on the page images:
    - p. 226: "While working with staphylococcus variants a number of culture-plates were set aside on the laboratory bench and examined from time to time. In the examinations these plates were necessarily exposed to the air and they became contaminated with various micro-organisms. It was noticed that around a large colony of a contaminating mould the staphylococcus colonies became transparent and were obviously undergoing lysis (see Fig. 1)."
    - p. 226: broth in which the mould had grown "had acquired marked inhibitory, bactericidal and bacteriolytic properties to many of the more common pathogenic bacteria"; the colony is "a white fluffy mass … the centre becoming dark green"; in broth "a white fluffy growth changing in a few days to a dark green felted mass. The broth becomes bright yellow".
    - p. 227: 'the rather cumbersome phrase "Mould broth filtrate," the name "penicillin" will be used.'
    - Plate: Fig. 1, "Photograph of a culture-plate showing the dissolution of staphylococcal colonies in the neighbourhood of a penicillium colony" (labels "Penicillium colony.", "Staphylococci undergoing lysis.", "Normal staphylococcal colony."); Fig. 2, his drawing of a plate with "Penicillin imbedded in culture medium" and streaks of B. coli, staphylococcus, streptococcus, pneumococcus, gonococcus, B. diphtheriae and B. influenzae.
    - p. 236 summary: "it may be an efficient antiseptic for application to, or injection into, areas infected with penicillin-sensitive microbes."
  - **[NOBEL-L]** A. Fleming, "Penicillin", Nobel Lecture, 11 December 1945 (nobelprize.org PDF): "penicillin appeared in 1928"; "The origin of penicillin was the contamination of a culture plate of staphylococci by a mould"; "penicillin started as a chance observation. My only merit is that I did not neglect the observation and that I pursued the subject as a bacteriologist"; Chain and Florey "succeeded in concentrating penicillin"; "Their results were first published in 1940".
- **Institutional:**
  - **[NOBEL]** NobelPrize.org, Physiology or Medicine 1945: Fleming, Chain and Florey "for the discovery of penicillin and its curative effect in various infectious diseases".
  - **[FLOREY]** NobelPrize.org, Sir Howard Florey, biographical: Professor of Pathology at Oxford from 1935; "In 1939, Florey and Chain headed a team of British scientists … the successful small-scale manufacture of the drug from the liquid broth in which it grows. In 1940 a report was issued describing how penicillin had been found to be a chemotherapeutic agent capable of killing sensitive germs in the living body."
- **Not reachable:** PubMed Central and Europe PMC copies of the 1929 paper were behind bot checks; they were not worked around. The Internet Archive scan of the journal issue was used instead. The ACS landmark page was also blocked; it was not needed.

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Candidate A, "WHAT KILLED / THE GERMS?":** an original illustration of the dish his paper describes, lit on deep green: golden colonies, a white fluffy mould dark green at the centre, the nearest colonies already transparent rings.
- **Candidate B, "MOULD / VS GERMS":** his real Fig. 1 photograph in a warm duotone, clipped to the plate, the mould lit.
- **Round 1:** A's cleared zone was subtle at 160 px, so the mould and zone were enlarged, the zone darkened, the ghost rings brightened and more colonies faded at frame 0.
- **Final at 160 px:** subject-region luminance A mean 76.4, sd 44.5; B mean 53.0, sd 42.4 (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: A.** One lit object with a bright mould and a ring of fading colonies (the tension); B is dark at 160 px, its colonies are specks and the figure's leader lines cross it. The hook animates the same dish; the real photograph arrives as proof at 5.66 s.

## First frame (rule)
- **Frame 0 (t = 0):** candidate A, the lit dish, "WHAT KILLED" cream / "THE GERMS?" gold.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 58.2/255; a glassy shimmer and soft bell from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s; his portrait arrives at 2.10 s, with his name.
- **Promise and payoff:** "what killed the germs?" is answered at 3.95–7.49 s (the mould; his photograph and its label "Staphylococci undergoing lysis") and named at 16.70 s ("penicillin").

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.78 | "Something was dissolving the germs on Alexander Fleming's dish." | frame-0 composition; the fading spreads outward from the mould (0.65–3.72); the headline fades (1.49); his 1943 portrait (IWM TR 1468) pops in on "Alexander" (2.10) |
| build | 3.95–7.49 | "Right around a stray mould, the colonies had turned see-through." | dive into the dish onto the mould (3.65–4.07); a gold ring around the cleared zone (4.20); pill "mould" (4.90); his 1929 Fig. 1 photograph lands (5.66); its printed label "Staphylococci undergoing lysis." highlighted (6.62) |
| proof 1: the record | 7.60–11.65 | "Fleming later called it a chance observation, but he didn't ignore it." | slide (7.27–7.58) to a scrapbook page: Fleming at his bench (IWM D 17801); pill '"a chance observation"' (8.80); his 1929 paper (title, name) lands (10.18); "ALEXANDER FLEMING" highlighted (10.78) |
| proof 2: the tests | 11.85–17.50 | "He grew the mould in broth and tested its juice on many germs. He named it penicillin." | push (11.55–11.82) to a broth flask: a white mould mat spreads (11.98), turns dark green, the broth turns bright yellow (12.87); a drop dives (13.60–13.98) into his Fig. 2; the penicillin strip lit (14.18); seven germ streaks swept one by one from the plate's edge toward the strip, many stopping short (14.46–15.8); his line 'name "penicillin" will be used.' lands (16.03), "penicillin" highlighted (16.65) |
| payoff | 17.60–21.91 | "In 1940, an Oxford team concentrated it into a medicine." | page turn (17.33–17.63); stamp "1940 / OXFORD" (17.72); the broth pours down into a small vial (19.92); the vial glows (21.24) |
| lesson | 22.00–26.03 | "Lesson: when something odd happens at work, don't ignore it. Test it." | slide (21.67–22.00): Fleming holding a culture dish (1943); the dish ringed on "odd" (23.14); card "don't ignore it" (24.26) flips to "test it" (25.58) |
| CTA | 27.05–29.82 | "Download Aarambh to support livelihood tools." | CTA slide (26.65–27.05): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 74 words)
1. Something was dissolving the germs on Alexander Fleming's dish. (0.05)
2. Right around a stray mould, the colonies had turned see-through. (3.95)
3. Fleming later called it a chance observation, but he didn't ignore it. (7.60)
4. He grew the mould in broth and tested its juice on many germs. He named it penicillin. (11.85)
5. In 1940, an Oxford team concentrated it into a medicine. (17.60; TTS text "In nineteen forty")
6. Lesson: when something odd happens at work, don't ignore it. Test it. (22.00)
7. Download Aarambh to support livelihood tools. (27.05; the established CTA take)
- **No phoneme overrides.** "mould" is voiced /moʊld/ (both ASR models write the US spelling "mold" without a prompt).

## Sources (accessed 2026-12-09)
- **[P1929]** A. Fleming, Br J Exp Pathol 10(3):226–236 (1929); scan of the issue: https://archive.org/details/sim_international-journal-of-experimental-pathology_1929-06_10_3
- **[NOBEL-L]** A. Fleming, "Penicillin", Nobel Lecture, 11 December 1945: https://www.nobelprize.org/uploads/2018/06/fleming-lecture.pdf
- **[NOBEL]** https://www.nobelprize.org/prizes/medicine/1945/summary/
- **[FLOREY]** https://www.nobelprize.org/prizes/medicine/1945/florey/biographical/
- **[IWM1]** Wikimedia Commons, "Synthetic Production of Penicillin TR1468.jpg" (Imperial War Museums TR 1468, 1943; public domain, UK Crown copyright expired)
- **[IWM2]** Wikimedia Commons, "Professor Alexander Fleming at work in his laboratory at St Mary's Hospital, London, during the Second World War. D17801.jpg" (IWM D 17801; public domain)

## Claim map (documented, interpretive, illustrative)
- **"Something was dissolving the germs on Alexander Fleming's dish"**: [P1929] "staphylococcus colonies became transparent and were obviously undergoing lysis" (lysis = dissolving); "bacteriolytic"; [NOBEL-L] "a culture plate of staphylococci". Cover "WHAT KILLED THE GERMS?": [P1929] "bactericidal and bacteriolytic".
- **"Right around a stray mould, the colonies had turned see-through"**: [P1929] "around a large colony of a contaminating mould … became transparent"; Fig. 1. "Stray" = a contaminant; [P1929] the plates were "exposed to the air" and the penicillium "is not uncommon in the air of the laboratory".
- **"Fleming later called it a chance observation, but he didn't ignore it"**: [NOBEL-L] "penicillin started as a chance observation. My only merit is that I did not neglect the observation". His 1929 paper is shown as the evidence that he followed it up.
- **"He grew the mould in broth and tested its juice on many germs"**: [P1929] "broth in which the mould had been grown … had acquired marked inhibitory, bactericidal and bacteriolytic properties to many of the more common pathogenic bacteria"; Fig. 2 and the tables test many microbes. "Juice" = his "mould broth filtrate". Not every germ was stopped (B. coli and B. influenzae grow up to the strip in Fig. 2); the script says "tested … on many germs", not "killed them all".
- **"He named it penicillin"**: [P1929] p. 227 'the name "penicillin" will be used'.
- **"In 1940, an Oxford team concentrated it into a medicine"**: [NOBEL-L] Chain and Florey "succeeded in concentrating penicillin … Their results were first published in 1940"; [FLOREY] Florey, Professor of Pathology at Oxford, and Chain headed the team from 1939; the 1940 report showed it "capable of killing sensitive germs in the living body"; [NOBEL] the 1945 prize cites "its curative effect in various infectious diseases".
- **Lesson:** interpretive and practical, in his own terms ("I did not neglect the observation").
- **Illustrative:** the dish (colours from his paper's description; the layout is not his plate), the flasks and the pour into a vial (a picture of "concentrated"); the "1940 / OXFORD" stamp.
- **Not voiced:** the holiday, the open window and the tray of discarded plates (not in his paper); "the first antibiotic" (contested framing); "saved millions" (no number checked here).

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** his 1929 paper's pages (title, naming line, Fig. 1 photograph, Fig. 2 drawing); two IWM photos of Fleming.
- **Look:** deep-green and warm-brown backgrounds, cream paper pages, gold accents; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words beyond the period print: the 3-word hook, "mould", '"a chance observation"', "1940 / OXFORD", "don't ignore it" → "test it", the CTA.
- **Meaningful motion:** colonies fading outward from the mould; a dive into the dish; a ring around the cleared zone; the real photograph landing on the illustration; mould spreading on broth; germ streaks swept toward the strip, stopping short; broth shrinking into a glowing vial; a card that flips.
- **Transitions:** dive, slide, push, dive (drop), page turn, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 669 px, x 135–865); 14 groups of at most 2 lines.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 7,605,434 bytes.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −2.0 dBTP true peak, LRA 2.8.
- **Clipping:** sample peak −2.01 dBFS, flat factor 0; audio md5 `b9a6f6f8d296af4aeccc77ed612ffeaf`.
- **First frame:** equals the thumbnail (1.52/255, H.264 only); the thumbnail equals the candidate A render (0.41/255; signature and grain only); mean luminance 58.2/255; narration placed at 0.05 s (first window above −34 dBFS at 0.09 s).
- **Captions** (`qa/caption_bounds.txt`): 14 groups of at most 2 lines; plate x 135–865, y 300–460; first caption at 0.22 s.
- **Narration:** placements 0.05 / 3.95 / 7.60 / 11.85 / 17.60 / 22.00 / 27.05 s; clip ends 3.78 / 7.49 / 11.65 / 17.50 / 21.91 / 26.03 / 29.82 s; no overlaps.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): word for word except "mold" (mould) and "RM" (Aarambh);
  - small.en, no prompt: word for word except "mold" and "R.U.M.B." (Aarambh);
  - small.en with a name prompt: exact (`qa/asr_small_crosscheck.txt`).
- **Sync** (`qa/sync.txt`), 30 events; each cue lands within 0.20 s of its word (0.05–0.20 s before; the headline fade is 0.05 s after "germs"); transitions start 0.3–0.65 s ahead and finish at the sentence onsets. Including: dissolving 0.65 on "dissolving" (0.80); portrait 2.10 on "Alexander" (2.22); ring 4.20 on "around" (4.30); "mould" 4.90 (5.00); Fig. 1 5.66 on "colonies" (5.86); label 6.62 on "see-through" (6.72); pill 8.80 on "chance" (8.90); paper 10.18 on "but" (10.30); name 10.78 on "ignore" (10.88); mould mat 11.98 on "grew" (12.08); strip 14.18 on "juice" (14.30); streaks 14.46 on "on many germs" (14.56); naming line 16.03 on "named" (16.18); "penicillin" 16.65 (16.70); stamp 17.72 on "1940" (17.82); pour 19.92 on "concentrated" (20.02); vial 21.24 on "medicine" (21.34); ring 23.14 on "odd" (23.24); card 24.26 on "don't" (24.36); flip 25.58 on "Test" (25.66).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (41 frames incl. t = 0, every transition and the ending).
- **Fixes before the full render:**
  - the cover round above;
  - the naming clipping was re-cut to its single line (the first crop caught the line above), and the highlight set from measured word boundaries;
  - covers that hid the Fig. 2 streaks showed seams, so the streaks are kept as printed and a gold highlighter sweeps each one toward the strip instead;
  - the flask's mould mat became a fluffy band, and the "1940 / OXFORD" stamp was moved clear of the droplet arc.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps and audio statistics; no human listening was done.
- **Images:** the dish, flasks and vial are illustrations; the 1940 Oxford work has no cleared image here, so it is shown with a stamp and the flask-to-vial graphic. Fig. 1 is a 1929 halftone seen through a microfilm scan, so it is dark and grainy.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
