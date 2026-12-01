# 42 — Production 30s english27-01 (English): "Same movie, two phones, two different posters. How come?"

Batch 2026-11-30-english-27 ("NEXT EPISODE — English batch 27", authorized 30 November). Batch26 (rendered, not yet encoded at
the start) was finished and pushed first as its own commit (d0bd2be), as the brief required. No batch27 folder existed before.
Workspace `production/30s/2026-11-30-english-27/` · deliverables `ideaverse-30s-english27-01.mp4` +
`ideaverse-30s-english27-01-thumbnail.png`. Free disk checked first (≈9.9 GB). Style: accepted pilot-01 DOCKET identity
(colours, DOCKET, caption pill, labels, voice, music engine, CTA card) with new choreography: two big phones on stands.
LIVE feedback applied: CTA exactly "Download the Ideaverse app."; icon re-checked (unchanged); a surprising everyday AI
mechanism with Netflix's own measured finding and a concrete habit — not an AI-usage tip.

## Topic check (all records read: context/09, 12–41; batch26 actually used autocorrect, context/41)
- Proposed: "Why a voice note sounds clear even when the room is noisy" (speech enhancement; what the model removes and what it
  can mistakenly erase).
- Already covered: **english13-01** (context/28, AI hearing aids: "slice sound into tiny bits of pitch and time, and keep the bits
  that look like speech"; "Clatter fades. Voices stay."; the limit: a second voice is speech too) — same mechanism and same
  failure mode → replaced with a substantially different question.
- Chosen (same fixed genre): **Netflix artwork personalization** — why two people see different posters for the same film (images
  picked from viewing habits; contextual bandits learn from plays); proof from Netflix's own research; payoff: read the
  description. No earlier record covers recommendations or artwork.

## Script (English, 68 words incl. CTA) — placements from ASR word timings
| id | start (s) | beat | line |
|---|---|---|---|
| s1 | 0.20 | hook | Same movie, two phones, two different posters. How come? |
| s2 | 4.00 | mechanism | Netflix picks the image it shows you from your viewing habits. |
| s3 | 7.60 | example | Comedy fans may see its funniest scene. Romance fans may see the couple. |
| s4 | 12.60 | mechanism | It keeps learning which picture gets people to press play. |
| s5 | 16.00 | measured proof | Netflix found artwork was the biggest influence on what members chose to watch. |
| s6 | 21.30 | payoff | So the poster is a pitch. Read the description before you press play. |
| s7 | 27.20 | CTA | Download the Ideaverse app. |
All lines transcribed by base.en and small.en (punctuation and hyphen artefacts aside). Rejected: "…posters. Why?" (heard "Bye"),
"…a romantic comedy's funniest scene" (base.en: "comedies"); first draft ran ≈27 s of speech and was tightened.

## Facts → sources (accessed 2026-11-30)
| claim | type | source |
|---|---|---|
| Netflix picks the image it shows you from your viewing habits | documented (Netflix engineering) | QCon San Francisco 2018, "Artwork Personalization @Netflix", talk page + InfoQ interview with Justin Basilico (Netflix ML & recommendations), https://qconsf.com/sf2018/node/110208.html — "We also work on algorithms to personalize the imagery that we display for each title"; "we select the imagery based on the person's viewing habits." (Netflix Tech Blog "Artwork Personalization at Netflix" was Cloudflare-blocked from this session; not cited directly.) |
| comedy fans may see its funniest scene; romance fans may see the couple | documented example | Same interview — "if we take a romantic comedy, maybe you've watched a lot of comedies so we show you a funny image from that movie. If another person watches more romances we may use an image of a couple from the movie on a date." |
| it keeps learning which picture gets people to press play | documented (method) | Same — the talk teaches "bandits and contextual bandits"; "Bandits add new technical challenges by having to close a feedback loop … putting something out there and then needing to pull the data back. Once it comes back, you then update your models and put them out again. It's a continuous loop of improvement." ("press play" = the engagement the system learns from; Netflix 2016: better images "increased overall streaming hours and engagement".) |
| Netflix found artwork was the biggest influence on what members chose to watch (82% of browsing focus) | measured (Netflix consumer research, early 2014; published 03 May 2016) | Netflix, "The Power of a Picture" (N. Nelson), https://about.netflix.com/en/news/the-power-of-a-picture — "In early 2014, we conducted some consumer research studies that indicated artwork was not only the biggest influencer to a member's decision to watch content, but it also constituted over 82% of their focus while browsing Netflix." |
| the poster is a pitch; read the description before you press play | advice following from the sources | The artwork is chosen to make a title appealing to you (Netflix: "How do we convince you that a title is worth watching?" — QCon abstract); the description states what the title is. |
| Ideaverse | — | Name + current Play icon only. No claim of any Ideaverse recommendation feature. |
Noted, not narrated: Netflix Help (https://help.netflix.com/en/node/100639) documents personalized rows, titles and order; 1.8 s
average per title (2014 research). Illustrative (not measured): the film "Harbor Lights", all posters, histories, plays bars, the
title page and description (EXAMPLE; invented, generic UI).

## Storyboard (cues.js)
1. 0–3.85 hook: two phones on stands, each "You watched" history (hearts vs laughs) and a different poster for the same invented
   film; SAME FILM, / TWO POSTERS? (frame 0).
2. 3.85–7.45 four candidate posters fan out; each history lights and links to its pick (PICKED FOR YOU).
3. 7.45–12.4 the comedy fan's phone: the funny poster lands (COMEDY FAN); pan: the couple lands (ROMANCE FAN).
4. 12.4–15.75 card: plays from each picture, the leader ✓, a loop arrow, "illustrative" (LEARNS FROM PLAYS).
5. 15.75–20.95 card: #1 INFLUENCE · 82% of browsing focus on the artwork · source line (ARTWORK SELLS IT).
6. 20.95–26.85 DOCKET's phone: poster → tap → title, "Romantic comedy", description (THE POSTER IS A PITCH → READ THE DESCRIPTION).
7. 26.85–30 CTA "Download the / [icon] Ideaverse app."
Thumbnail: the hook scene + "WHY THIS / POSTER?".

## QA / status — DELIVERED 2026-12-01
- Output: production/30s/2026-11-30-english-27/ideaverse-30s-english27-01.mp4 · sha256 14290f63…fdffc, plus
  ideaverse-30s-english27-01-thumbnail.png ("WHY THIS / POSTER?"). QA.md in that folder.
- 30.000 s, 900 frames, H.264 High yuv420p 1080x1920 30 fps, AAC-LC 48 kHz stereo; full decode clean; −15.0 LUFS / −1.6 dBTP.
- English ASR on the final MP4: all seven lines MATCH, no word outside its caption; caption band SPEC PASS; text-free above the band.
- Frames: re-rendered in full (≈7 min) after a container replacement, + re-renders 115–181, 392–409, 472–510; score re-mixed.
- Limitation: ASR-only listening check (no by-ear listen possible here).
