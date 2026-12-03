# English-30 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative test bench: a generic blender (dark base, dial, glass jar, grip, blades; no Blendtec logo, colours or jar design), a generic unbranded phone with shards and dust, a golf ball, marbles, a plain can, a rake handle, a clapperboard reading "2006 / TAKE 1", a generic pawn figure in goggles standing in for the founder (not a likeness), a tripod camera with a REC light, generic video tiles, a "$50" tag, six day tiles, view particles, "WILL IT BLEND?" / "WILL IT …?" cards (the series' title used as a factual reference), a wall of 120 tiles, a generic product box, pawn people and a loop arrow; no real people, photos, videos, footage or platform logos; studio sweep, lights, camera, captions, headline, labels | Original procedural code in `src/` (Three.js geometry/textures built at render time) | Original work for Werbens | Rendered video + thumbnail |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-03 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + tag fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chip text |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Blendtec's own pages: "About Us", the blog post "Q&A with Tom Dickson – Part 2" (Jan 4, 2013) and the "Will It Blend?" page; www.willitblend.com did not resolve and was not worked around — cited, short quotes, no Blendtec assets or footage used | Citation / short quotation | Script accuracy, publishing copy |
| Score + foley | Synthesised in `src/audio.mjs` (incl. a synthesised blender motor) | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Will It Blend?" is Blendtec's series title; it is named here only to report on the series. Werbens is not affiliated with Blendtec.
No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
