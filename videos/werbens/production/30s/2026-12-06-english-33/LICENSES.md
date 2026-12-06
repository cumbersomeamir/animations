# English-33 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative packing bench: a generic retail pack (printed card backer with a hang slot, a clear clamshell, a generic teal portable speaker, two plastic-coated wire ties), generic scissors, plain kraft boxes with a lid, tear strip and pull tab, a generic recycling mark (three arrows), a generic check seal (not Amazon's "Certified Frustration-Free" logo), a blank shipping label (bars only), 19 small boxes, an extra shipping box, a wall of shipping boxes, a taped package, a "rage" burst, 2008 / BY 2017 chips | Built in this project (`src/scene_props.part.js`, `src/scene_frame.part.js`) | Original work | All scenes |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-06 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Amazon press releases (press.aboutamazon.com): Nov 2008 (launch), Nov 16, 2009 (certification program), Dec 5, 2013 (200,000 products), Nov 21, 2017 (10th holiday season; 307 million boxes) | Quoted briefly for reporting | Facts only (context/49 §4) |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Amazon" and "Frustration-Free Packaging" are named here only to report on the program. Werbens is not affiliated with Amazon. No
Amazon logo, smile arrow, box print, certification logo or real product appears in the video. No Blender (3D software), paid APIs,
subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
