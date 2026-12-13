# English-37 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "showroom": generic rounded toy cars (no make, model, badge or grille), a five-column sales chart with a dashed baseline, four pawn buyers and a buyer pawn, a worry cloud with a briefcase and a lightning bolt, a turntable, a promise seal (rosette with a U-turn arrow), a briefcase, a 12-month ring, a U-turn floor arrow, an instanced car park, a table with buyer/car/worry tokens, a lens, "U.S. · JANUARY 2009" / "HYUNDAI · FEB 2009" / "HYUNDAI · 2009" chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Hyundai logo, wordmark, vehicle design or campaign imagery; no real person; the car park is illustrative, not one car per sale |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-13 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, ring glyphs |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Hyundai Motor America releases of 5 Jan 2009 and 3 Feb 2009 (via theautochannel.com), AP via NBC News (3 Feb 2009), WardsAuto (1 Mar 2009), AP via 6abc (21 Oct 2009), Hyundai Motor America release on PR Newswire (5 Jan 2010), The Truth About Cars reporting NPR (12 Jan 2010); URLs in `english37-30s-01.md` §4; read 2026-12-13 | Quoted briefly for reporting | Facts only; nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Hyundai" and "Hyundai Assurance" are named here only to report on how the programme worked. Werbens is not affiliated with Hyundai.
No Hyundai logo, wordmark, vehicle design or campaign imagery appears in the video, and no real person is depicted. No Blender (3D
software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
