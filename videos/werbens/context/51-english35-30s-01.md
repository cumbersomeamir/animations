# 51 — English-35 (batch35, 2026-12-11) 30 s #01: "WHY GROW THIS?" (Movember: the moustache as a month-long conversation starter — replacing the repeated Ice Bucket Challenge nomination topic)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-11-english-35`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 34 had already been delivered and pushed (0dab1a8); local and
  origin `claude-video/werbens` were both at 0dab1a8 with a clean tree.
- No batch 35 existed: no `2026-12-11-english-35` folder and no context/51.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–36) and the app notes (context/17, 27) were read.
- The project was created from the english-34 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-11-english-35/werbens-30s-english35-01.mp4`.
- Thumbnail: `werbens-30s-english35-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch35, authorised 11 December 2026)
- **Topic:** the ALS Ice Bucket Challenge nomination mechanism, grounded in campaign records. Use current app.werbens.com branding.
- **Check:** actual delivered history for repeats; replace a repeat with a fresh same-genre angle. Keep the approved app format and feedback.
- **Cover:** two truthful 160 px cover candidates compared; the stronger is frame zero. Then an immediate hook, visual proof, payoff and a
  short app CTA.
- **Sound and type:** English voiceover and upper safe-area English captions; licensed or original music.
- **Deliver:** 30.000 s vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, audio and representative frames. Push the MP4 and
  the first-frame thumbnail to `claude-video/werbens`, keeping all old outputs. MP4 path:
  `videos/werbens/production/30s/2026-12-11-english-35/werbens-30s-english35-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; replaced by a different same-genre angle
**Search:** `context/` and `production/` for Ice Bucket, nominate/nomination, referral, Movember, moustache/mustache, Dropbox, Hotmail,
red nose, wristband, Livestrong, selfie, fundraising and pink ribbon.

**It repeats:** #31 English-29 (2026-12-02), "WHO'S NEXT?" (context/45): the ALS Ice Bucket Challenge (2014) as a built-in referral
loop — each person got soaked and named who was next; the named had 24 hours to take the bucket or donate; each public video carried the
next names. The brief's angle (the nomination mechanism) is exactly that episode's angle, so no Ice Bucket angle is made again.

**The replacement (same genre: a charity participation campaign that spreads itself; different mechanism):** Movember. The Ice Bucket
Challenge spread by *naming* the next people with a deadline; Movember spreads by making taking part *visible* for a whole month — a new
moustache prompts questions, and each answer is a men's-health conversation and a sponsorship ask. No earlier record mentions Movember or
a moustache (all searches empty outside this batch; "referral" appears only in the Ice Bucket and Spotify Wrapped records). None of
English-29's sources, lines, visuals or camera grammar are reused.

## 3. Brand re-check (facts; 2026-12-11, batch35)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1211`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-10 snapshot (`appweb-dl-1210`).
- The logo `werbens-logo.svg` (sha256 816c1761…) was downloaded again (HTTP 200) and is byte-identical to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-11 from Movember's own pages and report) — tagged
The web pages were read through a fetch agent with short verbatim quotes; the 2006–07 annual report (PDF) was read directly as text
(pdftotext). Only Movember's own material is used for facts.

1. **Movember, "Our history"** (https://movember.com/about/history, HTTP 200). Verbatim: "Twenty-two years ago, we started Movember with
   a simple idea"; "get a few mates to grow moustaches and start a serious conversation about men's health that no one else was
   having."; "grow moustaches, raise some money, and get people talking about men's health."; "those moustaches have funded more than
   AUD $1.8 billion in prevention-focused work." (background only).
2. **Movember, "Raise funds, save lives"** (https://movember.com/articles/raise-funds-save-lives, HTTP 200). Verbatim: "Start
   clean-shaven on 1 November and grow a mustache."; "Start conversations, raise awareness, and fund life-changing projects."
3. **Movember FAQ** (https://us.movember.com/faq, reached by a redirect from movember.com/faq, HTTP 200). Verbatim: "Yes. On Movember
   1st all participants should start completely clean shaven."; "Movember is for one month only and head starts are not allowed";
   "Then regrow your moustache throughout the month."; "Remember – each Mo is a conversation starter for men's health."; "get behind a
   friend by donating to their Mo Space".
4. **Movember Annual Report FY2006-2007** (https://cdn.movember.com/uploads/files/Annual%20Reports/Annual%20Report%20FY2006-2007.pdf,
   HTTP 200; document created November 2007). Verbatim:
   - "Movember is a moustache growing and appreciation charity event held annually in the month of November. Mo Bros (registered
     participants) grow and groom their moustaches during the month to spread the word and raise funds through sponsorship donations.";
   - under "The key awareness outcomes from the 2006 campaign are summarised below", item 02: **"Each Mo Bro is a walking billboard
     having to explain their new look on average twice per day throughout the month, resulting in the Movember male health messages
     being given first hand to over 3 million people."** (Movember's own figure; the report gives no method.)
5. **Movember US financials** (https://us.movember.com/about-us/our-financials, HTTP 200): 2025 figures (background only, not used).

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Why would a charity want your moustache?" / WHY GROW / THIS? | Hook question = **rhetorical framing**; Movember is a charity event built on growing moustaches (**documented**) | 1, 4 |
| L2 | "Movember's rule: on November first, start clean-shaven. Then grow it all month." | **Documented** ("On Movember 1st all participants should start completely clean shaven"; "for one month only"; "regrow your moustache throughout the month"; "Start clean-shaven on 1 November and grow a mustache") | 2, 3 |
| L3 | "A new moustache gets questions." | **Documented as Movember's account** ("having to explain their new look"; "each Mo is a conversation starter") | 3, 4 |
| L4 | "Each answer is a talk about men's health, and a reason to donate." | **Documented mechanism, paraphrased** (a conversation starter for men's health; participants "spread the word and raise funds through sponsorship donations"; donating to a friend's Mo Space). Not a measured per-answer result | 3, 4 |
| L5 | "Movember's report on 2006: growers had to explain it about twice a day." | **Movember's own figure** ("on average twice per day throughout the month", listed among the 2006 campaign's awareness outcomes); on screen: 2006 REPORT chip, TWICE A DAY | 4 |
| L6 | "By its count, over 3 million people heard the message first hand." / 3,000,000+ | **Movember's own figure, attributed** ("given first hand to over 3 million people"; no method stated, so it is said as "By its count" with a MOVEMBER'S COUNT chip) | 4 |
| L7 | "Make taking part visible. Give people a reason to ask." | **Practical advice** drawn from the case — not a measured result | — |
| — | bust, moustache, razor, calendar, jar, coins, people, bubbles, hearts, day tiles, crowd, spotlight, chips | **Illustration** | Original generic props (§7): no Movember logo, wordmark or campaign art; no real person; the crowd is illustrative, not one figure per person; seven day tiles stand for the month |

**Not used:**
- **Any claim about money raised or participant numbers** (the report's 2006 table: Australia 45,102 registrations / $7,300,085, all
  countries 56,966 / $8,344,738 — the founders' letter rounds the total to "over 57,000" next to the Australian $7.3 million; AUD $1.8
  billion since; 2025 figures): true per Movember but not needed for the mechanism, so none are on screen.
- The founding story (2003 / 2004) and Movember's later causes (mental health, suicide prevention): background only.
- Any claim that the moustache *caused* a measured rise in donations: the sources give none.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **New override:** Kokoro read "Movember" as `muːvˈɛmbɚ` ("moo-vember"); overridden to `moʊvˈɛmbɚ` ("Mo" + "vember", as the campaign
  says it). The general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **Numbers:** "2006" and "3" are written as digits in the captions and spoken through the `say` field ("two thousand six", "three").
- **Rewrites for timing and clarity (before any render):**
  - L5 was too long; "Movember's 2006 report" wording and "explained their new look" were rewritten to "Movember's report on 2006:
    growers had to explain it about twice a day." (Whisper also heard "explained their" as "explain");
  - L2 "start clean-shaven on November first" was heard as "clean shave in on"; reordered to "on November first, start clean-shaven.";
  - L6 "first hand" is shown as two words and spoken as "firsthand" (two caption tokens);
  - the line starts were re-spaced so the voiced gaps are 0.45–0.60 s between L1–L7 and 0.82 s before the CTA (L8 starts at 27.0 s).
- **ASR of the narration only (Whisper base.en, per line):** L4–L7 word for word ("2006," and "first-hand" are spelling only); L1 and L3
  "moustache" written "mustache" (US spelling); L2 "Movember's rule. On November 1st, start Cleanschaven. Then grow it all month."
  ("1st" and "Cleanschaven" are spelling; the sound is right); L8 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_TEXT_FIX` keeps the script spellings ("moustache?", "first,", "moustache"); `WORD_FIX` pins onsets in
  L1–L8 from the voiced segments of the envelope.

## 6. Final script (= final transcript) — 79 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHY GROW / THIS?) | L1 | 0.15–1.76 | Why would a charity want your moustache? |
| Super hook (the rule) | L2 | 2.23–6.79 | Movember's rule: on November first, start clean-shaven. Then grow it all month. |
| Build-up (questions) | L3 | 7.39–8.83 | A new moustache gets questions. |
| Build-up (answers) | L4 | 9.30–12.92 | Each answer is a talk about men's health, and a reason to donate. |
| Proof (frequency) | L5 | 13.37–18.43 | Movember's report on 2006: growers had to explain it about twice a day. |
| Proof (reach) | L6 | 19.01–22.65 | By its count, over 3 million people heard the message first hand. |
| Payoff | L7 | 23.15–26.26 | Make taking part visible. Give people a reason to ask. |
| CTA | L8 | 27.08–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`):
- **A:** frontal, the whole bust on its plinth with the donation jar beside it.
- **B (chosen):** a close three-quarter view from the left on the face and its handlebar moustache.

A first pass had a thin moustache low on the face that read as a grin; it was redrawn as a bushy handlebar tucked under the nose before
the comparison. Both were framed so the headline sits on dark navy (head top below y ≈ 680).

Why B won:
- The moustache, the thing the headline asks about, is about twice the size at 160 px and reads at a glance; in A it is a small dark
  shape and the jar's heart label is too small to carry "charity".
- One focal point: the face; nothing competes with "WHY GROW / THIS?" (3 words, ~210 px).

The opening pays it off: the camera pulls back to the donation jar, a coin drops in after "charity", and the moustache twitches on
"moustache".

**Camera grammar (new): "the walking billboard".**
- close three-quarter on the bust (frame 0), pull back to the jar;
- left to the desk calendar (OCT 31 → NOV 1);
- in close for the razor, which shaves the moustache off on "clean-shaven";
- back as the calendar runs to NOV 30 and the moustache grows back from under the nose;
- up and back as four people gather with questions; hearts and coins;
- down in front: the bust walks towards us along a path of DAY tiles, a person each side of the path for every day;
- crane high over a crowd as a wave of light runs through it;
- down to the bust in a spotlight; one more person asks;
- CTA.

**Meaningful motion:**
- a coin drops into the jar after "charity"; the moustache twitches on "moustache";
- the calendar pops up on "rule" at OCT 31 and flips to NOV 1 on "November"; the razor sweeps the moustache off on "clean-shaven"
  (CLEAN-SHAVEN); on "grow it all month" the calendar runs 1 → 30 while the moustache grows back;
- four people pop up on "new moustache"; their question bubbles pop on "gets questions";
- the bust answers on "answer" (mint speech rings open out from the moustache); each question flips to a heart through "talk about
  men's health" (MEN'S HEALTH); on "reason to donate" a coin arcs from each person into the jar and it glows;
- 2006 REPORT chip on "report"; the day tiles slide in and the bust walks along them; two people per day ask as it passes and each
  question flips to a heart once answered (TWICE A DAY);
- MOVEMBER'S COUNT chip on "By its count"; the crowd pops up round the path; a wave of light runs out through it from "over" to "first
  hand" (3,000,000+);
- the spotlight and the dais ring switch on on "visible" (MAKE IT VISIBLE); a person pops up on "Give people", a question on "reason",
  and it flips to a heart on "ask".

**Sparse type.** At most one big label at a time, at y 630: CLEAN-SHAVEN · MEN'S HEALTH · TWICE A DAY · 3,000,000+ · MAKE IT VISIBLE.
Everything else is wordless shapes and glyphs, apart from the calendar pages, the DAY tiles and the 2006 REPORT / MOVEMBER'S COUNT chips.

**Captions.** English, in the upper band y 280–460, with 13 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene; event-tied piano notes (coin in
the jar, NOV 1, the clean shave, the full moustache, the last heart, the glowing jar, the lit crowd, the payoff heart, CTA spread);
foley for the coin, calendar flips, razor, pops, clacks, rings, coins, chips, the walk, the crowd, the spotlight and the tile; −15 LUFS.

**Brand.** Dark navy, the app palette (teal / mint / white; the moustache in the app's ink navy; the bust in white ceramic), and the
unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | close three-quarter on the bust and its handlebar moustache; headline WHY GROW / THIS? |
| 0.42–2.1 | pull back | the donation jar comes into view; a coin drops in (0.74–1.08); the moustache twitches (1.58) |
| 2.1–4.1 | left to the calendar | the calendar pops up at OCT 31 (2.88–3.2) and flips to NOV 1 (3.52–3.78) |
| 4.1–5.6 | close on the face | the razor comes in (4.12–4.36), shaves the moustache off right to left (4.4–4.92), leaves (4.95–5.3); CLEAN-SHAVEN |
| 5.6–7.3 | back to the calendar | the calendar runs NOV 1 → 30 (5.86–7.32) as the moustache grows back from under the nose |
| 7.3–9.4 | up and back | the calendar sinks (7.3–7.6); four people pop up (7.55–8.05); question bubbles (8.2–8.62) |
| 9.4–13.4 | wide | speech rings from the moustache (9.42–10.2); the questions flip to hearts (10.29–11.17); MEN'S HEALTH; four coins arc into the jar (12.0–12.95); jar glow (12.98); the people and the jar sink (13.05–13.5) |
| 13.4–18.9 | down in front | 2006 REPORT (14.08); the dais folds away and the DAY tiles slide in (14.3–14.85); the walk (14.9–18.85): DAY 1 … 7, two people per day ask and get a heart; TWICE A DAY (17.86) |
| 18.9–22.9 | crane high | MOVEMBER'S COUNT (19.32); the crowd pops up outward (19.05–20.25); the wave of light (20.05–22.6); 3,000,000+ (20.22); the crowd sinks (22.72–23.15) |
| 22.9–26.45 | the bust | the dais returns; spotlight and ring on "visible" (24.06–24.4); MAKE IT VISIBLE; a person pops up (24.9), asks (25.36), heart on "ask" (26.08–26.3) |
| 26.45–30 | CTA | the stage sinks (26.45–26.76); logo tile (26.62–26.98); wordmark (27.53) + tagline |

## 9. QA (details in `production/30s/2026-12-11-english-35/QA.md`)
- **Final file:** render 2, `werbens-30s-english35-01.mp4`, sha256 `d3d85a0cc473dc165b8748e2b2b59591c8c7a98fb43b7bc471142ed1aa860b81`,
  11,889,717 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo
  ~194 kb/s; full decode with `-xerror`: 0 errors; render log EXIT 0 with only Chromium "GPU stall due to ReadPixels" notices.
- **Audio:** −15.0 LUFS integrated, true peak −1.9 dBFS, LRA 1.9 LU; float mix and stems 0 NaN / 0 Inf; voice −20.6, music −31.6,
  foley −37.9 LUFS.
- **ASR (Whisper base.en, final MP4):** the full-mix pass hears every script word in order (spelling "1st", "clean shaven",
  "firsthand"; the app name "Wurbans"). Per line: L3–L7 exact; L1 "mustache" (US spelling); L2's window drops the opening "Movember's
  rule:" (heard in the full pass); L8 "Warbins" (known). No human listening was performed.
- **Captions / safe areas:** caption coverage complete (13 groups); `src/qa_dom.mjs 1` on all 900 frames: 0 issues (pill x 145–855,
  y 293–447; headline 13 frames; labels x 173–827, y 562–1457; one big label at a time).
- **Thumbnail:** `werbens-30s-english35-01-thumbnail.png` (sha256 `caeedd21…`, 1080×1920) + `.jpg` (`1e89fe38…`); re-rendered after
  render 2 and byte-identical to the candidate-B render compared at 160 px.
- **Frame review (stills):** transition sheet (46 frames), contact sheet, dense cut sheets `qa/cuts.png`, `qa/cuts-b.png`,
  `qa/cuts-c.png`, `qa/cuts-crowd.png`. Render 1's review found the far crowd filling the caption band and sitting behind the pill and
  3,000,000+ (19.0–23.2 s), and the payoff asker cut by the left frame edge (24.9–26.3 s); both fixed in render 2 (crane-shot fog from
  just behind the bust, crowd beyond z −2.3 removed; asker moved in and the payoff camera panned). Render 2 differs from render 1 only
  in frames 568–804 (MSE > 1); frames 0–522 are bit-identical.
- **Earlier outputs:** all 37 earlier Werbens MP4s match their committed git blobs.

## 10. Progress / provenance log (this round)
- Topic check: the brief's Ice Bucket Challenge nomination topic repeats #31 English-29 → replaced by Movember (§2).
- Sources read on 2026-12-11 (Movember history, article and FAQ pages through a fetch agent with verbatim quotes; the FY2006-2007
  annual report PDF as text).
- Brand re-check `appweb-dl-1211` identical to 2026-12-10; the logo is byte-identical to the committed asset.
- Narration synthesised (8 lines); "Movember" override; L2/L5/L6 rewritten and the line starts re-spaced (§5); `WORD_FIX` pins and
  `WORD_TEXT_FIX` spellings applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js` (the timeline now also exports the walk's day/pass times, `WALK`).
- Frame-0 candidates rendered, the moustache redrawn after the first look, compared at 160 px; B chosen.
- Stills passes `build/s1`–`build/s3` reviewed and fixed: mirrored text on the calendar's flipping page (now a blank back), the razor
  handle crossing the face (now angled down), growth that read as a smile (now grows out from under the nose), people and bubbles cut
  by the frame edge and a bubble reaching the caption band (people moved in; the bust's answer bubble replaced by speech rings), a
  crowded side-on walk (now a path running towards the camera), an over-bright spotlight, and labels over the head (shots reframed).
- Pre-render check caught one mid-line `//` comment that swallowed code (fixed before any render).
- `node src/qa_dom.mjs 1` before the render: 0 issues on all 900 frames; caption coverage complete.
- Render 1 (full) reviewed frame by frame as stills: the crane shot's far crowd filled the caption band and the payoff asker was cut by
  the frame edge → fog in the crane shot now starts just behind the bust (scaled to the camera's distance), crowd places beyond z −2.3
  removed, the asker moved in and the payoff camera panned; checked in stills `build/s4`–`build/s6`.
- Render 2 (full) delivered; QA as in §9.
