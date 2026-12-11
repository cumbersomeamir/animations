# 49 — English-35 30 s #01: Charles Booth, "HE DOUBTED. HE COUNTED." (cover "1 IN 3 / POOR?") (sixteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-11-english-35 (the user's brief "Batch 35 • 2026-12-11-english-35 • aarambh"; worked on 2026-12-11)
- **Video:** `videos/aarambh/production/30s/2026-12-11-english-35/aarambh-30s-english35-01.mp4`
  - sha256 `4f9aca9b5db711844db8824adc4aea044c40f5a144d4ba25de7fbf013149680c`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-11-english-35/aarambh-30s-english35-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate B)
  - sha256 `496110492db2da1dd08386de979035dea3867dc9759691358925db2aff8c2f93`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "one fresh 30-second English app video on Florence Nightingale's polar-area chart, with cleared portrait and distinct VOX scrapbook pages."
- **Repeat rule:** "Check actual delivered history for repeats and replace with a fresh same-genre angle if needed. Keep the approved app format and feedback."
- **Cover:** "Compare two truthful 160px cover candidates and use the stronger as frame zero."
- **Structure:** immediate hook, visual proof, payoff, short app CTA; English voiceover and upper-safe-area English captions; licensed or original music.
- **Deliverable:** 30.000 s vertical 1080x1920 H.264/yuv420p AAC; verify full decode, audio and representative frames; push the MP4 and first-frame thumbnail to `cumbersomeamir/animations` branch `claude-video/aarambh`, keeping all old outputs, at `videos/aarambh/production/30s/2026-12-11-english-35/aarambh-30s-english35-01.mp4`; report commit and QA.

## Pre-flight (2026-12-11)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, clean, at `ef5abe1` (english-34, record 48).
- **No active work;** no `2026-12-11-english-35` folder existed; it was created after `test ! -e`. 57 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (repeat found; topic replaced)
- **Delivered history:** episode 18 (english-16, record `30`) was "Florence Nightingale and the polar-area chart, 'NOT THE WOUNDS'", built on her real 1858 diagram and the 1855 Sanitary Commission. A second Nightingale chart episode would reuse the same person, chart and lesson.
- **Replacement:** Charles Booth (1840–1916) and his survey of London poverty, street by street (1886–1903), with his colour-coded maps and his 1891 count. A grep for booth, poverty map, minard, du bois and playfair over the context found no delivered episode.
- **Same genre:** a Victorian data picture that changed how people saw a problem (as Nightingale's chart did, and as Snow's map did in episode 20), told with the person's own pages.
- **Substantially different:** a different person, city problem (poverty, not disease), picture (a street-by-street colour map and a table, not a polar chart or a death map) and lesson ("doubt a number? Don't just argue. Count it yourself."). Nearest earlier episodes: 18 (Nightingale) and 20 (Snow); neither shares the person, the data or the lesson.
- **Also considered:**
  - Charles Minard's 1869 Napoleon map: set aside; no cleared portrait of Minard on Commons (his Wikipedia page shows only a signature).
  - W. E. B. Du Bois's 1900 Paris data portraits: kept as a fallback; not needed.

## Verification (what is documented)
- **Institutional:**
  - **[LSE-WHO]** LSE Library, Charles Booth's London, "Who was Charles Booth?": a successful businessman "running international interests in the leather industry and a steam shipping line"; "In the autumn of 1885 Henry Hyndman published the results of an inquiry into poverty conducted by the Social Democratic Federation, which claimed to show that up to twenty-five percent of the population of London lived in extreme poverty. In early 1886 Booth visited Hyndman, who records in his autobiography that Booth told him that 'in his opinion we had grossly overstated the case' and that he would himself be undertaking an inquiry"; first meeting 17 April 1886; "Without any commission other than his own he devised, organised, and funded" the survey; a team of social investigators (Beatrice Webb, Clara Collet and others); "the Liberal government passed the Old Age Pensions Act in 1908. Although Booth had argued for a universal old age pension rather than the means tested system which the act introduced, he was recognised by many as one of the progenitors of the pension."
  - **[LSE-MAPS]** "What were the poverty maps?": "each street is coloured to indicate the income and social class of its inhabitants"; the 1889 first edition from School Board visitors; the 1898-9 revision from investigators who "accompanied policemen on their beats"; the 12 sheets of 1898-9 are the edition digitised.
  - **[LSE-ABOUT]** "The original archival material (notebooks and poverty maps) … is out of copyright. The digitised derivatives on the site are therefore licensed under a Public Domain Mark". The site's own portraits of Booth are courtesy of Senate House Library and were not used.
  - **[WIKI]** English Wikipedia, "Charles Booth (social reformer)": infobox "Shipowner and social reformer"; its sentence that his East End figure was "even higher than the original figure" is tagged "[dubious – discuss]" (one reason the episode avoids that comparison).
- **Primary, read directly:**
  - **[LLP-II]** C. Booth (ed.), Labour and Life of the People, vol. II: London Continued (1891), p. 21, "Statistics of Poverty": "The proportions of the different classes shown for all London are as follows": A (lowest) 37,610 ·9 per cent; B (very poor) 316,834 7·5 per cent; C and D (poor) 938,293 22·3 per cent → "In poverty, 30·7 per cent."; E and F 51·5, G and H 17·8 → "In comfort, 69·3 per cent."; total 4,209,170; then "Graphically, the proportions may be shown thus" (his bar chart A, B, C & D, E & F, G & H).
  - **[MAP]** Map Descriptive of London Poverty, 1898-9, sheets 1 and 7: the printed key "The streets are coloured according to the general condition of the inhabitants, as under": black "Lowest class. Vicious, semi-criminal."; dark blue "Very poor, casual. Chronic want."; light blue "Poor. 18s. to 21s. a week for a moderate family."; purple "Mixed."; pink "Fairly comfortable."; red "Middle class. Well-to-do."; yellow "Upper-middle and Upper classes. Wealthy." (Sheet 1 prints "NIL" for the yellow class, so the key was taken from sheet 7.)
  - **[P1892]** C. Booth, Pauperism, a Picture; and the Endowment of Old Age, an Argument (1892): "In 1889, when studying the aspects of poverty at Stepney, I came upon the written records of parochial relief upon which I have mainly relied"; "The second part of this book consists of an argument in support of one of these proposals" (the endowment of old age, i.e. state pensions).
- **Not reachable:** the Wikimedia Commons API returned HTTP 429 (rate limit) all session; it was not worked around. The Commons file page (HTML) and the 1920 px thumbnail of the Wellcome portrait loaded normally after a pause.

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Candidate A, "HE DOUBTED. / HE COUNTED.":** the 1898-9 map (sheet 1) as the hero print, lit, the black Limehouse streets ringed; a small circular portrait.
- **Candidate B, "1 IN 3 / POOR?":** the Russell & Sons portrait as the hero print, the coloured map print behind it, a soft glow on the black streets.
- **Final at 160 px:** subject-region luminance A mean 169.4, sd 48.5; B mean 118.3, sd 61.9 (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: B.** One focal point (a real face, strong contrast) and bigger words; A's map turns into busy mid-tone texture at phone size. "1 IN 3 / POOR?" is a question the video answers at 15.5 s from his own table.

## First frame (rule)
- **Frame 0 (t = 0):** candidate B, his portrait, the map, "1 IN 3" cream / "POOR?" gold.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 78.9/255; a soft bell and paper rustle from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s; his name is the first spoken word (0.05 s) and his portrait is already on screen.
- **Promise and payoff:** "1 in 3 poor?" is answered at 12.1–16.9 s ("His count: 30.7 percent lived in poverty. Nearly one in three.") on his own 1891 table and chart.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–4.00 | "Charles Booth, a rich shipowner, doubted London's poverty claims." | frame-0 composition; the headline fades (1.99); a gold question mark is drawn over the map on "doubted" (2.27); the map fades to grey (2.48–3.64) |
| super hook | 4.35–6.95 | "So he paid for his own survey, street by street." | dive (4.05–4.47) into the grey map at Limehouse; its own colours come back block by block outward from there (4.56–7.08); pill "street by street" (6.06) |
| proof 1: the map | 7.30–11.74 | "His teams coloured each street, black for the lowest class, yellow for the wealthy." | slide (6.97–7.28) to a scrapbook page: sheet 7 (Belgravia, Westminster, Pimlico); light sweep on "coloured" (7.82); camera onto the black streets by Great Peter Street, ringed, with the printed key "Lowest class. Vicious, semi-criminal." (9.02); pan to yellow Belgravia with the key "Upper-middle and Upper classes. Wealthy." (10.64) |
| payoff: the count | 12.10–16.88 | "His count: 30.7 percent lived in poverty. Nearly one in three." | push (11.80–12.07) to his 1891 p. 21; camera onto "In poverty, 30·7 per cent." highlighted (12.82); out to his bar chart, bars A, B and C & D fill gold (14.20); three figures, one in poverty blue ringed, "NEARLY 1 IN 3" (15.54) |
| impact | 17.30–22.16 | "He used his data to argue for old-age pensions, made law in 1908." | page turn (17.03–17.33) to his 1892 title "Pauperism … and the Endowment of Old Age"; light sweep on "data" (17.90); "ENDOWMENT OF OLD AGE" highlighted (18.92); stamp "1908 / PENSION LAW" (20.52) |
| lesson | 22.65–25.89 | "Lesson: doubt a number? Don't just argue. Count it yourself." | slide (22.32–22.65): his portrait print; a speech bubble with a question mark (23.10) wobbles on "argue" (23.98); four groups of tally marks are drawn, then "COUNT IT" (24.96) |
| CTA | 27.05–29.82 | "Download Aarambh to support livelihood tools." | CTA slide (26.65–27.05): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 73 words)
1. Charles Booth, a rich shipowner, doubted London's poverty claims. (0.05)
2. So he paid for his own survey, street by street. (4.35)
3. His teams coloured each street, black for the lowest class, yellow for the wealthy. (7.30)
4. His count: 30.7 percent lived in poverty. Nearly one in three. (12.10; TTS text "thirty point seven percent")
5. He used his data to argue for old-age pensions, made law in 1908. (17.30; TTS text "nineteen-oh-eight")
6. Lesson: doubt a number? Don't just argue. Count it yourself. (22.65)
7. Download Aarambh to support livelihood tools. (27.05; the established CTA take)
- **No phoneme overrides.**

## Sources (accessed 2026-12-11)
- **[LSE-WHO]** https://booth.lse.ac.uk/learn-more/who-was-charles-booth
- **[LSE-MAPS]** https://booth.lse.ac.uk/learn-more/what-were-the-poverty-maps ; maps: https://booth.lse.ac.uk/learn-more/download-maps (sheets 1 and 7)
- **[LSE-ABOUT]** https://booth.lse.ac.uk/about (licensing)
- **[LLP-II]** https://archive.org/details/b24764486_0002 (p. 21 = page image n28; rights: Public Domain Mark)
- **[P1892]** https://archive.org/details/pauperismpicture00bootuoft (title = page image n6)
- **[POR]** https://commons.wikimedia.org/wiki/File:Portrait_of_Charles_Booth,_Social_Reformer_Wellcome_M0013547.jpg (Wellcome Collection M0013547, Russell & Sons; CC BY 4.0)
- **[WIKI]** https://en.wikipedia.org/wiki/Charles_Booth_(social_reformer) (context only)

## Claim map (documented, interpretive, illustrative)
- **"Charles Booth, a rich shipowner"**: [LSE-WHO] leather business and "a steam shipping line", "a successful businessman"; [WIKI] "Shipowner and social reformer".
- **"doubted London's poverty claims"**: [LSE-WHO] Hyndman's 1885 SDF claim ("up to twenty-five percent … in extreme poverty") and Booth's reply as Hyndman recorded it, "in his opinion we had grossly overstated the case". It is Hyndman's recollection; "doubted" is the softest faithful word for it.
- **"So he paid for his own survey, street by street"**: [LSE-WHO] "Without any commission other than his own he devised, organised, and funded" it; [LSE-MAPS] "each street is coloured".
- **"His teams coloured each street, black for the lowest class, yellow for the wealthy"**: [LSE-WHO] his team of investigators; [MAP] the printed key, shown as printed. The map shown is the 1898-9 revision (the 1889 first edition used the same idea); the narration names no year for the map.
- **"His count: 30.7 percent lived in poverty. Nearly one in three"**: [LLP-II] "In poverty, 30·7 per cent" for all London (classes A–D of 4,209,170 people outside institutions). 30.7% ≈ 1 in 3.26, hence "nearly".
- **Not claimed:** that his count proved the socialists right or found "more" poverty than they claimed. Their 25% was "extreme poverty"; his comparable lowest classes A + B were 0.9 + 7.5 = 8.4%; his 30.7% includes class C and D ("poor"). The cover asks "1 IN 3 POOR?", not "worse than claimed".
- **"He used his data to argue for old-age pensions, made law in 1908"**: [P1892] his Stepney records "upon which I have mainly relied" and the "argument in support of" the endowment of old age; [LSE-WHO] Old Age Pensions Act 1908, Booth "recognised by many as one of the progenitors". He wanted a universal pension, and the 1908 Act was means-tested; the line says "argue for … made law", not that his exact plan became law.
- **Lesson:** interpretive and practical.
- **Illustrative:** the grey-to-colour reveal (his own colours, revealed in an invented order), the three figures, the speech bubble, the tally marks, the "1908 / PENSION LAW" stamp.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** two sheets of his 1898-9 map and its printed key; his 1891 table and chart; his 1892 title page; a Russell & Sons portrait.
- **Look:** deep-green and warm-brown backgrounds, cream paper pages, gold accents; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words beyond the period print: the cover's "1 IN 3 / POOR?", "street by street", "NEARLY 1 IN 3", "1908 / PENSION LAW", "COUNT IT", the CTA.
- **Meaningful motion:** a question mark drawn and the map draining to grey (doubt); the map's colours returning street by street (the survey); camera moves from the black streets to yellow Belgravia with the matching printed keys; a camera push onto his 30·7; his bars filling; one figure in three; a highlighter on "OLD AGE"; a stamp; a speech bubble giving way to tally marks.
- **Transitions:** dive, slide, push, page turn, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 709 px, x 145–855); 14 groups of at most 2 lines.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 27,438,552 bytes (the dense map detail at CRF 18).
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.1 LUFS integrated, −2.0 dBTP true peak, LRA 2.2.
- **Clipping:** sample peak −2.03 dBFS, flat factor 0; audio md5 `84c4e2a151898ffbd963c21a614d1086`.
- **First frame:** equals the thumbnail (1.80/255, H.264 only); the thumbnail equals the candidate B render (0.79/255; signature and grain only); mean luminance 78.9/255; narration placed at 0.05 s (first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 14 groups of at most 2 lines; plate x 145–855, y 300–460; first caption at 0.22 s.
- **Narration:** placements 0.05 / 4.35 / 7.30 / 12.10 / 17.30 / 22.65 / 27.05 s; clip ends 4.00 / 6.95 / 11.74 / 16.88 / 22.16 / 25.89 / 29.82 s; no overlaps.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): word for word except "colored" (US spelling of "coloured") and "RM" (Aarambh);
  - small.en, no prompt: word for word except "colored" and "R.U.M.B" (Aarambh);
  - small.en with a name prompt: exact apart from "colored" (`qa/asr_small_crosscheck.txt`).
- **Sync** (`qa/sync.txt`, 24 events): each cue lands within 0.20 s of its word (0.05–0.20 s before; the headline fade follows "shipowner"); transitions start 0.27–0.40 s ahead of the sentence onsets. Including: question mark 2.27 on "doubted" (2.32); grey 2.48 on "London's" (2.48); reveal 4.56 on "paid" (4.66); pill 6.06 on "street" (6.16); sweep 7.82 on "coloured" (7.92); black 9.02 on "black" (9.12); yellow 10.64 on "yellow" (10.74); 30·7 12.82 on "30" (12.94); bars 14.20 on "lived" (14.30); 1 in 3 15.54 on "nearly" (15.66); "OLD AGE" 18.92 on "old" (19.02); stamp 20.52 on "made" (20.62); bubble 23.10 on "doubt" (23.20); wobble 23.98 on "don't" (24.08); tally 24.96 on "count" (25.04).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (44 frames incl. t = 0, every transition and the ending).
- **Fixes before the full render:**
  - the cover round above (B chosen);
  - the 1891 page's top line was cut by the first crop (crop moved up), and its "30·7" was too small on a phone, so a whole-page camera push onto it was added (a print-only zoom spilled past the page edge);
  - the black Westminster streets were small and the halo tinted them brown, so the camera now pushes in on them (and pans to Belgravia) with a lighter halo;
  - the 1908 stamp was enlarged 1.75×.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps and audio statistics; no human listening was done.
- **Images:** the map in scene 2 is the 1898-9 revision; the 30.7% figure comes from the 1889–91 survey. The narration does not date the map. No photograph of Booth's investigators at work was used.
- **Commons API:** rate-limited (HTTP 429) for the whole session; the portrait came through the file page and thumbnail server.
- **File size:** 27.4 MB (larger than recent episodes because of the dense map detail at the house CRF 18).
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
