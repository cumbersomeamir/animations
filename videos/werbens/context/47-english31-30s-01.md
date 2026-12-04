# 47 — English-31 (batch31, 2026-12-04) 30 s #01: "DON'T BUY THIS?" (how Patagonia's "Don't Buy This Jacket" ad made a point about repair and product life)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-04-english-31`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 30 had already been delivered and pushed (ed36488).
- No batch 31 existed: no `2026-12-04-english-31` folder and no context/47.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–32) and the app notes (context/17, 27) were read.
- The project was created from the english-30 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is gitignored.

Output:
- Video: `videos/werbens/production/30s/2026-12-04-english-31/werbens-30s-english31-01.mp4`.
- Thumbnail: `werbens-30s-english31-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch31, authorised 4 December 2026)
- **Topic:** how Patagonia's "Don't Buy This Jacket" ad made a point about repair and product life.
  - Verify the original ad.
  - Distinguish the message from unsupported sales claims.
- **Cover:** a single jacket and an oversized headline, "DON'T BUY THIS?".
  - Check the actual delivered topic history. If the topic repeats an earlier one, choose an unrelated verified subject in the
    established genre.
  - Make two visually distinct frame-0 candidates and choose at 160 px for:
    - immediate legibility;
    - one striking subject;
    - bold contrast;
    - a truthful 2–5 word hook.
  - Pay off that promise in the opening shot.
- **Keep:** approved app-specific visuals, the current brand, the latest feedback and a supported CTA; English narration and
  captions; safe upper captions; sparse type; meaningful motion; original or licensed music.
- **Deliver:** a real 30.000 s 1080×1920 H.264/yuv420p AAC MP4, with a first-frame thumbnail, sources and QA. Check full decode,
  captions and audio. No paid APIs, Blender or social publishing.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept
**Search:** `context/` and `production/` for Patagonia, "Don't Buy", jacket, Common Threads, repair, durable, Worn Wear and "buy
less". The only hit for Patagonia is the search list in context/44 §2 (english-28), which found nothing about it. No episode covers
this ad, repair or product life.

**Nearest episodes:**
- #30 English-28, "CLOSED ON BLACK FRIDAY?": REI shut its stores on Black Friday and asked people to go outside.
- #02, "The ad that admits a weakness": VW "Think small."

**What is new here:** a paid newspaper ad that tells readers not to buy the product shown and then argues for repair and a longer
product life. It backs this with the jacket's own footprint and a two-sided repair pledge. The Black Friday date is shared with #30,
but the mechanism is different. REI closed its doors (an event). Patagonia printed an argument about one product's cost and lifespan
(an ad). The episode's visuals, camera grammar and payoff (promise the repair) do not overlap with #30.

## 3. Brand re-check (facts; 2026-12-04, batch31)
Live `https://app.werbens.com/` was re-checked (HTTP 200 → `/app`; scratchpad `appweb-dl-1204`; same check script as batch 30):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-03 snapshot (`appweb-dl-1203`).
- The logo `werbens-logo.svg` (sha256 816c1761…) is byte-identical to yesterday's download and to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-04 from primary sources) — tagged
www.patagonia.com story pages answered with maintenance pages for automated fetches. No mirrors or archive copies were used.
Patagonia's own regional site and its own PDF of the ad were read instead.

1. **The ad itself** — Patagonia's PDF of the New York Times page
   (https://www.patagonia.com/blog/wp-content/uploads/2016/07/nyt_11-25-11.pdf). Details:
   - 1,616,048 bytes, sha256 78f7110df7b4a61e…;
   - one page, InDesign CS5, created 2011-11-04;
   - text extracted with `pdftotext -layout` into scratchpad `patagonia-ad-out/ad.txt`.

   Verbatim:
   - headline "Don't Buy / This jacket"; "It's Black Friday, the day in the year retail turns from red to black";
   - "We ask you to buy less and to reflect before you spend a dime on this jacket or anything else";
   - "Consider the R2 Jacket shown, one of our best sellers. To make it required 135 liters of water";
   - "This jacket left behind, on its way to Reno, two-thirds its weight in waste";
   - "it is exceptionally durable, so you won't have to replace it as often";
   - "this jacket comes with an environmental cost higher than its price";
   - "Don't buy what you don't need";
   - the pledge panel "COMMON THREADS INITIATIVE":
     - "Reduce — WE make useful gear that lasts a long time / YOU don't buy what you don't need";
     - "Repair — WE help you repair your Patagonia gear / YOU pledge to fix what's broken";
     - "Reuse …";
     - "Recycle …";
     - "REIMAGINE — TOGETHER we reimagine a world where we take only what nature can replace".

   The full text contains no price figure and no discount. The only "%" is "60% recycled polyester".
2. **Patagonia, "Don't Buy This Jacket, Black Friday and the New York Times"** (https://www.patagonia.com.au/blogs/stories/dont-buy-this-jacket;
   "This story was first published on November 25, 2011. It has been updated with notes for 2022."). Verbatim:
   - "In 2011, we placed a provocative ad in the New York Times on Black Friday.";
   - "We're running the ad on Black Friday, which launches the retail holiday season.";
   - "It is our hope that this headline will prompt as many people as possible to read the full ad";
   - "then take the Common Threads Initiative pledge.";
   - "long lasting, beautiful but not in thrall to fashion."

   Nothing about sales after the ad.
3. **Patagonia press release, "Patagonia Launches Common Threads Initiative: A Partnership With Customers to Consume Less"**
   (PR Newswire, Ventura, Calif., Sept. 7, 2011;
   https://www.prnewswire.com/news-releases/patagonia-launches-common-threads-initiative-a-partnership-with-customers-to-consume-less-129372068.html).
   Verbatim:
   - "Patagonia in turn commits to make products that last and help repair quickly anything that breaks.";
   - "to extend the useful life of products."

   It gives no sales figure for the initiative (its About section's "$414M" is the prior year's company sales and is not used).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "Don't buy this jacket? Patagonia really printed that." | **Documented** (the ad's headline, printed in a newspaper) | 1, 2 |
| L2 | "Black Friday 2011, in The New York Times." | **Documented** ("we placed a provocative ad in the New York Times on Black Friday"; "It's Black Friday"; first published Nov 25, 2011). The date card "FRI · NOV 25 · 2011" is Black Friday 2011, the day after Thanksgiving (Thu Nov 24). | 1, 2 |
| L3 | "Making it took 135 liters of water." | **Documented, as stated in the ad** for the R2 Jacket shown ("To make it required 135 liters of water") | 1 |
| L4 | "And it left two-thirds its weight in waste." | **Documented, condensed** ("This jacket left behind, on its way to Reno, two-thirds its weight in waste") | 1 |
| L5 | "Its pledge: we help you repair your gear; you fix what's broken." | **Documented** (the ad's Repair pledge, near-verbatim; the release: "help repair quickly anything that breaks") | 1, 3 |
| L6a | "It listed no price, no discount." | **Documented by the full ad text** (no price figure and no discount anywhere in it) | 1 |
| L6b | "It asked: buy less, keep it longer." | "buy less" **verbatim** ("We ask you to buy less"); "keep it longer" is a **paraphrase** of "so you won't have to replace it as often" | 1 |
| L7 | "If your product lasts, promise the repair, not just the sale." | **Practical advice** — not a measured result | — |
| — | jacket, newspaper page and stack, sale tags, bags, date card, tank, balance, scraps, pledge card, rip, needle, patch, price tag, % OFF sticker, rail of copies, lifespan bar, your product, repair tag, receipt | **Illustration** | Original props. Generic fleece in the app palette: no Patagonia logo, label, colour or R2 design. Generic newspaper page with no masthead; the headline words are set in the app's display face, not the ad's typeface. The pledge card shows five rows with REPAIR as the second, as in the ad. The tank and the balance visualise the ad's own figures, not to scale. |

**Not used:**
- **Any claim about the ad's effect on sales.** None of the three primary sources reports one. Such claims circulate widely but are
  unsupported here, so the video makes none. The publishing caption says so.
- "one of our best sellers". It is true per the ad but describes the jacket's popularity, not a result of the ad.
- The release's "$414M" (2010 company sales).
- The 20 lb CO₂ / 24× weight and the "45 people" water comparison (true per the ad; time).
- The eBay co-listing footnote, the 21,000 / 60,000 pledge counts (secondary) and the Worn Wear history (not needed).
- The header image on the regional story page (not confirmed to be the ad).

**Script correction during production (honesty):** the first L6 read "The ad made no sales claim." A re-read of the ad text found it
calls the R2 "one of our best sellers" and "exceptionally durable". That line was therefore arguable, so it was replaced, before any
render was delivered, with the checkable "It listed no price, no discount." The visual changed from a struck sales chart to a price
tag (§7).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Stress:** "Patagonia" was stressed on the 2nd syllable (pa-TAG-…). An override puts the stress on the 3rd ("pˌæɾəɡˈoʊniə").
- **Joined words:** "two-thirds" and "thirty-five" were run together, so they are split ("tˈuː θˈɜɹdz", "θˈɜɹɾi fˈaɪv").
- **Weak vowels:** the weak "it" and "in" in L4 were heard as "And at left … and waist". They are stressed ("ˈɪt", "ˈɪn").
- **Numbers:** "2011" and "135" are written as digits in the captions and spoken through the `say` field ("twenty eleven", "a hundred
  and thirty-five").
- **Caption alignment of "135":** Whisper writes "a hundred and thirty-five" as "100 / and / 35". `WORD_TEXT_FIX` relabels the three
  tokens so the caption word "135" spans all three.
- **Line timing:** L3 originally ran into L4, so the line starts were re-spaced. The rewritten L6 starts at 17.68 s to balance the
  pauses (0.42 s before, 0.44 s after).
- **ASR of the narration only (Whisper base.en):**
  - L1, L2, L4, L6 and L7 match exactly.
  - L3 matches as spoken: "100 and 35" for "135".
  - L5: "It's" for "Its" (a homophone).
  - L8: "Werbens" → "Warbins" (known).
- **Onset pins:** `WORD_FIX` pins onsets in L1–L7 from the voiced segments of the envelope. In L6 Whisper placed the second "no" and
  "discount" about 0.3 s late; a 5 ms energy map placed them at 18.78 and 19.015 s.

## 6. Final script (= final transcript) — 74 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: DON'T BUY / THIS?) | L1 | 0.15–3.23 | Don't buy this jacket? Patagonia really printed that. |
| Super hook | L2 | 3.88–6.66 | Black Friday 2011, in The New York Times. |
| Build-up (water) | L3 | 7.28–10.49 | Making it took 135 liters of water. |
| Build-up (waste) | L4 | 11.13–13.18 | And it left two-thirds its weight in waste. |
| Proof (repair) | L5 | 13.68–17.23 | Its pledge: we help you repair your gear; you fix what's broken. |
| Proof (no pitch) | L6 | 17.71–21.91 | It listed no price, no discount. It asked: buy less, keep it longer. |
| Payoff | L7 | 22.38–25.65 | If your product lasts, promise the repair, not just the sale. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`) and compared side by side at 160 px
(`qa/thumbnail-phone-grid.png`):
- **A:** a frontal, back-lit jacket on a wire hanger under the headline.
- **B (chosen):** a high angle onto the same jacket lying on a light newspaper page under the headline.

Why B won:
- At 160 px both headlines read. B has the boldest contrast: a teal jacket on a light page, inside dark navy.
- B reads at once as a printed ad, which is the truthful hook.
- A's jacket sank into the teal floor glow.

The hook "DON'T BUY / THIS?" is 3 words, as briefed, and true: it is the ad's own headline as a question. The opening shot pays it off.
The camera rises to top-down while the jacket hops and lands on "jacket". On "printed" (2.43 s) DON'T / BUY / THIS / JACKET is
stamped onto the page word by word.

**Camera grammar (new): "the press".**
- page (top-down);
- pull back over the newspaper stack while Black Friday sale tags blow past;
- eye level beside a water tank;
- the jacket on a balance against a basket of scraps;
- close on the repair (pledge card → rip → needle → patch);
- the price tag;
- a rail that thins to one jacket;
- your product on a lifespan bar;
- CTA.

**Meaningful motion:**
- the tank fills on "135";
- the balance tips toward the jacket and settles part-way back as scraps land (waste = two-thirds of the jacket's weight);
- REPAIR lights on "repair";
- the rip is stitched and then patched on "fix";
- the "$" is struck on "no price";
- the % OFF sticker drops on "no discount";
- copies vanish on "buy less";
- the bar grows on "keep it longer";
- a repair tag swings on "promise the repair";
- only a small SALE receipt appears on "not just the sale".

**Sparse type.** At most one big label at a time, at y 630: 135 LITERS, 2/3 ITS WEIGHT, NO DISCOUNT, PROMISE THE REPAIR. Everything
else is wordless shapes, apart from the printed headline, the date card, SALE / % OFF and REPAIR.

**Captions.** English, in the upper band y 280–460, with 12 groups.

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe:
- one held chord per scene;
- event-tied piano notes;
- foley for the stamps, storm, pour, scraps, stitches, patch, strike, sticker and tag;
- -15 LUFS.

**Brand.** Dark navy, the app palette, and the unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | the jacket lying on a newspaper page; headline DON'T BUY / THIS? |
| 0.42–3.5 | rise to top-down | the jacket hops and lands (0.85); the headline is stamped word by word (2.43–2.95) |
| 3.5–6.9 | pull back over the stack | SALE tags and bags blow past (3.85–5.3); date card FRI · NOV 25 · 2011 (4.8); the stack settles on "Times" |
| 6.9–10.6 | eye level | the jacket rises onto its hanger; the tank glides in and fills on "135" (7.92–9.95); 135 LITERS |
| 10.6–13.3 | the balance | the tank out; the balance rises and takes the jacket; scraps fall on "two-thirds"; it settles; 2/3 ITS WEIGHT |
| 13.3–17.7 | close on the jacket | pledge card (REPAIR lights 14.88; it leaves 15.1); rip (14.48); needle stitches (14.95–15.95); patch (16.15); glow (16.75) |
| 17.7–20.2 | price tag | the tag pops (18.0); "$" struck (18.37); % OFF drops (18.8); NO DISCOUNT |
| 20.0–22.1 | rail | copies pop (19.95) and vanish on "buy less" (20.68); the rail shrinks to a stand; the lifespan bar grows on "keep it longer" (21.34) |
| 22.1–26.2 | payoff | the jacket sinks and your product rises onto the bar; a repair tag swings on (23.72); PROMISE THE REPAIR; a small SALE receipt (24.96) |
| 26.2–30 | CTA | the stage sinks; logo tile (26.33–26.69); wordmark (27.55) + tagline |

## 9. QA (final export = render 4; details in `production/30s/2026-12-04-english-31/QA.md`)
- **File:** `werbens-30s-english31-01.mp4`, sha256 `418d42fba8434655df08a8f658d4b70fd03d63e59f76e35f9432f93bcad8d556`, 10,299,571 bytes.
- **Streams:** 30.000 s (format / video / audio); 900 decoded frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo.
- **Decode:** full decode with `-xerror` gave 0 errors.
- **Audio:** −15.0 LUFS, true peak −1.9 dBFS, LRA 2.0 LU; 0 NaN/Inf in the float mix and stems.
- **ASR of the final mix:**
  - L1, L2, L4, L6 and L7 word for word;
  - L3 as spoken ("100 and 35");
  - L5 "It's" for "Its" (a homophone);
  - L8 "Werbens" → "Warbins"/"Wurbins" (the known limit).
- **DOM, all 900 frames:** 0 issues.
  - caption pill y 293–447, lines y 309–429;
  - headline in 13 frames, y 330–681;
  - labels y 574–1456;
  - no label under the caption, no overlaps.
- **Thumbnail:** frame 0 + logo row (sha256 06a77450…). It was re-rendered at the start of render 4 and is byte-identical;
  `qa/thumbnail-phone-grid.png`.
- **Frame review:** transition sheet, contact sheet and dense cut sheets (`qa/cuts.png`: 0.40–1.20, 6.90–7.73, 13.27–13.93 s;
  `qa/cuts-b.png`: 17.60–18.00, 19.80–20.60, 22.27–23.07 s). No empty frames, and no prop behind the caption pill. The storm tags'
  tops stay at y ≥ 466.
- **Renders:**
  - 1: candidates and stills;
  - 2: stills, then the audio failed on a NaN SFX stem (fixed);
  - 3: the full render, stopped for the L6 rewrite;
  - 4: delivered.
- **Not performed:** no human listening, no real-time viewing, no phone/platform test.
- **Earlier outputs:** all 33 earlier Werbens MP4s match their committed blobs.

## 10. Progress / provenance log (this round)
- Sources were read on 2026-12-04:
  - Patagonia's regional story page and the PR Newswire release, through a fetch agent with verbatim quotes;
  - the ad PDF, downloaded into its own scratchpad directory (`dl-patagonia-ad-1204`) and extracted with `pdftotext`.
- Brand re-check `appweb-dl-1204` identical to 2026-12-03.
- Narration synthesised (8 lines) and re-timed; L6 rewritten and resynthesised (§4); the other seven WAVs are byte-identical after the
  re-run.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`.
- Two frame-0 candidates were rendered and compared at 160 px, and B was chosen.
- Stills passes were reviewed and these fixes made:
  - the pledge card leaves before the close-up (it reached the caption band);
  - the product rises sooner (the swap at 22.7 s was empty);
  - the balance shrinks while it sinks;
  - the scraps fall from lower down;
  - a larger, more visible tank;
  - bags in the app palette;
  - missing synth parameters in four foley cues (tick, creak, slice, thud) made the SFX stem NaN, and were fixed.
- DOM QA every 3rd frame: 0 issues.
- Full render 4 (385.8 s, EXIT 0) → mux (`-c:v copy`, AAC 192k, `-t 30`, faststart) → thumbnail PNG/JPG → `bash qa.sh` (30.000 s,
  900 frames, 0 decode errors, −15.0 LUFS) → `node src/qa_dom.mjs 1` (900 frames, 0 issues) → `node src/asr_mix.mjs` (§9).
- Frame review of the final MP4: transition, contact and dense cut sheets; a band crop across the storm (3.8–5.5 s) shows no tag behind
  the pill.
- context/11 row 33 wording corrected to the ad's "on its way to Reno" (it had said "warehouse").
- QA.md written; this file copied to the project as `english31-30s-01.md`; context/05 set to DELIVERED.
