# English-36 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "sketch studio": two teal easels with off-white paper boards, two pencil portraits of one invented woman drawn stroke by stroke (sketch 1 heavier and frowning, sketch 2 lighter and smiling), a teal hex pencil, a pleated teal curtain on a mint rail, a stool, three generic pawn people (the woman with an ink bob, a stranger, a viewer), description bubbles with doodled faces and scribble lines, number badges, a ≠ sign, a clock, sparkles, a check, an instanced field of phones showing the two sketches, a "!" claim burst, compare arrows, "DOVE · 2013" / "UNILEVER · MAY 2013" chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Dove logo, wordmark or campaign imagery; no real person and no real sketch from the film; the phones are illustrative, not one per view |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-12 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, badge and bubble glyphs |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Dove press release on PR Newswire, 16 April 2013 (https://www.prnewswire.com/news-releases/fbi-trained-forensic-artist-conducts-a-social-experiment-to-illustrate-the-ongoing-struggle-women-have-with-recognizing-their-own-beauty-203274031.html) and AFP via phys.org, 20 May 2013 (https://phys.org/news/2013-05-dove-most-watched-online-ad-unilever.html), read 2026-12-12 | Quoted briefly for reporting | Facts only (context/52 §4); nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Dove", "Real Beauty Sketches" and "Unilever" are named here only to report on how the campaign worked. Werbens is not affiliated with
Dove or Unilever. No Dove logo, wordmark or campaign imagery appears in the video, no real person is depicted, and neither portrait is
a copy of a sketch from the film. No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party
scripts were used.
