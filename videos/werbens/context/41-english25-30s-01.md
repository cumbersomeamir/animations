# 41 — English-25 (batch25, 2026-11-27) 30 s #01: "FIND YOUR NAME?" (Share a Coke: the cooler became a search, a friend's name a gift)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-11-27-english-25`.

Pre-edit checks:
- Batch 25 did not exist and was not in progress: no `2026-11-27-english-25` folder, no context/41, no batch-25 commits on
  origin; local 3f0d1c6 == origin, clean tree, no render or QA jobs running (the worker restart left nothing half-done).
- Batch 24 (english-24, IKEA showroom) was finished, pushed and attached. Not repeated.
- CLAUDE.md and `05-progress.md` were re-read; ALL topic records read from `context/11` (episode log rows 01–26).
- This brief is submitted once as the next episode; nothing is published to social media; no Blender or paid APIs.

Output:
- Video: `videos/werbens/production/30s/2026-11-27-english-25/werbens-30s-english25-01.mp4`.
- Thumbnail: `werbens-30s-english25-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**.

Rules and references: **`context/27`** incl. §5 (first frame) and §6 (caption band y 280–460) · style `context/11` "Satisfying
Product Theatre" on the live app.werbens.com dark-navy theme · voice context/11 + context/16 · brand `context/17` (re-checked
today) · copy in the output folder: `english25-30s-01.md`.

## 1. Brief (batch25, authorised 27 November 2026; latest live feedback retained)
- Topic: **How Share a Coke turned the bottle into a search game.** Verify campaign details, show the purchasing mechanism, use
  current app.werbens.com branding. Strong first frame, one concrete mechanism with purposeful motion, spare readable safe-zone
  text, app-relevant CTA. Verify claims from primary sources.
- Live feedback (standing): "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not covered; topic kept (scoped to the shelf mechanism)
Searched `context/` for Share a Coke, Coca-Cola/Coke, personalis(z)ation, names on packs, collect, hunt, search game.
- No episode covers Share a Coke, names on packs or a shelf search. Coke appears only in #14 (english-12) as the McClure (2004)
  brand-knowledge taste study — a different mechanism (brand expectations), not packaging personalisation.
- Nearest: **#25 (english-23) Spotify Wrapped** — personalised content shared online (self-presentation → distribution). To stay
  distinct, this episode keeps to the **purchase mechanism at the shelf**: a limited set of names turns the cooler into a
  search (find yours), and a friend's name turns a find into a gift purchase. No social posting, hashtags or reach.
- vs batch24 (english-24 IKEA showroom): different core question (why search the cooler? vs why walk through rooms first?),
  setting (a tall cooler of named bottles vs a miniature store path) and mechanism (self-relevance + gifting at the shelf vs
  contextual display / mental simulation).

## 3. Brand re-check (facts; 2026-11-27, batch25)
Live `https://app.werbens.com/` (HTTP 200 → `/app`, scratchpad `appweb-dl-1127`): top-40 computed colour list identical to the
batch-24 check; wordmark Space Grotesk 700, 30.4 px, 135° #7FE7DC→#316879; logo
`https://app.werbens.com/app/werbens-logo.svg` sha256 816c1761… unchanged (= `assets/brand/app-werbens-logo.svg`).

## 4. Facts used (verified 2026-11-27 from primary sources) — tagged
1. **The Coca-Cola Company, "How a Groundbreaking Campaign Got Its Start 'Down Under'"** (page dated 2014-09-25;
   https://www.coca-colacompany.com/about-us/history/how-a-campaign-got-its-start-down-under): the campaign swapped "Coke
   branding on bottles and cans with the 150 most popular monikers in Australia"; "We started with 150."; "people were buying
   Cokes to show people they cared for that they missed them"; "we purposefully made the invitation more about giving a Coke to
   someone else rather than keeping it to yourself."
2. **The Coca-Cola Company, "Coca-Cola Celebrates a Summer of Sharing"** (press release, 2014-06-10, investors.coca-colacompany.com
   PDF): US 20-ounce bottles swap logos "for 250 of the nation's most popular names among teens and Millennials"; the company
   is "inviting people to find their name and the names of family, friends, colleagues, or even the names of people they want
   to know better"; website visitors "can find out which names are available in-stores"; "For those unable to find specific
   names on store shelves", a tour let people customise a mini can "for themselves and a second can for someone special".
3. **The Coca-Cola Company, "'Share a Coke' Returns with 1,000 Reasons to Enjoy a Coke This Summer"** (press release,
   2015-04-14): 1,000 names, "quadrupling the number of names featured in 2014"; "For those who aren't able to find their
   names – or enough of a particular name – on store shelves" (online customisation).
4. **The Coca-Cola Company, "Iconic 'Share a Coke' is Back for a New Generation"** (2025-03-26): "In 2011, Coca‑Cola
   Australia launched what became an iconic marketing campaign … swapping out the logo with popular first names";
   "consumers will begin finding Coca‑Cola cans or bottles with names on store shelves"; rollout to 120+ countries.
   Launch-year note: sources differ (2011 in 1 and 4; "summer of 2011-12" in 3; 2012 in 2) — the narration gives no year.
5. **Shapiro, K. L., Caldwell, J., & Sorensen, R. E. (1997).** Personal names and the attentional blink: A visual "cocktail
   party" effect. *Journal of Experimental Psychology: Human Perception and Performance*, 23(2), 504–514.
   https://doi.org/10.1037/0096-1523.23.2.504 — abstract (OpenAlex): "individuals do not experience an AB for their own names
   but do for either other names or nouns."

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 | "Why did people search the cooler for one bottle?" | **Question** (the documented invitation to "find their name") | 2, 3, 4 |
| L2 | "Share a Coke swapped the logo for popular first names." | **Documented** | 1, 2, 4 |
| L3 | "It started in Australia, with 150 names." | **Documented** (no year spoken: sources differ) | 1 |
| L4 | "So every cooler became a search: is my name here?" | **Interpretation of the documented mechanic** (find your name on shelves; name availability lookups) | 2, 3, 4 |
| L5 | "Research suggests our own name grabs attention when others slip by." | **Measured (lab), hedged** ("research suggests") | 5 |
| L6 | "Spot a friend's name, and it becomes a gift." | **Documented design + interpretation** (invitation built around giving; people bought Cokes for people they cared for) | 1, 2 |
| L7 | "Give shoppers something to find, and someone to give it to." | **Practical advice** (not a measured rule) | — |
| — | cooler, bottles, name labels, scan light, shopper pawns, ribbon | **Illustration** | Original generic bottles in Werbens colours: no Coca-Cola logo, red, contour bottle or "You" typeface; illustrative common first names; no sales figures. |

Not used / not claimed: sales or volume figures (e.g. bottles sold), share of market, social reach, any claim that the search
itself raised sales.

## 5. English voice + checks
- Voice: the established Meshline/Recall narrator — Kokoro-82M v1.0 (q8), af_bella 0.7 + am_puck 0.3, speed 0.98, en-us, newly
  synthesised. "150" is read "one hundred fifty"; written as digits so the caption and the ASR agree. Hook audio starts at
  0.15 s. Pauses between lines 0.46–0.51 s (2.88 s before the CTA).
- Whisper base.en per line (clean narration): L1 9/9 · L2 9/10 ("swapped the" → "swap the"; caption word restored by
  `WORD_TEXT_FIX`) · L3 6/6 · L4 10/10 · L5 11/11 · L6 9/9 · L7 10/11 ("shoppers something" → "shopper something"; restored) ·
  L8 6/7 ("Werbens" → "Warbins", known).
- Caption timing: Whisper word times plus `WORD_FIX` pins (L1 "did", L2 "a Coke swapped", L3 "with 150 names", L5 "grabs",
  "when", L6 "and it", L7 "and someone"), read from the voiced segments of the narration envelope.

## 6. Final script (= final transcript) — 74 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: FIND YOUR / NAME?) | L1 | 0.15–2.45 | Why did people search the cooler for one bottle? |
| Super hook | L2 | 2.98–5.86 | Share a Coke swapped the logo for popular first names. |
| Build-up | L3 | 6.39–9.49 | It started in Australia, with 150 names. |
| Proof (the search) | L4 | 9.98–12.94 | So every cooler became a search: is my name here? |
| Proof (research) | L5 | 13.43–17.53 | Research suggests our own name grabs attention when others slip by. |
| Proof (the gift) | L6 | 18.03–20.44 | Spot a friend's name, and it becomes a gift. |
| Payoff | L7 | 20.98–24.12 | Give shoppers something to find, and someone to give it to. |
| CTA | L8 | 27.03–29.29 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
- **Frame 0 = thumbnail (per the brief: strong first frame).** A low, close view of the top two shelves of a tall cooler: generic
  teal bottles with mint caps and first-name labels (TOM, AMY, BEN, LUCY, KAI / ADAM, IRIS, OMAR, MIA, JADE), a search ring and
  glow on BEN; the headline "FIND YOUR / NAME?" sits in the dark space above the cooler (Space Grotesk 700; second line in the
  hero gradient). No intro, no fade. The ring darts between names through the hook.
- **Original, clearly illustrative packs:** no Coca-Cola logo, red, contour bottle or "You" typeface; the "logo" side of each
  label is a plain circle-and-dot mark; names are common first names; no sales or volume figures.
- **One concrete mechanism, shown as purchase behaviour:** labels spin from the plain logo to names in a wave ("swapped the logo
  for popular first names"); five more coolers rise so the wall holds exactly 6 × 25 = 150 bottles on "150 names"; a search
  light zigzags shelf by shelf and dims the names it has checked (THE SEARCH), ending on ALEX next to SAM; a stream of name cards
  rushes past and SAM's card stops and pops (YOUR NAME POPS) and flies into the cooler, where the SAM bottle slides out (found);
  the friend's bottle (MIA) glows, slides out and gets a ribbon (A GIFT); in the payoff SAM holds his bottle while the gift arcs
  to MIA (FIND + GIVE).
- **Choreography varied, identity kept:** this episode's camera grammar is the eye's search — darting light, push to the labels,
  a diagonal pull-back along the wall of coolers (solved by projection so all six fit below the label), a shelf-by-shelf scan, a
  static name stream in front of the lens, a close on the friend's bottle and a two-shot hand-over. Same studio, palette,
  captions, logo tile and lockup.
- **Labels over a busy set:** the cooler fills most shots, so the big labels get a subtle dark drop-shadow halo
  (`filter: drop-shadow`) for contrast — colours, font and size unchanged.
- **Caption band (context/27 §6):** pill y 293–447, ink y 309–429; one label at a time at y ≈ 630.
- **Reusable lessons:**
  1. Text-on-props episodes (names on labels): build one canvas atlas and give each label a texture clone with its own
     repeat/offset — 150 legible labels at little cost.
  2. A cylinder label with `thetaStart = π` puts u = 0.5 at the front, so the name sits front-centre and the reverse side can
     carry a second design (logo); spinning the label by π swaps them.
  3. When a frame must show "all N" (here 6 coolers = 150), solve the camera numerically so every object fits inside the safe
     area below the label.
  4. A shot can leave a subject out entirely (the shopper in the search) rather than show a stray cropped piece of it.

## 8. Storyboard (as built; `src/timeline.js`)
| Section | Time | Camera | Action | Sound |
|---|---|---|---|---|
| Frame 0 + hook | 0–2.95 s | low close on the top shelves | headline; search ring darts from name to name (BEN → MIA → KAI → ROSE …) | ticks, pads |
| Super hook | 2.95–6.3 s | push to the middle shelves | labels spin to the plain logo on "Share a Coke" (2.95 s), then back to names in a wave on "swapped … first names" (3.75–5.5 s) | flip, card flicks |
| Build-up | 6.3–9.9 s | diagonal pull-back to a wall | one cooler alone on "It started in Australia"; five more rise on "150" (8.17 s) → 150 bottles (150 NAMES) | whoosh, thuds, tag |
| Proof (search) | 9.9–13.3 s | front of the cooler | the search light zigzags shelf by shelf, dimming checked names; ends next to SAM on "is my name here?" (THE SEARCH) | ticks, tag |
| Proof (research) | 13.3–17.9 s | static, cards in front of the lens | name cards rush past; SAM's stops and pops on "grabs attention" (15.3 s; YOUR NAME POPS); others slip by dimmed; SAM's card flies into the cooler and the SAM bottle slides out (17.25 s) | whoosh, pop, chime, slide, glow |
| Proof (gift) | 17.9–20.9 s | close on the friend's bottle | MIA glows on "friend's name" (18.55 s), slides out on "and it" (19.4 s), ribbon and bow on "gift" (20.2 s; A GIFT) | plink, slide, zip, chime |
| Payoff | 20.9–26.25 s | two-shot | SAM and MIA appear; SAM holds his bottle; a find ring pulses on "find" (22.3 s); the gift arcs to MIA on "someone to give it to" (23.13–23.95 s; FIND + GIVE) | whoosh, tick, toss, plop |
| CTA | 25.6–30 s | pull back | stage sinks 26.25 s; logo tile pops up 26.38–26.74 s; wordmark 27.55 s | slide, tile thud, closing chord |

## 9. QA (final export) — details and evidence in the output folder's `QA.md` and `qa/`
**Output:** `production/30s/2026-11-27-english-25/werbens-30s-english25-01.mp4`, sha256 `498f69d9…1966`, 15,089,443 bytes
(render 2). Thumbnail `…-thumbnail.png` (sha256 `77552873…`) and `.jpg` (sha256 `44f550e0…`).
- **Streams:** 30.000000 s format/video/audio; 900 frames; h264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo; 0 decode errors;
  render log clean.
- **Audio:** −15.0 LUFS, true peak −1.9 dBTP, LRA 2.9 LU, flat factor 0; stems voice −20.8, music −31.6, foley −36.3 LUFS.
- **ASR (Whisper base.en, final mix):** matches the script except "swapped" (heard "swap") and "Werbens". ASR only, no human listen.
- **DOM, every frame (900):** pill x 126–874 / y 293–447; headline 13 frames y 330–652; labels x 122–878 / y 574–1456; 0 issues.
  Caption groups 11, shortest 1.43 s.
- **Visual review:** every move and the ending in the final MP4 (`qa/cuts.png`, `qa/cuts-b.png`).
- **Render 1 rejected after review:** early-landing pull-back left a tiny lone cooler in a dark frame at 7.0–8.2 s → continuous
  pull-back landing as the coolers rise (c6d8d98). Render 2 delivered.
- **Earlier outputs:** 27 earlier MP4s unchanged. **Not performed:** human listening, real-time viewing, on-device test.

## 10. Progress / provenance log (this round)
1. Checked for existing/in-progress batch 25 (none); repo in sync; re-read CLAUDE.md and 05-progress; read all topic records.
2. Topic check → not covered; kept, scoped to the shelf purchase mechanism (§2).
3. Sources: Coca-Cola history page and 2015/2025 releases (read via a fetch agent; verbatim quotes); the 2014 release PDF
   (pdftotext of the fetched file, untrusted-data folder); OpenAlex (Shapiro et al. 1997 abstract).
4. app.werbens.com re-inspection (`appweb-dl-1127`).
5. Project created from the english-24 skeleton; `node_modules` symlinked (gitignored).
6. `node src/tts.mjs` (3 passes: pause rebalance; "a hundred and fifty" → "150 names" so caption and ASR agree; shift) →
   `node src/words.mjs` → `node src/words_fix.mjs`.
7. Timeline + audio (0 NaN/Inf); scene (label atlas, cooler, bottles, coolers wall, search light, stream, gift, pawns); 6 stills
   passes (frame-0 and wall framings solved by projection; label halo); thumbnail; `qa_dom.mjs 3` = 0 issues; checkpoint 7cf2cf5.
8. Render 1: all automated checks passed; frame review rejected the 7.0–8.2 s shot; outputs copied to the scratchpad
   (`english25-render1-superseded`).
9. 2026-11-29: batch 26 authorised mid-way ("preserve all earlier work, including unfinished batch 25 assets"): fix and
   thumbnail committed (c6d8d98, 4a05b8a); render 2 run in the background in this folder while batch 26 was researched; frame
   review clean; QA.md written; delivered.
