# 43 — Production 30s english28-01 (English): "Why does your blue dot point the wrong way between tall buildings?"

Batch 2026-12-01-english-28 ("NEXT EPISODE — English batch 28", authorized 1 December). Before this batch the container was
replaced: batch27's gitignored rendered frames were lost, so batch27 was re-rendered from its committed checkpoint (d53d5ea),
finished and pushed first as its own commit. No batch28 folder existed before. Workspace `production/30s/2026-12-01-english-28/`
· deliverables `ideaverse-30s-english28-01.mp4` + `ideaverse-30s-english28-01-thumbnail.png`. Free disk checked first (59 GB on
the new container). Style: accepted pilot-01 DOCKET identity (colours, DOCKET, caption pill, labels, voice, music engine, CTA
card) with new choreography: a street canyon. LIVE feedback applied: CTA exactly "Download the Ideaverse app."; icon re-checked
(unchanged); a non-obvious everyday mechanism with a documented, concrete fix — not an AI-usage tip.

## Topic check (all records read: context/09, 12–42; batch27 actually used Netflix artwork personalization, context/42)
- Proposed: "Why AI can find a beach photo even when nobody wrote beach in its filename" (semantic photo search; what the feature
  supports; a plausible wrong match).
- Already covered: **english09-01** (context/24, "Why photo search finds a dog no file name mentions") — same question and
  mechanism → replaced with a substantially different question.
- Chosen (same fixed genre): **Google Maps blue dot + camera localization** — why the dot points the wrong way between tall
  buildings (GPS reflections; compass skewed by metal) and how the camera fixes it (Visual Positioning: ML matches building
  outlines to Street View, ignores transient things); payoff: tap the blue dot → Calibrate. Not covered: english10-01 was the
  map's traffic/ETA prediction (different question and mechanism).

## Script (English, 72 words incl. CTA) — placements from ASR word timings
| id | start (s) | beat | line |
|---|---|---|---|
| s1 | 0.20 | hook | Why does your blue dot point the wrong way between tall buildings? |
| s2 | 3.90 | cause (documented) | GPS bounces off the walls, and metal throws off the compass. |
| s3 | 8.30 | turn | So the map can look through your camera instead. |
| s4 | 10.80 | mechanism | Machine learning matches building outlines to Street View images. |
| s5 | 15.00 | mechanism | It ignores trees and people, and fixes your position and direction. |
| s6 | 20.90 | payoff | If your beam is wide, tap the blue dot, then Calibrate, and aim at buildings across the street. |
| s7 | 27.20 | CTA | Download the Ideaverse app. |
All lines transcribed by base.en and small.en (punctuation aside). First draft (≈26.5 s of speech) tightened.

## Facts → sources (accessed 2026-12-01)
| claim | type | source |
|---|---|---|
| between tall buildings the blue dot can be wrong | documented | Google AI blog (11 Feb 2019), "Using Global Localization to Improve Navigation", https://research.google/blog/using-global-localization-to-improve-navigation/ — "in dense urban environments … it can be incredibly hard to pinpoint a geographic location due to low visibility to the sky and signals reflecting off of buildings. This can result in highly inaccurate placements on the map, meaning that your location could appear on the wrong side of the street, or even a few blocks away." Google Maps Help, https://support.google.com/maps/answer/2839911 — "If there's something between you and cell towers, like a parking garage or tall buildings, your blue dot might not be accurate." |
| GPS bounces off the walls | documented | Same blog — "signals reflecting off of buildings"; illustration caption "GPS signals bouncing off facades in an urban environment." |
| metal throws off the compass (point the wrong way) | documented | Same blog — GPS "can only determine the location of the device, not the orientation"; phone sensors "are easily skewed by magnetic objects such as cars, pipes, buildings, and even electrical wires inside the phone, resulting in errors that can be inaccurate by up to 180 degrees." |
| the map can look through your camera; ML matches building outlines to Street View images | documented | Same blog — "global localization, which combines Visual Positioning Service (VPS), Street View, and machine learning to more accurately identify position and orientation. Using the smartphone camera as a sensor"; VPS indexes "key visual features, such as the outline of buildings or bridges"; "VPS compares the features in imagery from the phone to those in the VPS index." |
| it ignores trees and people | documented | Same blog — machine learning "to automatically decide which features to pay attention to, prioritizing features that are likely to be permanent parts of the scene and ignoring things like trees, dynamic light movement, and construction"; Maps Help — "Point your phone camera at buildings and signs across the street instead of at trees or people." |
| fixes your position and direction | documented | Same blog — "identify position and orientation". |
| if your beam is wide, tap the blue dot, then Calibrate, and aim at buildings across the street | documented (current Help) | Maps Help 2839911 (Android/iOS) — "If your blue dot's beam is wide or points in the wrong direction, calibrate your compass"; "Improve the accuracy of your location with Lens … Tap the blue dot › Calibrate. Follow the on-screen instructions"; "Point your phone camera at buildings and signs across the street"; "Based on Street View availability, Maps may or may not open the Live View calibrator." |
| Ideaverse | — | Name + current Play icon only. No claim of any Ideaverse navigation feature. |
Noted, not narrated: the compass figure-8 calibration (Help); GPS accuracy "up to around 20 meters" (Help); camera calibration
needs Street View coverage and being outside. Illustrative (not measured): the street, buildings, ray paths, car, compass,
facade sketches and match lines, all phone screens (EXAMPLE; generic, not Google Maps' UI).

## Storyboard (cues.js)
1. 0–3.85 hook: high view of the canyon; the blue dot across the street with a wide beam swinging the wrong way; DOCKET on the
   right sidewalk; YOUR MAP SAYS / WRONG WAY (frame 0).
2. 3.85–8.15 satellites; rays hit facades and bounce to DOCKET; the dot jitters (SIGNALS BOUNCE); a car drops in, a compass over
   DOCKET spins (COMPASS THROWN OFF).
3. 8.15–10.6 DOCKET turns and raises the phone; facade outlines light up on the camera view (CAMERA VIEW).
4. 10.6–16.85 card: YOUR CAMERA ⇄ STREET VIEW with corner match lines (OUTLINES MATCHED); tree + person greyed (TREES + PEOPLE IGNORED).
5. 16.85–20.85 high side view: the dot slides to DOCKET; the beam narrows down the street (POSITION + DIRECTION).
6. 20.85–26.85 DOCKET's phone: wide beam → tap the dot → Calibrate → "Point at buildings across the street" → ✓ LOCATION UPDATED.
7. 26.85–30 CTA "Download the / [icon] Ideaverse app."
Thumbnail: the hook scene + "WRONG / WAY?".

## QA / status
- DELIVERED (2026-12-01): production/30s/2026-12-01-english-28/ideaverse-30s-english28-01.mp4, sha256
  4c8da47ccf9eee1cb66f32873553458ad6e8902ffd047ace9fa8712589ca68e3; thumbnail sha256 56a1a091…3e44. Details: that folder's QA.md + qa/.
- 30.000 s, 900 frames, H.264 High yuv420p 1080x1920 30 fps + AAC-LC 48 kHz stereo; full decode OK; −15.0 LUFS / −2.7 dBTP.
- ASR (base.en, final MP4): all 7 lines MATCH; no word outside a caption that shows it; caption pill x 104..896 y 282..458 SPEC PASS.
- Fixed after the full render: caption boundary 23.38 → 23.25 s ("then" heard at 23.33 s); frames 693–705 re-rendered.
- Not performed: listening by ear (ASR/loudness/spectrum only).
