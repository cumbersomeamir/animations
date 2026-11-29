# 42 — English-26 (batch26, 2026-11-29) 30 s #01: "WHY GIVE IT AWAY?" (the Michelin Guide: a reason to drive, and tyres wear out)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-11-29-english-26`.

Pre-edit checks:
- No batch 26 existed: no `2026-11-29-english-26` folder, no context/42, no batch-26 paths on origin.
- Batch 25 (english-25, Share a Coke) was unfinished when this brief arrived (render 1 done and QA-passed; a camera retime
  queued). Per the brief its assets were preserved: render-1 MP4 + QA copied to the scratchpad, the fix and thumbnail committed
  and pushed (c6d8d98, 4a05b8a), and its render 2 run in the background (separate project folder, nothing overwritten).
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–27) and the current app notes (context/17, 27) were read.
- Disk checked early: 9.8 GB free; renders stream frames to ffmpeg (no frame dumps), build outputs stay in each project's build/.

Output:
- Video: `videos/werbens/production/30s/2026-11-29-english-26/werbens-30s-english26-01.mp4`.
- Thumbnail: `werbens-30s-english26-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**.

## 1. Brief (batch26, authorised 29 November 2026)
- Topic: **How the Michelin Guide gave motorists a reason to drive more.** Use primary Michelin history. Show the path from useful
  travel tips to journeys and tyre demand without inventing campaign results. Current app.werbens.com branding.
- Strong truthful first frame, one question and a tangible mechanism, purposeful animation with depth, minimal large text,
  upper safe-zone captions, clear English voice, licensed/original music; hook 0–3 s, proof to 21 s, payoff by 27 s, short CTA.
- Live feedback (standing): "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept
Searched `context/` for Michelin, guidebook, content marketing, travel guide, tyre/tire, usage occasion, "reason to use".
Nothing covers a brand creating demand for its product's *use* through useful content. (The only tyre mention is the batch-02
reconstruction note that excluded an old ad's tyre figures.) Distinct from the latest episodes:
- #27 (english-25) Share a Coke — purchase at the shelf (search + gift); here, demand created by more *use* (miles), months
  away from the shop.
- #26 (english-24) IKEA showroom — contextual display in store; here, a free publication outside any store.
- #25 (english-23) Spotify Wrapped — shareable identity content; here, practical utility content for a complementary activity.

## 3. Brand re-check (facts; 2026-11-29, batch26)
Live `https://app.werbens.com/` (HTTP 200 → `/app`, scratchpad `appweb-dl-1129`): top-40 computed colour list identical to the
batch-25 check; wordmark Space Grotesk 700, 30.4 px, 135° #7FE7DC→#316879; logo sha256 816c1761… unchanged.

## 4. Facts used (verified 2026-11-29 from Michelin-owned pages) — tagged
1. **Michelin UK newsroom, "The MICHELIN Guide: Restaurant Guide of Records"**
   (https://news.michelin.co.uk/articles/the-michelin-guide-restaurant-guide-of-records): "In 1900, André and Édouard Michelin came
   up with the idea of publishing a small handbook"; "Driving was adventurous, there were no road signs and the roads were in poor
   condition."; the guide offered "addresses of fuel depots, garages, restaurants and accommodation"; the brothers "wanted to make
   driving an experience in all its facets beyond the core business of tyres"; "Since 1926, the MICHELIN Guide has been awarding
   stars for excellent cuisine."; "3 stars: Exceptional cuisine – worth a special journey!"
2. **Michelin UK, "Explore 120 Years of Excellence with the MICHELIN Guide"**
   (https://www.michelin.co.uk/blog/articles/history-of-the-michelin-guide): "It was created in 1900 by André and Édouard
   Michelin"; "its mission was to make travel easier in France by providing useful information"; "Originally designed as a
   practical guide for motorists and distributed free of charge"; "In 1920, the MICHELIN Guide became a paid publication".
3. **Michelin UK newsroom, "The Michelin Story: The power to reinvent yourself again and again"** (2020-07-01): "1900 sees the
   publication of the first MICHELIN Guide"; "the first Michelin Guide is free for motorists".
4. **Michelin group, "The MICHELIN Guide: Explore with passion"** (michelin.com magazine): "Established by the Michelin brothers in
   1900"; it "quickly made a name for itself among motorists looking for practical information".

Not verified (pages blocked to automated access: guide.michelin.com returned HTTP 202/403; archives.michelin.co.uk not
reachable) and therefore **not used**: the "35,000 copies" print run, "fewer than 3,000 cars / 2,800 registered cars", the
explicit stated aim "to boost tyre sales", the 1920 workbench anecdote and its price. No campaign results exist in the sources
read; none are claimed.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "Why did a tyre company give away a guidebook?" | **Question** (documented: Michelin made tyres; first guide free) | 1, 2, 3 |
| L2 | "In 1900, the Michelin brothers made one free for motorists." | **Documented** | 1, 2, 3 |
| L3 | "Roads were rough and unsigned, so it listed fuel, garages, food and beds." | **Documented** (no road signs, poor roads; fuel depots, garages, restaurants, accommodation) | 1 |
| L4 | "Easier trips mean more trips." | **Interpretation** (the guide's mission "to make travel easier"; no measured effect claimed) | 2 |
| L5 | "And for tyre makers, more miles mean more tyres wearing out." | **Interpretation / plain logic** (not stated as Michelin's measured result; no figures) | — |
| L6 | "Later, stars marked restaurants worth a special journey." | **Documented** (stars since 1926; three stars "worth a special journey") | 1 |
| L7 | "Don't just sell the product. Give people a reason to use it." | **Practical advice** | — |
| — | guidebook, fold-out map, road, signposts, toy car, tyre and tread, star | **Illustration** | Original props in Werbens colours; no Michelin logo, Bibendum, red cover or guide typography; the year "1900" is the only date shown. |

## 5. English voice + checks
- Voice: the established Meshline/Recall narrator — Kokoro-82M v1.0 (q8), af_bella 0.7 + am_puck 0.3, speed 0.98, en-us, newly
  synthesised. New override: "Michelin" mˈɪtʃɪlˌɪn → **mˈɪʃəlɪn** (MISH-uh-lin). "1900" is read "nineteen hundred".
  Pauses between lines 0.46–0.51 s (1.49 s before the CTA).
- Whisper base.en per line (clean narration): L1 8/9 · L2 9/9 · L3 13/13 · L4 5/5 · L5 9/11 · L6 8/8 · L7 12/12 · L8 6/7.
  The misses are spellings: "tyre(s)" written "tire(s)" (US spelling, same length, captions use the script words) and "Werbens"
  → "Warbins" (known). "for a tyre maker" lost its weak "a" in ASR, so the line was rephrased "for tyre makers".
- Caption timing: Whisper word times plus `WORD_FIX` pins (L2 "1900", L3 "food and beds", L6 "stars") from the voiced
  segments of the narration envelope.

## 6. Final script (= final transcript) — 75 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHY GIVE / IT AWAY?) | L1 | 0.15–2.40 | Why did a tyre company give away a guidebook? |
| Super hook | L2 | 2.93–7.03 | In 1900, the Michelin brothers made one free for motorists. |
| Build-up | L3 | 7.53–12.09 | Roads were rough and unsigned, so it listed fuel, garages, food and beds. |
| Proof (trips) | L4 | 12.58–14.08 | Easier trips mean more trips. |
| Proof (tyres) | L5 | 14.58–18.08 | And for tyre makers, more miles mean more tyres wearing out. |
| Proof (stars) | L6 | 18.63–21.69 | Later, stars marked restaurants worth a special journey. |
| Payoff | L7 | 22.23–25.51 | Don't just sell the product. Give people a reason to use it. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
- **Frame 0 = thumbnail (strong, truthful):** a small closed guidebook (teal cover, "1900", car glyph) beside a big tyre on its
  plinth on a dark map table; headline "WHY GIVE / IT AWAY?" (Space Grotesk 700; second line in the hero gradient) in the dark
  space above. The question pairs the two objects; no intro, no fade.
- **Original, clearly illustrative props:** no Michelin logo, Bibendum, red cover or guide typography; the only date is "1900"
  and the only word in the set is FREE on a tag; no sales or driving figures.
- **One tangible mechanism, step by step:** free guide (FREE tag, cover opens) → a fold-out map unfolds from it → a road draws
  itself and blank signposts flip to fuel, garage, food and bed icons as the car passes ("it listed fuel, garages, food and
  beds") → top-down, more cars lap the loop and the trail brightens (MORE TRIPS) → tread macro: the tyre spins, the tread wears
  to nubs, the worn tyre rolls away and a new one drops in (TYRES WEAR OUT) → a star pops over a far restaurant and the road
  extends off the map to it (WORTH A TRIP) → payoff: the tyre alone in a spotlight ("Don't just sell the product"), then the guide,
  map, road, cars and star light up around it (SELL A REASON).
- **Honest causality:** the narration states the logic ("more miles mean more tyres wearing out") as interpretation; the stated
  aim "to boost tyre sales" and figures (35,000 copies, cars in France) were not verifiable here and are not used (§4).
- **Choreography varied, identity kept:** map-table macro — 3/4 hero, close on the cover, pull back as the map unfolds, low 3/4
  along the road, top-down laps, a 3/4 tread macro, an overview to the far star, a payoff push and pull-back. Same studio, palette,
  captions, labels (dark halo kept from english-25), logo tile and lockup.
- **Caption band (context/27 §6):** pill y 293–447, ink y 309–429; labels at y ≈ 630 inside x 129–871 (two labels shortened after
  the DOM check: "MILES WEAR TYRES" → "TYRES WEAR OUT", "A SPECIAL JOURNEY" → "WORTH A TRIP").
- **Reusable lessons:**
  1. Lay a "map" set out in depth (away from the camera), not across: a portrait frame then shows the whole route.
  2. Custom ribbon geometry: check the triangle winding or use `side: DoubleSide`, or the road silently disappears.
  3. Tread wear reads only from above at 3/4 with tall blocks (0.02) that shrink to nubs; face-on, it is invisible.
  4. Wide glyphs (W) make 15–16-character labels exceed x 900 at 96 px — keep labels ≤ 13–14 characters.

## 8. Storyboard (as built; `src/timeline.js`)
| Section | Time | Camera | Action | Sound |
|---|---|---|---|---|
| Frame 0 + hook | 0–2.9 s | 3/4 on guide + tyre | headline; the tyre nudges on "tyre company" (0.75 s), the guide hops on "guidebook" (1.91 s) | thud, card |
| Super hook | 2.9–7.5 s | close on the cover, pull back over the open guide (6.15–6.9 s), rise over the map (7.6 s) | "1900" glows on "1900" (3.03 s); FREE tag pops on "free" (5.96 s); cover opens (6.3 s); a small folded map lifts out of the guide, flips open in three panels and grows to full size (6.75–7.75 s); the car appears (7.45 s) | glow, tag, flap, card flicks, pop |
| Build-up | 7.5–12.4 s | low 3/4 over the map | the road draws itself and blank posts rise on "Roads were rough and unsigned"; the car laps and the posts flip to fuel / garage / food / bed on their words (10.05–11.5 s) | zip, clacks, roll, flips |
| Proof (trips) | 12.4–14.6 s | top-down | the car laps faster; two more cars join; the trail brightens (MORE TRIPS) | whoosh, pops, tag |
| Proof (tyres) | 14.6–18.5 s | 3/4 tread macro | the tyre spins; the tread wears on "more miles … wearing out" (16.0–17.75 s); the worn tyre rolls out to the right while a new one drops in from above and lands with a squash (17.75–18.2 s) (TYRES WEAR OUT) | roll, tag, toss, thud |
| Proof (stars) | 18.5–21.9 s | overview to the far star | a star pops over a far restaurant on "stars" (19.28 s); the road extends off the map and a car drives it on "special journey" (WORTH A TRIP) | chime, zip, tag |
| Payoff | 21.9–26.25 s | on the tyre, then pull back | the scene dims to the tyre alone on "Don't just sell the product"; on "Give people a reason" everything lights back around it (SELL A REASON) | sink, shimmer, tag |
| CTA | 25.6–30 s | pull back | stage sinks 26.25 s; logo tile pops up 26.38–26.74 s; wordmark 27.55 s | slide, tile thud, closing chord |

## 9. QA (final export) — details and evidence in the output folder's `QA.md` and `qa/`
**Output:** `production/30s/2026-11-29-english-26/werbens-30s-english26-01.mp4`, sha256 `c5276aef…7fae2`, 10,953,317 bytes
(render 2). Thumbnail `…-thumbnail.png` (sha256 `f8e27bae…`) and `.jpg` (sha256 `57be36d7…`).
- **Streams:** 30.000000 s format/video/audio; 900 frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo; 0 decode errors;
  render log clean.
- **Audio:** −15.0 LUFS, peak −1.9 dBFS, LRA 2.3 LU, flat factor 0; stems voice −21.0, music −31.7, foley −35.5 LUFS; float mix
  and stems 0 NaN/Inf.
- **ASR (Whisper base.en, final mix):** matches the script except the US spelling "tire(s)" for "tyre(s)" and "Werbens" (heard
  "Warbins"). ASR only, no human listen.
- **DOM, every frame (900):** pill x 101–899 / y 293–447; headline 13 frames y 330–652; labels x 129–871 / y 574–1456; 0 issues.
  Caption groups 11, shortest 1.34 s.
- **Visual review:** every move and the ending in the final MP4 (`qa/cuts.png`, `qa/cuts-b.png`).
- **Render 1 rejected after review:**
  - The full-size folded map popped over the close camera (flat grid, 6.55–6.8 s). Fixed: the map starts small inside the guide
    and grows as it unfolds, and a camera key frames both.
  - The tyre swap left an empty plinth with the new tyre cut at the frame top (17.8–18.35 s). Fixed: drop-in during the roll-out,
    landing 18.2 s.
  - Fix commit 6c97c60. Render 2 delivered.
- **Earlier outputs:** 28 earlier MP4s unchanged. **Not performed:** human listening, real-time viewing, on-device test.

## 10. Progress / provenance log (this round)
1. Batch-26 duplicate check (none); batch 25 preserved (see pre-edit checks); re-read CLAUDE.md, 05-progress, topic records,
   app notes; disk checked.
2. Topic check → not covered; kept (§2).
3. Sources: Michelin-owned pages via fetch agents (verbatim quotes); guide.michelin.com tried via fetch agent, headless
   Chromium and curl (blocked) — unverifiable items excluded (§4).
4. app.werbens.com re-inspection (`appweb-dl-1129`).
5. Project created from the english-25 skeleton; `node_modules` symlinked (gitignored).
6. `node src/tts.mjs` (3 passes: Michelin pronunciation + re-time; "for tyre makers") → `node src/words.mjs` →
   `node src/words_fix.mjs`.
7. Timeline + audio (0 NaN/Inf); scene: guide with opening cover and FREE tag, fold-out map, road ribbon (double-sided after
   back-face culling hid it), signposts, cars and trail, star and extension, tyre with wearing tread, spare. Stills passes: set
   re-laid in depth for portrait, labels shortened to fit x 100–900 (TYRES WEAR OUT, WORTH A TRIP), F0 adjusted so the tyre is
   not cropped. Thumbnail; `qa_dom.mjs 3` = 0 issues; checkpoint ec1e202.
8. Render 1 (1749 s): all automated checks passed; frame review rejected 6.55–6.8 s and 17.8–18.35 s (§9). Outputs copied to the
   scratchpad (`english26-render1-superseded`) and moved out of the project folder; not committed.
9. Fixes (map grows out of the guide, CU camera key, continuous tyre swap, label end 18.15 s, car pop 7.45 s) checked with stills
   passes `build/fix2`–`build/fix4`; committed 6c97c60.
10. Render 2 (1298.5 s) → mux → `qa.sh` → `qa_dom.mjs 1` → `asr_mix.mjs`; frame review clean; QA.md written; 28 earlier MP4s
    re-hashed against their git blobs (unchanged); delivered.
