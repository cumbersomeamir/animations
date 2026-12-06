# 49 — English-33 (batch33, 2026-12-06) 30 s #01: "WRAP RAGE?" (how Amazon's Frustration-Free Packaging redesigned the opening of a package — replacing the repeated Share a Coke topic)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-06-english-33`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 32 had already been delivered and pushed (046ae74).
- No batch 33 existed: no `2026-12-06-english-33` folder and no context/49.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–34) and the app notes (context/17, 27) were read.
- The project was created from the english-32 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-06-english-33/werbens-30s-english33-01.mp4`.
- Thumbnail: `werbens-30s-english33-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch33, authorised 6 December 2026)
- **Topic:** how Share a Coke made packaging a personal invitation through names on bottles.
  - Verify the campaign. Use the exact current app.werbens.com logo and palette.
  - Check the app's actual delivery history; if this repeats one, replace it with a substantially different verified same-genre topic.
- **Keep:** the approved app-specific creative format and feedback.
- **Cover:** two truthful first-frame thumbnail concepts compared at 160 px; the winner is frame zero (one strong focal point, immediate
  visual tension, spare large text). Then the hook, build and visual proof, practical payoff and a short relevant CTA.
- **Sound and type:** English voiceover and English upper safe-area captions only; original or licensed music below the narration;
  purposeful motion.
- **Deliver:** exactly 30.000 s, 1080×1920 H.264/yuv420p with AAC. Check full decode, representative frames, audio and captions.
  Commit and push the finished MP4 and first-frame thumbnail on the existing branch without overwriting past work. MP4 path:
  `videos/werbens/production/30s/2026-12-06-english-33/werbens-30s-english33-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; replaced by a different same-genre topic
**Search:** `context/` and `production/` for "Share a Coke", Amazon, Frustration, clamshell, "wrap rage" and "wire tie".

**It repeats:** #27 English-25 (2026-11-27), "FIND YOUR NAME?" (context/41): Share a Coke swapping the logo for first names so every
cooler became a search and a gift. The brief's angle (packaging as a personal invitation through names on bottles) is that episode's
angle, so it is not made again.

**The replacement (same genre: packaging as marketing; different mechanism):** Amazon's Frustration-Free Packaging (launched
November 2008). Share a Coke changed what the package *says* (a name); Frustration-Free Packaging changed what the package *does* when
you open it (no clamshell, no wire ties, an easy-to-open recyclable box that ships without an extra box). No earlier episode mentions
Amazon, Frustration-Free Packaging, clamshells, wire ties or wrap rage (all searches empty apart from the Share a Coke files above).
None of English-25's sources, lines, visuals or camera grammar are reused.

## 3. Brand re-check (facts; 2026-12-06, batch33)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1206`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-05 snapshot (`appweb-dl-1205`).
- The logo `werbens-logo.svg` (sha256 816c1761…) is byte-identical to yesterday's download and to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-06 from primary sources) — tagged
All pages were read through fetch agents with short verbatim quotes (HTTP 200, no redirects). Only Amazon's own press releases are
used for facts.

1. **"Amazon Announces Beginning of Multi-Year Frustration-Free Packaging Initiative"** (press.aboutamazon.com; page header
   November 02, 2008, dateline Nov. 3, 2008; https://press.aboutamazon.com/2008/11/amazon-announces-beginning-of-multi-year-frustration-free-packaging-initiative).
   Verbatim:
   - "Frustration-Free Packaging is being launched in the U.S. with 19 bestselling products";
   - "from leading manufacturers including Fisher-Price, Mattel, Microsoft and electronics manufacturer Transcend";
   - "those enclosed in hard plastic cases known as "clamshells" and those secured with plastic-coated wire ties";
   - a toy "is now delivered in an easy-to-open, recyclable cardboard box";
   - memory cards: "Amazon has eliminated the hard-to-open clamshell and the need for an additional box";
   - "designed to make it easier for customers to liberate products from their packages".
2. **"Amazon Celebrates 10th Holiday Season of Frustration-Free Packaging – An Invention That's Helped Eliminate 181,000 Tons of
   Packaging and 307 Million Boxes, and Given Millions of Customers Holidays Without "Wrap Rage""** (Nov 21, 2017;
   https://press.aboutamazon.com/2017/11/amazon-celebrates-10th-holiday-season-of-frustration-free-packaging-an-invention-thats-helped-eliminate-181-000-tons-of-packaging-and-307-million-boxes-and-given-millions-of-customers-holidays-without-wrap-rage).
   Verbatim:
   - "Frustration-Free Packaging ends customer "wrap rage" by removing plastic bindings, wire ties, and clamshell casings";
   - "products ship in their original packaging, eliminating the need for an additional shipping box" (same paragraph, about
     Frustration-Free Packaging);
   - "are certified as part of Amazon's Frustration-Free Packaging Program" (only products that pass Amazon's testing);
   - "Since launching in November 2008 with 19 items, Amazon's packaging programs have grown";
   - "To date, Amazon's sustainable packaging innovations have eliminated 181,000 tons of packaging material and avoided 307 million
     shipping boxes" — cumulative as of Nov 2017; no start year is given for this figure, and it covers Amazon's packaging innovations
     overall (Frustration-Free Packaging and "Ships in Own Container");
   - a customer comment: "The old frustration-full packaging took scissors and blood and sweat to open."
3. **"Amazon Launches Frustration-Free Packaging Certification Program"** (Nov 16, 2009;
   https://press.aboutamazon.com/2009/11/amazon-launches-frustration-free-packaging-certification-program). Verbatim:
   "Wrap rage is real." (Dr. Nadia Shouraboura); customers want packaging that "is free of wire ties and impenetrable plastic
   clamshells"; manufacturers can submit packaging "at no charge from Amazon"; certified packaging may use a "Certified Frustration-Free"
   logo (not reproduced in the video).
4. **"Amazon's Battle Against Annoying Wire Ties and Plastic Clamshells Rages On – 200,000 Products Now Available with Frustration-Free
   Packaging"** (Dec 5, 2013; https://press.aboutamazon.com/news-releases/news-release-details/amazons-battle-against-annoying-wire-ties-and-plastic-clamshells).
   Verbatim: "over 200,000 items"; "up from 19 when the initiative was launched five years ago"; customer quote "No extra box, no frills."
   (Background only; not on air.)

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Need scissors to open it? Amazon called that wrap rage." | Hook question = **rhetorical framing** (supported by the 2017 customer comment about scissors); "wrap rage" **documented** as Amazon's term ("ends customer 'wrap rage'"; "Wrap rage is real.") | 2, 3 |
| L2 | "In 2008, it launched Frustration-Free Packaging." | **Documented** (launched in the U.S., November 2008) | 1, 2 |
| L3 | "It started with 19 products, no clamshells or wire ties." | **Documented** (19 bestselling products; targets clamshells and plastic-coated wire ties; "removing plastic bindings, wire ties, and clamshell casings") | 1, 2 |
| L4 | "Just an easy-to-open, recyclable cardboard box." | **Documented** ("an easy-to-open, recyclable cardboard box"; 2017: "easy to open … and 100% recyclable") | 1, 2 |
| L5 | "Certified items ship as they are. No extra box." | **Documented, paraphrased** ("products ship in their original packaging, eliminating the need for an additional shipping box"; certification per the same release and the 2009 release) | 2, 3 |
| L6 | "Amazon counted 307 million boxes avoided." | **Documented as Amazon's own count**, cumulative to Nov 2017 (on screen: BY 2017 chip). Said as Amazon's count, not as an independent measure and not as Frustration-Free Packaging alone | 2 |
| L7 | "Open your own package. If it takes scissors, fix it." | **Practical advice** drawn from the case — not a measured result | — |
| — | pack, clamshell, speaker, wire ties, scissors, boxes, tear strip, recycling mark, check seal, label, wall, tape, chips | **Illustration** | Original generic props (§7). The check seal is a generic mark, not Amazon's "Certified Frustration-Free" logo; no Amazon logo, smile arrow or box print |

**Not used:**
- **Any sales, review-score, injury or time-to-open claim.** None of the four releases gives one, so the video makes none.
- 181,000 tons, 120 million shipments (2017), 200,000+ items (2013), 2,000+ manufacturers, 58.9 million square feet of cardboard:
  true per the sources but not needed; one figure (307 million boxes) carries the proof.
- The manufacturer names (Fisher-Price, Mattel, Microsoft, Transcend …) and their products: no real product is shown.
- "Ships in Own Container" by name and any start year for it (no year is given on any page read).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Rhotic vowels:** the general `ɜː → ɜɹ` override and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) are kept; no new overrides were needed.
- **Numbers:** "2008" and "307" are written as digits in the captions and spoken through the `say` field ("two thousand eight",
  "three hundred seven million"); "19" is spoken as written.
- **Rewrites for timing (before any render):** the first synthesis ran past 30 s (L2 4.56 s, L6 5.03 s):
  - L2 "In 2008, Frustration-Free Packaging started with 19 products." → "In 2008, it launched Frustration-Free Packaging." (the 19 moved
    to L3);
  - L3 "…19 products: no clamshells, no wire ties." → "…19 products, no clamshells or wire ties." (a shorter pause);
  - L6 "By 2017, Amazon counted 307 million boxes avoided." → "Amazon counted 307 million boxes avoided." (the year is on the chip).
- **ASR of the narration only (Whisper base.en, per line):** L1 10/10, L2 6/6, L4 8/8, L5 9/9, L6 5/5, L7 10/10; L3 as spoken with
  "clamshells" written as two tokens ("clam shells"; caption alignment joins them); L8 "Werbens" → "Warbins" (known).
- **Onset pins:** `WORD_FIX` pins onsets in L1–L7 from the voiced segments of the envelope (Whisper's attention times drifted late on
  "Amazon", "rage", "clam shells", "wire", "No extra box", "307", "boxes" and "fix").

## 6. Final script (= final transcript) — 70 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WRAP / RAGE?) | L1 | 0.15–3.51 | Need scissors to open it? Amazon called that wrap rage. |
| Super hook | L2 | 3.98–7.36 | In 2008, it launched Frustration-Free Packaging. |
| Build-up (what it removed) | L3 | 7.78–11.49 | It started with 19 products, no clamshells or wire ties. |
| Build-up (what replaced it) | L4 | 11.98–15.12 | Just an easy-to-open, recyclable cardboard box. |
| Proof (no extra box) | L5 | 15.58–18.80 | Certified items ship as they are. No extra box. |
| Proof (scale) | L6 | 19.23–22.81 | Amazon counted 307 million boxes avoided. |
| Payoff | L7 | 23.28–26.04 | Open your own package. If it takes scissors, fix it. |
| CTA | L8 | 27.03–29.32 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`):
- **A (chosen):** frontal, the whole sealed clamshell pack (card backer with a hang slot, clear shell, a generic speaker held by two
  wire ties) with open scissors jammed into the right edge of its sealed rim.
- **B:** a low three-quarter close-up from the right on the blades biting the rim.

A first pass put B's pack behind the headline; both were reframed so the headline sits on dark navy (pack tops below y ≈ 800).

Why A won:
- One focal point: pack + scissors read as one silhouette against navy. In B the logo row covers the blades and the handles are cut
  off by the frame edge.
- Immediate tension: the scissors are stuck in the plastic; the product is visibly trapped behind it and tied down.
- Spare text: "WRAP / RAGE?" (2 words, ~210 px) reads at 160 px in both, with nothing behind it.

The headline is Amazon's own term, and the opening answers it: the blades bite and slip three times on "Need scissors to open it?", and
on "wrap rage" the scissors jump out of the rim and the pack shakes inside amber/mint burst lines.

**Camera grammar (new): "the packing bench".**
- the pack with the scissors stuck in its rim (frontal), push in;
- pull back as the scissors are thrown down and an open cardboard box rises beside the pack;
- crane up high over 19 small boxes in rows;
- push in on the pack as the clamshell splits off and the wire ties snap;
- high over the box: the product lies down in it, the lid closes, tear strip, recycling mark, hop;
- closer on the lid: seal and label; an extra box swings in, stops and folds flat;
- crane back over a wall of shipping boxes that folds flat;
- close on your own taped package: scissors arrive, fold away; the tape peels and a pull tab opens it;
- CTA.

**Meaningful motion:**
- three bites and slips on "Need scissors to open it?"; the scissors jump out on "wrap", burst on "rage";
- 2008 chip on "2008"; the box rises open on "launched" and glows on "Frustration-Free Packaging";
- 19 boxes pop up row by row on "19 products"; the shell splits on "clamshells"; one tie snaps on "wire", the other on "ties";
- the product lies down in the box on "Just"; the lid shuts on "easy"; the tear strip zips on "open"; the recycling mark stamps on
  "recyclable"; the box hops on "cardboard box";
- the seal stamps on "Certified"; the label slaps on on "ship"; an extra box stops on "No" and folds flat on "extra box";
- a wall of shipping boxes rises from "Amazon" through "counted" (BY 2017); it folds flat on "avoided";
- your own package slides in on "Open your own package"; scissors arrive on "scissors"; on "fix it" they fold and drop, the tape peels
  and the pull tab opens the lid.

**Sparse type.** At most one big label at a time, at y 630: 19 PRODUCTS · NO EXTRA BOX · 307 MILLION · NO SCISSORS. Everything else is
wordless shapes, apart from the 2008 / BY 2017 chips.

**Captions.** English, in the upper band y 280–460, with 12 groups.

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (a minor colour on the hook, D
major from the box onward); event-tied piano notes (box rise, 19 boxes, freed product, closed box, seal, wall folding, opened package,
CTA spread); foley for the bites, jam, burst, chip, box, pops, shell, snaps, lid, zip, stamps, label, extra box, wall, tape and tab;
−15 LUFS.

**Brand.** Dark navy, the app palette (teal / mint / white; amber only in the "rage" burst; kraft for the cardboard), and the unchanged
logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (A) | scissors jammed in the clamshell pack's rim; headline WRAP / RAGE? |
| 0.42–3.9 | push in, pull back | three bites and slips (0.5, 0.98, 1.4); pull back (1.75–2.7); scissors jump out (3.03); burst + shake on "rage" (3.29) |
| 3.9–7.6 | pack + box | 2008 chip (4.12); scissors slide away (4.3–4.9); the open box rises (5.45–5.95) and glows (6.0) |
| 7.6–9.7 | crane up | 19 small boxes pop up in rows (8.6–9.25); 19 PRODUCTS |
| 9.7–11.9 | push in on the pack | the shell splits off (9.88–10.3); ties snap (10.64, 10.99); the product pops free; card and boxes sink (11.3–11.8) |
| 11.9–15.4 | high over the box | the product lies down in the box (11.95–12.5); lid (12.52–12.86); tear strip (12.94–13.3); recycling mark (13.44); hop (14.18–14.68) |
| 15.4–19.0 | the lid | seal (15.58); label (16.7); an extra box swings in (16.95–17.6), stops on "No" (17.65), folds flat (17.95–18.35), slides away; NO EXTRA BOX |
| 19.0–22.95 | crane back | a wall of shipping boxes rises (19.35–21.2); BY 2017 (20.0); 307 MILLION; it folds flat (22.1–22.55); the box glows |
| 22.95–26.35 | your own package | swap (22.95–23.5); scissors arrive (24.75–25.1); on "fix it" (25.62) they fold and drop, tape peels, pull tab (25.78–26.05), lid opens (25.95–26.3); NO SCISSORS |
| 26.35–30 | CTA | the stage sinks; logo tile (26.48–26.84); wordmark (27.55) + tagline |

## 9. QA (final export = render 2; details in `production/30s/2026-12-06-english-33/QA.md`)
- **File:** `werbens-30s-english33-01.mp4`, sha256 `876b246a2904613134a41c8bffb883693a8fd4bf7e61f6a4af4c844f3674e81e`, 6,227,237 bytes.
- **Streams:** 30.000 s (format / video / audio); 900 decoded frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo.
- **Decode:** full decode with `-xerror` gave 0 errors.
- **Audio:** −15.0 LUFS, true peak −1.9 dBFS, LRA 2.1 LU; 0 NaN/Inf in the float mix and stems.
- **ASR of the final mix:** L1, L2, L4–L7 word for word; L3 as spoken ("clam shells" as two tokens); L8 "Werbens" → "Wurbens" (the
  known limit).
- **DOM, all 900 frames:** 0 issues (caption pill y 293–447, lines y 309–429; headline in 13 frames, y 330–777; labels y 574–1456; no
  label under the caption, no overlaps).
- **Thumbnail:** frame 0 + logo row (sha256 ffff7131…); re-rendered at the start of render 2 and byte-identical;
  `qa/thumbnail-phone-grid.png`.
- **Frame review:** transition sheet, contact sheet and dense cut sheets (`qa/cuts.png`: 0.40–1.20, 7.63–8.80, 9.83–10.53 s;
  `qa/cuts-b.png`: 17.50–18.50, 22.00–23.40, 25.60–27.00 s). No empty frames, and no prop behind the caption pill.
- **Renders:**
  - 1: the full render, superseded after the frame review (a mostly empty crane frame at 7.6–8.6 s; the payoff lid rising into the
    NO SCISSORS label at 26.2 s);
  - 2: delivered (the boxes pop from "started"; the lid opens partway, the camera eases back, the label ends at 26.05 s).
- **Not performed:** no human listening, no real-time viewing, no phone/platform test.
- **Earlier outputs:** all 35 earlier Werbens MP4s match their committed blobs.

## 10. Progress / provenance log (this round)
- Topic check: the brief's Share a Coke topic repeats #27 English-25 → replaced by Amazon Frustration-Free Packaging (§2).
- Sources were read on 2026-12-06 through fetch agents with verbatim quotes (four press.aboutamazon.com releases); the 2017 release was
  re-read for the context of the "additional shipping box" and "307 million" sentences.
- Brand re-check `appweb-dl-1206` identical to 2026-12-05.
- Narration synthesised (8 lines), re-timed and partly rewritten (§5); `WORD_FIX` pins applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`.
- Two frame-0 candidates were rendered, reframed after the first look (B's pack sat behind the headline) and compared at 160 px; A was
  chosen.
- Stills passes (4 batches) were reviewed and these fixes made:
  - the box was clipped at the right edge in the super-hook shot (camera target moved left; box at x 0.17);
  - the 19 boxes hid behind the pack in the crane shot (bigger boxes, set further back, higher crane);
  - the freed product sank with the card at 11.6 s (it now follows a fixed copy of the pack's place);
  - the "rage" burst was faint, then too large (resized, faster fade);
  - the extra box crossed the caption band at 17.4 s (lower path, wider camera);
  - a nearly empty frame at 19.5 s (the wall now starts on "Amazon" while the camera cranes back);
  - the wall's top sat under the 307 MILLION label (8 rows) and the BY 2017 chip covered the box (chip moved to y 1690);
  - the hook push-in cut off the scissors handles (wider key at 1.25 s);
  - the mid-line `//` grep check before every render printed nothing.
- Audio: −15.0 LUFS / −2.0 dBTP; music −31.6, foley −37.5, voice −20.8 LUFS; 0 NaN in the mix and stems.
- DOM QA every 3rd frame: 0 issues.
- Full render 1 (EXIT 0) → mux → `bash qa.sh` → frame review: a mostly empty crane frame at 7.6–8.6 s and the payoff lid rising into the
  label at 26.2 s; fixed (boxes pop from 8.0 s, crane key 8.55 s; lid opens to 0.6 × −1.9 rad, camera eases back, label ends 26.05 s);
  audio re-synthesised for the moved pops.
- Full render 2 (323.2 s, EXIT 0) → mux (`-c:v copy`, AAC 192k, `-t 30`, faststart) → thumbnail PNG/JPG (byte-identical re-render) →
  `bash qa.sh` (30.000 s, 900 frames, 0 decode errors, −15.0 LUFS) → `node src/qa_dom.mjs 1` (900 frames, 0 issues) →
  `node src/asr_mix.mjs` (§9) → dense cut sheets.
- context/11 row 35 and a pronunciation entry; context/17 re-check entry; QA.md written; this file copied to the project as
  `english33-30s-01.md`; context/05 set to DELIVERED.
