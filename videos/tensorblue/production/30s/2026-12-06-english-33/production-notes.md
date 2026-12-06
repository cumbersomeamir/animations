# 47 — Batch `2026-12-06-english-33` (batch33) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-06-english-33/tensorblue-30s-english33-01.mp4`, thumbnail `…/tensorblue-30s-english33-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-06-english-33/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (6 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 32 was complete:** pushed as `59ae09d`; its MP4 hash matches its notes (`a152349d…`); the working tree was clean.
- **No batch-33 duplicate:** no `*english-33*` folder existed locally or on the remote branch.
- Renders stream frames into ffmpeg, so no frame files are written.

## Brief (user-authorised, 6 Dec 2026)
- **Proposed topic:** "How a messaging app can show an outgoing bubble immediately and reconcile it when the server acknowledges it."
- **Rule:** "Verify against actual app delivery history and replace a repeat with a substantially different verified same-genre topic."
- **Thumbnail:** "Compare two truthful first-frame thumbnail concepts at 160px and use the winner as frame zero: one strong focal point, immediate visual tension, spare large text."
- **Kept:** the approved app-specific creative format and feedback; English VO and English upper safe-area captions only; original music below narration; purposeful 3D motion; exact live tensorblue.com branding.

## Topic decision (replaced: the proposal repeats delivered episodes)
I checked every round file (12–46). The proposal's mechanism (paint the change locally first, then confirm or roll back when the server answers) has been delivered three times, and its retry/de-duplication side twice more:
- **Episode 02** (`13-production-30s-02.md`): "Why apps undo a like you just tapped", an **optimistic update** with a pending → confirmed / rolled-back request card. Sources: TanStack Query optimistic updates ("optimistically update your UI before a mutation has completed") and React `useOptimistic`.
- **english-20** (`33-…`): WhatsApp **store-and-forward**: the phone keeps the outgoing message and resends it "until the server acknowledges it (one tick)", then the delivered receipt (two ticks); "Resends are de-duplicated by message id."
- **english-17** (`30-…`): Figma multiplayer: "Property changes on the client are always applied immediately instead of waiting for acknowledgement from the server."
- **Idempotency / client message keys:** episode 14 (`14-…`), already declined as a repeat in english-07, english-14 and batch 27.
- **Replacement (same genre: app development, a messaging app):** *why one family emoji counts as eleven characters in a chat app, and why cutting it at ten breaks it.* No earlier round file mentions emoji, Unicode, graphemes, UTF-16 or surrogates (searched all of `context/`).
- **Builder payoff:** *count what people see (graphemes), and never cut inside an emoji.*

## Branding check (6 Dec, tensorblue.com)
- Homepage HTTP 200; the same three Next.js stylesheets as in batch 32 were fetched.
- **Core palette present and unchanged:** `#030610` (3 uses in the CSS), `#3B82F6` (25), `#FFFFFF` (54), `#D8E3F5` (1), `#B7C7DF` (2), logo blue `#0A6CFF` (2 in the CSS, 2 in the HTML).
- **Site tokens still defined:** red-500 (18 uses), green-400 (7), blue-500 (45), cyan-400 (19), amber-400 (8).
- **Logo:** `https://tensorblue.com/tensorblue-logo.svg` is byte-identical to `assets/brand/tensorblue-logo.svg` (SHA256 `e10eba43…`).
- Colours used this round: the core palette, plus amber-400 `#FFB900` (the family figures; shade `#A77A06` mixed with navy), red-500 `#FB2C36` (length 11, the broken half, the replacement character) and green-400 `#05DF72` (graphemes 1, the safe outline).

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The truthful premise:** one emoji on screen, and `String.length` says 11. Both candidates use our drawn family tile and the hook **ONE EMOJI.** (white) / **11 CHARACTERS?** (red-500).
- **Candidate A ("one tile"):** the family tile large in 3D, with a red counter card "length 11" at its top right.
- **Candidate B ("1 vs 11"):** a smaller family tile above the rack of all 11 UTF-16 unit tiles, numbered 1–11.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last four delivered thumbnails (english-32 … english-29), as a phone feed would show them.
  - **A wins:** one strong focal point (a big, readable family tile) and immediate tension: the red "11" against one picture.
  - In B, the eleven numbered tiles turn into a busy strip at 160 px, the tile shrinks, and the "1 vs 11" idea needs a second look.
  - Bright-object extent of frame 0: x 263–875, y 820–1488.
  - Only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:**
  - Frame 0 is the thumbnail without the wordmark.
  - The counter pulses on "Eleven" (0.86 s); the tile wobbles on "Why?" (2.05 s).
  - On "This family" the tile glides back above an empty rack. On "four people" (3.4 s) it pops into the four people, who hop into the rack.
- The exported thumbnail is verified byte-identical to candidate A rendered from the final scene (`cmp`, SHA256 `961819bd…`).

## The test (`src/demo/emoji_test.mjs`; Node's built-ins only, no dependencies)
- **What it is:** Node v22.23.5 (ICU 78.3, Unicode 17.0) builds the RGI emoji ZWJ sequence "family: man, woman, girl, boy" from its code points: U+1F468 U+200D U+1F469 U+200D U+1F467 U+200D U+1F466.
- **What it records:**
  - `String.length`;
  - code points (`[...s]`);
  - UTF-8 bytes (`Buffer.byteLength`);
  - grapheme clusters (`Intl.Segmenter('en', { granularity: 'grapheme' })`);
  - every UTF-16 code unit in hex;
  - what a naive cut at 10 code units leaves (`s.slice(0, 10)`).
- **Results** (`demo/out/emoji-test.json`):

| measure | value |
|---|---|
| `s.length` (UTF-16 code units) | **11** |
| code points | **7** (4 people + 3 ZERO WIDTH JOINER) |
| UTF-8 bytes | 25 |
| graphemes (`Intl.Segmenter`) | **1** |
| code units | `D83D DC68 200D D83D DC69 200D D83D DC67 200D D83D DC66` |
| `s.slice(0, 10)` | 10 units, **not well formed**; 2 graphemes: the family of three + ZWJ (well formed), then a lone `D83D` (not well formed) |
| its UTF-8 encoding | ends `EF BF BD`; decoded: U+1F468 U+200D U+1F469 U+200D U+1F467 U+200D **U+FFFD** |
| grapheme-safe cut at 10 | keeps whole graphemes while they fit: returns "" (the whole emoji or nothing) |

- **Guard rails:** the test throws if any count or the cut result changes.
- **The scene stops if anything changed.** `scene.mjs` reads the JSON and asserts:
  - the counts 11 / 7 / 1;
  - that the code units equal the code points' UTF-16 forms, in order;
  - the person-ZWJ-person shape;
  - the cut (10 units = the first 10; second grapheme = the lone `D83D`; round trip = the first six code points + U+FFFD);
  - the safe cut.
- Every label on the tiles (`U+1F468`, `D83D`, `DC68`, `200D` …) and every number on screen comes from that file.
- **Reproducible:** a second run wrote byte-identical JSON.

## Final script (as spoken; 73 words incl. CTA, 25.81 s of speech before the CTA; first word at 0.10 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.45 | One emoji. Eleven characters? Why? |
| L2 | 2.75–6.50 | This family is four people, joined by invisible glue characters. |
| L3 | 6.75–8.09 | Seven code points in all. |
| L4 | 8.34–12.39 | JavaScript stores each person in two halves, so length says eleven. |
| L5 | 12.69–17.86 | Our test in Node: length eleven, one emoji on screen. Cut at ten, and it breaks. |
| L6 | 18.16–21.43 | Telegram's bot API measures formatting in these units. |
| L7 | 21.73–22.53 | Building chat? |
| L7B | 22.93–25.91 | Count what people see, and never cut inside an emoji. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Wording decisions:**
- The first take ran to 30.76 s.
  - L1 was "One emoji. Your chat app counts eleven characters. Why?"
  - L6 was "Telegram's bot API even measures text positions in these units."
  - Both were shortened.
- "Invisible glue characters" is the plain-English name for the zero width joiner; the tiles show "ZWJ" and `U+200D`.
- "Building chat?" is its own line, with a 0.4 s pause after it.
- Proof by 17.86 s and payoff by 25.91 s, inside the 21 s / 27 s marks.

## Source → claim map (read 2026-12-06; quotes verbatim)
Primary sources:
- **MDN, String: length**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length
- **MDN, String** (the guide to UTF-16 characters, code points and grapheme clusters): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String
- **MDN, Intl.Segmenter**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter
- **Unicode UAX #29, Text Segmentation**: revision 47 for Unicode 17.0.0 (2025-08-17, the version in Node's ICU), https://www.unicode.org/reports/tr29/tr29-47.html; the latest (Unicode 18.0.0) has the same rule.
- **Unicode UTS #51, Unicode Emoji** (version 18.0): https://www.unicode.org/reports/tr51/
- **Unicode emoji data, emoji-zwj-sequences.txt** (18.0, 2026-01-09): https://www.unicode.org/Public/emoji/latest/emoji-zwj-sequences.txt
- **Telegram Bot API** (10.5), MessageEntity: https://core.telegram.org/bots/api#messageentity

The Unicode pages' "draft" wording is inside HTML comments. All three reports read "approved for publication".

| claim | kind | source and what it says |
|---|---|---|
| One emoji. Eleven characters? | measured | Our test: one grapheme on screen; `s.length` = 11. |
| This family is four people | documented | emoji-zwj-sequences.txt: `1F468 200D 1F469 200D 1F467 200D 1F466 ; RGI_Emoji_ZWJ_Sequence ; family: man, woman, girl, boy`. |
| joined by invisible glue characters | documented | UTS #51: "The U+200D ZERO WIDTH JOINER (ZWJ) can be used between the elements of a sequence of characters to indicate that a single glyph should be presented if available." MDN String: `[..."👨‍👦"]; // [ '👨', '‍', '👦' ] // splits into the "Man" and "Boy" emoji, joined by a ZWJ`. |
| Seven code points in all | documented + measured | The sequence above has 7 code points; our test counts 7 (`[...s]`). MDN String: "[Symbol.iterator]() iterates by Unicode code points." |
| JavaScript stores each person in two halves, so length says eleven | documented + measured | MDN String: "Strings are represented fundamentally as sequences of UTF-16 code units"; "The extra characters are stored in UTF-16 as surrogate pairs, which are pairs of 16-bit code units that represent a single character." MDN length: "This property returns the number of code units in the string. JavaScript uses UTF-16 encoding, where each Unicode character may be encoded as one or two code units, so it's possible for the value returned by length to not match the actual number of Unicode characters in the string." Measured: 4 × 2 + 3 × 1 = 11 units. |
| Our test in Node: length eleven, one emoji on screen | measured + documented | Our test: length 11, graphemes 1. MDN Intl.Segmenter: "enables locale-sensitive text segmentation, enabling you to get meaningful items (graphemes, words or sentences) from a string." UAX #29: grapheme clusters are "user-perceived characters"; "Do not break within emoji modifier sequences or emoji zwj sequences. GB11 \p{Extended_Pictographic} Extend* ZWJ × \p{Extended_Pictographic}". |
| Cut at ten, and it breaks | measured + documented | Our test: `s.slice(0, 10)` is not well formed; it ends in a lone `D83D`, which UTF-8 encodes as `EF BF BD` (U+FFFD). MDN String defines a lone surrogate, and warns that `split("")` "will split by UTF-16 code units and will separate surrogate pairs". |
| Telegram's bot API measures formatting in these units | documented | Telegram Bot API, MessageEntity: "offset Integer Offset in UTF-16 code units to the start of the entity"; "length Integer Length of the entity in UTF-16 code units". The slip on screen quotes both field descriptions word for word. |
| Building chat? Count what people see, and never cut inside an emoji | our advice from the documented rules and the test | Graphemes are what people perceive (UAX #29, MDN Intl.Segmenter); our test's grapheme-safe cut keeps the whole emoji or nothing. |

**Illustrative, not claims:**
- **The family glyph:** our own drawing (amber figures on a navy tile), not Apple's, Google's or any platform's emoji art; no emoji font is used.
- **How the broken result looks:** drawn by us as the family of three plus a red replacement-character diamond; real apps and fonts render a broken sequence differently.
- **The split figures:** each person block splits into two half-figures labelled with its real UTF-16 units. The halves are code units, not picture halves: `D83D` is the same high surrogate for all four people.
- **Stage props:** the tile rack, the cleaver, the chat composer and the "Node 22 · our test" card are props. The card shows the test's real values.
- **The Telegram slip:** a typeset quotation of the documentation; no Telegram logo or UI is reproduced.

**Deliberately not claimed:**
- that every chat app or language counts this way (JavaScript, Java and C# strings are UTF-16; others count differently);
- what Telegram's message length limit counts in ("1-4096 characters after entities parsing" does not name the unit);
- any speed, crash or bug-count figure, or that a particular app has this bug.

## Storyboard as built (7 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–2.63 | **1 Hook — frame zero (candidate A)** | The family tile large in 3D, with the red counter card "length 11". **ONE EMOJI. / 11 CHARACTERS?** The counter pulses on "Eleven"; the tile wobbles on "Why?". The camera pushes in slightly. |
| 2.63–6.63 | **2 Four people + glue** | The tile glides back above an empty rack while the camera pulls back to a diagonal 3D view. On "four people" it pops, and the four person blocks (U+1F468, U+1F469, U+1F467, U+1F466) hop into their slots with squash on landing. On "invisible glue" three pale ZWJ tiles (`U+200D`) drop into the gaps, fading in from invisible. **4 PEOPLE + GLUE** |
| 6.63–8.22 | **3 Seven code points** | Blue numbers 1–7 pop over the blocks in order; the camera orbits slightly. **7 CODE POINTS** |
| 8.22–12.57 | **4 Two halves each** | The camera moves close to the man; a "JavaScript · UTF-16" card pops on "JavaScript". On "two" the man splits into two half-tiles, `D83D` and `DC68`. The camera pulls back while the other three people split. On "so length" numbers 1–11 count across the units, and a red "length 11" card lands on "eleven". **2 HALVES EACH**, then **LENGTH: 11** |
| 12.57–18.04 | **5 Proof** | The "Node 22 · our test" card shows `s =` (the family), then `s.length 11` on "length" and `graphemes 1` on "one emoji". On "Cut" a cleaver appears over the gap between unit 10 and unit 11 and drops on "ten". On "breaks" unit 11 (`DC66`) falls onto the desk face up. Unit 10 (`D83D`) turns red and shakes. The card flips to `s.slice(0, 10)`: the family of three + a red replacement diamond, "lone half D83D → U+FFFD". **LENGTH 11, 1 EMOJI**, then **CUT AT 10: BROKEN** |
| 18.04–21.61 | **6 Telegram** | Blue wipe. A paper slip "MessageEntity" with the verbatim offset/length descriptions, under a "Telegram Bot API" chip. "UTF-16 code units" is highlighted on "measures". The eleven unit tiles line up in front on "units". **UTF-16 UNITS** |
| 21.61–26.60 | **7 Payoff** | Blue wipe. A chat composer slides up with the family tile typed into it. A red "length 11" counter appears on "chat" and flips to green "graphemes 1" on "Count". On "never cut" a cleaver comes down on the emoji, bounces off its green boundary with a red ✕, and a green ✓ lands on "emoji". **COUNT WHAT PEOPLE SEE** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

**Motion (the "3D depth" feedback):**
- The rack is seen on a strong diagonal, so the nearest tiles are large and the row recedes into depth; tile sides, tops and shadows are visible.
- The camera moves with the story: it pulls back from the tile, moves close for the split, pulls back for the count and holds for the proof.
- **Physical beats:** hops with squash, tiles dropping into gaps, a tile splitting apart, a cleaver strike, a half-tile tumbling onto the desk, a counter flip, a bounce.
- Cameras were fitted with `fitcam.mjs` (principal point x 510) so the rack shots fill x 120–900.
- No moving lines, particles, rings, connectors, grid motion or camera bobbing.

## Provenance and licences
New this round:
- `src/scene.mjs` (with the `HOOK_VARIANT` A/B switch);
- `src/demo/emoji_test.mjs` and `src/demo/out/emoji-test.json`;
- `src/fitcam.mjs` (rewritten for the rack).

Reused from english-32:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `bbox.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261206, an 8-scene chord list in D major.

Licences and assets:
- No new npm or PyPI packages. The test uses only Node's built-ins. `@napi-rs/canvas` 1.1.0 is pinned as before.
- Family figures, tiles, the replacement diamond and all props: original drawings in code. No emoji font or platform emoji art.
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper with Systran's official conversions of Whisper base.en (revision `3d3d5de…`) and, as a second QA pass, small.en (`d1d751a…`), MIT.
- Music and SFX: original, synthesized by `mix.py`.

The documentation pages were only read. No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english33-01.mp4` · SHA256 `d4f347f4161f05fe319cf13bc1df97a8c89f8149c38f65f92e1ab427c2be1ff7` · 6,450,474 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one strong focal point, visual tension, spare large text, chosen at 160 px; the opening pays it off | Candidate A chosen over B at 160 px in a phone grid (above). Hook 4 words. Exported thumbnail 1080 × 1920, byte-identical to candidate A from the final scene (SHA256 `961819bdd67dff9fe063fb012c81581684bdb554cd06f3fde8e41f42b91c9d9c`). |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.52 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render counted at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~191 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 1.9 LU, **−3.3 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 16 groups pass: ink x 123–875, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels, every 2nd frame up to the CTA |
| edges / right-side controls | vital items inside x ≈ 100–920, above the bottom UI | Bright-object extents per shot, sampled every 0.2 s (wipes excluded): hook 224–867 / y ≤ 1481; people 135–905 / ≤ 1460; points 154–897 / ≤ 1414; proof 123–905 / ≤ 1500; Telegram 135–906 / ≤ 1488; payoff 152–884 / ≤ 1299. **Halves close-up (8.6–11.0 s):** the man and the first joiner sit at x 197–760, while the rest of the row recedes off the right edge (to x 1079). This is intentional close-up framing; those receding tiles carry nothing new at that moment. |
| narration (ASR on the final file) | intelligible | **base.en:** 67/73 matched, WER 9.6 %, mean start drift 0.12 s. Differences: "11" / "10" (number style), "Cut it 10" for "Cut at ten", "bought" for "bot" (cot–caught homophone in US English), "node", "TensorBlue". It also inserts a hallucinated "technology." in the music-only gap at 25.6 s. Low confidence: "One" (0.35), "Telegram's" (0.47). **small.en** (second pass): 67/73, WER 8.2 %, mean drift 0.06 s; the same number-style, "it" and "bought" differences; no insertion. No scripted word is missing in both. |
| audio identity | ASR-checked audio = final audio | both ASR passes ran on this exact file, after the final export (audio MD5 `38917aee22f1de8d22c2917a2ec2307a`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file (two sheets of 30, viewed), `qa/contact-sheet-1fps.png`, `qa/transitions.png` (22 frames decoded from the MP4), and stills of every shot |

**Fixed during the build/QA:**
1. **Narration length.** The first take overran to 30.76 s; L1 and L6 were shortened (above).
2. **3D depth.** The first rack was a flat, front-on row: small tiles and a mostly empty frame. It became a strong diagonal with real perspective, refitted with `fitcam.mjs` (margins x 135–880 for the orbiting shots).
3. **The hook-to-rack transition.** At first the camera swung about 70° while the people hopped, and they flew off the left edge. Now the tile glides back above the rack while the camera pulls back, and pops on "four people".
4. **Hook badge.** It drifted to x 964 during the push-in. The push-in was reduced, the hook camera moved to the rack's side, and the badge was moved to x 725 (≤ 905 throughout).
5. **Proof card.** A push-in at "Cut" lifted the card into the headline. The push-in was removed; the card sits at y ≈ 680–1065, below the headline.
6. **Payoff.** The composer reached x 1057 and was narrowed. The cleaver first rose into the headline; it is now smaller, starts lower and bounces less. It now faces the camera and has a handle, so it reads as a cleaver.
7. **Glue drop.** The joiners fell from high enough to cross "4 PEOPLE + GLUE"; the drop height went from 1.3 to 0.75.
8. **Telegram units strip.** It reached y 1556 and was moved up.
9. **Family drawing.** A fringe circle on the woman and the girl read as a blob and was removed.

**Known limits:**
- I can't listen here. Clarity rests on two ASR passes plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- The test measures JavaScript in Node; other languages and platforms count differently (for example, Python's `len` counts code points).
- The family glyph is our drawing, and the broken result's look is illustrative.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
