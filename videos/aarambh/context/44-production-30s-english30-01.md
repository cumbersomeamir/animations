# 44 — English-30 30 s #01: William Harvey and the one-way valves, "ONE WAY ONLY" (eleventh episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-03-english-30 (the user's brief "NEXT EPISODE — English batch 30, authorized 3 December"; worked on 2026-12-03)
- **Video:** `videos/aarambh/production/30s/2026-12-03-english-30/aarambh-30s-english30-01.mp4`
  - sha256 `68e24835bc97dc2ed4ce2edaf7ec538698b4d8af48d5a1485cf343e77e6c7d6d`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-03-english-30/aarambh-30s-english30-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate A)
  - sha256 `9faa550b83f80d1b4b19210df64da740b946a5f4cf161bccb89d165064107558`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic suggested:** "Stephanie Kwolek and the unexpected cloudy solution that led to Kevlar." A cleared portrait and accurate attribution.
- **Thumbnail direction:** "gigantic strand drawn from a cloudy flask, THIS LOOKED WRONG."
- **Replacement rule:** "Verify actual topic history and primary sources. If repeated, choose a substantially different subject within the approved genre and design a fresh truthful cover."
- **Cover:** two distinct frame-zero candidates compared at 160 px; one dominant subject, bold silhouette, high contrast, a very large 2–5 word hook, and an immediate payoff in the opening scene.
- **Keep:** approved app visuals, branding and feedback; English voiceover and captions; licensed or original music; safe text placement; purposeful motion; a brief app CTA.
- **Deliverable:** a real 30.000 s 1080x1920 H.264/yuv420p AAC MP4; full decode and QA; first-frame thumbnail and source notes; push `videos/aarambh/production/30s/2026-12-03-english-30/aarambh-30s-english30-01.mp4` to `claude-video/aarambh`. Preserve earlier outputs and let any active prior render finish. No paid APIs, Blender or social publishing.

## Pre-flight (2026-12-03)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `c0b4a11` (english-29, record 43).
- **No active work** (no render, ffmpeg or audio build processes); batch 29's MP4 on the remote matches record 43. No `2026-12-03-english-30` folder existed; it was created after `test ! -e`.
- **Disk:** 58 GB free. The scratchpad venv, models and `node_modules` survived; the narrator check gave the CTA md5 `611764a9…`, unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check and replacement
- **Delivered history:** episode 19 (english-17, record `31`) was "Stephanie Kwolek and Kevlar, A THREAD THAT SAVED LIVES". Its first beat is "a thin, cloudy liquid spun into fibre in 1965", so the brief's subject, its "cloudy solution" angle and the strand-from-a-flask cover all belong to that delivered story.
- **Replacement:** William Harvey's one-way vein valves and the circulation of the blood (De Motu Cordis, 1628). A grep for harvey, "de motu", circulation and "vein" over `videos/aarambh` found only Harvey's name in record 42's candidate list, so the subject is fresh.
- **Substantially different subject in the same genre:** a real scientist, a cleared portrait, his own published figures, and one mystery answered with one tangible test.
  - Question: "why couldn't blood flow back in?" (Kwolek: why did a cloudy solution become a strong fibre?).
  - Mechanism: valves in the veins open only toward the heart, and the amount pumped is too large to be made afresh, so blood must circulate (Kwolek: rod-like polymer chains aligning).
  - Setting: an arm, a vein, a 1628 woodcut, the heart (no lab flask, polymer, fibre or vest).
  - Lesson: trust what you can test, not just what is written. This differs from the Wrights' "test it small first" (29), Pasteur's "separate the suspects" (28) and Franklin's "give it a safe path" (27).

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Common to both:** the brand palette (deep green, gold, cream); the same hook "ONE WAY / ONLY" (3 words, Inter 800 up to 168 px, cap height about 18 px at 160 px wide); Harvey's portrait (after Mijtens, 1627) as a taped print cropped to face and collar.
- **Candidate A, "ARM":** a giant bound forearm on a diagonal; a vein with three gold-glowing valve knots; an index finger pressing near the wrist; the stretch beyond the next valve emptied (pale); a gold arrow toward the elbow (the heart).
- **Candidate B, "VALVE":** a giant vein cut open, gold flaps pointing up, red cells passing up, a blocked downward arrow with a red X.
- **First round:** B was dark red on dark green (subject-region luminance sd 31.6) and its flaps did not read, so it was rejected. A read best (sd 66.8), but its fist looked like a blob and the finger like a lollipop, so it was revised: the arm runs off the right edge, the fist was removed, a proper index finger (nail, creases) was drawn, the valves were repositioned and a rim light was added. B got a cream radial backdrop.
- **Second round:** compared at 160 px in a 3x2 grid with the last four episodes (`qa/thumbnail_phone_grid.png`).
  - Subject-region luminance at 160 px: A mean 101.0, sd 69.2; B mean 126.0, sd 57.8 (`qa/thumbnail_candidates.txt`).
- **Winner: A.**
  - It has the strongest tonal separation (a warm skin diagonal on deep green), one dominant subject and a bold silhouette.
  - It is Harvey's own demonstration (ch. XIII, Figurae 1–2), so it is specific and truthful; B is a generic diagram.
  - It stands apart from the last four thumbnails; B's bright halo repeats episode 29's cover device.
  - The opening line ("William Harvey pressed a vein in a bound arm. One stretch stayed empty.") is exactly what the cover shows, and the hook animates it.
- **Export:** only A is exported. B exists as a comparison render in `build/cand` (git-ignored) and in the grid; its valve cut-away becomes the story's dive (scene 4).

## First frame (rule)
- **Frame 0 (t = 0):** candidate A: the bound forearm, a finger pressing the vein, the emptied stretch, the gold valve knots and arrow, his portrait, "ONE WAY / ONLY".
- **Promise:** the cover shows the test; the hook performs it (the finger presses, a gold pulse runs toward the heart, a bracket marks the empty stretch), so the opening pays off the thumbnail.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 70.2/255; the heartbeat starts at 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–4.21 | "William Harvey pressed a vein in a bound arm. One stretch stayed empty." | frame-0 composition with a slow push-in; the finger presses (0.74); a gold pulse runs along the vein toward the heart (1.20); a gold bracket marks the empty stretch and the valves glow (2.97) |
| question | 4.65–6.16 | "Why couldn't blood flow back in?" | hard cut with flash (4.59) to the top valve, close: "EMPTY"; a red bead pushes back and is stopped at the valve (5.41); "?" (5.77) |
| proof 1: his figures | 6.60–10.97 | "Tiny valves inside veins open one way only: toward the heart." | push (6.30–6.55) to a cream page: his real 1628 figures ("his 1628 figures"), stamp "1628 / DE MOTU CORDIS", gold rings on the knots B, C, D ("valves", 6.87); dive into knot C (7.96–8.28): the valve cut open, cells pass up ("OPEN", 8.26); a push back down shuts the flaps ("SHUT", red X, 9.45); the heart at the top ("toward the heart", 9.95) |
| proof 2: the math | 11.45–16.57 | "He also did the math: in half an hour, the heart pumps more blood than the body holds." | page turn (11.10–11.45): a pumping heart; "HALF AN HOUR"; a beat counter runs 0 → "1,000+ beats" (13.11–14.70); a jar fills past a dashed "a whole body's blood" line and overflows: "MORE" (14.55) |
| conclusion | 17.00–19.18 | "So the same blood must travel in a circle." | push (16.70–16.95): a circulation loop, red arterial and purple venous halves, gold valve dots, cells circulating, the heart at the top; "A CIRCLE" (18.68) |
| payoff | 20.20–23.34 | "Lesson: trust what you can test, not just what is written." | slide (19.85–20.20) to a cream page: the small arm test, a gold tick ("tested", 20.73); a book with "?" ("written", 22.11); card "test what's written" (23.01, held to 26.7) |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 74 words)
1. William Harvey pressed a vein in a bound arm. One stretch stayed empty.
2. Why couldn't blood flow back in?
3. Tiny valves inside veins open one way only: toward the heart.
4. He also did the math: in half an hour, the heart pumps more blood than the body holds.
5. So the same blood must travel in a circle.
6. Lesson: trust what you can test, not just what is written.
7. Download Aarambh to support livelihood tools.

- **TTS-only spelling:** "Aa-rumbh". No phoneme overrides were needed.

## Sources (accessed 2026-12-03)
- **William Harvey, *On the Motion of the Heart and Blood in Animals* (1628), Robert Willis translation** (Internet History Sourcebooks, Fordham University): https://sourcebooks.web.fordham.edu/mod/1628harvey-blood.asp. Read verbatim (page fetched with curl, chapters IX, XIII, XIV and the dedication):
  - ch. XIII, the arm: "let an arm be tied up above the elbow as if for phlebotomy (A, A, fig. 1). At intervals in the course of the veins … certain knots or elevations (B, C, D, E, F) will be perceived … these knots or risings are all formed by valves, which thus show themselves externally."
  - ch. XIII, the empty stretch: "if you press at one part in the course of a vein with the point of a finger (L, fig. 4), and then with another finger streak the blood upwards beyond the next valve (N), you will perceive that this portion of the vein continues empty (L. N), and that the blood cannot retrograde".
  - ch. XIII, the direction: "That the blood in the veins therefore proceeds from inferior or more remote parts, and towards the heart, moving in these vessels in this and not in the contrary direction, appears most obviously."
  - ch. XIII, the valves: they "are directed upwards towards the trunks of the veins … if anything attempts to pass from the trunks into the branches of the veins, or from the greater vessels into the less, they completely prevent it". Harvey credits Fabricius (or, per Riolan, Silvius) with first depicting them and says "The discoverer of these valves did not rightly understand their use".
  - ch. IX, the math: "in the course of half an hour, the heart will have made more than one thousand beats … a larger quantity in every case than is contained in the whole body!" The per-beat amounts are "assumed merely as a ground for reasoning".
  - ch. XIV, the conclusion: "it is absolutely necessary to conclude that the blood in the animal body is impelled in a circle, and is in a state of ceaseless motion".
  - Dedication: "I profess both to learn and to teach anatomy, not from books but from dissections; not from the positions of philosophers but from the fabric of nature".
- **Images (Wikimedia Commons metadata read via the API):**
  - "William Harvey ( 1578-1657) Venenbild.jpg" (1293x901), public domain: "Image from Harvey's Exercitatio, showing that the blood circulated…"; credit: Sigerist, *Große Ärzte* (5th ed., 1965), plate 26, p. 120. Its knots match the letters B–F described in ch. XIII.
  - "William Harvey 2.jpg" (646x762), public domain: after Daniël Mijtens, 1627; National Portrait Gallery, London, NPG 5115.

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - a bound arm, a fingertip pressing a vein, the stretch beyond the next valve staying empty (ch. XIII);
  - blood cannot flow back ("cannot retrograde"); the valves let blood pass only toward the heart (ch. XIII);
  - in half an hour, more than 1,000 beats move more blood than the whole body contains (ch. IX);
  - the blood is "impelled in a circle" (ch. XIV);
  - his 1628 figures and the 1627 portrait (Commons).
- **Interpretive:**
  - "Why couldn't blood flow back in?" frames ch. XIII's "cannot retrograde";
  - "open one way only: toward the heart" condenses "directed upwards towards the trunks" and "towards the heart";
  - "He also did the math" = ch. IX's reasoning with assumed per-beat volumes (presented as reasoning, not a measurement);
  - the lesson paraphrases his dedication ("not from books but from dissections").
- **Illustrative:**
  - the arm, vein, finger, cut-away valve, heart, counter, jar and loop are schematic drawings;
  - "1,000+" and the jar's whole-body line are visual aids for ch. IX, not his units (drachms, ounces, pounds);
  - the loop's red and purple halves are a teaching convention.
- **Deliberately not claimed:**
  - that Harvey discovered the valves (he credits Fabricius/Silvius);
  - capillaries (seen later by Malpighi) or any claim about Galen;
  - any medical or treatment advice (the caption says "History, not medical advice").

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** the 1627 portrait (thumbnail print and hook) and his real 1628 arm figures (taped print with gold rings on the actual knots B, C, D).
- **Look:** deep-green backgrounds, cream paper pages, gold accents; Fraunces/Inter; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 3-word hook, "EMPTY", "?", "valves", "his 1628 figures", "1628 / DE MOTU CORDIS", "OPEN", "SHUT", "toward the heart", "HALF AN HOUR", "1,000+ beats", "a whole body's blood", "MORE", "A CIRCLE", "tested", "written", "test what's written", plus the spoken caption.
- **Depth and meaningful motion:** the press and the gold pulse; the bead stopped at a valve; a dive from the woodcut's knot into a cut-away valve; flaps opening and shutting; a beating heart; a counter and a filling jar; cells circulating a loop.
- **Transitions:** hard cut + flash, push, dive, page turn, push, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 707 px, x 117–883).

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 6.8 MB.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.9 dBTP true peak, LRA 4.1.
- **Clipping:** sample peak −1.91 dBFS, flat factor 0; audio md5 `2dc1efd99c658a7f4e6d33cce4b53528`.
- **First frame:** equals the thumbnail (1.55/255, H.264 only); the thumbnail equals the candidate A render (0.37/255; signature and grain only); mean luminance 70.2/255; heartbeat from 0.00 s; narration placed at 0.05 s.
- **Captions** (`qa/caption_bounds.txt`): 12 groups of at most 2 lines; plate x 117–883, y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.03–0.09 s after its placement.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`), 74 words: matches the script word for word except "RM" (Aarambh);
  - small.en, no prompt: word for word except "R.U.M.B." (`qa/asr_small_crosscheck.txt`);
  - small.en with a name prompt ("William Harvey. Aarambh."): exact.
- **Sync** (`qa/sync.txt`), 22 events, including:
  - the press at 0.74 on "pressed" (0.84); the pulse at 1.20 on "vein" (1.36); the bracket at 2.97 on "stretch" (3.12);
  - the bead at 5.41 on "back" (5.66); "?" at 5.77 on "in?" (5.92);
  - the rings at 6.87 on "valves" (7.02); OPEN at 8.26 on "open" (8.36); SHUT at 9.45 on "only" (9.30); the heart at 9.95 on "toward" (10.10);
  - HALF AN HOUR and the counter at 13.11 on "half" (13.26); MORE at 14.55 on "more" (14.70);
  - A CIRCLE at 18.68 on "circle" (18.88);
  - the tick at 20.73 on "trust" (20.88); "written" at 22.11 on "not" (22.26); the card at 23.01, as "written" is spoken (S6 ends at 23.34; both ASR models stamp "written" late, 23.62/23.94).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (incl. t = 0 and the ending); the lesson entry checked at 20.0, 20.3 and 20.6.
- **Fixes:**
  - **Before the full render:**
    - two thumbnail rounds (see above);
    - scene 3's gold rings sat off the knots, so the knot positions were re-measured on a full-resolution still (B, C, D, D at figure px (340, 218), (424, 214), (537, 190), (663, 171)) and the "valves" label moved above the print;
    - scene 4's "toward the heart" overlapped the tube, so it moved beside the heart;
    - the lesson card first hid under a tape strip, then covered "written"; the card moved to y 1490 and the book group up.
  - **Audio:** the first exports peaked at −1.3, then −1.4 dBTP (heartbeat thumps plus AAC overshoot). The heartbeat gain was lowered and the WAV loudnorm ceiling set to −2.0 dBTP; the export is now −1.9 dBTP.
  - **After the full render:** the lesson page slid in empty (the arm faded in only on "trust"), so the arm now fades in as the slide begins and only the tick waits for "trust". The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done.
- **Sources:** the text is the 1847 Willis English translation, not the 1628 Latin. The woodcut is a Commons scan of a 1965 reproduction (Sigerist), not of a 1628 copy. The NPG portrait is a later copy after Mijtens.
- **Simplifications:** schematic anatomy; the ch. IX numbers shown as "1,000+" beats and a jar, not his drachms and pounds; the circulation loop omits the lungs' separate circuit.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
