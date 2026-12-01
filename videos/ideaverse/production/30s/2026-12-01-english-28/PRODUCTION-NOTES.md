# Production notes — Ideaverse 30s english28-01 (English, lesson style, 2026-12-01 brief + first-frame rule)
Why the blue dot points the wrong way between tall buildings: GPS signals bounce off the walls and metal throws off the
compass, so the map can look through your camera instead — machine learning matches building outlines to Street View images,
ignores trees and people, and fixes your position and direction. Payoff: if your beam is wide, tap the blue dot, then
Calibrate, and aim at buildings across the street. Record context/43.
Proposed topic (AI photo search finding a beach photo with no "beach" in the filename) replaced: it repeats english09-01
(context/24, "Why photo search finds a dog no file name mentions").
- New setting (choreography varied, identity kept): a street canyon of tall lit blocks on the newsroom floor with a map-style
  ground; DOCKET on the right sidewalk; the blue dot, its accuracy circle and beam drawn on the ground.
- Beats: 0–3.85 hook (high view: the blue dot across the street, wide beam swinging the wrong way; YOUR MAP SAYS / WRONG WAY) ·
  3.85–8.15 satellites; amber signal rays hit the facades and bounce down to DOCKET; the dot jitters (SIGNALS BOUNCE); a parked
  car drops in, a compass over DOCKET spins (COMPASS THROWN OFF) · 8.15–10.6 DOCKET turns and raises the phone; the camera view
  shows facades whose outlines light up (CAMERA VIEW) · 10.6–16.85 card: YOUR CAMERA vs STREET VIEW, corner-to-corner match lines
  (OUTLINES MATCHED); a tree and a person greyed (TREES + PEOPLE IGNORED) · 16.85–20.85 high side view: the dot slides to DOCKET,
  the beam narrows down the street (POSITION + DIRECTION) · 20.85–26.85 DOCKET's phone: wide beam → tap the blue dot → "Accuracy
  is low · Calibrate" → camera view "Point at buildings across the street" → ✓ LOCATION UPDATED, narrow beam (WIDE BEAM?
  CALIBRATE → AIM AT BUILDINGS) · CTA.
- Illustrative: the street, buildings, ray paths, car, compass, the facade sketches and match lines, and every phone screen
  (EXAMPLE; generic, not Google Maps' UI). The corrected dot is drawn just beside DOCKET so it stays visible.
- Thumbnail: `render.mjs --thumb` (hook scene + "WRONG / WAY?").
- Session note: the container was replaced before this batch; node packages, the Python venv (faster-whisper 1.1.1, kokoro-onnx
  0.6.1) and the pinned Kokoro model were re-installed (voice verified bit-identical to batch27's committed narration).
- Commands: build.sh (PY + KOKORO_DIR with af_bella.bin + am_puck.bin; 7 narration clips), qa.sh (ASRPY=<python with faster-whisper>).
