# English-41 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "column": a generic Earth with clouds and a horizon glow, stars, a balloon and its load lines, a rounded white capsule with an open door, a step and a boom camera, a suited figure with a visor band and no face (and a parachute), a plain drink can with no logo, a ground station (a van with a LIVE panel and a dish, a tripod camera, a wall of 50 screens showing a generic feed icon or AD), date tiles OCT 9 / OCT 11 / OCT 14, phones, chat bubbles, rings, a signal beam, sparks and one chip (39 KM UP · 14 OCT 2012 · 1,357.6 KM/H · YOUTUBE RECORD) | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Red Bull logo, wordmark, can design, livery or capsule markings; no YouTube logo; no real capsule, suit or vehicle model; no real person's face or likeness (Felix Baumgartner is named for the documented jump and drawn only as a generic suited figure); the 30 phones and the chat bubbles illustrate the stream count and the buzz, the 50 screens stand for 50 countries, and the counters are story numbers |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-18 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption, tile + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, LIVE tags, date tiles, screens |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | YouTube Official Blog (14 Oct 2012); Sports Video Group (16 Oct 2012); Mashable (15 Oct 2012); Wikipedia "Red Bull Stratos", "Felix Baumgartner"; URLs in `english41-30s-01.md` §4 and `publishing-caption.txt`; read 2026-12-18 | Quoted briefly for reporting | Facts only; nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Red Bull", "Red Bull Stratos", "Red Bull Media House" and "YouTube" are named here only to report on the 2012 event. Werbens is not
affiliated with, sponsored or endorsed by Red Bull, YouTube or any brand or person named here. No logo, can design, livery or
broadcast footage appears in the video; the capsule, balloon, can, station and figure are generic, original shapes, and no real
person's face or likeness is shown. No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or
third-party scripts were used.
