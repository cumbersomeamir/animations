# 10: Educational progress (Pilot 01)

## Status of earlier work (checked 2026-11-02 before starting)
- 30s production video: complete and committed (`750aeed`), `videos/meshline/output/meshline-30s.mp4`.
- 15s text-message test: complete and committed (`f5eb10f`), `videos/meshline/tests/15s/meshline-15s-test.mp4`.
- The working tree was clean, so nothing needed checkpointing. Neither item was touched or relabelled.

## Verified facts (sources: `education/pilot-01/research/claims.md`)
- T-Mobile (2026-03-26): bars show signal strength, not how busy the network is or how much capacity is available. Full bars can still mean slow speeds in crowded places like stadiums, and high demand can slow speeds even with strong signal.
- Three UK and Vodafone UK (2026): temporary masts (COWs) add capacity where thousands of people use their phones at once.
- Wikipedia, "Mobile cell sites": COWs provide capacity for short-term demand at special events.
- The Guardian (2023) is recorded only as an unverified secondary source (404); no claim relies on it.

## Creative choices
- Cast: Bix (sphere body, four-bar crest = signal) and Dot (packet cube).
- World: a transparent glass city concert, hand-projected 3D on canvas.
- Radio paths converge on one tower. A FIFO queue spirals the mast with four gate lanes; μ = 4/s is illustrative.
- Bars vs throughput: the handheld meter and the city board.
- Camera: A (medium) → B (low angle along the radio path) → C (crane reveal) → D (return, takeaway plaque).
- Voice: Kokoro blend 0.7 `af_bella` + 0.3 `am_puck`, speed 0.98.
- Score: D-dorian marimba and pad. SFX are tied to cues.

## Provenance / adaptations
- `animation-direction` (local skill), applied: storyboard with action verbs first; a rig with clear silhouette, poses and facial cues; anticipation → action → impact → recovery; props for cause and effect; the verify loop (stills → boundary frames → contact sheet → ffprobe → full decode).
  - Adaptation: an original sphere/crest performer instead of a stickman, as the brief asked.
- `text-message-animation`: not used (wrong medium). Only the frame-driven loading-indicator idea carries over.
- Rendering: original Node code on `@napi-rs/canvas`. No Three.js, Blender or paid APIs. 3D is a hand-written pinhole projection (`src/core.mjs`).
- Instagram references: not viewed; the user's description was used only as a quality bar.

## Render / QA state: complete
- Output: `videos/meshline/education/pilot-01/meshline-education-pilot-01.mp4`, sha256 `a5bdbb97de1241d5adc470bb6eaac352f6c788ae69d1e4d28e339d76b1021256`.
- Format: 15.000 s, 450 frames, 1080x1920, 30 fps, H.264 High + AAC LC 48 kHz.
- Full decode clean. No black or freeze. −15.0 LUFS, −3.0 dBTP. Voice/bed (speech band) +9.1 / +14.2 / +11.7 / +10.0 dB.
- Contact sheet (31 frames) and boundary sheet (22 frames) inspected. 10 defects fixed (see `education/pilot-01/QA.md`).
- Commands (from `education/pilot-01`):
  - `npm ci`
  - `PY=<py with numpy+scipy> scripts/build.sh`
  - `scripts/qa.sh`

## Next action
- Await user feedback on Pilot 01: the character, pacing and accuracy framing.
- Then pick episode 2 from the 10-title list in `08-educational-strategy.md` and reuse `src/cast.mjs`, `src/core.mjs` and the build/QA scripts in a new `education/pilot-02/`.

## Batch 2026-11-02-pre-reset: 10s style test (S14 Transit Map). Done.
- Output: `videos/meshline/tests/10s/pre-reset-2026-11-02/meshline-10s-test.mp4`, sha256 in `qa/sha256.txt`.
- Format: 10.000 s, 300 frames, 1080x1920, 30 fps, H.264 + AAC. Full decode OK. −14.0 LUFS / −3.3 dBTP.
- Voice: Meshline Kokoro blend (0.7 af_bella + 0.3 am_puck, 0.98, en-us). Claim reused from pilot 01 (T-Mobile source).
- Unresolved: no ASR or listening check; caption plate sits slightly outside the 350–460 band; beat-1 labels are small; no depth of field. See the folder's `QA.md`.
- Earlier 15s, 30s and pilot-01 work was untouched.
- QA fix pass: all four signal bars are now bright with "signal: full", and the illustrative note is kept in frame. New sha256 `fd3f2a4dc62332c67a03692d2aab20c1b8e43a8d4059938fb799fd3728332e00`.

## Production round production-30s-2026-11-02: complete
- See `11-production-format.md` (durable format) and `12-production-30s-01.md` (brief, script, storyboard, QA). Output sha256 `99ac6725f731772bc74b3d3717ba21c965af3f939715f2fd15f9048a5edd8578`.

## Production batch production-30s-2026-11-02-batch-02: complete
- See `13-production-30s-02.md`; output sha256 `1fb50fb7bc2a554f9c710a28a8ed45cb377bdbbdb1b26bde92e42afa753ea47c`. Format and feedback updated in `11-production-format.md`.

## Production 2026-11-03 store-and-forward: complete
- See `14-production-30s-store-forward-01.md`; output sha256 `9ed0380683c235e840ee61e025a0444fe7b60d3cdc8b82ca43abe0a5a35e05a5`. Style recipe re-confirmed in `11-production-format.md`.

## Production 2026-11-03 round 02 (direct radio vs network route): complete
- See `15-production-30s-round02-01.md`; output sha256 `365aa20ed90fa09179b06c15957f16873a613322014cd3ce98de4674b950f64c`. The episode log and the CTA feedback are recorded in `11-production-format.md`.

## Production 2026-11-03 Hindi batch 03 (airplane mode, Hindi): complete
- See `16-production-30s-hindi03-01.md`; output sha256 `3fcc05cb73dfe1cc81e11edb270b6870ffb780331d081179bc57ea813207650a`. The topic swap (concert/full bars was already covered) and the Hindi rules are recorded in `11-production-format.md`.

## Production 2026-11-04 Hindi batch 04 (GPS without mobile data, offline maps): complete
- See `17-production-30s-hindi04-01.md`; output sha256 `5239f66af914a1454115cdd74cae91c6a0f5e3a4e9f2ceea2c81f79006326a25`. The episode log and skill adjustments are in `11-production-format.md`.

## Production 2026-11-05-feedback-05 (Hindi, Bluetooth headphones behind a thick wall): complete
- See `18-production-30s-feedback05-01.md`; output sha256 `7ba35b646d94a35f6d446cb823f6afa8db338dca3d8e5189ddce6939e43c5099`.

## Production 2026-11-06-english-06 (English, sent vs delivered + direct nearby link): complete
- See `19-production-30s-english06-01.md`; output sha256 `336c3ff6780c930cdb563063aa51c920a632b8d5fddcf725dfee5f643f8ed5b5`.

## Production 2026-11-06-english-07 (English, upload vs download): complete
- See `20-production-30s-english07-01.md`; output sha256 `6994a0491da964080be466ea06d796521e0d1234ef3afd021025f9cb77ee7e65`.

## Production 2026-11-07-english-08 (English, latency vs bandwidth): complete
- See `21-production-30s-english08-01.md`; output sha256 `3a431ac4f95022444e80d9533c0ea96187cbcf203196d1c766757c0af9923c2a`.

## Production 2026-11-08-english-09 (English, packet loss and jitter): complete
- See `22-production-30s-english09-01.md`; output sha256 `e6e5c16bde48cd66a40a4974957ea1b97cc9203328eca8f68e3be4361417a6db`.

## Production 2026-11-09-english-10 (English, full Wi-Fi bars but no internet): complete
- See `23-production-30s-english10-01.md`; output sha256 `cc71097a9a1e937f5a2530509d2ee6114b2c76f7e54985f4ebd6f185be59f6c9`.

## Production 2026-11-09-english-11 (English, why a text gets through when a call won't): complete
- See `24-production-30s-english11-01.md`; output sha256 `13bc1b0b925065d61310751d6bb714ea76a7e5bdaf699f61de8580732e6cac3e`.
- Topic swap: the suggested crowded-concert topic duplicates episode 01, so the unused planned title "one bar can still send a text" was used, keeping the brief's busy-doorway / meeting-point / nearby angle.

## Production 2026-11-11-english-12 (English, why concrete walls shrink Bluetooth range): complete
- See `25-production-30s-english12-01.md`; output sha256 `f5b63c6bee1021aacb4caf36208937c0340fcf4cd4172edc96dea075711e1698`; thumbnail `meshline-30s-english12-01-thumbnail.png`.
- The topic was the user's explicit override of the stadium proposal. Overlap with Hindi feedback-05 is acknowledged; the new angle is measured loss, dB→distance and relay placement.

## Production 2026-11-13-english-13 (English, how two phones talk with no SIM card): complete
- See `26-production-30s-english13-01.md`; output sha256 `a4058778b427a2b1fa08de07322aa4bb8b90990645107e28bde31272c02d7964`; thumbnail `meshline-30s-english13-01-thumbnail.png`.
- New topic (not covered): SIM = carrier identity checked by the network vs Bluetooth = separate radio with its own pairing keys; generic prerequisites (Bluetooth on, Android Nearby devices permission); limited reach and walls.

## Production 2026-11-14-english-14 (English, why a hand's width can bring the signal back): complete
- See `27-production-30s-english14-01.md`; output sha256 `9a9802da9e1ff16183d139faee5bfc43d152eed3ab7fe9081c33c48639c05a31`; thumbnail `meshline-30s-english14-01-thumbnail.png`.
- Topic change: the proposed obstruction/clearer-path angle repeats 07/14/15, so the episode covers multipath dead spots (echoes add or cancel; strong and weak spots centimetres apart).

## Production 2026-11-15-english-15 (English, one channel, many routers: who talks next?): complete
- See `28-production-30s-english15-01.md`; output sha256 `c5ee6defda4f6c164d64ced9a8b908530529a8b64293edba96c065564f315d46`; thumbnail = frame-zero composition.
- Stadium/full-bars framing rejected as a repeat; the requested contention mechanism (listen-before-talk, random backoff, doubling window) kept, framed as the unused planned title "home Wi-Fi slowing at peak".

## Production 2026-11-15-english-16 (English, why Bluetooth hops 1,600 times a second): complete
- See `29-production-30s-english16-01.md`; output sha256 `6f408725fa78379813d681fbaaae7d248d1938e3c7768d9aa2b1fdddb4c57a1d`; thumbnail = frame-zero composition.
- The proposed store-carry-forward topic repeats episode 03, so the batch covers frequency hopping (79 × 1 MHz, ~1,600 hops/s, adaptive hopping, 20 MHz router tip).

## Production 2026-11-15-english-17 (English, why one message can fill the air): complete
- See `30-production-30s-english17-01.md`; output sha256 `7c3afa1eaa68f90eb66d61c781da7dd68c5ca39b3b8d825cb068261160b43d99`; thumbnail = frame-zero composition.
- Core topic flood control (hop count + seen-it list, simulated 111 vs 11 transmissions); ack/retry kept to one beat since 08/17 partly covered it.

## Production 2026-11-15-english-18 (English, why a route that worked a minute ago can fail now): complete
- See `31-production-30s-english18-01.md`; output sha256 `3b5950838589f3ccb697e93b170eeaabbd2faf39efc0724c469dc878f4153394`; thumbnail = frame-zero composition.
- New topic: mobility breaks mesh routes; hellos (RFC 3561 defaults), stale route, route error, route request/reply; generic principle, no Meshline routing claim.

## Production 2026-11-17-english-19 (English, why two nearby radios can collide without hearing each other): complete
- See `32-production-30s-english19-01.md`; output sha256 `504cd9325ebab6061f1717b6fc2fa8810bb5a7c20bdccdbe0ae3cda7a9340ae4`; thumbnail = frame-zero composition.

## Production 2026-11-17-english-20 (English, why your phone skips the nearest tower): complete
- See `33-production-30s-english20-01.md`; output sha256 `34cd0eaf8a0f82ab5c100eefc29788cc1146b46c28b5f0c2a234fb83e7a97d18`; thumbnail = frame-zero composition.

## Production 2026-11-18-english-21 (English, why pairing shows the same six digits on both phones): complete
- See `34-production-30s-english21-01.md`; output sha256 `ef433d2c7ac8e7c85e7b132ca46a61e1b9e7acf4de822eccef50dc80575d8b03`; thumbnail = frame-zero composition.

## Production 2026-11-19-english-22 (English, why two short wireless hops can beat one long hop): complete
- See `35-production-30s-english22-01.md`; output sha256 `167542696ac408796c09b5e4a676cb65ec8361dd592f8934bee8a84f42bed0db`; thumbnail = frame-zero composition.

## Production 2026-11-21-english-23 (English, why your phone keeps changing its Bluetooth address): complete
- See `36-production-30s-english23-01.md`; output sha256 `cbd8e290b46b76efc36aa48075e3045fcba7d5815c984316dc983175f571f3a5`; thumbnail = frame-zero composition.

## Production 2026-11-23-english-24 (English, why a weak signal drains your battery faster): complete
- See `37-production-30s-english24-01.md`; output sha256 `d5e777b2f64410e96fc4307dfa25999d211c5b647a1d112899938f61c52366d8`; thumbnail = frame-zero composition.

## Production 2026-11-27-english-25 (English, why a radio can send farther by slowing down): complete
- See `38-production-30s-english25-01.md`; output sha256 `f40fcc89e5479d68568739c1e2c9e77df0f2033f5a9d21d2ecf308e0730f9f4a`; thumbnail = frame-zero composition.

## Production 2026-11-29-english-26 (English, why a sideways antenna can make someone harder to hear): complete
- See `39-production-30s-english26-01.md`; output sha256 `98061a18ea4696e35dc4736e629cc1d7b9cdd467a8a7e815e538c63eae27d5bc`; thumbnail = frame-zero composition.

## Production 2026-11-30-english-27 (English, why tap to pay only works when you almost touch): complete
- See `40-production-30s-english27-01.md`; output sha256 `15a12f384668141e10587f8a820ce8492fb1408dc34609004e4769c9442f833b`; thumbnail = frame-zero composition.

## Production 2026-12-01-english-28 (English, why raising an antenna can bring a signal back): complete
- See `41-production-30s-english28-01.md`; output sha256 `d50ae97ff105906b891734a609d780545cfea749015eba100bf91d9229d5e245`; thumbnail = frame-zero composition.

## Production 2026-12-02-english-29 (English, how phones measure distance by timing radio): complete
- See `42-production-30s-english29-01.md`; output sha256 `3864ffdbebcbc91e356a6d054198ecc8179e98448574958ece4ca878214d7350`; thumbnail = frame-zero composition (candidate A of two).

## Production 2026-12-03-english-30 (English, why listening to a narrower slice hears a weaker signal): complete
- See `43-production-30s-english30-01.md`; output sha256 `989b80c0e4ecfa5f93f0407c062e0c33b2456017efe6a34c5c143a965cb940ea`; thumbnail = frame-zero composition (candidate A of two).

## Production 2026-12-04-english-31 (English, how a train underground gets radio from a leaky cable): complete
- See `44-production-30s-english31-01.md`; output sha256 `754e09c5f56bf1d4c55e6bd259cf2e7792c468e9a3557d4f77f92928dc80bf07`; thumbnail = frame-zero composition (candidate A of two).

## Production 2026-12-05-english-32 (English, how a mountain repeater hears and talks at once): complete
- See `45-production-30s-english32-01.md`; output sha256 `21c013245f7694331922588b4d48a6b366338a64ca1afa35e3abf0025c192265`; thumbnail = frame-zero composition (candidate A of two).

## Production 2026-12-06-english-33 (English, why one alert reaches every phone at once): complete
- See `46-production-30s-english33-01.md`; output sha256 `b561da5a39e1deab22b0130b6ab5988ad807538d607558e91f422ed9ae22c982`; thumbnail = frame-zero composition (candidate B of two).

## Production 2026-12-09-english-34 (English, why squelch makes weak calls disappear): complete
- See `47-production-30s-english34-01.md`; output sha256 `3f78e8eb37ca03892de0aa527fa49dc231612bb22b60ed5c93ed9a4dfc79cf76`; thumbnail = frame-zero composition (candidate B of two).

## Production 2026-12-11-english-35 (English, how a gap between hills brings a radio call back): complete
- See `48-production-30s-english35-01.md`; output sha256 `e2e058501fa063fd9c3389d4665fd55f6114211ad0be1ce284453baa1af82057`; thumbnail = frame-zero composition (candidate B of two).

## Production 2026-12-12-english-36 (English, why a running microwave can break up a nearby voice): complete
- See `49-production-30s-english36-01.md`; output sha256 `9b5e78729c8e0f5917bcf2b09d03eb170e5e8e9a8b23917ee7d08b0dee9ae988`; thumbnail = frame-zero composition (candidate B of two).

## Production 2026-12-13-english-37 (English, why a faraway AM station comes in after dark): complete
- See `50-production-30s-english37-01.md`; output sha256 `ef14a95b621115e767586c4b1e482684b74ffabdd31e95064296a6f9870a64e4`; thumbnail = frame-zero composition (candidate B of two).

## Production 2026-12-14-english-38 (English, why rain fades a satellite dish but barely touches nearby radio): complete
- See `51-production-30s-english38-01.md`; output sha256 `6b40936e6b9f82b55d785e0d1d6003059ba8832b9ea7dae6a721e6948d9b4d0a`; thumbnail = frame-zero composition (candidate A of two).

## Production 2026-12-15-english-39 (English, why the same radio hears less in a city): complete
- See `52-production-30s-english39-01.md`; output sha256 `35c81f0dece102b2bb97a511ffec1180ec86eaa628269b5bd282341d105b4faf`; thumbnail = frame-zero composition (candidate B of two).


## Production 2026-12-16-english-40 (English, why they hear you less than you hear them): complete
- See `53-production-30s-english40-01.md`; output sha256 `85d5d593d3266f692fab77de5cc3d73b31b5bf1fe90b5fc7ef55cceaadaeac82`; thumbnail = frame-zero composition (candidate A of two).


## Production 2026-12-18-english-41 (English, why a radio battery sags in the cold): complete
- See `54-production-30s-english41-01.md`; output sha256 `62584c46353b3757edca0f7cb7fb635cf6f908ed5d4029abf34e36753cc85a74`; thumbnail = frame-zero composition (candidate B of two).
