# 10 — Educational progress (Pilot 01)

Resume protocol: reread `CLAUDE.md`, `START_HERE.md`, `05-progress.md` and this file; then `08`/`09`. Only branch `claude-video/help`;
only `videos/help/`. Never touch main or other app branches.

## State at session start (2026-11-02, inspected before any change)
- Branch `claude-video/help` clean, 2 commits (`b893669` first commit, `c084761` isolated context). Context files 00–05 only
  (no 06/07 existed). `05-progress.md`: "No new video has been rendered yet."
- **No earlier 30 s render and no 15 s skill-test exist on this branch** → nothing to checkpoint, trim or relabel.
  The old campaign MP4 named in `01-product-facts.json` (`previous_brief_reference`) lives on a local Mac path, is not in
  this repo and was not used.

## Verified facts (evidence)
- Product: only `assets/listing.json` — "Donate essentials in Lucknow with next-day delivery and verified proof", Lifestyle,
  free, rated 3+. *How* Help verifies proof is unknown → no product-safeguard claims in the lesson.
- Icon palette sampled from `assets/icon.png` pixels: cream `#F7F5EF`, ink `#0B0D12`, green `#2DB37D`, yellow `#F2C230`.
- Subject sources (accessed 2026-11-02): Verification Handbook ch.5 (provenance, location, date; reposted with different
  context; one piece of evidence insufficient) · WITNESS metadata guide (images need context; who/when/where) · ACL Logic
  Model Guidance adapted from Kellogg 2004 (outputs vs outcomes/impact). Full claim map: `education/pilot-01/SOURCES.md`.

## Creative decisions (proposals, not facts)
- One concept: a clip shows one handoff inside its frame → check when/where → it can't show after → "one piece of evidence".
  Identity/authenticity-in-depth/use-of-funds deliberately left for later lessons (narrowed to fit 15 s).
- Medium: three.js miniature diorama on an ink stage (tilt-shift, soft shadows), rendered deterministically in headless
  Chromium (SwiftShader). Recurring host **Tally** (original). Captions in a cream pill; "Illustrative scene · Lesson 01" chip.
- Script tightened twice to fit pace: first draft = 14.4 s of speech (too dense) → final 36 words / 11.3 s.
  L1 changed "…prove your donation helped?" (3.25 s, collided with L2) → "…prove you helped?".
- L4 take chosen from 8 re-takes because offline ASR recognised "clip" only in that take (others heard "club").
- Music: original 96 BPM D-major mallet/bass/pad; chords change on shot boundaries; thins to Em during "after the clip"; resolves at 13.75 s.

## Skill adaptation (`.claude/skills/animation-direction/SKILL.md`, read in full)
Used: storyboard first with timings + action verbs; reusable primitives inside this app workspace; anticipation/action/
impact/recovery (hop squash, tag toss → snap → wobble, pin drop → bounce, "?" overshoot); props explain cause and effect;
voice and picture tell the same story; render whole video, inspect boundary frames + full contact sheet, ffprobe + full decode.
Adapted: the skill's stickman / paper-editorial styles were **not** used — this brief asks for a dimensional miniature
documentary, so the "simple rig with clear silhouettes" became a 3D figure rig with IK limbs; "editorial cut-outs" became
dimensional props. The referenced GitHub repos (stickman-video, vox-editorial) were not fetched or executed.

## Paths
- Source: `videos/help/education/pilot-01/` (see its README). Final: `videos/help/education/pilot-01/help-education-pilot-01.mp4`.
- Character: `education/pilot-01/character/tally-model-sheet.png`, `TALLY.md`, rig `src/rig/figure.js`.

## Exact commands
```bash
cd videos/help/education/pilot-01
npm install                      # three@0.170.0 (lockfile committed)
python3 -m venv --system-site-packages .venv && .venv/bin/pip install -r requirements.txt   # piper-tts==1.3.0
.venv/bin/python audio/voice.py  # takes -> audio/generated/voice (committed); L1/L4 re-taken with --only
python3 audio/mix.py             # soundtrack + src/generated/lipsync.json
node tools/render.mjs --out build/video.mp4
ffmpeg -i build/video.mp4 -i build/audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 15 -movflags +faststart help-education-pilot-01.mp4
node tools/render.mjs --sheet    # character sheet
# or simply ./build.sh
```

## Render / QA state
- Iteration log: v0 stills → fixed stale 2D overlay (Chromium canvas double-buffer: now hidden when empty + willReadFrequently
  + 2×rAF before capture); A reveal camera clipped through the frame → restaged Tally as presenter facing camera; C cropped
  tag/pin → new C angle, tag tossed onto frame; D cropped "?"/cards → wider crane; E Tally off-centre → camera centred on Tally;
  WHERE card occluded/cropped → raised; E pointing arm crossed face → angled out.
- Full render v1 (07:04 UTC): QA found 2 boundary defects — B→C overlay carry-over (f169) and D→E "?"/card leak (f329).
  Fixed in `src/main.js`; audio true-peak headroom raised (loudnorm TP −2, limiter 0.79). Full render v2 (07:33 UTC, 1154 s).
- **Final v2 verified** (`education/pilot-01/QA.md`): 15.000000 s container/video/audio; H.264 High L4.1 1080×1920 yuv420p 30/1,
  450 frames decoded; AAC-LC 48 kHz stereo; full decode exit 0 with zero errors; −16.0 LUFS, −2.1 dBTP; captions/chip/signature
  0 boxes outside safe zone; offline ASR 35/36 words (key words all correct). SHA-256 `57842cda…f75080`.
- QA artefacts: `qa/ffprobe.json`, `qa/full-decode.log`, `qa/audio-report.txt`, `qa/text-bounds.json`, `qa/contact-sheet.png`,
  `qa/boundary-sheet.png`; model sheet re-rendered (header spacing).

## Unresolved / notes
- `CLAUDE.md` (root) still says "produce a 30-second MP4"; the user's latest brief explicitly makes this educational 15 s
  pilot the active direction and says not to generate another campaign ad. No 30 s campaign video was made in this session.
- Satchel strap nit (see `character/TALLY.md`).

## Next action
Pilot 01 is complete and pushed. Await user feedback on Pilot 01 (tone, pace, Tally design, caption style). Then, only with
approval, research + storyboard episode 02 from the list in `08` (suggested: "Receipt vs delivery photo"), reusing the rig,
`audio/mix.py` and `tools/` from this folder in a new `education/pilot-02/` (copy, don't edit pilot-01 sources).

## 2026-11-02 — 10 s style test, batch 2026-11-02-pre-reset (S03 Shadow Puppetry) — DONE
- Output: `videos/help/tests/10s/pre-reset-2026-11-02/help-10s-test.mp4`, SHA-256 `6cd2db7e489e7f40373334335036d5044a9d543fd5d0d938edf24eded1c6bc1d`.
- Verified: 10.000000 s container/video/audio; H.264 High 1080×1920 30/1, 300 frames; AAC-LC 48 kHz stereo; full decode exit 0 / 0 errors; −16.3 LUFS, −1.9 dBTP; ASR 14/15 words.
- Voice: Kokoro-82M ONNX (kokoro-onnx 0.6.1, model-files-v1.0), Meshline blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us. Not Piper.
- Canvas2D original renderer (~76 s for 150 unique frames ×2). Pilot-01 15 s work untouched.
- Unresolved: 2-line caption bottom y≈492 (asked ~460); light carving density; no human listening pass. Details: that folder's README.md.

## 2026-11-02 — production round production-30s-2026-11-02 — DONE
- Output `videos/help/production/30s/2026-11-02/help-30s-production-01.mp4`, SHA-256 `470743a39e6d7ec540699ee26cd98df33dafae8c2483c2304a41d1da2a2ec80b`.
- Format spec: `11-production-format.md`; brief/script/claims/storyboard/QA: `12-production-30s-01.md`. No automation created.

## 2026-11-02 — production batch production-30s-2026-11-02-batch-02 — DONE
- Output `videos/help/production/30s/2026-11-02-batch-02/help-30s-production-02.mp4`, SHA-256 `6461ba4980129694d1bbff8cc6d634dd11df900208c2e9d6a2e11e2a729c7c12`.
- Topic: why a flood survivor may need cash rather than another box. Record: `13-production-30s-02.md`; format/feedback update appended to `11-production-format.md`. No automation created.

## 2026-11-02 — feedback round 30 s #01 (poverty premium, "Hands That Reveal the Hidden Cost") — DONE
- Output `videos/help/production/30s/2026-11-02-feedback-round/help-30s-feedback-01.mp4`, SHA-256 `2d8c0afee3b1233d3586732bfd77e95aca7e9daccedc72af8b34a6ee27e2d1dc`.
- Brief/script/claims/storyboard: `14-production-30s-feedback-01.md`; format + exact style recipe update in `11-production-format.md`. No automation created.

## 2026-11-03 — round 02, 30 s #01 (food surplus vs unmet need) — DONE
- Output `videos/help/production/30s/2026-11-03-round-02/help-30s-round02-01.mp4`, SHA-256 `029e11a7f43ef31fd02a61c3599c1777b80b03d19e32543408dd1365ec184e11`.
- Record: `15-production-30s-round02-01.md`; specific corrections appended to `11-production-format.md`. No automation created.

## 2026-11-03 — hindi-03, 30 s #01 (Hindi; unrequested goods in disaster relief + checklist) — DONE
- Output `videos/help/production/30s/2026-11-03-hindi-03/help-30s-hindi03-01.mp4`, SHA-256 `649520e96e9aac9190844fea7065a35dae2e65d3bcde83c64ad9081114293061`.
- Record: `16-production-30s-hindi03-01.md`; Hindi rules appended to `11-production-format.md`. No automation created.

## 2026-11-04 — hindi-04, 30 s #01 (Hindi; free tuition but transport/uniform costs block attendance) — DONE
- Output `videos/help/production/30s/2026-11-04-hindi-04/help-30s-hindi04-01.mp4`, SHA-256 `c0d370ed547356659260ebc2f2010b73e8051373145fb3b96450073380613caf`.
- Record: `17-production-30s-hindi04-01.md`; skill adjustments (no child drawn, fictional-family label, caption assert) appended to `11-production-format.md`. No automation created.

## 2026-11-05 — feedback-05, 30 s #01 (Hindi; checks before donating a used phone to a student) — DONE
- Output `videos/help/production/30s/2026-11-05-feedback-05/help-30s-feedback05-01.mp4`, SHA-256 `2fb84eb716ea60d4d3f806ee43a7e66d3359dec9c898e8c071ace574e51254cd`.
- Record: `18-production-30s-feedback05-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-06 — english-06, 30 s #01 (English; donate a school bag a child can actually use) — DONE
- Output `videos/help/production/30s/2026-11-06-english-06/help-30s-english06-01.mp4`, SHA-256 `2b6f787b2f737dafd340c33d3ea02ada40fdb64b0d620ea25c7c8f88d397d02d`.
- Record: `19-production-30s-english06-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-06 — english-07, 30 s #01 (English; three checks before giving to an unknown group — subject changed from a covered topic) — DONE
- Output `videos/help/production/30s/2026-11-06-english-07/help-30s-english07-01.mp4`, SHA-256 `e6038f558780092ef1c0161e5e7a28eb09a205e49c90078642e6d71481110134`.
- Record: `20-production-30s-english07-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-07 — english-08, 30 s #01 (English; use-by vs best-before before donating food — subject changed from a covered topic) — DONE
- Output `videos/help/production/30s/2026-11-07-english-08/help-30s-english08-01.mp4`, SHA-256 `455326f9ef5628e409edd14f70efd62ba69a7e187f8f4ae56a09cb8aecec4e3b`.
- Record: `21-production-30s-english08-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-08 — english-09, 30 s #01 (English; "brand new" shoes can be unusable — pair, sole, size) — DONE
- Output `videos/help/production/30s/2026-11-08-english-09/help-30s-english09-01.mp4`, SHA-256 `62971dbf735d8b15c077fff7cb4b4b82a8ff56b74da28bf3b8fd9e760592b972`.
- Record: `22-production-30s-english09-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-09 — english-10, 30 s #01 (English; food help often stops at food — donate toiletries too; subject changed from a covered topic) — DONE
- Output `videos/help/production/30s/2026-11-09-english-10/help-30s-english10-01.mp4`, SHA-256 `7accb4f8bbc2f64fee4fe7c8d8926d82d8459ee82b745cc518d89da68c389b26`.
- Record: `23-production-30s-english10-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-09 — english-11, 30 s #01 (English; leftover medicines → pharmacy, sealed essentials → donation bag; subject changed from a covered topic) — DONE
- Output `videos/help/production/30s/2026-11-09-english-11/help-30s-english11-01.mp4`, SHA-256 `c1a2440018158bd3089d6423777d75ad81c0072765c119cb9afcdfb5c7ce8120`.
- Record: `24-production-30s-english11-01.md`; corrections appended to `11-production-format.md`. No automation created.

## 2026-11-11 — community fridge, 30 s #01 (English; first episode under the "Satisfied?" feedback rules) — DONE
- Output `videos/help/production/30s/2026-11-11-community-fridge/help-30s-communityfridge-01.mp4`, SHA-256 `13a2097849eef2bd8c66d61344c02b56eae15bbeee37fc0d90b1ec02349060fb`; thumbnail `help-30s-communityfridge-thumbnail.png`.
- Feedback persisted in `11-production-format.md` (Update 2026-11-11). Record: `25-production-30s-communityfridge-01.md`. No automation created.

## 2026-11-13 — english-13, 30 s #01 (English; client-choice pantries; proposed transport topic was covered) — DONE
- Output `videos/help/production/30s/2026-11-13-english-13/help-30s-english13-01.mp4`, SHA-256 `ec4d5ded9706b9aebb4da1fd34915ce88c68c5a47a02a731fcac9489dcf8b538`; thumbnail `help-30s-english13-thumbnail.png`.
- Topic + production notes: `26-production-30s-english13-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-13). No automation created.

## 2026-11-14 — english-14, 30 s #01 (English; ration-card portability; proposed cash-vs-clothes topic was covered) — DONE
- Output `videos/help/production/30s/2026-11-14-english-14/help-30s-english14-01.mp4`, SHA-256 `cbe47f199d217fe837ba1aee14226661ba48250ccff5c5d30d74d41868beccbb`; thumbnail `help-30s-english14-thumbnail.png`.
- Topic + production notes: `27-production-30s-english14-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-14). No automation created.

## 2026-11-15 — english-15, 30 s #01 (English; school meals — "The empty seat"; first-frame rule applied) — DONE
- Output `videos/help/production/30s/2026-11-15-english-15/help-30s-english15-01.mp4`, SHA-256 `bc2eeb24f39edaf1e8bead553ee67c60105695a747a408018ea1104b3b22cdb8`; thumbnail `help-30s-english15-thumbnail.png`.
- Topic + production notes: `28-production-30s-english15-01.md`; first-frame rule, topic gate and lessons in `11-production-format.md` (Update 2026-11-15). No automation created.

## 2026-11-15 (batch 16) — english-16, 30 s #01 (English; "No address, no access?" — Aadhaar address certificate) — DONE
- Output `videos/help/production/30s/2026-11-15-english-16/help-30s-english16-01.mp4`, SHA-256 `aa258415ebb7acb5d7c6c6a0c29412bbc45e9e9d3ec19268a06f33f6af75b7aa`; thumbnail `help-30s-english16-thumbnail.png`.
- Topic + production notes: `29-production-30s-english16-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-15, batch 16). No automation created.

## 2026-11-15 (batch 17) — english-17, 30 s #01 (English; "One step. Zero access." — 1-in-12 ramps) — DONE
- Output `videos/help/production/30s/2026-11-15-english-17/help-30s-english17-01.mp4`, SHA-256 `b1463217e515bc69c1d630f426ec9808c2826cc1fc19895e94227a6ddd664fe5`; thumbnail `help-30s-english17-thumbnail.png`.
- Topic + production notes: `30-production-30s-english17-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-15, batch 17). No automation created.

## 2026-11-15 (batch 18) — english-18, 30 s #01 (English; "Same sun. Two roofs." — cool roofs) — DONE
- Output `videos/help/production/30s/2026-11-15-english-18/help-30s-english18-01.mp4`, SHA-256 `198bd1a31888e452fff08ad137bfafed2ea36e6a2aa3e14bfff06b2a82ab466e`; thumbnail `help-30s-english18-thumbnail.png`.
- Topic + production notes: `31-production-30s-english18-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-15, batch 18). No automation created.

## 2026-11-17 (batch 19) — english-19, 30 s #01 (English; "Why this grain?" — fortified rice kernels; proposed school-meal topic was covered) — DONE
- Output `videos/help/production/30s/2026-11-17-english-19/help-30s-english19-01.mp4`, SHA-256 `d691315b9a668f133542f6680e2cb740a13d823078012fe1d435d97b1a56727b`; thumbnail `help-30s-english19-thumbnail.png`.
- Topic + production notes: `32-production-30s-english19-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-17). No automation created.

## 2026-11-17 (batch 20) — english-20, 30 s #01 (English; "The needle blurs" — reading glasses, presbyopia and vision screening; first episode under the broad-genre LIVE feedback) — DONE
- Output `videos/help/production/30s/2026-11-17-english-20/help-30s-english20-01.mp4`, SHA-256 `c8900740b40451ae245368c4751a392ccaa6684c4cb19fb3e1c650c877533de8`; thumbnail `help-30s-english20-thumbnail.png`.
- Topic + production notes: `33-production-30s-english20-01.md`; LIVE feedback, new genre rule and lessons in `11-production-format.md` (Update 2026-11-17, batch 20). No automation created.

## 2026-11-18 (batch 21) — english-21, 30 s #01 (English; "Free for 21 days" — birth registration: free within 21 days, late = magistrate's order, proof of age for school admission, who reports, name later; payoff: help with one form, on time) — DONE
- Output `videos/help/production/30s/2026-11-18-english-21/help-30s-english21-01.mp4`, SHA-256 `b0fde7277ccc8099f332dd12a2f9d9f4eaef81f4dbedd6765aea9eb53b14750a`; thumbnail `help-30s-english21-thumbnail.png`.
- Topic + production notes: `34-production-30s-english21-01.md`; topic gate and lessons in `11-production-format.md` (Update 2026-11-18, batch 21). No automation created.

## 2026-11-19 (batch 22) — english-22, 30 s #01 (English; "Free. But not free." — free hospital care still costs the trip and a day's wages; NFHS-5 transport barrier 36.6% poorest vs 8.7% richest; JSSK free transport; charities that cover travel or lodging; payoff: ask a verified local group about travel help before donating more things) — DONE
- Output `videos/help/production/30s/2026-11-19-english-22/help-30s-english22-01.mp4`, SHA-256 `4405191782759b8b68769bea14ec7d31240b3983d8d800ea714b4f6035e813df`; thumbnail `help-30s-english22-thumbnail.png`.
- Topic + production notes (incl. the brief): `35-production-30s-english22-01.md`; caption zone y 280–460 and lessons in `11-production-format.md` (Update 2026-11-19). No automation created.

## 2026-11-21 (batch 23) — english-23, 30 s #01 (English; "A gift that doesn't fit" — a donated wheelchair must be assessed and fitted: too wide → leans, too deep → can't sit upright; WHO assess then fit; seat as wide as the hips; two fingers behind the knee; train and follow up; payoff: ask a verified programme what size and condition is needed) — DONE
- Output `videos/help/production/30s/2026-11-21-english-23/help-30s-english23-01.mp4`, SHA-256 `105172870ef95a9ca62f9e08d75085616e13adff93952445f5cf2fb8f706dbf8`; thumbnail `help-30s-english23-thumbnail.png`.
- Topic + production notes (incl. the brief and the topic-history check): `36-production-30s-english23-01.md`; lessons in `11-production-format.md` (Update 2026-11-21). No automation created.

## 2026-11-23 (batch 24) — english-24, 30 s #01 (English; "Which is warmer?" — proposal (school bag / attendance costs) replaced as a repeat of hindi-04 + english-06; cold-wave warmth and safety: thin layers trap heat, stay dry, cover head/hands/feet, never burn coal or wood in a closed room (carbon monoxide); payoff: winter donations = layers, caps, socks) — DONE
- Output `videos/help/production/30s/2026-11-23-english-24/help-30s-english24-01.mp4`, SHA-256 `e16c983d4cb54474b45a785c02733cc51016fbaddf5bddc01912a11661f52dc2`; thumbnail `help-30s-english24-thumbnail.png`.
- Topic + production notes (incl. the brief and why the proposal was replaced): `37-production-30s-english24-01.md`; lessons in `11-production-format.md` (Update 2026-11-23). No automation created.

## 2026-11-27 (batch 25) — english-25, 30 s #01 (English; "One pot. No meal." — a donated pot lasts years but staples and fuel run out daily; Lucknow's Dihadi Kitchen relies on donated rations and money; the Golden Temple langar uses ~30 gas refills a day; staples in kind, fuel usually money; payoff: ask first — drop off or fund?) — DONE
- Output `videos/help/production/30s/2026-11-27-english-25/help-30s-english25-01.mp4`, SHA-256 `542e143b183bd8c5cae216ce8a45a597cb190c098dd539baacdb6c60d7243245`; thumbnail `help-30s-english25-thumbnail.png`.
- Topic + production notes (incl. the brief and duplicate check): `38-production-30s-english25-01.md`; lessons in `11-production-format.md` (Update 2026-11-27). No automation created.

## 2026-11-29 (batch 26) — english-26, 30 s #01 (English; "Is the salt iodised?" — proposal (pooled blanket deliveries) replaced as a repeat of round-02/hindi-03 logistics + english-24 blankets; iodised salt: UP households 92.2% → 86.5% (NFHS-5 → NFHS-6, provisional); thyroid needs iodine; pregnancy and a baby's brain; the food law; payoff: check the salt says iodised) — DONE
- Output `videos/help/production/30s/2026-11-29-english-26/help-30s-english26-01.mp4`, SHA-256 `f2dd22419efc41624ef6df35a3c76093f26a8f58ceecf450fbe00c04d162d88c`; thumbnail `help-30s-english26-thumbnail.png`.
- Topic + production notes (incl. the brief and the replacement reason): `39-production-30s-english26-01.md`; lessons in `11-production-format.md` (Update 2026-11-29). No automation created.


## 2026-11-30 (batch 27) — english-27, 30 s #01 (English; "What's breeding here?" — proposal (used clothes piling up unsorted) replaced as a repeat of record 12 clothes / english-09 sorting / hindi-03 unrequested goods; stored water and dengue mosquitoes: eggs in water-filled containers, daytime biting, cover-empty-scrub weekly, India's weekly dry day, a tight lid stops fresh eggs; payoff: donate drums with tight lids) — DONE
- Output `videos/help/production/30s/2026-11-30-english-27/help-30s-english27-01.mp4`, SHA-256 `66d34848b3dafbff56cbbe02d45b5e51b4565f9049626ae23b41fae0e71af235`; thumbnail `help-30s-english27-thumbnail.png`.
- Topic + production notes (incl. the brief and the replacement reason): `40-production-30s-english27-01.md`; lessons in `11-production-format.md` (Update 2026-11-30). No automation created.

## 2026-12-01 (batch 28) — english-28, 30 s #01 (English; "TB medicine, empty plate?" — proposal (a donated bicycle needs a repair budget) replaced as a repeat of english-23 fit / english-25 upkeep budget / hindi-04 school travel; food support during TB treatment: India ≈ 1/4 of world TB (WHO), poor nutrition weakens defences, RATIONS trial in Jharkhand (families' monthly rations; new cases 39–48% fewer); payoff: alongside treatment, fund a food basket through Ni-kshay Mitra) — DONE
- Output `videos/help/production/30s/2026-12-01-english-28/help-30s-english28-01.mp4`, SHA-256 `2fc1aef169378a4868db37ea00815ddaf0745caab2657f69b7c681bd1a33a474`; thumbnail `help-30s-english28-thumbnail.png`.
- Topic + production notes (incl. the brief and the replacement reason): `41-production-30s-english28-01.md`; lessons in `11-production-format.md` (Update 2026-12-01). No automation created.

## 2026-12-02 (batch 29) — english-29, 30 s #01 (English; "Can you open it?" — topic kept (not covered); pull-tab cans: people getting food help may have no can opener or find one hard to use; Central Texas Food Bank asks for pop-top lids; All Faiths Food Bank, Operation Food Search and the Food Bank of Waterloo Region list them as most needed; payoff: check that a can opens by hand before donating; frame zero chosen from two candidates at phone-grid size) — DONE
- Output `videos/help/production/30s/2026-12-02-english-29/help-30s-english29-01.mp4`, SHA-256 `9274f92a3d9e3beb251eb4cbc72da19de874f33394933357cfcc0b0455306d8d`; thumbnail `help-30s-english29-thumbnail.png`.
- Topic + production notes (incl. the brief, the candidate comparison and sources): `42-production-30s-english29-01.md`; lessons in `11-production-format.md` (Update 2026-12-02). No automation created.

## 2026-12-03 (batch 30) — english-30, 30 s #01 (English; "Is cloth enough?" — proposal (donated shoes: size, condition, sorting) replaced as a repeat of english-09 / record 12; winter smog: India's health ministry says cloth and scarves are not effective, advises well-fitted N95/N99 on AQI>200 days, and names outdoor workers as higher-risk; payoff: if you donate masks, choose the N95 type, not cloth; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-03-english-30/help-30s-english30-01.mp4`, SHA-256 `ec505db6ae3c70f92ea5bac553f452ff95c1c8f61b304d772fe7293fb12a3a3c`; thumbnail `help-30s-english30-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and the source): `43-production-30s-english30-01.md`; lessons in `11-production-format.md` (Update 2026-12-03). No automation created.

## 2026-12-04 (batch 31) — english-31, 30 s #01 (English; "Ink in your food?" — proposal (hygiene kits from donated soap and toothpaste) replaced as a repeat of english-10 toiletries and the gated needs-list takeaway; FSSAI: printing ink can carry lead and heavy metals into food, newspapers pick up germs, the 2018 packaging rules forbid newspaper to wrap, cover or serve food or soak up oil; payoff: share food on food-grade plates or boxes; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-04-english-31/help-30s-english31-01.mp4`, SHA-256 `64b669c8ece6d0558c39e8998538fe3ea39e625dfd8e1f50adc884224c0db766`; thumbnail `help-30s-english31-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `44-production-30s-english31-01.md`; lessons in `11-production-format.md` (Update 2026-12-04). No automation created.

## 2026-12-05 (batch 32) — english-32, 30 s #01 (English; "What's missing?" — subject kept with a materially different angle (a food bank's inventory gap, not cash for fuel, TB baskets or families); Daily Bread Food Bank: food drives bring shelf-stable food, the nutritional gaps are fresh produce, dairy and protein, cash buys in bulk for less and on real-time needs; payoff: when a food bank asks for money, cash fills gaps donated food may not cover; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-05-english-32/help-30s-english32-01.mp4`, SHA-256 `4140451d4aea0300a85c6b7b9c1d9b0a644ce6b6580d559ae7e909180c3aa4d5`; thumbnail `help-30s-english32-thumbnail.png`.
- Topic + production notes (incl. the brief, the angle reasoning, the candidate comparison and sources): `45-production-30s-english32-01.md`; lessons in `11-production-format.md` (Update 2026-12-05). No automation created.

## 2026-12-06 (batch 33) — english-33, 30 s #01 (English; "Pure or watered?" — proposal (surplus bakery bread via food rescue) replaced as a repeat of round-02 / community fridge; FSSAI DART: a milk drop on a slanting polished surface — pure flows slowly leaving a white trail, watered runs off without a mark; chalk in sugar settles in water; payoff: if a test fails, don't donate it, report it on Food Safety Connect; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-06-english-33/help-30s-english33-01.mp4`, SHA-256 `dbbda7d7e3a74d4826a90ca69560e8d02f80b9177cdd2c2e02ecabb597d826e2`; thumbnail `help-30s-english33-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `46-production-30s-english33-01.md`; lessons in `11-production-format.md` (Update 2026-12-06). No automation created.

## 2026-12-09 (batch 34) — english-34, 30 s #01 (English; "Toothpaste on a burn?" — proposal (a charity reusing donated eyeglasses) replaced as a repeat of english-20; WHO Burns fact sheet (21 Oct 2026): no ice, oils, butter or toothpaste; cool running water for about 20 minutes for a small burn; a clean non-adherent dressing; urgent care for deep or large burns; payoff: if you donate a first-aid kit, add clean non-stick dressings; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-09-english-34/help-30s-english34-01.mp4`, SHA-256 `2def756b5d864c3f304c39342fd547a3e5bfc2594fcb4be6df8b907199c841d8`; thumbnail `help-30s-english34-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `47-production-30s-english34-01.md`; lessons in `11-production-format.md` (Update 2026-12-09). No automation created.

## 2026-12-11 (batch 35) — english-35, 30 s #01 (English; "Where does it go?" — proposal (a charity refurbishing donated laptops for students) replaced with a fresh angle as a repeat of feedback-05; WHO e-waste fact sheet (1 Oct 2024): burned or dumped e-waste can release lead, children and pregnant women most vulnerable; MoEFCC/PIB (14 Dec 2023): only registered producers, recyclers and refurbishers may collect and process e-waste; payoff: donate what still works, give what's dead to a registered recycler; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-11-english-35/help-30s-english35-01.mp4`, SHA-256 `82810ce21691569f707690abe0342132a2225378387e9046c2396384b3bb3f58`; thumbnail `help-30s-english35-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `48-production-30s-english35-01.md`; lessons in `11-production-format.md` (Update 2026-12-11). No automation created.

## 2026-12-12 (batch 36) — english-36, 30 s #01 (English; "Bath right away?" — proposal (a winter coat drive sorting by size) replaced as a repeat of record 12 (coat exchange, size/fit), english-09 (sorting by size) and english-24 (winter layers); WHO "Caring for a newborn" (updated 30 Sep 2022): delay the first bath for at least 24 hours, wipe the baby dry, one or two layers more than adults and a hat; WHO newborn mortality fact sheet (14 Mar 2024): thermal protection, e.g. skin-to-skin; payoff: donating for a newborn, add soft layers and a cap; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-12-english-36/help-30s-english36-01.mp4`, SHA-256 `59daf0eb69c14a6f45549d229d716bc278bf48a25c86d802c75b3d5548f5bfa5`; thumbnail `help-30s-english36-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `49-production-30s-english36-01.md`; lessons in `11-production-format.md` (Update 2026-12-12). No automation created.

## 2026-12-13 (batch 37) — english-37, 30 s #01 (English; "Stop food and drinks?" — proposal (a community pantry matching donated groceries to what can safely be stored and distributed) replaced as a repeat of the community fridge, date labels, client-choice pantry, pull-tab cans and food-bank cash episodes; WHO diarrhoeal disease fact sheet (7 Mar 2024): treat with ORS, which replaces lost water and salts; a 10–14 day zinc course shortens it; keep feeding incl. breast milk; verified programme: MoHFW STOP Diarrhoea Campaign (PIB 24 Jun 2024), ASHA workers take ORS + zinc co-packs to homes with under-5 children; payoff: add sealed ORS packets to a family kit; frame zero chosen from two candidates at 160 px) — DONE
- Output `videos/help/production/30s/2026-12-13-english-37/help-30s-english37-01.mp4`, SHA-256 `fc7b339672b292e3125d21a585559d529375030ab34531fe97bb28793b32e97b`; thumbnail `help-30s-english37-thumbnail.png`.
- Topic + production notes (incl. the brief, the replacement reason, the candidate comparison and sources): `50-production-30s-english37-01.md`; lessons in `11-production-format.md` (Update 2026-12-13). No automation created.

## 2026-12-14 (batch 38) — english-38, 30 s #01 (English; "Will a child read it?" — topic kept (books / reading levels not covered in records 12–50): ASER 2024: in rural India's government schools most Class 3 children can't yet read a Class 2 story, so a book must match the reader; Books For Africa volunteers sort donated books by subject and reading level; add easy readers, only good-condition books)
- Output `videos/help/production/30s/2026-12-14-english-38/help-30s-english38-01.mp4`, SHA-256 `edd3f849a9f88ddf807df9d7d9ffa589db8ff4b056c70d3f4284fd4efc5f5541`; thumbnail `help-30s-english38-thumbnail.png`.
- Topic + production notes (incl. the brief, the topic check, the candidate comparison and sources): `51-production-30s-english38-01.md`; lessons in `11-production-format.md` (Update 2026-12-14). No automation created.

## 2026-12-15 (batch 39) — english-39, 30 s #01 (English; "Safe to ride?" — topic kept with a fresh angle (no delivered bike episode; inspection and repair before handover differs from the replaced 2026-12-01 repair-budget proposal): The Bike Project Impact Report 2025/26: 4 in 5 people seeking asylum in the UK must choose between transport and essentials; mechanics check and repair each donated bike to safety standards; height guides the fit; helmet, lock and lights; 93% make essential journeys weekly; giving a bike: rust-free, working brakes)
- Output `videos/help/production/30s/2026-12-15-english-39/help-30s-english39-01.mp4`, SHA-256 `7c5ea382ea3d51b4b2da6d4da2e5ed49cef7b4b3ad582c9250bb5a2777ae9108`; thumbnail `help-30s-english39-thumbnail.png`.
- Topic + production notes (incl. the brief, the topic check, the candidate comparison and sources): `52-production-30s-english39-01.md`; lessons in `11-production-format.md` (Update 2026-12-15). No automation created.

## 2026-12-16 (batch 40) — english-40, 30 s #01 (English; "Old shirt, sanitary pad?" — brief (charity checks donated school supplies, assembles classroom kits) replaced as a repeat of english-06 / english-32 / english-34 and the batch-24 ruling; same-genre substitute: Goonj (registered Indian NGO) says many village women still use rags, ash or newspaper; for MY Pads it removes buttons and zips, washes the cotton twice, sun-dries, cuts and irons it; 10 pads + a picture guide per cloth pack; over 8.3 million channelled across India; old cotton sheets can become pads)
- Output `videos/help/production/30s/2026-12-16-english-40/help-30s-english40-01.mp4`, SHA-256 `efbd3c3e2d7714ca93450c8e5a7b2bcdbf3eeaab6111bfbd636a73cdc7cfa9df`; thumbnail `help-30s-english40-thumbnail.png`.
- Topic + production notes (incl. the brief, the topic check, the candidate comparison and sources): `53-production-30s-english40-01.md`; lessons in `11-production-format.md` (Update 2026-12-16). No automation created.

## 2026-12-18 (batch 41) — english-41, 30 s #01 (English; "Donated sofa, will it fit?" — brief kept (no delivered furniture episode in records 12–53): Furniture Bank (registered charity, Toronto) — families often start in an empty apartment; a partner agency assesses each household's needs; families measure their rooms, doorways and elevators, then pick what fits in the showroom, every item inspected twice; over 149,000 people since 1998; give standard sizes, clean and undamaged)
- Output `videos/help/production/30s/2026-12-18-english-41/help-30s-english41-01.mp4`, SHA-256 `fee190a1144e9794fd34d5503c248cce1d1bec22327a25b2a6aab9c79ce1a2c5`; thumbnail `help-30s-english41-thumbnail.png`.
- Topic + production notes (incl. the brief, the topic check, the candidate comparison and sources): `54-production-30s-english41-01.md`; lessons in `11-production-format.md` (Update 2026-12-18). No automation created.
