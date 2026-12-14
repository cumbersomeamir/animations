# 54 — English-38 (batch38, 2026-12-14) 30 s #01: "18 MILLION RETWEETS?" (Wendy's, 2017: a number to chase, cheered on, rewarded anyway)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-14-english-38`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 37 had already been delivered and pushed (e92396a); local and
  origin `claude-video/werbens` were both at e92396a with a clean tree.
- No batch 38 existed: no `2026-12-14-english-38` folder and no context/54.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–39) and the app notes (context/17, 27) were read.
- The project was created from the english-37 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-14-english-38/werbens-30s-english38-01.mp4`.
- Thumbnail: `werbens-30s-english38-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch38, authorised 14 December 2026)
- **Topic:** how the Old Spice response campaign used personalized video replies. Verify the original campaign details; use the exact
  current app.werbens.com branding.
- **Check:** the delivered topic history; if the topic repeats one, substitute a verified new same-genre subject. Keep the approved app
  format and feedback.
- **Cover:** two truthful 160 px thumbnail concepts compared; the strongest is frame zero. One striking focal point, sparse large
  text, an immediate hook, animated proof, a payoff and a short relevant CTA.
- **Sound and type:** English narration and upper safe-area English captions only; original or licensed music below speech.
- **Deliver:** exactly 30.000 s at 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push
  the MP4 and first-frame thumbnail to `claude-video/werbens` without overwriting prior work. MP4 path:
  `videos/werbens/production/30s/2026-12-14-english-38/werbens-30s-english38-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; replaced by Wendy's "18 million" (2017)
**Search:** `git grep -i` over the whole Werbens workspace (context, production, briefs) for old spice, response campaign, video
repl(y|ies), personali(s|z)ed, comment, reply, wendy, nugget, retweet, twitter, tweet, oreo, record, challenge and goal; and the
episode log `context/11` rows 01–39.

**Result: the brief's topic repeats delivered work.** **#29 English-27** (context/43, "THE AD REPLIED?") already explained the Old Spice
response campaign (2010): writers picked fans' comments and wrote answers, the ads' star read them on camera, many replies took 10–15
minutes start to finish, big names were answered first to spread the word and invite comments, and 186 replies went out in two and a
half days. Personalized video replies are exactly that episode's mechanism, so the topic was replaced as the brief allows.

**Replacement (same genre — a brand answering one fan in public and turning the exchange into a campaign; substantially different):**
**Wendy's and the "18 million" retweet goal** (Twitter, April–May 2017). A teen asked Wendy's how many retweets it would take to get a
year of free chicken nuggets; Wendy's answered "18 million". The brand set a fan a public number to chase, cheered him on as other
brands joined, and when his tweet broke the all-time retweet record without reaching 18 million, gave him the nuggets anyway. The
mechanism is a goal set in public and a reward for effort, not a batch of personalised video replies.

No earlier record covers Wendy's, nuggets, a retweet goal or a fan-set target:
- The grep found no hits for wendy, nugget or retweet. The "twitter" / "tweet" hits are in English-27 (#29, Old Spice replies to
  comments), English-23 (#25, context/39: Spotify Wrapped shared to Twitter, and a cited study on why people post to Twitter) and
  English-32 (#34, context/48: Wrapped cards shared to social apps). None covers a brand setting a fan a goal.
- English-34 is about the Guinness Book of Records as a marketing device; this episode only cites Guinness World Records as the
  source of the retweet figures and shows no Guinness book, logo or certificate.
- English-29 (#31, the Ice Bucket Challenge) is a viral fundraising challenge passed between people, not a brand's reply to one fan.

Nothing from another episode's sources, lines, visuals or camera grammar is reused.

## 3. Brand re-check (facts; 2026-12-14, batch38)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1214`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-13 snapshot (`appweb-dl-1213`).
- The logo `werbens-logo.svg` (sha256 816c1761…) was downloaded again (HTTP 200) and is byte-identical to the committed
  `assets/brand/app-werbens-logo.svg`.
- Amber `#F59E0B` is on the app's palette; it is used (darkened) only for the nuggets, so the food reads as food without leaving the
  palette.

## 4. Facts used (verified 2026-12-14) — tagged
Each page was saved and read as text (scratchpad `e38/dl-*`); the quotes below are verbatim.
1. **Guinness World Records news, 9 May 2017** ("#NuggsForCarter breaks Ellen's selfie world record",
   https://www.guinnessworldrecords.com/news/2017/5/nuggs-for-carter-breaks-ellens-selfie-world-record-471254):
   - "Asking how many retweets were needed to receive 365 days of free nuggets, the fast food restaurant chain humored the
     16-year-old from Reno, Nevada with a response: “18 million”."
   - "after a month-long battle, Carter has successfully surpassed Ellen’s record, with a total of 3,430,500 and counting to Ellen’s
     3,430,249."
   - he "hasn’t yet reach[ed]" 18 million.
2. **Wendy's, #NuggsForCarter page** (https://www.wendys.com/nuggsforcarter):
   - the tweet: "Yo @Wendy’s how many retweets for a year of chicken nuggets?"
   - "While he didn’t reach the Wendy’s requested retweet amount of 18 million, Carter quickly bypassed the Twitter record of most
     retweeted tweet on the internet and was rewarded with his year’s supply of chicken nuggets."
   - "donated $100,000 to the Dave Thomas Foundation for Adoption"; the campaign won PRWeek's Best Influencer Campaign and a Cannes
     Silver Lion (not used).
3. **Nation's Restaurant News, 14 April 2017** ("Teen ignites Twitter storm with Wendy's chicken nugget request",
   https://www.nrn.com/marketing-branding/teen-ignites-twitter-storm-with-wendy-s-chicken-nugget-request; datePublished
   2017-04-15T01:11Z):
   - he "lit the fuse … on April 5. With help from Wendy’s Twitter community manager team, he set a goal of 18 million retweets";
     Wendy's reply "18 Million" is embedded, dated April 6, 2017.
   - Wendy's, April 14, 2017: "Bradley Cooper? He doesn’t even have a Twitter. Don’t let him keep [the teen] from his nuggs."
   - "Other corporations, politicians and celebrities were surfing on the … hashtag as well, including: Amazon; Apple Music;
     Microsoft; … LinkedIn"; United Airlines offered a free flight; Google Doodles joined.
   - Ellen DeGeneres's Oscars photo, "Twitter’s most-retweeted message ever", "got more than 3.3 million retweets".
4. **Nation's Restaurant News, 9 May 2017** ("Wendy's Twitter storm ends with a year's worth of nuggets",
   https://nrn.com/marketing-branding/wendy-s-twitter-storm-ends-with-a-year-s-worth-of-nuggets):
   - "Wendy’s said it would stand by his request for free chicken nuggets for a year, even though he did not reach the initial hurdle
     of 18 million retweets." Kurt Kane: "Consider it done on our end … You’ve more than earned our respect … and the nuggets."
   - "Wendy’s would also make a $100,000 donation in Wilkerson’s name to the Dave Thomas Foundation for Adoption".
5. **TechCrunch, Anthony Ha, 9 May 2017** (https://techcrunch.com/2017/05/09/nuggsforcarter/): "Giant companies like Microsoft and
   Google jumped on-board too"; "That tweet has been retweeted 3.42 million times — not quite 18 million, but it’s a new record. And
   yes, Wendy’s says it’s giving him a year’s supply of" nuggets.
6. **Fortune, 9 May 2017** (https://fortune.com/2017/05/09/nugget-boy-retweet-record-twitter-wendys/): "his tweet did get 3.4 million
   retweets, breaking the record previous[ly] held by Ellen DeGeneres by about 2,000 retweets"; Wendy's: "Breaking the all time record
   is pretty impressive."
7. **Not reachable / not used:** the Twitter blog (403), CNBC (403) and CNN Money (503) were not readable through the proxy. None was
   retried and no workaround was used.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "How many retweets for a year of free nuggets?" / 18 MILLION / RETWEETS? | **The teen's question, paraphrased** ("how many retweets for a year of chicken nuggets?"; GWR: "365 days of free nuggets"); the headline states the answer as a question | 1, 2 |
| L2 | "In April 2017, a teen asked Wendy's just that." / TWITTER · APRIL 2017 | **Documented** (April 5, 2017; a 16-year-old); the teen is not named or shown | 1, 3 |
| L3 | "Wendy's replied: 18 million." / 18M bubble, 18 MILLION | **Documented, verbatim figure** ("18 Million", April 6, 2017) | 1, 3 |
| L4 | "The record then was about 3.4 million." / RECORD SINCE 2014 · RECORD: 3.4M | **Documented, rounded**: the most-retweeted tweet (Ellen DeGeneres's Oscars selfie, March 2014), 3,430,249 at the time it was passed ("more than 3.3 million" in mid-April) | 1, 3 |
| L5 | "Wendy's cheered him on, and other brands joined in." | **Documented, paraphrased**: Wendy's urged people on ("Don't let him keep [the teen] from his nuggs", 14 April 2017); Amazon, Apple Music, Microsoft, LinkedIn, Google joined in | 3, 5 |
| L6 | "In May, his tweet took the record." / MAY 2017 · NEW RECORD | **Documented** (3,430,500 vs 3,430,249, GWR, 9 May 2017) | 1, 5, 6 |
| L7 | "He missed 18 million, but Wendy's gave him the nuggets anyway." / NUGGETS ANYWAY | **Documented** ("didn't reach … 18 million … was rewarded with his year's supply"; "would stand by his request") | 2, 4, 5 |
| L8 | "Give fans a number to chase, cheer them on, and reward the effort." | **Practical advice** drawn from the case — not a measured result | — |
| — | goal meter, flag, record ring, crown, tokens, pawns, megaphone, crowd, brand pawns, carton, nuggets, confetti, chips | **Illustration** | Original generic props (§7); no Wendy's or Twitter logo, mascot, colours, packaging or post art; no real person, handle or likeness; tokens and crowd are illustrative, not one per retweet; the meter is to scale (full = 18M) except that the pass margin is drawn as 0.09M so it can be seen (the real margin was ~250 by GWR's count to ~2,000 by Fortune's) |

**Not used:** the teen's name, handle or image, and the hashtag (which contains his name) — on screen and in the narration; the
$100,000 donation (true, in the post caption, not needed for the mechanism); the Ellen / Bradley Cooper video, United's free flight,
the awards; any claim about Wendy's sales or follower numbers.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **New override:** "retweets" was read as `ɹᵻtwˈiːts` and heard by Whisper as "red tweets"; overridden to `ɹˌiːtwˈiːts` (L1 then 9/9).
  The general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **Numbers:** "2017", "18 million" (×2) and "3.4 million" are digits in the captions and spoken through the `say` field ("twenty
  seventeen", "eighteen million", "three point four million").
- **ASR of the narration only (Whisper base.en, per line):** L1–L8 word for word (L4's "3.4" is split "3" ".4" by the tokenizer; the
  caption alignment handles it); L9 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_FIX` pins onsets in L2, L4, L8 and L9 from the voiced segments of the envelope; the caption text is the
  script text ("2017", "18 million", "3.4 million").

## 6. Final script (= final transcript) — 76 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: 18 MILLION / RETWEETS?) | L1 | 0.12–2.31 | How many retweets for a year of free nuggets? |
| Super hook (the ask) | L2 | 2.62–6.17 | In April 2017, a teen asked Wendy's just that. |
| Super hook (the number) | L3 | 6.55–8.54 | Wendy's replied: 18 million. |
| Build-up (the record) | L4 | 9.35–12.02 | The record then was about 3.4 million. |
| Build-up (the chase) | L5 | 12.60–15.42 | Wendy's cheered him on, and other brands joined in. |
| Proof (the record falls) | L6 | 16.00–17.73 | In May, his tweet took the record. |
| Proof (the reward) | L7 | 18.35–21.93 | He missed 18 million, but Wendy's gave him the nuggets anyway. |
| Payoff | L8 | 22.50–25.94 | Give fans a number to chase, cheer them on, and reward the effort. |
| CTA | L9 | 26.95–29.27 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`). Both show the same truthful picture: a meter drawn to 18 million with its fill stopped at
the crowned 3.4M record line, and a carton of nuggets as the prize.
- **A (chosen):** a frontal view of the whole meter: the tall, mostly empty glass tube, the "18M" flag just under the headline, the
  fill stopped at the crowned record line about a fifth of the way up, the small carton at its foot.
- **B:** low and close on the base: a big mint drum of fill and the carton, with the crown and record ring pushed up into the headline.

First-pass fixes before the comparison: A's tube was too thin and its base touched the logo row (wider tube, shorter pole and flag,
new camera); B's nuggets read as eggs (lumpy, noise-displaced nuggets with a vertex-colour crust).

Why A won:
- One striking focal point: at 160 px the tall empty tube with the little fill at the bottom reads at once as "a long way to go".
- Tension: the flag sits right under "18 MILLION" and the fill is far below it — exactly the question the headline asks. In B the big
  mint drum reads as "full", the opposite of the story, and the crown and ring crowd the headline.
- Sparse text: 3 words in the accepted very large hook.

The opening pays it off: the fill drains to zero on "How many retweets" (the challenge starts from nothing, a few tokens flick out)
and the flag folds away with it (no goal has been set yet); the carton lid flips and the nuggets hop on "free nuggets".

**Camera grammar (new): "the goal meter".**
- the whole meter, fill at the record line (frame 0); the fill drains as the camera comes down to the foot of the meter;
- at the foot: the teen asks (a bubble: token ? carton), the brand pawn replies with an 18M bubble;
- crane up the empty tube to the flag (18 MILLION); back down to the record line (RECORD: 3.4M);
- pull back: the brand cheers through a megaphone; a crowd and four generic brand pawns throw retweet tokens; the fill climbs;
- in on the record line: the fill passes it, a burst, the crown jumps onto the teen (NEW RECORD);
- crane up again: the flag is still far out of reach; down: the brand hands the carton over anyway (NUGGETS ANYWAY);
- wide on the whole meter for the three-part payoff; CTA.

**Meaningful motion:**
- the fill drains (rewind) on "How many retweets" and the 18M flag folds down into the tube top; the lid flips and the nuggets hop on
  "nuggets";
- TWITTER · APRIL 2017 chip on "2017"; the teen pops up on "a teen"; the question bubble on "asked"; the brand pawn on "Wendy's" with a
  ping; the 18M reply bubble on "replied"; the crane up on "18", the flag pops back up and waves on "million" (18 MILLION) and folds
  again as the camera leaves it;
- the dashed record ring slides round the tube on "record"; RECORD SINCE 2014 chip; the ring glows on "3.4 million" (RECORD: 3.4M);
- the brand hops and cheers through a megaphone (sound rings) on "cheered him on"; the crowd pops up in a wave and throws tokens;
  four brand pawns pop up on "other brands" and hop on "joined in"; the fill climbs with each token;
- MAY 2017 chip on "May"; the fill passes the line on "took" with a confetti burst; the crown arcs onto the teen (NEW RECORD);
- the camera cranes to the far-off tube top on "missed", the flag pops up on "18" and the gap glows, then the flag folds as the camera
  leaves; the carton hops across to the teen on "gave him the
  nuggets"; the nuggets pop with confetti on "anyway" (NUGGETS ANYWAY);
- the 18M bubble pops again on "number" (A NUMBER); the megaphone rings and the crowd hops on "cheer" (CHEER); the carton glows and
  the nuggets hop on "reward" (REWARD).

**Sparse type.** At most one big label at a time: 18 MILLION (y 1350) · RECORD: 3.4M · NEW RECORD · NUGGETS ANYWAY (y 630) · A NUMBER
· CHEER · REWARD (y 1426). Everything else is wordless shapes and glyphs, apart from the three chips and "18M" on the flag and bubble.

**Captions.** English, in the upper band y 280–460, with 13 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (E minor for the hook, then G,
A, B minor for the record, D for the pass, G add and A add for the reward, D for the CTA); event-tied piano notes (the flag, the record
glow, the pass, the crown, "anyway", "reward", CTA spread); foley for the rewind, the lid flap, plops, whooshes, chips, pops, the
reply card, zips, the riser, the flag snap, chimes, the megaphone horn, plinks, clacks, shimmer, tosses, the thud, glow, slides and the
tile; −15 LUFS. New synthesised foley types: `horn`, `flagSnap`.

**Brand.** Dark navy, the app palette (teal / mint / white; amber from the palette for the nuggets) and the unchanged logo on the CTA
tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (A) | the whole meter: 18M flag under the headline, fill at the crowned record line, carton at the foot; 18 MILLION / RETWEETS? |
| 0.42–2.9 | down to the foot | the fill drains to zero, tokens flick out (0.62–1.45); the flag folds away (1.05–1.6); the lid flips (1.5–1.8); the nuggets hop (1.98) |
| 2.9–7.45 | the foot of the meter | TWITTER · APRIL 2017 (3.19); the teen (4.29); question bubble (4.61); the brand pawn + ping (5.11); the 18M reply (7.13) |
| 7.45–9.15 | crane up | 18 MILLION (7.98–9.3); the flag pops back up and waves (8.1–8.42); it folds as the camera leaves (9.1–9.34) |
| 9.15–12.4 | down to the record line | the record ring slides round (9.68–10.05); RECORD SINCE 2014 (9.87); the ring glows (11.03); RECORD: 3.4M |
| 12.4–16.4 | pull back over the crowd | megaphone cheer (13.06); the crowd pops up (13.1–13.9) and throws tokens (13.3–17.15); four brand pawns (14.21), hop (14.63); the fill climbs |
| 16.4–18.3 | in on the record line | MAY 2017 (16.39); the fill passes the line (17.09) + confetti; the crown arcs to the teen (17.15–17.7); NEW RECORD |
| 18.3–20.5 | crane up again | the empty tube far above the fill; the flag pops up (19.0–19.3); the gap glows (18.77–19.9); the flag folds as the camera leaves (19.72–19.94) |
| 20.5–22.9 | down to the foot | the carton hops to the teen (20.66–21.3); nuggets pop + confetti (21.49); NUGGETS ANYWAY |
| 22.9–26.55 | wide on the meter | the 18M bubble pops again, A NUMBER (23.36); megaphone + crowd hop, CHEER (24.18); carton glow + nuggets hop, REWARD (24.95) |
| 26.55–30 | CTA | the stage sinks (26.55–26.85); logo tile (26.7–27.05); wordmark (27.55) + tagline |

## 9. QA (details in `production/30s/2026-12-14-english-38/QA.md`)
- **Final file:** render 3, `werbens-30s-english38-01.mp4`, sha256 `6beeb0a21b18adbcc29acaa732454adc1e7215d0c16e2ce712c7fdc6a7bd5679`, 10,265,180 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo
  ~192 kb/s; full decode with `-xerror`: 0 errors; render log EXIT 0 with only Chromium "GPU stall due to ReadPixels" notices.
- **Audio:** −15.0 LUFS integrated, true peak −1.9 dBFS, LRA 2.2 LU; float mix and stems 0 NaN / 0 Inf; voice −20.7, music −31.6,
  foley −37.5 LUFS.
- **ASR (Whisper base.en, final MP4):** the full-mix pass hears every script word in order (the app name "Warbins"). Per line: L1–L8
  exact; L9 "Warbins" (known). No human listening was performed.
- **Captions / safe areas:** caption coverage complete (13 groups); `src/qa_dom.mjs 1` on all 900 frames: 0 issues (pill x 145–855,
  y 293–447; headline 13 frames; labels x 171–829, y 574–1494; one big label at a time).
- **Thumbnail:** `werbens-30s-english38-01-thumbnail.png` (sha256 `9181e287…`, 1080×1920) + `.jpg` (`913e4d5d…`); byte-identical to
  the candidate-A render compared at 160 px; matches frame 0 of the MP4 above the logo row (PSNR 41.6 dB).
- **Frame review (stills):** transition sheet (50 frames), contact sheet, dense cut sheets `qa/cuts.png`, `qa/cuts-b.png` …
  `qa/cuts-e.png`. Render 1's review found the flag crossing the caption pill on camera moves and 18 MILLION over the leaving
  bubbles; render 2's DOM check found CHEER / REWARD 8 px past the label limit. Both were fixed by render 3, which differs from render 2
  only in frames 702–792 (the payoff labels); the audio stream is byte-identical.
- **Earlier outputs:** all 40 earlier Werbens MP4s match their committed git blobs.

## 10. Progress / provenance log (this round)
- Topic check: the Old Spice response campaign repeats #29 English-27 → replaced by Wendy's "18 million" (2017); no Wendy's, nugget or
  retweet record exists (§2).
- Sources read on 2026-12-14 and saved as text (§4). The Twitter blog (403), CNBC (403) and CNN Money (503) were not readable and were
  not retried.
- Brand re-check `appweb-dl-1214` identical to 2026-12-13; the logo is byte-identical to the committed asset.
- Narration synthesised (9 lines, 76 words, ends 29.27 s); "retweets" override added after Whisper heard "red tweets"; `WORD_FIX` pins
  applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `horn`, `flagSnap` in `src/audio.mjs`. A first frame-0 test failed
  with "THREE is not defined" because `assemble.py` joined the header comment and the import line; fixed with a newline.
- Frame-0 candidates rendered; A's tube widened and lifted off the logo row, B's nuggets remodelled; compared at 160 px; A chosen.
- Stills passes `build/st1`–`build/st4` reviewed and fixed (new cameras so the pawns and crown bracket stay in frame and the flag
  clears the caption pill; a base-level payoff with the 18M bubble re-popping on "number"; smaller chips; bigger sound rings; the crown
  arc lowered under NEW RECORD; the pass flash softened; the stage sinks before the CTA so no flag fragment is left at 26.75 s).
- Render 1 (EXIT 0) reviewed as stills (transition, contact and dense sheets): the 18M flag passed behind the caption pill on every
  camera move past it (about 1.9–2.2, 8.03–8.23, 9.40–9.53, 18.8–18.95 and 19.97–20.07 s) and sank through the frame in the CTA move
  (26.6–26.7 s); its pop on "18 million" happened half hidden behind the pill; 18 MILLION faded in over the two bubbles as they left
  the frame. Fix: `flagVis` folds the flag (and pole) into the tube top as the fill rewinds and whenever the camera leaves it, and pops
  it on "million" (the first crane now starts at 7.45 s so the flag pops below the band) and again on "18" in the second crane;
  18 MILLION starts at 7.98 s; the flag foley moved with it (stills `build/st5`, `build/st6`; mix rebuilt).
- Render 2 (EXIT 0): the frame review was clean; the DOM check flagged CHEER and REWARD (y 1440) reaching y 1508 at the top of their
  pop, past the y 1500 label limit → the three payoff labels moved to y 1426.
- Render 3 delivered; QA as in §9.
