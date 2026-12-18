# 55 — English-41 30 s #01: Ellen Swallow Richards and the salt map of Massachusetts water (cover "SEWAGE IN / CLEAR WATER?") (twenty-second episode under the 2026-11-17 feedback addendum in `25`)

- **Batch folder:** `videos/aarambh/production/30s/2026-12-18-english-41/`
- **Final file:** `aarambh-30s-english41-01.mp4`
- **Thumbnail:** `aarambh-30s-english41-01-thumbnail.png` (= frame 0)
- **Hashes:** `qa/sha256.txt`

Facts, creative decisions and verification results are kept in separate sections below.

## The brief (persisted so future iterations can follow it)
"Batch 41 • 2026-12-18-english-41 • aarambh. Produce a fresh 30-second English app video. Ellen Swallow Richards and the Massachusetts water survey. Use cleared portrait and VOX scrapbook. Check actual delivered history and substitute a verified new same-genre topic if repeated. Preserve approved app format and feedback. Compare two truthful thumbnails at 160px and use the stronger as frame zero. One strong focal point, spare large text, hook, animated proof, payoff and short relevant CTA. English narration and upper safe-area English captions only. Original or licensed music below speech. Render exactly 30.000s vertical 1080×1920 H.264/yuv420p AAC, verify full decode, frames, captions and audio. Push MP4 and first-frame thumbnail on cumbersomeamir/animations branch claude-video/aarambh while preserving prior outputs. MP4: videos/aarambh/production/30s/2026-12-18-english-41/aarambh-30s-english41-01.mp4. Complete render and report commit and QA."

## Pre-flight (2026-12-18)
- Batch 40 was complete and pushed (`7ddb1d7`; record 54); no batch-41 folder existed (`test ! -e`). The CTA take's md5 `611764a9c0d221296c83fac17f219cd4` was unchanged.

## Topic check (kept)
- Searched every context record and batch folder for Richards, Swallow, chlorine, water survey and water testing: no hits (only "swallowed" in the Alice Ball episode).
- Nearest delivered episodes are different stories: ep20 John Snow's Broad Street pump map (cholera, 1854 London) and ep18 Florence Nightingale's mortality diagram.
- So the briefed topic was used. Angle: how do you find sewage in clear water? Measure its salt against a mapped natural level.

## Verification (what is documented)
- **MIT News, "Ellen Swallow Richards" timeline** (2011; https://news.mit.edu/2011/timeline-richards-0126):
  - "In 1887, the Massachusetts State Board of Health commissioned MIT's new laboratory of sanitary chemistry to survey the state's drinking water, the first such study in America. Led by Ellen H. Swallow Richards, an instructor at the lab, the two-year survey analyzed more than 20,000 samples".
  - It tracked "chlorine from salt used in food and industry"; "Massachusetts established the first water-quality standards and municipal sewage-treatment plant in the country"; her "Normal Chlorine Map" became a template.
  - Admitted to MIT 1870; graduated 1873.
- **Science History Institute, "Ellen H. Swallow Richards"** (https://www.sciencehistory.org/education/scientific-biographies/ellen-h-swallow-richards/):
  - 1842–1911; "first woman to be admitted into MIT"; instructor from 1884; official water analyst for the state 1887–1897.
  - The 1887 survey "led to the first state water-quality standards in the nation and the first modern municipal sewage treatment plant, in Lowell".
- **MIT Libraries exhibit "Under the Lens"** (https://digital-exhibits.libraries.mit.edu/s/under-the-lens/page/Richards): admitted 1870 as a "special student"; SB 1873.
- **Primary source:** *Examinations by the State Board of Health of the Water Supplies and Inland Waters of Massachusetts, 1887–1890, Part I* (Boston, 1890); Internet Archive b2499649x (LSHTM copy, Public Domain Mark).
  - Preface by Thomas M. Drown, chemist of the Board: "Associated with me in the direction of the chemical work, during the entire time, has been Mrs. R. H. Richards." So she co-directed the chemical work.
  - p. 681: normal chlorine comes "mainly [from] the salt of the sea water", governed by wind and rainfall; the isochlors are close together near the coast and wider apart westward.
  - p. 682: chlorine above the normal for a place indicates sewage pollution; the salt "is not subject to change, remains", so it shows pollution even after other signs are gone (not necessarily present danger).
  - The map's explanation: chlorine in parts per 100,000; values run from .10 in the west to 2.16 on Nantucket.
- **Hunt, *The Life of Ellen H. Richards*** (Whitcomb & Barrows, 1912), SHI Digital Collections work bu08e7l, Public Domain Mark 1.0, credit "Courtesy of Science History Institute": frontispiece portrait; plate "The Water Laboratory, showing the famous chlorine map".

## Licences and image choices
- **Portrait and lab photo:** from the 1912 book (SHI, PD Mark 1.0); crops only.
- **Maps:** the 1890 report's "Normal Chlorine" fold-out and its sampling-places fold-out (Internet Archive, PD Mark; a Massachusetts state report of 1890); downscaled only.
- **Not used:** MIT Dome's copy of the chlorine map (record marked "may be under copyright"); the MIT Libraries news page "improving-water-quality" (HTTP 404).

## Thumbnail art direction (two candidates, phone-grid comparison)
- A "SEWAGE IN / CLEAR WATER?": an illustrated glass of clear water, lit, centred on the green desk.
- B "A MAP / OF SALT": the east half of the 1890 Normal Chlorine map as a taped print.
- Compared at 160 px beside ep40, ep39, ep38 and ep37 (`qa/thumbnail_phone_grid.png`). B's first render overlapped the headline; it was re-cropped (A mean 94.4, sd 41.9; B 145.7, 39.9).
- A chosen: one object that reads at 160 px, a contradiction in the image and words, and the only plain still-life cover of the last five; B's map turns to grey texture at phone size. Details in `qa/thumbnail_candidates.txt`.

## First frame (rule)
- Frame 0 is the finished candidate-A composition: no caption, no fade (difference from the thumbnail 1.39/255, H.264 only).
- Audio starts at 0.00 s (a quiet glassy tone and a bell). Narration is placed at 0.05 s.

## Story structure
1. 0–3.2 s hook: the glass, "SEWAGE IN / CLEAR WATER?" (push-in); a lens moves in at "Measure"; salt specks appear at "salt" (illustration).
2. 3.2–8.3 s a drop falls into the glass and its ripple opens onto her 1912 portrait page; light sweep at her name; pill slot "1887" → "MASSACHUSETTS".
3. 7.9–11.6 s slide → the 1912 plate of the water laboratory; pill "MIT WATER LAB"; ring on the tagged sample jugs; counter to "20,000+ SAMPLES".
4. 11.2–14.9 s tide → sea-salt diagram (ILLUSTRATION): wind carries salt inland from the sea; a bar under the panel fades away from the coast.
5. 14.5–17.9 s unfold → the 1890 Normal Chlorine map: title highlighted; zoom to the coast, 2.16 (Nantucket) and 2.39 highlighted, ring on 2.16; pan west to .10, highlighted and ringed.
6. 17.5–20.9 s dive → a salt gauge (ILLUSTRATION): the level sits at NORMAL, rises past it, the excess turns red; stamp "SEWAGE".
7. 20.5–23.7 s page turn → the 1890 sampling-places map; stamp "FIRST IN / THE NATION"; label "SURVEY MAP, 1890".
8. 23.3–27.0 s page drop → lesson page: her portrait; a row of drops on a NORMAL line; one rises and turns red; gold ring.
9. 26.7–30 s CTA slide.

## Final script (English; 70 words + a 6-word CTA)
| id | start | text |
|---|---|---|
| S1 | 0.05 | How do you find sewage in clear water? Measure its salt. |
| S2 | 3.58 | In 1887, Ellen Swallow Richards helped lead a water survey. |
| S3 | 8.30 | The lab measured the salt in over 20,000 samples. |
| S4 | 11.63 | Sea salt blows inland, fading away from the coast. |
| S5 | 14.96 | They mapped that natural level, line by line. |
| S6 | 17.93 | Water saltier than normal pointed to sewage. |
| S7 | 20.90 | It led to America's first state water standards. |
| S8 | 23.70 | Lesson: learn what's normal, so problems stand out. |
| S9 | 27.05 | Download Aarambh to support livelihood tools. |
- The first draft (26.15 s of speech before the CTA) was shortened in S2 and S7. S8's first wording ("know normal") was heard as "no normal" by ASR and was reworded.

## Sources (accessed 2026-12-18)
- MIT News timeline: https://news.mit.edu/2011/timeline-richards-0126
- Science History Institute biography: https://www.sciencehistory.org/education/scientific-biographies/ellen-h-swallow-richards/
- MIT Libraries exhibit: https://digital-exhibits.libraries.mit.edu/s/under-the-lens/page/Richards
- MIT Dome record of the map (background only): https://dome.mit.edu/handle/1721.3/200692
- The 1890 report: https://archive.org/details/b2499649x
- Hunt 1912 at SHI: https://digital.sciencehistory.org/works/bu08e7l

## Claim map (documented, interpretive, illustrative)
- Documented: the 1887 survey of the state's waters; she led it (MIT) / co-directed the chemical work with Drown (1890 preface); more than 20,000 samples (MIT); chlorine measured; normal chlorine mainly from sea salt, highest at the coast and falling inland (1890 report); excess over normal indicates sewage (1890 report); the first state water-quality standards in the nation (SHI, MIT).
- Interpretive: "helped lead" (for co-direction); "measured the salt" (chlorine from salt); "pointed to sewage" (an indicator, not proof); the lesson line.
- Illustrative (marked on screen where they carry a claim): the glass and specks (dissolved salt is invisible), the sea-salt diagram, the salt gauge, the row of drops.
- Deliberately omitted: the Lowell treatment plant; "first woman chemist / graduate" phrasings; home economics.

## Style (rule `25` with both addenda; the approved animation-direction skill, editorial "Vox scrapbook" mode)
- One idea per scene, at most one short label (the pill slot changes text); real portrait and archival prints; distinct transitions: ripple, slide, tide, unfold, dive, page turn, page drop, CTA slide.
- Captions: Inter 800 54 px, plate inside x 100–900, y 300–460, padding ≥ 30 px.

## QA (final export)
- ffprobe: H.264 High, yuv420p, 1080x1920, 30 fps, 900 frames, 30.000 s; AAC LC 48 kHz stereo, 30.000 s. 900 frames decoded; full decode with `-xerror`: no errors.
- Loudness: −15.0 LUFS integrated, −2.0 dBTP, LRA 3.5 LU; peak −2.01 dB; flat factor 0.
- First frame = thumbnail (1.39/255); frame-0 luminance 64.6/255; first audio above −34 dBFS at 0.11 s.
- Captions (`qa/caption_bounds.txt`): 13 groups, widest line 687 px, plate x 126–874, padding true. "fading away from the coast." (744 px) was split into two groups before the full render.
- ASR: tiny.en (`qa/asr_final.txt`) hears every word except "the" for "than" (S6) and "RM" (Aarambh). small.en without a prompt is word for word apart from "See salt" (homophone) and the app name ("R.U.M.B"); with a name prompt the app name is right, plus a hallucinated tail on the music after the CTA (`qa/asr_small_crosscheck.txt`).
- Sync table (`qa/sync.txt`): 26 events; word-tied events lead their words by about 0.1 s; the SEWAGE stamp lands on "pointed" (0.76 s before "sewage") so it reads before the page turn; each transition lands on its sentence.
- Contact sheets reviewed: `qa/contact_representative.jpg`, `qa/contact_transitions.jpg`.
- Hashes: MP4 sha256 `9e64f321eb8b3f5af905a8ce9322fcbc3ce62e5d197016eb2f9dd87fe12640b8`; thumbnail `d320ea08acf68d9476aee8ccf602b3dadb960fa258289ada7fd8c8bf8e2b7348`.

## Remaining limits
- No human listening (ASR checks only).
- The glass, sea diagram, gauge and drops are illustrations, not survey data; the map values shown are the 1890 map's own.
- Sources differ on how to credit the survey's leadership (MIT: "Led by"; 1890 preface: co-directed with Drown); the video says "helped lead".
