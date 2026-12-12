# 50 — English-36 30 s #01: László Bíró and the rotating ball (cover "WHY A / BALL?") (seventeenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-12-english-36 (the user's brief "Batch 36 • 2026-12-12-english-36 • aarambh"; worked on 2026-12-12)
- **Video:** `videos/aarambh/production/30s/2026-12-12-english-36/aarambh-30s-english36-01.mp4`
  - sha256 `89d2f340834dde7919cdaca7f827f2914680294df9ad2faf83d5532ec5fcba7b`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-12-english-36/aarambh-30s-english36-01-thumbnail.png` (1080x1920 RGB; it is frame 0 = the winning candidate A)
  - sha256 `257f04a039121bd1fc602b708f37646d43ca4042d983ba286044dc5165232fcd`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic:** "one fresh 30-second English app video. László Bíró and the rotating ball that made his pen practical. Cleared portraits and distinct VOX scrapbook pages."
- **Repeat rule:** "Check actual delivered topic history and use a substantially different verified same-genre subject if this repeats. Preserve approved creative format and app feedback."
- **Cover:** "Compare two truthful 160px thumbnail concepts and use the strongest as frame zero, with a striking focal point and sparse large text."
- **Structure:** a clear hook, animated visual proof, useful payoff and short relevant CTA; English narration and upper-safe-area English captions only; licensed or original music below speech.
- **Deliverable:** exactly 30.000 s vertical 1080x1920 H.264/yuv420p with AAC; verify full decode, audio, captions and representative frames; commit and push the MP4 and first-frame thumbnail to `cumbersomeamir/animations` branch `claude-video/aarambh`, preserving previous outputs, at `videos/aarambh/production/30s/2026-12-12-english-36/aarambh-30s-english36-01.mp4`; report commit and QA.

## Pre-flight (2026-12-12)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, clean, at `bd61d53` (english-35, record 49).
- **No active work;** no `2026-12-12-english-36` folder existed; it was created after `test ! -e`. 57 GB free disk.
- **Environment survived:** the scratchpad venv, models and `node_modules` were intact; the CTA sentence re-synthesised byte-identical (md5 `611764a9…`), so the narrator is unchanged.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check (no repeat; topic kept)
- **Delivered history:** episodes 01–37 (`11-production-format.md` and records 06–49). A grep for bíró/biro, ballpoint, ball point, birome and pen over the context found no delivered episode about Bíró, the ballpoint or any pen.
- **Same genre as recent episodes:** an inventor's own patent pages as proof (as in episode 35, Margaret Knight), with a portrait and a mechanism shown in motion.
- **Different from the nearest episodes:** a different person, object (a writing tool), mechanism (a rotating ball sealing thick ink) and lesson ("if a better material won't fit, redesign the tool").

## Verification (what is documented)
- **Institutional:**
  - **[NIHF]** National Inventors Hall of Fame, "László József Bíró": a journalist; fountain-pen ink smudged and took time to dry; newspaper ink dried faster and left the paper smudge-free, but was too thick to flow through the tip; his pen used "a ball that freely rotated in a socket", which "picked up ink from a reservoir and applied it to the page"; U.S. 2,390,636.
  - **[DPMA]** German Patent and Trade Mark Office, "Inventions that made history: Ballpoint pen": editor of a cultural magazine; John J. Loud's 1888 patent (US 392,046) used a ball but was too coarse for paper; the ink had to be neither too liquid nor too viscous; developed with his brother György, a chemist; 1938 patents GB 498,997 and CH 204,880; he left Hungary on 31 Dec 1938 for Argentina; the Birome; 1943 filings; later the RAF and Bich. DPMA also hosts the GB 498,997 PDF used here.
  - **[WIKI]** English Wikipedia, "László Bíró" and "Ballpoint pen": context only.
- **Primary, read directly:**
  - **[GB498997]** GB 498,997 "Improved Fountain Pen": "Application Date: June 15, 1938."; "Complete Specification Accepted: Jan. 17, 1939."; "I, László József Bíró, of 18a Lonyai u., Budapest, IX, Hungary, Journalist"; "fountain pens of the kind in which the writing means is a rotatably mounted small ball"; "a soft, pulpy dye … pressed against the ball by a specially arranged spring"; "A small ball 1 … may easily turn therein"; "Owing to the fact that the dye is hermetically closed in the space 5, it will not become dry". (His claim that it writes "about forty times" longer was not used.)
  - **[US2390636]** U.S. 2,390,636 "Writing instrument" (filed June 17, 1943; Argentina April 17, 1943; granted Dec. 11, 1945): a "freely rotatable ball"; a "substantially air-tight closure"; "thick or dense ink"; channels keep the ball covered with ink.
  - **[US392046]** J. J. Loud, "Pen", U.S. 392,046 (Oct. 30, 1888): a ball point for marking "rough surfaces—such as wood, coarse wrapping-paper" "where an ordinary pen could not be used".
  - **[AD1945]** the Birome advertisement (Revista Leoplán, 1945): "Escribe con punta esférica", "Seca en el acto", "Biro, Meyne & Biro".
- **Not reachable, not worked around:** Britannica (Cloudflare check) and Smithsonian Magazine (blocked); the Wikimedia Commons API returned HTTP 429 at times. Commons file pages and 1280 px thumbnails loaded.

## Licences and image choices
- **Portrait:** "Laszlo biro inventor.jpg" (c. 1950s): PD-AR-Photo + PD-1996. Caveat: the Commons source is a 2024 Infobae article, so the original publication is not documented. The crop stops above the mouth so the cigarette holder in the original is left out; nothing is retouched.
- **Rejected:** a 1978 photograph of him in Argentina (its US copyright was restored under the URAA); other Commons files named "Biro László" show other people.
- **Patent and ad:** GB 498,997 (1939 HMSO print, Crown copyright expired); the 1945 Leoplán ad (PD-AR anonymous + PD-1996).

## Thumbnail art direction (two candidates, phone-grid comparison)
- **Candidate A, "WHY A / BALL?":** an original lit macro ballpoint tip on a diagonal, its steel ball writing a looping blue line on a cream paper strip; his portrait as a small taped print.
- **Candidate B, "THE BALL / THAT WRITES":** his own 1938 Fig. 2 as the hero print, the ball tinted gold and lit; the same small portrait.
- **Final at 160 px:** subject-region luminance A mean 139.4, sd 69.8; B mean 165.9, sd 79.5 (`qa/thumbnail_candidates.txt`, `qa/thumbnail_phone_grid.png`).
- **Winner: A.** One lit object on a diagonal with the glowing ball as the brightest point; short large words. B reads as a pale card at phone size and its gold ball is small.

## First frame (rule)
- **Frame 0 (t = 0):** candidate A: the lit tip, the written line, his portrait, "WHY A" cream / "BALL?" gold.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 90.8/255; a soft bell and paper rustle from 0.00 s.
- **No caption at frame 0:** the first caption appears at 0.22 s; the first word ("Why", 0.05 s) matches the cover.
- **Promise and payoff:** "Why a ball?" is answered at 10.6–21.3 s: the ball turns in the tip, carries thick ink onto the paper, and keeps the ink sealed so it won't dry.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–2.18 | "Why does your pen write with a tiny ball?" | frame-0 composition; the ball keeps writing (0.86); it glows on "tiny ball" (1.68); the headline fades (1.98) |
| setup | 2.70–7.35 | "Journalist László Bíró saw newspaper ink dry fast, without smudging." | push (2.38–2.70) to a scrapbook page: the opening lines of his 1938 patent, "Journalist," highlighted (2.99); his portrait; a newsprint page with a wet blue pen line on it; a gentle camera push onto the page (4.38); a finger swipes across (5.28–6.53): the print stays crisp, the wet pen ink smears; pill "DRIES FAST" |
| problem | 7.80–10.15 | "But it was too thick to flow through a fountain pen." | slide (7.47–7.78) to a gold fountain-pen nib; a drop of thick ink falls and lands on it (7.82–8.24); pill "TOO THICK" (8.12); the drop strains at the slit and stops (8.78) |
| proof 1: the patent | 10.60–14.70 | "His 1938 patent: a tiny ball, free to turn in the tip." | page turn (10.30–10.60) to GB 498,997: camera onto "Application Date: June 15, 1938." highlighted (10.74); camera down and in to his Fig. 2 ball, ringed (12.76); the ball turns gold with spin arrows (13.77) |
| proof 2: how it works | 15.15–18.16 | "Rolling, it carries thick ink from inside onto the paper." | dive (14.80–15.25) into the ball → a cut-away of the tip (after his figures): the ball rolls (15.32), the paper moves, ink in the channel (16.18), a line of ink laid on the paper with a glow where they meet (17.30) |
| payoff | 18.60–21.25 | "Sealed behind the ball, the ink won't dry out." | the camera pulls back and the paper lifts away (18.70): air dots stay outside, a gold ring seals the ball; his 1938 line lands with "hermetically closed" and "not become dry" highlighted (20.24) |
| lesson | 22.30–25.86 | "Lesson: if a better material won't fit, redesign the tool." | slide (21.95–22.28) to his 1945 Birome ad and portrait; a light sweep (22.38); "Seca en el acto" highlighted with pill '"dries on the spot"' (23.36); a ring on the ad's pen tip and stamp "REDESIGN / THE TOOL" (24.92) |
| CTA | 27.05–29.82 | "Download Aarambh to support livelihood tools." | CTA slide (26.65–27.05): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 77 words)
1. Why does your pen write with a tiny ball? (0.05)
2. Journalist László Bíró saw newspaper ink dry fast, without smudging. (2.70; TTS text "Lahslo Beero")
3. But it was too thick to flow through a fountain pen. (7.80)
4. His 1938 patent: a tiny ball, free to turn in the tip. (10.60; TTS text "nineteen thirty-eight")
5. Rolling, it carries thick ink from inside onto the paper. (15.15)
6. Sealed behind the ball, the ink won't dry out. (18.60)
7. Lesson: if a better material won't fit, redesign the tool. (22.30)
8. Download Aarambh to support livelihood tools. (27.05; the established CTA take)
- **One phoneme override:** `bˈɪɹoʊ` → `bˈiːɹˌoʊ` (his surname as "BEE-roh"); small.en hears "Laszlo Biro".
- **Cut for pacing:** a sentence on the 1945 ad ("Dries on the spot") was dropped; the ad still appears in the lesson with that line highlighted.

## Sources (accessed 2026-12-12)
- **[NIHF]** https://www.invent.org/inductees/laszlo-josef-biro
- **[DPMA]** https://www.dpma.de/en/explore/milestones/inventions-that-made-history/ballpoint-pen
- **[GB498997]** https://www.dpma.de/fileadmin/user_upload/Dokumente/Entdecken/Meilensteine/Erfindungen_die_Geschichten_schrieben/Kugelschreiber/gb498997a_improvedfountainpen1939.pdf
- **[US2390636]** https://patents.google.com/patent/US2390636A (PDF: https://patentimages.storage.googleapis.com/f8/25/3a/496bcafc8d38d6/US2390636.pdf)
- **[US392046]** https://patents.google.com/patent/US392046A
- **[POR]** https://commons.wikimedia.org/wiki/File:Laszlo_biro_inventor.jpg
- **[AD1945]** https://commons.wikimedia.org/wiki/File:Bol%C3%ADgrafo_marca_birome_I.jpg
- **[WIKI]** https://en.wikipedia.org/wiki/L%C3%A1szl%C3%B3_B%C3%ADr%C3%B3 and https://en.wikipedia.org/wiki/Ballpoint_pen (context only)

## Claim map (documented, interpretive, illustrative)
- **"Why does your pen write with a tiny ball?"**: framing question; answered by [GB498997] and [NIHF].
- **"Journalist László Bíró"**: [GB498997] "…Hungary, Journalist" (shown highlighted); [NIHF] journalist; [DPMA] editor of a cultural magazine.
- **"saw newspaper ink dry fast, without smudging"**: [NIHF] newspaper ink dried faster and left the paper smudge-free.
- **"But it was too thick to flow through a fountain pen"**: [NIHF] too thick to flow through the tip; [DPMA] the ink had to be neither too liquid nor too viscous.
- **"His 1938 patent: a tiny ball, free to turn in the tip"**: [GB498997] application dated June 15, 1938; "a rotatably mounted small ball", "may easily turn therein". DPMA calls GB 498,997 one of his 1938 patents; it was accepted in 1939.
- **"Rolling, it carries thick ink from inside onto the paper"**: [NIHF] the ball "picked up ink from a reservoir and applied it to the page"; [GB498997] "a soft, pulpy dye … pressed against the ball"; [US2390636] "thick or dense ink".
- **"Sealed behind the ball, the ink won't dry out"**: [GB498997] "the dye is hermetically closed in the space 5, it will not become dry" (shown highlighted); [US2390636] "substantially air-tight closure".
- **Lesson:** interpretive and practical; the 1945 ad's "Seca en el acto" (dries on the spot) shows the material he wanted, now in a pen.
- **Not claimed:** that he invented the ball point (Loud 1888 used one for rough surfaces), that he worked alone (his brother György was a chemist), or any sales or "first" record.
- **Illustrative:** the hero pen, the nib, the drop, the newspaper, the swipe test, the cut-away (simplified from his figures; not his exact geometry), air dots, rings, arrows and the stamp.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** his 1938 patent (opening lines, date, drawing sheet, "will not become dry" lines), his 1945 Birome ad, a c. 1950s portrait.
- **Distinct pages:** a lit desk (hook), a newsprint page, a dark-green nib study, a patent document page, a dark cut-away study, the ad page, the CTA.
- **Look:** deep-green and warm-brown backgrounds, cream paper pages, gold accents; Fraunces/Inter/JetBrains Mono; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words beyond the period print: the cover's "WHY A / BALL?", "DRIES FAST", "TOO THICK", '"dries on the spot"', "REDESIGN / THE TOOL", the CTA.
- **Meaningful motion:** the ball writing; a swipe that smears wet pen ink but not print; a thick drop that will not go down the slit; a camera onto his date and his Fig. 2; the ball turning; a cut-away where the ball rolls ink onto paper; the paper lifting away while air stays out.
- **Transitions:** push, slide, page turn, dive, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460 (widest 709 px, x 145–855); 15 groups of at most 2 lines.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 14,172,210 bytes.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.9 dBTP true peak, LRA 3.4.
- **Clipping:** sample peak −1.87 dBFS, flat factor 0; audio md5 `3f02789152d6aeba6be38114d5655113`.
- **First frame:** equals the thumbnail (1.43/255, H.264 only); the thumbnail vs the candidate A render 0.75/255 (lighter seam lines on the ball after the comparison, grain); mean luminance 90.8/255; narration placed at 0.05 s (first window above −34 dBFS at 0.09 s).
- **Captions** (`qa/caption_bounds.txt`): 15 groups of at most 2 lines; plate x 145–855, y 300–460; first caption at 0.22 s.
- **Narration:** placements 0.05 / 2.70 / 7.80 / 10.60 / 15.15 / 18.60 / 22.30 / 27.05 s; clip ends 2.18 / 7.35 / 10.15 / 14.70 / 18.16 / 21.25 / 25.86 / 29.82 s; no overlaps.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`): word for word except "Los Lo Biro" (his name) and "RM" (Aarambh);
  - small.en, no prompt: word for word except "Laszlo Biro" without accents and "Rump" (Aarambh);
  - small.en with a name prompt: exact, plus the prompt echoed into the trailing silence (a known Whisper artefact) (`qa/asr_small_crosscheck.txt`).
- **Sync** (`qa/sync.txt`, 25 events): cues land 0.10–0.15 s before their words; the headline fade follows "ball?"; the drop lands with "But" (7.78); transitions start 0.30–0.40 s ahead of the sentence onsets. Including: write 0.86 on "write" (0.96); glow 1.68 on "tiny" (1.78); "Journalist," 2.84 on "Journalist" (2.94); newspaper 4.38 (4.48); swipe 5.28 on "dry" (5.38); "TOO THICK" 8.12 on "too" (8.22); strain 8.78 on "flow" (8.88); date 10.74 on "1938" (10.84); Fig. 2 ball 12.76 on "a" (12.86); spin 13.77 on "turn" (13.92); roll 15.32 on "Rolling" (15.42); ink 16.18 on "thick" (16.28); ink meets paper 17.30 on "onto" (17.40); seal 18.70 on "Sealed" (18.80); "not become dry" 20.24 on "won't" (20.34); "Seca en el acto" 23.36 on "material" (23.46); stamp 24.92 on "redesign" (25.02).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (42 frames incl. t = 0, every transition and the ending).
- **Fixes before the final render:**
  - the "Journalist," highlight and the clipping crop were measured from the scan (the first crop showed part of a third line);
  - the wet pen line moved from under the clipping onto the newsprint, larger, so the swipe visibly smears it while the print stays crisp;
  - the camera push in scene 2 now anchors at y 600 so his portrait stays below the caption band (the first push slid it under the caption);
  - the patent date was too small on a phone, so the camera now zooms onto "Application Date: June 15, 1938." (2.6×) before moving to Fig. 2; its highlight box was re-measured from the scan;
  - the ad highlight was on the wrong bullet ("Permite hacer muchas copias"); re-measured onto "Seca en el acto"; the ring on the ad's pen tip re-measured;
  - a bigger ink drop; lighter seam lines on the steel ball; thicker spin arrows.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps and audio statistics; no human listening was done (his name's stress and "Aarambh" in particular).
- **Portrait provenance:** PD-AR-Photo with an undocumented original publication (Commons cites a 2024 article); cropped above the mouth.
- **Blocked sources:** Britannica and Smithsonian were not reachable and were not worked around; Commons API rate limits at times.
- **Cut-away:** simplified from his figures to show the principle; not a measured drawing of either patent.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
