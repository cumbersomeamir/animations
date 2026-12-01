# Progress — 30s stickman production video (WORK IN PROGRESS, not delivered)

## Verified facts
- App: Ideaverse, package com.ideaverseai, branch claude-video/ideaverse, account amir@tensorblue.com.
- Listing (assets/listing.json, sha256 6046aa27…): name "Ideaverse - All in One AI App"; "a platform for creating Images for Instagram and a lot more!"; category SOCIAL; rated 3+; author Tensorblue AI; price 0 INR in snapshot.
- Icon (assets/icon.png, sha256 71309d83…): navy #1B2333, mint #6CDA7E, white sparkles; lightbulb + planet ring.
- Unverified/not claimed: animation/"bring to life", speed, pricing, metrics, any in-app UI.

## Creative decisions
- Stickman creator with mint scarf on a navy planet; clutter tiles (coral/amber/lavender/sky) = "too many apps"; all absorbed tiles turn mint.
- Story: juggle → bonk → buried → phone (real icon) absorbs tiles → idea bulb thrown in → image resolves → shared to friends → hearts form new bulb → icon end card. See storyboard.md.
- Narration: Piper TTS 1.8.0, voice en_US-ljspeech-high (LJ Speech dataset, public domain). "Ideaverse" spoken via phonemes [[ aɪdˈiːə ]] [[ vˈɜːs ]]. Selected takes committed in src/narration/wav (Piper is stochastic). ASR (faster-whisper base.en) confirmed all 8 lines.

## Completed
- src/ renderer (@napi-rs/canvas 1.0.11 → FFmpeg), all 6 scenes animated; stills inspected (several fix rounds: framing, heap coverage, juggle clutter, wind-up arc wrap, phone hop occlusion, CTA spacing).
- Silent full render verified to build (build/video.mp4, not committed).

## Unresolved / next
- Audio engine (numpy/scipy synth score + SFX from build/events.json + narration ducking) not yet written.
- Final mux, contact sheet, ffprobe, decode check, QA.md, output/ideaverse-30s.mp4 still to do.
- Paused by user's newer request (15s kinetic-reel style test, see 06/07).

## Commands
- cd videos/ideaverse/src && npm ci && node render.mjs --events ../build/events.json --video ../build/video.mp4

---
# CURRENT — production 30s feedback round (2026-11-02) — supersedes the stale notes above
## Facts (verified)
- Style correction recorded in context/11 ("STYLE CORRECTION"): pilot-01 DOCKET newsroom is the default; Riso banned.
- Episode brief + claim/source map: context/15-production-30s-feedback-01.md.
- Narration: cached Kokoro af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; 6 lines, ASR-verified (src/narration).
## Creative decisions
- Pilot engine reused unchanged (renderer, lights, stage, DOCKET rig, IK, camera system, caption pill style).
- New props: MAIL SORTER cabinet (SPAM SCORE gauge, INBOX/SPAM drawers, reader on top), 3 big example envelopes,
  18 mini examples in two clusters, magnifier with live zoom lens, missing-letter ghost, NOT SPAM sticker.
- Captions: pill y 344–520, x 92–988 (exact geometry exported by `node render.mjs --caplog`); nothing drawn above y 340.
- Music: quiet pad progression, event-linked notes/SFX only, no loops.
## Status — DELIVERED
- ideaverse-30s-feedback-01.mp4 rendered (900 frames, 3 SwiftShader workers, ~27 min + 4 targeted re-renders),
  encoded, mastered (−14.7 LUFS / −1.8 dBTP), muxed; QA in feedback-round/QA.md + qa/.
- Commands: see feedback-round/build.sh and qa.sh (ASRPY=<python with faster-whisper> ./qa.sh).
- Unresolved: none blocking. Minor accepted items listed in QA.md.
- Next: await user review. Do not start another episode or create automation unless asked.

---
# CURRENT — production 30s round-02 (2026-11-03) — supersedes the feedback-round status above
## Facts
- Brief: user-approved round 02; topic "How your phone reads text from a photo" (new; history checked). Record: context/16.
- Icon replaced with the current Play icon (03-assets.json); CTA now "Download the Ideaverse app" (context/11 round-02 note).
## Decisions
- Renderer/style/voice/caption treatment reused unchanged from the feedback round; new props: bus timetable board, phone
  (EXAMPLE screen), pattern cabinet (LETTERS/NUMBERS, MATCH meter), candidate + variant cards, menu card.
## Status — DELIVERED
- ideaverse-30s-round02-01.mp4 rendered (900 frames ~51 min, 3 SwiftShader workers, + targeted re-renders 0–85, 388–430,
  555–570), encoded, mastered (−15.0 LUFS / −1.5 dBTP), muxed; QA in 2026-11-03-round-02/QA.md + qa/.
- Commands: 2026-11-03-round-02/build.sh and qa.sh (ASRPY=<python with faster-whisper> ./qa.sh).
- Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s hindi-03 (2026-11-03) — supersedes round-02 status above
## Facts
- Brief: one new Hindi video (all narration + captions Devanagari); topic: remove a background distraction (Google
  Photos Magic Eraser; free/paid per context/17). Icon re-checked: unchanged.
## Decisions
- Voice: Kokoro Hindi voices hm_omega 0.7 + hf_alpha 0.3 (Apache-2.0), speed 1.07; Piper hi_IN rejected (licences).
- Font: Noto Sans Devanagari via @fontsource 5.3.0. Renderer/style unchanged.
## Status — DELIVERED
- ideaverse-30s-hindi03-01.mp4 rendered (900 frames ~49 min + re-renders 184–191, 375–380, 555–900), encoded, mastered
  (−14.9 LUFS), muxed; QA in 2026-11-03-hindi-03/QA.md + qa/ (Hindi ASR via faster-whisper medium).
- Next: await user review (native-speaker listen suggested). No further episode, no automation.

---
# CURRENT — production 30s meme-01 (2026-11-03) — supersedes hindi-03 status above
- Experimental Hindi meme episode (shopping-list fail; photo-editing premise rejected as a repeat of hindi03-01).
- DELIVERED: production/30s/2026-11-03-meme-01/ideaverse-30s-meme-01.mp4 (QA.md + qa/). Recipe saved in context/11
  "Experimental MEME format"; record context/18. Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s hindi-04 (2026-11-04) — supersedes meme-01 status above
- Hindi lesson (accepted DOCKET style): photograph a care label, ask an AI app in Hindi, cross-check label + brand site.
- DELIVERED: production/30s/2026-11-04-hindi-04/ideaverse-30s-hindi04-01.mp4 (QA.md + qa/); record context/19.
- Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s feedback-05 (2026-11-05) — supersedes hindi-04 status above
- Hindi lesson (accepted DOCKET style): long school notice → quoted, verified deadline-and-actions checklist.
- DELIVERED: production/30s/2026-11-05-feedback-05/ideaverse-30s-feedback05-01.mp4 (QA.md + qa/); record context/20.
- Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s english-06 (2026-11-06) — supersedes feedback-05 status above
- English lesson (accepted DOCKET style): phone live captions can mishear numbers — check with the sender.
  (Suggested care-label topic already existed as hindi04-01 → fresh topic chosen.)
- DELIVERED: production/30s/2026-11-06-english-06/ideaverse-30s-english06-01.mp4 (QA.md + qa/); record context/21.
- Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s english-07 (2026-11-06) — supersedes english-06 status above
- English lesson (accepted DOCKET style): photo of a handwritten shopping list → checklist by aisle (crossed-out item
  skipped, ambiguous digit flagged), checked against the photo.
- DELIVERED: production/30s/2026-11-06-english-07/ideaverse-30s-english07-01.mp4 (QA.md + qa/); record context/22.
- Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s english-08 (2026-11-07) — supersedes english-07 status above
## Facts
- Brief: one new English lesson, batch 2026-11-07-english-08. Suggested subject (remove a stranger + generated fill) already
  covered by hindi03-01 → fresh subject: how portrait mode fakes background blur (record context/23, sources there).
## Decisions
- Renderer/style/voice/caption treatment from english-07 unchanged; new scene `src/stage/portrait.js`.
- Line 1 reworded after ASR ("lens" heard as "lends").
## Status — DELIVERED
- production/30s/2026-11-07-english-08/ideaverse-30s-english08-01.mp4 (sha256 b35eee98…e842): 900 frames (~29 min, 3
  SwiftShader workers) + re-renders 108–132, 420–428; encoded, mastered (−15.0 LUFS / −1.5 dBTP), muxed; QA.md + qa/.
- Commands: 2026-11-07-english-08/build.sh and qa.sh (ASRPY=<python with faster-whisper> ./qa.sh).
- Checks: full decode OK; ASR all lines MATCH, no words outside captions; caption SPEC PASS; earlier 13 MP4s unchanged.
- Unresolved: ASR-only listening limitation. Next: await user review. No further episode, no automation.

---
# CURRENT — production 30s english-09 (2026-11-08) — supersedes english-08 status above
## Facts
- Brief: English lesson, batch 2026-11-08-english-09: photo search finds a dog without file names (fresh; record context/24).
- Queued after it (user, 2026-11-09): english-10 (suggested live-captions topic = repeat of english-06 → fresh subject needed)
  and english-11 (suggested passer-by removal = repeat of hindi03-01 → fresh subject needed). Order: 09 → 10 → 11.
## Decisions
- Renderer/style/voice/caption treatment from english-08 unchanged; new scene `src/stage/photosearch.js`.
- s3 reworded twice (accuracy, then ASR) → "not only file names". Query typing clicks removed from under "a beach".
## Status — DELIVERED (2026-11-11)
- english-09: production/30s/2026-11-08-english-09/ideaverse-30s-english09-01.mp4 (sha256 3b444783…db93), QA.md + qa/.

---
# CURRENT — english-10 (2026-11-09) — DELIVERED 2026-11-11
- Suggested live-captions topic = repeat of english06-01 → fresh: how a maps app predicts a jam (context/25).
- production/30s/2026-11-09-english-10/ideaverse-30s-english10-01.mp4 (sha256 86ec2506…57aa), QA.md + qa/.

---
# CURRENT — english-11 (2026-11-09) — DELIVERED 2026-11-11
- Suggested passer-by removal = repeat of hindi03-01 → fresh: hum to search (context/26).
- production/30s/2026-11-09-english-11/ideaverse-30s-english11-01.mp4 (sha256 cab458f8…8b59), QA.md + qa/.

# CURRENT — english-12 (2026-11-11) — DELIVERED
- Voice cloning under the 2026-11-11 rules (record context/27): production/30s/2026-11-11-english-12/ideaverse-30s-english12-01.mp4
  (sha256 31b2a9f6…8e96) + ideaverse-30s-english12-01-thumbnail.png; QA.md + qa/. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-13 (2026-11-13) — DELIVERED (topic corrected by the user: AI hearing aids)
- production/30s/2026-11-13-english-13/ideaverse-30s-english13-01.mp4 (sha256 b2970ca5…4d31) + thumbnail "WHICH VOICE?";
  QA.md + qa/; record context/28. Face ID draft stopped before render (git history 3b655d1), not delivered.
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-14 (2026-11-14) — DELIVERED
- Robot vacuum: camera classes vs thin flat cables (record context/29). production/30s/2026-11-14-english-14/
  ideaverse-30s-english14-01.mp4 (sha256 da6bc6d2…8eae) + thumbnail; QA.md + qa/. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-15 (2026-11-15) — DELIVERED
- Proposed menu-translation topic = repeat of round02-01 → Night Sight (record context/30).
  production/30s/2026-11-15-english-15/ideaverse-30s-english15-01.mp4 (sha256 e6d03c9b…c35c) + thumbnail; QA.md + qa/.
- Commands: build.sh, qa.sh (ASRPY=<python with faster-whisper>). Frames: 900 in 1062 s (3 workers). Icon re-checked (unchanged).
- Checks: full decode OK; ASR all 7 lines MATCH; caption SPEC PASS; 20 earlier MP4s unchanged.
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-16 (2026-11-15, batch16) — DELIVERED
- Proposed hum-to-search topic = repeat of english11-01 → smart-speaker wake words (record context/31).
  production/30s/2026-11-15-english-16/ideaverse-30s-english16-01.mp4 (sha256 8ee36342…8520) + thumbnail; QA.md + qa/.
- Commands: build.sh, qa.sh (ASRPY=<python with faster-whisper>). Frames: 900 in 1078 s (3 workers) + re-render 381–392.
- Checks: full decode OK; ASR all 7 lines MATCH; caption SPEC PASS; 21 earlier MP4s unchanged. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-17 (2026-11-15, batch17) — DELIVERED
- Proposed topic (photo from before the shutter press: frame buffer / zero shutter lag; Top Shot / Live Photos) is new →
  used (record context/32). Icon re-checked against the Play listing: unchanged.
- New scene `src/stage/shutter.js` (original dog-and-hurdle illustration, frame ring, ±1.5 s card, frame-picker phone).
- production/30s/2026-11-15-english-17/ideaverse-30s-english17-01.mp4 (sha256 3b16f0c9…98f0) + thumbnail; QA.md + qa/.
- Frames: 900 in 1017 s (3 workers; the session worker restarted after the render — frames intact) + re-render 28–47
  (first caption boundary moved to 1.05 s after ASR showed "but your" under the previous caption).
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; 22 earlier MP4s unchanged.
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-18 (batch18, worked 2026-11-17) — DELIVERED
- Proposed phishing/spam topic = repeat of feedback-01 → card-payment fraud scoring (record context/33).
  production/30s/2026-11-15-english-18/ideaverse-30s-english18-01.mp4 (sha256 d4f5e176…ba6a) + thumbnail; QA.md + qa/.
- Frames: 900 in 1446 s (3 workers) + re-render 550–899 (card blank-state canvas fix) + 142–179 (card from the cut).
- Checks: full decode OK; ASR all 7 lines MATCH; caption SPEC PASS; 23 earlier MP4s unchanged. Icon re-checked (unchanged).
- Note: web-search quota ran out on 2026-11-15 and reset on 2026-11-17; the job resumed then.
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-19 (2026-11-17, batch19) — DELIVERED
- Proposed object-removal topic = repeat of hindi03-01 → Samsung Galaxy moon photos (record context/34).
  production/30s/2026-11-17-english-19/ideaverse-30s-english19-01.mp4 (sha256 27b5d769…3146) + thumbnail; QA.md + qa/.
- Frames: 900 in 1147 s (3 workers) + re-render 291–340 (shots start at the cut); score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH; caption SPEC PASS; 24 earlier MP4s unchanged. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-20 (2026-11-17 batch20, worked 2026-11-18) — DELIVERED
- Proposed handwritten-list topic = repeat of english07-01 → Face ID odds for look-alikes (record context/35).
  production/30s/2026-11-17-english-20/ideaverse-30s-english20-01.mp4 (sha256 089ada07…5b39) + thumbnail; QA.md + qa/.
- Frames: 900 in 1432 s (3 workers) + re-renders 297–312, 597–659, 303–325 (see QA.md).
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; 25 earlier MP4s unchanged.
  Icon re-checked (unchanged). ASR checker: "1" → "one" + digit-or-word caption test (also copied to english-21).

---
# CURRENT — english-21 (2026-11-18, batch21) — DELIVERED
- Proposed voice-clone topic = repeat of english12-01 → SynthID invisible watermarks / "no mark ≠ real" (record context/36).
  production/30s/2026-11-18-english-21/ideaverse-30s-english21-01.mp4 (sha256 164a40c2…5309) + thumbnail; QA.md + qa/.
- Frames: 900 in 1723 s (3 workers) + re-renders 63–93, 135–172, 309–329; score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; 26 earlier MP4s unchanged.
  Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-22 (2026-11-19, batch22) — DELIVERED
- Topic as briefed: AI slow-mo frame interpolation — "a frame that never happened" (record context/37).
  production/30s/2026-11-19-english-22/ideaverse-30s-english22-01.mp4 (sha256 4ba2ea80…a7a5) + thumbnail; QA.md + qa/.
- Frames: 900 in 1453 s (3 workers) + re-renders 98–170, 620–805; score re-mixed.
- Checks: full decode OK; ASR all 8 lines MATCH, no word outside its caption; caption SPEC PASS in the new y 282–458 band;
  27 earlier MP4s unchanged. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-23 (2026-11-21, batch23) — DELIVERED
- Topic as briefed: Google Project Green Light — anonymous driving trends → timing suggestions → engineers; Boston pilot, one
  crossing, −33% unnecessary stops (record context/38).
  production/30s/2026-11-21-english-23/ideaverse-30s-english23-01.mp4 (sha256 09057c0a…881f) + thumbnail; QA.md + qa/.
- Frames: 900 in 1427 s (3 workers) + re-renders 298–312, 483–580; score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS (y 282–458); 28 earlier MP4s
  unchanged. Icon re-checked (unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-24 (2026-11-23 batch24, finished 2026-11-25) — DELIVERED
- Proposed menu translation = repeat of round02-01 (+ already replaced in english-15) → Optimized Battery Charging: why an iPhone
  pauses at 80% overnight; Charge Now (record context/39).
  production/30s/2026-11-23-english-24/ideaverse-30s-english24-01.mp4 (sha256 ae8236f5…dff6) + thumbnail; QA.md + qa/.
- Resumed after a container restart: the checkpoint (6c13a69) and all 900 rendered frames were intact and reused; then encode,
  mix/master/mux, QA, re-renders 283–375 and 700–722.
- Checks: full decode OK; ASR all 8 lines MATCH, no word outside its caption; caption SPEC PASS (y 282–458); 29 earlier MP4s
  unchanged. Icon re-checked 2026-11-23 (listing updated Nov 23, icon unchanged).
- Next: await user review. No further episode, no automation.

---
# CURRENT — english-25 (2026-11-27 batch25, finished 2026-11-29) — DELIVERED
- Proposed object removal = repeat of hindi03-01 (6th time) → Android Theft Detection Lock (record context/40).
  production/30s/2026-11-27-english-25/ideaverse-30s-english25-01.mp4 (sha256 bf251cb4…393b) + thumbnail; QA.md + qa/.
- Frames: 900 in 1208 s + re-renders 13–131, 258–320, 639–727; score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; earlier MP4s unchanged.

---
# CURRENT — english-26 (2026-11-29 batch26, finished 2026-11-30) — DELIVERED
- Proposed fake-citation topic = repeat of pilot-01's lesson → autocorrect (record context/41).
  production/30s/2026-11-29-english-26/ideaverse-30s-english26-01.mp4 (sha256 0ad3f43a…e2c2) + thumbnail; QA.md + qa/.
- Frames: 900 in 922 s + re-renders 15–112, 200–212, 307–320; score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; earlier MP4s unchanged.

---
# CURRENT — english-27 (2026-11-30 batch27, finished 2026-12-01) — DELIVERED
- Proposed voice-note denoise = repeat of english13-01 → Netflix artwork personalization (record context/42).
  production/30s/2026-11-30-english-27/ideaverse-30s-english27-01.mp4 (sha256 14290f63…fdffc) + thumbnail; QA.md + qa/.
- Re-rendered after a container replacement; + re-renders 115–181, 392–409, 472–510; score re-mixed.
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; earlier MP4s unchanged.

---
# CURRENT — english-28 (2026-12-01, batch28) — DELIVERED
- Proposed semantic photo search = repeat of english09-01 → Maps blue dot + camera calibration (record context/43).
  production/30s/2026-12-01-english-28/ideaverse-30s-english28-01.mp4 (sha256 4c8da47c…68e3) + thumbnail; QA.md + qa/.
- Frames: 900 full render + re-render 693–705 (caption boundary 23.38 → 23.25 s).
- Checks: full decode OK; ASR all 7 lines MATCH, no word outside its caption; caption SPEC PASS; 33 earlier MP4s unchanged.
- Next: wait for the next batch brief.
