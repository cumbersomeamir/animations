# 41 — English-27 30 s #01: Benjamin Franklin and the lightning rod, "GIVE LIGHTNING A PATH" (eighth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-11-30-english-27 (the user's brief "NEXT EPISODE — English batch 27, authorized 30 November"; worked on 2026-11-30)
- **Video:** `videos/aarambh/production/30s/2026-11-30-english-27/aarambh-30s-english27-01.mp4`
  - sha256 `65ca44153dfaeac812a3e6b48049da16e30b42fab5938922f1ad74584bc87daa`
- **Thumbnail:** `videos/aarambh/production/30s/2026-11-30-english-27/aarambh-30s-english27-01-thumbnail.png` (1080x1920 RGB; it is frame 0)
  - sha256 `a0f9acb6d41f73bf40d285ab97e4c576850e3dfda7a83b28876b72214f57aba5`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic suggested:** "How engineer Emily Warren Roebling helped finish the Brooklyn Bridge." A cleared portrait and moving VOX scrapbook pages; explain the documented work she undertook when Washington Roebling became ill, and credit the team accurately.
- **Replacement rule:** "Check actual delivered topic history and latest app feedback. If the topic overlaps, choose a substantially different question in the same approved genre and record the change." Verify factual claims from primary sources.
- **Keep:** the app-specific visual skill, current branding, English narration and captions, and licensed or original music.
- **Structure:** start on a strong truthful frame and thumbnail, hook immediately, build and prove one mechanism, resolve it and give a short supported CTA. One visual idea per shot, large spare text, upper safe-zone captions, purposeful depth and movement.
- **Deliverable:** a real 30.000 s vertical 1080x1920 H.264/yuv420p MP4 with AAC; check disk early; full decode and QA for captions, cuts and sound; source notes and the first-frame thumbnail.
  - Commit and push the exact output `videos/aarambh/production/30s/2026-11-30-english-27/aarambh-30s-english27-01.mp4` plus the thumbnail to `claude-video/aarambh`.
  - If batch 26 is unfinished, finish and push it first.
  - No paid APIs, Blender or social publishing.

## Pre-flight (2026-11-30)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `581ed84`; clean tree.
- **Batch 26:** complete; its MP4 on the remote has sha256 `29ce3a17…74c8ed18`, matching record 40. Nothing to finish.
- **Duplicates:** no `2026-11-30-english-27` folder existed; it was created after `test ! -e`. Earlier batches untouched.
- **Disk:** 26 GB free; no streaming or temporary-space workaround needed.
- **Pilot helper:** the pilot-01 helper `.pyc` rewritten by the audio build was restored before commit.

## Topic check and replacement
- **Delivered history:** episode 16 (english-14, record `28`) was "Emily Warren Roebling and the Brooklyn Bridge: she wrote down and carried the bedridden chief engineer's instructions and learned the engineering" (Linda Hall Library; Brooklyn Museum portraits; RPI 1867 caisson drawing). The brief's question (her documented work while Washington Roebling was ill, crediting the team) is that episode's core.
- **Replacement:** Benjamin Franklin and the lightning rod. A grep for franklin, lightning, faraday and newton over `videos/aarambh` found only a third-party `package-lock.json`, so it is fresh. It is also an engineering problem: protecting buildings.
- **Same genre, substantially different question:**
  - Question: "how do you protect a building from lightning?" (Roebling: "who carried the engineering when the chief engineer fell ill?").
  - Mechanism: lightning is electrical, so a pointed, grounded metal rod gives it a path into the earth.
  - Setting: storms, a sentry box, a field in France, a house diagram (no bridges, caissons or cables).
  - Lesson: when you can't stop a danger, give it a safe path. This differs from Röntgen's "test one change at a time" (26) and Leavitt's "compare like with like" (25).
- **Earlier electricity topics:** Morse (10; telegraph) and Lamarr & Antheil (04, 07; radio) are electrical but about signals, not protection.

## First frame (rule)
- **Frame 0 (t = 0):**
  - the real portrait of Franklin (Duplessis, c. 1785; left, tilted print with tape);
  - a house at night in rain, a lightning bolt striking its pointed rod, the rod glowing gold down into the ground;
  - "GIVE LIGHTNING" (cream) / "A PATH" (gold): 4 words.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 53.1/255.
- **No caption at frame 0:** the first caption appears at 0.22 s.
- **Truthful words:** a grounded rod gives the strike a path; his 1753 text says the lightning passes "thro the Metal into the Ground".

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.87 | "Lightning could burn a house down. Benjamin Franklin had a plan." | frame-0 composition; a second strike on "burn"; a light sweep across the portrait on his name |
| question | 4.20–6.40 | "Was lightning a giant electric spark?" | hard cut with flash (4.14): a bolt in the sky beside a tabletop spark gap; the bolt flashes on "giant", the small spark crackles on "spark"; "=" then "?" |
| proof 1: his test | 6.75–10.4 | "In 1752, French experimenters tried his test:" | push (6.45–6.70) to a cream page: his real 1751 plate, Fig. 9 (a man on an insulated stand in a sentry box) circled in gold; "his 1751 book"; stamp "1752 / FRANCE" |
| proof 2: it worked | 10.9–13.77 | "a tall iron rod drew sparks from a storm." | whip (10.58–10.88) to a storm field: a tall pointed iron rod on a stand insulated by glass, a man holding a brass wire near its base; sparks jump; "SPARKS" |
| proof 3: the instructions | 14.10–18.56 | "So he published how: a pointed rod above the roof, down into moist ground." | page turn (13.75–14.10) to a cream diagram: stamp "1753 PRINTED"; the rod rises above the roof with a glowing point ("pointed", "6–8 ft"), then goes down ("3–4 ft", "moist ground"); "Poor Richard Improved, 1753" |
| mechanism | 18.90–21.97 | "Lightning follows the metal into the earth, not the house." | push (18.60–18.85): the house at night with neighbours behind; the bolt hits the point; a gold current runs down the rod; rings spread in the earth; the windows stay lit; "SAFE" |
| payoff | 22.30–25.69 | "Lesson: when you can't stop a danger, give it a safe path." | slide (21.95–22.30) to a cream page: a storm over a house; rain runs down the gutter and downpipe (blue) and lightning down the rod (gold); card "give it a safe path" |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 75 words)
1. Lightning could burn a house down. Benjamin Franklin had a plan.
2. Was lightning a giant electric spark?
3. In 1752, French experimenters tried his test: a tall iron rod drew sparks from a storm.
4. So he published how: a pointed rod above the roof, down into moist ground.
5. Lightning follows the metal into the earth, not the house.
6. Lesson: when you can't stop a danger, give it a safe path.
7. Download Aarambh to support livelihood tools.

- **TTS-only spellings:** "seventeen fifty-two" and "Aa-rumbh".
- **Phoneme overrides:** none needed.

## Sources (accessed 2026-11-30)
- **Primary, 1751:** B. Franklin, *Experiments and Observations on Electricity, made at Philadelphia in America* (London, 1751), p. 63, from the Internet Archive OCR text of the Smithsonian copy (https://archive.org/details/experimentsobser00fran). Verbatim, with the long s normalised: "On the top of some high tower or steeple, place a kind of sentry-box, (as in Fig. 9.) big enough to contain a man and an electrical stand. From the middle of the stand, let an iron rod rise and pass bending out of the door, and then upright 20 or 30 feet, pointed very sharp at the end. If the electrical stand be kept clean and dry, a man standing on it when such clouds are passing low, might be electrified and afford sparks…"
- **Primary, 1753:** B. Franklin, *Poor Richard Improved, 1753*, "How to secure Houses, &c. from Lightning". Library of America text at https://usinfo.org/usia/usinfo.state.gov/usa/infousa/facts/loa/bf1753.htm, cross-checked against ushistory.org and the quotation in Physics Today.
  - "Provide a small Iron Rod";
  - "one End being three or four Feet in the moist Ground, the other may be six or eight Feet above the highest Part of the Building";
  - "about a Foot of Brass Wire … sharpened to a fine Point";
  - "the Rod may be secured to the House by a few small Staples";
  - "A House thus furnished will not be damaged by Lightning, it being attracted by the Points, and passing thro the Metal into the Ground without hurting any Thing."
  - Founders Online (the National Archives edition) could not be read from this container: its pages returned empty 202 responses, and a direct request was refused by the session's safety classifier, so it was not retried.
- **E. P. Krider, "Benjamin Franklin and lightning rods", Physics Today 59(1), 42 (2006):** https://physicstoday.aip.org/features/benjamin-franklin-and-lightning-rods
  - Marly: "On 10 May 1752, as a thunderstorm passed over the village of Marly-la-Ville, a retired French dragoon, acting on instructions from naturalist Thomas-François Dalibard, drew sparks from a tall iron rod".
  - Dalibard and Delor "acknowledged that they had merely followed a path that Benjamin Franklin had traced for them".
  - The first grounded rods on the Academy of Philadelphia and the Pennsylvania State House (late summer or fall of 1752).
  - North American reports showed that grounded rods protected houses.
  - Kinnersley's 1761 line: "Conductors for the Lightning as for the Rain".
- **Licences (Wikimedia Commons file pages):**
  - "Joseph Siffrein Duplessis - Benjamin Franklin - Google Art Project.jpg" (c. 1785; public domain);
  - "Experiments and observations on electricity - made at Philadelphia in America (1751) (14755681546).jpg" (Internet Archive Book Images, Smithsonian Libraries; "No restrictions").

## Claim map (documented, interpretive, illustrative)
- **Documented:**
  - his test (1751 book: a pointed iron rod 20 or 30 feet up from an insulated stand in a sentry box, Fig. 9);
  - French experimenters tried it in 1752 and a tall iron rod drew sparks from a storm (Marly, 10 May 1752, following his instructions; Physics Today);
  - he published how (*Poor Richard Improved*, 1753);
  - the rod 6–8 ft above the building, 3–4 ft in moist ground, a sharpened point;
  - "passing thro the Metal into the Ground without hurting any Thing".
- **Interpretive:**
  - "Lightning could burn a house down": the fire danger the rods addressed (his rods were "of Use to Mankind, in preserving Houses, Churches, Ships"; ushistory: rods protect houses "from burning down");
  - "Was lightning a giant electric spark?" frames his hypothesis that the lightning was electrical, which the sparks confirmed;
  - "Franklin had a plan" = his published proposal.
- **Illustrative:**
  - the Marly rig is a schematic (sources differ on the rod's height: 40 ft, 12.2 m, 50 ft; no height is shown);
  - the man is generic (Physics Today: a retired dragoon, unnamed);
  - the 1753 instructions are drawn as a diagram, not the almanac page;
  - the gold current, earth rings and "SAFE" are visual aids;
  - the lesson's gutter-and-rod drawing echoes Kinnersley's 1761 comparison (not voiced).
- **Deliberately not claimed:**
  - the kite experiment (its details and date are debated; Franklin did not know of Marly when he flew it);
  - that Franklin performed the sentry-box test himself;
  - that every rod prevents all damage (a 1761 strike melted a rod's brass point);
  - any installation or safety advice.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** the portrait as a taped print (frame 0); his real 1751 plate on a cream page with a gold ring on Fig. 9.
- **Look:** deep-green storm nights, cream paper pages, gold accents, and cool white for lightning; Fraunces/Inter; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 4-word hook, "=", "?", "his 1751 book", "1752 / FRANCE", "SPARKS", "1753 PRINTED", "pointed", "6–8 ft", "3–4 ft", "moist ground", "Poor Richard Improved, 1753", "SAFE", "rain", "lightning", "give it a safe path", plus the spoken caption.
- **Depth and meaningful motion:**
  - parallax clouds and rain;
  - repeated strikes;
  - a bolt beside a tabletop spark;
  - a whip into a storm field;
  - the rod drawing up and down with dimensions;
  - the strike running down the rod into spreading rings, with houses at three depths;
  - safe paths filling on the lesson page.
- **Transitions:** hard cut + flash, push, whip, page turn, push, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460; frame-0 elements start at y ≥ 560; "SPARKS" was moved up from the bottom UI zone.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 9.1 MB.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.5 dBTP true peak, LRA 2.8.
- **Clipping:** sample peak −1.56 dBFS, flat factor 0; audio md5 `4df3d3fa475fac47ce8184d1fc0a0fba`.
- **First frame:** equals the thumbnail composition (1.34/255, H.264 only); mean luminance 53.1/255; crack and thunder from 0.00 s; narration placed at 0.05 s (speech onset +0.04 s; first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 13 groups of at most 2 lines; widest line 649 px, so the plate runs x 145–855 and y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.03–0.04 s after its placement. ASR stamps "Lightning" (S5) late and "Download" early, so those captions fall back to the placed starts.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`), 75 words: matches the script word for word except "RM" (Aarambh);
  - small.en, no prompt: word for word except "R.U.M.B" (app name);
  - small.en with a name prompt: exact.
- **Sync** (`qa/sync.txt`), 24 events, including:
  - the restrike at 0.65 on "burn" (0.80);
  - the sweep at 2.38 on "Benjamin" (2.48);
  - the bolt at 4.93 on "giant" (5.08);
  - the spark at 5.70 on "spark" (5.90);
  - the 1752 stamp at 7.03 on "1752" (7.18);
  - the Marly sparks at 12.23 on "drew sparks" (12.38–12.68);
  - "pointed" at 15.71 (15.86); "6–8 ft" at 16.31 on "above" (16.46); "moist ground" at 17.62 (17.72);
  - the strike at 18.95 on "Lightning" (placed 18.90);
  - the current at 19.28 on "follows";
  - the earth rings at 20.14 on "into the earth";
  - "SAFE" at 21.30 on "the house";
  - the paths at 24.47 on "give" (24.62);
  - the card at 25.35 on "path" (25.30).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (28 frames incl. t = 0 and the ending).
- **Fixes before the final render:**
  - frame 0's ground rings overlapped the headline, so the house and ground were raised;
  - the plate crop cut off Fig. 9, so it was re-cropped to show the whole sentry box;
  - a "20–30 ft" label on the Marly rod was removed, because that height is Franklin's proposal, not the Marly rod;
  - "SPARKS" moved out of the bottom UI zone;
  - the citation was renamed "Poor Richard Improved, 1753".

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done.
- **Sources not opened directly:**
  - Founders Online (empty 202 responses, then a classifier refusal; not worked around);
  - APS News (403);
  - Project Gutenberg (503).
  The 1751 text was read from the Internet Archive OCR. The 1753 text is the Library of America transcription, matched across three pages.
- **Simplifications:**
  - one rod per house;
  - a schematic Marly rig;
  - a diagram instead of the almanac page;
  - Kinnersley's rain/lightning comparison used visually but not voiced.
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
