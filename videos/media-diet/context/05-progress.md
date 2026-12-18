# Progress

## Verified facts
App identity and branch specified. Saved public app listing included when available.

## Creative decisions
Brief is a proposed direction; refine within this app context.

## Completed
Isolated context scaffold prepared. No new video has been rendered yet.

## Next
Read context in numbered order, storyboard, implement, render, inspect, fix and deliver.

## Checkpoint 2026-11-02 (educational session) — honest status of earlier work
- Inspected at the start of the educational session (branch `claude-video/media-diet`, commit 8a9342c):
  no earlier render, no 30-second campaign MP4, no 15-second skill test and no unfinished build existed on this branch
  (only the context scaffold above). Nothing to preserve, trim or relabel.
- The 30 s campaign video described in 02/04 remains **not rendered in this repository**. The old campaign MP4 referenced in
  01-product-facts.json (`previous_brief_reference.video`) lives outside this repo and was neither imported nor relabelled.
- The user then approved a new educational direction (context/08). Active work and its progress are tracked in
  context/10-educational-progress.md; campaign requirements do not govern educational pilots.

## Checkpoint 2026-11-02 — production round production-30s-2026-11-02
- New 30.000 s educational production rendered, verified and committed: production/30s/2026-11-02/media-diet-30s-production-01.mp4
  (SHA-256 b3bbbf4c2e9b2ed6f40de763479e95178ec0f53d9ab9f5909d98f685c14c9763). Format rules: context/11-production-format.md; brief/script/storyboard/QA: context/12-production-30s-01.md.
- Earlier outputs preserved unchanged (education/pilot-01/…). No automation created.

## Checkpoint 2026-11-02 — batch production-30s-2026-11-02-batch-02
- New 30.000 s production rendered, verified and committed: production/30s/2026-11-02-batch-02/media-diet-30s-production-02.mp4
  (SHA-256 f077ae0bfb37b1ac84905cec0b2379421404183c5a584b42f641effd2d7a69d8). Brief/feedback/script/sources/storyboard/QA: context/13-production-30s-02.md; format updates: context/11.
- Production 01 and the education pilot preserved unchanged. No automation created.

## Checkpoint 2026-11-02 — feedback round (Layered Tech Cutaway)
- New 30.000 s episode rendered, verified and committed: production/30s/2026-11-02-feedback-round/media-diet-30s-feedback-01.mp4
  (SHA-256 2b713067274a19f9822075edf627c992938686cd849d69ca162fd7a35a7b57e5). Style upgrade + new caption/audio rules: context/11 "FORMAT UPGRADE"; brief/script/sources/storyboard/QA:
  context/14-production-30s-feedback-01.md. Previous MP4s preserved. No automation created.

## Checkpoint 2026-11-03 — round 02 (in progress)
- No generation was active at the start (clean at c61ea19, remote equal). Topic (emergency satellite messaging) not covered before.
- Committed: production/30s/2026-11-03-round-02/ sources (src/film.js on the accepted renderer, timeline, cues, Kokoro narration),
  build/QA scripts, SOURCES.md (Apple 101573/105097, Apple Newsroom 2022, Google Pixel 15254448), caption, licences, README;
  context/15-production-30s-round02-01.md; one episode-log row in context/11.
- Running: full 900-frame render (`node build/render.mjs film frames 0 449` + `… 450 899`), then
  `SKIP_FRAMES=1 bash build/build.sh` (audio, encode, QA). Next: inspect QA, fix defects, commit MP4 + QA, push, attach.

## Checkpoint 2026-11-03 — round 02 delivered
- New 30.000 s episode rendered, verified and committed: production/30s/2026-11-03-round-02/media-diet-30s-round02-01.mp4
  (SHA-256 51db6af0eb83efeadb335a2779200e0f1210816ad31fc5fd346440ee44f47e0e). Accepted Layered Tech Cutaway recipe kept unchanged;
  brief/feedback handling/script/sources/storyboard/QA: context/15-production-30s-round02-01.md; context/11 got one log row only.
- Commands: render `node build/render.mjs film frames 0 449` + `… 450 899` (parallel), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz; full decode clean;
  −15.2 LUFS / −2.0 dBTP; captions y 378–488, 0 safe-area violations; ASR recall 0.961, all lines in window.
- Fixed: V3 heard as "Unsupported phones" → re-worded ("With a supported phone and country, it goes via satellite.");
  stopwatch carry-over into S8. Previous MP4s preserved. No automation created. Unresolved: none known (listen once before posting).

## Checkpoint 2026-11-03 — hindi-03 (in progress)
- Start state: clean at 3704e6a (= remote), no active generation. Topic: current tech news — Apple iOS 27.2 (26 Oct 2026) adds Google's
  SynthID invisible watermark to images made/changed with iPhone generative tools; Google's SynthID Detector checks it (Google blog
  updated 29 Oct). Not covered before. Language override: Hindi narration + Devanagari captions.
- Voice: cached Kokoro-82M v1.0 native Hindi voices hf_alpha 0.7 + hm_omega 0.3, lang hi, speed 1.08 (0.98 overran 30 s); ASR-driven
  wording fixes ("नए"→"बाद के", "सिंथ आई डी" spoken). Captions: Noto Sans Devanagari 700 (@fontsource 5.3.0).
- Committed: production/30s/2026-11-03-hindi-03/ sources, narration, cues, build/QA scripts (incl. asr_check_hi.py), SOURCES.md,
  caption, licences, README; context/16-production-30s-hindi03-01.md; one context/11 log row.
- Running: `node build/render.mjs film frames 0 449` + `… 450 899`; next `SKIP_FRAMES=1 bash build/build.sh`, inspect, fix, commit MP4.

## Checkpoint 2026-11-03 — hindi-03 delivered
- New 30.000 s Hindi episode rendered, verified and committed: production/30s/2026-11-03-hindi-03/media-diet-30s-hindi03-01.mp4
  (SHA-256 a4848025f89e51dd97853bedabeba47b0f1457c7ffbbeb0c716721702b0dea19). Record: context/16-production-30s-hindi03-01.md; context/11 got one log row.
- Commands: `node build/render.mjs film frames 0 449` + `… 450 899` (parallel, ~42 min), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (hin); decode clean; −15.0 LUFS /
  −2.0 dBTP; Devanagari captions y 362–494, 0 violations; Whisper-medium (hi) CER 0.055, all lines in window.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-04 — hindi-04 (in progress)
- Start state: clean at 3b1093c (= remote), no active jobs. Topic (official, dated 2026-11-02): Google Play Store v53.9 reminds you
  if Play Protect stays off; Play Help gives what it does + the path to keep it on. Not covered before; other candidates and why
  they were not chosen are in production/30s/2026-11-04-hindi-04/SOURCES.md.
- Voice: Kokoro Hindi hf_alpha 0.7 + hm_omega 0.3, speed 1.08; ASR-driven spoken spellings (ऐंड्रॉइड, मीडिआ, गये). 74 words, 27.0 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/17, log row.
- Running: `node build/render.mjs film frames 0 449` + `… 450 899` (started 07:46); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-04 — hindi-04 delivered
- New 30.000 s Hindi episode rendered, verified and committed: production/30s/2026-11-04-hindi-04/media-diet-30s-hindi04-01.mp4
  (SHA-256 aa815eb04ce787cd2513904d0be77b02ad5307e66720fd28740b30ff350c38d2). Record: context/17-production-30s-hindi04-01.md; context/11 got one log row.
- Commands: `node build/render.mjs film frames 0 449` + `… 450 899` (parallel, ~43 min), hero fix `… 779 838` + `… 839 899`, then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (hin); decode clean; −14.9 LUFS /
  −2.0 dBTP; captions y 362–494, 0 violations; caption↔speech 9/9; Whisper-medium (hi) per-line CER 0.065.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-05 — feedback-05 (in progress)
- Start state: clean at f37d7d1 (= remote), no active jobs. Topic: Android automatic screen-share privacy extends to Chrome/WebView
  (Google, 14 Oct 2026; rolling out in October to Android 15+) — no in-window item had enough official detail; dated explicitly.
- Voice: approved Hindi Kokoro setup (hf_alpha 0.7 + hm_omega 0.3, 1.08); ASR-fixed wording ("पंद्रह और ऊपर", "छिप जाते हैं"). 27.0 s speech.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, publishing caption, licences, README, context/18, log row.
- Running: `node build/render.mjs film frames 0 449` + `… 450 899` (started 08:35); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-05 — feedback-05 delivered
- New 30.000 s Hindi episode rendered, verified and committed: production/30s/2026-11-05-feedback-05/media-diet-30s-feedback05-01.mp4
  (SHA-256 ff8d7b8806d0ff9e9cba72cd6ebe27a67ae7db9c4ed9ac40ab27fae299c9cc72). Record: context/18-production-30s-feedback05-01.md; context/11 got one log row.
- Commands: `node build/render.mjs film frames 0 449` + `… 450 899` (parallel, ~32 min), then `SKIP_FRAMES=1 bash build/build.sh` (twice: audio fix).
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (hin); decode clean; −14.9 LUFS /
  −2.1 dBTP; captions y 362–493, 0 violations; caption↔speech 8/8; Whisper-medium (hi) full CER 0.088 / per-line 0.102.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-06 — english-06 (in progress)
- Start state: clean at 500fe5d (= remote), no active jobs. Topic (official, 28 Oct 2026): Chrome's enhanced autofill suggests details
  from Gmail in forms; U.S. rollout for Gemini in Chrome users with Personal Intelligence; control in Chrome settings. New topic.
- English narration + captions (approved English Kokoro blend, 0.98, en-us); V6 rephrased after Whisper check. 74 words, 26.4 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts (asr_check_en.py, caption_sync.py), SOURCES.md, caption,
  licences, README, context/19, log row.
- Running: `node build/render.mjs film frames 0 449` + `… 450 899` (started 19:12); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-06 — english-06 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-06-english-06/media-diet-30s-english06-01.mp4
  (SHA-256 bf60786f9b16a7747c6275a4ed8fd4fc4693056d2a483b65f801b7ae3171161c). Record: context/19-production-30s-english06-01.md; context/11 log row → delivered.
- Commands: `node build/render.mjs film frames 0 449` + `… 450 899` (parallel), re-render of frames 68–73 and 414–430 after the
  boundary review (lens limited to S1; S5 starts with an empty field), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.6 dBTP; captions y 378–488, x 135–944, 0 violations; caption↔speech 11/11; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-06 — english-07 (in progress)
- Start state: clean at af431c6 (= remote; english-06 delivered), no active jobs. Topic (official, Meta Newsroom, 5 Nov 2026): WhatsApp
  Events invites reach friends without WhatsApp (RSVP without the app), new Events Home with reminders; limit: guests without
  WhatsApp see the address only after they RSVP; rolling out to everyone over the following weeks. New topic for this app.
- English narration + captions (approved English Kokoro blend, 0.98, en-us); V6 says "after replying" after the Whisper check. 73 words, 25.0 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/20, log row.
- Running (after a session restart stopped the first workers at ~127 frames): `build/render_chunks.sh 0 60 … 420` + `… 480 … 840`
  (resumable 60-frame chunks); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-06 — english-07 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-06-english-07/media-diet-30s-english07-01.mp4
  (SHA-256 c89e87bd5047a31a56e14ead15075ab4110fd19b3833a09b67effebcf39f6d27). Record: context/20-production-30s-english07-01.md; context/11 log row → delivered.
- Commands: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (parallel, resumable), re-render of frames 311–330
  after the boundary review (page opens at the S4 cut), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 378–488, x 128–953, 0 violations; caption↔speech 9/9; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-07 — english-08 (in progress)
- Start state: clean at 249d30a (= remote; english-07 delivered), no active jobs. Topic (official, Amazon News, 6 Nov 2026, newer than
  WhatsApp Events): text Alexa for Shopping — a photo of a recipe adds all the ingredients to your cart; invite-only for a small group
  of U.S. customers, expanding over the coming weeks. New topic for this app.
- English narration + captions (approved English Kokoro blend, 0.98, en-us); every take heard exactly by Whisper. 70 words, 24.5 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/21, log row.
- Running: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (resumable); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-08 — english-08 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-07-english-08/media-diet-30s-english08-01.mp4
  (SHA-256 75e35072bda29ae3d2338538fd9f972edc166d11e8a2205f44d4fddfeeb346f0). Record: context/21-production-30s-english08-01.md; context/11 log row → delivered.
- Commands: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (parallel, resumable), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 378–488, x 123–958, 0 violations; caption↔speech 10/10; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-08 — english-09 (in progress)
- Start state: english-08 job finished and delivered first (e6458c9 = remote), then clean, no jobs. Topic (official, Spotify Newsroom,
  5 Nov 2026): personal Spotify logins on United seatback screens via QR code; Wi-Fi without a pass; login never on the seatback; auto
  logout after the flight; United Starlink aircraft now, more through 2027. New topic for this app (nothing newer suitable on Nov 6–8).
- English narration + captions (approved English Kokoro blend, 0.98, en-us); "United's" reworded after the Whisper check. 71 words, 24.8 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/22, log row.
- Running: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (resumable); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-09 — english-09 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-08-english-09/media-diet-30s-english09-01.mp4
  (SHA-256 344d8d563f4e0ff3c2c79058a48c3ee356bdc4874648fb8c3e6a25cdbed1ab20). Record: context/22-production-30s-english09-01.md; context/11 log row → delivered.
- Commands: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (parallel, resumable), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 378–488, x 158–921, 0 violations; caption↔speech 11/11; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- The repeated english-09 request (same batch ID/path) was treated as this same job — no duplicate render.
- Previous MP4s preserved. No automation created. Unresolved: audio not listened to by a human yet (no listening in this environment).

## Checkpoint 2026-11-09 — english-10 (in progress)
- Start state: earlier accepted jobs finished first, in order (english-09 delivered 8886d96 = remote), then clean, no jobs. Topic
  (official, Meta Newsroom, 6 Nov 2026 — newest consumer launch in the feeds as of 9 Nov 07:48 UTC): Muse spaces; Meta's school-dashboard
  example; self-updating with connected apps; available wherever Muse is; sharing not yet. New topic for this app.
- English narration + captions (approved English Kokoro blend, 0.98, en-us); every take heard exactly by Whisper. 76 words, 24.8 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/23, log row.
- Running: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (resumable); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-09 — english-10 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-09-english-10/media-diet-30s-english10-01.mp4
  (SHA-256 9fa46e991efec11aaf15f10dbee1fb6b4d1dcc4ec94191d916327cf7407e5f4e). Record: context/23-production-30s-english10-01.md; context/11 log row → delivered.
- Commands: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (parallel, resumable), then `SKIP_FRAMES=1 bash build/build.sh`;
  ASR re-scored with `python build/asr_check_en.py media-diet-30s-english10-01.mp4 qa/asr.json` after the apostrophe fix.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.8 dBTP; captions y 378–488, x 122–959, 0 violations; caption↔speech 11/11; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- Repeated english-09/english-10 requests received mid-job were the same batches (already delivered / this job) — nothing duplicated.
- Previous MP4s preserved. No automation created. No analytics used. Unresolved: audio not listened to by a human yet.

## Checkpoint 2026-11-09 — english-11 (in progress)
- Start state: clean at 1ff91e7 (= remote; english-10 delivered, earlier jobs finished in order), no jobs. Topic (official, Meta Newsroom,
  9 Nov 2026 12:00 UTC — newest consumer announcement at 16:08 UTC): Instagram's teen-detection AI expands globally; suspected teens get
  Teen Account protections even with an adult birthday; Facebook rolling out; Threads later this year. New topic and product for this app.
- English narration + captions (approved English Kokoro blend, 0.98, en-us); every take heard exactly by Whisper. 72 words, 24.5 s.
- Committed: sources, narration, cues, film.js, audio/build/QA scripts, SOURCES.md, caption, licences, README, context/24, log row.
- Running: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (resumable); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-09 — english-11 delivered
- New 30.000 s English episode rendered, verified and committed: production/30s/2026-11-09-english-11/media-diet-30s-english11-01.mp4
  (SHA-256 d8db014cb07bdff26c559c6619d9ec6aa7fa0553059e2803971b3bc075d0c5ad). Record: context/24-production-30s-english11-01.md; context/11 log row → delivered.
- Commands: `build/render_chunks.sh 0 60 … 420` + `build/render_chunks.sh 480 … 840` (parallel, resumable), then `SKIP_FRAMES=1 bash build/build.sh`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.0 LUFS /
  −2.0 dBTP; captions y 378–488, x 126–953, 0 violations; caption↔speech 9/9; Whisper-medium (en) word recall 1.0 full / 1.0 per line.
- Remote: the owner pushed a74b9c6 (user-supplied footage assets/user-footage/2026-11-10-chicago-bean.mp4) during this job; rebased onto it,
  kept intact and unused (no instruction to use it yet).
- Previous MP4s preserved. No automation created. No analytics used. Unresolved: audio not listened to by a human yet.

## Checkpoint 2026-11-10 — Bean 45 s special (in progress)
- Start state: english-11 delivered and pushed (57bb5a0 = remote, owner footage commit a74b9c6 integrated earlier by rebase), no jobs.
- Footage: committed asset assets/user-footage/2026-11-10-chicago-bean.mp4 (SHA-256 0a631a1f…a362 = origin); frames 180–284 → .cache/footage.
- Sources verified (CBS Chicago, WXRT, PBC, Aerotrope, Stuart Dean); calculations re-computed; VO 108 words / 39.2 s, all lines heard by Whisper.
- Committed: sources/assumptions/calculations, narration, cues, film.js, audio/build/QA scripts (45 s), caption, licences, README, context/25, log row.
- Running: three resumable chunk workers (`build/render_chunks.sh 0…420`, `480…900`, `960…1320`); next `SKIP_FRAMES=1 bash build/build.sh`, QA, commit MP4.

## Checkpoint 2026-11-10 — Bean 45 s special delivered
- production/45s/2026-11-10-bean/media-diet-bean-45s-01.mp4 (SHA-256 a7a31eaeefb6a15e513c74889b69925e26f4d9fc8303d876d70ecdc407e532f4); record context/25.
- Checks: 1350 frames, 45.000 s, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −1.9 dBTP; captions y 378–488,
  0 violations; caption↔speech 18/18; Whisper-medium word recall 1.0 full / 1.0 per line. Earlier episodes untouched. No social publishing.

## Checkpoint 2026-11-11 — approved feedback rules persisted
- New context/26-approved-feedback-rules-2026-11-11.md (from "Published apps → Satisfied?", read 11 Nov 2026); pointer added at the top of
  the rules in context/11. These rules supersede older caption/pacing notes. Next: research the newest verified "how can that work?" tech story.

## Checkpoint 2026-11-11 — english-12 (topic + sources recorded; rendering)
- Topic (selected after scanning 4–11 Nov 2026): BYD YANGWANG U9 Xtreme, 503.17 km/h single-direction run on 1 Nov 2026, FIA news
  6 Nov 2026 + Guinness single-direction titles + BYD press release 6 Nov 2026. Status: record by a limited-production model (30 units),
  customer cars at contract/production-planning stage. Sources/facts/calculations/assumptions: production/30s/2026-11-11-english-12/SOURCES.md;
  record context/27-production-30s-english12-01.md; log row in context/11.
- Narration 85 words / 26.5 s (approved Kokoro blend), every take heard exactly by Whisper; cues from pauses; word timestamps drive events.
- New rules applied in code: captions auto-fit to x 100–900; one large label at a time at y ≈ 1330; bounds_check.py now enforces
  x 100–900 / y 230–1500 for all text, no label in the caption band while a caption shows, one large label at a time.
- Running: `build/render_chunks.sh 0 60 120 180 240` + `300 … 540` + `600 … 840` (three resumable workers); next
  `SKIP_FRAMES=1 bash build/build.sh`, `node build/thumb.mjs thumbnail-english12-01.png`, QA, commit MP4 + thumbnail.

## Checkpoint 2026-11-11 — english-12 delivered
- production/30s/2026-11-11-english-12/media-diet-30s-english12-01.mp4 (SHA-256 743dec9abd92bb95d3edcfbe2d0db23a26bcc3aaf32108ad55d776c0426e4053)
  + separate thumbnail thumbnail-english12-01.png ("500 KM/H / WHY HARD?"); record context/27; context/11 log row → delivered.
- Commands: three `build/render_chunks.sh` workers (0…240, 300…540, 600…840), `SKIP_FRAMES=1 bash build/build.sh`, `node build/thumb.mjs thumbnail-english12-01.png`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 378–488, x 181–900; labels x 237–845, y 1217–1482; 0 violations of the new x 100–900 / y 230–1500 rules; caption↔speech 11/11;
  Whisper word recall 1.0 full / 0.975 per line (token fusion "SpeedCubed").
- Unresolved: audio and picture not yet reviewed by a human; no review folder exists in this container (MP4 only in the episode folder).
  Earlier outputs untouched. No automation, analytics or publishing.

## Checkpoint 2026-11-13 — english-13 (topic + sources recorded; rendering)
- Reread CLAUDE.md + this file; start state ee4dd12 = remote, no jobs. Topic (6–13 Nov 2026 window): Boston Dynamics "Atlas on a Roll"
  (blog + video, 9 Nov 2026 14:50 UTC) — scooter rims on Atlas's ankle actuators as a motor stress test; research testbed, not a product.
  Corroboration: The Robot Report, Korea JoongAng Daily, Interesting Engineering; motor physics: Northwestern Mechatronics Wiki.
  Rejected: ApusNeo 100-h flight (unconfirmed), DARPA/Caltech ASTRA (5 Nov), Lift Ocean ONE (undated), CAT R3200 XE (leaks), BYD charger.
  Record: context/28-production-30s-english13-01.md; sources/facts/illustrations: production/30s/2026-11-13-english-13/SOURCES.md.
- Narration 81 words / 26.1 s (approved Kokoro blend), every take heard exactly by Whisper; word timestamps drive events.
- Running: three `build/render_chunks.sh` workers (0…240, 300…540, 600…840); next `SKIP_FRAMES=1 bash build/build.sh`,
  `node build/thumb.mjs thumbnail-english13-01.png`, QA, commit MP4 + thumbnail.

## Checkpoint 2026-11-13 — english-13 delivered
- production/30s/2026-11-13-english-13/media-diet-30s-english13-01.mp4 (SHA-256 9abd3e98617372033bb0061ccabfb0723f08a72c0407bd8e2b235e3021ca3f23)
  + separate thumbnail thumbnail-english13-01.png ("WHY / WHEELS?"); record context/28; context/11 log row → delivered.
- Commands: three `build/render_chunks.sh` workers (0…240, 300…540, 600…840), `SKIP_FRAMES=1 bash build/build.sh`, `node build/thumb.mjs thumbnail-english13-01.png`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 378–488, x 181–900; labels x 185–895, y 1300–1456; 0 violations (x 100–900 / y 230–1500, caption band, one label);
  caption↔speech 12/12; Whisper word recall 1.0 full / 1.0 per line.
- Unresolved: not yet watched or listened to by a human; no review folder exists in this container (MP4 only in the episode folder).
  Earlier outputs untouched. No automation, analytics or publishing.

## Checkpoint 2026-11-14 — english-14 (topic + sources recorded; rendering)
- Reread CLAUDE.md + this file; start state 63f6257 = remote, no jobs running or queued. Topic (7–14 Nov 2026 window): MIT/Northeastern
  "Scale-rich network-based metamaterials", Nature 11 Nov 2026 + MIT News same day; corroboration arXiv 2511.18108, XenoSpectrum; Euler
  buckling: Penn State ESM tutorial. Lab research, not a product. Rejected: frog robot (no official source), Starship flight 15
  (outcome pending), AGIBOT trial (2–3 Nov). Record context/29; sources: production/30s/2026-11-14-english-14/SOURCES.md; log row in context/11.
- Narration 75 words / 25.6 s (approved Kokoro blend), every take heard exactly by Whisper; word timestamps drive events.
- Running: three `build/render_chunks.sh` workers (0…240, 300…540, 600…840); next `SKIP_FRAMES=1 bash build/build.sh`,
  `node build/thumb.mjs thumbnail-english14-01.png`, QA, commit MP4 + thumbnail.

## Checkpoint 2026-11-14 — english-14 delivered
- production/30s/2026-11-14-english-14/media-diet-30s-english14-01.mp4 (SHA-256 f62dab879a12c190b73227a9e446cbf89408c91162baaea4a0545bacc6237cd2)
  + separate thumbnail thumbnail-english14-01.png ("MESSIER / = TOUGHER?"); record context/29; context/11 log row → delivered.
- Commands: three `build/render_chunks.sh` workers; after the caption fix `node build/render.mjs film frames <s> <s+59>` for the nine
  affected chunks; `SKIP_FRAMES=1 bash build/build.sh`; `node build/thumb.mjs thumbnail-english14-01.png`.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 378–488, x 192–887; labels x 187–895; 0 violations; caption↔speech 10/10; Whisper word recall 1.0 full / 1.0 per line.
- Lesson kept for future builds: captions are centred at x 540 → caption lines auto-fit to ≤ 700 px (english-14 film.js); copy this head forward.
- Superseded first encode (caption x 913) kept only in the session scratchpad, not committed.
- Unresolved: not yet watched or listened to by a human; no review folder exists in this container. Earlier outputs untouched.

## Checkpoint 2026-11-15 — english-15 (topic + sources recorded; rendering)
- Reread CLAUDE.md + this file; start state 6df6aac = remote, no jobs. Topic (8–15 Nov 2026): SpaceX Starship Flight 15 — Ship 42 caught by
  the Starbase tower on 14 Nov 2026 (first upper-stage catch). Official SpaceX X post + webcast; corroboration Ars (×2), Verge, Engadget, IE.
  Record context/30; sources + rocket-equation estimate: production/30s/2026-11-15-english-15/SOURCES.md; log row in context/11.
- NEW first-frame rule applied: frame 0 = the caught ship + "How do you / catch this?" (V1 caption shown at full size from frame 0 via a
  `hook` flag in timeline → cues.py → captions()); voice from 0.05 s; thumbnail = frame 0.
- Narration 87 words / 26.6 s, every take heard exactly by Whisper. Running: three render_chunks workers; next build.sh, thumb, QA, commit.

## Checkpoint 2026-11-15 — english-15 delivered
- production/30s/2026-11-15-english-15/media-diet-30s-english15-01.mp4 (SHA-256 0cc0c57b3e7e4a0607597fba8ba4ac78a9ec4cd91ec6ab36d85376a7ab72525b)
  + thumbnail-english15-01.png (= frame 0); record context/30; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 342–516, x 191–888; labels x 237–844; 0 violations; caption↔speech 12/12; Whisper recall 1.0 full / 0.989 per line (homophone).
- First-frame rule now built in (english-15 film.js head + cues.py `hook` flag): carry forward for later episodes.
- Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-15 — english-16 / batch 16 (topic + sources recorded; rendering)
- Batch 15 finished first (9dea382 = remote); batch 16 not a repeat. Topic: COMAC CE-25A first crewed flight, **14 Nov 2026**, Binzhou
  (Xinhua citing COMAC; Global Times; IE; AIN/TWZ configuration). Energy: ICCT (~50x), NASA (~2x). Rejected KIMM display (6 Oct release).
  Record context/31; sources production/30s/2026-11-15-english-16/SOURCES.md; log row in context/11. Frame 0 = airliner + "Ten fans. No jet fuel."
- Narration 72 words / 26.0 s, every take heard exactly by Whisper. Running: three render_chunks workers; next build.sh, thumb, QA, commit.

## Checkpoint 2026-11-15 — english-16 / batch 16 delivered
- production/30s/2026-11-15-english-16/media-diet-30s-english16-01.mp4 (SHA-256 e6bef02fc5aaaebaf892dec2300a1451a47b091dba7cd73e11cb10a7e4ae6717)
  + thumbnail-english16-01.png (= frame 0); record context/31; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.2 LUFS / −1.9 dBTP;
  captions y 342–534, x 193–887; 0 violations; caption↔speech 11/11; Whisper per-line 1.0 (full single pass 0.861: CTA dropped by Whisper's
  one-window decode; CTA alone decodes exactly).
- Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-15 — english-17 / batch 17 (topic + sources recorded; rendering)
- Batch 16 delivered first (64070c5 = remote); batch 17 not a repeat. Topic: Colorado State's TeCoBot tensegrity robots — Nature Machine
  Intelligence + CSU release **11 Nov 2026** (PopSci 12 Nov). Disclosed: 11 Nov is just outside the requested 72 h; nothing stronger inside
  the window verified (rejections listed in SOURCES.md). Physics: rods in compression, web in tension; load diffuses through the network
  (SUPERball ICRA 2015 / NASA NTRS). Constraint: human-piloted for now (CSU quote). Actuation not claimed (paper body paywalled).
- Record context/32; sources production/30s/2026-11-15-english-17/SOURCES.md; log row in context/11 (in progress).
  Frame 0 = two robots around a pipe + "No joints. / Just tension." Bean-episode benchmark: question → stakes → first principles.
- Narration 85 words / 26.2 s, every take heard exactly by Whisper. Stills checked (stands hidden, diagonal pipe for frame 0, prism and CTA
  robot clear of the caption band). Running: three render_chunks workers (0…240, 300…540, 600…840); next
  `SKIP_FRAMES=1 bash build/build.sh`, `node build/thumb.mjs thumbnail-english17-01.png`, QA.md, commit, push, attach.

## Checkpoint 2026-11-15 — english-17 / batch 17 delivered
- production/30s/2026-11-15-english-17/media-diet-30s-english17-01.mp4 (SHA-256 a848fb2ec7ed20ddaa520a5c02cc3274f4f67a381a974bbb3fa3326693d98a30)
  + thumbnail-english17-01.png (= frame 0); record context/32; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 340–516, x 195–885; labels y 1359–1456; 0 violations; caption↔speech 11/11; Whisper per-line 1.0, full pass 0.988 ("ducks").
- Unresolved: not yet watched or listened to by a human; no review folder in this container; date 11 Nov just outside 72 h (disclosed).
  Earlier outputs untouched.

## Checkpoint 2026-11-15 — english-18 / batch 18 (topic + sources recorded; rendering)
- Batch 17 delivered first (1a69bf0 = remote); batch 18 not a repeat. Topic: Jake Rogers' 3D-printed mini hoverboard over copper —
  YouTube video published **2026-11-13 02:17 UTC** (channel RSS; inside 72 h); Hackster/TechEBlog 14 Nov, IE 15 Nov. Physics: copper
  diamagnetic (OpenStax 12.7), Faraday/Lenz/eddy currents (OpenStax 13.1/13.2/13.5), F = mω²r check of the creator's 61 N estimate.
  Footage not licensed → reconstruction. Rejected candidates listed in SOURCES.md (solar drone 11 Nov, A350 record 11 Nov, etc.).
- Record context/33; sources production/30s/2026-11-15-english-18/SOURCES.md; log row in context/11 (in progress).
  Frame 0 = board hovering over copper + "Copper isn't / magnetic." Bean benchmark: contradiction → mechanism → constraint → takeaway.
- Narration 76 words / 25.7 s, every take heard exactly by Whisper. Stills checked (cameras pulled back for portrait, shell fades fully in
  S4, single-rotor shot clear of the caption band, 6 kg weight beside the label). Running: three render_chunks workers; next
  `SKIP_FRAMES=1 bash build/build.sh`, `node build/thumb.mjs thumbnail-english18-01.png`, QA.md, commit, push, attach.

## Checkpoint 2026-11-15 — english-18 / batch 18 delivered
- production/30s/2026-11-15-english-18/media-diet-30s-english18-01.mp4 (SHA-256 37e16aacef61f1ea52974f9bc7941c587e8ec770393fd1e267fcb8bf10a72f4c)
  + thumbnail-english18-01.png (= frame 0); record context/33; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 340–534, x 196–885; labels y 1350–1483; 0 violations; caption↔speech 13/13; Whisper per-line 1.0, full pass 0.974 (number spelling).
- Operational: disk allowance filled mid-render (all workers died on their last chunk); `pip cache purge`, `uv cache clean`,
  `npm cache clean --force` freed ~430 MB; chunks 240/540/840 re-rendered. Deleting other episodes' gitignored frames/ was blocked by the
  permission system — if space runs out again, the user may need to allow clearing old frames/ caches (all gitignored; MP4s committed).
- Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-17 — english-19 / batch 19 (topic + sources recorded; rendering)
- Batch 18 delivered first (0c3e43a = remote); batch 19 not a repeat. Topic: Genesis AI demo reported by TechCrunch **17 Nov 2026** — two
  off-the-shelf arms run by Genesis's model packed, taped and labelled a box; on a rerun it fumbled a box and struggled to peel a tiny label.
  Mechanism: sensor gloves (force data) on workers and robots; constraint: hands last a few weeks. Physics: Kendall 1975 peel law.
  Rejected: Penn CoilLCE (paper 7 Sep), NC State Howl (simulation), Skydio F10 (announced 24 Sep), Remedy (January visit).
- Record context/34; sources production/30s/2026-11-17-english-19/SOURCES.md; log row in context/11 (in progress).
- Narration 87 words / 26.5 s, every take heard exactly by Whisper. Stills checked (light glove for contrast, cameras pulled back, peel
  cutaway centred, edge-lift and steep-peel visible).
- Operational: disk allowance nearly full (~158 MB free); frames/stills/qa_frames on the RAM disk /dev/shm/md-e19 via gitignored symlinks;
  nothing deleted. Running: three render_chunks workers; next `SKIP_FRAMES=1 bash build/build.sh`, thumbnail, QA.md, commit, push, attach.

## Checkpoint 2026-11-17 — english-19 / batch 19 delivered
- production/30s/2026-11-17-english-19/media-diet-30s-english19-01.mp4 (SHA-256 4b9a8f877de20a0a693ab896fb8a429bce1a820bcc2634051ac7ffd01445419b)
  + thumbnail-english19-01.png (= frame 0); record context/34; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 340–534, x 194–887; labels y 1354–1484; 0 violations; caption↔speech 11/11; Whisper 1.0 full pass and per line.
- Operational: frames/stills/qa_frames on /dev/shm/md-e19 (RAM; lost on container restart, regenerable); ~110 MB disk free after this
  commit — the next episode will need the same RAM-disk approach or the user's permission to clear old gitignored frames/ caches.
- Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-17 — english-20 / batch 20 (topic + sources recorded; rendering)
- Batch 19 delivered first (c9f3305 = remote). Latest feedback (trendier, stronger, not hit-or-miss) recorded as an addendum in context/26.
- Candidates compared: Vulcan/Amazon Leo failure (15 Nov; cause unreleased → rejected) vs Voyager 1 one light-day (NASA: 18 Nov 2026,
  5:16 a.m. EST; Shine Bright event 17 Nov) → chosen. Physics: inverse square, Friis estimate 2–4 × 10⁻¹⁹ W, 3.7 m vs 70 m dishes,
  RTG −4 W/yr (NASA). Record context/35; SOURCES.md in the output folder; log row in context/11 (in progress).
- Narration 85 words / 27.3 s, every take heard exactly by Whisper; starts re-spaced for the 0.25 s gap rule (CTA ends 29.47).
- Operational: ~200 MB disk; scratch research caches moved to /dev/shm/scratch-archive; frames/stills/qa_frames/audio WAVs on
  /dev/shm/md-e20 via gitignored symlinks. Running: three render_chunks workers; next build, thumbnail, QA.md, commit, push, attach.

## Checkpoint 2026-11-17 — english-20 / batch 20 delivered
- production/30s/2026-11-17-english-20/media-diet-30s-english20-01.mp4 (SHA-256 4540f6819232b5dfa0fb1d946d6f0a228d8c15300b542860fb764168595a5eeb)
  + thumbnail-english20-01.png (= frame 0); record context/35; context/11 log row → delivered; feedback addendum in context/26.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −2.0 dBTP;
  captions y 340–534, x 192–886; labels y 1350–1483; 0 violations; caption↔speech 11/11; Whisper per-line 1.0, full pass 0.989.
- Fixed before sharing: frames 597/600 (RTG shot start) rendered the desk because the camera read an unposed Voyager; code fixed, frames
  re-rendered, MP4 re-encoded, QA re-run.
- Operational: RAM-disk caches /dev/shm/md-e20 (lost on restart); scratch research moved to /dev/shm/scratch-archive; ~170 MB disk before
  commit. Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-18 — english-21 / batch 21 (topic + sources recorded; rendering)
- Batch 20 delivered first (70fa3b3 = remote; no unfinished checkpoint). Candidates compared: Quaise × Google 50 MW superhot-geothermal
  PPA (Quaise release 17 Nov 2026; New Atlas 17 Nov) → chosen; Tesla Powercore (17 Nov; operating 2027) → rejected as less visual/everyday.
  Record context/36; SOURCES.md in the output folder; log row in context/11 (in progress). Latest feedback (trendier, stronger) applied.
- Narration 82 words / 26.7 s, every take checked by Whisper ("Quaise" → on-screen only; unverifiable 118 m line dropped).
- Operational: RAM disk /dev/shm/md-e21 (frames, stills, qa_frames, audio WAVs); ~137 MB disk. Running: three render_chunks workers; next
  build, chunk-start frame check, thumbnail, QA.md, commit, push, attach.

## Checkpoint 2026-11-18 — english-21 / batch 21 delivered
- production/30s/2026-11-18-english-21/media-diet-30s-english21-01.mp4 (SHA-256 8d9c424ed53d46d6887628fce23f50cfff2470140f15be8536380c8b3933769a)
  + thumbnail-english21-01.png (= frame 0); record context/36; context/11 log row → delivered.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS / −1.8 dBTP;
  captions y 340–516, x 196–885; labels y 1350–1482; 0 violations; caption↔speech 12/12; Whisper 1.0 full and per line; chunk starts continuous.
- Operational: RAM disk /dev/shm/md-e21 (lost on restart); ~88 MB disk before this commit (MP4 39 MB). Disk is the bottleneck for future
  episodes: each delivered MP4 + its git object costs ~50–80 MB.
- Unresolved: not yet watched or listened to by a human; no review folder in this container. Earlier outputs untouched.

## Checkpoint 2026-11-21 — english-22 / batch 22 resumed after a worker restart (sources recorded; rendering)
- Batch 22 (authorised 19 Nov) was interrupted before its first commit; its local source survived. Resumed 21 Nov before batch 23 as the
  batch-23 brief requires. Subject: BYD Flash Charging — Tai 9 (Ti 9) launch 19 Nov 2026 claim + Abu Dhabi press demo (5:17 / 8:57).
  Tesla Megacharger (18 Nov) compared and rejected. Record context/37; SOURCES.md; log row in context/11 (in progress).
- Disk ~108 MB for two episodes: CRF 20 and JPEG QA sheets for batches 22 and 23 (recorded in QA). RAM disk /dev/shm/md-e22.
- Next: build, chunk-start check, thumbnail, QA.md, commit, push, attach; then batch 23 (robot recovery demo, 18–21 Nov).

## Checkpoint 2026-11-21 — english-22 / batch 22 delivered
- production/30s/2026-11-19-english-22/media-diet-30s-english22-01.mp4 (SHA-256 093ffc82e6d85cd7209bb9eb998307901ef8399eceb48d2da07b38d2cf79cb91,
  30.4 MB) + thumbnail-english22-01.jpg (= frame 0, JPEG q2); record context/37; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps (CRF 20), AAC 48 kHz (eng); decode clean;
  −15.2 LUFS / −1.9 dBTP; captions y 360–488, x 194–886; labels y 1344–1478; 0 violations; caption↔speech 10/10; Whisper full 0.976,
  per line 0.988; 14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands: `bash build/render_chunks.sh …` (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs thumbnail-english22-01.png`
  → JPEG q2; QA first/last frames converted to JPEG (PNG copies of this episode's own fresh outputs removed for disk).
- Unresolved: not yet watched or listened to by a human. Earlier outputs untouched. Next: batch 23.

## Checkpoint 2026-11-21 — english-23 / batch 23 (topic + sources recorded; rendering)
- Batch 22 delivered first (8d061f2). All prior topic records read (context/11 rows english06…22; batch 22's actual subject = BYD flash
  charging). Candidates: ReLoco humanoid fall recovery (arXiv 2611.23916, 18 Nov 2026) → chosen; 151-humanoid Guinness dance (17 Nov,
  press only) → rejected (no recovery mechanism/measurement). Record context/38; SOURCES.md; log row in context/11 (in progress).
- Script 80 words / 26.0 s (Whisper-exact takes). Scene: new outdoor paper test lawn + holographic simulation pad; IK paper humanoid; CoM
  from an illustrative mass split; live 2-D statics readout (labelled illustrative); 400 N → 0 N training lift; 47-tile tally; kick-force
  meter. Stills inspected in four framing passes (subjects lifted above the label band, three-quarter angles for depth, boot visible).
- Operational: CRF 23 + JPEG QA/thumbnail for disk (~65 MB free); RAM disk /dev/shm/md-e23. Running: three render_chunks workers.
  Next: chunk-start check, `SKIP_FRAMES=1 bash build/build.sh`, sheets, thumbnail, QA.md, commit, push, attach.
- 2026-11-21 (batch 23, rendering): a render worker died with "Unable to capture screenshot" while free disk swung by ~8 MB (Chromium
  temp files in /tmp with ~20–40 MB free). All workers restarted with `TMPDIR=/dev/shm/md-e23/tmp`; disk then steady at ~60 MB.
  Use TMPDIR on the RAM disk for all future renders. README updated.

## Checkpoint 2026-11-21 — english-23 / batch 23 delivered
- production/30s/2026-11-21-english-23/media-diet-30s-english23-01.mp4 (SHA-256 ae3400bcb5608462f9901af740752704587f013e382c85733a11954f100e60f9,
  17.95 MB, CRF 23) + thumbnail-english23-01.jpg (= frame 0); record context/38; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 364–488, x 196–885; labels y 1341–1476; 0 violations; caption↔speech 10/10; Whisper 1.0 full + per line;
  14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands: `TMPDIR=/dev/shm/md-e23/tmp bash build/render_chunks.sh …` (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` →
  `node build/thumb.mjs /dev/shm/md-e23/thumbnail-english23-01.png` → JPEG q2 in the folder.
- Decisions: ReLoco (18 Nov preprint) over the Guinness dance record; first principles = CoM over support + force sharing + fading
  training aid; payoff = "proves recovery, not toughness" (authors: kick force not measured).
- Unresolved: not yet watched or listened to by a human. Disk ~20 MB after this commit: the next episode needs disk freed by the owner
  (or a fresh session) before rendering — each delivered MP4 + git object costs ~2× its size. Earlier outputs untouched.

## Checkpoint 2026-11-25 — english-24 / batch 24 (authorised 23 Nov; topic + sources recorded; rendering in RAM)
- Start state: batch 23 complete (62dc6a7 = remote); no batch-24 output or checkpoint anywhere (local, remote); root disk 20 MB free;
  container restarted (RAM disk empty). The owner asked to preserve all caches and prior work and to use a RAM-backed or alternate volume:
  only /dev/shm (16 GB) qualifies, so batch 24 is produced in a sparse partial clone at /dev/shm/repo24 and pushed from there; the disk
  checkout is left untouched (it will be behind the remote).
- Candidates: Microsoft 365 PIR (dated 20 Nov 2026) on the 12 Nov Outlook outage → chosen (verified cascade mechanism + planned fixes);
  Amazon Prime Air drone cable strike (20 Nov) → rejected (cause under FAA investigation); Zoox/VT pedestrian sounds → not fresh (Sept).
  Record context/39; SOURCES.md; log row in context/11 (in progress).
- Script 77 words / 26.5 s (Whisper-exact). Scene: paper server floor + cutaway + stylised world map; illustrative load numbers; CRF 20.
- Next: render (3 workers, TMPDIR in RAM), chunk-start check, `SKIP_FRAMES=1 bash build/build.sh`, sheets, thumbnail, QA.md, commit,
  push from /dev/shm/repo24, attach.

## Checkpoint 2026-11-25 — english-24 / batch 24 delivered (produced and staged in RAM)
- production/30s/2026-11-23-english-24/media-diet-30s-english24-01.mp4 (SHA-256 9d95b22ec133a4a3bc4251ef52d81b905a89f7985392148ffd3613f2fb13b9d7,
  15.8 MB, CRF 20) + thumbnail-english24-01.jpg (= frame 0); record context/39; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 360–488, x 192–888; labels y 1342–1476; 0 violations; caption↔speech 10/10; Whisper 1.0 full + per line;
  14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands (in /dev/shm/repo24/videos/media-diet/production/30s/2026-11-23-english-24): `TMPDIR=/dev/shm/md-e24/tmp bash build/render_chunks.sh …`
  (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs /dev/shm/md-e24/thumbnail-english24-01.png` → JPEG q2;
  commits pushed from the RAM clone.
- Unresolved: not yet watched or listened to by a human. The disk checkout /home/user/animations is untouched and behind the remote
  (root disk 19–20 MB free; pulling needs ≈ the new MP4's size). /dev/shm is wiped on restart, so a resumed session should re-clone
  (sparse, blob-less) into RAM or run on a fresh machine. Earlier outputs and caches untouched.

## Checkpoint 2026-11-27 — english-25 / batch 25 (authorised 27 Nov; topic + sources recorded; rendering in RAM)
- Start state: remote tip 68323bc (batch 24 delivered); no batch-25 output or checkpoint anywhere. Container restarted; root disk ~17 MB.
  A fetch into the disk checkout failed (disk full) and left 43 unreachable partial objects (17.4 MB) + a temp file; only those were
  removed (pre-fetch state restored, fsck clean). Episode produced in a RAM sparse clone (/dev/shm/repo25), pushed from there.
- Candidates: ESA Hera's Dimorphos images (25 Nov 2026) → chosen (dramatic, primary-sourced, mechanism measured: β = 3.61, Cheng et al.
  2023); FCC 1-million-satellite authorisation (25 Nov) → rejected (regulatory, speculative). Record context/40; SOURCES.md; log row.
- Script 80 words / 25.8 s (Whisper-exact). Scene: paper deep-space diorama (Dimorphos crater face, Hera, DART, plume, arrows, bars,
  paper Earth). CRF 20. Next: render (3 workers), chunk-start check, build, sheets, thumbnail, QA.md, commit, push, attach.

## Checkpoint 2026-11-27 — english-25 / batch 25 delivered (produced and staged in RAM)
- production/30s/2026-11-27-english-25/media-diet-30s-english25-01.mp4 (SHA-256 102d27f0b6da2bb8adf2fd673d88c42308f9479a0020a9892e63ed3a2356a29c,
  16.7 MB, CRF 20) + thumbnail-english25-01.jpg (= frame 0); record context/40; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 362–488, x 191–888; labels y 1340–1478; 0 violations; caption↔speech 9/9; Whisper 1.0 full + per line (after
  correcting the ASR number map for "6 kilometers"); 14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands (in /dev/shm/repo25/videos/media-diet/production/30s/2026-11-27-english-25): `TMPDIR=/dev/shm/md-e25/tmp bash build/render_chunks.sh …`
  (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `build/asr_check_en.py media-diet-30s-english25-01.mp4 qa/asr.json` (re-run) →
  `node build/thumb.mjs /dev/shm/md-e25/thumbnail-english25-01.png` → JPEG q2; commits pushed from the RAM clone.
- Unresolved: not yet watched or listened to by a human. The disk checkout /home/user/animations stays at 62dc6a7 (behind the remote;
  root disk ~17 MB free; never fetch into it — a fetch fills the disk). /dev/shm is wiped on restart: resume by re-cloning (sparse,
  blob-less) into RAM. Earlier outputs and caches untouched.

## Checkpoint 2026-11-29 — english-26 / batch 26 (authorised 29 Nov; topic + sources recorded; rendering in RAM)
- Start state: container restarted (RAM empty), root disk ~14.5 MB; remote tip b794264 (batch 25 delivered: all files present; no
  unfinished batch-25 assets beyond cleared RAM scratch); no batch-26 output anywhere. Disk checkout untouched (not fetched into).
- Candidates: ITER 7th sector module lift (ITER Newsline, operation 25–26 Nov 2026) → chosen (primary source with measurements; wedge
  geometry 140 mm × sin 20° ≈ 48 mm + sway damping); metal-powder afterburner ground test (reported 28 Nov) → rejected (thin primary
  sourcing; energy-density overlap with english-16). Record context/41; SOURCES.md; log row in context/11 (in progress).
- Script 82 words / 27.5 s (Whisper-checked; ITER on screen only). Scene: paper tokamak pit (ring of 40° wedges, solenoid, crane rig);
  offset shown ×10 (labelled). Next: render (3 workers), chunk-start check, build, sheets, thumbnail, QA.md, commit, push, attach.

## Checkpoint 2026-11-29 — english-26 / batch 26 delivered (produced and staged in RAM)
- production/30s/2026-11-29-english-26/media-diet-30s-english26-01.mp4 (SHA-256 c872a2c24b8ea9793cf67fbba96be6cb8a825bfc07e1f24edf54a1c6c33d1a5a,
  30.8 MB, CRF 20) + thumbnail-english26-01.jpg (= frame 0); record context/41; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 345–509, x 194–887; labels y 1342–1476; 0 violations; caption↔speech 10/10; Whisper per line 1.0 (single pass
  0.988, tally quirk); 14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands (in /dev/shm/repo26/videos/media-diet/production/30s/2026-11-29-english-26): `TMPDIR=/dev/shm/md-e26/tmp bash build/render_chunks.sh …`
  (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs /dev/shm/md-e26/thumbnail-english26-01.png` → JPEG q2;
  commits pushed from the RAM clone.
- Unresolved: not yet watched or listened to by a human. Disk checkout /home/user/animations stays at 62dc6a7 (behind; ~14 MB free —
  never fetch into it). /dev/shm is wiped on restart: resume by re-cloning (sparse, blob-less) into RAM. Earlier outputs and caches untouched.

## Checkpoint 2026-11-30 — english-27 / batch 27 (authorised 30 Nov; topic + sources recorded; rendering in RAM)
- Start state: container restarted (RAM empty), root disk ~11.8 MB; remote tip eb215d3 (batch 26 delivered, complete — nothing to finish);
  no batch-27 output anywhere. Disk checkout untouched.
- Candidates: fire-suit robot dog (test 25 Nov 2026; Science and Technology Daily via IT之家 26 Nov; SCMP 27 Nov) → chosen (dramatic,
  measured inside-vs-outside result); JAXA LUPEX tracked rover (29 Nov) → rejected (measurement doesn't show the mechanism); Empa net
  (10 Nov) outside window. Record context/42; SOURCES.md; log row in context/11 (in progress).
- Script 75 words / 26.7 s (Whisper-exact). Scene: paper fire-station yard with animated flames, suited robot dog, x-ray battery, 6 mm
  swatch + rocket, layered cutaway, thermometers, firefighter. Next: render, chunk check, build, sheets, thumbnail, QA.md, push, attach.

## Checkpoint 2026-11-30 — english-27 / batch 27 delivered (produced and staged in RAM)
- production/30s/2026-11-30-english-27/media-diet-30s-english27-01.mp4 (SHA-256 a3d7767209ba58241795e702b784ba4bf3bc98389a0098ede6ec9271bb5a9fc0,
  25.1 MB, CRF 20) + thumbnail-english27-01.jpg (= frame 0); record context/42; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.8 dBTP; captions y 372–488, x 191–887; labels y 1341–1476; 0 violations; caption↔speech 8/8; Whisper 1.0 full + per line;
  14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Commands (in /dev/shm/repo27/videos/media-diet/production/30s/2026-11-30-english-27): `TMPDIR=/dev/shm/md-e27/tmp bash build/render_chunks.sh …`
  (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs /dev/shm/md-e27/thumbnail-english27-01.png` → JPEG q2;
  commits pushed from the RAM clone.
- Unresolved: not yet watched or listened to by a human. Disk checkout /home/user/animations stays at 62dc6a7 (behind; ~11 MB free —
  never fetch into it). /dev/shm is wiped on restart: resume by re-cloning (sparse, blob-less) into RAM. Earlier outputs and caches untouched.

## Checkpoint 2026-12-01 — english-28 / batch 28 (authorised 1 Dec; topic + sources recorded; rendering in RAM)
- Start state: container restarted (RAM empty), root disk ~9 MB free; remote tip d51db2b (batch 27 delivered, complete — nothing to
  finish); no batch-28 output anywhere. Disk checkout untouched (62dc6a7).
- Candidates: revised EU Switch 2 screw-in battery (iFixit teardown reported by The Verge 30 Nov 2026; Nintendo UK support page; EU
  Battery Regulation, 18 Feb 2027) → chosen; WashU polymer (20 Nov) outside window; DARPA power beaming / cylinder sails old. A "5/10"
  score seen in one secondary source only → not used. Record context/43; SOURCES.md; log row in context/11 (in progress).
- Script 79 words / 25.9 s. Scene: blue teardown mat, two generic opened handhelds (glued vs screwed battery), pry card + alcohol
  dropper with foam strands, Phillips screwdriver backing out four screws, generic rulebook + 18 FEB 2027 calendar, paper globe with
  Europe lit, CTA sign. Stills checked over 4 framing passes. Next: render, chunk check, build, sheets, thumbnail, QA.md, push, attach.

## Checkpoint 2026-12-01 — english-28 / batch 28 delivered (produced and staged in RAM)
- production/30s/2026-12-01-english-28/media-diet-30s-english28-01.mp4 (SHA-256 5bbe571850bf259c00f429c21b73436e3ee75a11453b1dda18493136293e264d,
  12.4 MB, CRF 20) + thumbnail-english28-01.jpg (= frame 0); record context/43; context/11 log row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.8 dBTP; captions y 371–488, x 195–886; labels y 1344–1478; 0 violations; caption↔speech 10/10; Whisper per line 1.0 (full pass
  0.987); 14 chunk starts continuous; contact sheets inspected (JPEG previews).
- Fixes: screwdriver teleport between screws → hop (frames 420–539 re-rendered); first QA found a 3-line hook → 2-line hook + separate
  "One isn't." cue (frames 0–119 re-rendered). Old chunk logs moved (not deleted) to /dev/shm/md-e28/old-chunks*.
- Commands (in /dev/shm/repo28/videos/media-diet/production/30s/2026-12-01-english-28): `TMPDIR=/dev/shm/md-e28/tmp bash build/render_chunks.sh …`
  (3 workers) → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs /dev/shm/md-e28/thumbnail-english28-01.png` → JPEG q2;
  commits pushed from the RAM clone.
- Unresolved: not yet watched or listened to by a human. Disk checkout /home/user/animations stays at 62dc6a7 (behind; ~9 MB free —
  never fetch into it). /dev/shm is wiped on restart: resume by re-cloning (sparse, blob-less) into RAM. Earlier outputs and caches untouched.

## Checkpoint 2026-12-02 — english-29 / batch 29 (authorised 2 Dec; topic + sources recorded; rendering on disk)
- Start state: container restarted (RAM empty, no caches anywhere); disk checkout /home/user/animations now at the remote tip b8c640d with
  ~59 GB free → work directly in the disk checkout (the RAM-clone workflow and the "never fetch into the disk checkout" rule were for the
  full-disk period). Batch 28 complete on the remote; nothing unfinished.
- Dependencies reinstalled in production/30s/2026-12-02-english-29 (npm install; .cache/venv from build/requirements.txt + requests;
  Kokoro files SHA-256 OK; Whisper medium downloaded). PyAV 19 breaks faster-whisper file decoding → decode with FFmpeg (QA already does).
- Candidates (all 1 Dec 2026): Amazon Trainium3SR (aboutamazon.com) → chosen; NVIDIA Kyber Galaxy (no cooling figures; heat overlaps
  english-27) and Insta360 Ace Pro 3 (no measurement) rejected. Record context/44; SOURCES.md; log row in context/11 (in progress).
- Frame zero: candidates A ("SAME AI. / 5× FASTER?", glowing SRAM chip hero) vs B ("THE CHIP / IS WAITING.", HBM accelerator) compared in
  a 160-px phone grid → A (stronger subject separation, more specific mystery). Hook caption enlarged to ≤ 150 px / ≤ 720 px wide.
- Script 75 words / 26.75 s (Whisper-exact). Scene: SRAM chip, HBM accelerator, beads, token tiles, proof chart, prompt hand-off, CTA.
  Next: render (3 workers), chunk check, build, sheets, thumbnail, QA.md, push, attach.

## Checkpoint 2026-12-02 — english-29 / batch 29 delivered (produced on disk)
- production/30s/2026-12-02-english-29/media-diet-30s-english29-01.mp4 (SHA-256 8cee3f42d87f64a1ddc3dae2bf4f113e5fd55def074f945ffdea5cc5e0da0dde,
  24.0 MB, CRF 20) + thumbnail-english29-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/44; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 357–590, x 184–895; labels y 1341–1478; 0 violations; caption↔speech 10/10; Whisper 1.0 full + per line; 14 chunk
  starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-02-english-29): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english29-01.png` → JPEG q2. Candidate renders:
  `src/index.html?hook=A|B` (scratch copy of thumb.mjs with the query string).
- Unresolved: not yet watched or listened to by a human. Caches (node_modules, .cache/venv, .cache/models) now live in this episode
  folder (git-ignored); a container restart clears them again. Earlier outputs untouched.

## Checkpoint 2026-12-03 — english-30 / batch 30 (authorised 3 Dec; topic + sources recorded; rendering on disk)
- Start state: container restarted, disk intact (checkout at remote tip f3a5b6e; batch 29 complete; episode-29 dependencies present);
  nothing rendering. Dependencies reused via symlinks.
- Candidates: Fujifilm X-T6 white focus pixels (Fujifilm release 2 Dec 2026) → chosen; Insta360 Ace Pro 3 and NVIDIA Kyber Galaxy
  rejected. Record context/45; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (macro mosaic) vs B (sensor + loupe on a white pixel), same hook "WHY WHITE / PIXELS?", compared in a 160-px grid → B.
- Script 83 words / 26.4 s (Whisper-exact; "X-T6" spoken "ex tee six"). Scene: camera body push-in, mosaic, filter absorption rays,
  green vs white focus pixel, lamp-halving proof with AF threshold, dim-room AF lock, CTA. Next: render, spike scan, build, QA, push.

## Checkpoint 2026-12-03 — english-30 / batch 30 delivered (produced on disk)
- production/30s/2026-12-03-english-30/media-diet-30s-english30-01.mp4 (SHA-256 42fb1e6116ac6391d575ff23330f915ab89a803f64362bce03abb363bf0a0d07,
  12.9 MB, CRF 20) + thumbnail-english30-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/45; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 356–593, x 184–895; labels y 1345–1476; 0 violations; caption↔speech 9/9; Whisper 1.0 full + per line; 14 chunk
  starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-03-english-30): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english30-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored) and are symlinked;
  a disk wipe would need the install steps in that README. Earlier outputs untouched.

## Checkpoint 2026-12-04 — english-31 / batch 31 (authorised 4 Dec; topic + sources recorded; rendering on disk)
- Start state: container restarted, disk intact (checkout at remote tip 0b22de6; batch 30 complete; dependencies present); nothing
  rendering. Dependencies symlinked from episode 29.
- Candidates: UC Berkeley microwave carbon-plasma cement (Nature issue 3 Dec 2026; release 30 Nov) → chosen; NbP nanoribbons (online 25 Nov;
  chip-adjacent) and out-of-scope items rejected. Record context/46; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (fibre-tip plasma macro) vs B (lab microwave), hook "CEMENT IN / 20 SECONDS?", 160-px grid → A.
- Script 69 words / 26.9 s (Whisper-exact). Next: render, spike scan, build, QA, push.

## Checkpoint 2026-12-04 — english-31 / batch 31 delivered (produced on disk)
- production/30s/2026-12-04-english-31/media-diet-30s-english31-01.mp4 (SHA-256 1b43522e7d1f3895fc9d430dc70584144797ae9a400227effa23dac87eb33185,
  15.9 MB, CRF 20) + thumbnail-english31-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/46; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 371–569, x 187–893; labels y 1342–1478; 0 violations; caption↔speech 9/9; Whisper 1.0 full + per line; 14 chunk
  starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-04-english-31): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english31-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.

## Checkpoint 2026-12-05 — english-32 / batch 32 (topic + sources recorded; rendering on disk)
- Start state: container restarted, disk intact (checkout at remote tip a49ef93; batch 31 complete); nothing rendering.
- Candidates: Bombardier Global 8000 speed records (Bombardier 3 Dec 2026) + NASA Glenn mechanism → chosen; Celtic Interconnector and NAU
  air capture rejected. Record context/47; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (jet in a vapour cone) vs B (Mach gauge past 1.0), hook "FASTER THAN / SOUND?", 160-px grid → B.
- Script 73 words / 26.5 s (Whisper-exact). Next: render, spike scan, build, QA, push.

## Checkpoint 2026-12-05 — english-32 / batch 32 delivered (produced on disk)
- production/30s/2026-12-05-english-32/media-diet-30s-english32-01.mp4 (SHA-256 688575d60a76dd5f3a66c6915ba89848057c55cd870504c634655dd3c88b8ded,
  17.4 MB, CRF 20) + thumbnail-english32-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/47; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.0 LUFS /
  −1.9 dBTP; captions y 368–573, x 189–891; labels y 1346–1478; 0 violations; caption↔speech 8/8; Whisper per line 1.0 (full pass
  0.987); 14 chunk starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-05-english-32): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english32-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.

## Checkpoint 2026-12-06 — english-33 / batch 33 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip a61e8ec; batch 32 complete); nothing rendering. Dependencies symlinked from episode 29.
- Candidates: CSSC six-rotor-sail Ro-Ro ship for Airbus parts (Global Times 4 Dec 2026, CCTV citing CSSC) + NASA Glenn "Lift of a
  Rotating Cylinder" → chosen; optical time reflection and humanoid-robot pricing rejected. Record context/48; SOURCES.md; log row in
  context/11 (in progress).
- Frame zero: A (ship's rotor towers) vs B (rotor from above, bent streamlines, sideways push), hook "SAILS THAT / SPIN?", 160-px grid → B
  (focal contrast 15.1 vs 8.1, edge density 0.16 vs 0.18).
- Script 83 words / 26.05 s (Whisper-exact). Cuts 1.45 · 5.39 · 8.07 · 12.79 · 16.85 · 20.27 · 25.91. Next: render, spike scan, build, QA, push.

## Checkpoint 2026-12-06 — english-33 / batch 33 delivered (produced on disk)
- production/30s/2026-12-06-english-33/media-diet-30s-english33-01.mp4 (SHA-256 103aa4a124eef5ea41c2425d97ec5229764d7699ecfe365debc5dc5408ae2620,
  16.9 MB, CRF 20) + thumbnail-english33-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/48; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 353–595, x 186–896; labels y 1341–1478; 0 violations; caption↔speech 8/8; Whisper recall 1.0 full + per line;
  14 chunk starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-06-english-33): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english33-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Privacy: the session email is no longer written into new records (the auto-mode check refused a push containing it); earlier records
  (context/18…47) still contain it — left untouched, flagged to the user.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.


## Checkpoint 2026-12-10 — english-34 / batch 34 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 3638521; batch 33 complete); nothing rendering. Dependencies symlinked from episode 29.
- Candidates: Hyundai NEXO Guinness record (Hyundai newsroom, 9 Dec 2026: 1,468.95 km / 912 mi without refueling; > 2× 720 km
  certified; beats Toyota's 1,360.4 km of 2021) + US DOE/AFDC fuel-cell pages → chosen; Linghang TBM, Haiyan ground-effect craft,
  100C battery, cold EV charging, exascale record, fusion update rejected. Record context/49; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (glowing cutaway SUV) vs B (inside one cell), hook "912 MILES," / "NO REFILL?", 160-px grid → metric tie (hook contrast
  19.5 vs 19.3; focal 9.4 vs 9.5; edges 0.15 vs 0.14) → A on read-at-a-glance and variety vs the last four diagram thumbnails.
- Script 68 words / 25.91 s (Whisper-exact bar the braking/breaking homophone). Cuts 2.50 · 5.87 · 9.92 · 14.47 · 17.37 · 21.62 · 25.77.
- Commands (in production/30s/2026-12-09-english-34): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (3 workers). Next: spike scan, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-10 — english-34 / batch 34 delivered (produced on disk)
- production/30s/2026-12-09-english-34/media-diet-30s-english34-01.mp4 (SHA-256 32c66d87594c87fe71ef5509a34f4e1d99dca62323179a7ea11ea80ec63e9b24,
  14.0 MB, CRF 20) + thumbnail-english34-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/49; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 352–597, x 190–894; labels y 1348–1478; 0 violations; caption↔speech 8/8; Whisper recall 1.0 full + per line;
  14 chunk starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Fix during QA: chunk start 480 flagged — the S5 circuit fade had no effect (motor vanished in one frame) and the source chip overlapped
  the motor → circuit transparent from the start, fade 15.35–15.95 s, no shadow, chip after the fade; chunks 240–539 re-rendered.
- Commands (in production/30s/2026-12-09-english-34): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english34-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched. Earlier records (context/18…47) still contain the session email — left untouched, previously flagged.

## Checkpoint 2026-12-11 — english-35 / batch 35 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 671a7da; batch 34 complete); nothing rendering. Dependencies symlinked from episode 29.
- Candidates: CEEC 350 MW "Nengchu-1" salt-cavern compressed-air storage, first grid connection 10 Dec 2026 (Science and Technology Daily
  + CCTV News citing CEEC: 8 h store / 4 h release, 1.4 million kWh per charge, > 70% efficiency, no fuel burned, cavern ≈ 1,000 m) +
  PNNL CAES page → chosen; DARPA Albatross (primary 11 days old), ship-landing drone, sodium-ion moisture, methanol sail carrier
  (english-33 repeat), quantum entanglement, 3D-printing claim set aside. Record context/50; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (full cutaway) vs B (close on the cavern), hook "A BATTERY" / "OF AIR?", 160-px grid → A (hook contrast 19.0 vs 16.8;
  focal 4.9 vs 2.9; edges 0.17 vs 0.15; B reads as a pool of water).
- Script 76 words / 25.24 s (Whisper-exact). Cuts 1.50 · 5.63 · 9.83 · 13.57 · 16.72 · 21.64 · 25.38.
- Commands (in production/30s/2026-12-11-english-35): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (3 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-11 — english-35 / batch 35 delivered (produced on disk)
- production/30s/2026-12-11-english-35/media-diet-30s-english35-01.mp4 (SHA-256 922831ad226d84c3279e33faf7d353db32ad053dfa8ba997208ca00aea5abfa6,
  15.3 MB, CRF 20) + thumbnail-english35-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/50; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 351–601, x 184–897; labels y 1344–1476; 0 violations; caption↔speech 8/8; Whisper recall 1.0 full + per line;
  music 10.0–19.8 dB under speech; 14 chunk starts continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-11-english-35): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english35-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Figures are CEEC's as reported (no CEEC release on its site at fetch time).
  Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked. Earlier outputs untouched.

## Checkpoint 2026-12-12 — english-36 / batch 36 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 4bad5fc; batch 35 complete); nothing rendering. Dependencies symlinked from episode 29.
- Candidates: NASA 2001 Mars Odyssey end of mission (NASA Mars blog 8 Dec 2026 + Perseverance update 11 Dec 2026, inside 72 h: four
  reaction wheels, one failed 2013, one early Nov 2026, two left, at least three needed; thrusters on hydrazine; tank-pressure drop 6 Dec;
  end-of-mission command 7 Dec; "more than 25 years") + NASA/JPL 2023 mechanism page → chosen; Perseverance radio fix, EPFL photonic
  chip, floating wind-to-hydrogen, Kodak microfilm, Airbus tanker set aside. Record context/51; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (orbiter in front of Mars) vs B (close on the four wheels), hook "ONE WHEEL" / "SHORT." (134 px), 160-px grid → B (focal
  contrast 10.0 vs 7.8; hook contrast 16.7 vs 17.0; edges 0.15 vs 0.13; A's crosses shrink to dots).
- Script 76 words / 25.40 s (Whisper-exact). Cuts 1.47 · 6.34 · 9.89 · 13.10 · 15.89 · 20.72 · 25.60.
- Commands (in production/30s/2026-12-12-english-36): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (3 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-12 — english-36 / batch 36 delivered (produced on disk)
- production/30s/2026-12-12-english-36/media-diet-30s-english36-01.mp4 (SHA-256 959330caa3ac6e780c4574aaeede2e7e46c556f154d1a6e4848b9070ab97c260,
  15.9 MB, CRF 20) + thumbnail-english36-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/51; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.9 dBTP; captions y 354–594, x 187–896; labels x 188–893, y 1343–1476; 0 violations (first build 172: two chips too wide → shortened,
  chunks 240–479 re-rendered); caption↔speech 10/10; Whisper recall 1.0 full + per line; music 10.9–21.8 dB under speech; 15 chunk starts
  continuous; full-frame spike scan clean; contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-12-english-36): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (3 workers; 4 for the re-render)
  → `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english36-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.

## Checkpoint 2026-12-13 — english-37 / batch 37 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip a6ca28c; batch 36 complete); nothing rendering. Dependencies symlinked from episode 29.
- Candidates: U-Michigan flexible-tail flapping foil for wave-powered boats (J. Fluids Eng. e70004, online 27 Nov 2026 per Crossref,
  CC BY 4.0, ONR-funded; arXiv:2608.06561, 6 Aug 2026; New Atlas 12 Dec 2026 inside 72 h): fully flexible tail up to ~164 % higher
  thrust-to-power in all conditions, mid-flexible up to ~66 % more thrust; wake: rigid vortices close and decaying within ~1 chord,
  flexible wider spacing and longer jet → chosen. Discord client, Aurora data centre, iodine thruster, Tianju ship, Gemini, Quaise (repeat)
  set aside. Wiley and U-M news pages refuse automated requests (not cited). Record context/52; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (robot boat on a wave, bent soft fins, thrust arrows) vs B (lab-fin macro + swirl wake), hook "BENDY" / "BEATS STIFF"
  (125 px), 160-px grid → A (focal contrast 7.3 vs 7.1; hook contrast 19.2 vs 18.3; edges 0.11 vs 0.05; A recognisable as a boat).
- Script 78 words / 26.41 s (Whisper-exact; "into push" → "into thrust"). Cuts 1.39 · 5.82 · 8.75 · 13.26 · 15.96 · 22.08 · 26.06.
- Format rule re-checked mid-render (context/11: no decorative motion, no ambient particles): water specks and plant sway removed, sea
  frozen behind the CTA; first ~200 frames discarded and the full render restarted.
- Commands (in production/30s/2026-12-13-english-37): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (4 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-13 — english-37 / batch 37 delivered (produced on disk)
- production/30s/2026-12-13-english-37/media-diet-30s-english37-01.mp4 (SHA-256 529e0961ec8ebb9ee46f6f09371cc7a5cf07fd771dcccd2eb1e83e906aef03e6,
  13.4 MB, CRF 20) + thumbnail-english37-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/52; context/11 log
  row → delivered; QA.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −2.0 dBTP; captions y 362–585, x 187–895; labels x 202–877, y 1341–1476; 0 violations; caption↔speech 10/10; Whisper recall 1.0 full +
  per line; music 12.6–20.7 dB under speech (after lowering the chord under V4: was 9.0 dB); 15 chunk starts continuous; spike scan clean
  (S6 pull-out only); contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-13-english-37): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (4 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` (twice) → `node build/thumb.mjs <scratch>/thumbnail-english37-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.

## Checkpoint 2026-12-14 — english-38 / batch 38 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 5c568b9; batch 37 complete); nothing rendering. Dependencies symlinked from episode 29.
- Topic: Energy Singularity's HH70 all-HTS tokamak held 19,835 s of steady plasma on 11 Dec 2026 (17:23 Beijing; company release dated
  11 Dec), beating TRIAM-1M's 18,974 s record from 2003 by 861 s (~14 min); IE coverage 13 Dec 2026 (no electricity / net gain). About
  74 h old at research time → "clearly dated recent story" fallback, stated in SOURCES.md. Repeat check: only fusion episode is
  english-26 (ITER assembly logistics) — different subject. Perovskite 35.5 % (no primary), Kodak microfilm, spiderweb sensors, offshore
  wind-solar set aside. Record context/53; SOURCES.md; log row in context/11 (in progress).
- Frame zero: B (glowing plasma cross-section in the tiled wall ring, amber coil) vs A (whole cutaway machine), hook "5.5 HOURS," /
  "NONSTOP" (136 px), 160-px grid → B (focal contrast 4.0 vs 2.4; hook contrast 19.8 vs 18.4; edges 0.14 vs 0.18). HOOKV default 'B'.
- Script 76 words / 26.32 s (Whisper-exact after reordering V2). Cuts 2.11 · 6.59 · 10.09 · 14.05 · 17.31 · 21.90 · 25.79.
- Commands (in production/30s/2026-12-14-english-38): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  starts set → `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (4 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-14 — english-38 / batch 38 delivered (produced on disk)
- production/30s/2026-12-14-english-38/media-diet-30s-english38-01.mp4 (SHA-256 9781276200b726892484739242ee2d275c1b42a219573d556741415a29f934e0,
  15.2 MB, CRF 20) + thumbnail-english38-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/53; context/11 log
  row → delivered; QA.md and BRIEF-SCRIPT-STORYBOARD.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.0 LUFS /
  −2.0 dBTP; captions y 352–596, x 185–893; labels x 202–877, y 1341–1476; 0 violations; caption↔speech 12/12; Whisper recall 1.0 full +
  per line; music 13.2–16.6 dB under speech (after lowering the chord under V4: was 10.1 dB); 15 chunk starts continuous; spike scan clean;
  contact sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-14-english-38): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (4 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` (twice) → `node build/thumb.mjs <scratch>/thumbnail-english38-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human; the run was ~74 h old at research time (fallback stated). Dependencies live in
  ../2026-12-02-english-29 (git-ignored), symlinked. Earlier outputs untouched.

## Checkpoint 2026-12-15 — english-39 / batch 39 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 16bd9f7; batch 38 complete); nothing rendering. Dependencies symlinked from episode 29.
- Topic: KAIST (release dated 14 Dec 2026; IE 15 Dec 2026 08:17 UTC) — anode-free lithium-metal cells: uneven lithium on the copper
  collector reacts lithium away; added LiBF4's BF4 anions adsorb on the copper before the first charge (KAIST: like priming a wall), so
  lithium deposits evenly and densely; 1.29 Ah pouch cell at 1.5 g/Ah: 160 % more discharge capacity (2.6x) than the baseline cell after
  100 cycles (Nature Communications, doi 10.1038/s41467-026-79429-1, online 15 Nov 2026). ~1.5 days old at research time (inside 72 h).
  Repeat check: no anode-free / electrolyte / SEI / KAIST episode; english-22 (BYD plating on graphite) is a different mechanism. GaN
  59.8 W/mm, gallium e-waste gold, Kodiak trucks, NY offshore wind, BepiColombo (>72 h), Starship (repeat) set aside. Record context/54;
  SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (whole cell cross-section, glowing gold dashed empty anode slot) vs B (three-quarter close on the slot), hook
  "BUILT WITH" / "NO ANODE" (136 px), 160-px grid → A (focal contrast 8.1 vs 3.1; hook contrast 19.4 vs 17.2; edges 0.12 vs 0.09).
  HOOKV default 'A'.
- Script 79 words / 26.46 s (Whisper-exact after rewording V2 "onto" and replacing spoken "KAIST" with "Korean researchers").
  Cuts 2.10 · 4.47 · 7.82 · 10.91 · 12.99 · 17.37 · 19.40 · 25.52. Stem check before render: chords under V3/V4/V5/V7 lowered → music
  13.4–17.4 dB under speech.
- Commands (in production/30s/2026-12-15-english-39): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  starts set → `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (4 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-15 — english-39 / batch 39 delivered (produced on disk)
- production/30s/2026-12-15-english-39/media-diet-30s-english39-01.mp4 (SHA-256 af99fcd1932e09d55fa491989b3af494124541056ae90aa4ed07315b71fd8f00,
  11.6 MB, CRF 20) + thumbnail-english39-01.jpg (= frame 0 = frame-zero candidate A; B not exported); record context/54; context/11 log
  row → delivered; QA.md and BRIEF-SCRIPT-STORYBOARD.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.8 dBTP; captions y 354–596, x 186–892; labels x 204–878, y 1341–1476; 0 violations; caption↔speech 12/12; Whisper recall 1.0 full +
  per line; music 13.4–17.4 dB under speech (chords lowered before rendering); 15 chunk starts continuous; spike scan clean; contact
  sheets inspected (JPEG previews).
- Commands (in production/30s/2026-12-15-english-39): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (4 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english39-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched.

## Checkpoint 2026-12-16 — english-40 / batch 40 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip 1c8b860; batch 39 complete); nothing rendering. Dependencies symlinked from episode 29.
- Topic: LG Electronics (release, Seoul, 16 Dec 2026, 00:50 UTC; The Verge 16 Dec 2026) — Quad Color Micro RGB AI TV (MRGB99, 116-inch):
  red, green, blue and cyan (RGBC) light sources with a matching four-color filter; LG claims up to 130 % BT.2020 color gamut coverage
  "based on color gamut area ratio". Hours old at research time (inside 72 h). Repeat check: no display / TV / gamut episode (english-30
  is a camera sensor). Shuangjiangkou dam, Wikimedia costs, MetOp-SG-B1, Galleri, lab results, BYD (repeat), Starship (repeat) set aside.
  Record context/55; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (LED backlight macro, cyan chip glowing) vs B (color chart, triangle stretched to a cyan fourth corner), hook
  "A FOURTH" / "COLOR" (150 px), 160-px grid → B (focal contrast 12.1 vs 6.9; hook contrast 18.8 vs 18.4). HOOKV default 'B'.
- Script 75 words / 26.75 s (Whisper-exact per take; V7 shortened so speech ends 28.93 s). Cuts 2.34 · 5.89 · 8.99 · 11.92 · 14.90 ·
  17.31 · 20.31 · 25.73. Stem check before render: music 13.2–16.0 dB under speech.
- Commands (in production/30s/2026-12-16-english-40): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  starts set → `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body; `TMPDIR=<scratch>/tmp bash
  build/render_chunks.sh …` (4 workers). Next: continuity/spike scans, `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-16 — english-40 / batch 40 delivered (produced on disk)
- production/30s/2026-12-16-english-40/media-diet-30s-english40-01.mp4 (SHA-256 b76e42710a23c1fac292f3ad76ec4aaf48b3cd7156cf5dad5e720e8819491be5,
  12.1 MB, CRF 20) + thumbnail-english40-01.jpg (= frame 0 = frame-zero candidate B; A not exported); record context/55; context/11 log
  row → delivered; QA.md and BRIEF-SCRIPT-STORYBOARD.md written.
- Checks: 900 frames, 30.000 s video/audio/container, H.264 High yuv420p 1080×1920 30 fps, AAC 48 kHz (eng); decode clean; −15.1 LUFS /
  −1.8 dBTP; captions y 342–612, x 193–888; labels x 204–876, y 1339–1478; 0 violations; caption↔speech 9/9; Whisper recall 1.0 full +
  per line; music 13.2–16.0 dB under speech; 15 chunk starts continuous; spike scan clean; contact sheets inspected (JPEG previews).
- Render fix (decision): the first full render showed a deterministic SwiftShader fault in S3 (frames 194–260: black half-frame, desk
  drawn over the chart). Cause isolated to the two large desk-mat cards (huge triangles + bump map). Fix in src/film.js: those mats are
  rebuilt as 24 × 24-segment boxes with no bump map; all 900 frames re-rendered. Reuse this fix if a later episode reuses those cameras.
- Commands (in production/30s/2026-12-16-english-40): `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (4 workers) →
  `SKIP_FRAMES=1 bash build/build.sh` → `node build/thumb.mjs <scratch>/thumbnail-english40-01.png` → JPEG q2. Candidates: `src/index.html?hook=A|B`.
- Unresolved: not yet watched or listened to by a human. Dependencies live in ../2026-12-02-english-29 (git-ignored), symlinked.
  Earlier outputs untouched. Session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Checkpoint 2026-12-18 — english-41 / batch 41 (topic + sources recorded; rendering on disk)
- Start state: disk intact (checkout at remote tip ea1e06d; batch 40 complete); nothing rendering. Dependencies symlinked from episode 29.
- Topic: Physics World's 2026 Breakthrough of the Year (17 Dec 2026, one day old at research time): the first nuclear clocks (PTB /
  TU Wien; Tsinghua). Mechanism and numbers: nucleus ~100,000× smaller than an atom and far less affected by electromagnetic noise
  (Physics World); laser matched to thorium-229 within a millionth of an electron volt; Vienna clock stable for over 24 h without
  intervention (PTB release / Nature, 7 Oct 2026). Repeat check: no clock / timekeeping / metrology episode. Set aside: Gemini Live
  Duplex 1 (benchmark, no physical mechanism), NASA X-59 50th flight (close to english-32), MetOp-SG-B1, D-Wave, WeRide, chip
  investments, older stories. Record context/56; SOURCES.md; log row in context/11 (in progress).
- Frame zero: A (atom cut-away, violet beam on the nucleus) vs B (bench: beam through a glowing crystal before a 24-hour dial), hook
  "NUCLEAR" / "CLOCK" (150 px), 160-px grid → B (focal contrast 8.9 vs 6.5). HOOKV default 'B'.
- Script 76 words / 26.18 s (Whisper-exact per take; gaps 0.28 s, speech ends 27.91 s). Cuts 3.25 · 6.41 · 9.41 · 14.14 · 17.57 ·
  20.29 · 24.71. Stem check before render: music 14.4–17.4 dB under speech.
- Commands (in production/30s/2026-12-18-english-41): `.cache/venv/bin/python build/voice.py src/timeline.json audio/narration` →
  starts set → `build/cues.py` → `build/audio.py`; film.js = header + english-29 renderer core + episode body (english-40 desk-mat fix
  kept); `TMPDIR=<scratch>/tmp bash build/render_chunks.sh …` (4 workers, ~34 frames/min). Next: continuity/spike scans,
  `SKIP_FRAMES=1 bash build/build.sh`, QA, thumbnail, push.

## Checkpoint 2026-12-18 — english-41 / batch 41 delivered
- Render: 900 frames in one pass (4 workers, ~26 min); continuity 0 flagged at 15 chunk starts; spike scan 0 one-frame spikes; large
  non-cut change only at frames 392–423 (field ribbons sweeping across the S4 close-up), inspected frame by frame: correct motion.
- `SKIP_FRAMES=1 bash build/build.sh` (one run): H.264 High yuv420p 1080×1920 30 fps, 900 frames, 30.000 s video/audio/container,
  AAC 48 kHz; full decode clean; −15.2 LUFS, −1.8 dBTP, LRA 2.5 LU; text bounds 0 violations; caption sync 9/9; Whisper recall 1.0
  (full pass word-for-word); stems: music 14.4–17.4 dB under speech. Contact sheets inspected (representative + ±2 frames at cuts).
- Thumbnail: `node build/thumb.mjs <scratch>/thumbnail-english41-01.png` → JPEG q2; PNG = f0000 = candidate B (diff 0.0); JPEG vs MP4
  frame 0 1.74/255.
- Output: production/30s/2026-12-18-english-41/media-diet-30s-english41-01.mp4 (SHA-256 be062882…d8b45b, 12,893,361 bytes) and
  thumbnail-english41-01.jpg (SHA-256 740e9fbb…0290a7). QA.md, BRIEF-SCRIPT-STORYBOARD.md (= context/56), context/11 row delivered.
- Unresolved: not watched or listened to by a human. Next: commit + push to claude-video/media-diet, verify blobs against remote.
