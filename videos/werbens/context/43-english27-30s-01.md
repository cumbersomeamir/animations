# 43 — English-27 (batch27, 2026-11-30) 30 s #01: "THE AD REPLIED?" (how Old Spice turned comments into personal video replies)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-11-30-english-27`.

Pre-edit checks:
- Batch 26 checkpoint: delivered and pushed (b50bdc5; local = remote; clean tree); nothing pending.
- No batch 27 existed: no `2026-11-30-english-27` folder, no context/43, no batch-27 paths on origin.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–28) and the current app notes (context/17, 27) were read.
- Disk checked early: 9.6 GB free; renders stream frames to ffmpeg (no frame dumps), build outputs stay in each project's build/.

Output:
- Video: `videos/werbens/production/30s/2026-11-30-english-27/werbens-30s-english27-01.mp4`.
- Thumbnail: `werbens-30s-english27-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**.

## 1. Brief (batch27, authorised 30 November 2026)
- Topic: **How Old Spice turned viewer comments into personalised videos.** Verify the original campaign process and why the
  response loop earned attention. Current app.werbens.com branding.
- Check the actual episode history for duplicates; pick a different subject in the approved genre if needed. Preserve earlier work;
  finish any pending batch-26 checkpoint first.
- Strong truthful first frame, one concrete mechanism, purposeful motion, safe readable captions, English voice and captions,
  original/licensed soundtrack, brief app CTA. Real 30.000 s 1080×1920 H.264/yuv420p MP4 with AAC, first-frame thumbnail, QA notes.
- Live feedback (standing): "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept (scoped to the response loop)
Searched `context/` and `production/` for Old Spice, personalised/personalized, response/reply video, comments, real-time replies,
community management. No episode covers a brand answering individual public comments. Nearest:
- #25 (english-23) Spotify Wrapped — an automated personal recap that users share (self-presentation → distribution).
- #27 (english-25) Share a Coke — names printed on packs; a search and a gift at the shelf.
Here the mechanism is different: the brand **replies** to people's own comments, fast and in public, and each public reply invites
more comments (a conversation loop). Kept, scoped to that loop.

## 3. Brand re-check (facts; 2026-11-30, batch27)
Live `https://app.werbens.com/` (HTTP 200 → `/app`, scratchpad `appweb-dl-1130`): top-40 computed colour list identical to the
batch-26 check; Space Grotesk on the page; logo `https://app.werbens.com/app/werbens-logo.svg` sha256 816c1761… unchanged.

## 4. Facts used (verified 2026-11-30) — tagged
Primary/agency sources (read via fetch agents; verbatim quotes):
1. **Wieden+Kennedy (the campaign's agency), "Old Spice: Smell Like A Man, Man"** (https://wk.com/work/old-spice-smell-like-a-man-man):
   "In two-and-a-half days, a Wieden+Kennedy team of creatives" … "filmed 186 video responses to fans and celebrities, based on
   questions culled from Twitter, Facebook, Reddit and more." "These real-time messages were then posted on YouTube".
2. **D&AD, "Case Study: Old Spice Response Campaign"** (https://www.dandad.org/insights/awards/old-spice-case-study-insights;
   published 4 March 2014; Yellow Pencil, Writing for Advertising 2011; quotes W+K staff): "Another spot, 'Questions,' debuted in June
   2010" … "Shortly after the debut of this spot, W+K developed an interactive digital campaign"; "Over two and a half days, W+K
   filmed 186 video responses"; "responding to fans' comments on social sites Facebook, Twitter and others" … "then posted them on
   YouTube"; "There were four writers, three writing at any time and one directing"; "Creatives could select comments, write
   answers" … "sent by the system to a teleprompter"; "the same character, played by actor Isaiah Mustafa"; "many of the videos
   churned out from start to finish in just 10 to 15 minutes"; the team spent "the first few hours of the shoot responding to
   influencers such as Ellen DeGeneres and Perez Hilton" to "accelerate spreading the word online, encouraging others to comment";
   "the immediacy of doing it in near real time"; "It was very much a live event."; "YouTube was chosen to host the video because of
   its robust commenting system".
3. **D&AD Awards archive, "Old Spice Response Campaign"** (https://www.dandad.org/work/d-ad-awards-archive/old-spice-response-campaign):
   "Over 186 messages were created in just over two-and-a-half days of production"; "the Old Spice Guy personally responded to fans
   online".
Context only (press, not used for claims): TechCrunch, 13 July 2010 ("more than 100 customized Old Spice responses on YouTube";
"addressing each Twitter user who gets their own Old Spice commercial"); AP via phys.org, 9 December 2010 (P&G figures).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "What if an ad answered your comment?" | **Question** (the campaign's character answered fans' comments) | 2, 3 |
| L2 | "In 2010, Old Spice did, with personal video replies." | **Documented** (2010; "personal video messages responding to fans' comments") | 2, 3 |
| L3 | "Writers picked comments, wrote answers, and the ad's star read them on camera." | **Documented** (creatives select comments, write answers → teleprompter; the same character, played by the actor) | 2 |
| L4 | "Many took 10 to 15 minutes, start to finish." | **Documented** ("many of the videos … start to finish in just 10 to 15 minutes") | 2 |
| L5 | "Big names came first, to spread the word and invite comments." | **Documented intent** (first hours on influencers, to accelerate spreading the word and encourage others to comment) — stated as the team's aim, not a measured outcome | 2 |
| L6 | "They made 186 replies in two and a half days." | **Documented** (186 video responses in two-and-a-half days) | 1, 2, 3 |
| L7 | "Answer fast, in public, and every reply invites more." | **Practical advice / interpretation** (near real time, posted publicly on YouTube for its commenting system; replies meant to encourage comments) — not a measured result | 2 |
| — | studio, cards, tiles, stopwatch, posted wall, day markers, crowd dots, loop | **Illustration** | Original props in Werbens colours; no Old Spice logo, colours, packaging or imagery, no actor likeness (host = generic pawn), no platform logos; generic avatars, no real names or handles. |

Not used (self-reported or inconsistent across sources, or not needed for the mechanism): view counts (5.9 M / 20 M / 40 M / 65 M),
follower and fan increases, sales figures (+60 %, doubled, +107 %, +125 %), impressions, "fastest growing" claims; whether each video
addressed the person by name (press only, so the narration says "personal" and the tiles carry the commenter's avatar colour, not a
name); the actor's name (not needed; no likeness used).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- "2010" read as "twenty ten"; "186" as "one hundred eighty-six"; L4 written with digits ("10 to 15") so script, captions and ASR agree.
- Whisper drops the apostrophe in "ad's" → `WORD_TEXT_FIX` restores it in captions. `WORD_FIX` pins onsets drifting around pauses
  (L3 "wrote/answers", L5 "to/spread", L6 "replies/in/two", L7 "in"), read from the voiced segments of the narration envelope.
- Narration-only ASR (Whisper base.en): L1 7/7 · L2 8/8 · L3 12/13 ("ad's" → "ads") · L4 7/7 · L5 11/11 · L6 9/9 · L7 9/9 · L8 6/7
  ("Werbens" → "Warbins", known).

## 6. Final script (= final transcript) — 73 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: THE AD / REPLIED?) | L1 | 0.15–1.73 | What if an ad answered your comment? |
| Super hook | L2 | 2.28–6.10 | In 2010, Old Spice did, with personal video replies. |
| Build-up | L3 | 6.63–11.02 | Writers picked comments, wrote answers, and the ad's star read them on camera. |
| Proof (speed) | L4 | 11.53–13.95 | Many took 10 to 15 minutes, start to finish. |
| Proof (big names) | L5 | 14.48–17.97 | Big names came first, to spread the word and invite comments. |
| Proof (scale) | L6 | 18.33–21.64 | They made 186 replies in two and a half days. |
| Payoff | L7 | 22.18–25.61 | Answer fast, in public, and every reply invites more. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
- **One question, one mechanism:** a comment goes in, a personal reply comes out, publicly, fast — and replies invite more comments.
- **Frame 0 (truthful, = thumbnail):** a comment card and a reply video tile joined by an arrow on a plinth, headline "THE AD /
  REPLIED?". Camera solved by projection so the headline sits over clean floor; the studio is out of view and rises during the reveal.
- **New camera grammar ("follow one comment"):** hero pair → reveal → rewind into the comment wall → follow the picked comment
  through desk, teleprompter and stage → stopwatch at the rig → the reply's flight back → wall and crowd → posted wall → overview loop.
- **Concrete visuals for each fact:** writers' desk + script card (writers wrote answers), teleprompter + host + REC (read on camera),
  a 20-minute stopwatch with the 10–15 band (10 to 15 minutes), star-badge cards getting replies first and rings spreading to a
  crowd (big names first, spread the word), new comment cards rising into the wall (invite comments), 186 mini tiles + 2½ day markers.
- **Minimal large text:** four labels (10–15 MIN · BIG NAMES FIRST · 186 REPLIES · REPLY IN PUBLIC), one at a time, dark halo.
- **Brand:** dark-navy app theme, app palette on all props; CTA tile = unchanged app logo SVG; wordmark Space Grotesk 700 gradient.
- **No likeness / no marks:** generic pawns, generic avatars, original tiles; nothing from Old Spice's or the platforms' identities.

## 8. Storyboard (as built; `src/timeline.js`)
| Section | Time | Camera | Action | Sound |
|---|---|---|---|---|
| Frame 0 + hook | 0–2.25 s | high, looking down at the plinth | comment card + arrow + reply tile; a glow runs along the arrow on "answered" (0.89–1.35 s); the card bounces on "comment" (1.4 s) | zip, card |
| Super hook | 2.25–6.6 s | pull back to the studio overview | the comment wall, posted wall, stage, teleprompter and rig rise from the floor; the host pops onto the stage; card avatar + tile badge glow together on "personal" (4.58 s); play pulse on "video"; rewind (5.75–6.5 s): the card flies into the wall's top slot, the tile back into the camera lens | whoosh, slides, pop, glow, bloop, whoosh, clack |
| Build-up | 6.6–11.5 s | wall → writers' desk → stage | the card is picked (halo, 7.13 s) and flies to the desk; screens light and a script card rises on "wrote answers"; the card returns, the script flies into the teleprompter; spotlight on "star" (9.62 s); the host reads; REC on "camera" (10.65 s) | tag, card, typing ticks, toss, shimmer, beep |
| Proof (speed) | 11.5–14.3 s | the rig and the stopwatch, then follow the reply | the hand reaches 10 on "10" and 15 on "15", the 10–15 band fills (10–15 MIN); the reply tile pops out of the lens on "start" (13.39 s) and docks on the commenter's card on "finish" | pop, ticks, plink, shutter, clack |
| Proof (big names) | 14.3–18.0 s | the wall and its crowd | star-badge cards glow; their replies dock first; rings spread and the crowd lights on "spread the word"; new comment cards rise on "invite comments" (BIG NAMES FIRST) | chime, clacks, riser, pops |
| Proof (scale) | 18.0–21.9 s | the posted wall | 186 tiles fill the grid (18.85–21.35 s); two day markers light on "two", half of the third on "half" (186 REPLIES) | plinks, glows |
| Payoff | 21.9–26.25 s | high overview | the loop path draws on "Answer"; the posted wall glows on "public"; replies run the loop and new comments rise on "every reply invites more" (REPLY IN PUBLIC) | zip, shimmer, tag, pops |
| CTA | 26.25–30 s | to the CTA tile | stage sinks 26.25 s; logo tile pops up 26.38–26.74 s; wordmark 27.55 s | slide, tile thud, closing chord |

## 9. QA (final export) — details and evidence in the output folder's `QA.md` and `qa/`
**Output:** `production/30s/2026-11-30-english-27/werbens-30s-english27-01.mp4`, sha256 `691a4def…abe8b`, 11,047,577 bytes
(render 2). Thumbnail `…-thumbnail.png` (sha256 `4d80e5cc…`) and `.jpg` (sha256 `1d5f9e67…`).
- **Streams:** 30.000000 s format/video/audio; 900 frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo; 0 decode errors;
  render log clean.
- **Audio:** −15.0 LUFS, peak −1.9 dBFS, LRA 2.6 LU, flat factor 0; stems voice −20.9, music −31.6, foley −36.2 LUFS; float mix
  and stems 0 NaN/Inf.
- **ASR (Whisper base.en, final mix):** matches the script except "ad's" (heard "ad") and "Werbens" (heard "Warbins").
  ASR only, no human listen.
- **DOM, every frame (900):** pill x 120–880 / y 293–447; headline 13 frames y 330–652; labels x 137–863 / y 574–1456;
  0 issues. Caption groups 10, shortest 1.44 s.
- **Visual review:** every move and the ending in the final MP4 (`qa/cuts.png`, `qa/cuts-b.png`).
- **Render 1 rejected after review:** the reply tile docked under the "10–15 MIN" label and "BIG NAMES FIRST" covered the
  commenter's card (13.9–17.75 s). Fixed by reframing the comment-wall camera below the label band (a82220f). Render 2 delivered.
- **Earlier outputs:** 29 earlier MP4s unchanged. **Not performed:** human listening, real-time viewing, on-device test.

## 10. Progress / provenance log (this round)
1. Batch-26 checkpoint confirmed pushed; no batch-27 duplicate; re-read CLAUDE.md, 05-progress, all topic records, app notes; disk
   checked (9.6 GB free).
2. Topic check → not covered; kept, scoped to the response loop (§2).
3. Sources: W+K work page, D&AD case study and archive entry via fetch agents (verbatim quotes); NPR transcript unavailable
   (HTTP 503), not used; press pages read for context only (§4).
4. app.werbens.com re-inspection (`appweb-dl-1130`): unchanged.
5. Project created from the english-26 skeleton; `node_modules` symlinked (gitignored).
6. `node src/tts.mjs` (3 passes: re-time to fit a 1.4 s pre-CTA gap; L5/L7 shortened; L4 digits) → `node src/words.mjs` →
   `node src/words_fix.mjs`.
7. Timeline + audio (0 NaN/Inf; −15.0 LUFS); scene (studio props, wall scroll with clipping, instanced posted wall and crowd, loop);
   stills passes `build/s1`–`build/s6`: frame-0 camera solved by projection, studio rises during the reveal, stopwatch dial
   re-laid so the hand never covers the numbers, REC beat reframed to include the rig, posted-wall camera moved off the host, payoff
   overview reframed, replies on the loop enlarged.
8. `qa_dom.mjs 3` = 0 issues (300 samples); thumbnail; checkpoint 4aac942 (it also committed `build/` by mistake because the
   project `.gitignore` had not been copied; untracked again in e9eb332 — the files stay in that pushed commit's history).
9. Render 1 (1511 s): stream checks passed; frame review rejected 13.9–17.75 s; its QA chain stopped; outputs copied to the
   scratchpad (`english27-render1-superseded`) and moved out of the project folder; not committed.
10. Comment-wall camera reframed (stills `build/fix1`), committed a82220f; render 2 (1489 s) → mux → `qa.sh` → `qa_dom.mjs 1` →
    `asr_mix.mjs`; frame review clean; QA.md written; 29 earlier MP4s re-hashed against their git blobs (unchanged); delivered.
