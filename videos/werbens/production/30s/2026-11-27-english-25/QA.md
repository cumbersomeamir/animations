# QA — Werbens English-25 30 s #01 "FIND YOUR NAME?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-11-27-english-25/werbens-30s-english25-01.mp4`
**sha256:** `498f69d957d3e1beb45ce8990db5dc674e3419e01b477fa379b9837f2d3a1966` · 15,089,443 bytes · checked 2026-11-29
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english25-01-thumbnail.png` (1080×1920; sha256 `7755287376cfeadd6d469e3a00dcced8b9341a5383ec4432697fd6e7a727d1b9`)
- `.jpg` (sha256 `44f550e083f7cb4d33f7a2a0e9c0ac0c043f4d7bc54ff06b7c3442902abb86d0`)

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch25 brief.
**Topic:** how Share a Coke turned the bottle into a search game (not covered before; see `context/41` §2).
**Note:** batch 26 was authorised while this episode was between render 1 and render 2; its assets were preserved and render 2
was completed in its own folder (see `context/41` §10).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written; `build/page-log.txt`: no console errors or warnings | PASS |

## 2. First frame + story structure + pacing (context/27 incl. §5)
**Frame 0** (`qa/frames/f000-firstframe.png`): a low, close view of the top two shelves of a cooler of original generic bottles
with first-name labels (TOM, AMY, BEN, LUCY, KAI / ADAM, IRIS, OMAR, MIA, JADE), a search ring on BEN; headline "FIND YOUR /
NAME?" (3 words, x 159–841, y 330–652) in the dark space above the cooler. No intro, no fade. Same image = thumbnail (+ logo row).

| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3 s | L1 "Why did people search the cooler for one bottle?" 0.15–2.45 s; the search ring darts from name to name. |
| Super hook | 3–5 s | L2 "Share a Coke swapped the logo for popular first names." 2.98–5.86 s; labels spin to a plain logo, then back to names in a wave. |
| Build-up + proof | 5–21 s | L3 6.39–9.49 s: continuous pull-back from the one cooler; five more rise on "150" → 6 × 25 = 150 bottles (150 NAMES). L4 9.98–12.94 s: the search light zigzags shelf by shelf, dimming checked names (THE SEARCH). L5 13.43–17.53 s: name cards rush past; SAM's stops and pops (YOUR NAME POPS); SAM's bottle slides out. L6 18.03–20.44 s: MIA glows, slides out, gets a ribbon (A GIFT). |
| Payoff | 21–27 s | L7 "Give shoppers something to find, and someone to give it to." 20.98–24.12 s: two-shot; find ring round SAM's bottle; the gift arcs to MIA (FIND + GIVE). |
| CTA | 27–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; stage sinks 26.25 s; logo tile 26.38–26.74 s; wordmark 27.55 s. |

**Claims:** campaign details from The Coca-Cola Company's own history page and 2014/2015/2025 releases (150 names in Australia;
logo swapped for first names; invitation to find your name and friends' names; built around giving a Coke to someone else); the
attention line is hedged and from Shapiro, Caldwell & Sorensen (1997); no launch year spoken (sources differ); no sales figures.

## 3. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines 0.46–0.51 s (2.88 s before the CTA).

**Final-mix ASR (Whisper base.en):** per-line windows L1 9/9 · L2 9/10 ("swapped the" → "swap the", final t merged) · L3 6/6 · L4 10/10
· L5 11/11 · L6 9/9 · L7 11/11 · L8 6/7 ("Werbens" → "Warbins", known; the name is on screen). Whole-mix transcript matches the
script apart from the same two words.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§6).

**Captions:** 11 groups (shortest 1.43 s), words brighten at their onsets (Whisper + `WORD_FIX` pins; `WORD_TEXT_FIX` restores
"swapped" and "shoppers").

**Audio:** −15.0 LUFS integrated, true peak −1.9 dBTP, LRA 2.9 LU, flat factor 0 (float mix/stems 0 NaN/Inf). Stems: voice −20.8,
music −31.6, foley −36.3 LUFS (established recipe: held pads, event-tied piano, synthesised foley; no loops).

## 4. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
| Element | Measured | Allowed |
|---|---|---|
| Caption pill | x 126–874, y 293–447 | x 100–900 / y 280–460 |
| Frame-0 headline | 13 frames, x 159–841, y 330–652 | x 100–900 / y 230–1500 |
| Big labels, wordmark, tagline | x 122–878, y 574–1456 | x 100–900 / y 560–1500 |

0 conflicts, 0 outside, 0 overlaps, never two big labels; nothing in y 0–300 except the pill's top edge. Labels carry a dark
drop-shadow halo for contrast over the busy cooler (colours unchanged). Result: PASS.

## 5. Brand (live app.werbens.com, re-checked 2026-11-27; `context/17`, `context/41` §3)
Dark-navy hero theme and app palette on the cooler, bottles, labels and pawns; the logo tile uses the unchanged app logo SVG
(sha256 816c1761…); wordmark Space Grotesk 700 with the 135° gradient. No Coca-Cola logo, red, contour bottle or typeface.

## 6. Visual review of the final MP4 (frames as stills; `qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`, `qa/contact-sheet.png`)
Inspected every move and the ending: frame 0; headline → caption; darting ring (1.0–2.7 s); labels to logo and back (3.2–5.5 s);
continuous pull-back (6.3–8.2 s); five coolers rise, wall of six (8.7–9.7 s); back to the cooler, search zigzag ending next to SAM
(10.2–12.7 s); name stream, SAM pops (14.0–17.3 s); SAM's card flies into the cooler, bottle out (17.7 s); MIA glows, out, ribbon
(18.2–20.2 s); two-shot, find ring, hand-over (22.0–24.0 s); stage sink, tile, wordmark, tagline (26.3–29.97 s). Objects in frame
through every move; no missing assets; the ending holds to the last frame.

**Render 1 was rejected after review** (moved to the scratchpad, not committed): its automated checks all passed (900-frame DOM 0
issues; ASR as above), but the pull-back finished early and left a tiny lone cooler in a dark frame at 7.0–8.2 s. Render 2 makes
the pull-back one continuous move that lands as the coolers rise; it is the delivered file.

## 7. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app.

## 8. Earlier outputs
All 27 earlier Werbens MP4s were re-hashed and are unchanged; nothing was deleted or overwritten.
