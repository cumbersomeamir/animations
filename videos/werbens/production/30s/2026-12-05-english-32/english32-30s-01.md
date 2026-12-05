# 48 — English-32 (batch32, 2026-12-05) 30 s #01: "WHO POSTS RAW DATA?" (how Spotify Wrapped turned personal listening data into something users wanted to share)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-05-english-32`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 31 had already been delivered and pushed (bfa39aa).
- No batch 32 existed: no `2026-12-05-english-32` folder and no context/48.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–33) and the app notes (context/17, 27) were read.
- The project was created from the english-31 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is gitignored.

Output:
- Video: `videos/werbens/production/30s/2026-12-05-english-32/werbens-30s-english32-01.mp4`.
- Thumbnail: `werbens-30s-english32-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch32, authorised 5 December 2026)
- **Topic:** how Spotify Wrapped turned personal listening data into something users wanted to share.
  - Verify the case. Use the current app.werbens.com branding.
  - Check actual past deliveries in this app branch, and use a materially different verified angle if this repeats one.
- **Keep:** the app's established creative format and feedback.
- **Cover:** two truthful frame-zero thumbnail candidates, compared at 160 px. Choose the clearest one: one strong focal point,
  immediate visual tension, spare large text. Use that exact opening frame, then hook, visual proof, payoff and a short app CTA.
- **Sound and type:** English voiceover and English captions only, with readable safe placement; licensed or original music below
  the narration; purposeful motion.
- **Deliver:** 30.000 s vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the
  finished MP4 and first-frame thumbnail on the existing app branch without overwriting previous outputs. MP4 path:
  `videos/werbens/production/30s/2026-12-05-english-32/werbens-30s-english32-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → a repeat; a materially different angle was chosen
**Search:** `context/` and `production/` for Spotify, Wrapped, share card, stories, aura and "trading card".

**It repeats:** #25 English-23 (2026-11-21), "THE CUSTOMER BECAME THE CHANNEL" (context/39). That episode treated Wrapped as an
identity-sharing distribution format: a yearly personal recap on a ready-to-share card, and the insight "give viewers a story about
themselves worth sharing". Its sources were the 2018 and 2025 newsroom posts and Berger (2014) on word of mouth.

**The new angle (format and production, not motive):** how Wrapped packaged the data. One shareable card per story when Wrapped moved
into the app (2019); the engineering cost of that (a card for each story and user; about 535 million images pre-made for launch);
and how the card format kept changing (a two-colour Audio Aura in 2021, trading cards for top artists in 2026). The payoff is a
packaging rule ("Give each fact its own card"), not the identity motive. None of English-23's sources, lines, visuals or camera
grammar are reused: English-23 had one card and branching share paths; this episode is a card table (a sheet cut into cards, a phone,
towers of pre-made cards, an aura card, trading cards, a report split into cards).

## 3. Brand re-check (facts; 2026-12-05, batch32)
Live `https://app.werbens.com/` was re-checked (HTTP 200 → `/app`; scratchpad `appweb-dl-1205`; same check script as batch 31):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-04 snapshot (`appweb-dl-1204`).
- The logo `werbens-logo.svg` (sha256 816c1761…) is byte-identical to yesterday's download and to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-05 from primary sources) — tagged
All pages were read through fetch agents with short verbatim quotes (HTTP 200). Only Spotify's own engineering blog and newsroom are
used for facts.

1. **Spotify Engineering, "Spotify Unwrapped 2019: How We Built an In-App Experience Just for You"** (Javier Moscardó Marichalar,
   Sep 21, 2020; https://engineering.atspotify.com/2020/9/spotify-unwrapped-2019-how-we-built-an-in-app-experience-just-for-you).
   Verbatim:
   - "It was the first Wrapped experience to exist in-app";
   - "we wanted to take on the challenge of transitioning the Wrapped experience from web-only to in-app";
   - "a stories container with audio and static stories…no animations whatsoever" (the MVP);
   - "the cost and effort needed to develop the personalized, shareable card for each story and user was underestimated";
   - "a backend service that could render those images, in real time";
   - "The goal was to create an engaging, shareable experience for users"; "Easy to share";
   - "we ran a data job to pre-generate some images for the initial peak of traffic — a 42-hour job generating around 535 million
     images completed 2 hours before going live";
   - animations "like the genre bars or a spinning globe".

   The page does not say which images the job made (share cards, story images or per-user cards).
2. **Spotify Newsroom, "We're Commemorating a Decade of Spotify Wrapped With Our Best and Boldest Wrapped Yet"** (Dec 4, 2024;
   https://newsroom.spotify.com/2024-12-04/10-years-spotify-wrapped/). Verbatim: 2019 — "We built Wrapped directly into the Spotify
   app, maximizing self-discovery."; 2021 — "We debuted Audio Aura, Wrapped Blend, and videos from fans' top artists".
3. **Spotify Newsroom, "The Wait Is Over. Your Spotify 2021 Wrapped Is Here."** (Dec 1, 2021;
   https://newsroom.spotify.com/2021-12-01/the-wait-is-over-your-spotify-2021-wrapped-is-here/). Verbatim: "We worked with an aura
   expert to visualize your audio aura based on your top two music moods."; "share their Wrapped cards on social channels like
   Snapchat, Twitter, Instagram, and Facebook".
4. **Spotify Newsroom, "Learn More About the Audio Aura in Your Spotify 2021 Wrapped With Aura Reader Mystic Michaela"** (Dec 1, 2021;
   https://newsroom.spotify.com/2021-12-01/learn-more-about-the-audio-aura-in-your-spotify-2021-wrapped-with-aura-reader-mystic-michaela/).
   Verbatim: "we assigned a weight percentage to the two audio 'moods' that best represent your listening"; "assigning a color to
   each of six mood descriptor categories"; "the final product is a swirling gradient of color". The six hues: purple, green, pink,
   orange, yellow, blue.
5. **Spotify Engineering, "The Audio Aura Story: Mystical to Mathematical"** (Zela Taino, Dec 17, 2021;
   https://engineering.atspotify.com/2021/12/the-audio-aura-story-mystical-to-mathematical). Verbatim: "a colorful energy made up of
   two colors"; "we assigned six core colors to the six mood descriptor categories".
6. **Spotify Newsroom, "2026 Wrapped Explained: How Your Listening Shapes Your Stories"** (Dec 2, 2026;
   https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/). Verbatim: "your top artists first appear on
   shareable trading cards"; "On each card, you'll see when you first streamed that artist"; "We build each data story from your
   listening in different ways."; "Your Wrapped is based on your listening from January 1 through November 15, 2026."

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Who posts raw data? Spotify Wrapped turns it into cards." | Hook question = **rhetorical framing**; "turns it into cards" **documented** (stories with a shareable card each; "share their Wrapped cards") | 1, 3 |
| L2 | "In 2019, Wrapped moved into the app as stories." | **Documented** ("the first Wrapped experience to exist in-app"; "web-only to in-app"; "a stories container"; "We built Wrapped directly into the Spotify app") | 1, 2 |
| L3 | "Each story got its own shareable card." | **Documented** ("the personalized, shareable card for each story and user") | 1 |
| L4 | "Spotify pre-made about 535 million images." | **Documented** ("pre-generate some images … around 535 million images"). Said as "images", not share cards: the page does not say which images they were | 1 |
| L5 | "In 2021, your top two moods became a color aura." | **Documented** ("visualize your audio aura based on your top two music moods"; "two colors"; "a swirling gradient of color") | 3, 4, 5 |
| L6 | "And this year, top artists come as trading cards." | **Documented** for 2026 ("your top artists first appear on shareable trading cards"); "this year" = 2026 (posted Dec 2, 2026; the video is dated Dec 5, 2026) | 6 |
| L7 | "Don't send customers a report. Give each fact its own card." | **Practical advice** drawn from the case — not a measured result | — |
| — | sheet, cards, phone, story bar, towers, mood orbs, aura, trading cards, report, badges, chips | **Illustration** | Original props in the app palette. The card faces are generic icons (record, ranked dots, ring, genre bars, globe). The six orbs and the two-colour aura use app-palette tints (amber + mint), not Spotify's six aura colours. The trading cards show a generic silhouette, not an artist. No Spotify logo, app screens, Wrapped artwork or real data |

**Not used:**
- **Any share count, reach or "went viral" claim.** None of the sources gives a share figure, so the video makes none.
- 240 million active users (2019), 227 million monthly active users (2023), 184 markets (2024): true per the sources but not needed;
  they would shift the episode toward scale.
- The 2015 "Year in Music" and the 2016 rename (history; not needed for this angle).
- The disputed attribution of the stories format to a former intern (secondary, disputed).
- Instagram / TikTok specifics, the 9:16 card size and any "summary card" (not on the primary pages read).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Rhotic vowels:** the general `ɜː → ɜɹ` override and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) are kept.
- **Joined words:** "thirty-five" and "twenty-one" were run together, so they are split (`θˈɜɹɾifˈaɪv → θˈɜɹɾi fˈaɪv`,
  `twˈɛntiwˌʌn → twˈɛnti wˈʌn`).
- **Numbers:** "2019", "535" and "2021" are written as digits in the captions and spoken through the `say` field ("twenty nineteen",
  "five hundred thirty-five", "twenty twenty-one").
- **Rewrites for timing and clarity (before any render):**
  - L4 lost "Before launch," and L3 became "Each story got its own shareable card." (L4 had run into L5);
  - L7 "Give each insight its own card" was heard as "inside its" → "Give each fact its own card" (now 11/11).
- **"Wrapped" homophone:** Whisper writes "Wrapped" as "wrap" (L1) and "Rapped" (L2). The audio is right; `WORD_TEXT_FIX` relabels the
  token so the caption shows "Wrapped".
- **ASR of the narration only (Whisper base.en, per line):**
  - L1 9/10 ("wrap"), L2 7/8 ("Rapped");
  - L3 7/7, L5 9/9, L6 9/9, L7 11/11;
  - L4 4/6 as spoken: "premade" for "pre-made" (one token), "535" correct;
  - L8 "Werbens" → "Warbins" (known).
- **Onset pins:** `WORD_FIX` pins onsets in L1–L7 from the voiced segments of the envelope.

## 6. Final script (= final transcript) — 69 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHO POSTS / RAW DATA?) | L1 | 0.15–3.60 | Who posts raw data? Spotify Wrapped turns it into cards. |
| Super hook | L2 | 4.18–7.29 | In 2019, Wrapped moved into the app as stories. |
| Build-up (one card per story) | L3 | 7.78–9.75 | Each story got its own shareable card. |
| Build-up (scale) | L4 | 10.48–14.25 | Spotify pre-made about 535 million images. |
| Proof (aura) | L5 | 14.88–18.47 | In 2021, your top two moods became a color aura. |
| Proof (trading cards) | L6 | 18.98–21.66 | And this year, top artists come as trading cards. |
| Payoff | L7 | 22.23–25.60 | Don't send customers a report. Give each fact its own card. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`) and compared side by side at 160 px
(`qa/thumbnail-phone-grid.png`):
- **A:** a frontal close-up of the standing data sheet, with the card half pulled out of its cut.
- **B (chosen):** a high three-quarter view of the data sheet lying flat; the card stands up behind its empty, dark cut.

A first pass of both put the light sheet behind the headline. Both were reframed so the headline sits on dark navy (the sheet's top
edge below y ≈ 740 in A; B's sheet lies flat below the card).

Why B won:
- One focal point: the teal card stands alone against dark navy. In A it competes with the busy rows of the sheet behind it.
- Immediate tension: the card has visibly come out of the data; the empty cut in front of it says where it came from.
- Spare text: the 4-word hook reads at 160 px in both, with nothing behind it in B.

The hook "WHO POSTS / RAW DATA?" is true as a question (nobody shares a spreadsheet), and the opening shot answers it: the sheet stands
up, the card glows on "Spotify Wrapped", and on "turns it into cards" four more cards are dealt out of the sheet into a fan.

**Camera grammar (new): "the card table".**
- the card standing behind its cut in the flat sheet;
- pull back as the sheet stands up and deals a fan of cards;
- a phone rises; the cards fly into the app; close on the phone for the story bar;
- pull back as each story pops out as its own card (2 × 2);
- crane up over towers of pre-made cards;
- close on one card: mood orbs, the top two merge into an aura;
- the card flips into a trading card and two more fan out;
- close on a report that splits into cards;
- CTA.

**Meaningful motion:**
- the card glows on "Spotify Wrapped"; the deal completes on "cards";
- the 2019 chip on "2019"; the fan flies into the phone on "moved into the app"; the segmented story bar on "stories";
- each card pops out of the phone on "story", "its", "shareable" and "card"; share badges pulse on "shareable";
- towers rise from "pre-made" to "million" while mini cards stream into them;
- six orbs on "your top"; two grow on "two moods" and fly in on "became"; the face blooms into a two-colour aura on "color aura";
- the 2026 chip on "this year"; the flip on "top artists"; two more trading cards on "trading cards", then a holo sheen;
- the report slides in as the trading cards clear and slams down on "report"; its pages peel off one by one on "Give each fact its
  own card" and become cards with share badges.

**Sparse type.** At most one big label at a time, at y 630: 1 STORY, 1 CARD · 535 MILLION · TOP 2 MOODS · 1 FACT, 1 CARD. Everything
else is wordless shapes, apart from the 2019 / 2021 / 2026 chips.

**Captions.** English, in the upper band y 280–460, with 10 groups.

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe:
- one held chord per scene;
- event-tied piano notes;
- foley for the deal, chips, pops, towers, orbs, bloom, flip, sheen, report thud and page peels;
- -15 LUFS.

**Brand.** Dark navy, the app palette, and the unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | the card standing behind its cut in the flat data sheet; headline WHO POSTS / RAW DATA? |
| 0.42–4.0 | pull back | the sheet stands up behind the card (0.42–1.4); glow on "Spotify Wrapped" (1.55); four cards dealt into a fan (2.5–3.12); the sheet sinks (3.35–4.0) |
| 4.0–7.9 | the phone | the phone rises (4.05–4.6); 2019 chip (4.36); the fan flies into the app (5.6–6.5); close on the phone; the story bar (6.8) |
| 7.9–10.4 | 2 × 2 | four stories pop out as cards (7.9, 8.38, 8.63, 9.33); share badges (8.63); 1 STORY, 1 CARD |
| 10.4–14.6 | crane up | towers of pre-made cards rise (11.15–13.4); mini cards stream in (11.2–14.05); 535 MILLION; towers out (14.25) |
| 14.6–19.7 | close on one card | the aura card rises (14.55); 2021 chip (15.08); six orbs (16.25); two grow (16.72); merge (17.25); aura blooms (17.68–18.25); TOP 2 MOODS |
| 19.7–21.9 | three-quarter | 2026 chip (19.15); flip into a trading card (19.75–20.25); two more fan out (20.85); sheen (21.2) |
| 21.9–26.2 | payoff | trading cards clear (21.95); the report slides in and slams down on "report" (23.3); pages peel into cards (24.15–24.88); badges (25.19); 1 FACT, 1 CARD |
| 26.2–30 | CTA | the stage sinks; logo tile (26.33–26.69); wordmark (27.55) + tagline |

## 9. QA (final export = render 2; details in `production/30s/2026-12-05-english-32/QA.md`)
- **File:** `werbens-30s-english32-01.mp4`, sha256 `1694669f1c3c5edd45ffb583e6805b04df69591c137566b1adf6b44f63b60c64`, 6,796,328 bytes.
- **Streams:** 30.000 s (format / video / audio); 900 decoded frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo.
- **Decode:** full decode with `-xerror` gave 0 errors.
- **Audio:** −15.0 LUFS, true peak −2.0 dBFS, LRA 2.4 LU; 0 NaN/Inf in the float mix and stems.
- **ASR of the final mix:**
  - L3, L5, L6 and L7 word for word;
  - L1 / L2 "wrap" / "Rapped" for "Wrapped" in the per-line pass (homophones; the full-mix pass writes "wrapped" both times);
  - L4 as spoken ("premade" for "pre-made"; "535 million images" exact);
  - L8 "Werbens" → "Warbins"/"Wurbins" (the known limit).
- **DOM, all 900 frames:** 0 issues.
  - caption pill y 293–447, lines y 309–429;
  - headline in 13 frames, y 330–652;
  - labels y 574–1456;
  - no label under the caption, no overlaps.
- **Thumbnail:** frame 0 + logo row (sha256 85f3cfcf…). It was re-rendered at the start of render 2 and is byte-identical;
  `qa/thumbnail-phone-grid.png`.
- **Frame review:** transition sheet, contact sheet and dense cut sheets (`qa/cuts.png`: 0.40–1.20, 6.50–7.90, 14.20–15.00 s;
  `qa/cuts-b.png`: 19.60–20.40, 22.00–23.00, 25.80–26.80 s). No empty frames, and no prop behind the caption pill: the sheet's
  swing-up peaks at y 537 (pill bottom 447).
- **Renders:**
  - 1: the full render, superseded after the frame review (a nearly empty frame at 22.4 s between the trading cards and the report);
  - 2: delivered (the report starts its slide as the trading cards begin to clear).
- **Not performed:** no human listening, no real-time viewing, no phone/platform test.
- **Earlier outputs:** all 34 earlier Werbens MP4s match their committed blobs.

## 10. Progress / provenance log (this round)
- Sources were read on 2026-12-05 through fetch agents with verbatim quotes (Spotify Engineering ×2, Spotify Newsroom ×4).
- Brand re-check `appweb-dl-1205` identical to 2026-12-04.
- Narration synthesised (8 lines), re-timed and partly rewritten (§5).
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`.
- Two frame-0 candidates were rendered, reframed after the first look (the light sheet sat behind the headline in both) and compared
  at 160 px; B was chosen.
- Stills passes were reviewed and these fixes made:
  - the sheet's swing-up kept below the caption band (camera key at 1.3 s);
  - the fan raised above the phone; a phone close-up for the story bar;
  - a tighter aura-card shot with a brighter pre-bloom face (mint border, teal gradient);
  - a smaller, weaker aura glow (it washed out the frame at 18.2 s);
  - a report close-up, and the report now slides in at hover height before it slams down (22.4–23.0 s was empty);
  - a mid-line `//` comment that swallowed a statement was caught by the grep check before the render;
  - the flat sheet sliced the glow sprite in candidate B (depth test off while the sheet is flat).
- DOM QA every 3rd frame: 0 issues.
- Full render 1 (EXIT 0) → mux → `bash qa.sh` → frame review: a nearly empty frame at 22.4 s; the report's slide-in now starts at
  21.95 s (`hov` ramp from `T.tradeOut[0]`, entering from x +0.55).
- Full render 2 (402.2 s, EXIT 0) → mux (`-c:v copy`, AAC 192k, `-t 30`, faststart) → thumbnail PNG/JPG (byte-identical re-render) →
  `bash qa.sh` (30.000 s, 900 frames, 0 decode errors, −15.0 LUFS) → `node src/qa_dom.mjs 1` (900 frames, 0 issues) →
  `node src/asr_mix.mjs` (§9) → dense cut sheets.
- context/11 row 34 and a pronunciation entry; context/17 re-check entry; QA.md written; this file copied to the project as
  `english32-30s-01.md`; context/05 set to DELIVERED.
