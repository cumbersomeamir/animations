# English-39 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "turntable" set: a round table with a central pillar and four low divider walls, plinths, generic brick-built models (a gable-roofed house, a rocket, a tree, a car, a robot) made of plain coloured bricks with studs, fan pawns, team pawns (teal, white headband), an instanced crowd, hearts, a counter sign (♥ and a number), a ghost box and "?", a review desk with 75 small models, lifts, check badges and a scan light, a folding box with a lid and a house-and-heart picture, coins, sparks, "LEGO IDEAS" / "THIRD 2025 REVIEW" chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no LEGO logo, wordmark, minifigure, real set, box art, packaging or brick moulding detail (no logo on studs); no real fan designer, project, person or likeness; the hearts and crowd are illustrative, not one per vote |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-14 re-check; the live site returned HTTP 402 on 2026-12-15) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, sign digits |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Wikipedia "Lego Ideas"; Brickset (14 Jul 2026, 27 Apr 2026, 23 Jun 2025); LEGO help-page summary (web search); URLs in `english39-30s-01.md` §4; read 2026-12-15 | Quoted briefly for reporting | Facts only; nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"LEGO" and "LEGO Ideas" are named here only to report on how the programme works. Werbens is not affiliated with, sponsored or
endorsed by the LEGO Group. No LEGO logo, minifigure, real set, box art or packaging appears in the video; the brick models are
generic, original shapes, and no real fan designer, project or person is depicted or named. No Blender (3D software), paid APIs,
subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
