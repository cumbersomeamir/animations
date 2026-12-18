# Progress (30-second production video)

## Verified facts
- App Werbens, package com.werbens.app, branch claude-video/werbens, account info@tensorblue.com.
- Listing evidence (assets/listing.json, sha256 verified 710c80fd...): "Discover creators and manage brand campaigns, briefs and conversations."; Android; Business; price 0; Rated 3+; publisher Tensorblue AI.
- Icon (assets/icon.png, sha256 verified b9709c1f...): violet #6234FB background, white ribbon "W".
- Unknowns kept unknown: no metrics, pricing claims, endorsements or outcome guarantees.

## Creative decisions
- Editorial paper-cutout world + expressive stickman rig; violet ribbon motif = cause of every fix. Storyboard: videos/werbens/storyboard.md.
- Narration: Kokoro-82M (Apache-2.0, local, kokoro-js 1.2.1), voice af_heart; brand phoneme override wˈɜɹbɛnz (ASR verified "Werbens"/"Wurbens").
- Music/SFX: to be synthesised procedurally (original).

## Completed (WIP, preserved)
- Project scaffold videos/werbens/project (package.json pinned: @napi-rs/canvas 1.1.0, kokoro-js 1.2.1).
- src/tts.mjs + src/narration.mjs: narration generated and ASR-checked (src/asr_check.mjs, Whisper small.en).
- src/lib/* (rig, props, ribbon, captions, draw, util), src/timeline.mjs, src/scenes.mjs written. Pose sheet verified.
- NOT yet: render.mjs, audio.mjs, full render, QA. No 30s MP4 rendered yet.

## Paused
- 2026-11-01: user redirected to a separate 15s Three.js style test (see 06-style-test.md / 07-test-progress.md). 30s WIP committed unchanged so it can be resumed.

## Next (30s)
- Write render.mjs + audio.mjs, render, inspect stills/contact sheet, QA, fix, deliver videos/werbens/output/werbens-30s.mp4.

## Checkpoint 2026-11-02 (new Code session, educational brief)
- Honest status: UNFINISHED. No 30 s MP4 exists in the repository; render.mjs/audio.mjs were never written. Sources stay
  exactly as committed in 3090eba. Not resumed in this session: the user-approved next brief is the educational pilot
  (see context/08–10). Nothing here was overwritten, trimmed or relabelled.

## Pointer 2026-11-02
- A separate approved round, production-30s-2026-11-02, delivered a NEW 30 s educational video at
  `production/30s/2026-11-02/werbens-30s-production-01.mp4` (see context/11 and 12). The 30 s promo WIP above remains
  unfinished and was not reused.
- Batch production-30s-2026-11-02-batch-02 delivered `production/30s/2026-11-02-batch-02/werbens-30s-production-02.mp4`
  ("The ad that admits a weakness"; see context/11 and 13).
- Feedback round (2026-11-02) delivered `production/30s/2026-11-02-feedback-round/werbens-30s-feedback-01.mp4`
  ("The decoy effect", new "Satisfying Product Theatre" style; see context/11 "Update — feedback round" and context/14).
- Round 02 (2026-11-03) delivered `production/30s/2026-11-03-round-02/werbens-30s-round02-01.mp4` ("One shape,
  everywhere"; context/16). Brand colours/logo corrected from official sources: context/15.
- Hindi 03 (2026-11-03) delivered `production/30s/2026-11-03-hindi-03/werbens-30s-hindi03-01.mp4` (Hindi narration
  via Kokoro hf_alpha + eSpeak NG hi; context/18). Colours/logo from app.werbens.com: context/17.
- Hindi 04 (2026-11-04) delivered `production/30s/2026-11-04-hindi-04/werbens-30s-hindi04-01.mp4` (fair before/after;
  context/19).
- Feedback-05 (2026-11-05) delivered `production/30s/2026-11-05-feedback-05/werbens-30s-feedback05-01.mp4` (offer clarity;
  context/20).
- English-06 (batch 2026-11-06-english-06) delivered `production/30s/2026-11-06-english-06/werbens-30s-english06-01.mp4`
  (attribute framing, English narration + captions, Meshline voice; context/21). Suggested backpack topic replaced (duplicate).
- English-07 (batch 2026-11-06-english-07) delivered `production/30s/2026-11-06-english-07/werbens-30s-english07-01.mp4`
  (anchoring on a fictional café menu; English narration + captions, Meshline voice; context/22).
- English-08 (batch 2026-11-07-english-08) delivered `production/30s/2026-11-07-english-08/werbens-30s-english08-01.mp4`
  (scarcity; suggested "admit a flaw" topic replaced as a duplicate of #02; English narration + captions; context/23).
- English-09 (batch 2026-11-08-english-09) delivered `production/30s/2026-11-08-english-09/werbens-30s-english09-01.mp4`
  (endowed progress; suggested "show the outcome" topic replaced as a duplicate of #01; English narration + captions; context/24).
- English-10 (batch 2026-11-09-english-10) delivered `production/30s/2026-11-09-english-10/werbens-30s-english10-01.mp4`
  (make the next action specific; W3C WCAG 2.2 SC 2.4.4 + F84; English narration + captions; context/25).
- English-11 (batch 2026-11-09-english-11) delivered `production/30s/2026-11-09-english-11/werbens-30s-english11-01.mp4`
  (choice overload; suggested "feature list vs outcome" topic replaced as a duplicate of #01; English narration + captions; context/26).
- 2026-11-11: approved feedback rules persisted in `context/27-approved-feedback-rules-2026-11-11.md` (pointer in context/11);
  they govern english-12 onward.
- English-12 (batch 2026-11-11-english-12) delivered `production/30s/2026-11-11-english-12/werbens-30s-english12-01.mp4` +
  thumbnail (brand positioning: same product, new perception; Häagen-Dazs + McClure 2004; dark-navy app.werbens.com theme; first
  episode under context/27; context/28).
- English-13 (batch 2026-11-13-english-13) delivered `production/30s/2026-11-13-english-13/werbens-30s-english13-01.mp4`
  + thumbnail (IKEA effect; Norton, Mochon & Ariely 2012; IKEA concept statement; dark-navy app.werbens.com theme; context/29).
- English-14 (batch 2026-11-14-english-14) delivered `production/30s/2026-11-14-english-14/werbens-30s-english14-01.mp4`
  + thumbnail (unit pricing + unit effect; CMA mayo snapshot; Pandelaere et al. 2011; dark-navy app.werbens.com theme; context/30).
- 2026-11-15: first-frame rule persisted as context/27 §5.
- English-15 (batch 2026-11-15-english-15) delivered `production/30s/2026-11-15-english-15/werbens-30s-english15-01.mp4`
  + thumbnail (free samples vs ads; Smith & Swinyard 1983; Bawa & Shoemaker 2004; frame 0 = thumbnail; dark-navy app.werbens.com theme; context/31).
- English-16 (batch16 2026-11-15-english-16) delivered `production/30s/2026-11-15-english-16/werbens-30s-english16-01.mp4`
  + thumbnail (compromise effect; proposed decoy topic replaced as a duplicate of #03; Simonson & Tversky 1992; frame 0 = thumbnail; render 2 after a frame review moved in-world text off the platform icon rail; sha256 f074b38a; context/32).
- English-17 (batch17 2026-11-15-english-17) delivered `production/30s/2026-11-15-english-17/werbens-30s-english17-01.mp4`
  + thumbnail (space-to-product ratio / negative space; proposed topic kept, not covered before; Sevilla & Townsend 2016;
  frame 0 = thumbnail: overcrowded shelf with one lit bottle; render 2 after a frame review removed a near-empty transition;
  sha256 2b2d5d43; context/33).
- English-18 (batch18 2026-11-15-english-18) delivered `production/30s/2026-11-15-english-18/werbens-30s-english18-01.mp4`
  + thumbnail (proposed packaging-taste topic covered by the pilot + #14 → switched to sound cues and perceived carbonation,
  "SAME DRINK. DIFFERENT FIZZ?"; Zampini & Spence 2005; frame 0 = thumbnail; panned synthesised fizz bed; render 2 after a
  review merged two too-short caption groups; sha256 ba78e2b4; context/34).
- English-19 (batch19 2026-11-17-english-19) delivered `production/30s/2026-11-17-english-19/werbens-30s-english19-01.mp4`
  + thumbnail (proposed decoy topic covered by #03 → switched to subtractive vs additive option framing, "SAME OPTIONS. BIGGER
  ORDER?"; Park, Jun & MacInnis 2000; UK CCR 2013 reg. 40 for paid extras; frame 0 = thumbnail; render 1 passed review;
  sha256 b468d260; context/35).
- English-20 (batch20 2026-11-17-english-20) delivered `production/30s/2026-11-17-english-20/werbens-30s-english20-01.mp4`
  + thumbnail (left-digit effect, "WHY 99, NOT 100?"; topic not covered before; Thomas & Morwitz 2005, Anderson & Simester 2003,
  Wadhwa & Zhang 2015; frame 0 = thumbnail; live feedback applied (app.werbens.com colours/logo); render 2 after a review
  removed a false intermediate "3.99"; sha256 23ab87bc; context/36).
- English-21 (batch21 2026-11-18-english-21) delivered `production/30s/2026-11-18-english-21/werbens-30s-english21-01.mp4`
  + thumbnail (proposed decoy-vs-compromise topic covered by #03 + #18 → switched to the zero-price effect, "FREE BEATS
  BETTER?"; Shampanier, Mazar & Ariely 2007; Hossain & Saini 2015 limit; frame 0 = thumbnail; live feedback applied
  (app.werbens.com colours/logo); render 2 after a review removed a near-empty lateral move; sha256 87d77b67; context/37).
- English-22 (batch22 2026-11-19-english-22) delivered `production/30s/2026-11-19-english-22/werbens-30s-english22-01.mp4`
  + thumbnail (free-shipping threshold, "THE FREE SHIPPING TRAP"; topic not covered before; Lewis, Singh & Fay 2006; exact
  illustrative math 40+6=46 vs 40+10=50; captions y 293–447 per the brief (now standard, context/27 §6); frame 0 = thumbnail;
  live feedback applied (app.werbens.com colours/logo); render 2 after a review (denser move, longer pause); sha256 434afd8b;
  context/38).
- English-23 (batch23 2026-11-21-english-23) DELIVERED `production/30s/2026-11-21-english-23/werbens-30s-english23-01.mp4`
  + thumbnail (Spotify Wrapped as an identity-sharing distribution format, "THE CUSTOMER BECAME THE CHANNEL"; not covered
  before; first non-pricing topic after five pricing episodes; Spotify Newsroom 2018/2025, Berger 2014, Toubia & Stephen 2013;
  original illustrative card, no metrics; new camera grammar push-in/orbit/crane/descend; frame 0 = thumbnail; captions
  y 293–447; render 2 after a review (records spiral in face-on, spin ends facing the viewer); sha256 5b58d498; context/39).
- English-24 (batch24 2026-11-23-english-24) DELIVERED `production/30s/2026-11-23-english-24/werbens-30s-english24-01.mp4`
  + thumbnail (IKEA's showroom-first store guide + mental simulation of use, "WHY ROOMS COME FIRST?"; not covered before —
  distinct from #15 IKEA effect and #19 space-to-product ratio; IKEA NZ/AU/IN pages, Escalas 2004, Elder & Krishna 2012;
  original miniature store with pop-up rooms, no numbers; new camera grammar: follow-cam along a store path; frame 0 =
  thumbnail; captions y 293–447; render 2 after a review (SHOWROOM FIRST label moved off a light floor plate); sha256 1835159a;
  context/40).
- English-25 (batch25 2026-11-27-english-25) DELIVERED `production/30s/2026-11-27-english-25/werbens-30s-english25-01.mp4`
  + thumbnail (Share a Coke: the cooler became a search for your name, a friend's name a gift, "FIND YOUR NAME?"; not covered
  before — scoped to the shelf purchase mechanism; Coca-Cola history page + 2014/2015/2025 releases, Shapiro et al. 1997; original
  generic bottles, no figures; render 2 after a review (continuous pull-back), completed 2026-11-29 while batch 26 was in
  progress; sha256 498f69d9; context/41).
- English-26 (batch26 2026-11-29-english-26) DELIVERED `production/30s/2026-11-29-english-26/werbens-30s-english26-01.mp4`
  + thumbnail (the Michelin Guide: a free 1900 guide for motorists on unsigned roads → easier trips → more trips → more miles →
  tyres wear out; stars "worth a special journey"; "WHY GIVE IT AWAY?"; not covered before; Michelin-owned pages only,
  unverifiable figures excluded, no campaign results; original map-table props; new camera grammar: map-table macro; frame 0 =
  thumbnail; render 2 after a review (map grows out of the guide; continuous tyre swap); sha256 c5276aef; context/42).
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-27 (batch27 2026-11-30-english-27) DELIVERED `production/30s/2026-11-30-english-27/werbens-30s-english27-01.mp4`
  + thumbnail (how Old Spice turned comments into personal video replies, 2010: writers picked comments and wrote answers, the ad's
  star read them on camera, many took 10–15 minutes, big names first to spread the word and invite comments, 186 replies in 2½ days;
  "THE AD REPLIED?"; not covered before — scoped to the response loop; W+K work page + D&AD case study/archive, no metrics; original
  reply-studio props; new camera grammar "follow one comment"; frame 0 = thumbnail; render 2 after a review (comment-wall camera
  below the label band); sha256 691a4def; context/43). Note: checkpoint 4aac942 committed `build/` by mistake (project .gitignore
  not copied); untracked in e9eb332 — always copy `.gitignore` with the skeleton.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-28 (batch28 2026-12-01-english-28) DELIVERED `production/30s/2026-12-01-english-28/werbens-30s-english28-01.mp4`
  + thumbnail (REI's 2015 Black Friday closure: all 143 stores shut, staff paid to go outside, announced Oct. 26 for Nov. 27, national
  outlets within a day, #OptOutside invited people to share plans outdoors; "CLOSED ON BLACK FRIDAY?"; not covered before;
  contemporaneous BRAIN + ABC7/AP reports quoting REI — rei.com blocked to automated access, an archive copy was refused and not
  worked around; original street diorama; new camera grammar "the street"; frame 0 = thumbnail; render 2 after a review (the panel
  grows out of the roof instead of an empty-sky rise); sha256 7c10b9a6; context/44).
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-29 (batch29 2026-12-02-english-29) DELIVERED `production/30s/2026-12-02-english-29/werbens-30s-english29-01.mp4`
  + thumbnail (the ALS Ice Bucket Challenge, 2014: each person soaked and named who was next; the named had 24 hours to take the bucket
  or donate; public videos carried the next names; $88.5M vs $2.6M in the same four weeks a year apart (34×); "WHO'S NEXT?"; not covered
  before; ALS Association releases on PR Newswire + Facebook newsroom — als.org blocked, not worked around; frame 0 chosen from two
  candidates at 160 px; original splash stage; new camera grammar "the splash"; context/45). The container was re-provisioned:
  node_modules installed in this project (`npm ci --onnxruntime-node-install-cuda=skip`), assembler in `src/assemble.py`.
  Render 2 after a review (render 1 had nearly empty frames at 15.3–15.7 s and 22.0–22.4 s: tiles now rise during the turn, the fan
  stands behind the sinking columns); sha256 93c0e3bc; 0 decode errors, −15.0 LUFS, DOM every frame 0 issues; QA.md notes a harmless
  inactive scale-in (mid-line `//` comment; off-screen when it appears). Check `grep -n "//.*);" src/*.part.js` before each render.
  Next: english-30 (batch30). Re-read CLAUDE.md and this file first.
- English-30 (batch30 2026-12-03-english-30) DELIVERED `production/30s/2026-12-03-english-30/werbens-30s-english30-01.mp4`
  + thumbnail (how Blendtec's Will It Blend? turned a demo into a repeatable series: 2006, the founder blending odd things on camera,
  five videos for $50, six million views in six days, same question / new object / visible verdict, over 120 videos and 219 million
  views by Jan 2013 as reported by Tom Dickson; "WILL IT BLEND?"; not covered before — nearest #05 (single demo) and #17 (free
  samples); Blendtec About page, blog Q&A (Jan 4, 2013) and Will It Blend? page — www.willitblend.com did not resolve, not worked
  around; frame 0 = B from two candidates compared at 160 px; original test bench; new camera grammar "the test bench"; context/46).
  Render 2 after a review (render 1: a nearly empty jar-to-wall pan at 17.65–17.85 s and wall tiles behind the caption pill): the
  five tiles lead the camera, the wall grows from "6" and is complete on "120 videos", and wall tiles are gated by the caption band
  (`bandTimes` in scene_frame.part.js — reuse it whenever a backdrop can drift behind the pill); sha256 3b2d2e78; 0 decode errors,
  −15.0 LUFS, DOM every frame 0 issues, ASR L1–L7 exact. Lessons: part files cannot use `FPS` (not imported into the scene module);
  keep the `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` check before every render.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-31 (batch31 2026-12-04-english-31) DELIVERED `production/30s/2026-12-04-english-31/werbens-30s-english31-01.mp4`
  + thumbnail (how Patagonia's "Don't Buy This Jacket" ad (NYT, Black Friday 2011) made a point about repair and product life: the ad's
  own figures for the jacket (135 liters of water; two-thirds its weight in waste), its Common Threads repair pledge (we help you repair,
  you fix what's broken), no price or discount listed, "buy less"; "DON'T BUY THIS?"; not covered before — nearest #30 REI and #02;
  sources: Patagonia's PDF of the ad (primary for every figure and the pledge), Patagonia's story page (patagonia.com.au;
  www.patagonia.com served maintenance pages — no mirrors), the Sept 2011 release on PR Newswire; frame 0 = B (jacket on a newspaper
  page) from two candidates at 160 px; new camera grammar "the press"; context/47).
  Facts vs. decisions: L6 was rewritten before delivery ("The ad made no sales claim" → "It listed no price, no discount": the ad calls
  the R2 "one of our best sellers"); no sales-effect claim is made anywhere, and the caption says none of the sources reports one.
  Render 4 is the delivered file (render 3 was stopped for the L6 rewrite); sha256 418d42fb; 0 decode errors, −15.0 LUFS / −1.9 dBTP,
  DOM every frame 0 issues, ASR L1–L7 match (L3 "100 and 35", L5 "It's"), L8 "Warbins" (known). Frame review: transition, contact and
  dense cut sheets (`qa/cuts*.png`), no empty frames, nothing behind the caption pill. All 33 earlier MP4s match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english31-01.mp4` (see build.sh).
  Lessons: synth foley types need their own parameters (tick freq, creak/slice dur, thud size) or the SFX stem goes NaN and loudnorm
  fails; re-read the source for every "no …" line before rendering.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-32 (batch32 2026-12-05-english-32) DELIVERED `production/30s/2026-12-05-english-32/werbens-30s-english32-01.mp4`
  + thumbnail (how Spotify Wrapped packaged listening data into shareable cards; "WHO POSTS RAW DATA?"). Topic check: a repeat of #25
  English-23 (Wrapped as identity sharing), so this episode takes the card format and its production instead — 2019 in-app stories
  with a shareable card each, about 535 million images pre-made for launch, the 2021 two-colour Audio Aura, 2026 trading cards; payoff
  "Don't send customers a report. Give each fact its own card."; sources: Spotify Engineering ×2 and Spotify Newsroom ×4 (context/48).
  Facts vs. decisions: "535 million images", not share cards (the source does not say which images); aura colours are app-palette
  tints (illustration); no share-count or reach claim anywhere. Frame 0 = B (the sheet lies flat, the card stands up behind its empty
  cut) from two candidates at 160 px (`qa/thumbnail-phone-grid.png`); both were reframed first so the headline sits on dark navy.
  New camera grammar "the card table". Render 2 is the delivered file (render 1 had a nearly empty frame at 22.4 s: the report now
  slides in as the trading cards begin to clear); sha256 1694669f; 0 decode errors, −15.0 LUFS / −2.0 dBTP, DOM every frame 0 issues,
  ASR L3/L5/L6/L7 exact, L1/L2 "wrap"/"Rapped" homophones per line ("wrapped" in the full-mix pass), L4 "premade", L8 "Warbins"
  (known). Frame review: transition, contact and dense cut sheets (`qa/cuts*.png`), no empty frames, nothing behind the caption pill
  (the sheet's swing-up peaks at y 537). All 34 earlier MP4s match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english32-01.mp4` (see build.sh).
  Lessons: a flat prop under a glow sprite slices it (turn depthTest off while flat); after each prop swap, check the hand-over frames
  for gaps (the 22.4 s gap only showed in the full-render frame review); the mid-line `//` grep check caught one more swallowed
  statement before rendering.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-33 (batch33 2026-12-06-english-33) DELIVERED `production/30s/2026-12-06-english-33/werbens-30s-english33-01.mp4`
  + thumbnail (how Amazon's Frustration-Free Packaging redesigned the opening of a package; "WRAP RAGE?"). Topic check: the brief's
  Share a Coke (names on bottles) repeats #27 English-25 "FIND YOUR NAME?", so it was replaced by this same-genre packaging topic, not
  covered before. Facts (four press.aboutamazon.com releases, Nov 2008 / Nov 2009 / Dec 2013 / Nov 2017; context/49 §4): launched
  Nov 2008 with 19 products; no clamshells or plastic-coated wire ties; "an easy-to-open, recyclable cardboard box"; products "ship in
  their original packaging, eliminating the need for an additional shipping box"; "wrap rage" is Amazon's term; 307 million shipping
  boxes avoided "to date" in Nov 2017 (Amazon's count for its packaging innovations overall — said as "Amazon counted", BY 2017 chip).
  Facts vs. decisions: no sales, review, injury or time-to-open claim (none in the sources); all props generic (no Amazon logo, box
  print or certification logo; the seal is a generic check mark). Frame 0 = A (frontal sealed clamshell pack with scissors jammed in its
  rim) over B (3/4 close-up; logo row covered the blades) at 160 px (`qa/thumbnail-phone-grid.png`). New camera grammar "the packing
  bench". Render 2 is the delivered file (render 1: a mostly empty crane frame at 7.6–8.6 s and the payoff lid rising into the label at
  26.2 s); sha256 876b246a; 0 decode errors, −15.0 LUFS / −1.9 dBTP, DOM every frame 0 issues, ASR L1/L2/L4–L7 exact, L3 "clam
  shells", L8 "Wurbens" (known). Frame review: transition, contact and dense cut sheets (`qa/cuts*.png`), no empty frames, nothing
  behind the caption pill. All 35 earlier MP4s match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english33-01.mp4` (see build.sh).
  Lessons: from a high camera, a lid tipped back past vertical looks taller, not lower (open it partway toward the camera instead);
  props that only appear on a late word leave the crane shot empty before it — start them on the lead-in word; re-check every source
  sentence a line paraphrases (the 2017 "307 million" is cumulative and covers Amazon's packaging innovations overall).
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
- English-34 (batch34 2026-12-09-english-34) DELIVERED `production/30s/2026-12-09-english-34/werbens-30s-english34-01.mp4`
  + thumbnail (how the Guinness Book of Records began as a brewery promotion to settle pub arguments; "WHO'S RIGHT?"). Topic check:
  the brief's Michelin Guide ("encouraged motorists to travel farther") repeats #28 English-26 "WHY GIVE IT AWAY?" (same angle), so it
  was replaced by this same-genre brand-made-book topic, not covered before. Facts (guinnessworldrecords.com "Our story" + timeline,
  read 2026-12-10, verbatim; context/50 §4): Sir Hugh Beaver, Managing Director of the Guinness Brewery, "argued about the fastest
  game bird in Europe and failed to find an answer in any reference book" (early 1950s); 1954 "the idea for a Guinness promotion
  based on the idea of settling pub arguments"; the McWhirter twins, "fact-finding researchers from Fleet Street", compiled it; first
  edition 27 August 1955; 1974 "sales totalling 23,950,000" (said as "nearly 24 million", BY 1974 chip).
  Facts vs. decisions: no beer-sales or other marketing-result claim (none in the sources); no bird species, page count or giveaway;
  all props generic (no Guinness harp, label, wordmark or cover; no person depicted). Frame 0 = A (frontal pints whose speech
  bubbles clash over a spark) over B (3/4; bubbles overlapped, logo row over the right pint) at 160 px (`qa/thumbnail-phone-grid.png`).
  New camera grammar "the pub table". Render 4 is the delivered file (render 1: superseded after the frame review; render 2: stopped
  for two caption groups that dropped a word; render 3: questions from the tables behind passed under the caption pill at
  13.30–13.53 s, now routed round the sides); sha256 91e1a899; 0 decode errors, −15.0 LUFS / −1.9 dBFS, DOM every frame 0 issues,
  caption coverage complete, ASR L1–L4/L6/L7 exact, L5 "McWhorter", L8 "Warbins" (known). Frame review: transition, contact and
  dense cut sheets (`qa/cuts*.png`, incl. every frame of the zip), no empty frames, nothing behind the caption pill. All 36 earlier
  MP4s match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english34-01.mp4` (see build.sh).
  Lessons: check every caption group against the line's word count (`src/qa_caption_cover.mjs` now fails the build on a gap); props
  flying in from behind the subject in a high shot cross the caption band on screen — route them round the sides and check every
  frame of the move, not one frame per 0.2 s; mid-line `//` comments still bite (the pre-render grep and `--check` caught one).
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- English-35 (batch35 2026-12-11-english-35) DELIVERED `production/30s/2026-12-11-english-35/werbens-30s-english35-01.mp4`
  + thumbnail (Movember: the moustache as a month-long conversation starter; "WHY GROW THIS?"). Topic check: the brief's ALS Ice
  Bucket Challenge nomination mechanism repeats #31 English-29 "WHO'S NEXT?" (2026-12-02, context/45: each person named who was next,
  24 hours to take the bucket or donate), so it was replaced by this same-genre charity participation topic, not covered before (no
  Movember or moustache record in any context file or delivered episode). Facts (read 2026-12-11, verbatim in context/51 §4):
  us.movember.com/faq ("On Movember 1st all participants should start completely clean shaven"; "Movember is for one month only";
  "Then regrow your moustache throughout the month"; "each Mo is a conversation starter for men's health"); movember.com/articles/
  raise-funds-save-lives ("Start clean-shaven on 1 November and grow a mustache"); movember.com/about/history ("grow moustaches, raise
  some money, and get people talking about men's health"); Movember Annual Report FY2006-2007 (cdn.movember.com), 2006 campaign
  awareness outcome 02: "Each Mo Bro is a walking billboard having to explain their new look on average twice per day throughout the
  month, resulting in the Movember male health messages being given first hand to over 3 million people" (Movember's own figure, no
  method stated; said as "Movember's report on 2006" and "By its count", with 2006 REPORT / MOVEMBER'S COUNT chips).
  Facts vs. decisions: no money-raised, participant-count or causal donation claim (the report's 2006 table — 56,966
  registrations in all, 45,102 in Australia — was not needed); L4 ("a talk about men's health, and a reason to donate") paraphrases the documented
  mechanism; all props generic (no Movember logo, wordmark or campaign art; no real person). Brand re-check 2026-12-11: app.werbens.com
  unchanged (appweb-dl-1211 = 1210, logo sha256 816c1761 identical). Frame 0 = B (close three-quarter on the bust's handlebar
  moustache) over A (frontal bust + jar; moustache half the size) at 160 px (`qa/thumbnail-phone-grid.png`). New camera grammar "the
  walking billboard". Render 2 is the delivered file (render 1 superseded after the frame review: the far crowd filled the caption
  band and sat behind the pill and 3,000,000+ — the crane shot now fogs from just behind the bust; the payoff asker was cut by the left
  edge — moved in, camera panned); sha256 d3d85a0c; 0 decode errors, −15.0 LUFS / −1.9 dBFS, DOM every frame 0 issues, caption coverage
  complete, ASR full-mix pass hears every word (spelling "mustache", "1st", "firsthand"; L8 "Wurbans"/"Warbins", known). Frame review:
  transition, contact and dense cut sheets (`qa/cuts*.png`), no empty frames, nothing behind the caption pill. All 37 earlier MP4s
  match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english35-01.mp4` (see build.sh).
  Lessons: a crane shot over a large field fills the caption band from behind — fog from just behind the subject (scaled to the
  camera's distance) fades it before the pill; check side figures at the payoff camera's push-in key, not only its first key; the
  per-line ASR window can clip a line's first words — read the full-mix pass too.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- 2026-12-12 English-36 IN PROGRESS → DELIVERED (see the entry below) (`production/30s/2026-12-12-english-36/`): topic "Dove Real Beauty Sketches — the two-drawing
  mechanism". Repeat check: `git grep -i` for dove / real beauty / sketch / unilever / forensic over the whole workspace and the
  context/11 rows 01–37 — no Dove or sketch episode (the nearest, #06 Hindi-04, is an honest product before/after with no beauty filter, a different mechanism) → keep
  the brief's topic. Facts (sources saved in the scratchpad, quoted in context/52): Dove press release, PR Newswire, Englewood Cliffs
  N.J., April 16, 2013 (Gil Zamora, FBI-trained forensic artist; seven women hidden behind a curtain described themselves; each had
  earlier spent a short time with a stranger, who then described her; "Most of the sketches drafted from the stranger's point of view
  showed a more beautiful, happier and frequently more accurate portrayal"); AFP via phys.org, May 20, 2013 (Unilever said the film had
  "been seen more than 114 million times on YouTube and other video platforms", citing Unruly Media). Not used: later view counts, the
  4% / 54% survey figures. Brand re-check 2026-12-12: app.werbens.com unchanged (appweb-dl-1212 = 1211, logo sha256 816c1761 identical).
  Narration (8 lines, Kokoro af_bella 0.7 + am_puck 0.3, speed 0.98) generated and aligned (`src/words.json`, WORD_FIX /
  WORD_TEXT_FIX in narration.js). Decision: camera grammar "the sketch studio" (two easels, a curtain, pencil portraits of one generic
  illustrated woman — no Dove logo, no real person, no real sketches). Next: scene code, frame-0 A/B, render, QA, docs, commit.

- English-36 (batch36 2026-12-12-english-36) DELIVERED `production/30s/2026-12-12-english-36/werbens-30s-english36-01.mp4`
  + thumbnail (Dove Real Beauty Sketches: the two-drawing mechanism; "WHICH IS HER?"). Topic check: no Dove, Real Beauty, sketch,
  Unilever or forensic-artist record in any context file or delivered episode (nearest: #06 Hindi-04, an honest product before/after
  with no beauty filter — a different mechanism) → the brief's topic was kept. Facts (read 2026-12-12, verbatim in context/52 §4):
  Dove press release, PR Newswire, 16 April 2013 (an FBI-trained forensic artist drew women hidden behind a curtain from their own
  descriptions, then from a stranger's after a short meeting; "Most of the sketches drafted from the stranger's point of view showed
  a more beautiful, happier and frequently more accurate portrayal"); AFP via phys.org, 20 May 2013 (Unilever: "been seen more than
  114 million times on YouTube and other video platforms", citing Unruly Media; said as "Unilever reported", UNILEVER · MAY 2013 chip).
  Facts vs. decisions: no sales, brand-result or later view-count claims; the release's survey figures not used; all props generic
  (one invented illustrated woman, no Dove logo or campaign art, no real sketch or real person; bubbles hold doodles, not invented
  quotes). Brand re-check 2026-12-12: app.werbens.com unchanged (appweb-dl-1212 = 1211, logo sha256 816c1761 identical). Frame 0 = B
  (tight frontal pair of sketches) over A (wider studio; faces about two-thirds the size) at 160 px (`qa/thumbnail-phone-grid.png`). New
  camera grammar "the sketch studio" (two easels, a curtain, a flying pencil that draws each sketch line by line). Render 2 is the
  delivered file (render 1 superseded after the frame review: badges 1 and 2 rose into the caption band and floated beside the logo
  tile during the move into the CTA — the badges now shrink right after "compare" and the camera holds until 26.8 s); sha256 60b1f6d5;
  0 decode errors, −15.0 LUFS / −1.9 dBFS, DOM every frame 0 issues, caption coverage complete, ASR full-mix pass hears every word (L8
  "Wurbans"/"Warbins", known). Render 2 vs render 1: frames 0–752 identical (MSE 0.00), the fix in frames 799–866; same sound track.
  Frame review: transition, contact and dense cut sheets (`qa/cuts*.png`), no empty frames, nothing behind the caption pill. All 38
  earlier MP4s match their committed blobs.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english36-01.mp4` (see build.sh).
  Lessons: when the stage sinks for the CTA, anything floating above it (badges, chips) must exit before the camera moves, or it
  crosses the caption band on the way down — check every frame of the CTA move, not only the stills either side; pencil hatching
  reads as stubble if it is zigzagged — use parallel strokes for shading on faces.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- 2026-12-13 English-37 DELIVERED (`production/30s/2026-12-13-english-37/`; record context/53). Facts: the brief's topic "How IKEA used its flat-pack
  packaging as part of the customer promise" repeats #15 English-13 (its L3 was IKEA's own promise "We do our part. You do your part.
  Together we save money", shown with a flat-pack parcel, assembly and a hex key; context/29) and overlaps #26 English-24 (IKEA
  showroom-first store guide; flat packs collected in the self-serve area; context/40) → replaced, per the brief, by a substantially
  different same-genre customer-promise case not covered before (no guarantee / risk-reversal / Hyundai record in any context file):
  Hyundai Assurance (US, 2009) — buy or lease a new Hyundai; if you lose your job within a year, Hyundai takes the car back. Sources
  (saved in the scratchpad `e37/dl-*`, quoted in context/53): Hyundai Motor America releases (5 Jan 2009 via The Auto Channel: program
  "just been announced", protection for buyers "who lose their income"; 3 Feb 2009 via The Auto Channel: January sales 24,512, up 14%,
  "thanks to the rollout of our all new Hyundai Assurance Program", "fear of job loss"; 5 Jan 2010 via PR Newswire: 2009 sales 435,064,
  up 8% on 401,742); AP via NBC News, 3 Feb 2009 (U.S. car and truck sales fell 37% in January, buyers "frightened by the prospect of
  losing their jobs"); WardsAuto, 1 Mar 2009 (buy-back if owners lose their jobs within 12 months; Jan. 3 start; CEO Krafcik: "We've
  taken that off the table for them"); The Truth About Cars, 12 Jan 2010, reporting NPR (fewer than 100 uses in the first year while
  Hyundai sold over 435k vehicles); AP via 6abc, 21 Oct 2009 (spokesman: fewer than 75 returned). NPR (403), CNN Money (503),
  cars.com / just-auto (403) were not readable and were not retried. Brand re-check 2026-12-13: appweb-dl-1213 = 1212, logo sha256
  816c1761 identical. Narration synthesised and aligned (8 lines, 72 words, ends 29.49 s); WORD_FIX pins for L1, L2, L5–L8.
  Decision: camera grammar "the showroom" (sales columns of toy cars, a worry cloud over buyers, the promise, a road out and back, a
  car park, a table). Frame 0 = B (low and close on the mint car high on its column under "HOW DID / IT RISE?", the grey market cars
  sunk low and clipped at the edges) over A (frontal view of the whole five-column chart; the mint car about half the size) at 160 px (`qa/thumbnail-phone-grid.png`). Render 3 is the delivered file
  `werbens-30s-english37-01.mp4`, sha256 c4c000ee, 8,695,338 bytes (render 1 superseded after the frame review: the buyers loomed huge
  during the pull back and the lens entered half outside the frame; render 2 superseded after the DOM check: two promise labels above
  the y 560 label floor → labels at y 620, worry cloud lowered). 30.000000 s, 900 frames, H.264 High 1080×1920 yuv420p, AAC 48 kHz
  stereo; 0 decode errors; −15.0 LUFS / −1.9 dBFS / LRA 2.4; 0 NaN/Inf in mix and stems; DOM every frame 0 issues; caption coverage
  complete; ASR full-mix pass hears every word ("a hundred" for 100; the app name "Warbans", known). Render 3 vs 2 differs only in
  frames 272–423. Frame review: transition, contact and dense cut sheets (`qa/cuts*.png`); only transitional oddities (column caps
  briefly flat at 13.97–14.1 s and 24.03–24.1 s; the seal large in the lower left at 14.2–14.4 s), left as is. All 39 earlier MP4s match
  their committed blobs. Not done: human listening, real-time viewing, phone playback.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `CAND=A|B node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english37-01.mp4` (see build.sh).
  Lessons: check caption coverage before the first render (a group's `to` index one short silently drops the last word); when people
  walk in during a camera pull back they pass close to the lens and loom — start them after the camera settles; place labels with the
  DOM bounds rule (y ≥ 560) in mind, since a label at y 630 with a tall font can still top out above it.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- 2026-12-14 English-38 DELIVERED (`production/30s/2026-12-14-english-38/`; record context/54). Facts: the brief's topic "How the Old
  Spice response campaign used personalized video replies" repeats #29 English-27 (context/43: writers picked comments, the ad's star
  read the answers on camera, 186 replies in 2½ days) → replaced, per the brief, by a same-genre case not covered before (no Wendy's,
  nugget or retweet record in any file): Wendy's "18 million" (Twitter, April–May 2017). Sources (scratchpad `e38/dl-*`, quoted in
  context/54 §4): Guinness World Records news 9 May 2017 ("18 million" reply to a 16-year-old from Reno; 3,430,500 vs Ellen's
  3,430,249); wendys.com page (the tweet "how many retweets for a year of chicken nuggets?"; didn't reach 18M; rewarded with a year's
  supply; $100,000 to the Dave Thomas Foundation for Adoption); NRN 14 Apr 2017 (April 5 start; "18 Million" 6 Apr; Wendy's urging
  tweet 14 Apr; Amazon, Apple Music, Microsoft, LinkedIn joined); NRN 9 May 2017 (Wendy's stands by the request); TechCrunch and
  Fortune 9 May 2017 (3.42M / 3.4M, by about 2,000). Twitter blog (403), CNBC (403), CNN Money (503) not readable, not retried. Brand
  re-check 2026-12-14: appweb-dl-1214 = 1213, logo sha256 816c1761 identical. Narration (9 lines, 76 words, ends 29.27 s); new
  override "retweets" `ɹˌiːtwˈiːts`; WORD_FIX pins for L2, L4, L8, L9.
  Decisions: camera grammar "the goal meter"; the teen is a generic pawn, never named (the hashtag contains his name, so it is not on
  screen or in the narration); the pass margin drawn as 0.09M so it is visible (noted in the record and post caption); the flag folds
  whenever the camera leaves it and pops with the story (`flagVis`). Frame 0 = A (whole meter, fill at the crowned record line far
  below the 18M flag) over B (close on a big mint drum that reads "full") at 160 px (`qa/thumbnail-phone-grid.png`).
  Render 3 is the delivered file `werbens-30s-english38-01.mp4`, sha256 6beeb0a2, 10,265,180 bytes (render 1 superseded after the
  frame review: the flag crossed the caption pill on every camera move past it and sank through the CTA move, 18 MILLION faded in
  over the leaving bubbles; render 2 superseded after the DOM check: CHEER / REWARD reached y 1508 → payoff labels at y 1426).
  30.000000 s, 900 frames, H.264 High 1080×1920 yuv420p, AAC 48 kHz stereo; 0 decode errors; −15.0 LUFS / −1.9 dBFS / LRA 2.2; 0
  NaN/Inf in mix and stems; DOM every frame 0 issues; caption coverage complete (13 groups); ASR full-mix pass hears every word (the
  app name "Warbins", known). Render 3 vs 2 differs only in frames 702–792; audio stream byte-identical. Thumbnail byte-identical to
  candidate A; frame 0 PSNR 41.6 dB above the logo row. Frame review: transition, contact and dense cut sheets (`qa/cuts*.png`). All
  40 earlier MP4s match their committed blobs. Not done: human listening, real-time viewing, phone playback.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `CAND=A|B node src/render.mjs --thumb --stills 0 --out build/thumb`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english38-01.mp4` (see build.sh).
  Lessons: a tall prop that sits high in the frame crosses the caption band on every crane past it — fold it away when the camera
  leaves and pop it once the camera has arrived; time labels to start after objects leaving the frame have cleared the label's
  position; a big label's pop overshoot adds ~70 px below its centre, so keep big labels' centres at y ≤ 1426.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- 2026-12-15 English-39 DELIVERED (`production/30s/2026-12-15-english-39/`; record context/55). Facts: the brief's topic "How the
  LEGO Ideas vote threshold turns fans into participants in product development" is not a repeat (no LEGO Ideas, crowdsourced idea,
  supporter threshold or fan designer in any record; "lego" only as an IKEA-effect stimulus in English-13), so it was kept. Sources
  (scratchpad `e39/dl-*`, quoted in context/55 §4): Wikipedia "Lego Ideas" (10,000 supporters → eligible for review; staged limits;
  reviews; LEGO designers develop; 1% royalty, ten copies, credit — citing LEGO's guidelines); LEGO help page via web-search summary
  ("considered to be in LEGO review"); Brickset 14 Jul 2026 (3 of the 75 that qualified in the third 2025 review passed); Brickset
  27 Apr 2026 (146 qualified; context); Brickset 23 Jun 2025 (a fan designer's royalty payments). ideas.lego.com (202, empty),
  lego.com (403), help.ideas.lego.com (no response), brickfanatics.com (403), gizmodo.com (403) not readable, not retried; one request
  for archived copies was refused by the permission check and not attempted again. Brand: app.werbens.com returned HTTP 402
  (DEPLOYMENT_DISABLED) on 2026-12-15 → the 2026-12-14 snapshot and the committed logo (sha256 816c1761) were used. Narration (8
  lines, 77 words, ends 29.27 s); spoken forms only ("Lego", "ten thousand", "three of seventy-five"); WORD_FIX pins in all lines.
  Decisions: camera grammar "the turntable" (four stations POST / SUPPORT / REVIEW / PRODUCTION round a pillar with divider walls);
  generic brick models (no LEGO logo, minifigure, set or box art); the review desk shows exactly 75 models and 3 pass; the 1% figure in
  the post caption only. Frame 0 = B (low and close on the fan's brick house, the crowd behind) over A (the whole support station with
  the sign under the headline) at 160 px (`qa/thumbnail-phone-grid.png`).
  Render 2 is the delivered file `werbens-30s-english39-01.mp4`, sha256 9ec8f224, 16,107,816 bytes (render 1 superseded after the
  frame review: the ♥ counter sign's digits passed behind the caption pill at 0.53–1.2 s, 3.47–3.6 s and 13.33–13.47 s → `signVis`
  fold/pop, hook pull back 0.25–0.95 s, hook hearts from 0.5 s; frame 0 unchanged). A container restart killed the first attempt at
  render 2 at frame ~390; a WIP commit (65f6ffe) was pushed and render 2 was run again from the start.
  30.000000 s, 900 frames, H.264 High 1080×1920 yuv420p, AAC 48 kHz stereo; 0 decode errors; −15.0 LUFS / −1.7 dBFS / LRA 2.0; 0
  NaN/Inf in mix and stems; DOM every frame 0 issues; caption coverage complete (16 groups); ASR: every word heard by at least one of
  the two passes (full pass "If you get picked" for "Few get picked", also on the voice stem alone; per-line "Content," for "Can";
  app name "Warbins", known). Thumbnail byte-identical to candidate B; frame 0 PSNR 40.4 dB above the logo row. All 41 earlier MP4s
  match their committed blobs. Not done: human listening, real-time viewing, phone playback.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `CAND=A|B node src/render.mjs --thumb --stills 0 --out build/candX`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english39-01.mp4` (see build.sh).
  Lessons: the English-38 rule (fold a tall prop away when the camera leaves it) applies to any high object with text — check every
  camera move past a sign in the first frame review, including the hook pull back from frame 0; Whisper can hear a sentence-initial
  "Few" as "If you" even on the clean voice stem — check per-line and full passes before blaming the mix; push a WIP commit before a
  long render, since a container restart can kill it.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.

- 2026-12-16 English-40 DELIVERED (`production/30s/2026-12-16-english-40/`; record context/56). Facts: the brief's topic "How the
  Guinness Book of Records turned pub arguments into brand recall" repeats #36 English-34 (context/50) → replaced by a same-genre topic
  no delivered episode covers: why TV dramas are called soap operas (soap makers paid for 1930s daily radio dramas; "Oxydol's Own Ma
  Perkins" 1933–1960; the product name repeated at least two dozen times per episode; "to be continued"; P&G's Guiding Light
  1937–2009, 72 years). Sources (scratchpad `e40/dl-*`, quoted in context/56 §4): Wikipedia "Soap opera", "Ma Perkins", "Guiding
  Light", "Oxydol", "Procter & Gamble Productions"; St. James Encyclopedia of Popular Culture "Ma Perkins" (encyclopedia.com).
  otrr.org (406), time.com (406), a VOA museum PDF (404) not readable, not retried. Brand: app.werbens.com HTTP 402
  (DEPLOYMENT_DISABLED) on 2026-12-16 → the 2026-12-14 snapshot and the committed logo (sha256 816c1761) were used. Narration 9 lines,
  78 words, ends 29.27 s; new override "P and G's" `dʒˌiːtˌɪkˈɛs` → `dʒˈiːz`; WORD_FIX pins in L2–L4, L6, L8, L9.
  Decisions: camera grammar "the set" (one radio on a sideboard that turns into a TV and back; sponsors left, show card right,
  weekday strip front, listeners at the front corners; one wide shot for the pull back and the payoff that holds the whole card and
  all four listeners; props that would be clipped by a frame edge leave the shot); generic radio/TV/soap bars (no Oxydol or P&G logo,
  box or packaging; no real actor); frame 0 = A (the whole radio with the soap bar on top) over B (low and close on the soap bar) at
  160 px (`qa/thumbnail-phone-grid.png`, rebuilt from the final scene; A still wins).
  Render 3 is the delivered file `werbens-30s-english40-01.mp4`, sha256 16515196, 9,942,104 bytes.
  - Render 1 was superseded after the frame review: the card was clipped at the frame edge in the pull back and payoff; the outer
    listeners were cut; sponsor-bar and card slivers showed at the frame edges; ×N sat over the flat weekday tiles; the antenna tips
    and payoff bubbles came near the caption pill. Fixes: the wide shot, the bar exit, the card slide-out and tile fold in the dial
    shot, a narrower bubble spread, shorter antennas.
  - Render 2 was superseded after the caption-band crops: the hook bubbles crossed the pill at 0.6–0.8 s and 3.4–3.8 s. Fix: a
    screen-space bubble guard (fades above y 540 px from 0.3–0.5 s).
  - Frame 0, the thumbnail and the audio were unchanged across renders.
  QA: 30.000000 s, 900 frames, H.264 High 1080×1920 yuv420p, AAC 48 kHz stereo; 0 decode errors; −15.0 LUFS / −1.8 dBFS / LRA 2.1;
  0 NaN/Inf in mix and stems (voice −20.9, music −31.6, foley −37.4 LUFS); DOM every frame 0 issues; caption coverage complete (18
  groups); ASR: both passes word for word apart from punctuation, "Oxidol's" (spelling) and the app name ("Warbins"/"Wurbens",
  known). Thumbnail byte-identical to the final candidate A; frame 0 PSNR 40.9 dB above the logo row. All 42 earlier MP4s match their
  committed blobs. Left as is: the soap hop at 20.0 s touches y 445 for about 3 frames, below the pill; the "M" tile touches the
  left edge in the card close-up; one near-empty frame at 26.70 s before the CTA tile. Not done: human listening, real-time viewing,
  phone playback.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `CAND=A|B node src/render.mjs --thumb --stills 0 --out build/candX`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english40-01.mp4` (see build.sh).
  Caption-band crops for the review: `crop=1080:560:0:220` every 3–6 frames (the DOM check does not see 3D objects).
  Lessons:
  - Re-render the 160 px candidates after the stills passes, so the comparison image matches what ships.
  - In portrait, a prop at the side of the set is either fully in frame or out of the shot: plan a wide shot that holds everything,
    and move props out of shots they would only clip.
  - Particles (bubbles) need a screen-space guard against the caption band, not only a rise limit; camera moves carry in-flight
    particles across the band.
  Next: batch 41.

- 2026-12-18 English-41 DELIVERED (`production/30s/2026-12-18-english-41/`; record context/57). Facts: the brief's topic (how Red
  Bull Stratos turned a live event into a marketing story) is not in context/11 rows 01–42 or anywhere in the workspace (`git grep`;
  the only hit is English-34's own search-term list), so it was used. Sources (scratchpad `e41/dl-*`, quoted in context/57 §4):
  YouTube Official Blog 14 Oct 2012 (more than 8 million concurrent livestreams at peak, the most ever on YouTube); Sports Video Group
  16 Oct 2012 (Red Bull Media House production with partners; 80 TV outlets in 50 countries; weather delays "only added to the buzz",
  Oct 9 → 11 → 14); Mashable 15 Oct 2012; Wikipedia "Red Bull Stratos", "Felix Baumgartner" (FAI 1,357.6 km/h, 38,969.4 m).
  phys.org (AP) 403, not retried. Brand: app.werbens.com HTTP 200 again (2026-12-18 10:33 UTC); readout byte-identical to the
  2026-12-14 snapshot; live logo = committed logo (sha256 816c1761). Narration 9 lines, 76 words, ends 29.27 s; new phoneme overrides
  "Stratos" and "Baumgartner"; WORD_FIX pins in L1, L2, L4–L9.
  Decisions: camera grammar "the column" (balloon → capsule → ground station; the camera rides up and down it; three cuts — to the TV
  wall on "TV stations", to the whole column on "Be", to the CTA after the column sinks — where a move would have crossed the caption
  band or the lens); a generic capsule, a can with no logo and a suited figure with no face (Baumgartner is named once, for the
  documented jump; the treatment stays factual); frame 0 = A (the capsule straight on, the figure in the door) over B (three-quarter
  view) at 160 px (`qa/thumbnail-phone-grid.png`, candidates re-rendered after the stills passes).
  Render 3 is the delivered file `werbens-30s-english41-01.mp4`, sha256 2a790508, 9,714,602 bytes.
  - Render 1 was superseded after the frame and band review: the crane to the TV wall dragged the falling figure through the caption
    band; the payoff pull-out hid the figure under the canopy behind the pill and ran the balloon under BE THE EVENT; the OCT 14 tick
    covered the date; "At peak," was a 0.40 s caption. Fixes: two cuts on the spoken word, a lower payoff framing, a corner tick, a
    merged caption group, the mix rebuilt for the moved whooshes.
  - Render 2 was superseded: the camera move into the CTA flew through the sinking balloon (about 3 frames). Fix: hold the payoff shot
    while the column sinks onto the rising tile, then cut to the CTA at frame 807. Two short caption groups (0.62 s, 0.70 s) merged.
  - Frame 0 and the thumbnail were unchanged across renders; renders 2 and 3 share the same mix.
  QA: 30.000000 s, 900 frames, H.264 High 1080×1920 yuv420p, AAC 48 kHz stereo; 0 decode errors; −15.0 LUFS / −1.9 dBFS / LRA 2.2;
  0 NaN/Inf in mix and stems (voice −21.0, music −31.8, foley −36.8 LUFS); DOM every frame 0 issues; caption coverage complete (17
  groups); ASR: per-line pass word for word for L1–L8, full pass "whether" for "Weather", app name "Warbins" (known). Thumbnail
  byte-identical to candidate A; frame 0 PSNR 43.6 dB above the logo row. All 43 earlier MP4s match their committed blobs. Left as
  is: the capsule behind the caption pill in the column cranes, the jump shot and the start of the fall (legible over the plain
  shell). Not done: human listening, real-time viewing, phone playback.
  Commands: `python3 -I src/assemble.py`, `node src/tts.mjs && node src/words.mjs && node src/words_fix.mjs`, `node src/audio.mjs`,
  `CAND=A|B node src/render.mjs --thumb --stills 0 --out build/candX`, `node src/render.mjs --video`, then mux + `bash qa.sh`,
  `node src/qa_caption_cover.mjs`, `node src/qa_dom.mjs 1`, `node src/asr_mix.mjs werbens-30s-english41-01.mp4` (see build.sh).
  Lessons:
  - In a vertical "column" grammar every crane drags objects through the caption band; plan cuts on the spoken word for the moves
    that pass a small focal figure, and keep cranes for moves past large plain shapes.
  - A camera move into the CTA must not fly through the props that are sinking away; hold the shot and cut once they are gone.
  - Check caption groups' on-screen times (`capwin.mjs`) before the first full render; merge any group under about 0.8 s.
  Next: wait for the next brief; no open work. Re-read CLAUDE.md and this file first.
