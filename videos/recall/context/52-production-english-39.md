# 52 — English-39 (2026-12-15 batch 39): "Why is the hook loose?" (why a tape measure's end hook slides)

**Output:** `videos/recall/production/30s/2026-12-15-english-39/recall-30s-english39-01.mp4` + separate vertical thumbnail
`recall-30s-english39-01-thumbnail.png` (= frame 0 + Recall pill above the title, as E29–E38).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "Batch 39 • 2026-12-15-english-39 • recall. Produce one fresh 30-second English app video. How a tape measure locks and retracts
  using a spring and brake. Show the cutaway in the approved format. Check actual prior deliveries and substitute a verified fresh
  same-genre angle if needed."
- Keep the approved format and feedback; two truthful 160 px thumbnails, the stronger as frame zero (strong focal point, little text);
  immediate hook, animated proof, payoff and relevant app CTA; English voiceover and upper safe-area English captions only; original or
  licensed music below narration; 30.000 s 1080x1920 H.264/yuv420p + AAC; verify full decode, frames, audio and captions; commit and
  push the MP4 and first-frame thumbnail keeping prior deliveries; report commit and QA.

## Topic check → replaced (why)
The tape-measure lock and spring retraction **repeats E28** (2026-12-01, "What pulls it back in?": tape on a reel, coiled spring
between reel and post, lock shoe pinching the tape, unlock → spring rewinds). Replaced by a verified fresh angle in the same genre (an
everyday tool's hidden mechanism, in a cut-away): **why the hook on the end of a tape measure is loose** — riveted through slots, it
slides by its own thickness, so hook-on and butt-on readings both start at true zero. Nothing in F01–E38 covers the end hook, its slots
or true zero (E28 showed the hook only as the tape's end). Same object, different question (precedent: E37 after E13, E32 after E14).

## Order of work (facts)
- No prior work active (E38 complete and pushed, 2ab4804). Folder scaffolded from E38 (switch code removed); sources gathered by a
  research sub-agent while the narration and timeline were made.

## Final script (8 lines; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | Why is the hook loose? | 1.06 |
| l02 | 2.10 | It wiggles, but it isn't broken. It's loose on purpose. | 3.07 |
| l03 | 5.50 | The hook is riveted through slots, so it can slide. | 2.67 |
| l04 | 8.50 | And it slides as far as the hook is thick. | 1.97 |
| l05 | 10.90 | Hook it over an edge and pull. It slides out, so you measure from its inside face. | 4.71 |
| l06 | 16.10 | Push it against a wall. It slides in, so you measure from its outside face. | 4.32 |
| l07 | 20.80 | Either way, the reading starts at true zero. So the wiggle is fine. A bent hook isn't. | 5.12 |
| l08 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
("never bend it or fix it tight" had no source for "fix it tight" → l07 payoff reworded; final ASR clean.)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-15)
- **US 4,930,227** (Stanley, 1990) [full][verbatim]: slots in the hook, round holes in the tape; sliding "equivalent to the thickness of
  the hook"; pulled → "true zero measurement from its inside surface"; against a wall → "from its outer surface".
- **US 7,627,958 B2** (Fisco, 2009) [full][verbatim]: conventional hooks are riveted "through slots in this portion of the end hook";
  the travel "compensates for its thickness, giving a true zero … in both butt-on and hook-on conditions" (its own design slots the
  blade). **US 5,699,623** (Johnney) [full]: hook riveted "float-movable". **US 5,010,657** (Lufkin), **US 6,032,379** (Kyoto) [fetch]
  support; **US 9,032,639** (oversized round hole) and **US 4,466,194** (hinged hook) as other designs.
- **Fine Homebuilding** (Parish, 2004) [full][verbatim]: the hook moves "the distance of its own thickness"; "If that angle changes, the
  accuracy of the tape is diminished" (payoff). IFLScience quoting Stanley [fetch, quote verbatim]; Rockler (bent hook) support; OIML
  R 35-1 context only.
- **Facts vs assumptions:** one design drawn (slots in the hook); thickness and slide several times larger than real; one rivet on the
  cut line (real hooks usually two or three); blade drawn flat; café wiggle and bend exaggerated; no thickness figure claimed.

## CTA
Same verified wording as E13–E38: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A low 3/4 hero view of the cut-away hook, rivet in its glowing slot, lime ↔, graduated blade
  to the lime case; B the café performer wiggling the hook) compared at 160 px beside E36–E38 (`qa/frame0_candidates_phone_grid.png`);
  **A** chosen (one focal point with the slide shown; reads as a tape measure at 160 px; B's hook is a speck and the title sits on hair).
- **Colour code:** lime = cut outlines, free-space glow (slot, end gap), dashed zero line, arrows and brackets; light-steel cut faces;
  cream graduated blade; coral only for the bent hook.
- **Proof:** hook slides in/out → café wiggle (↔) → "rivet", "slot" → slide bracket = thickness bracket ("same") → hooked on a board and
  pulled, zero on the inside face → pushed on a wall, zero on the outside face → "true zero" both ways, wiggle fine, coral bent lip
  "bent = off". The hook slide is solved from the board/wall contact (h = clamp(−X, 0, T) pulling, clamp(T − X, 0, T) pushing); foley
  is timed from the renderer's events in `physics.json`.
- **Preview fixes:** solid-lime cut faces → light-steel with lime outlines; abstract bracket → shorter tab, one rivet, blade numbers,
  case; board/wall cut flush with the section plane; café tape kept in hand, camera raised; ~16 frame-0 camera tests (`--cam` flag).

## Skill adjustments learned this round
- A preview-only camera override (`--cam "tx,ty,tz,d,yaw,pitch,fov"`) makes frame-0 framing tests fast; pick the hero angle at 160 px.
- Clamp overlay boxes that ride on moving 3D pins to the label region in the overlay code rather than relying on pose timing.

## Progress
- 2026-12-15: topic replaced (E28 repeat); sources verified; l07 payoff reworded to sourced wording; hook cut-away + café wiggle; two
  frame-0 candidates (A chosen); preview passes; foley + mix; full render 1 24/25 (café arrow box past y 1460) → lift raised, then box
  clamped; two partial re-renders of frames 58–126 (determinism verified), re-mux; final QA 25/25; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- MP4 sha256 `1eb8502fdd9bca09dfc9acdc959297841848a1515339f0c6c6299a3e1ba080ff`, 4,266,161 bytes; thumbnail sha256
  `ae511541686d5bf1f57105670c578a0138c033edc43bd0abf9d7c3a7d0c96b39`.
- 25/25 automated checks; H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s; AAC-LC 48 kHz
  stereo; full decode with empty stderr; −14.6 LUFS, −1.5 dBTP, LRA 1.9, 0 clipped samples; voice over bed +15.7…+20.1 dB.
- ASR WER 0.0; narration sync within 0.1 ms on all 8 lines; 16 caption groups lead by 0.00–0.06 s, ≤ 2 lines, y 0–230 clear.
- Frame 0 = thumbnail (mean abs. diff 1.46/255 outside the pill rows); longest static run 37 frames (1.23 s); luma 37.3/76.8/125.8.
- Limits: audio not heard by ear; motion judged from decoded frames; one hook design shown; thickness, slide, wiggle and bend exaggerated.
