# 48 — Batch `2026-12-09-english-34` (batch34) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-09-english-34/tensorblue-30s-english34-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english34-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-09-english-34/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (9–10 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 33 was complete:** pushed as `f4699c1`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue`.
- **No batch-34 duplicate:** no `*english-34*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 9 Dec 2026)
- **Proposed topic:** "How a photo gallery recycles offscreen cells."
- **Rules:** "Check branch history for repeats and retain the approved app-specific format and feedback."
- **Thumbnail:** "Compare two truthful thumbnails at 160px and use the winner as frame zero."
- **Kept:** a striking hook, visual proof, payoff, a short accurate app CTA; English narration and upper captions; original or licensed music; purposeful 3D; exact live Tensorblue branding.

## Topic decision (replaced: the proposal repeats a delivered episode)
- **Cell recycling is already delivered.** english-14 (`27-production-30s-english14-01.md`, 14 Nov) covered "how a feed can scroll 10,000 posts while the app only keeps a handful of rows":
  - view recycling and list virtualisation (Android RecyclerView, Jetpack Compose lazy lists, iOS cell reuse);
  - "A row that leaves the top isn't destroyed. It's reused for the next post.";
  - a measured demo where 14 rows served 10,000 posts.
- **Declined once already.** List virtualisation was declined as a repeat of english-14 in english-30 (`44-…`).
- **What a photo gallery changes:** it uses the same cells, so it is not a different topic. The format rule applies: "If the proposed topic was covered, choose a genuinely different topic in the same genre using the same story criteria."
- **Replacement (same genre: app development; the same photo-app setting):** *why a photo that is upright in your gallery can turn sideways after upload.*
  - An iPhone stores a portrait photo's pixels in the camera sensor's landscape layout and adds an Orientation tag ("turn 90° clockwise").
  - Software that reads the tag shows the photo upright; software that loses or ignores the tag shows it sideways.
  - **Builder payoff:** rotate the pixels first, then remove the tag (Pillow's `ImageOps.exif_transpose`).
- **New to the channel:** no earlier round file mentions EXIF, image orientation or sideways photos (searched all of `context/`; the only "sideways" is a layout note in english-20).

## Branding check (10 Dec, tensorblue.com)
- Homepage HTTP 200. The same three Next.js stylesheets as in batch 33 were fetched (`0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`).
- **Core palette present and unchanged:**

| colour | role | uses |
|---|---|---|
| `#030610` | background | 3 in the CSS |
| `#3B82F6` | electric blue | 25 |
| `#FFFFFF` | white | 54 |
| `#D8E3F5` | pale blue | 1 |
| `#B7C7DF` | blue-gray | 2 |
| `#0A6CFF` | logo blue | 2 in the CSS, 2 in the HTML |

- **Site tokens still defined:** red-500 (18 uses), green-400 (7), blue-500 (45), cyan-400 (19), amber-400 (8).
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43…`).
- **Colours used this round:** the core palette, plus:
  - amber-400 `#FFB900`: the Orientation tag, the lighthouse lamp, "SAVED SIDEWAYS" and "THEN DROP THE TAG";
  - red-500 `#FB2C36`: "SIDEWAYS?", "NO TAG = SIDEWAYS", "TAG STRIPPED" and the ✗ badges;
  - green-400 `#05DF72`: "GALLERY READS IT", "PILLOW DOES BOTH" and the ✓ badges.
- The lighthouse photo itself uses only these colours and their mixes.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** the same photo shows upright in a gallery and sideways once uploaded.
- **Candidate A ("one card"):**
  - Hook **UPLOADED.** (white) / **SIDEWAYS?** (red-500).
  - One large "Uploaded" screen in 3D with a red edge and a red ✗. The lighthouse inside lies on its side.
- **Candidate B ("two cards"):**
  - Hook **SAME PHOTO.** / **SIDEWAYS?**.
  - A "Gallery" screen (upright, ✓) and a smaller "Uploaded" screen (sideways, ✗), side by side.
- **Comparison:** both were rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-33 … english-30), as a phone feed would show them.
- **A wins:**
  - one strong focal point;
  - immediate tension, because the photo is visibly on its side under the word "SIDEWAYS?".
- **Why B lost:** at 160 px the two smaller cards split the eye, their labels are illegible, and "same photo" needs a second look.
- **Output:** only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark, and the first spoken word is "Sideways".
  - On "Upright" (1.55 s) the Uploaded card slides right and a Gallery card slides in behind it, showing the same photo upright. Its green ✓ pops on "gallery" (2.10 s).
  - The sideways card wobbles on "Why?" (2.74 s).
- **Exported thumbnail:** verified byte-identical to candidate A rendered from the final scene (`cmp`, SHA256 `5bb5d853…`). Candidate A and B were also unchanged between the comparison and the final code (`cmp`).

## The test (`src/demo/`; our own code, three steps)
1. **Make the file** (`orient_make.mjs`; Node v22.23.5 + `@napi-rs/canvas` 1.1.0, JPEG quality 92).
   - Draws our upright lighthouse at 600 × 800.
   - Stores its pixels turned 90° counter-clockwise (800 × 600), the layout Apple documents for a portrait capture.
   - Writes `tagged.jpg` with our own Exif APP1 segment: big-endian TIFF, IFD0 with one entry, Orientation (tag 274, `0x0112`) SHORT = **6**.
   - `stripped.jpg` is the same file with that segment removed ("metadata stripped").
2. **Read and fix with Pillow** (`orient_pillow.py`; Pillow 12.0.0 from PyPI).
   - Reads both files back.
   - Applies `ImageOps.exif_transpose` to the tagged file and saves `fixed.jpg`.
3. **Show in a browser** (`orient_browser.mjs`; the pre-installed Playwright Chromium 157.0.8103.78, headless, default CSS).
   - Lays out the three files with plain `<img>`; the computed `image-orientation` is `from-image`.
   - Records each laid-out size and screenshots each image.
   - Finds the amber lamp (the only amber in the picture) to tell which side is up.

**Results** (`demo/out/make.json`, `pillow.json`, `browser.json`):

| file | bytes | Pillow: size / Orientation | Chromium: laid out | lamp | upright? |
|---|---|---|---|---|---|
| `tagged.jpg` | 14,252 | 800×600 / **6** | 600×800 | top (0.499, 0.22) | **yes** |
| `stripped.jpg` | 14,216 (−36: only the APP1 segment) | 800×600 / none | 800×600 | **left** (0.22, 0.499) | **no: sideways** |
| `fixed.jpg` (after `exif_transpose`) | — | **600×800 / none** | 600×800 | top | **yes** |

- **The image data is unchanged:** the compressed image data of the tagged and stripped files is byte-identical (scan SHA256 `ba58bee8…`), and `stripped.jpg` equals the encoder's original JPEG. Stripping removed only the 36-byte tag segment.
- **The scene stops if anything changed.** `scene.mjs` reads the three JSON files and asserts:
  - tag 274 = 6, and the stripped file's image data is identical;
  - Pillow reads 6 / none / none, and the sizes 800×600 → 600×800;
  - Chromium shows tagged upright, stripped sideways with the lamp on the left, and fixed upright.
- **Real screenshots on screen:** the proof card shows `shot-tagged.png` and `shot-stripped.png` unedited. "CHROMIUM 157" in the headline comes from `browser.json`.
- **All three screenshots were viewed** (`shot-tagged/stripped/fixed.png`) and agree with the numbers.

## Final script (as spoken; 74 words incl. CTA, 25.10 s of speech before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–3.15 | Sideways after upload. Upright in your gallery. Why? |
| L2 | 3.45–6.48 | An iPhone camera saves a portrait photo sideways, |
| L3 | 6.58–9.00 | plus a tiny tag: turn it ninety degrees. |
| L4 | 9.30–11.80 | Your gallery reads the tag and turns it upright. |
| L5 | 12.10–14.27 | Lose the tag, and it's sideways again. |
| L6 | 14.56–18.87 | Our test: a browser showed it upright. We stripped the metadata. Sideways. |
| L7 | 19.22–22.48 | The fix: rotate the pixels first, then remove the tag. |
| L8 | 22.73–25.20 | Pillow's exif transpose does exactly that. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"Saves a portrait photo sideways"** is the plain-English form of Apple's "encoded in the camera sensor's native landscape orientation". The headline says "SAVED SIDEWAYS", and the stored file is 800 × 600 for a 600 × 800 picture.
- **"Turn it ninety degrees"** is value 6. The tag card on screen says "90°" with a clockwise arrow and "Orientation = 6".
- **"A browser"** is spoken instead of a product name. The headline names the build we tested ("Chromium 157"), not "Chrome".
- **"exif"** is pronounced /ˈɛɡzɪf/ via an override, because the default stressed the second syllable. The caption shows the function name `exif_transpose`.
- **Timing:** proof by 18.87 s and payoff by 25.20 s, inside the 21 s / 27 s marks.

## Source → claim map (read 2026-12-09/10; quotes verbatim)
Primary sources:
- **Apple Developer, CGImagePropertyOrientation:** https://developer.apple.com/documentation/imageio/cgimagepropertyorientation, read through its documentation JSON, https://developer.apple.com/tutorials/data/documentation/imageio/cgimagepropertyorientation.json, plus the `.right` case page.
- **TIFF Revision 6.0** (Adobe, 1992; the Orientation tag that Exif uses): https://www.itu.int/itudoc/itu-t/com16/tiff-fx/docs/tiff6.pdf. The CIPA Exif PDF sits behind a terms click-through and was not fetched.
- **Pillow 12 documentation, ImageOps:** https://pillow.readthedocs.io/en/stable/reference/ImageOps.html
- **W3C CSS Images Module Level 3, `image-orientation`:** https://www.w3.org/TR/css-images-3/
- **MDN, image-orientation:** https://developer.mozilla.org/en-US/docs/Web/CSS/image-orientation

| claim | kind | source and what it says |
|---|---|---|
| Sideways after upload. Upright in your gallery. | measured (illustrated) | Our test: the same tagged photo shows upright; without its tag it shows sideways (Chromium, above). The "Uploaded" and "Gallery" screens are props. |
| An iPhone camera saves a portrait photo sideways | documented | Apple, CGImagePropertyOrientation: "the pixel data for an image captured by an iOS device camera is encoded in the camera sensor's native landscape orientation. When the user captures a photo while holding the device in portrait orientation, iOS writes an orientation value of [right] in the resulting image file." |
| plus a tiny tag: turn it ninety degrees | documented + measured | Apple (same page): "Software displaying the image can then, after reading that value from the file's metadata, apply a 90° clockwise rotation to the image data so that the image appears in the photographer's intended orientation." TIFF 6.0, Orientation (Tag 274, 112.H): "6 = The 0th row represents the visual right-hand side of the image, and the 0th column represents the visual top." Measured: our tag segment is 36 bytes. |
| Your gallery reads the tag and turns it upright | documented + measured | Apple (above): software "after reading that value… apply a 90° clockwise rotation". Our test: Chromium laid the tagged file out at 600×800 with the lamp at the top. W3C CSS Images 3: `image-orientation` "Initial: from-image"; "If the image has an orientation specified in its metadata, such as EXIF, this value computes to the angle that the metadata specifies is necessary to correctly orient the image." |
| Lose the tag, and it's sideways again | documented + measured | Apple, `.right`: "If an image is encoded with this orientation, then displayed by software unaware of orientation metadata, the image appears to be rotated 90° counter-clockwise. (That is, to present the image in its intended orientation, you must rotate it 90° clockwise.)" Our test: stripped file laid out 800×600, lamp on the left. |
| Our test: a browser showed it upright. We stripped the metadata. Sideways. | measured | Chromium 157 (Playwright), default CSS: tagged upright; stripped (−36 bytes, identical image data) sideways. MDN image-orientation: "from-image: Default initial value. The EXIF information contained in the image is used to rotate the image appropriately." |
| The fix: rotate the pixels first, then remove the tag | documented + measured | Pillow ImageOps: `exif_transpose`: "If an image has an EXIF Orientation tag, other than 1, transpose the image accordingly, and remove the orientation data." Our test: 800×600 + tag 6 → 600×800, no tag; Chromium shows it upright. |
| Pillow's exif transpose does exactly that | documented + measured | as above (Pillow 12.0.0). |

**Illustrative, not claims:**
- **The photo:** the lighthouse is our own drawing, and the test file is made by our code. It is not an iPhone photo. It reproduces the documented layout (landscape pixels + Orientation 6).
- **The screens:** the "Gallery" and "Uploaded" screens, the phone with its viewfinder, the printed photo and the amber tag are stage props. No app's UI or logo is reproduced.
- **Uploads:** "after upload" stands for any path that loses the tag (an upload pipeline, an editor or a converter). We do not say which apps or sites strip metadata or ignore it.
- **The proof card:** it shows the real screenshots from our test, unedited, with the file names and "Orientation = 6" / "no tag" from the test files.
- **The payoff print:** the pixel-grid print is a picture of "rotating pixels". The code card shows the real call and the real result ("→ 600×800, no tag").

**Deliberately not claimed:**
- that a particular app, site or service strips the tag or shows photos sideways;
- that every browser or app honours the tag (some software does not; that is the point);
- that Android or other cameras always write tag 6 (only Apple's documented iOS behaviour is described);
- any speed, size or bug-count figure.

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.33 | **1 Hook — frame zero (candidate A)** | **UPLOADED. / SIDEWAYS?** A large 3D "Uploaded" screen with a red edge and ✗; the lighthouse lies on its side. On "Upright" it slides right as a "Gallery" screen slides in behind it, showing the same photo upright; its ✓ pops on "gallery". The sideways card wobbles on "Why?". The camera pulls back slowly. |
| 3.33–6.46 | **2 Saved sideways** | Blue wipe to the desk. The iPhone, with its viewfinder showing the upright lighthouse, faces us close up; the camera pulls back. On "saves" a flash fires and the photo hops out of the phone as a printed file, turning from upright to sideways as it lands on the desk. **SAVED SIDEWAYS** |
| 6.46–9.18 | **3 The tag** | The camera moves to the file's side. On "tag" the amber tag ("90°", a clockwise arrow, "Orientation = 6") drops onto the file's corner with a slot sound. **+ TAG: TURN 90°** |
| 9.18–11.98 | **4 Gallery reads it** | The phone flips round into its Gallery app, with the sideways photo inside. The tag pulses on "reads" and again on "turns", as the photo turns upright; a green ✓ lands on "upright". **GALLERY READS IT** |
| 11.98–14.44 | **5 Lose the tag** | On "Lose" the tag is peeled off and flies away to the right. On "sideways" the gallery photo falls back on its side with a red ✗. **NO TAG = SIDEWAYS** |
| 14.44–19.10 | **6 Proof** | Blue wipe. A 3D card shows Chromium's real screenshot of `tagged.jpg` (upright, "Orientation = 6") with a ✓ on "upright". On "stripped" the amber tag is torn off the card, and on "metadata" a chip reads "−36 bytes · same pixels". On "Sideways" the card flips to the real screenshot of `stripped.jpg` (lamp on the left, "no tag") with a ✗. **OUR TEST · CHROMIUM 157**, then **TAG STRIPPED** |
| 19.10–26.60 | **7 Payoff** | Blue wipe. The sideways print rises with the tag on its corner. On "rotate" the print itself turns 90° clockwise, shown as a pixel grid while it turns, and lands as an upright print; the tag rides its corner. A dimensions chip pops on "pixels" (800×600) and flips to 600×800 mid-turn. On "remove" the tag is lifted off; on "tag" a ✓ lands and the print gets a green edge. On "Pillow's" the camera pulls back and a code card rises: "Pillow 12.0.0 · ImageOps.exif_transpose(im) → 600×800, no tag". **ROTATE PIXELS FIRST**, **THEN DROP THE TAG**, **PILLOW DOES BOTH** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Depth:** the desk is a real 3D set. The phone stands in front, the file lies further back on the desk, and the screens are angled boxes with sides and shadows. The cameras move with the story: a close push-out from the phone, a side view of the tag, back to the whole desk.
- **Physical beats:** a camera flash, a file hopping out of a phone, a tag dropping and pulsing, a phone flipping round, a photo turning upright and falling back, a tag peeled off, a card flip, a print rotating, a code card rising.
- **Camera fitting:** cameras were fitted with `fitcam.mjs` (principal point x 510) so the props fill x 120–900.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch;
- `src/demo/photo.mjs`, `orient_make.mjs`, `orient_pillow.py`, `orient_browser.mjs` and `demo/out/`;
- `src/fitcam.mjs`, rewritten for the desk;
- `src/requirements-pillow.txt`.

**Reused from english-33:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: new heading, seed 20261209, and an 8-scene chord list in F major.

**Packages and licences:**
- **New package: Pillow 12.0.0** (MIT-CMU licence), from PyPI. Wheel `pillow-12.0.0-cp312-cp312-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl`, SHA256 `b87843e2…45a8`. It is installed in its own venv and used only for test step 2.
- `@napi-rs/canvas` 1.1.0 is pinned as before.
- The browser is the container's pre-installed Playwright Chromium; nothing was installed for it.
- Photo, tag, screens, phone and all props: original drawings in code.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en and, as a second QA pass, small.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

The documentation pages were only read. No paid APIs, Blender, secrets, personal data, real user photos or other apps' files were used.

## QA (final exported MP4)
File `…/tensorblue-30s-english34-01.mp4` · SHA256 `8aef19a1f048a6da007495b196c65380b25fd200465f779ed73affbb4525d9a4` · 5,446,853 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, visual tension, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px in a phone grid (above). Hook 2 words. Exported thumbnail 1080 × 1920, byte-identical to candidate A from the final scene (SHA256 `5bb5d853130e9f3104a29e1527409c593b0d5a64f347ffe5e35403e97aae17c9`). MP4 frame 0 vs thumbnail, stage area: mean abs difference 1.53 per channel (H.264 only). |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.25 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing (23.3 s); final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 2.9 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 14 groups pass: ink x 153–844, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0), every 2nd frame up to the CTA |
| edges / right-side controls | vital items inside x ≈ 100–920, above the bottom UI | Bright-object extents sampled every 0.1 s. Vital items stay inside x 115–904 and above y 1511. The exceptions are all motion: the Gallery card sliding in from the left (1.5–1.9 s); tags exiting right on "Lose", "stripped" and "remove" (12.4, 17.2, 21.9 s); the phone edge during the 6.8–7.1 s camera move and the 9.5–9.6 s flip; the three wipes. The tag on the file reaches x 918–919 at 9.9–11.0 s, inside the limit. A thin dark sliver of the phone shows at the far left of the tag shot (accepted: it is the phone the photo came from). |
| narration (ASR on the final file) | intelligible | **base.en:** 70/74 matched, WER 5.4 %, mean start drift 0.14 s. Differences: "turn at" for "turn it", "it sideways" for "it's sideways", "exit transpose" for "exif transpose", and "90" for "ninety" (number style). The max drift (1.98 s) is "Follow", timestamped from 25.02 s across the music gap; the CTA starts at 27.0 s. **small.en** (second pass): 73/74, WER 1.4 %, mean drift 0.06 s, max 0.21 s; it transcribes "EXIF transpose" correctly; the only difference is "90" for "ninety" (number style). No scripted word is missing in both. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (two sheets of 30, viewed), `qa/contact-sheet-1fps.png`, `qa/transitions.png` (22 frames decoded from the MP4), and stills of every shot |

**Fixed during the build/QA:**
1. **3D depth.** The first desk had small, flat props in a row and the file ran off the right edge. The props were rearranged in depth, the phone flips round to become the Gallery, and new cameras fitted with `fitcam.mjs` look from the right side.
2. **Draw order.** The file drew over the gallery screen (layers 3 vs 2). All desk objects now share layer 2 and sort by depth; the photo inside a screen uses its true position.
3. **Tag shot.** The foreground phone filled the left edge; a camera from the right side fixed it.
4. **Hook card.** The Uploaded card touched the headline; it was shortened and refitted lower.
5. **Code card.** It was placed with the final camera while the camera was still moving, so it looked huge; it now uses the current camera.
6. **Flying tags.** Tags thrown upward crossed the headline zone. They now exit right and down, and the tag drops from a lower height (0.45).
7. **Chips.** The test and dimension chips sat near the bottom edge; they were moved up (y 1438 / 1452).
8. **Payoff rotation.** The turning print's diagonal reached into the headline box (679 prop pixels at 20.33–20.47 s). A smaller lift and a slight scale dip mid-turn fixed it (now 0).
9. **Hook order.** The thumbnail shows the sideways photo, so the line now starts "Sideways after upload" to match frame zero.
10. **Pronunciation.** "exif" was stressed on the second syllable; an IPA override fixed it (small.en now hears "EXIF").

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- **The test file is ours, not an iPhone's.** It follows Apple's documented layout. Real iPhone files also carry other metadata, and HEIC files are not covered.
- **Browser coverage.** The browser result is for Chromium 157 with default CSS. Other software may or may not honour the tag, which is why the fix is to rotate the pixels.
- **Delivery.** There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
