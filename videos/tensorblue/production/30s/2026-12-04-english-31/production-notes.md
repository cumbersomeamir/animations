# 45 — Batch `2026-12-04-english-31` (batch31) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-04-english-31/tensorblue-30s-english31-01.mp4`, thumbnail `…/tensorblue-30s-english31-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-04-english-31/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (4 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 30 was complete:** pushed as `a6fb5f1`, its MP4 hash matches its notes (`f2f18eae…`), and the working tree was clean.
- **No batch-31 duplicate:** no `*english-31*` folder existed locally or remotely.
- **Disk:** 26 GB free. Frames stream into ffmpeg, so no frame files are written.

## Brief (user-authorised, 4 Dec 2026)
- **Topic:** "How a photo app loads a blurry preview before the full photo. Demonstrate a documented BlurHash or progressive image implementation with purposeful 3D motion."
- **Cover:** "one half-sharp photo tile, BLUR FIRST?"
- **Rule:** "Check actual delivered topic history. If repeated choose an unrelated verified subject in the established app genre."
- **Process:** two visually distinct frame-zero candidates chosen at 160 px (immediate legibility, one striking subject, bold contrast, a 2–5 word truthful hook); the opening shot pays the promise off.
- **Kept:** approved app visuals, current brand, latest feedback, the supported CTA; English VO and captions; safe upper captions; sparse type; original music.

## Topic decision (kept: not a repeat)
I checked every round file (12–44) for blur, placeholders, progressive images, DCT and base 83.
- **english-19** (`32-…`, 17 Nov) is the nearest: *why a video turns blurry for a moment instead of freezing* (adaptive bitrate streaming; a phone and a buffer tower; **BLURRY, NOT FROZEN.**). It is about video quality switching during playback, not image placeholders.
- **round-02** (`15-…`) covered a photo going blurry when you *zoom* (raster vs vector). **english-11** (`24-…`) covered a messaging app *re-compressing* a photo.
- No episode covers image-loading placeholders, BlurHash, DCT components or base-83 strings. "placeholder" appears only in english-08, for placeholder *files* in a backup demo.
- **So the proposed topic and cover were kept.** To stay clear of english-19 I avoided its phone/buffer-tower visuals and its "the app chose blurry" framing. Here the blur is a 28-character code that arrives with the post.
- **Builder payoff:** *send the blur with the post; the photo comes later.*

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** a feed photo whose left half is still its BlurHash placeholder and whose right half is the loaded photo. The blur half is the **real decode** of the photo's real hash (official `blurhash` decoder).
- **Candidate A ("half-sharp tile"):** one big tilted 3D photo tile (our lake photo) with a bright seam down the middle: blur on the left, sharp photo on the right. Hook **BLUR** (blue) / **FIRST?** (white).
- **Candidate B ("feed of three"):** three flat posts side by side (city sharp, lake half-loaded, beach still blur), with the same hook.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last five delivered thumbnails (english-30 … english-26), as a phone feed would show them.
  - **A wins:** one striking subject with a bold silhouette, a seam that reads as "half loaded" at a glance, and hard white/blue-on-navy contrast.
  - B's three small cards turn into mush at 160 px; nothing in them reads as "blur first".
  - Hook: "BLUR" spans y 502–641 (cap ≈ 139 px) and x 265–740; "FIRST?" spans x 184–816. At 160 px wide the cap height is ≈ 20 px, readable in the grid. The tile spans x 216–895, y 882–1710.
  - Only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail: the same half-sharp tile.
  - 0.25–0.72 s: the seam rewinds to all blur (a "rewind" sound): the blur is what arrives first.
  - 0.86–1.56 s, on "before the photo": the photo sweeps in over the blur.
  - On "How?" (1.90 s) the tile pulses.
- The exported thumbnail is verified byte-identical to candidate A rendered from the final scene.

## The test (`src/demo/blurhash_test.mjs`; official npm `blurhash` 2.0.5)
- **What it is:** the official BlurHash TypeScript implementation (npm `blurhash` 2.0.5; repository woltapp/blurhash, `TypeScript/`; MIT) run on our own procedural photos (`src/demo/photos.mjs`: lake, city, beach; 1080 × 1350; seeded; no stock or third-party images).
- **Steps, following the README's advice:**
  - The photo as a feed would serve it: JPEG, quality 85 (@napi-rs/canvas), giving its real byte size.
  - BlurHash: encode a 108 × 135 thumbnail ("scale your images down before running BlurHash") with 4 × 3 components ("We usually go with 4 by 3").
  - Decode at 32 × 40 ("We usually decode placeholders that are 32 or even 20 pixels wide").
  - `src/demo/bh.mjs` is our own reading of Algorithm.md, used to show each colour wave separately. The test asserts that its decode equals the official decoder **pixel for pixel** (max difference 0) for all three photos and for Mastodon's documented example. So the waves on screen are the real components of the real hash.
  - It also parses Algorithm.md's documented example `LlMF%n00%#MwS|WCWEM{R*bbWBbH` as 4 × 3 (28 characters).

| photo | BlurHash (4 × 3) | length | JPEG q85 | ratio | average colour |
|---|---|---|---|---|---|
| **lake** (the one followed) | `L6EKHM5T0f^g}dbJspad01-U^QNL` | **28** chars = 28 bytes | **218,484 bytes** | 7,803 × | #7C4567 |
| city | `L34U~r-;t7IV-?-;ozMxM]xwj^Rh` | 28 | 252,892 | 9,032 × | #262845 |
| beach | `LlK_qLIrShxZ1UM}ayoerqaf$iWV` | 28 | 165,095 | 5,896 × | #B6C2CB |

- **The lake hash, part by part (Algorithm.md):**
  - `L` = 4 × 3 components;
  - `6` = maximum AC value;
  - `EKHM` = the average colour #7C4567;
  - then 11 AC pairs: `5T 0f ^g }d bJ sp ad 01 -U ^Q NL`.
- **Mastodon's documented example** (MediaAttachment, "Image" example): `UFBWY:8_0Jxv4mx]t8t64.%M-:IUWGWAt6M}` is valid. It is 36 characters (4 × 4 components) with average colour #636165. It was decoded with the official decoder at 32 × 24 (the example's small preview is 461 × 346), and our decode equals it.
- **Reproducible:** re-running the test into a fresh folder gives a byte-identical `blurhash-test.json` and `lake.jpg`.
- `scene.mjs` reads every hash, byte count and component from `demo/out/blurhash-test.json` and stops if they change. It asserts the lake hash has 28 characters and 28 bytes, 4 × 3 components, a JPEG between 200,000 and 300,000 bytes ("over two hundred kilobytes") and the Mastodon hash.

## Final script (as spoken; 80 words incl. CTA, 25.68 s of speech; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.30 | The blur showed up before the photo. How? |
| L2 | 2.60–5.34 | The post came with a tiny code, called a BlurHash. |
| L3 | 5.59–7.75 | It shrinks the photo to a few colour waves. |
| L4 | 8.00–9.76 | Just twenty-eight characters of text. |
| L5 | 10.01–13.09 | The app paints the blur first, then fades the photo in. |
| L6 | 13.39–18.15 | Our test: the photo, over two hundred kilobytes. Its blur, twenty-eight bytes. |
| L7 | 18.45–21.23 | Mastodon's API includes one for images. |
| L8 | 21.53–22.38 | Building a feed? |
| L8B | 22.78–25.59 | Send the blur with the post. The photo comes later. |
| L9 | 27.00–29.54 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- "Wolt" was dropped from the narration: in a line test base.en heard "Wolt's" as "Walt's". The name stays on screen as the tag "BlurHash · by Wolt".
- "two hundred kilobytes" became "over two hundred kilobytes": the real size is 218,484 bytes. The headline shows the exact "28 B VS 218 KB" (decimal kB, computed from the test).
- "Building a feed?" is its own line, with a 0.4 s pause after it.
- Proof by 18.15 s and payoff by 25.59 s, inside the 21 s / 27 s marks.

## Source → claim map (read 2026-12-04; raw files, quotes verbatim)
Primary sources:
- **woltapp/blurhash README**: https://github.com/woltapp/blurhash (raw `Readme.md`)
- **woltapp/blurhash Algorithm.md**: https://github.com/woltapp/blurhash/blob/master/Algorithm.md
- **woltapp/blurhash License.md** (MIT, "Copyright (c) 2018 Wolt Enterprises"; `License.txt` returns 404)
- **Mastodon documentation, MediaAttachment entity**: https://docs.joinmastodon.org/entities/MediaAttachment/
- **npm registry**: `npm view blurhash` gives 2.0.5, repository woltapp/blurhash `TypeScript/`, MIT, maintainers include woltian.

| claim | kind | source and what it says |
|---|---|---|
| The blur showed up before the photo | documented | README: "Your client then takes the string, and decodes it into an image that it shows while the real image is loading over the network." Users list: Wolt — "BlurHashes are used in the mobile clients on iOS and Android, as well as on the web, as placeholders during image loading"; Signal — "uses Blurhashes as placeholders before photo & video messages are downloaded in chat conversations"; Mastodon — "uses BlurHashes both as loading placeholders, as well as for hiding media marked as sensitive". |
| The post came with a tiny code, called a BlurHash | documented | README: "BlurHash takes an image, and gives you a short string (only 20-30 characters!) that represents the placeholder for this image. You do this on the backend of your service, and store the string along with the image. When you send data to your client, you send both the URL to the image, and the BlurHash string." |
| It shrinks the photo to a few colour waves | documented | Algorithm.md: "BlurHash applies a simple DCT transform to the image data, keeping only the first few components, and then encodes these components using a base 83 encoding". "The DC component, which represents the average colour of the image, is stored exactly as an sRGB value". README: "scale your images down before running BlurHash on them". The "waves" are the cosine components: "you loop over the DCT components and calculate a weighted sum of cosine functions". |
| 12 colour waves (headline) | documented + measured | README: "We usually go with 4 by 3, which seems to strike a nice balance." 4 × 3 = 12 components (1 average + 11 AC); our hash's size digit `L` decodes to 4 × 3. |
| Just twenty-eight characters of text | documented + measured | Algorithm.md: 1 size digit + 1 max-AC digit + 4 average-colour digits + "2 digits each, `nx * ny - 1` components" = 4 + 2 × 12 = 28. Our hash is 28 characters; the README says "only 20-30 characters". |
| The app paints the blur first, then fades the photo in | documented (blur first) + illustrative (fade) | README quote above ("shows while the real image is loading"). The cross-fade is our animation choice, not a documented requirement. |
| Our test: the photo, over two hundred kilobytes. Its blur, twenty-eight bytes | measured on our photo | lake.jpg at JPEG quality 85 = 218,484 bytes; its BlurHash = 28 ASCII characters = 28 bytes (above). |
| Mastodon's API includes one for images | documented | MediaAttachment attribute `blurhash`: "Description: A hash computed by the BlurHash algorithm, for generating colorful preview thumbnails when media has not been downloaded yet. Type: nullable String (Blurhash). Version history: 2.8.1 - added". Its "Image" example has `"type": "image"`, `"url": "https://files.mastodon.social/media_attachments/files/022/345/792/original/57859aede991da25.jpeg"` and `"blurhash": "UFBWY:8_0Jxv4mx]t8t64.%M-:IUWGWAt6M}"`. |
| Building a feed? Send the blur with the post. The photo comes later | our advice from the documented design | README: "store the string along with the image… send both the URL to the image, and the BlurHash string". |

**Illustrative, not claims:**
- the post cards with "lake.jpg" headers;
- the JSON slip (our own payload shape, holding the real hash);
- the receipt printer (its hex rows are the real first 512 bytes of our lake.jpg);
- the 28-byte ticket;
- the payoff feed of our three photos.
- The API slip shows three real fields from Mastodon's example; the URL is shortened to "…/57859aede991da25.jpeg". The image under it is that example hash decoded by the official decoder, captioned "its documented example, decoded". It is **not** the real photo.
- No Wolt, Mastodon or other logo is reproduced; names appear as plain-text tags.

**Deliberately not claimed:**
- any speed or load-time figure, or that BlurHash makes an app faster;
- that the blur looks like the photo in detail;
- that every Mastodon attachment has a blurhash (the field is nullable);
- that any particular app cross-fades;
- that our JPEG size is typical: it depends on the photo, size and encoder (quality 85 here).

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.48 | **1 Hook — frame zero (candidate A)** | A half-sharp 3D lake tile with a glowing seam. **BLUR / FIRST?** The seam rewinds to all blur, then the photo sweeps in on "before the photo"; the tile pulses on "How?". |
| 2.48–5.47 | **2 A tiny code** | A post card "lake.jpg" showing its blur. A JSON slip slides out under it (`"image": "lake.jpg"`, `"blurhash": "L6EKHM5T0f^g}dbJspad01-U^QNL"`), and the hash line highlights on "BlurHash". The tag "BlurHash · by Wolt" pops. **A TINY CODE** |
| 5.47–7.88 | **3 Colour waves** | The sharp photo shrinks away on "shrinks". Its 12 real components fly out into a 4 × 3 grid: the average colour first, then each cosine wave (shown with ×4.5 gain so the pattern is visible). **12 COLOUR WAVES** |
| 7.88–9.89 | **4 28 characters** | Each wave tile flips and turns into its real characters (`L6` header, `EKHM` average colour in blue, then 11 pairs). They line up in two rows of 14, and a "28 characters" tag lands. **28 CHARACTERS** |
| 9.89–13.27 | **5 Blur, then photo** | The hash strip drops into an empty post. On "paints" the blur builds up wave by wave (real partial sums), then on "fades" the photo fades in over it and a green ✓ lands. **BLUR, THEN PHOTO** |
| 13.27–18.33 | **6 Proof** | A receipt printer prints the real bytes of lake.jpg as a long hex receipt, tagged "lake.jpg · 218,484 bytes". On "Its blur" a tiny green-edged ticket with the 28-character hash and a "28 bytes" tag appear beside it. **28 B VS 218 KB** |
| 18.33–21.41 | **7 In the API** | A "Mastodon API · MediaAttachment" tag over a slip with `type`, `url` and `blurhash` from the docs' example; the blurhash line highlights on "API". On "images" the example hash decodes into a blur tile, labelled "its documented example, decoded". **IN THE API** |
| 21.41–26.60 | **8 Payoff** | A feed of three posts arrives, each showing only its blur. On "photo" the photos fade in one by one (lake, city, beach), and each card edge turns green. **BLUR FIRST** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

## Provenance and licences
New this round:
- `src/scene.mjs` (with the `HOOK_VARIANT` A/B switch);
- `src/demo/photos.mjs`, `src/demo/bh.mjs`, `src/demo/blurhash_test.mjs`;
- `src/demo/out/blurhash-test.json`, `src/demo/out/lake.jpg`.

Reused from english-30:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261204, a 9-scene chord list.

Licences and assets:
- `blurhash` 2.0.5 from npm, pinned exactly in `package.json`/`package-lock.json` (MIT, Copyright (c) 2018 Wolt Enterprises).
- Photos: our own procedural drawings (seeded), no stock or third-party images.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en (revision `3d3d5de…`) and, as a second QA pass, small.en (`d1d751a…`), MIT.
- Music and SFX: original, synthesized by `mix.py`.

The documentation pages were only read. No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english31-01.mp4` · SHA256 `1cd7b49656b83747c87c66232089bdb2c38dcfce465bbfe07497dd3997611994` · 7,018,568 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one striking subject, bold contrast, 2–5 word truthful hook readable at 160 px; the opening pays it off | candidate A chosen over B at 160 px in a phone grid (above). Hook 2 words, cap height ≈ 20 px at 160 px. Exported thumbnail 1080 × 1920, byte-identical to candidate A from the final scene (SHA256 `0a71c07b…`). Blur first at 0.25–0.72 s, photo by 1.56 s. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.67 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 2.0 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 14 groups pass: ink x 138–859, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels, every 2nd frame up to the CTA |
| edges / right-side controls | vital labels clear of the right edge | object extents per shot: hook 216–895, code 102–932 (the slip's card edge; the hash ends by x ≈ 905), waves 150–864, characters 95–914, paint 209–836, proof 77–921 (green "28 bytes" / ticket end by x 921), API 53–935 (the card edge; the hash line ends by x ≈ 892), payoff 82–997 (the beach card's photo; its "beach.jpg" label ends by x ≈ 800). |
| narration (ASR on the final audio) | intelligible | **base.en:** 73/80 matched, WER 13.4 %. Every difference is spelling or number style, or the duplicate below: "blur hash" for BlurHash, "color", "28" ×2, "200", "It's blur" (homophone of "Its"), "TensorBlue". Low confidence: "called" (0.52) and the duplicate "later." (0.048). Mean start drift 0.10 s. **small.en** (second pass, `qa/asr-small-en.json`): the same normalisations, no duplicate "later", but it dropped the weak "a" in "to a few colour waves" (base.en heard it). No word is missed by both models. |
| the duplicate "later." | not in the audio | base.en adds a second "later." (p 0.048) at 25.24–25.44 s, *inside* the real word, which ends at 25.54 s (two syllables in the envelope: 25.12–25.27 and 25.30–25.51). The voice track is digitally silent at 25.59–26.99 s (RMS 0.00000). With the same audio and the same 1.37 s gap decoded on its own, base.en hears one "later." (p 1.00), and small.en hears one on the whole file. It is a decoding-context artefact, not a TTS repeat. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file (audio MD5 `6aa7be1b…`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (four sheets, viewed), plus `qa/transitions.png` (25 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Decoder rounding.** Our first decode used `Math.round(x + 0.5)`; the reference uses `Math.trunc(x + 0.5)`. Fixed, so our decode matches the official decoder exactly (asserted).
2. **The lake photo.** The first mountain looked like a bulb; it is now a fractal ridge with haze.
3. **Narration.** "Wolt's" was heard as "Walt's", so the name moved to an on-screen tag. "Two hundred kilobytes" became "over two hundred kilobytes" (218,484), with an assert on the range.
4. **Layout passes:**
   - The hook tile overlapped the headline; it was lowered.
   - The slip text was too small; the value now sits on its own line in larger type.
   - The colour waves were too faint; they are shown with ×4.5 gain.
   - The 28 characters first ran edge to edge; they are now two rows of 14.
   - Tags overlapped; their entries were delayed.
   - The paint post and the proof were enlarged.
   - The API slip text was too small.
   - The payoff was too wide; it was re-spaced.
5. **Test script.** It created its output folder only after writing `lake.jpg`, so a fresh output path failed; the folder is now created first.
6. **Right-side controls.** In the first full export the proof ticket and the API hash line ended near x 957–961, and the code slip and character rows near x 930–950. The proof, API, code, waves and characters cameras were moved so each composition centres near x 500 (the headline's centre). The API slip was narrowed from 3.0 to 2.8 units. A texture overflow on "Mastodon API · MediaAttachment" was fixed with a wider label.

**Known limits:**
- I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- The test uses our own procedural photos. Real photos, sizes and encoders give different JPEG sizes. The 28-character hash length is fixed by the 4 × 3 setting, not by the photo.
- The on-screen waves are shown with gain so their pattern is visible; the true AC amplitudes are small (max AC 0.042 for the lake). The blur itself is decoded without gain.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
