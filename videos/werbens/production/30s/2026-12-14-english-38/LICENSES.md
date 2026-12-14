# English-38 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "goal meter" set: a glass tube on a plinth drawn to scale (full height = 18 million) with a ring every million, an 18M flag, a dashed record ring with a crown on a bracket, a mint fill, generic retweet tokens (a two-arrow loop in a mint coin), a teen pawn, a brand pawn (teal, white cap) with a megaphone, speech bubbles (token ? carton; 18M), a crowd of small pawns, four brand pawns with geometric heads, a nugget carton with lumpy amber nuggets, confetti, "TWITTER · APRIL 2017" / "RECORD SINCE 2014" / "MAY 2017" chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Wendy's or Twitter logo, mascot, colours, packaging or post art; no real person, handle or likeness; the tokens and crowd are illustrative, not one per retweet |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-14 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, ring glyphs |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Guinness World Records news (9 May 2017), TechCrunch (9 May 2017), Fortune (9 May 2017), Nation's Restaurant News (14 Apr 2017 and 9 May 2017), Wendy's #NuggsForCarter page (wendys.com); URLs in `english38-30s-01.md` §4; read 2026-12-14 | Quoted briefly for reporting | Facts only; nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Wendy's", "Twitter" and "#NuggsForCarter" are named here only to report on how the exchange worked. Werbens is not affiliated with
Wendy's, Twitter/X or Guinness World Records. No Wendy's or Twitter logo, mascot, colours, packaging or post art appears in the video,
and no real person, handle or likeness is depicted (the teen is a generic pawn and is not named). No Blender (3D
software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
