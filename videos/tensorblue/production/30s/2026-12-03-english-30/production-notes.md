# 44 — Batch `2026-12-03-english-30` (batch30) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-03-english-30/tensorblue-30s-english30-01.mp4`, thumbnail `…/tensorblue-30s-english30-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-03-english-30/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (3 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 29 was complete:** pushed as `d0b495d`, its MP4 hash matches its notes (`b4f3976b…`), and the working tree was clean.
- **No batch-30 duplicate:** no `*english-30*` folder existed locally or remotely.
- **Disk:** 26 GB free. Frames stream into ffmpeg, so no frame files are written.

## Brief (user-authorised, 3 Dec 2026)
- **Proposed topic:** "How an app keeps its screen smooth while loading hundreds of rows. Show list virtualization with a real framework example and authentic branding."
- **Proposed thumbnail:** "a huge stack of rows flowing through one phone, ONLY THESE EXIST?"
- **Rule:** "Verify actual topic history and primary sources. If repeated, choose a substantially different subject within the approved genre and design a fresh truthful cover."
- **Process:** two distinct frame-zero candidates compared at 160 px; one dominant subject, bold silhouette, high contrast, a very large 2–5 word hook, and an immediate payoff in the opening scene.
- **Kept:** approved app visuals, branding and feedback; English VO and captions; original music; safe text placement; purposeful motion; a brief app CTA.

## Topic decision (why the proposal was replaced)
- **List virtualization is already delivered — english-14** (`27-production-30s-english14-01.md`, 14 Nov): "how a feed can scroll 10,000 posts while the app only keeps a handful of rows".
  - It covered view recycling / list virtualisation: Android RecyclerView, Jetpack Compose lazy lists and iOS cell reuse.
  - Its demo measured 10,000 posts against 14 live rows, and its visuals had rows flying round a phone.
  - The proposed "rows flowing through one phone / ONLY THESE EXIST?" cover would be a second version of that episode, so the thumbnail was replaced as well.
- **Chosen instead:** *You misspelled it, and the shop still found it. How?* Typo-tolerant search with **PostgreSQL's `pg_trgm` extension**:
  - cut words into three-letter pieces (trigrams);
  - count the pieces a typo still shares with the real word;
  - accept it as a match above a similarity threshold (default 0.3).
- It fits the genre: real app development with a real, widely used open-source database feature.
- **Builder payoff:** **match the pieces, and typos find their way.**
- **New to the channel:** I checked every round file (12–43).
  - No episode covers search ranking, fuzzy matching, spelling tolerance, trigrams or similarity scores.
  - The nearest is feedback-05 (`18-…`, Hindi): OCR making a scanned PDF *searchable*. That is about recognising text, not matching misspelled queries.
  - Other "spelling" mentions in earlier notes are only about ASR spelling variants.
- **Different from batch 29:**
  - question: find the right thing from wrong input, not send less data;
  - setting: a search bar, shop cards, letter tiles and a similarity meter, not file blocks and a sliding window;
  - mechanism: set overlap of n-grams, not rolling checksums.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The fresh truthful premise:** the typed query "choclate" (a dropped "o") still returns the product "chocolate". This is the real top result in our PostgreSQL test (similarity 0.583).
- **Candidate A ("hero search bar"):** a low three-quarter camera.
  - A big white search bar with "choclate" in mono type and a red marker where the missing letter belongs.
  - Behind it, a raised green-edged "chocolate" product card with a floor glow.
  - Hook: **TYPO.** in red / **STILL FOUND.** in white.
- **Candidate B ("phone overview"):** a phone showing a search screen with "choclate" and a green "chocolate" result, with the same hook.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last five delivered thumbnails (english-29 … english-25), as a phone feed would show them.
  - **A wins:** one dominant subject with a bold silhouette (the bar spans the frame), hard white-on-navy contrast, and a readable query and product name even at 160 px.
  - B's phone text is illegible at 160 px, so its subject is just "a phone".
  - Hook cap height 91 px. "STILL FOUND." spans x 104–895 (≤ 800 px wide, ending by x 900), so it is ≈ 13.5 px tall at 160 px wide: readable in the grid.
  - The search bar deliberately bleeds off the right edge. It carries no information there; the query ends by x ≈ 560.
  - Only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - The same bar and card are on screen from frame 0.
  - On "still found it" (1.55 s) a green ✓ stamps onto the chocolate card.
  - On "How?" (2.24 s) the card pulses.
- The exported thumbnail is verified byte-identical to candidate A rendered from the final scene.

## The test (`src/demo/trgm_test.py`; real PostgreSQL)
- **What it is:**
  - The **real `pg_trgm` extension**: PostgreSQL **16.15** (Ubuntu 16.15-0ubuntu0.24.04.1) and pg_trgm **1.6**, from the container's Ubuntu packages.
  - It runs on a throwaway local cluster: initdb as the `postgres` user, Unix socket only (no TCP listener), deleted afterwards.
  - The script asserts the documented `show_trgm('cat')` = `{"  c"," ca","at ",cat}` and the default `pg_trgm.similarity_threshold` = 0.3.
- **Catalogue:** our own list of 205 common single-word grocery products (no brands), with a GIN `gin_trgm_ops` index.
- **Queries:** 5 seeded single-edit typos per product, 1,025 in total, one per typo kind:
  - drop a letter;
  - swap two neighbours;
  - double a letter;
  - a keyboard-neighbour letter;
  - insert a letter.
  - The first letter is always kept.
- **Plain search** ("exact search" in the video): `name ILIKE '%typed%'`, the usual contains-search behind a basic search box. It counts as found if the intended product is returned.
- **Trigram search:** `name % typed ORDER BY similarity(name, typed) DESC LIMIT 1`. It counts as found only if the top result is the intended product.

| method | intended product found | share |
|---|---|---|
| plain `ILIKE '%typed%'` | **1** of 1,025 (only "coffe" — a prefix of "coffee") | 0.1 % |
| **pg_trgm `%` + similarity, top result** | **902** of 1,025 | **88.0 %** |

| typo kind (205 each) | trigram top-1 | plain |
|---|---|---|
| drop | 181 | 1 |
| swap | 134 | 0 |
| double | 205 | 0 |
| neighbour | 181 | 0 |
| insert | 201 | 0 |

- **Worked example** (real `show_trgm` / `similarity` output):
  - "choclate" has 9 trigrams; "chocolate" has 10.
  - 7 are shared ("  c", " ch", "cho", "hoc", "lat", "ate", "te "), and the union is 12.
  - similarity = 7/12 = **0.5833** ≥ 0.3, so "chocolate" matches; it is the only product above the threshold.
  - Plain `ILIKE '%choclate%'` returns 0 rows.
- **Index:** `EXPLAIN` with sequential scans off shows `Bitmap Index Scan on products_trgm` for `name % 'choclate'`.
- **On screen:** the trigram tiles show exactly the real `show_trgm` sets, in reading order. The payoff shows three real found samples: "aples" → apples (0.63), "apircots" → apricots (0.38), "choclate" → chocolate (0.58). The proof board shows the five real typos of "apples" from the test: aples, aplpes, applles, appoes, arpples.
- `scene.mjs` reads every number and trigram from `demo/out/trgm-test.json` and stops if the results change.

## Final script (as spoken; 77 words incl. CTA, 25.86 s of speech; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.66 | You misspelled it. The shop still found it. How? |
| L2 | 2.96–6.53 | Exact search needs the exact letters, so a typo finds nothing. |
| L3 | 6.78–10.25 | Postgres trigram search cuts words into three-letter pieces. |
| L4 | 10.50–13.40 | The typo and the real word still share seven of twelve. |
| L5 | 13.65–15.44 | That's close enough to count as a match. |
| L6 | 15.74–21.43 | Our test: a thousand typos. Exact search found one; trigrams, almost nine in ten. |
| L7 | 21.73–22.57 | Building search? |
| L7B | 22.97–25.46 | Match the pieces, and typos find their way. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Pronunciation and wording:**
- "Postgres" is overridden as `[Postgres](/pˈOstɡɹɛs/)` ("POST-gres", the project's own short name). `[Tensorblue](/tˈɛnsəɹblˌu/)` is the accepted override.
- "Building search?" is its own line, with a 0.4 s pause after it.
- "a thousand typos" rounds the real 1,025. The board shows the exact "1,025 typos · 205 products".
- "almost nine in ten" = 88.0 %. The board shows "902 found" and "88%".

## Source → claim map (read 2026-12-03; raw page, quotes verbatim)
Primary source: **PostgreSQL 16 documentation, F.35 pg_trgm** — https://www.postgresql.org/docs/16/pgtrgm.html (fetched with curl, HTTP 200).

| claim | kind | source and what it says |
|---|---|---|
| You misspelled it; the shop still found it | documented use + our test | pg_trgm docs §F.35.5: trigram matching "can help to recognize misspelled input words that will not be matched directly by the full text search mechanism"; and after creating a `gin_trgm_ops` index, "a SELECT query similar to the previous example can be used to suggest spellings for misspelled words in user search terms." Our test: "choclate" → chocolate. |
| Exact search needs the exact letters, so a typo finds nothing | our test | plain `ILIKE '%choclate%'` returned 0 rows; 1 of 1,025 typos found overall |
| Postgres trigram search cuts words into three-letter pieces | documented | "A trigram is a group of three consecutive characters taken from a string." "Each word is considered to have two spaces prefixed and one space suffixed when determining the set of trigrams contained in the string. For example, the set of trigrams in the string "cat" is "  c", " ca", "cat", and "at "." Also: "The pg_trgm module provides functions and operators for determining the similarity of alphanumeric text based on trigram matching, as well as index operator classes that support fast searching for similar strings." |
| The typo and the real word still share seven of twelve | documented + measured | "We can measure the similarity of two strings by counting the number of trigrams they share." The real `show_trgm` output gives 7 shared of a 12-trigram union; `similarity('chocolate','choclate')` = 0.5833 = 7/12. |
| That's close enough to count as a match | documented + measured | `%` operator: "Returns true if its arguments have a similarity that is greater than the current similarity threshold set by pg_trgm.similarity_threshold." `pg_trgm.similarity_threshold`: "Sets the current similarity threshold that is used by the % operator. The threshold must be between 0 and 1 (default is 0.3)." `similarity()`: "Returns a number that indicates how similar the two arguments are. The range of the result is zero (indicating that the two strings are completely dissimilar) to one (indicating that the two strings are identical)." Our session read the threshold as 0.3. |
| Our test: a thousand typos; exact found one; trigrams almost nine in ten | measured on our model | 1,025 typos: plain 1, trigram top-1 902 (88.0 %) — above |
| Building search? Match the pieces, and typos find their way | our advice from the documented design | the docs' "suggest spellings for misspelled words in user search terms" and the index operator classes "that allow you to create an index over a text column for the purpose of very fast similarity searches" |

**Illustrative, not claims:**
- the shop shelf cards with letter badges, the search bar, the letter tiles (their text is the real trigram sets), the similarity meter (the real 0.3 threshold and 0.58 value) and the proof board (bars to scale, 1 vs 902 of 1,025);
- the "PostgreSQL · pg_trgm" tag is plain text; no PostgreSQL elephant logo is reproduced.

**Deliberately not claimed:**
- any speed figure (the docs say "very fast", and we measured nothing);
- that any named shop or app uses pg_trgm;
- that trigrams catch every typo (swaps and very short words fail more: 134/205 swaps found);
- that trigram search replaces full-text search.

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.84 | **1 Hook — frame zero (candidate A)** | A big "choclate" search bar with a red missing-letter marker, and the green-edged "chocolate" card behind it. **TYPO. / STILL FOUND.** ✓ stamps on "found" (1.55 s); the card pulses on "How?". |
| 2.84–6.66 | **2 Exact search** | Seven real shelf cards on two tiers (cheddar, chicken, chives, chocolate, chorizo, cocoa, coconut) are checked and rejected one by one with red ✕ ticks. On "nothing", the bar turns red and a "0 results" tag pops. **EXACT: 0 RESULTS** |
| 6.66–10.38 | **3 Pieces** | A "PostgreSQL · pg_trgm" tag. The search bar splits into the 9 real "choclate" trigram tiles that hop into a row; the chocolate card breaks into its 10 tiles behind. Shared pieces line up vertically. **3-LETTER PIECES** |
| 10.38–13.53 | **4 Shared** | The 7 shared tiles turn green and lift in both rows; the rest dim; a "7 of 12" tag. **7 OF 12 SHARED** |
| 13.53–15.62 | **5 Close enough** | A 0–1 similarity track with the 0.3 threshold post. It fills to 0.58, past the post, a "0.58" tag pops, and the chocolate card turns found ✓. **CLOSE ENOUGH** |
| 15.62–21.61 | **6 Proof** | A board tagged "1,025 typos · 205 products". The test's five real typos of "apples" pop in on "a thousand typos" and clear just before "Exact". A red bar "exact search · 1 found" (to scale), then a green bar "trigrams · 902 found" grows, and "88%" lands on "nine". **1 VS 902** |
| 21.61–26.60 | **7 Payoff** | The search bar types three real typos in turn (aples, apircots, choclate); each turns green and its found product card (apples, apricots, chocolate) lands with its typed label underneath. **MATCH THE PIECES** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

## Provenance and licences
New this round:
- `src/scene.mjs` (with the `HOOK_VARIANT` A/B switch);
- `src/demo/trgm_test.py` + `src/demo/out/trgm-test.json`.

Reused from english-29:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261203, an 8-scene chord list.

Licences and assets:
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper base.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.
- PostgreSQL 16 and pg_trgm (PostgreSQL Licence) came from Ubuntu's official packages, already in the container, and were used only to run the test locally.

The documentation page was only read. No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english30-01.mp4` · SHA256 `f2f18eaeb92224e6095f92005119045bdfc43cf7d9f165e7ed58074b94275472` · 4,488,162 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one dominant subject, bold silhouette, high contrast, 2–5 word hook readable at 160 px; the opening pays it off | candidate A chosen over B at 160 px in a phone grid (above). Hook 3 words, cap height ≈ 13.5 px at 160 px. Exported thumbnail byte-identical to candidate A from the final scene. ✓ on "found" at 1.55 s. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~0.96 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 1.7 LU, **−3.1 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 13 groups pass: ink x 137–858, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels, every 2nd frame up to the CTA |
| edges / right-side controls | vital labels clear of the right edge | object extents per shot: exact 81–998, pieces/shared 76–976, meter 102–977, proof 73–1010 (that is the board's empty frame; its labels end by x 839), payoff 85–994. Green labels end by x 985 and red labels by x 912. The only full-bleed object is the hook's search bar, which carries no information past x ≈ 560. |
| narration (one ASR pass on the final audio) | intelligible | 74/77 matched, WER 2.6 %. Heard "trigrams search" for "trigram search" and "real words still" for "real word still" (an m+s and d+s juncture: the same on `voice.wav` alone, so not a mix artefact; no words were dropped or added beyond that "s"). Also "TensorBlue". Low confidence: "seven" (0.58), "a" (0.57). Mean start drift 0.13 s. |
| ASR max drift | — | 1.74 s on "Follow" is a Whisper boundary in silence: voice RMS 0.00000 at 25.50–26.95 s, speech from 27.0 s; the pause before "Match" (22.60–22.95 s) is also silent |
| audio identity | ASR-checked audio = final audio | the ASR pass ran on this exact file (audio MD5 `b9be1e0a…`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (two sheets, viewed), plus `qa/transitions.png` (22 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Test plumbing.** `pg_trgm.similarity_threshold` was unknown in a fresh session until the module loaded. The script now loads it with `similarity()` in the same command, reads the last row, and asserts 0.3.
2. **Thumbnail.** Candidate A's magnifier was clipped at the left and its card was small; the bar and card were re-placed and the card enlarged.
3. **Trigram rows.** The rows first ran off both edges (x 23–1079), then reached x 1042 at the right-hand controls. Smaller tiles, aligned slots (shared pieces stacked vertically), near-equal row depth, rows centred under the x 500 headline and a wider camera put them at x 76–976.
4. **Shelf.** Seven cards in one row were small and overlapping; they are now two tiers.
5. **Captions.** "Postgres trigram search cuts / words into three-letter pieces." was too wide; it was split into two caption groups.
6. **Proof board.**
   - The header tag overlapped the red bar's label.
   - The board was empty for ~1.9 s while "a thousand typos" was spoken. It now shows the test's five real typos of "apples" (one per typo kind), which clear just before the bars.
   - The bars and labels were enlarged.
7. **Payoff.** The result cards were small and the rightmost reached x 1028; cards were re-spaced and the camera pulled back (≤ x 994).

**Known limits:**
- I can't listen here. Clarity rests on one ASR pass plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- The test uses our own 205-word catalogue and our own seeded single-edit typos. Real shop catalogues (multi-word names, brands) and real typos will score differently.
  - Swaps (134/205) and very short words fail more often: "bie" (brie) and "bedf" (beef) found nothing, and "chod" (cod) returned chorizo (0.30) instead.
  - "A thousand" is the spoken rounding of 1,025.
- "Exact search" in the video is the common contains-search (`ILIKE '%typed%'`), which is more generous than exact equality. Exact equality would have found 0.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
