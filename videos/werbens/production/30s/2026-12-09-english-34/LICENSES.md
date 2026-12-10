# English-34 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative pub table: a round dark-wood table, two generic pint glasses of stout on plain teal beer mats, two speech bubbles (generic bird silhouettes, "?", "!", check marks), a clash spark, two generic game-bird cut-outs (no species claimed), three plain reference books, a record book with a generic laurel-and-star emblem (no title), a "1955" stamp, a room of small pub tables with question bubbles, two card-index boxes, fact cards, a tower of copies, an answer card, date chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Guinness harp, label, wordmark, real cover or book title |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-10 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, bubble glyphs |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Guinness World Records "Our story" (https://www.guinnessworldrecords.com/about-us/our-history) and timeline (https://www.guinnessworldrecords.com/about-us/our-story/timeline.html), read 2026-12-10 | Quoted briefly for reporting | Facts only (context/50 §4) |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Guinness" and "The Guinness Book of Records" are named here only to report on the history of the book. Werbens is not affiliated
with Guinness or Guinness World Records. No Guinness harp, label, wordmark, real cover or book title appears in the video, and no real
person is depicted. No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party scripts
were used.
