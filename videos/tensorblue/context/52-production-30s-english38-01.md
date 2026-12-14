# 52 — Batch `2026-12-14-english-38` (batch38) · 30s · episode 01 (English)

**Status:** delivered (QA below).
- Output: `videos/tensorblue/production/30s/2026-12-14-english-38/tensorblue-30s-english38-01.mp4`.
- Thumbnail: `…/tensorblue-30s-english38-01-thumbnail.png`.
- This file is copied to `production/30s/2026-12-14-english-38/production-notes.md`.
- All earlier MP4s are preserved unchanged.

**Pre-flight (14 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 37 was complete:** pushed as `7be3490`; the working tree was clean; local `HEAD` equals `origin/claude-video/tensorblue` (checked again before committing).
- **No batch-38 duplicate:** no `*english-38*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 14 Dec 2026)
- **Proposed topic:** "How image editors keep undo history using snapshots and changes. Show one clear example in purposeful 3D with live branding."
- **Rule:** "Check delivered topic history and substitute a verified new same-genre subject if this repeats. Keep the approved app format and feedback."
- **Thumbnail:** "Compare two truthful 160 px thumbnail concepts and use the strongest as frame zero. One striking focal point, sparse large text, immediate hook, animated proof, payoff and short relevant CTA."
- **Kept:** English narration and upper safe-area English captions only; original music below speech; 30.000 s at 1080×1920 H.264/yuv420p with AAC; verify decode, frames, audio and captions.

## Topic decision (replaced: the proposal repeats delivered episodes)
I searched all of `context/` for undo, redo, snapshot, memento, history stack and checkpoint.
- **Undo history is delivered — english-13** (`26-production-30s-english13-01.md`, "how an app can undo a mistake after the screen has changed"):
  - Its mechanism line is "An action leaves a reversible history entry (or snapshot), and undo restores or inverts the state."
  - Its demo stores each change ("which card, where it was, where it went") and runs it backwards.
  - It also covers the history limit (Office's 100 steps).
  - An image editor's history is the same feature: a list of entries that undo steps back through.
- **The "snapshots and changes" angle is delivered too:**
  - **english-15** (`28-…`, write-ahead log): store the changes first, checkpoint into the main file later, replay after a crash.
  - **english-29** (`43-…`, rsync): send only what changed.
- **Precedent:** batch 29 declined "How undo works after deleting an email" as a repeat of english-13.
- **Chosen instead (same genre: an explained research paper, and an image-editing feature apps ship):** *how a photo can get narrower without squashing what matters.* This is **seam carving** (Avidan & Shamir, SIGGRAPH 2007), which ImageMagick documents as `-liquid-rescale`.
- **New to the channel:** I searched `context/` for seam, content-aware, retarget, liquid, inpaint, PatchMatch and dynamic programming.
  - The only hits are unrelated: "seamless" in english-22, and the BlurHash tile's "bright seam" in english-31.
  - Nearest image episodes, and why they differ:
    - english-03 (raster vs vector);
    - english-11 (photo compression);
    - english-31 (BlurHash preview).
  - None of them covers resizing, energy maps or seams.
- **Builder payoff:** don't squeeze the whole picture; remove the pixels nobody will miss. ImageMagick ships this as `-liquid-rescale`.

## Branding check (14 Dec, tensorblue.com)
- **Fetch:** homepage HTTP 200, with the same three Next.js stylesheets (`0a91c3848d592176.css`, `d62d7f7fb71b1aec.css`, `f4853a8061db570d.css`).
- **Unchanged since the 13 Dec check:** the homepage HTML and all three stylesheets are byte-identical to the 13 Dec fetch (`cmp`). The palette recorded in `48-…` / `50-…` / `51-…` still holds:
  - core: `#030610`, `#3B82F6`, `#FFFFFF`, `#D8E3F5`, `#B7C7DF`, logo blue `#0A6CFF`;
  - tokens: red-500, green-400, blue-500, amber-400.
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43dee85529caf632246e446d2fc2af8af007f921bf11240cc799bdde69`).
- **Colours used this round:** the core palette, plus:
  - **blue-500 `#3B82F6`:** seams and seam cubes, "SEAM CARVING", "CHEAPEST PATH", "= ONE SEAM", "32 SEAMS", "LIQUID RESCALE", the original-width outline, the lighthouse's bands;
  - **amber-400 `#FFB900`:** the energy map's hot end, "SCORE EVERY PIXEL", "EDGES: COSTLY", the "up to 682" tag, the lighthouse lamp;
  - **green-400 `#05DF72`:** "KEEP THE TOWER", "40% NARROWER", "STILL 8 PX WIDE", "NOBODY MISSES", the carved tile's "8 px" tag and ✓ chips;
  - **red-500 `#FB2C36`:** "TOWER GOES THIN", "SCALING: 5 PX", the squeezed tile's outline, the "5 px" tag and the ✗ chip.
- **The picture:** colours are mixes of the palette: sky navy to `#2A4C86`; a white and blue-500 lighthouse with an amber lamp; a boat in pale `#D8E3F5` and gray `#B7C7DF`.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** in our test, 32 seams make the picture 40 % narrower. Not one of the 306 lighthouse pixels is removed. The first seam runs through sky and sea only (columns 7–15).
- **Candidate A ("the cut"):**
  - Hook **SHRINK IT** (white) / **KEEP THE TOWER** (green-400).
  - The picture is split open along the real first seam. Its 60 pixels float as blue cubes in the stair-stepped gap, and the intact lighthouse stands beside the cut.
- **Candidate B ("the result"):**
  - Hook **40% NARROWER** / **SAME TOWER**.
  - The carved tile sits in front with a green "carved · 8 px" tag; the plain-scaled tile sits behind with a red "scaled · 5 px" tag.
- **Comparison:** both were rendered from the scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-37, 36, 35, 34). The grid is in `qa/thumbnail-compare-160.png`.
- **A wins:**
  - one focal point (the lighthouse beside a glowing jagged cut);
  - the split carries the tension;
  - only two short lines of text;
  - its shape also differs from the four recent phone-screen covers.
- **Why B lost:** at 160 px its two smaller tiles and two tags compete, and the tags' text is tiny.
- **Rerun after a change:** after the first comparison the hook camera was refitted, because the boat crossed x 920. The comparison was rerun with fresh renders of both candidates, and A still won.
- **Output:** only A was exported. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:** frame 0 is the thumbnail without the wordmark. The first words are "Shrink this photo, but keep the lighthouse", and a green ✓ pops on the tower on "lighthouse" (1.49 s).
- **Exported thumbnail:** byte-identical to the final candidate A (`cmp`), SHA256 `0fb27f061f4f2faa96779f8a9e702b237f7fe0fdc123b252824f37e4e5ec5d31`.

## The test (`src/demo/`; our own code, Node built-ins only)
**Setup:**
- **Picture:** an 80 × 60 dusk scene drawn in code (`seam.mjs`): sky gradient, sea, a lighthouse on a rock, a sailing boat. A ±2 deterministic grain is added, like a photo's noise, so equally flat columns don't tie.
  - Every pixel carries a label (sky / sea / lighthouse / boat / rock), so removals can be counted.
- **Energy:** the paper's e1: |∂I/∂x| + |∂I/∂y|, summed over R, G and B (central differences, one-sided at the borders).
- **Seam:** dynamic programming as in the paper, M(i, j) = e(i, j) + min(M(i−1, j−1), M(i−1, j), M(i−1, j+1)), then backtrack from the minimum of the last row (leftmost on ties).
- **Carving:** remove the seam, recompute the energy, repeat 32 times (80 → 48 columns).
- **Plain scaling for comparison:** the same picture resampled to 48 columns (nearest neighbour).

**Results** (`demo/out/seam-test.json`; deterministic, two runs byte-identical, SHA256 `09d7057f…065b`):

| measure | value |
|---|---|
| energy | flat sky mean **7.19**; lighthouse edges up to **682** |
| first seam | one pixel per row, 8-connected, columns 7–15, cost 345.5, crosses sky and sea only |
| seams removed | **32** → 48 columns, **40 % narrower**; 1,920 pixels removed |
| removed pixels by label | sky 1,280, sea 640, **lighthouse 0, boat 0, rock 0** |
| lighthouse width (row 30) | original **8 px** · seam-carved **8 px** · plain-scaled **5 px** |
| boat hull width (row 45) | original 10 px · carved 10 px · scaled 6 px |
| lighthouse pixel count | original 306 · carved 306 · scaled 191 |
| SHA-256 of the pictures | original `76d2abf2…`, carved `55ecdaab…`, scaled `c17f91b9…` |

**The scene stops if anything changed:**
- **Recomputed in `scene.mjs`:** the carve runs again at start-up, and the run stops unless the three picture hashes, the 32 / 48 / 40 % numbers, the 8 / 8 / 5 px widths, the zero removals from lighthouse and boat, the energy figures (7 and 682) and the first seam's path all match the JSON.
- **The textures are the test's own pixels:** every picture on screen (each of the 33 carve steps, the energy map and the scaled tile) is drawn from the test's pixel arrays.
- **The split is the real seam:** the cut in the hook and the seam shot follows the test's first seam.

## Final script (as spoken; 75 words as timed, incl. CTA; speech ends at 25.84 s before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.12 | Shrink this photo, but keep the lighthouse. |
| L2 | 2.34–4.77 | Normal resizing squeezes everything thin. |
| L3 | 4.99–8.11 | A 2007 paper cut smarter: seam carving. ("twenty oh seven" for the voice) |
| L4 | 8.33–11.78 | Score each pixel: flat sky is cheap, edges are costly. |
| L5 | 12.00–14.32 | The cheapest path from top to bottom is a seam. |
| L6 | 14.54–18.13 | Remove it. Repeat. Thirty-two seams: forty percent narrower. |
| L7 | 18.35–21.84 | The lighthouse is still eight pixels wide; scaling left five. |
| L8 | 22.06–25.84 | Cut what nobody will miss. ImageMagick calls it liquid rescale. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- **"Cheap / costly"** stands for the paper's energy: low energy = pixels that "blend with their surroundings". A seam's cost is the sum of its pixels' energy.
- **"Eight pixels wide"** is measured in row 30 of our test picture. It is not a claim about any real photo.
- **"Scaling left five"** is nearest-neighbour scaling. Smoother resampling blurs the tower rather than keeping it, but it is still squeezed to the same 60 % width.
- **"ImageMagick calls it liquid rescale"** is the option's name (`-liquid-rescale`), documented as "Rescale the image with seam carving." The video does not claim that any other app (Photoshop, phones' galleries) uses seam carving.
- **Timing:**
  - proof by 21.84 s and payoff 22.06–25.84 s, inside the 27 s mark;
  - speech ends 1.16 s before the CTA;
  - the hook is spoken by 2.12 s.

## Source → claim map (read 2026-12-14; quotes verbatim)
**Primary sources:**
- **Avidan, S. and Shamir, A. "Seam Carving for Content-Aware Image Resizing."** ACM SIGGRAPH 2007 papers, article 10, published 29 July 2007, DOI 10.1145/1275808.1276390 (metadata from Crossref).
  - Text read from the authors' copy at https://faculty.runi.ac.il/arik/scweb/imret/imret.pdf (also MERL TR2007-087, https://www.merl.com/publications/TR2007-087).
  - The ACM page refused automated fetches (403).
- **ImageMagick command-line options, `-liquid-rescale`:** https://imagemagick.org/command-line-options/ (fetched twice on 14 Dec, the same bytes both times, SHA256 `4fd9def3…42f1`).

| claim | kind | source and what it says |
|---|---|---|
| Shrink this photo, but keep the lighthouse | documented (goal) + measured | Paper, abstract: "We present a simple image operator called seam carving that supports content-aware image resizing for both reduction and expansion." Test: 32 seams, lighthouse 0 pixels removed. |
| Normal resizing squeezes everything thin | documented + measured | ImageMagick: "Ordinary resizing squeezes or stretches everything in the picture equally." Paper: "Standard image scaling is not sufficient since it is oblivious to the image content and typically can be applied only uniformly." Test: scaled lighthouse 8 → 5 px. |
| A 2007 paper cut smarter: seam carving | documented | Crossref / paper: Avidan & Shamir, ACM SIGGRAPH 2007. Paper: "Our approach to content-aware resizing is to remove pixels in a judicious manner." |
| Score each pixel: flat sky is cheap, edges are costly | documented + measured | Paper: "Intuitively, our goal is to remove unnoticeable pixels that blend with their surroundings." Energy (1): e1(I) = \|∂I/∂x\| + \|∂I/∂y\|. "Seam carving can support several types of energy functions such as gradient magnitude, entropy, visual saliency, eye-gaze movement, and more." Test: sky mean 7.19, lighthouse edges up to 682. |
| The cheapest path from top to bottom is a seam | documented + measured | Paper, abstract: "A seam is an optimal 8-connected path of pixels on a single image from top to bottom, or left to right, where optimality is defined by an image energy function." §3: "a vertical seam is an 8-connected path of pixels in the image from top to bottom, containing one, and only one, pixel in each row of the image" / "The optimal seam can be found using dynamic programming." Test: one pixel per row, 8-connected. |
| Remove it. Repeat. Thirty-two seams: forty percent narrower. | documented + measured | Paper, abstract: "By repeatedly carving out or inserting seams in one direction we can change the aspect ratio of an image." / "The selection and order of seams protect the content of the image, as defined by the energy function." Test: 80 → 48 columns. |
| The lighthouse is still eight pixels wide; scaling left five | measured | Test, row 30: 8 / 8 / 5 px; lighthouse pixels 306 / 306 / 191. |
| Cut what nobody will miss. ImageMagick calls it liquid rescale. | documented | ImageMagick: "-liquid-rescale geometry" / "Rescale the image with seam carving." / "Seam carving (also called content-aware resizing) instead removes or duplicates connected paths of pixels ("seams") that pass through the least interesting parts of the image, such as sky, water or plain backgrounds. The result changes the image's aspect ratio while leaving the important objects (people, buildings) largely undistorted." Example shown on the card, verbatim: `magick beach.jpg -liquid-rescale 75x100% narrower.jpg`. |

**Also read (limits; not in the narration, stated in the caption):**
- **Paper §6:** "If the image is too condensed, in the sense that it does not contain 'less important' areas, then any type of content-aware resizing strategy will not succeed." Fig. 16: "Examples when resizing using seams fails: images that are too condensed (left) or where the content layout prevents seams to bypass important parts (right). In such cases the best strategy would be to use scaling."
- **ImageMagick:** "This operator requires ImageMagick to be built with the Liquid Rescale (liblqr) delegate library. It works best on reductions of no more than about 30 to 50 percent; beyond that, objects start to be distorted." Our 40 % sits inside that range.

**Illustrative, not claims:**
- **The picture** is our own 80 × 60 drawing, shown as big pixels (one pixel = 0.02 stage units).
- **The paper card** is our own title-page design (title, authors, "SIGGRAPH 2007"). It does not reproduce the ACM layout.
- **The squeeze jaws** picture plain scaling.
- **The cubes** are the first seam's 60 pixels.
- **The blue outline** behind the carved tile is the original width.

**Deliberately not claimed:**
- that Photoshop, a phone's gallery or any named app uses seam carving (only ImageMagick documents it, and we quote that);
- that we ran ImageMagick (we didn't; the card quotes its documented example);
- any speed or quality figure beyond our own test's pixel counts.

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.22 | **1 Hook — frame zero (candidate A)** | **SHRINK IT / KEEP THE TOWER**. Close-up from the right: the picture split open along the first seam, its 60 pixels floating as blue cubes in the stair-stepped gap; the halves drift a little further apart; a green ✓ pops on the tower on "lighthouse". |
| 2.22–4.87 | **2 Squeeze** | Blue wipe. The whole picture on its plinth; two grey jaws pop in and close on "squeezes", and the picture is scaled 80 → 48 columns live (the tower thins). On "thin" the tile's edge turns red and a ✗ pops on the tower. **NORMAL RESIZE**, **TOWER GOES THIN**. |
| 4.87–8.21 | **3 Paper** | The jaws pop away and the picture springs back to full width. The paper card pops in ("SIGGRAPH 2007 · Seam Carving for Content-Aware Image Resizing · Shai Avidan · Ariel Shamir"); its edge glows blue on "seam". **2007 PAPER**, **SEAM CARVING**. |
| 8.21–11.88 | **4 Energy** | The card leaves; on "Score" the tile turns around (0.5 s) to its energy face: dark where flat, amber to white on every edge. Tags pop: "flat sky ≈ 7" on "flat", "edges up to 682" on "edges". **SCORE EVERY PIXEL**, **SKY: CHEAP**, **EDGES: COSTLY**. |
| 11.88–14.42 | **5 Seam** | The camera pushes in from the right; the cheapest path lights up row by row in blue from "cheapest" to "bottom"; the tile turns back to the photo with the seam still lit; on "seam" the picture splits along it and its 60 pixels pop out as cubes. **CHEAPEST PATH**, **= ONE SEAM**. |
| 14.42–18.23 | **6 Carve** | On "Remove" the cubes drop off the front and the halves close. From "Repeat" seams 2–32 are cut one after another (each lit blue for a moment, the picture one column narrower each time) and finish on "seams". On "forty" the original width appears as a blue outline behind the 48-column picture, whose edge flashes green. **REMOVE. REPEAT.**, **32 SEAMS**, **40% NARROWER**. |
| 18.23–21.94 | **7 Compare** | The carved tile moves front-left; the plain-scaled tile pops in behind it on the right (staged in depth). Tags over each: green "carved · 8 px" on "eight", red "scaled · 5 px" on "scaling". **STILL 8 PX WIDE**, **SCALING: 5 PX**. |
| 21.94–26.60 | **8 Payoff** | Blue wipe. The carved picture pops in, glows green with a ✓ on "miss"; on "ImageMagick" the docs card pops ("$ magick beach.jpg -liquid-rescale 75x100% narrower.jpg" / "Rescale the image with seam carving."), edge glowing blue on "liquid". **CUT WHAT / NOBODY MISSES**, **LIQUID RESCALE**. |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" and "fun" feedback):**
- **Physical beats:**
  - the picture is a thick slab on a plinth;
  - jaws squeeze it;
  - it turns around to reveal its energy face;
  - it splits along a real seam whose pixels pop out as cubes and drop away;
  - it narrows column by column;
  - the result is staged in depth against the scaled version.
- **Camera fitting:** cameras fitted with `fitcam.mjs` (principal point x 510). Shots 2–7 are one continuous set with aim-leads-dolly pushes.
- **Not used:** no moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
**New this round:**
- `src/demo/seam.mjs`, `src/demo/seam_test.mjs` and `demo/out/seam-test.json`;
- `src/scene.mjs`, with the `HOOK_VARIANT` A/B switch;
- `src/fitcam.mjs`, rewritten for this stage;
- `toy3d.mjs`: one addition, `ccw: true` (wall normals from the outline's winding, for the stair-edged halves). The default path is unchanged.

**Reused from english-37:**
- unchanged: `brt.mjs`, `stage3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `left-extent.mjs`, `color-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: seed 20261214, and a 9-scene chord list in E major.

**Packages and licences:**
- **No new packages.** The test uses only Node built-ins (`crypto`, `fs`, `path`, `url`). `@napi-rs/canvas` 1.1.0 is pinned as before.
- **Our own code:** the seam-carving implementation is our own minimal version of the published algorithm, for an educational demonstration. The README says not to reuse it in a product.
- **Drawings:** the picture, jaws, paper card, cubes, tags and docs card are original drawings in code.
- **Fonts:** Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- **Voice:** Kokoro-82M (Apache-2.0), the approved blend.
- **ASR:** faster-whisper with Systran's official conversions of Whisper base.en and small.en (MIT).
- **Music and SFX:** original, synthesized by `mix.py`.

**Not used:** no paid APIs, Blender, secrets, personal data or other apps' files. The paper and the docs were only read. The test makes no network requests.

## QA (final exported MP4)
File `…/tensorblue-30s-english38-01.mp4` · SHA256 `ad76e1041562c35152d8d1ab90baf0e8fbe012cd7aa8a59eec7104c022b152b1` · 4,584,593 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one striking focal point, sparse large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px (comparison rerun after the last frame-zero change). Hook 2 lines, 5 words. Thumbnail 1080 × 1920, byte-identical to candidate A (SHA256 `0fb27f06…5d31`). MP4 frame 0 vs thumbnail: mean abs difference 1.43 per channel in the stage (y ≥ 480; H.264 only). The top differs by design (3.51): the video shows the first caption from frame 0, the cover shows the wordmark. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.02 Mb/s, `+faststart` |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_frames` and `nb_read_frames` 900; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 2.1 LU, **−3.2 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 17 groups pass: ink x 152–845, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels (worst 0), every 2nd frame up to the CTA |
| edges / bottom UI | vital items inside x ≈ 100–920 and above y ≈ 1525 | vital colours sampled every 0.1 s (300 frames): red-500 x ≤ 871, y ≤ 1318; green-400 x ≤ 723, y ≤ 1358; amber-400 x ≤ 742, y ≤ 1387. In the hook the boat's rightmost pixel is at x 898. |
| narration (ASR on the final file) | intelligible | **base.en:** transcript identical to the script except number style ("20-0-7", "40%") and the spellings "Image magic" (how "ImageMagick" is said) and "TensorBlue". Raw WER 9.2 %; **numeral-normalised WER 0.0 %** (0/76); mean start drift 0.13 s. **small.en:** the same, plus "cuts" for "cut". Raw WER 18.4 %, **numeral-normalised 1.3 %** (1/76); mean drift 0.07 s. base.en's max drift (1.38 s) is "Follow" (confidence 0.03), timestamped from 25.62 s. The voice track is digitally silent from 25.89 to 26.98 s, and the CTA voice starts at 27.0 s, so that is a timestamp artefact. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export |
| watch-through | every second | 2 frames/s from the MP4 (two sheets of 30, viewed), `qa/contact-sheet-1fps.png` and `qa/transitions.png` (25 frames decoded from the MP4) |

**Fixed during the build/QA:**
1. **The seam crossed the lighthouse on screen.** In the first cut the camera looked from the left, so the lifted seam cubes projected across the tower, which contradicted the story. The hook and seam shots now look from the right, and the cubes sit in a real gap.
2. **The seam was too thin to read.** A one-pixel line of cubes vanished at 160 px. The picture now splits into two stair-edged halves along the real seam. This needed `ccw` wall normals in `toy3d.extrude`: the old centre-based test mis-culls the cut walls of concave outlines.
3. **Edge:** the hook's boat crossed x 920; the hook camera was refitted to include the hull. The 160 px comparison was then rerun.
4. **Headline collision** (pixel QA, 371 prop pixels at 15.07 s): the removed cubes flew up through "REMOVE. REPEAT.". They now drop off the front of the picture.
5. **Readability:** the width tags and the docs card were enlarged after the first contact sheet; the payoff headline became two lines (**CUT WHAT / NOBODY MISSES**) instead of one long shrunken line.

**Known limits:**
- **No listening check.** I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering. "Watched" means 2 fps sheets, stills and pixel checks, not real-time playback.
- **A toy picture.** The measured part is our own 80 × 60 drawing with clear flat areas: the kind of picture seam carving suits. The paper's limits (pictures with no "less important" areas) are quoted above and in the caption. We did not run ImageMagick or any app.
- **A short gap without a headline:** 18.2–19.0 s has no headline (between "40% NARROWER" and "STILL 8 PX WIDE"). The caption carries the line.
- **Delivery.** The MP4 and thumbnail are delivered as chat attachments and on the branch.
