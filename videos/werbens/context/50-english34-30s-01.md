# 50 — English-34 (batch34, 2026-12-09) 30 s #01: "WHO'S RIGHT?" (how the Guinness Book of Records began as a brewery promotion to settle pub arguments — replacing the repeated Michelin Guide topic)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-09-english-34`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 33 had already been delivered and pushed (e532378); local and
  origin `claude-video/werbens` were both at e532378 with a clean tree.
- No batch 34 existed: no `2026-12-09-english-34` folder and no context/50.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–35) and the app notes (context/17, 27) were read.
- The project was created from the english-33 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-09-english-34/werbens-30s-english34-01.mp4`.
- Thumbnail: `werbens-30s-english34-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch34, authorised 9 December 2026)
- **Topic:** how the Michelin Guide encouraged motorists to travel farther. Verify the history. Use the exact current app.werbens.com
  branding.
- **Check:** past deliveries for repeats; keep the approved creative format and app feedback.
- **Cover:** two truthful 160 px thumbnails compared; the winner is frame zero. Then the hook, visual proof, payoff and a relevant CTA.
- **Sound and type:** English narration and upper safe-area captions; original or licensed music.
- **Deliver:** 30.000 s, 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, captions and audio. Push the MP4 and the frame-zero
  thumbnail to `claude-video/werbens`, keeping older work. MP4 path:
  `videos/werbens/production/30s/2026-12-09-english-34/werbens-30s-english34-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; replaced by a different same-genre topic
**Search:** `context/` and `production/` for Michelin, guide, motorist, tyre/tire, Guinness, "world record", McWhirter, Furrow, Deere,
Betty Crocker, Jell-O, Red Bull, "pub argument" and "content marketing".

**It repeats:** #28 English-26 (2026-11-29), "WHY GIVE IT AWAY?" (context/42): the free 1900 Michelin Guide for motorists on rough,
unsigned roads — fuel, garages, food and beds → easier trips → more trips → more miles → tyres wear out; stars "worth a special
journey". The brief's angle (the guide encouraged motorists to travel farther) is that episode's angle. Michelin's later maps and road
signs would be the same mechanism (help people drive further), so no Michelin angle is made again.

**The replacement (same genre: a brand publishes a useful book; different mechanism):** the Guinness Book of Records (idea 1954, first
edition 1955). Michelin's guide created demand by giving people a reason to *use* the product more (miles); the Guinness book answered a
question people *already argued about* where the product is drunk (the pub), and carried the brand's name on every answer. No earlier
episode mentions Guinness, world records, the McWhirters or pub arguments (all searches empty; "content marketing" appears only in the
English-26 files). None of English-26's sources, lines, visuals or camera grammar are reused.

## 3. Brand re-check (facts; 2026-12-10, batch34)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1210`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-06 snapshot (`appweb-dl-1206`).
- The logo `werbens-logo.svg` (sha256 816c1761…) was downloaded again (HTTP 200) and is byte-identical to the last download and to the
  committed `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-10 from primary sources) — tagged
Both pages were read through a fetch agent with short verbatim quotes (HTTP 200, no redirect reported). Only Guinness World Records'
own pages are used for facts.

1. **Guinness World Records, "Our story"** (https://www.guinnessworldrecords.com/about-us/our-history; page titled "Our story").
   Verbatim:
   - "Sir Hugh Beaver (1890—1967), Managing Director of the Guinness Brewery";
   - "The idea came about in the early 1950's"; he "attended a shooting party in County Wexford" (no exact date on the page);
   - "There, he and his hosts argued about the fastest game bird* in Europe and failed to find an answer in any reference book.";
   - "In 1954, recalling his shooting party argument, Sir Hugh had the idea for a Guinness promotion based on the idea of settling pub
     arguments" … "invited the twins Norris (1925—2004) and Ross McWhirter (1925—75) who were fact-finding researchers from Fleet Street
     to compile a book of facts and figures.";
   - "Guinness World Records - originally the Guinness Book of Records - … started out as an idea for a book of facts to solve arguments
     in pubs.";
   - footnote: "Although the books never did tackle this original question" (no bird species is named in the video).
2. **Guinness World Records, timeline** (https://www.guinnessworldrecords.com/about-us/our-story/timeline.html). Verbatim:
   - 1955: "On 27 August, the first edition of The Guinness Book of Records is published, with a preface by co-founders Norris and Ross
     McWhirter";
   - 1964: "1 million books sold across all editions and languages" (background only);
   - 1974: "The Guinness Book of Records becomes the biggest-selling copyright book in history with sales totalling 23,950,000!";
   - 1999: the book "changes its name from The Guinness Book of Records to Guinness World Records" (background only).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Why would a brewery publish a book of records?" / WHO'S RIGHT? | Hook question = **rhetorical framing**; the book began as a Guinness promotion (**documented**) | 1 |
| L2 | "Guinness's managing director argued about Europe's fastest game bird." | **Documented** (Sir Hugh Beaver, Managing Director of the Guinness Brewery; "argued about the fastest game bird in Europe"); on screen: EARLY 1950s chip ("The idea came about in the early 1950's") | 1 |
| L3 | "No reference book had the answer." | **Documented, paraphrased** ("failed to find an answer in any reference book") | 1 |
| L4 | "In 1954, he had a promotion idea: a book to settle pub arguments." | **Documented, paraphrased** ("In 1954 … had the idea for a Guinness promotion based on the idea of settling pub arguments"; "a book of facts to solve arguments in pubs") | 1 |
| L5 | "Fact-finding twins Norris and Ross McWhirter compiled it." | **Documented** ("the twins Norris … and Ross McWhirter … fact-finding researchers from Fleet Street to compile a book of facts and figures") | 1 |
| — | 1955 stamp on the shut book | **Documented** (first edition published 27 August 1955) | 2 |
| L6 | "By 1974, it had sold nearly 24 million copies." / 23,950,000 | **Documented as GWR's own figure** ("sales totalling 23,950,000" in 1974; "nearly 24 million" = 23.95 million; on screen the exact figure and a BY 1974 chip). Not said to be the best-selling book overall | 2 |
| L7 | "Find what your customers argue about. Publish the answer." | **Practical advice** drawn from the case — not a measured result | — |
| — | table, pints, bubbles, birds, books, tables, card boxes, cards, tower, answer card, chips | **Illustration** | Original generic props (§7): no Guinness harp, label, wordmark, real cover or book title; no person is depicted; the tower is illustrative, not one book per million |

**Not used:**
- **Any claim that the book sold more beer, or any marketing result for Guinness.** The pages give none, so the video makes none.
- The bird species (the page's footnote suggests one but says the books never tackled the question), the shooting party's date and
  hosts, the 198-page count or any giveaway: not on the pages read, so not in the video.
- "Biggest-selling copyright book in history" (GWR's own superlative): true per the page but not needed; the figure carries the proof.
- 1964 (1 million), 2003 (100 millionth copy) and the 1999 renaming: background only.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Rhotic vowels:** the general `ɜː → ɜɹ` override and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) are kept; no new overrides were needed.
- **Numbers:** "1954", "1974" and "24" are written as digits in the captions and spoken through the `say` field ("nineteen fifty-four",
  "nineteen seventy-four", "twenty-four").
- **Rewrites for timing (before any render):** the first synthesis ran past 30 s (L6 6.32 s):
  - L6 "Published in 1955, it sold nearly 24 million copies by 1974." → "By 1974, it had sold nearly 24 million copies." (1955 moved to
    the stamp on the shut book);
  - the line starts were re-spaced so each gap is about 0.4 s and L8 starts at 27.0 s.
- **ASR of the narration only (Whisper base.en, per line):** L1–L4 and L6–L7 word for word; L5 "McWhirter" heard as "McWhorter" (a
  near-homophone; the caption uses the script spelling through `WORD_TEXT_FIX`); L8 "Werbens" → "Warbins" (known).
- **Onset pins:** `WORD_FIX` pins onsets in L1–L8 from the voiced segments of the envelope (Whisper's attention times drifted on
  "brewery", "publish", "managing director", "argued", "Europe's", "answer", "1954", "pub", "Ross", "compiled", "1974", "argue" and
  "brands sell").

## 6. Final script (= final transcript) — 70 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHO'S / RIGHT?) | L1 | 0.15–2.21 | Why would a brewery publish a book of records? |
| Super hook (the argument) | L2 | 2.68–6.71 | Guinness's managing director argued about Europe's fastest game bird. |
| Build-up (no answer) | L3 | 7.18–8.73 | No reference book had the answer. |
| Build-up (the idea) | L4 | 9.18–14.21 | In 1954, he had a promotion idea: a book to settle pub arguments. |
| Proof (who made it) | L5 | 14.68–18.02 | Fact-finding twins Norris and Ross McWhirter compiled it. |
| Proof (scale) | L6 | 18.48–22.70 | By 1974, it had sold nearly 24 million copies. |
| Payoff | L7 | 23.18–26.35 | Find what your customers argue about. Publish the answer. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`):
- **A (chosen):** frontal: two pints of stout on teal mats, their speech bubbles (a bird and "?" against a bird and "!") pressed
  together over an amber clash spark.
- **B:** a high three-quarter view from the right, closer on the clash.

A first pass had a glossy, teal-tinted table and a thin line burst that read as stray marks; the table was made matte and the burst
replaced by one solid spark before the comparison. Both were framed so the headline sits on dark navy (bubble tops below y ≈ 770).

Why A won:
- One focal point: the spark where the two bubbles meet, centred between two pints. In B the bubbles overlap (the "?" is hidden) and the
  logo row covers the right pint.
- Immediate tension: two sides of an argument pressing against each other.
- Spare text: "WHO'S / RIGHT?" (2 words, ~210 px) reads at 160 px in both, with nothing behind it.

The opening pays it off: the bubbles butt on "Why", "brewery" and "publish", part, and a thick book drops between the pints on "book".

**Camera grammar (new): "the pub table".**
- two pints and their clashing bubbles (frontal), push in; the book drops between them; slight pull back;
- wide and low as two game birds race over the table, swapping the lead;
- higher, over three reference books that open on blank question pages and topple;
- crane up over a room of pub tables, a question over each;
- down over the record book as it opens and the questions fly into it;
- push in: twin card boxes feed it fact cards; it shuts with a 1955 stamp;
- crane back as 23 copies stack into a tower on it;
- back to the two pints: the book opens, the answer card pops up, both bubbles flip to a check;
- CTA.

**Meaningful motion:**
- the bubbles butt on "Why", "brewery", "publish"; the book drops on "book" and glows on "records";
- EARLY 1950s chip on "managing director"; the bubbles butt on "argued" and "about";
- the birds race in on "Europe's" and swap the lead on "fastest" and "bird";
- three reference books pop up on "reference" and open on "book", "had", "the" — each on a blank page with a question mark; NO ANSWER;
  they shut and topple;
- 1954 chip on "1954"; the room's tables pop in; a question over each on "he had a promotion"; the book glows on "idea", opens on
  "book"; the questions fly into it on "settle pub arguments" (PUB ARGUMENTS once they are in);
- twin card boxes slide in on "twins"; one lights on "Norris", the other on "Ross"; fact cards fly into the book through "McWhirter
  compiled" and the page fills; it shuts on "it"; the 1955 stamp lands;
- BY 1974 chip on "1974"; copies stack into a tower through "24 million" (23,950,000);
- the bubbles return on "Find" and butt on "argue"; the book opens on "Publish"; the answer card pops up on "answer" and both bubbles
  flip to a check (THE ANSWER).

**Sparse type.** At most one big label at a time, at y 630: FASTEST BIRD? · NO ANSWER · PUB ARGUMENTS · FACT-FINDERS · 23,950,000 ·
THE ANSWER. Everything else is wordless shapes and glyphs, apart from the EARLY 1950s / 1954 / BY 1974 chips and the 1955 stamp.

**Captions.** English, in the upper band y 280–460, with 14 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (a minor colour on the hook, D
major from the idea onward); event-tied piano notes (book lands, second lead swap, idea, questions in, stamp, tower top, answer, CTA
spread); foley for the bumps, fall, thud, chips, pops, birds, flaps, clacks, zips, card boxes, cards, stamp, tower and the tile;
−15 LUFS.

**Brand.** Dark navy, the app palette (teal / mint / white; amber only in the clash spark; dark wood and stout as natural materials), and
the unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (A) | two pints; their bubbles clash over a spark; headline WHO'S / RIGHT? |
| 0.42–2.6 | push in, slight pull back | butts (0.15, 0.6, 1.11); the bubbles part; the book drops (1.36–1.66) and lands between the pints; glow on "records" (1.95) |
| 2.6–4.75 | the argument | EARLY 1950s (3.1); butts on "argued" (3.82) and "about" (4.17); the bubbles fade (4.75–5.05) |
| 4.75–7.1 | wide, low | two game birds race over the table (4.85–7.25), swapping the lead (5.46, 6.15); FASTEST BIRD? |
| 7.1–9.3 | higher | three reference books pop up (7.5–7.84), open blank (7.84, 8.04, 8.17), NO ANSWER (8.25), shut and topple (8.75–9.25) |
| 9.3–12.4 | crane up | 1954 (9.33); seven pub tables pop in (9.55–10.5); a question over each (10.62–11.3); the book glows (11.5) |
| 12.4–14.5 | down over the book | it opens (12.58–12.92); the questions fly in (12.96–13.7; the five from the tables behind swing in round the sides of the frame, clear of the caption pill); PUB ARGUMENTS (13.72); the tables sink (14.25–14.65) |
| 14.5–18.4 | push in | card boxes in (15.35–15.72); Norris (15.65), Ross (16.45); 8 fact cards (16.62–17.72); FACT-FINDERS; the book shuts (17.78–18.08); 1955 stamp (18.2) |
| 18.4–22.9 | crane back | BY 1974 (18.68); 23 copies stack into a tower (18.95–21.95); 23,950,000 (21.16); the tower clears (22.72–23.12) |
| 22.9–26.5 | the two pints | bubbles back (23.15–23.5); butts on "argue" (24.4, 24.67); the book opens (25.37–25.7); answer card (25.84–26.12); bubbles flip to checks (25.9–26.25); THE ANSWER |
| 26.5–30 | CTA | the stage sinks; logo tile (26.62–26.98); wordmark (27.53) + tagline |

## 9. QA (final export = render 4; details in `production/30s/2026-12-09-english-34/QA.md`)
- **File:** `werbens-30s-english34-01.mp4`, sha256 `91e1a8997c68e1506a06f1fd2bca1e58d25dfa2bd270f8a9111d3542cedca1c9`, 9,385,194 bytes.
- **Streams:** 30.000 s (format / video / audio); 900 decoded frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo.
- **Decode:** full decode with `-xerror` gave 0 errors.
- **Audio:** −15.0 LUFS, true peak −1.9 dBFS, LRA 2.5 LU; 0 NaN/Inf in the float mix and stems; voice −21.0, music −31.6, foley −37.4 LUFS.
- **ASR of the final mix:** L1–L4, L6, L7 word for word; L5 "McWhirter" → "McWhorter" (near-homophone); L8 "Werbens" → "Warbins" (the known limit).
- **Captions:** 14 groups; `src/qa_caption_cover.mjs` — every script word is covered, in order, with no gap.
- **DOM, all 900 frames:** 0 issues (caption pill x 145–855, y 293–447, lines y 309–429; headline in 13 frames, y 330–777; labels y 562–1457;
  no label under the caption, no overlaps).
- **Thumbnail:** frame 0 + logo row (sha256 ead2c4ec…); re-rendered after render 4 and byte-identical; `qa/thumbnail-phone-grid.png`.
- **Frame review:** transition sheet, contact sheet and dense cut sheets (`qa/cuts.png`: 1.30–2.60, 5.60–7.00 s; `qa/cuts-b.png`:
  12.90–14.90, 22.50–23.80 s; `qa/cuts-c.png`: 8.60–10.10, 25.30–26.87 s; `qa/cuts-zip.png`: every frame 13.17–13.73 s). No empty
  frames, and no prop behind the caption pill.
- **Renders:**
  - 1: the full render, superseded after the frame review (the room's farthest questions behind the caption pill at 11.0–11.5 s; the
    falling book crossing the caption band at 1.5 s; card boxes cut by the frame edge; the BY 1974 chip over the tower's base);
  - 2: stopped part-way (two caption groups dropped the last word of their line);
  - 3: the full render, superseded after the dense frame review (questions flying in from the tables behind passed under the caption
    pill in frames 399, 404 and 406);
  - 4: delivered (those questions swing in round the sides of the frame).
- **Not performed:** no human listening, no real-time viewing, no phone/platform test.
- **Earlier outputs:** all 36 earlier Werbens MP4s match their committed blobs.

## 10. Progress / provenance log (this round)
- Topic check: the brief's Michelin Guide topic repeats #28 English-26 → replaced by the Guinness Book of Records (§2).
- Sources read on 2026-12-10 through a fetch agent with verbatim quotes (GWR "Our story" and timeline pages, HTTP 200).
- Brand re-check `appweb-dl-1210` identical to 2026-12-06; the logo is byte-identical to the committed asset.
- Narration synthesised (8 lines); L6 rewritten and the line starts re-spaced to fit 30 s (§5); `WORD_FIX` pins and the `WORD_TEXT_FIX`
  spelling for "McWhirter" applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`.
- Two frame-0 candidates were rendered, fixed after the first look (glossy table, grey stout, stray-line burst, B's bubbles behind the
  headline) and compared at 160 px; A was chosen.
- Stills passes `build/s1`–`build/s4` were reviewed and fixed (see QA.md §7): birds, reference books, the shot over the book, card boxes,
  the bubble flip, the room lighting, the flying questions under the PUB ARGUMENTS label, the stamp, the tower's fall height.
- Audio: −15.0 LUFS / −2.0 dBFS peak; music −31.6, foley −37.4, voice −21.0 LUFS; 0 NaN in the mix and stems.
- Full render 1 (EXIT 0) → mux → `bash qa.sh` → frame review → five fixes (QA.md §7), including removing the tables beyond z −1.3.
- Render 2 was stopped: the caption groups for L4 and L6 dropped their last word; the ranges were fixed and `src/qa_caption_cover.mjs`
  added to `build.sh` (it fails the build on a gap).
- Full render 3 (646.3 s, EXIT 0) → mux → `bash qa.sh` (30.000 s, 900 frames, 0 decode errors, −15.0 LUFS) → `node src/qa_dom.mjs 1`
  (0 issues) → ASR → dense cut sheets → questions from the tables behind passed under the caption pill at 13.30–13.53 s.
- Fix: those five questions follow a curve round the sides (control point x ±0.9, y 0.4, z −0.1), chosen by projecting every path for
  both camera keys of the shot so that no question's outline comes within about 50 px of the pill; stills of every frame 13.17–13.73 s
  checked before rendering. In render 4 the highest flying question in that window is at y 714 (267 px below the pill), and only
  frames 398–409 changed against render 3.
- Full render 4 (641.1 s, EXIT 0) → mux (`-c:v copy`, AAC 192k, `-t 30`, faststart) → thumbnail PNG/JPG → `bash qa.sh` →
  `node src/qa_caption_cover.mjs` → `node src/qa_dom.mjs 1` → `node src/asr_mix.mjs` → dense cut sheets (§9).
- context/11 row 36 and a pronunciation entry; context/17 re-check entry; QA.md written; this file copied to the project as
  `english34-30s-01.md`; context/05 set to DELIVERED.
