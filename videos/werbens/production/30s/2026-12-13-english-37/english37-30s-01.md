# 53 — English-37 (batch37, 2026-12-13) 30 s #01: "HOW DID IT RISE?" (Hyundai Assurance: a promise that took the buyer's fear away)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-13-english-37`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 36 had already been delivered and pushed (80bee48); local and
  origin `claude-video/werbens` were both at 80bee48 with a clean tree.
- No batch 37 existed: no `2026-12-13-english-37` folder and no context/53.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–38) and the app notes (context/17, 27) were read.
- The project was created from the english-36 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-13-english-37/werbens-30s-english37-01.mp4`.
- Thumbnail: `werbens-30s-english37-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch37, authorised 13 December 2026)
- **Topic:** how IKEA used its flat-pack packaging as part of the customer promise. Verify the marketing mechanism; use current
  app.werbens.com branding.
- **Check:** the delivered episode history; if the topic repeats one, substitute a substantially different, verified same-genre
  subject. Keep the approved creative format and feedback.
- **Cover:** two truthful thumbnail options compared at 160 px; the clearer one is frame zero, with one strong focal point, visual
  tension and minimal large text. Then the hook, animated proof, a useful payoff and a short app CTA.
- **Sound and type:** English narration and upper safe-area English captions only; original or licensed music below speech.
- **Deliver:** exactly 30.000 s vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and
  push the finished MP4 and frame-zero thumbnail to `claude-video/werbens`, preserving previous outputs. MP4 path:
  `videos/werbens/production/30s/2026-12-13-english-37/werbens-30s-english37-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; replaced by Hyundai Assurance (2009)
**Search:** `git grep -i` over the whole Werbens workspace (context, production, briefs) for ikea, flat-pack / flatpack, flat pack,
hex key, allen key, packaging, promise, guarantee, warranty, money-back, risk, return and hyundai; and the episode log `context/11`
rows 01–38.

**Result: the brief's topic repeats delivered work.**
- **#15 English-13** (context/29, the IKEA effect) already explained IKEA's customer promise: its L3 was "IKEA's pitch: we do our part,
  you do yours", from IKEA's own concept "We do our part. You do your part. Together we save money", shown with a flat-pack parcel,
  assembly and a hex key.
- **#26 English-24** (context/40, the IKEA store guide) showed flat packs collected from the self-serve area.

A flat-pack episode would retell #15's promise with the same props, so the topic was replaced as the brief allows.

**Replacement (same genre — a customer promise as the selling mechanism; substantially different):** the **Hyundai Assurance
Program** (US, 2009). Buy or lease a new Hyundai and, if you lose your job within a year, Hyundai takes the car back. It launched in
the January 2009 slump, when fear of job loss kept buyers out of showrooms. It is a risk-reversal promise aimed at the buyer's fear,
not a packaging or self-assembly promise.

No earlier record covers Hyundai, an assurance or buy-back promise, or a risk-reversal promise:
- The grep found no hits for hyundai, assurance, buy back / buy-back, job loss, money-back or risk reversal.
- Every "guarantee" hit is a production rule against outcome guarantees, plus English-17's line "no guaranteed sale".
- Every "warranty" hit is in a font licence.

The only earlier car-brand record is #02 (batch-02), VW "Think small." (1959, DDB). It covered an ad that admits a weakness: a
copywriting mechanism, not a promise to the buyer. Nothing from another episode's sources, lines, visuals or camera grammar is
reused.

## 3. Brand re-check (facts; 2026-12-13, batch37)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1213`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-12 snapshot (`appweb-dl-1212`).
- The logo `werbens-logo.svg` (sha256 816c1761…) was downloaded again (HTTP 200) and is byte-identical to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-13) — tagged
Each page was saved and read as text (scratchpad `e37/dl-*`); the quotes below are verbatim.
1. **Hyundai Motor America release, 3 February 2009** ("Hyundai Motor America Reports January 2009 Sales UP!", via The Auto Channel,
   https://www.theautochannel.com/news/2009/02/03/404362.html):
   - "Hyundai Motor America today announced sales of 24,512 for the month of January, up 14 percent versus 2008".
   - "We got off to a quick start in January thanks to the rollout of our all new Hyundai Assurance Program, which has struck a chord
     with the American consumer during these uncertain times" (Dave Zuchowski).
   - "This program gets to the root cause of today's economic concerns - fear of job loss - and shows consumers we have faith in them"
     (Peter DiPersia).
   - "The program is available to any consumer, regardless of age, health, employment record or financed amount of the vehicle. The
     program is complimentary for the first 12 months".
2. **Hyundai Motor America release, 5 January 2009** (via The Auto Channel, https://www.theautochannel.com/news/2009/01/05/346576.html):
   the "'Hyundai Assurance Program' has just been announced. The Hyundai Assurance Program provides new car buyers and lessees who
   lose their income protection against negative equity and credit rating concerns."
3. **AP via NBC News, 3 February 2009** (https://www.nbcnews.com/news/amp/wbna28996904):
   - "Consumers frightened by the prospect of losing their jobs stayed away from auto showrooms again in January and sent U.S. car and
     truck sales falling 37 percent".
   - Hyundai "posted a 14 percent gain. Hyundai credited its offer that covers a new vehicle's depreciation for customers who want to
     return a car because they lost their job."
4. **WardsAuto, 1 March 2009** ("Car Buy-Back Plan Spurs Hyundai Sales",
   https://www.wardsauto.com/hyundai/car-buy-back-plan-spurs-hyundai-sales):
   - "The Hyundai Assurance Program, in which the auto maker will buy back its vehicles if the owners' lose their jobs within 12
     months of purchase" (the stray apostrophe is the source's).
   - "Hyundai Motor America says it has repurchased only two vehicles since the offer's Jan. 3 start."
   - CEO John Krafcik: "We've taken that off the table for them."
5. **Hyundai Motor America release, PR Newswire, 5 January 2010**
   (https://www.prnewswire.com/news-releases/hyundai-motor-america-reports-december-and-full-year-2009-sales-80721017.html): "For the
   full year, Hyundai reported 435,064 sales, up eight percent over the prior year total."
6. **The Truth About Cars, 12 January 2010, reporting NPR**
   (https://www.thetruthaboutcars.com/2010/01/fewer-than-100-vehicles-returned-under-hyundai-assurance/): "NPR reports that Hyundai's
   Assurance Plan … has been taken advantage of fewer thn [sic] 100 times since it was instituted a year ago. In that time, Hyundai
   has sold over 435k vehicles".
7. **AP via 6abc, 21 October 2009** (https://6abc.com/archive/7076163/): the program lets customers who lose their jobs "return their
   vehicle, with Hyundai refunding the depreciation up to $7,500"; "The spokesman says fewer than 75 vehicles have been returned under
   the program".
8. **Not reachable / not used:** NPR (403), CNN Money (503), cars.com (403), just-auto (403), consumerist (410) and one Auto Channel
   mirror (no response) were not readable through the proxy. None was retried and no workaround was used. The Genesis "Car of the Year"
   award, which Hyundai also credited for January, is true but not needed for the mechanism.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Car sales crashed. So how did Hyundai's rise?" / HOW DID / IT RISE? | Hook question = **rhetorical framing**; the market fell while Hyundai rose in January 2009 (**documented**) | 1, 3 |
| L2 | "In January 2009, job fears sent auto sales down 37%." / −37% | **Documented, paraphrased** ("frightened by the prospect of losing their jobs … sent U.S. car and truck sales falling 37 percent"); U.S. · JANUARY 2009 chip | 3 |
| L3–L4 | "Hyundai made a promise: buy one, lose your job within a year, and we'll take it back." | **Documented, paraphrased**: "buy back its vehicles if the owners' lose their jobs within 12 months of purchase"; protection for buyers and lessees "who lose their income"; "complimentary for the first 12 months". "We'll take it back" is a **paraphrase** of the buy-back (AP: covers depreciation for customers who "return a car because they lost their job") | 1, 2, 3, 4, 7 |
| L5 | "Hyundai credited it for a 14% rise in January sales." / +14% | **Hyundai's attribution, stated as such** ("up 14 percent"; "a quick start in January thanks to the rollout of our all new Hyundai Assurance Program"; AP: "Hyundai credited its offer"); HYUNDAI · FEB 2009 chip (release date) | 1, 3 |
| L6 | "By its count, fewer than 100 came back, of 435,000 sold." / FEWER THAN 100 / 435,000 SOLD | **Attributed, as reported**: fewer than 100 uses in the first year (NPR via TTAC, Jan 2010; consistent with Hyundai's spokesman's "fewer than 75" in Oct 2009 and "only two" by March 2009); 435,064 sales in 2009 (Hyundai) → "435,000"; HYUNDAI · 2009 chip | 4, 5, 6, 7 |
| L7 | "Find the buyer's fear, and take it off the table." | **Practical advice** drawn from the case (echoing Krafcik's "We've taken that off the table for them") — not a measured result | 4 |
| — | toy cars, chart columns, pawns, worry cloud, briefcase, bolt, turntable, seal, 12-month ring, U-turn arrow, car park, table, tokens, lens, chips | **Illustration** | Original generic props (§7); no car shown is a real Hyundai model; no Hyundai logo, wordmark or campaign art; the car park is illustrative, not one car per sale; the chart columns are scaled to the two percentages, not to unit sales |

**Not used:** the $7,500 cap and the details of negative equity (too detailed for 30 s); the Genesis award; any claim about later
years, profit or market share; any claim that the promise alone caused the rise (L5 says Hyundai credited it).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Overrides:** no new ones; the general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept. Kokoro reads "Hyundai"
  as `hˈʌndeɪ` ("HUN-day"), the brand's own US pronunciation, so no override was needed.
- **Numbers:** "2009", "37%", "14%", "100" and "435,000" are digits in the captions and spoken through the `say` field ("two thousand
  nine", "thirty-seven percent", "fourteen percent", "a hundred", "four hundred thirty-five thousand").
- **Rewrites for timing (before any render):** a first draft ran to 29.5 s of speech and crowded the CTA. L2 dropped "U.S." (it is on
  the chip), L5 became "Hyundai credited it for a 14% rise in January sales." and L6 "By its count, fewer than 100 came back, of
  435,000 sold." L1 "Why did Hyundai's rise?" was heard by Whisper as "Whiteed", so it became "So how did Hyundai's rise?" (8/8).
- **ASR of the narration only (Whisper base.en, per line):** L1–L7 word for word; L8 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_FIX` pins onsets in L1, L2 and L5–L8 from the voiced segments of the envelope; the caption text is the
  script text ("37%", "14%", "100", "435,000").

## 6. Final script (= final transcript) — 72 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: HOW DID / IT RISE?) | L1 | 0.12–2.93 | Car sales crashed. So how did Hyundai's rise? |
| Super hook (the slump) | L2 | 3.32–8.72 | In January 2009, job fears sent auto sales down 37%. |
| Build-up (the promise) | L3 | 9.12–10.26 | Hyundai made a promise: |
| Build-up (the terms) | L4 | 10.45–13.75 | buy one, lose your job within a year, and we'll take it back. |
| Proof (the rise) | L5 | 14.17–18.15 | Hyundai credited it for a 14% rise in January sales. |
| Proof (the cost) | L6 | 18.57–23.82 | By its count, fewer than 100 came back, of 435,000 sold. |
| Payoff | L7 | 24.22–26.80 | Find the buyer's fear, and take it off the table. |
| CTA | L8 | 27.17–29.49 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`). Both show the same truthful picture: four grey market cars sunk low on short columns
(0.63× a level start, −37%) and the mint car high on its column (1.14×, +14%).
- **A:** a frontal view of the whole five-column chart.
- **B (chosen):** low and close on the mint column, with the grey cars clipped low at the frame edges.

A first pass placed the mint car behind "IT RISE?" in both candidates; both cameras were lowered so the car sits just under the
headline before the comparison.

Why B won:
- One strong focal point: at 160 px the mint car on its tall column is about twice the size it is in A, and reads at once.
- Visual tension: the tall column towers over the clipped grey cars, which is exactly what "HOW DID / IT RISE?" asks about. In A the
  five equal-width columns read as a busy chart and the mint car is small.
- Minimal large text: 4 words in the accepted very large hook.

The opening pays it off: the grey cars jolt down on "crashed" (dust puffs) and the mint column glows with an up arrow on "rise".

**Camera grammar (new): "the showroom".**
- the mint column high above the sunk grey columns (frame 0);
- the chart resets to a level start as the camera pulls back over the showroom floor; four buyers walk up, a worry cloud with a
  briefcase stops them, they turn away and the grey columns sink;
- the chart sinks into the floor; a steep view of the promise: a mint car on a turntable, a buyer, the car drives out, the buyer drops
  the briefcase, a 12-month ring fills, and the car comes back on a U-turn;
- the chart rises again: the mint column climbs;
- a crane up over a car park of mint cars: three turn white and come back, then a light wave runs through the rest;
- down to a table: the fear is found and pushed off; CTA.

**Meaningful motion:**
- the grey cars jolt and dust puffs rise on "crashed"; the mint column hops, glows and shows an up arrow on "rise";
- the columns level out (rewind) on "In"; U.S. · JANUARY 2009 chip on "January"; buyers walk up; the worry cloud pops on "job" and its
  bolt flashes on "fears"; the buyers turn and walk away on "sent"; the grey columns sink on "down" (−37%);
- the promise seal pops above the turntable on "promise" (THE PROMISE); the buyer pops up on "buy"; the car drives out to the buyer on
  "one"; the briefcase drops on "lose"; a small worry cloud pops over the buyer on "job"; the 12-month ring fills on "within a year";
  a U-turn arrow appears on the floor on "and"; the car drives back on the U-turn on "we'll take it back" and the buyer hops with
  relief (TAKE IT BACK);
- HYUNDAI · FEB 2009 chip on "Hyundai"; the seal flies from the turntable to the mint column on "credited"; the mint column climbs on
  "rise" (+14%) and the car hops on "sales";
- HYUNDAI · 2009 chip on "By"; the car park pops up in rings on "count"; three cars turn white with U-turn arrows on "fewer" (FEWER THAN
  100) and drive back on "came back"; a light wave runs out through the rest on "435,000" while the count runs up (435,000 SOLD); the
  lot sinks;
- the table pops up with the buyer, car and worry tokens; the lens slides across and finds the worry on "fear"; the car pushes it on
  "take it" and it falls off the edge on "off the table" and bursts; the buyer token hops (OFF THE TABLE).

**Sparse type.** At most one big label at a time, at y 630 (the two promise-scene labels at y 620): −37% · THE PROMISE · TAKE IT
BACK · +14% · FEWER THAN 100 · 435,000 SOLD · OFF THE TABLE. Everything else is wordless shapes and glyphs, apart from the three chips
and "12 MONTHS" on the ring.

**Captions.** English, in the upper band y 280–460, with 12 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (B minor for the crash, E minor
for the slump, then G, D, A, G and D as the promise works); event-tied piano notes (the seal, the car home, the mint rise, fewer than
100, the 435,000 wave, the worry falling off, CTA spread); foley for jolts, the rewind, footsteps, the cloud, the bolt, sinks, the
car driving, ticks, chips, clacks, the riser, shimmer, slides, the puff and the tile; −15 LUFS. New synthesised foley types: `step`,
`zap`, `drive`.

**Brand.** Dark navy, the app palette (teal / mint / white; the market cars grey, the hero car mint, the worry cloud slate), and the
unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | the mint car high on its column, grey cars sunk low; headline HOW DID / IT RISE? |
| 0.42–3.0 | slow push | grey cars jolt + dust (0.89); mint column hops, glows, up arrow (2.42–3.05) |
| 3.0–3.85 | pull back | the columns level out (3.2–3.85); U.S. · JANUARY 2009 (3.73) |
| 3.85–8.75 | the showroom floor | buyers walk up from below the frame (3.85–5.29); worry cloud (5.34) + bolt (5.72); buyers turn away (6.1–7.3); grey columns sink (7.32–7.85); −37% (7.62–8.85) |
| 8.75–9.4 | to the promise | the chart sinks into the floor (8.75–9.25); the turntable pops up (8.95–9.3) |
| 9.4–13.95 | the promise (steep view) | seal (9.78); THE PROMISE; buyer (10.48); the car drives out (10.88–11.45); briefcase drops (11.3); cloud over the buyer (11.63); 12-month ring (11.86–12.5); U-turn arrow (12.8); the car drives back (12.95–13.72); relief hop (13.62); TAKE IT BACK |
| 13.95–18.2 | the chart | the chart rises (13.95–14.4); HYUNDAI · FEB 2009 (14.2); the seal flies to the mint column (14.39–14.9); +14%; the mint column climbs (16.2–16.6); hop (17.66) |
| 18.2–23.95 | crane up over the car park | HYUNDAI · 2009 (18.6); the lot pops up in rings (18.55–19.5); three cars turn white (19.63), FEWER THAN 100, and come back (20.64–21.25); the wave (21.72–23.3); the count runs to 435,000 SOLD (21.72–22.55); lot and chart sink (23.75–24.1) |
| 24.0–26.8 | the table | table (24.0); lens finds the worry (24.25–25.3); the car pushes it (25.68–26.15); it falls (26.15–26.5) and bursts; buyer hops (26.4); OFF THE TABLE |
| 26.85–30 | CTA | the stage sinks (26.85–27.15); logo tile (26.99–27.35); wordmark (27.75) + tagline |

## 9. QA (details in `production/30s/2026-12-13-english-37/QA.md`)
- **Final file:** render 3, `werbens-30s-english37-01.mp4`, sha256 `c4c000ee85e7579dc786216dfed7f5fcda0eca0cfaea2602a2871288cda69868`, 8,695,338 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo
  ~192 kb/s; full decode with `-xerror`: 0 errors; render log EXIT 0 with only Chromium "GPU stall due to ReadPixels" notices.
- **Audio:** −15.0 LUFS integrated, true peak −1.9 dBFS, LRA 2.4 LU; float mix and stems 0 NaN / 0 Inf; voice −20.7, music −31.2,
  foley −37.3 LUFS.
- **ASR (Whisper base.en, final MP4):** the full-mix pass hears every script word in order ("a hundred" for "100"; the app name
  "Warbans"). Per line: L1–L7 exact; L8 "Warbins" (known). No human listening was performed.
- **Captions / safe areas:** caption coverage complete (12 groups); `src/qa_dom.mjs 1` on all 900 frames: 0 issues (pill x 142–858,
  y 293–447; headline 13 frames; labels x 187–813, y 562–1456; one big label at a time).
- **Thumbnail:** `werbens-30s-english37-01-thumbnail.png` (sha256 `bfff00bd…`, 1080×1920) + `.jpg` (`d9b679d1…`); byte-identical to
  the candidate-B render compared at 160 px; matches frame 0 of the MP4 above the logo row (PSNR 45.9 dB).
- **Frame review (stills):** transition sheet (50 frames), contact sheet, dense cut sheets `qa/cuts.png`, `qa/cuts-b.png`,
  `qa/cuts-c.png`, `qa/cuts-d.png`. Render 1's review found the buyers looming huge during the pull back (3.7–4.0 s) and the lens
  entering half outside the frame (24.4 s); render 2's DOM check found two promise-scene labels above the y 560 label floor. Both were
  fixed by render 3. Render 3 differs from render 2 only in frames 272–423, and from render 1 only in frames 96–249, 272–423 and 721–810.
- **Earlier outputs:** all 39 earlier Werbens MP4s match their committed git blobs.

## 10. Progress / provenance log (this round)
- Topic check: the IKEA flat-pack promise repeats #15 English-13 and overlaps #26 English-24 → replaced by Hyundai Assurance (2009);
  no Hyundai, assurance, buy-back or risk-reversal record exists (§2).
- Sources read on 2026-12-13 and saved as text (§4). NPR (403), CNN Money (503), cars.com (403), just-auto (403) and consumerist (410)
  were not readable and were not retried.
- Brand re-check `appweb-dl-1213` identical to 2026-12-12; the logo is byte-identical to the committed asset.
- Narration synthesised (8 lines, 72 words, ends 29.49 s); L1 reworded after Whisper heard "Why did" as "Whiteed"; `WORD_FIX` pins
  applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `step`, `zap`, `drive` in `src/audio.mjs`.
- Frame-0 candidates rendered; the mint car was lowered out from behind the headline in both; compared at 160 px; B chosen.
- Stills passes `build/st1`–`build/st6` reviewed and fixed (cameras reframed, promise props compressed, the chart sinks during the
  promise, the car park cut back, the table narrowed, the returning cars repositioned and enlarged, the car pushes the worry off).
- Caption coverage caught L6 missing "sold." before render 1; fixed.
- Render 1 reviewed as stills: the buyers now start after the camera settles; the lens starts over the buyer token.
- Render 2's DOM check: two labels above the label floor → y 620; worry cloud lowered.
- Render 3 delivered; QA as in §9.
