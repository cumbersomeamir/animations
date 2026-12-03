# 45 — English-29 (batch29, 2026-12-02) 30 s #01: "WHO'S NEXT?" (why the ALS Ice Bucket Challenge spread by naming the next person)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-02-english-29`.

Pre-edit checks:
- No render was active; batch 28 delivered and pushed (43aa94e; local = remote; clean tree).
- No batch 29 existed: no `2026-12-02-english-29` folder, no context/45, no batch-29 paths on origin.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–30) and the current app notes (context/17, 27) were read.
- Disk checked early: 60 GB free. The container had been re-provisioned since batch 28: gitignored `node_modules`, the cached
  Kokoro/Whisper weights and the session scratchpad were gone. Dependencies were reinstalled into this project from its lockfile
  (`npm ci --onnxruntime-node-install-cuda=skip`; the optional CUDA download 404s), the model weights re-downloaded on first use,
  and the scene assembler now lives in the project (`src/assemble.py`) instead of the scratchpad.

Output:
- Video: `videos/werbens/production/30s/2026-12-02-english-29/werbens-30s-english29-01.mp4`.
- Thumbnail: `werbens-30s-english29-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark** (the
  winner of a two-candidate comparison, §7).

## 1. Brief (batch29, authorised 2 December 2026)
- Topic: **Why the ALS Ice Bucket Challenge spread through naming the next participant.** Verify original campaign sources, frame it
  as a marketing mechanism, current Werbens branding.
- Thumbnail / frame 0: freeze a sheet of ice water a split second before impact; "WHO'S NEXT?"; one dominant subject, bold
  silhouette, tonal separation, strong depth, restrained palette, very large 2–5 word hook readable at 160 px. Make two frame-0
  candidates, compare at phone-grid size, export only the winner. The opening scene must pay off the thumbnail.
- One visual idea per shot, purposeful motion, hook 0–3 s, proof by 21 s, payoff by 27 s, sparse upper safe-zone English captions,
  English VO, original music, app CTA. Real 30.000 s 1080×1920 H.264/yuv420p AAC MP4; full decode; check captions, cuts, thumbnail
  and audio; push MP4 and first-frame thumbnail.
- Live feedback (standing): "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept
Searched `context/` and `production/` for ice bucket, ALS, nominate/nomination, challenge, chain, tag a friend. No episode covers
nomination chains (the only hits were unrelated uses of "challenge" and "nominative"). Nearest: #25 Spotify Wrapped (a recap users
share), #27 Share a Coke (names on packs), #29 Old Spice (the brand replies). Here the mechanism is the participant naming the next
participants with a deadline — a built-in referral loop.

## 3. Brand re-check (facts; 2026-12-02, batch29)
Live `https://app.werbens.com/` (HTTP 200 → `/app`, scratchpad `appweb-dl-1202`, recreated check script): the leading computed colours
appear in the same order as in the batch-28 snapshot (#0F172A, #F0FDFA, #316879, #F59E0B, white…), the core palette
(#0F172A, #F0FDFA, #316879, #7FE7DC, #64748B) is present, Space Grotesk is in use, and the logo
(`https://app.werbens.com/app/werbens-logo.svg`) sha256 816c1761… is unchanged and byte-identical to the committed copy. (The earlier
snapshot file was lost with the scratchpad, so this time the comparison is by colour order and palette, not a file diff.)

## 4. Facts used (verified 2026-12-02 from primary sources) — tagged
The ALS Association's website (als.org) refused automated access (HTTP 403) and was not worked around. The Association's own 2014
releases distributed on PR Newswire and Facebook's own newsroom post were read directly (WebFetch; verbatim quotes):
1. **The ALS Association, "The ALS Association Thankful for Generosity of Ice Bucket Participants"** (PR Newswire, Washington,
   13 Aug 2014; https://prnewswire.com/news-releases/the-als-association-thankful-for-generosity-of-ice-bucket-participants-271093151.html):
   participants have "poured a bucket of ice water over her or his head" and challenged others "to do the same or to make a donation
   to fight ALS within twenty-four hours"; "Between July 29 and today, August 13," the Association and its 38 chapters received "an
   astonishing $5.7 million in donations compared to $1.2 million during the same time period last year"; "106,955 new donors".
2. **The ALS Association, "The ALS Association is Grateful for Outpouring of Support: Ice Bucket Donations Reach $88.5 Million"**
   (PR Newswire, 26 Aug 2014; https://prnewswire.com/news-releases/the-als-association-is-grateful-for-outpouring-of-support-ice-bucket-donations-reach-885-million-272741961.html):
   "$88.5 million in donations compared to $2.6 million during the same time period last year" "(July 29 to August 26)"; "1.9 million
   new donors".
3. **Facebook Newsroom, "The Ice Bucket Challenge on Facebook"** (18 Aug 2014; https://about.fb.com/news/2014/08/the-ice-bucket-challenge-on-facebook/):
   "Over 28 million people" joined the conversation (posting, commenting or liking) "between June 1 – August 17"; "2.4 million videos
   related to the ice bucket challenge have been shared on Facebook"; people "nominated friends"; update 9/7/14: "more than 17 million
   videos" (June 1 – September 1).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "Why did one bucket of ice water spread to millions?" | **Question** (millions took part: over 28 million people on Facebook; 1.9 million new donors) | 2, 3 |
| L2 | "In 2014, each person got soaked and named who was next." | **Documented** (poured ice water and challenged others; "nominated friends") | 1, 3 |
| L3 | "The named had 24 hours: take the bucket, or donate." | **Documented** ("to do the same or to make a donation … within twenty-four hours") | 1 |
| L4 | "A name made it personal; the deadline made it urgent." | **Interpretation** (the mechanism; no measured effect claimed) | — |
| L5 | "And each public video carried the next names." | **Interpretation / documented in part** (videos shared publicly; people nominated friends) | 3 |
| L6 | "In four weeks, donations were 34 times the year before." | **Documented, computed** ($88.5M vs $2.6M for July 29 – Aug 26, 2014 vs the same period in 2013; 88.5 / 2.6 = 34.0) | 2 |
| L7 | "So build the next invitation into every share: a name and a deadline." | **Practical advice** — not a measured result | — |
| — | people, bucket, water, tags, ring, pedestals, videos, columns, tree | **Illustration** | Original props; no ALS Association logo, colours or imagery; no real people, videos or platform logos. The three nominees per person are illustrative (the releases say "others"; the number varied). The columns are drawn in proportion (2.6 : 88.5). |

Not used: the origin story and individual names (sources differ; not needed for the mechanism); "$115 million" totals and research
outcomes (later and not needed); Facebook's 17 million videos (different period); critiques of the campaign; "donate $100" variants.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- First draft ran 28.5 s (L6 read both dollar amounts in full) → L6 rewritten as "34 times the year before" (the amounts are shown on
  screen); L2 shortened; L7 extended so the payoff ends at 26.2 s.
- Narration-only ASR (Whisper base.en): L1 10/10 · L2 10/10 · L3 9/9 · L4 10/10 · L5 8/8 · L6 9/9 · L7 13/13 · L8 6/7 ("Werbens" →
  "Warbins", known). `WORD_FIX` pins L2, L6 and L7 onsets from the voiced segments of the envelope.

## 6. Final script (= final transcript) — 78 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHO'S / NEXT?) | L1 | 0.15–2.80 | Why did one bucket of ice water spread to millions? |
| Super hook | L2 | 3.33–7.16 | In 2014, each person got soaked and named who was next. |
| Build-up | L3 | 7.68–11.04 | The named had 24 hours: take the bucket, or donate. |
| Proof (mechanism) | L4 | 11.58–14.56 | A name made it personal; the deadline made it urgent. |
| Proof (public) | L5 | 15.08–17.34 | And each public video carried the next names. |
| Proof (result) | L6 | 17.88–21.46 | In four weeks, donations were 34 times the year before. |
| Payoff | L7 | 21.98–26.18 | So build the next invitation into every share: a name and a deadline. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
- **Frame 0 / thumbnail art direction:** one dominant subject (a person under a tipped bucket, the sheet of ice water frozen just
  above the head), bold dark silhouette against a soft mint halo, tonal separation (bright water, dark figure, navy ground), depth
  (out-of-focus droplets near the lens, two waiting people behind under faint "?" marks), restrained palette (navy, teal, mint,
  white), hook "WHO'S / NEXT?" at 210 px (2 words).
- **Two candidates, compared at phone-grid size:** A — low 3/4 hero shot with the waiting people; B — worm's-eye under the sheet.
  Both were rendered and placed at 160 px width in a phone grid with the four previous thumbnails. B lost: the person shrank to a
  cropped head, there were no nominees, and "NEXT?" sank into the bright water. A's first version also put "NEXT?" over the water,
  so A was refined (camera solved so the hook sits on dark ground above the bucket; soft liquid leading edge instead of shards). The
  refined A was compared again at 160 px and is the delivered frame 0; only the winner is exported (the comparison images stayed in
  the scratchpad).
- **The opening pays off the thumbnail:** the frozen sheet releases at 0.42 s and lands on "bucket" (1.0 s) — crown, flash and
  spray — while the empty bucket flies off; the droplets scatter on "spread to millions".
- **One visual idea per shot / tangible mechanism:** name tags fly to the three waiting people (named); a 24-hour ring with two
  pedestals, a bucket and a donation jar (24 hours: take the bucket or donate); the tag pulses and the ring tightens (personal,
  urgent); video tiles rise into a wall, each with the next names (public proof); two columns in true proportion (34×); the
  nomination fan 1 → 3 → 9 → 27 with a name tag and a clock at its root (a name and a deadline).
- **New camera grammar ("the splash"):** frozen moment → impact → pull back → in on one nominee → the tag and the clock → the video
  wall → the columns → crane over the tree.
- **Minimal large text:** four labels (24 HOURS · NAMED + TIMED · 34× · BUILT-IN NEXT), one at a time, dark halo.
- **Brand:** dark-navy app theme and palette; CTA tile = unchanged app logo SVG; wordmark Space Grotesk 700 gradient.

## 8. Storyboard (as built; `src/timeline.js`)
| Section | Time | Camera | Action | Sound |
|---|---|---|---|---|
| Frame 0 + hook | 0–3.1 s | the frozen moment (low 3/4) | the sheet falls (0.42–1.0 s) and lands on "bucket"; crown, flash, spray; the bucket flies off; droplets scatter on "spread to millions" | fall air, pour, thud, plops, shimmer |
| Super hook | 3.1–7.5 s | pull back to the three waiting people | the soaked person shakes off on "soaked"; name tags fly on "named" (6.02 s); ? marks light and buckets appear over each on "who was next" | puff, cards, glows, clanks |
| Build-up | 7.5–11.3 s | in on one nominee | a 24-hour ring starts on "24 hours" (24 HOURS); the bucket pedestal rocks on "take the bucket"; a coin drops into the jar on "donate" | zip, ticks, clank, coins |
| Proof (mechanism) | 11.3–14.8 s | the tag and the ring | the tag pulses on "name … personal"; the ring tightens, brightens and speeds up on "deadline … urgent" (NAMED + TIMED) | glow, fast ticks, tag |
| Proof (public) | 14.8–17.6 s | the video wall | nine video tiles rise from the nominees into a wall; three next names pop under each on "next names" | whoosh, plinks |
| Proof (result) | 17.6–21.7 s | the columns | JUL 29 – AUG 26 plate; the 2013 column ($2.6M) on "donations"; the 2014 column grows to $88.5M on "34 times" (34×) | clack, riser, thud, tag |
| Payoff | 21.7–26.25 s | crane over the fan | the nomination fan grows 1 → 3 → 9 → 27 on "build the next invitation"; links pulse on "every share"; a tag on "a name", a clock on "a deadline" (BUILT-IN NEXT) | riser, shimmer, card, tick |
| CTA | 26.25–30 s | to the CTA tile | stage sinks 26.25 s; logo tile pops up 26.38–26.74 s; wordmark 27.55 s | slide, tile thud, closing chord |

## 9. QA (final export) — details and evidence in the output folder's `QA.md` and `qa/`
**Output:** `production/30s/2026-12-02-english-29/werbens-30s-english29-01.mp4`, sha256 `93c0e3bc…4cb75ed0`, 6,866,439 bytes
(render 2). Thumbnail `…-thumbnail.png` (sha256 `66954ad3…22e4c653`) and `.jpg` (sha256 `4e762bb6…206516f3fd`).
- **Streams:** 30.000000 s format/video/audio; 900 frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo; 0 decode errors;
  render log: no page errors, only 4 Chromium "GPU stall due to ReadPixels" driver performance notices (new in this container).
- **Audio:** −15.0 LUFS, peak −1.9 dBFS, LRA 1.9 LU, flat factor 0; stems voice −20.9, music −31.6, foley −36.3 LUFS; float mix
  and stems 0 NaN/Inf.
- **ASR (Whisper base.en, final mix):** L1–L7 match the script; L8 "Werbens" heard "Warbins". ASR only, no human listen.
- **DOM, every frame (900):** pill x 121–879 / y 293–447; headline 13 frames y 330–777; labels x 161–839 / y 562–1456; 0 issues.
  Caption groups 13, shortest 1.55 s.
- **Thumbnail:** frame 0 = A3 (A refined) after the 160 px phone-grid comparison with B (§7); `qa/thumbnail-phone-grid.png`.
- **Visual review:** every move and the ending in the final MP4 (`qa/cuts.png`, `qa/cuts-b.png`, `qa/transition-sheet.png`).
- **Render 1 rejected after review:** nearly empty frames at 15.3–15.7 s (the camera reached the video wall before the tiles) and
  22.0–22.4 s (the camera crossed empty floor from the columns to the tree). Fixed in render 2 (§10). Render 2 delivered.
- **Earlier outputs:** 31 earlier MP4s unchanged (re-hashed against their git blobs). **Not performed:** human listening, real-time
  viewing, on-device test; als.org not read directly (automated access refused).

## 10. Progress / provenance log (this round)
1. Checked for an active render (none), batch-28 state (pushed), batch-29 duplicates (none); re-read CLAUDE.md, 05-progress, all
   topic records, app notes; disk checked (60 GB free); found the re-provisioned container (no node_modules, caches or scratchpad).
2. Topic check → not covered; kept (§2).
3. Sources (§4): Facebook newsroom and the ALS Association's PR Newswire releases read with WebFetch; als.org refused (403), not
   worked around.
4. Project created from the english-28 skeleton including `.gitignore`; `npm ci --onnxruntime-node-install-cuda=skip`;
   `src/assemble.py` added; `render.mjs` gained an optional `CAND` env for the frame-0 comparison.
5. `node src/tts.mjs` (3 passes: first draft 28.5 s too long → L2/L6/L7 rewritten; re-time) → `node src/words.mjs` →
   `node src/words_fix.mjs`.
6. Brand re-check (§3) with a recreated script.
7. Scene (splash stage, nominees, tags, ring, pedestals, video wall, columns, fan); frame-0 candidates A and B, phone-grid
   comparison, A refined (A3) and chosen; stills passes `build/s1`–`build/s3`: stronger splash with crown, flash and a flying
   bucket, uncorrelated spray, wider nominee shot with closer pedestals, columns camera pulled back, tree rebuilt as a portrait fan,
   payoff tag and clock moved into frame; audio −15.0 LUFS.
8. Checkpoint 235d40f (no build files). Render 1 (stream checks passed: 30.000 s, 900 frames, 0 decode errors, −15.0 LUFS): frame
   review rejected 15.3–15.7 s and 22.0–22.4 s (nearly empty frames during camera moves); outputs copied to the scratchpad
   (`english29-render1-superseded`); not committed.
9. Fixes: the video tiles rise while the camera turns to the wall (`T.vids` 14.85) and are hidden before the columns; the
   nomination fan now stands directly behind the columns (`TREE_G` 0.75, 0, −0.98) and the columns sink as it grows (21.95–22.5 s),
   one continuous crane; the tree starts at 22.15 s. A mid-line `//` comment had silently disabled the tree placement — moved to its
   own line. Stills re-checked.
10. Render 2 (484.6 s) → mux → `qa.sh` → `qa_dom.mjs 1` (0 issues) → `asr_mix.mjs`; frame review clean; QA.md written; 31 earlier
    MP4s re-hashed against their git blobs (unchanged); delivered. While writing the notes, a second mid-line `//` comment was found in
    the column block (the stand's scale-in is inactive); it becomes visible off-screen at 17.6 s and enters by the pan, so nothing
    visible changes; recorded in QA.md §7 rather than re-rendered. Lesson kept: never end a code line with a `//` comment before more
    code — check with `grep -n "//.*);" src/*.part.js` before each render.
