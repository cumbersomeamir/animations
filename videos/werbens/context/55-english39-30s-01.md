# 55 — English-39 (batch39, 2026-12-15) 30 s #01: "10,000 FANS / A NEW SET?" (LEGO Ideas: fans pitch, fans prove demand, LEGO decides)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-15-english-39`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 38 had already been delivered and pushed (03a87a1); local and
  origin `claude-video/werbens` were both at 03a87a1 with a clean tree.
- No batch 39 existed: no `2026-12-15-english-39` folder and no context/55.
- CLAUDE.md, `05-progress.md`, all topic records (`context/11` rows 01–40) and the app notes (context/17, 27) were read.
- The project was created from the english-38 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-15-english-39/werbens-30s-english39-01.mp4`.
- Thumbnail: `werbens-30s-english39-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch39, authorised 15 December 2026)
- **Topic:** how the LEGO Ideas vote threshold turns fans into participants in product development. Verify the actual programme
  rules; use the exact app.werbens.com branding.
- **Check:** the actual prior deliveries; if the topic repeats one, substitute a verified fresh same-genre angle. Keep the approved
  format and feedback.
- **Cover:** two truthful 160 px thumbnails compared; the stronger is frame zero. A strong focal point, little text, an immediate
  hook, animated proof, a payoff and a relevant app CTA.
- **Sound and type:** English voiceover and upper safe-area English captions only; original or licensed music below narration.
- **Deliver:** exactly 30.000 s at 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push
  the finished MP4 and first-frame thumbnail to `claude-video/werbens`, keeping prior deliveries. MP4 path:
  `videos/werbens/production/30s/2026-12-15-english-39/werbens-30s-english39-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against the actual prior deliveries → not a repeat; the brief's topic is kept
**Search:** `git grep -i` over the whole Werbens workspace (context, production, briefs) for lego, ideas, cuusoo, crowdsourc,
co-creat, fan design, user-generated, vote, voting, supporter, threshold and royalt; and the episode log `context/11` rows 01–40.

**Result: no delivered episode covers LEGO Ideas, crowdsourced product ideas, a supporter threshold or fan designers.**
- "lego" appears only in **#15 English-13** (context/29, the IKEA effect), where LEGO models are one of the stimuli in the cited
  IKEA-effect experiments; "co-creat" appears only in that record's managerial note. That episode is about valuing what you build
  yourself, not about fans proposing products for a company to make.
- "vote" / "supporter" appear in no product-development context. The nearest delivered episode is **#40 English-38** (context/54,
  Wendy's "18 million"), where a brand gave one fan a public number to chase; this episode's mechanism is a standing programme in which
  fans submit designs, other fans' support qualifies them, and the company keeps the final decision.
- Binary hits (mp4 / png) are noise.

To keep it clearly apart from English-38 the episode does not use a goal meter or fill: the camera grammar is a turntable of four
stations (§7), and the payoff is about letting fans pitch and prove demand while the company keeps the final call. Nothing from
another episode's sources, lines, visuals or camera grammar is reused.

## 3. Brand re-check (facts; 2026-12-15, batch39)
- **Live site down today.** `https://app.werbens.com/` was re-checked with the batch-31 check script (scratchpad `appweb-dl-1215`)
  and once with curl: **HTTP 402**, `x-vercel-error: DEPLOYMENT_DISABLED`, body "Payment required DEPLOYMENT_DISABLED". The page
  served no app colours, fonts or logo, so nothing could be re-measured today. It was not retried and no workaround was used.
- **What was used instead:** the last verified snapshot, 2026-12-14 (`appweb-dl-1214`: HTTP 200 → `/app`, colour table, fonts Manrope
  / Space Grotesk, logo URL), which was byte-identical to 2026-12-13 and 2026-12-12; and the committed logo
  `assets/brand/app-werbens-logo.svg` (sha256 816c1761…, byte-identical to the live logo downloaded on 2026-12-14). Colour tokens are
  unchanged from English-38: dark navy, teal / mint / white, amber from the palette as an accent (door, chimney, coins).

## 4. Facts used (verified 2026-12-15) — tagged
Each page was saved and read as text (scratchpad `e39/dl-*`); the quotes below are verbatim.
1. **Wikipedia, "Lego Ideas"** (https://en.wikipedia.org/wiki/Lego_Ideas, read 2026-12-15):
   - the website "allows users to submit ideas for Lego products to be turned into potential sets available commercially";
     it "began in 2008 as an offshoot of the Japanese company CUUSOO" (Lego Cuusoo 2008–2014).
   - "The goal of every project is to be supported by 10,000 different users, which would then make the project eligible for review."
   - "Lego Ideas later changed the threshold to include a minimum number of 100 votes in the first 60 days after submission or the
     project would expire, followed by a year to reach 1,000 votes, another six months to reach 5,000 votes and finally six months to
     reach the 10,000 supported votes" (cites LEGO's 2016 guidelines update).
   - "All eligible projects are collectively reviewed … within any of the three tri-annual deadlines of May, September, or January";
     "a number of sets that have reached the 10,000 vote threshold have been rejected during the review".
   - "If the product is cleared for production, it is further developed by Lego set designers and the final model gets released as an
     official set under the 'Lego Ideas' banner. Users that have their projects produced receive ten copies of the final set, as well
     as a 1% royalty of the product's net sales and credit and bio in set materials" (cites LEGO's Product Idea Guidelines).
2. **LEGO help page** "What happens to my product idea after I reach 10,000 supporters?" (lego.com service help topics) — read only
   as a web-search summary: after a project reaches 10,000 supporters it "is considered to be in LEGO review and may be chosen to be
   produced as a LEGO Ideas set". lego.com itself returned 403 to this session (another lego.com page) and was not fetched.
3. **Brickset, Huw, 14 July 2026** ("Third 2025 Ideas review results announced", https://brickset.com/article/133211/third-2025-ideas-review-results-announced):
   "Three projects from the 75 that qualified during the third 2025 review period have passed review, so will be added to the backlog
   of LEGO Ideas sets, and released sometime next year." Four more went to the "parking lot" of ideas awaiting a decision.
4. **Brickset, Huw, 27 April 2026** ("Second 2025 Ideas results announced!", https://brickset.com/article/131424/second-2025-ideas-results-announced):
   "A record-breaking 146 projects qualified during the period"; three successful projects (plus one from the parking lot). Not used
   on screen; it confirms the scale of the filter.
5. **Brickset, Huw, 23 June 2025** ("LEGO Ideas Make it Move Inventor Kit", interview with the fan designer of an earlier Ideas set,
   https://brickset.com/article/122566/lego-ideas-make-it-move-inventor-kit): "with the financial benefits of receiving royalty payments
   on all sales of the official LEGO Typewriter set, I was able to go part-time with my teaching". Corroborates the royalty (the
   percentage is not stated there).
6. **Not reachable / not used:** ideas.lego.com (guidelines and how-it-works pages served HTTP 202 with an empty body), lego.com
   (403), help.ideas.lego.com (no response), brickfanatics.com (403) and gizmodo.com (403). None was retried and no workaround was used.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Can 10,000 fans turn an idea into a real set?" / 10,000 FANS / A NEW SET? | **Question** built on the documented threshold (10,000 supporters → eligible for review); the answer (§L5) is "not automatically" | 1, 2 |
| L2 | "On LEGO Ideas, fans post their own set designs." / LEGO IDEAS chip | **Documented, paraphrased** ("users … submit ideas for Lego products") | 1 |
| L3 | "Other fans vote to support the ones they want." | **Documented, paraphrased** (projects are "supported by … different users"; "votes" in the threshold rules) | 1 |
| L4 | "At 10,000 supporters, the idea goes to LEGO review." | **Documented** ("supported by 10,000 different users … eligible for review"; "considered to be in LEGO review") | 1, 2 |
| L5 | "Few get picked: in one recent round, 3 of 75 passed." / THIRD 2025 REVIEW · 3 OF 75 | **Documented, exact** (third 2025 review period: 3 of the 75 that qualified passed; results announced 14 July 2026) | 3 (4) |
| L6 | "LEGO designers finish the winners, and the fan earns a royalty." / ROYALTY | **Documented, paraphrased** ("further developed by Lego set designers … released as an official set"; "1% royalty of the product's net sales"; a fan designer's "royalty payments on all sales") | 1, 5 |
| L7 | "Let fans pitch and prove demand, but keep the final call." | **Practical advice** drawn from the programme — not a measured result | — |
| — | turntable, pillar, walls, plinths, brick models, pawns, crowd, hearts, sign, ghost box, desk, 75 small models, lifts, checks, scan light, box, coins, chips | **Illustration** | Original generic props (§7); no LEGO logo, minifigure, real set, box art or packaging; no real fan designer, project or person; hearts are illustrative, not one per vote; the sign counts 0 → 10,000 as story numbers; the review desk shows exactly 75 models and 3 passing |

**Not used:** the 1% figure on screen or in the narration (it rests on Wikipedia citing LEGO's guidelines; the voice says "a
royalty", and the post caption gives the figure with its source); the staged time limits (100 in 60 days, …; true, in the caption);
the ten copies and credit; the 146-project record round; names of any project or fan designer; any sales figure.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Spoken forms (`say`):** "LEGO" is read "Lego"; "10,000" (×2) "ten thousand"; "3 of 75" "three of seventy-five". No new phoneme
  override was needed; the general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **ASR of the narration only (Whisper base.en, per line):** L1–L4, L6, L7 word for word; L5 "past" for "passed" (homophone; "3"
  heard as "three"); L8 "Werbens" → "Warbins" (known). Whisper splits "10,000" into "10" / ",000" (the caption alignment handles it).
- **Caption alignment:** `WORD_FIX` pins onsets in all eight lines from the pauses and stop closures of the 100 Hz envelope;
  `WORD_TEXT_FIX` relabels "past." → "passed." and "Warbins" → "Werbens" in `words.json`; the caption text is the script text.

## 6. Final script (= final transcript) — 77 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: 10,000 FANS / A NEW SET?) | L1 | 0.12–3.43 | Can 10,000 fans turn an idea into a real set? |
| Super hook (post) | L2 | 3.85–7.07 | On LEGO Ideas, fans post their own set designs. |
| Super hook (support) | L3 | 7.45–9.97 | Other fans vote to support the ones they want. |
| Build-up (the threshold) | L4 | 10.35–13.97 | At 10,000 supporters, the idea goes to LEGO review. |
| Proof (the filter) | L5 | 14.40–18.39 | Few get picked: in one recent round, 3 of 75 passed. |
| Proof (production + reward) | L6 | 18.80–22.55 | LEGO designers finish the winners, and the fan earns a royalty. |
| Payoff | L7 | 22.95–26.46 | Let fans pitch and prove demand, but keep the final call. |
| CTA | L8 | 26.95–29.27 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`). Both show the same truthful picture: a fan's brick-built house on a plinth at the support
station, small fan pawns round it and hearts flying to a sign that reads ♥ 10,000.
- **A:** the whole support station from the front: the sign big under the headline, the house small on its plinth in the crowd.
- **B (chosen):** a low three-quarter view close on the house (gable, door, windows), the crowd behind it, the sign almost out of
  frame at the top.

First-pass fixes before the comparison: the house's stepped roof read as a stack of plates (now a pitched gable roof with a studded
ridge); stations behind the support station cluttered frame 0 (a central pillar carrying the sign and four low divider walls now make
each station a room); A's sign collided with the headline (new camera); B's roof sat under the headline (camera lowered the house).

Why B won:
- One strong focal point: at 160 px the big brick house reads at once as "a fan's idea"; in A it is a small object among pawns.
- Little text: B shows only the headline; A repeats "10,000" on the sign right under the headline.
- The hook still shows the 10,000 fans: from frame 0 the camera pulls back from the house to the crowd and the sign by "fans".

**Camera grammar (new): "the turntable".** Four dioramas on one round table — POST, SUPPORT, REVIEW, PRODUCTION — separated by low
walls round a central pillar. The table turns to bring each step of the programme to the camera; the camera holds, pushes and cranes:
- frame 0 close on the house at SUPPORT; a fast pull back to the crowd, with the sign folded while the camera moves, then the
  ♥ 10,000 sign pops back; a ghost box and a "?" round the house;
- a 270° spin through the whole pipeline to POST: fans pop up behind empty plinths and drop their own models on them;
- a quarter turn to SUPPORT: the crowd pops up, hearts fly into the sign, 0 → 10,000, burst and glow;
- a quarter turn to REVIEW: 75 small models on a desk, a scan light, 72 dim and sink, 3 rise on lifts with check badges;
- a quarter turn to PRODUCTION: team pawns add two bricks, a box folds up round the house, royalty coins fly to the fan;
- crane up over the whole turning table for the payoff; CTA.

**Meaningful motion:**
- the sign folds away while the camera pulls back and pops back with ♥ 10,000 at the end of "10,000"; hearts fly from the crowd into
  it; the crowd hops in a wave on "fans"; the ghost box pops round the house on "turn an idea" and the "?" on "real set";
- LEGO IDEAS chip on "LEGO"; five fan pawns pop up on "fans"; four models drop onto the plinths on "post"; the house drops last on
  "own"; a sparkle on "designs";
- the sign pops back with ♥ 0 as SUPPORT arrives; the crowd pops up in a wave on "Other fans"; votes (hearts) fly from "vote"; the
  count climbs and reaches 10,000 during "10,000" (burst, sign and plinth glow, crowd hop); the sign folds and the table turns on
  "goes to LEGO review";
- the scan light sweeps the desk on "Few get picked"; THIRD 2025 REVIEW chip on "one recent round"; on "3" 72 models dim and sink and
  3 rise; checks pop on "3", "of", "75" (3 OF 75); the three glow on "passed";
- team pawns pop up on "designers"; bricks fly onto the house on "finish"; a sparkle on "winners"; the box folds up and the lid drops on
  "and the fan"; the fan pops up on "fan"; coins fly to the fan on "earns a royalty" (ROYALTY);
- POST glows and its models hop on "pitch" (PITCH); SUPPORT glows, its crowd hops and the sign pops back on "prove" (PROVE); REVIEW
  glows and its team hops on "final call" (FINAL CALL).

**The sign never crosses the caption band.** The ♥ counter sign is the one big object with text that sits high in the frame. It folds
away before each camera move that would carry it through the band (the hook pull back, the crane into the spin, the turn to REVIEW)
and pops back once the camera has arrived (`signVis` in `scene_frame.part.js`; the English-38 lesson). Frame 0 is unchanged.

**Sparse type.** At most one big label at a time: 3 OF 75 · ROYALTY · PITCH · PROVE · FINAL CALL (all at y 1426). The 10,000 label
was dropped after the stills pass: the sign already shows the number. Everything else is wordless shapes and glyphs, apart from the two
chips and the sign's count.

**Captions.** English, in the upper band y 280–460, with 16 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (B minor for the hook, then G,
A, D for the threshold, E minor for the review, G add, A add, D for the CTA); event-tied piano notes (the house lands, the hit, the
first and last check, the lid, the royalty, the final call, CTA spread); foley for plinks, ticks, pops, zips, the bloop, the turntable
whirl and settle, chips, snaps, shimmer, the riser, chime, the scan, sink, stamps, glow, toss, hollow panel knocks, the thud, coin
drops, whooshes, slides and the tile; −15 LUFS. New synthesised foley types: `spinWhirl`, `scan`. Seed 20261215.

**Brand.** Dark navy, the app palette (teal / mint / white; amber from the palette as an accent) and the unchanged logo on the CTA
tile and the thumbnail (§3: the live site was down; the 2026-12-14 snapshot and the committed logo were used).

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | close on the fan's brick house at SUPPORT, the crowd behind, hearts flying up; 10,000 FANS / A NEW SET? |
| 0.25–3.25 | pull back (0.25–0.95), hold | sign folds (0.28–0.42) and pops back with ♥ 10,000 (0.86–1.08); hearts (from 0.5); crowd wave (1.1); ghost box (1.69); "?" (2.93) |
| 3.25–4.3 | crane up, 270° spin | the sign folds (3.2–3.34); the table turns through REVIEW and PRODUCTION to POST |
| 4.3–7.08 | POST | LEGO IDEAS (4.26); fan pawns (5.22); models drop (5.52–6.1); the house drops (6.15–6.45); sparkle (6.49) |
| 7.08–12.9 | SUPPORT | quarter turn (7.08–7.85); the sign pops back with ♥ 0 (7.86); the crowd pops up (7.48–8.15); hearts fly, 0 → 10,000 (8.0–11.0); burst + glow + hop (11.0) |
| 12.9–14.05 | quarter turn | the sign folds (12.95–13.09); to REVIEW |
| 14.05–18.4 | REVIEW | scan (14.43–15.6); THIRD 2025 REVIEW (15.8); 72 dim and sink, 3 rise (16.92–17.35); checks (16.95, 17.2, 17.32); 3 OF 75; glow (17.89) |
| 18.4–22.6 | PRODUCTION | quarter turn (18.4–19.25); team pawns (19.2); bricks (19.62–20.2); sparkle (20.22); box folds (20.6–21.1), lid (21.0–21.28); fan (21.29); coins (21.52–22.6); ROYALTY |
| 22.6–26.55 | crane up over the table | the table turns slowly; POST glows, PITCH (23.61); SUPPORT glows and the sign pops back, PROVE (24.28); REVIEW glows, FINAL CALL (25.77) |
| 26.55–30 | CTA | the stage sinks (26.55–26.85); logo tile (26.7–27.05); wordmark (27.55) + tagline |

## 9. QA (details in `production/30s/2026-12-15-english-39/QA.md`)
Delivered file = **render 2**: `werbens-30s-english39-01.mp4`, sha256 `9ec8f224…`, 16,107,816 bytes.
- **Streams:** 30.000000 s (format, video and audio), 900 frames, H.264 High 1080×1920 yuv420p at 30 fps, AAC-LC 48 kHz stereo
  ~192 kb/s; full decode with `-xerror`: 0 errors.
- **Audio:** −15.0 LUFS integrated, true peak −1.7 dBFS, LRA 2.0 LU; 0 NaN / Inf in the float mix and stems; stems voice −20.9,
  music −31.8, foley −38.0 LUFS.
- **Captions and labels:** `qa_dom.mjs 1` on every frame: 0 issues (caption pill y 293–447, lines y 309–429, ≤ 2 lines; headline only
  in frames 0–12; labels x 263–752, y 1270–1494, one at a time). Caption coverage: every script word in a group (16 groups).
- **ASR (Whisper base.en, final mix):** every script word is heard by at least one of the two passes. The full pass writes "If you
  get picked" for "Few get picked" (the per-line pass hears "Few"; the voice stem alone gives the same, so the mix is not masking it);
  the per-line pass writes "Content," for "Can" (the full pass hears it); the app name is "Warbins"/"Warbans" (known).
- **Thumbnail:** = frame 0 + logo row; byte-identical to the candidate-B render used in the 160 px comparison; frame 0 of the MP4 vs
  the thumbnail above the logo row: PSNR 40.4 dB (H.264 only).
- **Frame review (stills):** transition, contact and dense cut sheets (`qa/cuts*.png`). Render 1 was superseded because the sign
  crossed the caption pill three times (§10); in render 2 it folds before each of those moves and pops back below the pill.
- **Earlier outputs:** all 41 earlier Werbens MP4s match their committed blobs.
- **Not done:** human listening, real-time viewing, phone playback.

## 10. Progress / provenance log (this round)
- Topic check: LEGO Ideas is not covered by any delivered episode (§2); the brief's topic is kept, kept apart from English-38's goal
  meter by a new camera grammar and payoff.
- Sources read on 2026-12-15 and saved as text (§4). ideas.lego.com (202, empty), lego.com (403), help.ideas.lego.com (no response),
  brickfanatics.com (403) and gizmodo.com (403) were not readable and were not retried. A single request for archived copies of the
  LEGO guidelines page and two older articles was refused by the session's permission check and was not attempted again.
- Brand re-check: app.werbens.com served HTTP 402 DEPLOYMENT_DISABLED; the 2026-12-14 snapshot and the committed logo were used (§3).
- Narration synthesised (8 lines, 77 words, ends 29.27 s); lines re-spaced once after the first pass; `WORD_FIX` pins applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `spinWhirl`, `scan` in `src/audio.mjs`.
- Frame-0 candidates rendered and fixed (gable roof; pillar and walls; reframed A; lowered B's house); compared at 160 px; B chosen;
  the hook now pulls back from B to the crowd and the sign.
- Stills passes `build/st1`–`build/st6` reviewed and fixed: big labels moved off the sign, desk and box (10,000 label dropped; the rest
  at y 1426); the five-plinth arc and the review desk narrowed to fit a portrait frame (desk 11 × 7 cells, two empty = 75 models);
  sign framing kept below the caption pill; review framing lowered so the team pawns' heads clear the pill; production team pawns moved
  to the back corners and the fan to the front-right corner so the flat box panels don't cross them; a larger "?" beside the ghost box.
- Render 1 (full) reviewed as stills (transition, contact and dense cut sheets): the ♥ counter sign's digits passed behind the
  caption pill at 0.53–1.2 s, 3.47–3.6 s and 13.33–13.47 s → `signVis` fold/pop, the hook pull back shortened to 0.25–0.95 s, the hook
  hearts launched from 0.5 s (`build/st7`); frame 0 and the thumbnail stay byte-identical. Render 1's full-mix ASR wrote "If you get
  picked" for "Few get picked" (the per-line pass heard "Few"; the voice stem alone gives the same result) → the scan foley starts
  0.3 s later; the ASR result did not change and is recorded as is (§9). Render 2 is the delivered file.
