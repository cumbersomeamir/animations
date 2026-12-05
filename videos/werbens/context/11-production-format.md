# 11 — Production format (durable context for future rounds; no automation created)

Approved round: `production-30s-2026-11-02`. App Werbens · com.werbens.app · branch `claude-video/werbens`.
This file records the recurring format so later episodes (manual or automated later) stay consistent.

## Channel genre (locked)
Marketing and brand campaign breakdowns, advertising and consumer psychology. Educational, not app ads: each episode teaches
one usable idea; the app appears only as a subtle signature.

## Art-direction skill (exact)
- **Living Screencast** — https://github.com/lemomo-ai/lemo-opuscar/blob/main/styles/living-screencast/STYLE.md
  (module `styles/living-screencast/STYLE.md`; fetched read-only from raw.githubusercontent.com on 2026-11-02, 11,503 bytes).
  Used as art-direction text only. Nothing from that repository was cloned, installed or executed; `DEMO.md` and its `demo/`
  engine were not read or used. All code is original (`production/30s/<date>/src`).
- **Applied rules:** a redrawn 2D HTML/CSS/SVG interface (no screenshots) floating on wallpaper with a soft shadow; a
  square-pixel mascot on one sacred grid (16×20 sprite, 5 world px per pixel, positions snapped to half-pixels) that
  stands only on top edges of real UI elements, measured from the live DOM every frame. Two actors: cursor = user, mascot =
  the expertise/agency (no hands on screen). Recording-software camera: zoom ≥ 1, push-ins to the action, slow holds,
  whip pans with anisotropic motion blur on an untransformed wrapper only during whips, push-in + vignette "spotlight freeze"
  on the one promise, pull-back to the full window for the summary. Mascot acting: anticipation crouch, stretch, tuck,
  landing squash + pixel dust, idle beat-breathing, irregular blinks, eyes carry the acting. Native moves used: moving floor
  (mascot rides a dragged card), diegetic title (window title), karaoke-ball words, spotlight freeze, the film changes state
  (rain escapes the ad and takes over the film, then returns), ending "mascot goes to sleep as the window dims".
  Sound: hi-fi layer (piano, upright bass, brushes, glockenspiel) + chiptune square voice for the mascot; foley (trackpad
  clicks, key thocks, swishes, pops, chimes, ticks); a drop to room tone before the key promise; a held pad under the freeze.
- **Adaptations (documented deviations):** (1) the skill expects a *real* product UI; this channel teaches marketing, so the
  workspace is an original, explicitly labelled fictional "Campaign Board" ("ILLUSTRATIVE MOCK-UP", "Fictional brand") — it
  is not Werbens' UI and implies no Werbens feature. (2) Captions move from bottom to the brief's **upper-centre** zone.
  (3) The chapter pill is made diegetic (a 01–04 stepper in the window toolbar) so the top 0–300 px stays free.
  (4) Keystroke HUD sits just below the subject band (non-essential). (5) Mascot colour = the Werbens violet (series
  "brand mascot colour" rule); the UI is a light theme so the violet sprite still finds the eye.

## Recurring format
- 30.000 s · 1080×1920 portrait · 30 fps · 900 frames · H.264 High yuv420p · AAC-LC 48 kHz stereo · `+faststart`.
- Storyboard: hook 0–3 s · visible setup 3–8 s · mechanism/story 8–23 s · takeaway 23–29 s · elegant end 29–30 s.
- One continuous screen-recording take inside one workspace (cuts only as whips/pixel wipes); the screen becomes the stage.
- Cast continuity: "Pixel Pip" = the series host Pip (education pilot 01) redrawn as a pixel sprite (violet body,
  lavender tilted beret). Keep the sprite, palette and behaviours stable; change the workspace content per episode.
- Fictional products/brands only, labelled on screen; no real-brand UI, no untested product claims, no invented data.

## Palette (from `assets/icon.png`)
> **Corrected 2026-11-03 — see `context/15-brand-correction-2026-11-03.md`:** measured app primary #573EEC, light #AEA2F4,
> background #F7F8FA, card border #E4E7EB, text #101114, grey #8C93A1, icon #6435FC; official logo = Play icon + werbens.com
> lockup. The palette lines below are historical.
Violet `#6234FB`, deep violet `#4A1FD6`, lavender `#CCC0F7`, pale `#F0EAFC`, white `#FEFEFD`; ink `#1B1433` (derived);
UI greys are lavender-tinted (`#E3DCF8` lines, `#8A82AE` secondary text). Wallpaper: violet gradient `#2A137A → #6234FB → #8C6CFB`.

## Caption + safe areas (portrait)
- Captions: upper-centre frosted pill; 50 px Inter Display ExtraBold, 58 px line height; **text in y 350–470**; horizontal
  margins ≥ 80 px; max 2 short lines; split into word groups (never squeeze); words brighten as spoken; ≤ 1 accent colour.
- Top 0–300 px: no overlays or essential content. Subject band (camera viewport for focus rects): x 80–1000, **y 510–1470**;
  every camera move interpolates focus rectangles mapped into this band, and each rect includes ~150 px headroom above
  anchor edges for the mascot, so the safe area holds during camera motion. Bottom overlay region (≈ y > 1480) holds only the
  transient keystroke HUD. QA script `src/qa_dom.mjs` verifies caption bounds and mascot/caption overlap every 1/6 s.
- Signature: window status bar "Werbens · Marketing craft" with the icon (diegetic, subtle). No CTA, no store badge.

## Audio configuration (agreed "Meshline" Kokoro voice)
- Kokoro-82M v1.0 ONNX q8 (`onnx-community/Kokoro-82M-v1.0-ONNX`, Apache-2.0) via kokoro-js 1.2.1; style-vector blend
  **af_bella 0.7 + am_puck 0.3**, **speed 0.98**, **en-us** G2P (af_bella / "a"). Weights reused from
  `education/pilot-01/node_modules/@huggingface/transformers/.cache` (no re-download). Phoneme override
  `wˈɔːɾɚɹᵻsˈɪstənt → wˈɔːtɚ ɹɪzˈɪstənt` ("water-resistant" was heard as "water-assistant").
- One Whisper base.en timing pass (word times piecewise-anchored, in order, to measured pauses) + one ASR pass on the
  final mix. Mix: voice up front; music ducked −9 dB and SFX −4 dB under speech; two-pass loudnorm to **−15 LUFS**,
  TP target −1.5 dBTP (accept −14…−16 LUFS, TP ≤ −1 dBTP). Score/foley fully synthesised in `src/audio.mjs` (original).

## Pipeline + QA checklist
`build.sh`: npm ci → tts → words → audio → render (DOM frames, ~0.37 s/frame) → mux → `qa.sh` (ffprobe, frame count, full
decode, loudness/true peak, 1-fps contact sheet, transition sheet, frames, spectrogram) → `qa_dom.mjs` → `asr_mix.mjs`.
Inspect transitions + full contact sheet, caption bounds, factual accuracy (claim map), provenance/licensing, audio.
Publishing: `publishing-caption.txt` — concise English caption + checked source links, no engagement bait.

## Update — batch-02 (2026-11-02): latest user feedback (overrides earlier style details)
- Keep the approved **violet Living Screencast performer + workspace** (Campaign Board window, Pixel Pip, cursor). Do not
  introduce new characters; keep the accepted app identity (subtle status-bar signature only).
- **Historical / real-brand ads:** show only an *original analytical reconstruction*, clearly labelled on screen
  ("ANALYTICAL RECONSTRUCTION … NOT THE ORIGINAL AD"): drawn silhouettes, layout proportions and greeked copy; never the
  brand's photo, logo or body copy, and **no performance statistics** (even if the original ad printed some). Short quoted
  headlines are fine for commentary. Comparisons use a *generic* layout labelled "illustrative, not a real ad".
- **Verify dates and attributions** against institutional/primary sources before scripting (e.g. German Historical
  Institute, museum collection records such as The Henry Ford); record exact quotes in the episode file. Fix draft errors
  (batch-02: the car sits *above* the headline, not beneath it; 1959 is the campaign/account date).
- Scene language per episode: blank canvas → structure/hierarchy → contrast → original worked example → takeaway freeze →
  pull-back → mascot sleeps. Transitions are UI-native (asset drag, resize handle, tabs, Compare split view, page swap,
  rack focus, template ghost) — whip blur only when a cut-across-panes is really needed; slow moves stay sharp.
- End every lesson with an **original fictional example** (labelled) that applies the idea, not a copy of the case study.
- Script length: about 65–80 words for 30 s (batch-02: 73 words, 24.7 s of speech); tighten for accuracy before timing.

## Update — feedback round (2026-11-02): latest user feedback (SUPERSEDES conflicting rules above)
Applies from episode 03 on. Where this section conflicts with "Art-direction skill", "Recurring format", "Caption + safe
areas" or "Update — batch-02" above, this section wins. Living Screencast / Pixel Pip are no longer required.

### Format rules (current)
- Exactly 30.000 s · 1080×1920 · 30 fps · H.264 yuv420p + AAC · English voiceover. Strong opening (motion in the first
  frames), distinct scenes that show the mechanism *as it is narrated*, a clear takeaway, and a short natural brand/action
  CTA in the **final 3–4 s** (e.g. "Follow Werbens to decode how brands sell." with the icon tile + wordmark).
- Captions: upper safe region below platform account overlays — **y < 300 kept clear of meaningful text; caption ink
  ≈ y 340–520; x 90–990; ≤ 2 readable lines; never overlapping labels or hero objects**. Crucial diagrams/labels stay in
  x 80–1000 and y 300–1560 (clear of side buttons and the bottom caption/UI band). A static page with camera bobbing, a source
  or contact sheet is not a deliverable; re-render if text is small, obstructed or a scene is static.
- Content: research claims against reliable original sources (papers/textbooks/institutions); record them in the episode file
  and `publishing-caption.txt`. Useful and easy for a general viewer; no filler, empty motivational lines or long generic
  disclaimers — put any material qualification briefly inside the relevant sentence ("can", "illustrative menu"). No invented
  app capability, guarantee, statistic, income or testimonial. Example prices/products are invented and labelled once.
- Audio: subtle music, clear voice, **no repetitive distracting loops** (no constant hats/arpeggios/bass patterns); the
  cached Meshline/Recall voice (Kokoro af_bella 0.7 + am_puck 0.3, en-us, speed 0.98) and cached weights; no paid API.
- Delivery: MP4 attached in chat + pushed to `production/30s/<round>/<app-slug>-30s-<name>.mp4`; production notes, source and
  QA stay in the repo. Verify duration/codecs, full FFmpeg decode, narration timing and representative transition frames.

### Style recipe — "Satisfying Product Theatre" (the style is these rules, not the renderer)
1. **Stage:** one seamless light studio sweep (floor curving into a backdrop, `#F4F2F8` on `#F1EFF6`), lots of white/light
   neutral negative space. No presenter, mascot, UI window or busy background.
2. **Hero objects:** 1–3 uncluttered physical objects per shot, built from original procedural geometry (lathe/rounded
   boxes), smooth clearcoat materials; Werbens violet `#6234FB` / deep `#4A1FD6` as the hero accent, lavender `#CCC0F7` and
   white as secondary. Objects that represent quantities are geometrically honest (e.g. cup scale ∝ ∛volume).
3. **Light + shadow:** soft key from upper left, cool rim from behind, hemisphere fill; soft shadow-map shadows **plus** a
   radial contact-shadow decal under every object that tightens and darkens as it nears the floor (anticipation cue); objects
   in the air cast only the decal (no stray far-off shadow blobs).
4. **Motion grammar (tactile):** drops with near-impact slow motion (fast fall → slow hover just above the floor → snap),
   landing squash-and-stretch + a small dust ring; pops (lids lift and fade), hops, slides with friction; suspense holds
   before an impact (a suspended ball hovering, music thinning to a fifth); impacts that crush/flatten; slicing progressions
   (a ring tightens, snaps, the piece lifts off on an arc and is set down with a squash); a simple object that breaks the
   pattern. Never keep the viewer waiting for an undelivered payoff — every anticipation resolves within ~1 s.
5. **Deliberate shape/scale changes timed to words:** each spoken idea gets exactly one physical change (land, lift,
   transform to measuring glass, grey-out, hop, crush, cut). Change lands on or just before the key word.
6. **Camera:** slow dolly between 3–4 hero framings (wide → close two-object comparison → wide → push-in for the CTA); no
   bobbing, no shake, no whip pans; framing keeps objects in x 90–990 and below the caption band.
7. **Labels:** few, large, object-anchored labels (white cards 220 px: name 25 px, ml 40 px, price 50 px; violet/ink notes
   36 px); appear with a back-out pop; one "illustrative" label per invented example.
8. **Sound:** foley matched to each physical action (thud by object size, lid pop, glass shimmer, pour, coin clink, creak,
   whoosh, squash, slide, zip + snap, tile thud); music = one held, evolving pad chord per scene + a few event-tied piano
   notes, no grid; voice ducks music −10 dB / SFX −4 dB; −15 LUFS, TP ≤ −1.5 dBTP; foley kept off word onsets where possible.
9. **Pipeline (low-cost, offline):** Three.js 0.180.0 in headless Chromium (SwiftShader WebGL2, deterministic `frame(t)`),
   PNG frames piped to FFmpeg libx264 crf 16; no Blender, no GPU, no paid services. DOM QA of captions/labels every 1/3 s.

## Update — approved feedback rules (2026-11-11) (SUPERSEDES conflicting rules above)
The current rules are in **`context/27-approved-feedback-rules-2026-11-11.md`** (verbatim brief + derived defaults):
thumbnail → hook → optional super hook → build-up + proof → payoff → CTA; pacing 0–3 / 3–5 / 5–21 / 21–27 / 27–30 s; a separate
vertical thumbnail with 2–4 large words; captions inside x 100–900, y 230–1500; one large brief label idea at a time, no
paragraph cards, no on-screen source chips; sequential diagrams without decorative lines; claims tagged measured /
estimate / illustrative in the notes; live app.werbens.com palette + current logo in every scene; honest QA (ASR ≠ listening).

## Episode log (do not repeat topics)
| # | Folder | Topic | Case / example |
|---|---|---|---|
| 01 | `production/30s/2026-11-02/` | A feature is not yet a benefit | fictional backpack (water-resistant ≠ waterproof) |
| 02 | `production/30s/2026-11-02-batch-02/` | The ad that admits a weakness | VW "Think small." (1959, DDB) reconstruction → fictional compact tool |
| 03 | `production/30s/2026-11-02-feedback-round/` | The decoy effect (Satisfying Product Theatre) | illustrative coffee menu: small 150 ml Rs90 · medium 280 ml Rs155 (decoy) · large 300 ml Rs160 |
| 04 | `production/30s/2026-11-03-round-02/` | One shape, everywhere — distinctive brand assets (accepted style; brand colours/logo corrected, context/15) | fictional "Plimm Bakery" arch on logo tile, bag and sign |
| 05 | `production/30s/2026-11-03-hindi-03/` | विशेषण नहीं, सबूत दिखाइए — show it working, not adjectives (**Hindi**, Devanagari captions; app.werbens.com palette/logo, context/17) | fictional non-stick tawa + oil-free dosa demo |
| 06 | `production/30s/2026-11-04-hindi-04/` | एक ईमानदार पहले/बाद का शॉट — a fair before/after (same frame, same light, no filter) beats "premium quality" (**Hindi**; app.werbens.com palette) | fictional lint roller, one pass over half a sweater |
| 07 | `production/30s/2026-11-05-feedback-05/` | एक प्रोडक्ट, एक कीमत, एक काम — offer clarity vs adjective clutter (**Hindi**; app.werbens.com palette; batch 2026-11-05-feedback-05) | fictional restaurant ad "काल्पनिक रसोई": thali photo, ₹250, "अभी ऑर्डर करें" |
| 08 | `production/30s/2026-11-06-english-06/` | 75% lean or 25% fat? — attribute framing: same product, same numbers, different frame; tasting narrows the effect (**English** narration + captions, Meshline voice; app.werbens.com palette; batch 2026-11-06-english-06; suggested backpack topic replaced as a duplicate of #01/#05/#06) | two unbranded fictional mince trays, "75% LEAN" vs "25% FAT", Levin & Gaeth (1988) |
| 09 | `production/30s/2026-11-06-english-07/` | Is a ₹320 sandwich expensive? — anchoring: a real premium item sets the reference price; never fake a "was" price (**English**, Meshline voice; app.werbens.com palette; batch 2026-11-06-english-07; distinct from #03 decoy) | fictional café menu board: club sandwich ₹320, snacks ₹150, chef's platter ₹1,200; Krishna et al. (2006) |
| 10 | `production/30s/2026-11-07-english-08/` | Same cookies — why do the last two look more tempting? — scarcity: show real limits, a fake "only 2 left" is a dark pattern (**English**, Meshline voice; app.werbens.com palette; batch 2026-11-07-english-08; suggested "admit a flaw" topic replaced as a duplicate of #02/#01) | two fictional cookie jars (ten vs two), Worchel, Lee & Adewole (1975); FTC dark-patterns report (2022) |
| 11 | `production/30s/2026-11-08-english-09/` | Same reward, same eight washes — which card gets finished? — the endowed progress effect: give customers a real head start (**English**, Meshline voice; app.werbens.com palette; batch 2026-11-08-english-09; suggested "show the outcome, not the features" topic replaced as a duplicate of #01/#05/#06) | fictional car-wash loyalty cards (8 vs 10 with two free stamps), Nunes & Drèze (2006) |
| 12 | `production/30s/2026-11-09-english-10/` | Learn more… about what? — make the next action specific: a verb plus what they'll get (**English**, Meshline voice; app.werbens.com palette; batch 2026-11-09-english-10; distinct from #07's "one action") | fictional meal kit: "Learn more" vs "See the 3 plans"; W3C WCAG 2.2 SC 2.4.4 + F84 |
| 13 | `production/30s/2026-11-09-english-11/` | 24 jams? Or just 6? — choice overload and why it depends: make choosing easy (group options, say who each is for) (**English**, Meshline voice; app.werbens.com palette; batch 2026-11-09-english-11; suggested "feature list vs outcome" topic replaced as a duplicate of #01) | tiered jam stands, balance scale; Iyengar & Lepper (2000), Scheibehenne et al. (2010), Chernev et al. (2015) |
| 14 | `production/30s/2026-11-11-english-12/` | Same product. New perception. — why a brand can make an ordinary product feel expensive: positioning by name + brand knowledge shapes expectations; signal a real strength, then deliver it (**English**, Meshline voice; **dark-navy app.werbens.com theme**; first episode under the context/27 rules, with separate thumbnail; distinct from the pilot's packaging cue and #09 anchoring) | identical tubs + plinth/spotlight; Häagen-Dazs (1960, made-up name; General Mills/Froneri); Coke vs Pepsi brand-cued preference, McClure et al. (2004) |
| 15 | `production/30s/2026-11-13-english-13/` | Identical boxes. Why pay more for one? — the IKEA effect: effort raises valuation when it ends in successful completion; give customers a real step they can finish, not busywork (**English**, Meshline voice; dark-navy app.werbens.com theme; context/27 rules + thumbnail; distinct from #11 endowed progress and #14 positioning) | fold-up storage boxes + bid-coin stacks (5 : 3, direction only); IKEA "we do our part, you do your part"; Norton, Mochon & Ariely (2012) |
| 16 | `production/30s/2026-11-14-english-14/` | £2.30 or £2.80: which mayo is the better buy? — unit pricing and the unit (numerosity) effect: the same prices per pack vs per 100 g reverse the answer; compare in one unit, show unit prices clearly (**English**, Meshline voice; dark-navy app.werbens.com theme; context/27 rules + thumbnail; distinct from #08 attribute framing, #03 decoy, #09 anchoring) | real CMA snapshot (9 May 2023): 215 g £2.30 = 107p/100 g vs 540 g £2.80 = 52p/100 g; Pandelaere, Briers & Lembregts (2011) kJ vs kcal |
| 17 | `production/30s/2026-11-15-english-15/` | TRY BEATS TELL? — why a free sample can sell what a perfect ad can't: trial-based opinions predict buying better than ad-based ones; samples won new buyers with effects up to 12 months, varying widely by brand; sample when one taste proves the claim (**English**, Meshline voice; dark-navy app.werbens.com theme; **first-frame rule**: frame 0 = composed booth + headline = thumbnail; distinct from #05 demo-in-ad and #06 fair before/after) | tasting booth, untouched ad, LIKE/BUY columns, 12 month tiles; Smith & Swinyard (1983), Bawa & Shoemaker (2004) |
| 18 | `production/30s/2026-11-15-english-16/` | THE OPTION YOU WON'T BUY — the compromise effect / extremeness aversion: adding a more expensive extreme makes the middle the "sensible" choice; build every tier for a real customer, not as bait (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; **proposed decoy topic replaced: decoy = #03**) | made-up Basic / Plus / Premium plans (no prices), shopper pawns, appeal bars; Simonson & Tversky (1992) |
| 19 | `production/30s/2026-11-15-english-17/` | LESS SELLS MORE? — the space-to-product ratio effect: more space devoted to a display makes products seem more valuable and more attractive, and the store more prestigious (not scarcity, not tidiness); no guaranteed sale; give your best product room (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule: overcrowded shelf with one lit bottle collapses to the lone bottle; proposed topic kept, not covered before) | unbranded made-up bottle, two-shelf display unit, PACKED vs ROOM plinths, value columns, store arch; Sevilla & Townsend (2016) |
| 20 | `production/30s/2026-11-15-english-18/` | SAME DRINK. DIFFERENT FIZZ? — sound cues and perceived carbonation: louder/brighter fizz and a glass held closer to the ear made the same sparkling water seem more carbonated, but not in the mouth; let them hear the fizz, then make the drink deliver it (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; **proposed packaging-taste topic replaced: covered by the pilot + #14**) | two unbranded glasses of sparkling water, speaker coasters, sound meters, rating sliders, straws; panned synthesised fizz bed; Zampini & Spence (2005) |
| 21 | `production/30s/2026-11-17-english-19/` | SAME OPTIONS. BIGGER ORDER? — subtractive vs additive option framing: trimming down from a fully loaded product kept more options at a higher total than building up from a base, across price levels and product types, but it put off low-commitment shoppers; start committed buyers full, every paid extra needs their own yes (UK CCR 2013 reg. 40) (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; **proposed decoy topic replaced: decoy = #03**) | two unbranded products with ghost option slots and stacking modules, coins (no currency), shopper pawns, check tokens; Park, Jun & MacInnis (2000) |
| 22 | `production/30s/2026-11-17-english-20/` | WHY 99, NOT 100? — the left-digit effect: 2.99 felt smaller than 3.00 (one cent apart) but 3.59 vs 3.60 showed no effect (same first digit); nine endings lifted demand in field tests, most for new items; round prices can feel right for feel-good purchases (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; topic kept, not covered before) | price signs on spring scales with split-flap digit tiles (no currency), field-test shelf with shopper queues, gift box; Thomas & Morwitz (2005), Anderson & Simester (2003), Wadhwa & Zhang (2015) |
| 23 | `production/30s/2026-11-18-english-21/` | FREE BEATS BETTER? — the zero-price effect: with the price gap held constant, making the cheaper option free shifted choices to it and away from the better one, as if free added value; strongest for treats, weaker for practical items; save free for things people enjoy (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; **proposed decoy-vs-compromise topic replaced: decoy = #03, compromise = #18**) | unbranded ice-cream sundae vs single scoop, upright coin price stacks (no currency), FREE chips, shopper pawns, FREE scoop vs FREE battery; Shampanier, Mazar & Ariely (2007), Hossain & Saini (2015) |
| 24 | `production/30s/2026-11-19-english-22/` | THE FREE SHIPPING TRAP — free-shipping thresholds: basket 40 + shipping 6 = 46 vs adding a 10 item to reach free shipping at 50 (four more, an item instead of a fee); in one retailer's data threshold offers drove extra sales but lost shipping revenue made them unprofitable; add only what you'd buy anyway, sellers check the margin (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions moved to y 280–460 per the brief; topic not covered before) | basket with a glowing gap, parcel fee, threshold meter, receipt towers, retailer counter (orders, fee parcels, profit coins), final basket; Lewis, Singh & Fay (2006) |
| 25 | `production/30s/2026-11-21-english-23/` | THE CUSTOMER BECAME THE CHANNEL — Spotify Wrapped as an established format: a yearly personal listening recap (top songs, top artists, minutes) on a ready-to-share card; you're not posting an ad, you're posting you; studies suggest we often share to shape how others see us; each shared card carries the brand to that person's friends; give customers a story about themselves worth sharing (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before; first non-pricing topic after five pricing episodes; new camera grammar: push-in, orbit, crane to top-down, descend) | original illustrative music-year card (no Spotify branding, no numbers), 6-level share tree of 1,092 glowing paths with mini cards, friend pawns, listening discs, generic ad board; Spotify Newsroom (2018, 2025), Berger (2014), Toubia & Stephen (2013) |
| 26 | `production/30s/2026-11-23-english-24/` | WHY ROOMS COME FIRST? — IKEA's store guide starts customers in the showroom: whole furnished rooms, furniture in action, flat packs later; alone a sofa is a size and a price, in a room it's your evening; studies suggest picturing yourself using a product can make you want it more; at the shelves you're finishing a room; don't just show the product, show the life around it (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before — distinct from #15 IKEA effect and #19 space-to-product ratio; new camera grammar: follow-cam along a store path) | original miniature store: pop-up rooms unfolding from flat cut-outs, arrow path, flat-pack racks, lone sofa on a plinth with icon-only size/price tag, imagined (ghost) shopper, ghost room above a cart, payoff fold/pop with people; IKEA NZ/AU/IN store pages, Escalas (2004), Elder & Krishna (2012) |
| 27 | `production/30s/2026-11-27-english-25/` | FIND YOUR NAME? — Share a Coke swapped the logo for popular first names (150 in Australia at the start), so every cooler became a search (is my name here?); research suggests our own name grabs attention when others slip by; spot a friend's name and it becomes a gift; give shoppers something to find, and someone to give it to (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before — scoped to the shelf purchase mechanism, distinct from #25 Spotify Wrapped; new camera grammar: the eye's search) | original cooler of 150 generic name-labelled bottles (label atlas, logo/name flip), wall of six coolers, search light, name-card stream, find + ribbon gift + hand-over pawns; Coca-Cola history page and 2014/2015/2025 releases, Shapiro, Caldwell & Sorensen (1997) |
| 28 | `production/30s/2026-11-29-english-26/` | WHY GIVE IT AWAY? — the Michelin Guide: in 1900 the Michelin brothers made a free guide for motorists; roads were rough and unsigned, so it listed fuel, garages, food and beds; easier trips mean more trips, and for tyre makers more miles mean more tyres wearing out; later, stars marked restaurants worth a special journey; don't just sell the product, give people a reason to use it (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before — demand created by use, distinct from #27 Share a Coke (shelf) and #26 IKEA (in store); new camera grammar: map-table macro; no campaign results or figures) | original guidebook ("1900", car glyph, FREE tag) with a fold-out map that grows out of it, self-drawing road loop, signposts flipping to fuel/garage/food/bed icons, toy cars and trails, hero tyre with wearing tread and a drop-in replacement, star pin with a road extension; Michelin-owned pages only (Michelin UK newsroom "Restaurant Guide of Records" and "The Michelin Story" 2020, Michelin UK "Explore 120 Years of Excellence", michelin.com "Explore with passion"); guide.michelin.com blocked, so its figures (print run, car count, stated sales aim) were excluded |
| 29 | `production/30s/2026-11-30-english-27/` | THE AD REPLIED? — the Old Spice response campaign (2010): writers picked fans' comments and wrote answers, the ads' star read them on camera; many replies took 10 to 15 minutes start to finish; big names first, to spread the word and invite comments; 186 replies in two and a half days; answer fast, in public, and every reply invites more (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before — scoped to the response loop, distinct from #25 Spotify Wrapped and #27 Share a Coke; new camera grammar: follow one comment; no views, followers or sales figures) | original reply studio: comment cards (generic avatars, star badge for well-known commenters) on a scrolling comment wall, writers' desk with pawns and laptops, script card, host pawn on a lit stage, teleprompter, tripod camera, reply video tiles, 20-minute stopwatch with a 10–15 band, crowd of avatar dots, wall of 186 mini tiles with 2½ day markers, loop path; Wieden+Kennedy work page, D&AD case study and archive entry |
| 30 | `production/30s/2026-12-01-english-28/` | CLOSED ON BLACK FRIDAY? — REI's #OptOutside launch (2015): it shut all 143 stores on Black Friday and paid staff to go outside, announced a month ahead (Oct. 26 for Nov. 27); while others fought for shoppers its doors stayed closed; national outlets picked it up within a day; #OptOutside asked people to share their plans outdoors; do the opposite, say why, and give people a way to join (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule; captions y 280–460; topic not covered before — a real action that contrasts with every other store, distinct from #02 and #29; new camera grammar: the street; no sales, participation or media figures) | original Black Friday street at night: lit shopfronts with SALE/DEALS signs and queues, one nameless shuttered store with a CLOSED sign (mountain on its back), 143-store icon panel, coins, staff and a trail up a rising low-poly range, OCT 26 → NOV 27 date rail on the road, press pawns and news cards, people and plan bubbles, #OptOutside trail sign; Bicycle Retailer (27 Oct 2015) and ABC7/AP (27 Nov 2015) quoting REI |
| 31 | `production/30s/2026-12-02-english-29/` | WHO'S NEXT? — the ALS Ice Bucket Challenge (2014) as a built-in referral loop: each person got soaked and named who was next; the named had 24 hours to take the bucket or donate; a name made it personal, the deadline urgent; each public video carried the next names; in the same four weeks donations were 34 times the year before ($88.5M vs $2.6M); build the next invitation into every share — a name and a deadline (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule with two candidates compared at 160 px; captions y 280–460; topic not covered before — distinct from #25, #27, #29; new camera grammar: the splash) | original splash stage: a person under a tipped bucket with a sheet of ice water frozen before impact (crown, flash, spray), three nominees with tags and buckets, a 24-hour ring with bucket / donation-jar pedestals, a wall of video tiles with the next names, two proportional donation columns, a 1 → 3 → 9 → 27 nomination fan with a tag and a clock; ALS Association releases (PR Newswire, 13 and 26 Aug 2014) and Facebook newsroom (18 Aug 2014) |
| 32 | `production/30s/2026-12-03-english-30/` | WILL IT BLEND? — Blendtec's Will It Blend? (2006) as a repeatable demo format: the founder blended odd things on camera; the first five videos cost $50; six days later, six million views; each episode keeps the same question, a new object and a verdict you can see; by Jan 2013, over 120 videos and 219 million views (as reported by Tom Dickson); turn your demo into a question people want answered again (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule with two candidates compared at 160 px; captions y 280–460; topic not covered before — distinct from #05 (a single demo) and #17 (free samples); new camera grammar: the test bench) | original test bench: a generic blender with a phone hanging over the jar (blended into shards and dust), golf ball / marbles / can / rake handle, a 2006 clapperboard, a generic founder figure, a tripod camera with REC, five tiles from the lens, a $50 tag, six day tiles, view particles, a WILL IT BLEND? card with an object carousel, a wall growing to 120 tiles, your product with a WILL IT …? card, people and a loop arrow; Blendtec About page, Blendtec blog Q&A with Tom Dickson (Jan 4, 2013), Blendtec Will It Blend? page |
| 33 | `production/30s/2026-12-04-english-31/` | DON'T BUY THIS? — Patagonia's "Don't Buy This Jacket" ad (The New York Times, Black Friday 2011) as a point about repair and product life: the ad's own figures for the jacket (135 liters of water to make it; two-thirds its weight in waste “on its way to Reno”); its Common Threads pledge — we help you repair your gear, you fix what's broken; it listed no price and no discount and asked people to buy less (and keep it longer); no claim about the ad's effect on sales (none in the primary sources); if your product lasts, promise the repair, not just the sale (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule with two candidates compared at 160 px; captions y 280–460; topic not covered before — distinct from #30 (REI closed its stores on Black Friday: an event, not an argument about product life) and #02 (an ad admitting a weakness); new camera grammar: the press) | original press table: a generic fleece on a hanger and on a newspaper page (no masthead) with the headline stamped on it, sale tags and bags, a date card, a filling water tank, a balance with scraps, a pledge card with REPAIR, a rip / needle / patch, a price tag with a dropping % OFF sticker, a rail of copies thinning to one, a lifespan bar, your product with a repair tag and a small SALE receipt; Patagonia's PDF of the ad, Patagonia's story page (first published Nov 25, 2011), Patagonia's Sept. 7, 2011 release (PR Newswire) |
| 34 | `production/30s/2026-12-05-english-32/` | WHO POSTS RAW DATA? — how Spotify Wrapped packaged listening data into shareable cards (a materially different angle from #25 English-23, which covered Wrapped as identity sharing): in 2019 Wrapped moved into the app as stories, each with its own shareable card (Spotify Engineering: "the personalized, shareable card for each story and user"); a 42-hour job pre-generated about 535 million images for launch (called images, not share cards — the source does not say which); in 2021 the Audio Aura showed a person's top two music moods as two colours; in 2026 top artists first appear on shareable trading cards; no share-count or reach claim; don't send customers a report, give each fact its own card (**English**, Meshline voice; dark-navy app.werbens.com theme; first-frame rule with two candidates compared at 160 px — B, the card standing behind its cut in a flat data sheet; captions y 280–460; new camera grammar: the card table) | original card table: a raw-data sheet with a card-shaped cut, five generic story cards, a phone with a segmented story bar, towers of pre-made cards with a mini-card stream, six mood orbs and a two-colour aura in app-palette tints, generic trading cards with a sheen, a report whose pages peel into fact cards, share badges, 2019 / 2021 / 2026 chips; Spotify Engineering (Unwrapped 2019, Sep 21, 2020; The Audio Aura Story, Dec 17, 2021), Spotify Newsroom (Dec 1, 2021 ×2; Dec 4, 2024; Dec 2, 2026) |

## Pronunciation overrides learned (Kokoro, en-us)
- `wˈɔːɾɚɹᵻsˈɪstənt → wˈɔːtɚ ɹɪzˈɪstənt` ("water-resistant", heard as "water-assistant").
- `tə kˈɑːpi → tˈuː kˈɑːpi` (weak "to" before "copy" was heard as "a copy").
- `wˈɜːbənz → wˈɜɹbɛnz` ("Werbens"; Whisper base.en still writes "Warbins"/"Wurbins" — vocabulary limit; spelling shown on screen).
- `fˈɜːst → fˈɜɹst` ("first"; Kokoro G2P returned the non-rhotic vowel for en-us — english-06).
- `iɹˈuːpiː → i ɹˈuːpiː`, `dɹˈuːpiː → d ɹˈuːpiː` (hyphenated prices "320-rupee" were joined into one word) and
  `ɐ wʌz pɹˈaɪs → ɐ wˈʌz pɹˈaɪs` (stressed "was" in "a 'was' price") — english-07.
- `wɜː ɹˈeɪɾᵻd → wɜɹ ɹˈeɪɾᵻd` (rhotic "were" before "rated") — english-08.
- General `ɜː → ɜɹ` (rhotic "learn", "service", "purpose", "verb"); `fˈɪftiːnmˈɪnɪt → fˈɪftiːn mˈɪnɪt` ("15-minute");
  avoid "W3C's" (garbled) — say "from the W3C" — english-10.
- `zˈiəɹoʊ → zˈɪɹoʊ` ("zero"); a weak "or" after a noun ("24 jams, or 6") was heard as "are" — split into two questions — english-11.
- `hˈɛədʒəndˈæzz → hˈɑːɡən dˈɑːz` ("Häagen-Dazs"); `kˈoʊk ænd → kˈoʊk ˈænd` (weak "and" after "Coke" was heard as "Cocon") — english-12.
- `tˈuː pˈaʊndz ænd θˈɜɹɾi pˈɛns → tˈuː θˈɜɹɾi` (and "eighty"): read prices as UK shoppers say them ("two thirty") — english-14.
- `sˈɛl wʌt ɐ → sˈɛl wˈʌt ɐ` (weak "what" after "sell" heard as "with"); "won new buyers" heard as "one" → reworded "brought in new buyers" — english-15.
- "pricier" (pɹˈaɪsiɚ) heard as "price your" → say "more expensive"; spell "neighbors" (US) so captions align with the en-us voice — english-16.
- Whisper writes "space made" as "space-made" (two tokens "space" / "-made"); caption alignment handles it — english-17.
- "won" again heard as "one" → "took over"; Whisper spells "fizzier" "fisier" and "two" "to" (sound right) → `WORD_TEXT_FIX` — english-18.
- Prices: Kokoro reads "2.99" as "two point nine nine" → phoneme overrides ("tˈuː nˈaɪnti nˈaɪn", "θɹˈiː", "θɹˈiː fˈɪfti nˈaɪn",
  "θɹˈiː sˈɪksti"); captions keep the digits. "One cent" transcribed "1.0" → "Only a cent"; "feel-good buys" heard as "feel
  goodbyes" → "feel-good purchases"; Whisper writes "versus" as "vs." and "nine" as "9" → `WORD_TEXT_FIX` — english-20.
- "The pull was strongest" heard as "The poll" → "The effect was strongest" — english-21.
- "Patagonia" was stressed pa-TAG-… → `pætˈæɡənˌiə → pˌæɾəɡˈoʊniə`; joined "two-thirds" / "thirty-five" split (`tˈuːθˈɜɹdz → tˈuː θˈɜɹdz`, `θˈɜɹɾifˈaɪv → θˈɜɹɾi fˈaɪv`); weak "it" / "in" heard as "at" / "and" → stressed (`ænd ˈɪt lˈɛft`, `wˈeɪt ˈɪn wˈeɪst`); Whisper writes "a hundred and thirty-five" as "100 / and / 35" → `WORD_TEXT_FIX` relabels the tokens so the caption word "135" spans them — english-31.
- "thirty-five" / "twenty-one" joined → split (`θˈɜɹɾifˈaɪv → θˈɜɹɾi fˈaɪv`, `twˈɛntiwˌʌn → twˈɛnti wˈʌn`); "Give each insight its own card" heard as "inside its" → "Give each fact its own card"; Whisper writes "Wrapped" as "wrap" / "Rapped" (homophone; the full-mix pass writes "wrapped") → `WORD_TEXT_FIX`; "pre-made" as "premade" (caption alignment handles it) — english-32.
