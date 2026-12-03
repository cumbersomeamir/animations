# 46 — English-30 (batch30, 2026-12-03) 30 s #01: "WILL IT BLEND?" (how Blendtec's Will It Blend? turned a demo into a repeatable series)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-03-english-30`.

Pre-edit checks:
- Batch 29's render was still in its QA chain when the brief arrived. It was allowed to finish first (per the brief) and was then
  delivered and pushed (c8c714d).
- No batch 30 existed: no `2026-12-03-english-30` folder and no context/46.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–31) and the app notes (context/17, 27) were read.
- The project was created from the english-29 skeleton including `.gitignore` and `src/assemble.py`. `npm ci
  --onnxruntime-node-install-cuda=skip` installed `node_modules` (gitignored).

Output:
- Video: `videos/werbens/production/30s/2026-12-03-english-30/werbens-30s-english30-01.mp4`.
- Thumbnail: `werbens-30s-english30-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark** (the
  winner of a two-candidate comparison, §7).

## 1. Brief (batch30, authorised 3 December 2026)
- **Topic:** how the original Blendtec *Will It Blend?* series turned demonstrations into repeatable marketing. Verify primary
  sources and match the current brand.
- **Thumbnail:** a bizarre object suspended over a blender, "WILL IT BLEND?".
  - Verify the actual topic history and the primary sources. If the topic repeats an earlier one, choose a substantially different
    subject and a fresh truthful cover.
  - Make two distinct frame-0 candidates and compare them at 160 px.
  - Art direction: one dominant subject, bold silhouette, high contrast, a very large 2–5 word hook, and an immediate payoff in the
    opening scene.
- **Keep:** approved app visuals, branding and feedback; English voiceover and captions; licensed/original music; safe text
  placement; purposeful motion; a brief app CTA.
- **Deliver:** a real 30.000 s 1080×1920 H.264/yuv420p AAC MP4, with full decode and QA, a first-frame thumbnail and source notes.
  No paid APIs, Blender or social publishing.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept
**Search:** `context/` and `production/` for blend, Blendtec, demo/demonstration, series, repeatable, format. No episode covers a
recurring demonstration series.

**Nearest episodes:**
- #05 Hindi-03, "show it working, not adjectives": a single product demo instead of claims.
- #17 English-15, "TRY BEATS TELL?": free samples.

**What is new here:** the format itself as the marketing asset. One standing question, a new object each episode and a verdict you
can see, repeated for years. That is materially different from both episodes above.

## 3. Brand re-check (facts; 2026-12-03, batch30)
Live `https://app.werbens.com/` (HTTP 200 → `/app`; scratchpad `appweb-dl-1203`, same check script as batch 29):
- The computed-colour table, fonts (Manrope / Space Grotesk) and logo URL are identical to the 2026-12-02 snapshot.
- The logo `werbens-logo.svg` sha256 816c1761… is byte-identical to yesterday's download and to the committed copy.

## 4. Facts used (verified 2026-12-03 from primary sources) — tagged
Sources are Blendtec's own pages, read with a fetch agent (verbatim quotes). www.willitblend.com did not resolve (DNS) and was not
worked around; no archive copies were used.
1. **Blendtec, "About Us"** (https://blendtec.com/pages/about; no date; footer © 2026):
   - "In October _Will It Blend?_ debuted on YouTube. With just a $50 budget, five videos were created and posted online. Six days
     and six million views later, Tom was thrust into stardom."
   - "The series has won a number of awards, including a Clio award."
2. **Blendtec blog, "Q&A with Tom Dickson – Part 2"** (https://blendtec.com/blog/qa-with-tom-dickson-part-2-2; dated Jan 04, 2013;
   an interview with "Blendtec founder/owner Tom Dickson"):
   - "_Will It Blend?_ was developed accidentally in 2006 by a new marketing director."
   - "George, the marketing director, discovered some of the wacky things I was doing to my blenders."
   - "Six days later, we had six million views on YouTube."
   - "Six years, 120+ videos, and 219 million views later" (as of the 2013 post, reported by Tom Dickson).
   - "The essence of _Will It Blend?_ is to prove to the world that this blender can blend literally anything."
   - "a wonderful way to take our message to many different audiences with minimal cost."
3. **Blendtec, "Will It Blend?" page** (https://www.blendtec.com/pages/will-it-blend): "That is the question!"; "blending everything
   from rake handles to the iPhone 11!" (used only to confirm the format and the kinds of objects).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "Will it blend? Blendtec tried it on everything." | **Documented, rounded** (the series' question; "blending everything from rake handles to the iPhone 11!"; "can blend literally anything") | 2, 3 |
| L2 | "In 2006, its founder began blending odd things on camera." | **Documented** (2006; the founder/owner Tom Dickson; "wacky things I was doing to my blenders" filmed for the series) | 2 |
| L3 | "The first five videos cost $50." | **Documented** ("With just a $50 budget, five videos were created") | 1 |
| L4 | "Six days later: six million views." | **Documented** (both pages) | 1, 2 |
| L5 | "Each episode: same question, new object, a verdict you can see." | **Interpretation of the format** (the standing question, a new object, the visible result) | 2, 3 |
| L6 | "6 years on: over 120 videos, 219 million views." | **Documented, as reported by Blendtec's founder in Jan 2013** ("Six years, 120+ videos, and 219 million views later") | 2 |
| L7 | "Turn your demo into a question people want answered again." | **Practical advice** — not a measured result | — |
| — | blender, phone, golf ball, marbles, can, rake handle, clapperboard "2006", camera, figure in a lab coat, tiles, day tiles, $50 tag, wall, product, people | **Illustration** | Original props. Generic blender (no Blendtec logo, colours or jar shape); a generic phone with no brand. The figure is a generic pawn standing in for the founder (not a likeness). The day tiles show the "six days". The wall shows 120 tiles (the source says "120+"). |

**Not used:**
- the October start month without a year on the About page (the Q&A gives 2006);
- the "For over 30 years…" line on the series page (it is about Tom Dickson testing blenders, not about the series);
- the Clio award and the TV appearances (true but not needed);
- the marketing director's name (not needed);
- any sales figures (none are given in the sources).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- "asked" was heard as "asks" in a first L1 draft, so L1 was rephrased.
- "$50" and "6" are written as digits in the captions and spoken through the `say` field ("fifty dollars", "Six").
- Narration-only ASR (Whisper base.en): L1–L7 match; L8 "Werbens" → "Warbins" (known).
- `WORD_FIX` pins onsets in L1, L2, L3, L5 and L6 from the voiced segments of the envelope (Whisper drifted, e.g. "2006" and
  "videos" in L6).
- `words_fix.mjs` now ends each pinned word at the next onset, as its header always said.

## 6. Final script (= final transcript) — 67 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WILL IT / BLEND?) | L1 | 0.15–2.58 | Will it blend? Blendtec tried it on everything. |
| Super hook | L2 | 3.43–7.49 | In 2006, its founder began blending odd things on camera. |
| Build-up | L3 | 8.03–10.17 | The first five videos cost $50. |
| Build-up (result) | L4 | 10.68–12.88 | Six days later: six million views. |
| Proof (format) | L5 | 13.38–17.28 | Each episode: same question, new object, a verdict you can see. |
| Proof (scale) | L6 | 17.78–22.38 | 6 years on: over 120 videos, 219 million views. |
| Payoff | L7 | 22.88–26.10 | Turn your demo into a question people want answered again. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail art direction:**
- one dominant subject: an ordinary phone hanging tilted over an open blender jar;
- bold silhouette: the dark phone and blender against a large mint back-light halo;
- high contrast and a restrained palette (navy, teal, mint, white);
- the hook "WILL IT / BLEND?" at 210 px (3 words) on clear dark ground above the phone.

**Two candidates, compared at 160 px.** Both framings were solved with a projection script so that the hook band (y 330–777) stays
clear, the phone top sits at y ≈ 830 and the blender base at y ≈ 1650. Both were rendered and set at 160 px in a phone grid with the
four previous thumbnails.
- **A** (3/4 from above, softer halo): busier. The tripod camera intruded at the right edge, and the silhouette was weaker.
- **B** (frontal, strongly back-lit) won. At 160 px it gives the clearest silhouette and separation.
- **How B was reached:**
  - The first round also showed that the original jar read as a mug, so the handle became a blender-style grip, the jar got taller,
    and the phone got bigger.
  - The tripod camera was moved out of frame 0.
  - The halo was lowered behind the jar and phone, away from the hook.
- Only the winner is exported; the comparison images stayed in the scratchpad. `qa/thumbnail-phone-grid.png` shows the winner among
  recent covers.

**The opening pays off the thumbnail.** The phone drops on "blend?" (0.42–0.62 s), the blades spin, it breaks into shards that
swirl, and grey dust fills the jar with a puff of smoke. A golf ball, marbles and a can arc in on "tried", "it" and "everything".

**One visual idea per shot / tangible mechanism:**
- the set: a clapperboard reading 2006 claps, the founder figure appears, a rake handle is chewed down, and REC lights on "camera";
- five tiles fly out of the camera lens, and a $50 tag swings in;
- six day tiles light up, and views stream into the tiles (6M VIEWS);
- the format loop: the same WILL IT BLEND? card, a carousel turns to a new object, it drops, and the dust is the verdict
  (SAME QUESTION);
- the wall grows from the first five to 120, and it glows on "219 million views" (219M VIEWS);
- your product takes the blender's place with a "WILL IT …?" card, people gather, and a loop arrow circles it (REPEATABLE).

**New camera grammar ("the test bench"):** the phone over the jar → into the jar → the procession → pull back to the set → over the
tripod camera → up to the tiles → down to the jar's format loop → back to the growing wall → down to your demo.

**Minimal large text:** four labels (6M VIEWS · SAME QUESTION · 219M VIEWS · REPEATABLE), one at a time, with a dark halo. "$50" is
carried by the in-scene tag instead of a label.

**Brand:** dark-navy app theme and palette; the CTA tile is the unchanged app logo SVG; the wordmark is Space Grotesk 700 with the
gradient.

## 8. Storyboard (as built; `src/timeline.js`)
| Section | Time | Camera | Action | Sound |
|---|---|---|---|---|
| Frame 0 + hook | 0–3.3 s | frontal back-lit → into the jar → wider | the phone drops on "blend?" (0.42–0.62 s); shards swirl, dust fills, smoke puffs; golf ball, marbles, can arc in on "tried / it / everything" | fall air, clank, motor, clatter, puffs |
| Super hook | 3.3–7.9 s | pull back to the set; over the tripod camera | clapperboard 2006 slides in and claps (4.62 s); the founder figure pops up on "founder"; the blender runs on "blending"; a rake handle is chewed down on "odd things"; REC on "camera" | slide, snap, whoosh, motor, creak, beep |
| Build-up | 7.9–13.3 s | up to the tiles | five tiles fly out of the lens on "first five videos" (lens flashes); the $50 tag swings in on "$50"; six day tiles light on "six days later"; views stream in on "six million views" (6M VIEWS) | cards, tag, flips, riser, plinks |
| Proof (format) | 13.3–17.6 s | down to the jar | WILL IT BLEND? card on "each episode", pulses on "same question" (SAME QUESTION); the carousel turns on "new object"; the can drops on "a verdict"; the dust and a puff on "you can see" | whoosh, glow, roll, clank, motor, puff |
| Proof (scale) | 17.2–22.6 s | up from the jar to the wall → pull back (W1 at 19.9 s) | the five tiles drop in ahead of the camera and lead it to the wall slots (17.15–17.9 s); the wall grows from "6", inner ring first, and is complete on "120 videos"; it glows on "219 million views" (219M VIEWS); no wall tile ever sits behind the caption pill | whoosh, plinks, shimmer, tag |
| Payoff | 22.6–26.25 s | crane down to the bench | the wall sweeps away top-down as the crane would carry it into the caption band (gone by 23.2 s); the blender sinks and your product rises on "turn your demo"; a WILL IT …? card on "question"; people gather on "people"; a loop arrow on "answered again" (REPEATABLE) | sink, pop, tag, plops, zip |
| CTA | 26.25–30 s | to the CTA tile | the payoff props clear; the stage sinks; the logo tile pops up 26.38–26.74 s; the wordmark appears at 27.55 s | slide, tile thud, closing chord |

## 9. QA (final export = render 2; details in `production/30s/2026-12-03-english-30/QA.md`)
- **File:** `werbens-30s-english30-01.mp4`, sha256 `3b2d2e7811956705ce1d1572d7a276023cd025865881f7ce79d9b02824da09db`, 8,802,847 bytes.
- **Streams:** 30.000 s (format / video / audio); 900 decoded frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo.
- **Decode:** full decode with `-xerror` gave 0 errors.
- **Audio:** −15.0 LUFS, true peak −2.0 dBFS, LRA 2.5 LU; 0 NaN/Inf in the float mix and stems.
- **ASR of the final mix:** L1–L7 word for word; L8 "Werbens" → "Warbins"/"Wurbans" (the known limit).
- **DOM, all 900 frames:** 0 issues.
  - caption pill y 293–447, lines y 309–429;
  - headline in 13 frames, y 330–777;
  - labels y 574–1456;
  - no label under the caption, no overlaps.
- **Thumbnail:** frame 0 + logo row (sha256 379229b3…). It was re-rendered before render 2 and is byte-identical; `qa/thumbnail-phone-grid.png`.
- **Render 1 was rejected after a frame review** (scratchpad only; sha256 66586e6f…):
  - 17.65–17.85 s was nearly empty (the camera crossed from the jar to the wall before the tiles arrived);
  - wall tiles sat behind the semi-transparent caption pill at about 18.9–19.5 s and 22.8–26.3 s.
- **Render 2 fixes both:**
  - the five tiles drop in ahead of the camera;
  - the wall grows from "6" (inner ring first) and the camera pulls back sooner, so it is complete on "120 videos";
  - each wall tile's appearance and collapse is gated by its projected top edge along the camera path, so no tile ever sits behind
    the pill (a top-down sweep before the payoff);
  - the foley was moved to the new beats and the mix re-normalised.
- **Frame evidence:** `qa/cuts.png` (17.20–18.47 s) and `qa/cuts-b.png` (22.27–23.53 s), every second frame.
- **Not performed:** no human listening, no real-time viewing, no phone/platform test.
- **Earlier outputs:** all 32 earlier Werbens MP4s match their committed blobs.

## 10. Progress / provenance log (this round)
1. Waited for batch 29's QA chain (render 2 → qa.sh → qa_dom 1 → asr_mix: EXIT 0), then finished and pushed batch 29 (c8c714d).
2. Topic check → not covered; kept (§2).
3. Sources (§4): Blendtec's About page, its Jan 2013 Q&A with Tom Dickson and its Will It Blend? page, read via a fetch agent;
   www.willitblend.com did not resolve (not worked around).
4. Project created from the english-29 skeleton (including `.gitignore`); `npm ci --onnxruntime-node-install-cuda=skip`.
5. `node src/tts.mjs` (L1 rephrased after "asks"; `say` fields for $50 and 6) → `node src/words.mjs` → `WORD_FIX` pins →
   `node src/words_fix.mjs`.
6. Brand re-check (§3) with the batch-29 script.
7. Timeline, audio (new synthesised blender `motor` foley), scene props and frame. Frame-0 candidates: first round (A low, B
   top-down: B collided with the hook, the jar read as a mug), then solved framings A (3/4) and B (frontal back-lit) compared at
   160 px; B chosen.
8. Stills passes `build/s1`–`build/s6`:
   - the founder figure exits after "camera";
   - the five tiles are laid out 3 + 2 to fit the portrait frame, and leave the lens on "first" with a flash;
   - the $50 HUD label was dropped in favour of the tag;
   - the format-loop camera is closer, with bigger carousel objects and the card below the label band;
   - the next objects keep waiting after the verdict;
   - the five tiles park above the frame and then drop into the wall;
   - the wall grows earlier, from a close start;
   - the people stand closer;
   - the payoff props clear before the CTA tile.
   A mid-line `//` comment that would have swallowed the founder's visibility was caught by the new grep check before any render.
9. `node src/qa_dom.mjs 3` → 0 issues; thumbnail exported; `qa/thumbnail-phone-grid.png`; README / LICENSES / publishing caption /
   qa.sh (40 beat frames, tile 10x4) / build.sh for english-30; checkpoint 221efee pushed.
10. Render 1 (`node src/render.mjs --video`, 456.1 s), mux, `bash qa.sh`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs …`: EXIT 0.
    The frame review rejected it (§9). The fix was planned with projection scripts in the scratchpad (`tools30/tilepath.mjs`,
    `bandcheck.mjs`, `clear.mjs`, `gone.mjs`): earlier `wallIn`, `wall` growth by distance^1.5, W1 at 19.9 s, and the `bandTimes`
    caption-band gate for wall tiles. Stills passes `build/s7`–`build/s11`.
11. Two slips were caught before render 2:
    - `FPS` was used in the scene part but is not imported into the scene module; the page threw at init and the stills run hung, so
      it was replaced by the literal 30;
    - one missing parenthesis was found at the next run and fixed.
    `node src/audio.mjs` was re-run for the moved foley (−15.0 LUFS).
12. Render 2 (450.5 s) → mux → qa.sh → qa_dom 1 (0 issues) → asr_mix: EXIT 0. The thumbnail re-render is byte-identical. QA.md written;
    render 1 kept in the scratchpad (`english30-render1-superseded/`).

**Lesson:** a part file can only use names the scene module defines or imports (`T`, `CAPTIONS`, `HIGHLIGHT` from timeline.js; not
`FPS`). If a stills run prints nothing for more than a minute, look for "scene failed to init".
