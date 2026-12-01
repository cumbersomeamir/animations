# 42 — Batch `2026-12-01-english-28` (batch28) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-01-english-28/tensorblue-30s-english28-01.mp4`, thumbnail `…/tensorblue-30s-english28-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-01-english-28/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (1 Dec):**
- **No prior render was running:** no `render.mjs`, ffmpeg, TTS or mix process existed.
- **Batch 27 was complete:** pushed as `1be9d16`, its MP4 hash matches its notes (`5098e702…`), and the working tree was clean.
- **No batch-28 duplicate:** no `*english-28*` folder existed locally or remotely.
- **Disk:** 26 GB free. Frames stream into ffmpeg, so no frame files are written.

## Brief (user-authorised, 1 Dec 2026)
- **Proposed topic:** "Why a grocery app can keep working on a weak connection using a local cache", with a grounded stale-while-revalidate example and a 3D data flow.
- **Rule:** "Check actual past topics and use a substantially different verified topic in the same app genre if repeated."
- **Kept:**
  - the approved visual format and latest branding/feedback;
  - a truthful striking first frame and an immediate hook;
  - one tangible mechanism, sparse large text;
  - upper safe-zone captions, English narration, original music, a brief CTA.

## Topic decision (why the proposal was replaced)
- **Overlaps two delivered episodes:**
  - **round 01** (`12-production-30s-01.md`, CDN edge caches): its storyboard is literally "stale copy, then refresh, with timestamps", with "expiry → re-check with origin; stale copy until then". That is the stale-while-revalidate mechanism.
  - **english-12** (`25-production-30s-english12-01.md`, "why an app can keep working after you lose the internet"): a local copy that keeps the app usable on a bad or absent connection.
- A grocery app on a weak connection is these two combined, so it is a repeat, not a new question.
- **Chosen instead:** *How can a database say "not stored" without opening a single file?*
  - The **Bloom filter**, as used by Google's **Bigtable** (OSDI 2006 paper) and documented by Apache Cassandra.
  - It fits the genre on two counts: an explained research paper (Bigtable; Bloom 1970) and something cool an app did.
  - A concrete builder rule follows: **ask a tiny filter before the slow lookup**.
- **New to the channel:** no episode covers Bloom filters, membership tests or probabilistic data structures.
  - Batch23 (k-anonymity) used hashing to keep a password private by sending a hash prefix.
  - This one uses several hashes to set and test bits locally, and its answer is "definitely not" or "maybe".
  - Different question, setting (disk cabinet + bit array) and mechanism.
- **Different from batch27** (backoff + jitter):
  - question: skip slow lookups, not survive a retry storm;
  - setting: a disk cabinet, bit array and key cards, not a crowd of phones and stepping stones;
  - mechanism: a probabilistic membership test, not randomized waits.

## Branding
Unchanged since the 27 Nov re-check of tensorblue.com:
- `#030610`, `#3B82F6`, `#D8E3F5` and `#B7C7DF`;
- site tokens red-500 `#FB2C36` ("definitely not" / red 0 bits / ✕), amber-400 `#FFB900` ("maybe", files-opened = 1) and green-400 `#05DF72` (found, "no" counts, files-opened = 0);
- the accepted logo, wordmark and end card.

## The test (`src/demo/bloom_test.py`; Python 3 stdlib)
- **What it is:** our own Bloom filter, not Bigtable's or Cassandra's code.
  - m bits start at 0; each stored key sets k bits at positions SHA-256("i:key") mod m.
  - A lookup is "definitely not stored" if any of its bits is 0, and "maybe" if all are 1.
- **Part A, the video's model (m = 20, k = 3):**
  - stored `ana` → bits 10, 12, 2; `ben` → 9, 19, 3; `cy` → 4, 10, 1 (bit 10 is shared with ana). 8 of 20 bits end up on.
  - Query `dev` → bits 8, 16, 3, and **8 and 16 are 0 → definitely not stored**.
  - Query `ana` → all on → **maybe** (and it is stored).
  - The hook's second name `fay` → bits 13, 0, 4; bits 13 and 0 are off → a true "no".
  - In this tiny model `sam` would be a false "maybe" (10, 19, 1 all on), so it is deliberately not used as a "no" (it was in the first draft and was removed).
  - `scene.mjs` recomputes the SHA-256 positions in Node, checks they match the Python test, and throws if a hook name would be a "maybe".
- **Part B, measured:**
  - 1,000 stored keys (`user:00000`…`user:00999`) in **m = 9,600 bits = 1,200 bytes**, k = 7.
  - All 1,000 stored keys answered "maybe", **0 missed**.
  - **10,000 keys that were never stored** (`user:50000`…`user:59999`): **9,909 "definitely not"**, never reaching the disk; **91 false "maybe"** (0.91 %).
  - The textbook estimate (1 − e^(−kn/m))^k is 1.0 %.

## Final script (as spoken; 86 words incl. CTA, 29.55 s; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.01 | The database said no without opening a file. How? |
| L2 | 3.31–5.42 | Google's Bigtable used a Bloom filter. |
| L3 | 5.72–7.43 | It's a short row of bits in memory. |
| L4 | 7.68–10.35 | Saving a key hashes it, and flips a few bits on. |
| L5 | 10.60–13.84 | To check a key: any of its bits off? Definitely not stored. |
| L6 | 14.14–16.48 | All on? Only maybe, so it checks the disk. |
| L7 | 16.79–22.05 | Our test: ten thousand missing keys; 9,909 skipped the disk. |
| L8 | 22.40–23.25 | Building search? |
| L8B | 23.65–25.68 | Ask a tiny filter before the slow disk. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Pronunciation:**
- "Bigtable" is not in the misaki lexicon (❓), so it is overridden as `[Bigtable](/bˈɪɡtˌAbᵊl/)`, "big-table". ASR heard "Bigtable" / "big table".
- 9,909 is spoken via the `tts` field.
- `[Tensorblue](/tˈɛnsəɹblˌu/)` is the accepted override.

**Edits:**
- **Length:** the first draft ran 27.5 s of speech with a 3.6 s hook; L1, L5 and L7 were shortened.
- **"Lookup":** L8B first ended "…before the slow lookup". On the mixed audio, ASR heard "lookup. up." twice (p 0.36–0.38), even after a sound effect on the word's tail was moved off it. On the voice alone the word was clean. Misaki gives "lookup" a secondary stress on "up", which draws it out. The line became "…before the slow disk." It is equally true, matches the DISK prop, and the phantom word is gone.

## Source → claim map (read 2026-12-01; raw files, quotes verbatim)
| claim | kind | source and what it says |
|---|---|---|
| The database said no without opening a file | documented behaviour + illustrative scene | **Chang, Dean, Ghemawat et al., "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006 (Google)** https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf: "Our use of Bloom filters also implies that most lookups for non-existent rows or columns do not need to touch disk." |
| Google's Bigtable used a Bloom filter | documented | same: "We reduce the number of accesses by allowing clients to specify that Bloom filters [7] should be created for SSTables in a particular locality group. A Bloom filter allows us to ask whether an SSTable might contain any data for a specified row/column pair." The paper says Bigtable "is used by more than sixty Google products and projects, including Google Analytics, Google Finance, Orkut, Personalized Search, Writely, and Google Earth." |
| It's a short row of bits in memory | documented | **NIST Dictionary of Algorithms and Data Structures, "Bloom filter"** https://xlinux.nist.gov/dads/HTML/bloomFilter.html: "A data structure with a probabilistic algorithm to quickly test membership in a large set using multiple hash functions into a single array of bits." Bigtable: "a small amount of tablet server memory used for storing Bloom filters drastically reduces the number of disk seeks required for read operations." |
| Saving a key hashes it, and flips a few bits on | documented definition + our test | NIST (above: "multiple hash functions into a single array of bits"); original: **B. H. Bloom, "Space/time trade-offs in hash coding with allowable errors", CACM 13(7):422–426, 1970** (Bigtable's reference [7]; the ACM page returned 403, so it is cited, not quoted) |
| Any bit off? Definitely not stored. All on? Only maybe, so it checks the disk | documented | **Apache Cassandra docs, "Bloom Filters"** https://cassandra.apache.org/doc/latest/cassandra/managing/operating/bloom_filters.html: "Bloom filters are a probabilistic data structure that allows Cassandra to determine one of two possible states: The data definitely does not exist in the given file, or The data probably exists in the given file." Also: "To avoid checking every SSTable data file for the partition being requested, Cassandra employs a data structure known as a bloom filter." |
| Our test: 10,000 missing keys; 9,909 skipped the disk | measured on our model | Part B above |
| Building search? Ask a tiny filter before the slow disk | our advice, from the documented use | Bigtable / Cassandra (above) |

**Illustrative, not claims:**
- the DISK cabinet with its "files opened" counter, the key cards (`ana`, `ben`, `cy`, `dev`, `fay`), the hash chips, the 20-bit array (wrapped into two rows of 10 for legibility), the 10 × 10 proof grid (each square = 100 lookups), and the generic search bar and FILTER block;
- no Google or Cassandra logo or UI is reproduced.

**Deliberately not claimed:**
- that Bigtable uses Bloom filters for every table (the paper says clients can enable them per locality group);
- that a "maybe" always means stored (false "maybe"s exist; our test had 91 in 10,000);
- any Bigtable speed figure;
- that any specific search app uses this.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.19 | **1 Hook — frame zero** | A DISK cabinet with a lit counter "files opened **0**" (green). A query card **dev?** has just bounced off it with a red ✕; a second query, **fay?**, arrives and is rejected the same way, and the counter never moves. **NOT STORED. / DISK UNTOUCHED.** |
| 3.19–5.60 | **2 Bloom filter** | The camera cranes up; on "Bloom" a stepped tray of 20 bit tiles (all 0) rises in front of the cabinet, labelled MEMORY. **BLOOM FILTER** |
| 5.60–7.56 | **3 A row of bits** | The cabinet leaves the shot. A low side view of the 20-bit array; a ripple of 0 tiles passes along it on "bits"; a "20 bits" tag pops. **A ROW OF BITS** |
| 7.56–10.48 | **4 Save** | Key cards `ana`, `ben`, `cy` drop in one by one. Each splits into three hash chips that land on their real bit positions, and the tiles flip to blue **1**s (`cy` lands on bit 10, already on). Each card then flies into the cabinet (the record goes to disk). **SAVE: FLIP 3 BITS** |
| 10.48–14.02 | **5 Any 0 = no** | Query `dev?`: its chips land on bits 8, 16 and 3. On "off", tiles 8 and 16 flash **red 0**; a red ✕ stamps the card and the cabinet stays shut (counter 0). **ANY 0 = NO** |
| 14.02–16.67 | **6 All 1 = maybe** | Query `ana?`: all three bits are on and the card turns amber, **maybe**. On "checks the disk" it flies to the cabinet, the drawer slides out, the counter ticks to **1** (amber), and a green "ana found" and ✓ appear. **ALL 1 = MAYBE** |
| 16.67–22.28 | **7 Proof** | A board: "1,000 keys · 1,200 B". On "ten thousand", a 10 × 10 grid ("each square = 100 lookups"). On "nine thousand nine hundred and nine", the squares sweep green and a counter rolls to **9,909 no**; the last square stays amber and **91 maybe** pops. **9,909 SKIPPED DISK** |
| 22.28–26.60 | **8 Payoff** | A generic search bar fires queries into a small FILTER block. Four are stopped with a red ✕; one amber query passes on to the DISK, the drawer opens and the counter shows 1. **FILTER FIRST** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Thumbnail** (`tensorblue-30s-english28-01-thumbnail.png`): frame zero (without the caption) plus the logo and wordmark. **NOT STORED. DISK UNTOUCHED.** (4 words).

## Provenance and licences
New this round:
- `src/scene.mjs`;
- `src/demo/bloom_test.py` + `src/demo/out/bloom-test.json`;
- dev helper `src/left-extent.mjs` (the leftmost/rightmost object pixel per time).

Reused from english-27:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261201, a 9-scene chord list.

Licences and assets:
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper base.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english28-01.mp4` · SHA256 `b6c79246251ef25fd938d11675104b8c71600e03340958c43a07adc329fe6471` · 4,952,674 bytes.

| gate | target | result |
|---|---|---|
| frame zero | composed subject + 2–5 words, no fade/logo intro | DISK cabinet with "files opened 0" + the `dev?` card with a red ✕ + "NOT STORED. DISK UNTOUCHED."; narration from 0.10 s, a sound at 0.00 s |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.12 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.2 LUFS**, LRA 2.4 LU, **−3.1 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 13 groups pass: ink x 153–844, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels in 396 sampled frames |
| edges / right-side controls | content inside the frame; vital labels clear of the right edge | objects within x 40–936 in every shot (`left-extent.mjs`); the proof board's frame reaches x 1022, but its tags end ≤ 880. Red / amber / green labels end ≤ x 901 (`color-extent.mjs`). Cards enter from off-screen left on purpose. |
| narration (one ASR pass on the final audio) | intelligible | Every scripted word heard. 77/86 matched, WER 4.9 %: "big table" (two words), "10,000"/"9,909" as numerals, "TensorBlue". Low confidence: "big" (0.55), "bloom" (0.50). Mean start drift 0.12 s. |
| ASR max drift | — | 1.56 s on "Follow" (p 0.07) is a Whisper boundary in silence: voice RMS 0.0000 at 25.68–26.95 s, speech from 27.0 s; the pause before "Ask" (23.25–23.65 s) is also silent |
| audio identity | ASR-checked audio = final audio | the ASR pass ran on this exact file (audio MD5 `f07259b4…`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file, plus `qa/transitions.png` (25 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Hook name.** The first draft's second hook query, `sam`, would be a false "maybe" in our 20-bit model, so showing it rejected was untrue. It became `fay`, and the scene now asserts every hook name is a true "no".
2. **Text overflow.** Board tags ("1,000 keys · 1,200 B", "9,909 no") overflowed; the texture guard threw and they were resized.
3. **Bit array legibility.**
   - At first, a single 20-bit diagonal row was cut off at the left and had 45 px tiles. It is now wrapped into two stepped rows of 10 (bits 0–9 in front, 10–19 behind and raised), roughly doubling the tile size.
   - Cameras were centred on the full array with a 50° lens for the array shots.
   - The hash chips were enlarged and outlined.
4. **One idea per shot.** The cabinet blocked the bit array and ran into the headline in the "row of bits" shot; that shot is now the array alone.
5. **Edges.** The array's last column reached x 1071 (the right-side controls zone), and the search bar was clipped at the left; the composition was pulled back and shifted.
6. **Phantom word.** "lookup" → "disk" (see Edits). The drawer sound was also moved off the end of the last word.

**Known limits:**
- I can't listen here. Clarity rests on one ASR pass plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- Our test is our own Bloom filter with our own m, k and key names; it does not measure Bigtable or Cassandra.
- Bloom's 1970 paper is cited from the Bigtable paper's reference list and NIST; its ACM page was not accessible.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
