# 40 — English-26 30 s #01: Wilhelm Röntgen and the rays that passed through, "INVISIBLE RAYS / VISIBLE BONES" (seventh episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-11-29-english-26 (the user's brief "NEXT EPISODE — English batch 26, authorized 29 November"; worked on 2026-11-29)
- **Video:** `videos/aarambh/production/30s/2026-11-29-english-26/aarambh-30s-english26-01.mp4`
  - sha256 `29ce3a170dc5f9cea8e8d77afc383b4ad81be4ec065f6c20de65575c74c8ed18`
- **Thumbnail:** `videos/aarambh/production/30s/2026-11-29-english-26/aarambh-30s-english26-01-thumbnail.png` (1080x1920 RGB; it is frame 0)
  - sha256 `f59ec33e94e4b1b8a7bd0c43b7c4d32af2e195b56ede1e61609e3e2058740010`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic suggested:** "How John Snow used a street map to trace the Broad Street cholera outbreak. Show the clustered addresses, the pump and what the map could establish." A cleared real portrait and moving VOX scrapbook pages.
- **Replacement rule:** "Read actual delivered history and current app notes before scripting. If already covered, choose a substantially different question in the established app genre and record the reason."
- **Keep:** the latest approved app-specific visual style, branding and feedback; verify claims against primary sources; a strong truthful first frame; one question and a tangible visual mechanism; purposeful animation with depth; minimal large text; upper safe-zone English captions; clear English voiceover over licensed or original music.
- **Structure:** hook 0–3 s, proof through 21 s, payoff by 27 s, brief relevant CTA.
- **Deliverable:** a real 30.000 s vertical 1080x1920 H.264/yuv420p MP4 with AAC, the first-frame thumbnail, and source and QA notes. Check disk early; preserve earlier outputs (including batch-25 assets); verify that no batch-26 duplicate exists; push to `claude-video/aarambh`. No Blender, paid APIs or social publishing.
- **Output:** `videos/aarambh/production/30s/2026-11-29-english-26/aarambh-30s-english26-01.mp4`.

## Pre-flight (2026-11-29)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `7814c92` (english-25, record 39); clean tree.
- **Duplicates:** no `2026-11-29-english-26` folder existed locally or on the remote; the folder was created after `test ! -e`.
- **Batch 25:** complete and pushed; its local, ignored `build/` and `node_modules/` were left untouched.
- **Disk:** 26 GB free; the scratchpad held 1.6 GB (voice and ASR models). No streaming or temporary-space workaround was needed.
- **Pilot helper:** the pilot-01 helper `.pyc` that the audio build rewrites was restored before commit.

## Topic check and replacement
- **Delivered history:** episode 20 (english-18, record `32`) was "John Snow and the 1854 Broad Street outbreak, ONE HANDLE. MANY LIVES.":
  - over 500 died in ten days near one pump;
  - many doctors blamed bad air;
  - nearly all the dead lived near the Broad Street pump;
  - brewery workers and the workhouse were spared;
  - the handle came off on 8 September, but attacks were already falling.
- **Coverage:** the brief's question (clustered addresses, the pump, what the map could establish) is that episode's core mechanism. A second Snow episode on the 1854 South London water-company comparison would reuse the same person, portrait, disease and "who was spared" lesson, so it would not be substantially different.
- **Replacement:** Wilhelm Röntgen's 1895 discovery of X-rays. A grep for röntgen, roentgen, x-ray and radiograph over `videos/aarambh` (excluding `node_modules`) found nothing, so it is fresh.
- **Same genre, substantially different question:** a real scientist, real period portrait and real documents, one mystery answered with one tangible mechanism.
  - Question: "what passed through the black card, and what could stop it?" (Snow: "where is the disease coming from?").
  - Mechanism: invisible rays pass through some materials and are blocked by others, which casts shadows of bones (Snow: spatial clustering around a water source).
  - Setting: a darkened physics lab, a test rig, a photographic plate, his pamphlet (no maps, streets or pumps).
  - Lesson: test one change at a time (Snow: map who got sick, then ask who was spared).
- **Distance from recent episodes:** the lesson differs from Tu Youyou's "test the step you assumed was harmless" (24) and Leavitt's "compare like with like" (25). This one is about isolating variables when something surprising happens.

## First frame (rule)
- **Frame 0 (t = 0):**
  - the real portrait of Röntgen (Hanfstaengl, 1888–1900; left, tilted print with tape);
  - the real radiograph "Hand mit Ringen" (22 December 1895; right, tilted print with tape) over a soft yellow-green screen glow;
  - "INVISIBLE RAYS" (cream) / "VISIBLE BONES" (gold): 4 words.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 79.8/255.
- **No caption at frame 0:** the first caption appears at 0.22 s.
- **Truthful words:** X-rays are invisible; the radiograph shows the hand's bones.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.21 | "Wilhelm Röntgen saw a screen glow in a darkened lab." | frame-0 composition; light sweep across the portrait on his name; the green glow swells over the radiograph on "glow" |
| super hook / question | 3.50–6.59 | "His tube was wrapped in black card. So what got through?" | hard cut with flash (3.44) to his real Würzburg lab photograph, which dims to dark; a discharge tube glows; a black card sleeve slides over it on "wrapped" (its light vanishes) while the far screen keeps glowing; a dashed path and "?" |
| proof 1: what passes | 6.95–10.47 | "Paper, a thousand-page book, even thick wood let it through." | push (6.65–6.90) to a test rig: the wrapped tube above a glowing screen, a faint cone between; a paper sheet, a thick book, a wood block slide into the beam one at a time; the screen keeps glowing (slightly dimmer); above, three real lines from his 1895 paper with "Papier ist sehr durchlässig" and "Buch von ca. 1000 Seiten" highlighted |
| proof 2: what blocks | 10.80–13.06 | "Lead blocked it. Bones cast shadows." | a lead block: a dark shadow on the screen; a hand: the screen shows a faint hand and dark bones |
| proof 3: the plate | 13.40–17.01 | "Then a photo plate caught his wife's hand: bones, and her ring." | page turn (13.05–13.40) to a cream page: a dark plate, an exposure flash, then the real print develops; stamp "1895 / 22 DEC"; a light sweep over the bones; a gold circle around the ring |
| result | 17.35–21.40 | "He named them X-rays, and won the first Nobel Prize in Physics." | push (17.05–17.30): his real pamphlet "Eine neue Art von Strahlen" ("A new kind of rays", end of 1895); a glowing gold "X" and "X-RAYS"; then his portrait chip, stamp "1901 / NOBEL · PHYSICS" and "the first one" |
| payoff | 21.80–25.79 | "Lesson: when something surprises you, test one change at a time." | slide (21.45–21.80) to a lab-notebook page: a glowing screen with "!"; five rows (paper, book, wood, lead, hand) fill in one result at a time; gold tick; card "one change at a time" |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 77 words)
1. Wilhelm Röntgen saw a screen glow in a darkened lab.
2. His tube was wrapped in black card. So what got through?
3. Paper, a thousand-page book, even thick wood let it through.
4. Lead blocked it. Bones cast shadows.
5. Then a photo plate caught his wife's hand: bones, and her ring.
6. He named them X-rays, and won the first Nobel Prize in Physics.
7. Lesson: when something surprises you, test one change at a time.
8. Download Aarambh to support livelihood tools.

- **TTS-only spelling:** "Aa-rumbh".
- **Phoneme overrides:**
  - "Röntgen" -> ɹˈʌntɡən (RUNT-gən). Of five variants tested, small.en heard this one and ɹˈɜːntɡən as "Röntgen"; the default ɹˈɜːntdʒən was wrong.
  - "Lead blocked" -> lˈɛd (espeak read the verb lˈiːd).
- **Drafting change:** an 80-word first draft ("In 1895, …", "photographic", "test it one change") ran about 2.5 s too long for a payoff by 27 s, so the year moved to an on-screen stamp.

## Sources (accessed 2026-11-29)
- **Primary:** W. C. Röntgen, "Ueber eine neue Art von Strahlen (Vorläufige Mittheilung)", Sitzungsberichte der Würzburger Physik.-medic. Gesellschaft, signed "Würzburg, Physikal. Institut der Universität. Dec. 1895".
  - Full German text: https://de.wikisource.org/wiki/Ueber_eine_neue_Art_von_Strahlen_(Vorläufige_Mittheilung)
  - Pamphlet scan, "Eine neue Art von Strahlen", Würzburg, "Ende 1895" (Wellcome Library copy): https://commons.wikimedia.org/wiki/File:Eine_neue_Art_von_Strahlen_(IA_b30475697).pdf
  - Verbatim lines used:
    - "bedeckt die Röhre mit einem ziemlich eng anliegenden Mantel aus dünnem, schwarzem Carton" and a "mit Bariumplatincyanür angestrichenen Papierschirm bei jeder Entladung hell aufleuchten" in "dem vollständig verdunkelten Zimmer";
    - "Die Fluorescenz ist noch in 2 m Entfernung vom Apparat bemerkbar";
    - "Papier ist sehr durchlässig: hinter einem eingebundenen Buch von ca. 1000 Seiten sah ich den Fluorescenzschirm noch deutlich leuchten" (this is the clipping shown on screen, read directly off the scan);
    - "Dicke Holzblöcke sind noch durchlässig";
    - "Blei in 1,5 mm Dicke ist so gut wie undurchlässig";
    - "Hält man die Hand zwischen den Entladungsapparat und den Schirm, so sieht man die dunkleren Schatten der Handknochen in dem nur wenig dunklen Schattenbild der Hand";
    - the footnote "Der Kürze halber möchte ich den Ausdruck „Strahlen“ und zwar zur Unterscheidung von anderen den Namen „X-Strahlen“ gebrauchen."
- **The Nobel Prize in Physics 1901:** to Wilhelm Conrad Röntgen "in recognition of the extraordinary services he has rendered by the discovery of the remarkable rays subsequently named after him". He was the first laureate in physics. https://www.nobelprize.org/prizes/physics/1901/summary/ (citation read through search results; this container could not open nobelprize.org in earlier batches).
- **"Hand mit Ringen":**
  - Wikimedia Commons record: a print of one of the first X-rays, of the left hand of his wife Anna Bertha Ludwig, dated 22 December 1895, presented to Ludwig Zehnder on 1 January 1896.
  - Hyperallergic, "I Have Seen My Death": The First X-Ray Photograph: made on 22 December 1895 by her husband, who had discovered the rays that November. https://hyperallergic.com/i-have-seen-my-death-the-first-x-ray-photograph
  - Atlas Obscura (search summary): about a 15-minute exposure; sources differ on which hand.
  - Wellcome Collection catalogue: "possibly the hand of Röntgen's wife".
- **Licences (Wikimedia Commons file pages):**
  - "Wilhelm Conrad Röntgen (1888-1900), 88374 p.jpg" (Erwin Hanfstaengl; public domain);
  - "First medical X-ray by Wilhelm Röntgen of his wife Anna Bertha Ludwig's hand - 18951222.jpg" (public domain);
  - "Room where Röntgen found x-rays.jpg" (1895–1900, Deutsches Röntgen-Museum; public domain);
  - "Eine neue Art von Strahlen (IA b30475697).pdf" (public domain).

## Claim map (documented, interpretive, illustrative)
- **Documented (his own 1895 paper):**
  - a screen glowed in a darkened room;
  - the tube was wrapped in thin black card;
  - paper, a book of about 1,000 pages and thick wood blocks let the rays through;
  - 1.5 mm of lead is practically opaque;
  - the hand bones cast darker shadows in the hand's faint shadow;
  - he named them X-rays.
- **Documented (other sources):**
  - the "Hand mit Ringen" print, 22 December 1895, his wife's hand with her ring (Commons, Hyperallergic; Wellcome hedges "possibly");
  - the first Nobel Prize in Physics, 1901.
- **Interpretive:**
  - "saw a screen glow": the paper reports the observation; the popular story of a chance noticing is not claimed;
  - "So what got through?" frames his own question ("ein Agens hindurchgeht" in section 2).
- **Illustrative:**
  - the rays drawn as a faint cone with dashes (X-rays are invisible);
  - the tube, card, screen and objects;
  - the schematic bone shadows on the rig's screen;
  - the screen's "slightly dimmer" glow behind wood (he reports varying transparency, not these levels);
  - the "!" screen and the notebook (his paper lists materials one by one; the notebook is a lesson diagram, not his lab book);
  - the 1895 stamp's "22 DEC" dates the print, not the discovery.
- **Deliberately not claimed:**
  - the exact discovery date (8 November 1895 is widely cited but was not confirmed on a page read here; the narration gives no date and the hook drops the year);
  - "I have seen my death" (reported, unverified);
  - the exposure time;
  - which hand;
  - any medical or safety advice;
  - that he was the first to produce such rays unknowingly.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** the portrait and the radiograph as taped prints (frame 0); his real lab photograph as the darkening set; a clipping of his own 1895 lines with gold highlighter strokes; the radiograph developing on a cream page; his pamphlet's title page; a round portrait chip for the Nobel stamp.
- **Look:** deep-green backgrounds, cream paper pages, gold accents and a yellow-green screen glow (the barium platinocyanide colour) as the one new accent; Fraunces/Inter; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 4-word hook, "?", the 3-line clipping, "1895 / 22 DEC", "“A new kind of rays”", "X" and "X-RAYS", "1901 / NOBEL · PHYSICS", "the first one", "!", "one change at a time", plus the spoken caption.
- **Depth and meaningful motion:**
  - the real lab dims around a perspective floor;
  - the card sleeve slides over the glowing tube;
  - objects slide into a beam and swap out;
  - the screen's shadows magnify;
  - an exposure flash, then the print develops;
  - slow pushes on each page.
- **Transitions:** hard cut + flash, push, page turn, push, slide, CTA slide; no bobbing lens.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460; frame-0 prints start at y ≥ 566; nothing vital near the right edge or the bottom.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 15 MB.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.5 dBTP true peak, LRA 2.7.
- **Clipping:** sample peak −1.52 dBFS, flat factor 0; audio md5 `25f1c355d051b280002338e33aa4b317`.
- **First frame:** equals the thumbnail composition (1.65/255, H.264 only); mean luminance 79.8/255; coil buzz from 0.00 s; narration placed at 0.05 s (speech onset +0.04 s; first window above −34 dBFS at 0.09 s).
- **Captions** (`qa/caption_bounds.txt`): 15 groups of at most 2 lines; widest line 669 px, so the plate runs x 135–865 and y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.03–0.06 s after its placement. ASR stamps "Lesson" late and "Download" early, so those captions fall back to the placed starts.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`), 80 ASR words ("thousand page" and "X -rays" split): matches except "Runtkin" (Röntgen), "would" (wood: an exact homophone, /wʊd/), "Led" (Lead) and "Rump" (Aarambh);
  - small.en, no prompt (`qa/asr_small_crosscheck.txt`): word for word except "would" (homophone) and "Rump" (app name); it writes "Wilhelm Röntgen" correctly;
  - small.en with a name prompt: the same, with "Aarambh" correct, plus a trailing echo of the prompt (a known Whisper prompt artefact, not audio).
- **Sync** (`qa/sync.txt`), 23 events, including:
  - the glow swell at 1.86 on "glow" (1.96);
  - the card at 4.07 on "wrapped" (4.22);
  - "?" at 5.63 on "what" (5.78);
  - paper at 7.03 on "Paper" (7.18);
  - book at 7.65 on "thousand" (7.80);
  - wood at 9.27 on "thick" (9.42);
  - lead at 10.85 on "Lead" (placed 10.80);
  - hand at 11.91 on "Bones" (12.16);
  - the 1895 stamp at 14.28 on "caught" (14.38);
  - the bones sweep at 15.69 on "bones" (15.84);
  - the ring circle at 16.55 on "ring" (16.70);
  - X at 17.89 on "X" (18.04);
  - the Nobel stamp at 19.54 on "Nobel" (19.74);
  - "!" at 22.83 on "surprises" (22.98);
  - the rows from 24.09 on "test" (24.24);
  - the tick at 25.29 on "time" (25.34).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (26 frames incl. t = 0 and the ending).
- **Fixes before the final render:**
  - the clipping was too small to read on a phone, so it was cropped to three half-lines and scaled 1.35x;
  - its highlight boxes started one word early and were re-measured on a still;
  - the forearm was rounded;
  - the test rig gained a slow push.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done.
- **Sources not opened directly:**
  - the English translation (Nature, 1896; Wikisource returned 404; nature.com required a login);
  - APS and Britannica (403);
  - NobelPrize.org (citation via search results).
  The narration's facts rest on the German original, read in full on de.wikisource and checked against the scan.
- **Simplifications:**
  - one tube and one screen;
  - five test objects;
  - schematic bone shadows;
  - "his wife's hand", hedged as "possibly" by the Wellcome catalogue.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
