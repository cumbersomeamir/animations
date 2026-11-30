# 40 · english-27 episode 01: "Used coffee grows mushrooms that sell." (spent coffee grounds → already heat-treated by brewing → mixed with straw and spawn → mycelium → oyster mushrooms → restaurants, English)

Batch `2026-11-30-english-27` (authorised 30 Nov 2026).
- **Rules applied:**
  - The Published-apps rules, the 2026-11-15 FIRST-FRAME rule and the 2026-11-17 live feedback: opportunity-first, zero warnings, a
    clean script, stronger motion, CTA and style kept.
  - The 2026-11-19 layout rules: upper captions in y ~280–460 (centre y 375), at most one short headline besides the spoken caption,
    vital information left of the right-side platform controls.
  - **From this brief:**
    - A verified business.
    - Substrate and buyer described at a high level, with no grower instructions.
    - Revenue kept apart from profit.
    - Check for duplicates.
    - Finish any pending batch 26 checkpoint first.
    - Check disk and full decode.
- **Language:** English narration and English captions only; every line was synthesised fresh.
- **Renderer and style:** the accepted **Scrap Shop X-ray** recipe (B), copied from `production/30s/2026-11-29-english-26/src/scene.html`.
  Mascot (simple open-lid can), palette, voice, soundtrack style and CTA are unchanged; only the scene choreography is new.
  - One small renderer change: the caption function now shrinks a caption's font only when a line would be wider than 790 px, so ink
    stays inside x 100–900. It triggered once, on the big hook caption (86 → 79 px).
- **New:**
  - Props: a café cup; a spent-grounds heap; clear grow bags that turn white; branching mycelium threads; spawn grains; straw;
    oyster-mushroom clusters; farm shelves; an espresso machine with hot water and steam; a restaurant plate; crates; a cost bar.
  - Nine scenes.
- **Copy:** this file is also in the output folder as `PRODUCTION-NOTES.md`.

## Deliverables
- Video: `videos/wastepaisa/production/30s/2026-11-30-english-27/wastepaisa-30s-english27-01.mp4`
  SHA-256 `9dae66369248cce5791c7191394711e058177121d49706e3eadee0376c9e0bb9` · 13,349,218 bytes.
- Thumbnail (separate 1080×1920 PNG = the frame-zero composition, words "USED COFFEE GROWS MUSHROOMS"):
  `videos/wastepaisa/production/30s/2026-11-30-english-27/wastepaisa-30s-english27-01-thumbnail.png`
  SHA-256 `43246c14f2f21c23c6abdeefc8c76e21bab2306e4df83344e84c7405662c7d88` · 2,258,399 bytes.

## Start state, duplicate check, identity and topic decision
- **Start state:**
  - `cumbersomeamir/animations`, branch `claude-video/wastepaisa`, clean and in sync at d7dabb7 (english-26).
  - Batch 26 was complete and pushed with no pending checkpoint, so nothing needed finishing, cancelling or redoing.
  - No `2026-11-30-english-27` folder existed. Disk was checked first: 24 GB free.
- **Identity:** commits are authored as Claude (noreply@anthropic.com) through this session's repo-scoped GitHub access. The mapped
  account (info@tensorblue.com) cannot be verified independently from inside the container.
- **Topic kept (fresh):** "How used coffee grounds become mushrooms someone can sell".
  - Every context file was searched for coffee, mushroom, oyster, spent grounds and substrate. "Coffee" appears only as a palette
    colour and as a liquid in pilot 01's paper-cup demo, so this is no earlier topic.
  - It differs from batch 26 (denim acoustic panels): the mechanism is biological (mycelium colonises and digests the grounds), the
    setting is a café, a grow room and a restaurant, and the product is food.
- **Instagram reference** https://www.instagram.com/p/DfX3COQhs7s/: not re-attempted; the reel remains unviewed.

## 2026-11-15 FIRST-FRAME rule applied
- **Frame 0 is the composed subject:**
  - A café cup tips its used grounds into a clear grow bag, tan with coffee and laced with white mycelium.
  - Three oyster-mushroom clusters burst from holes in the bag's side, with a small heap of grounds beside it.
  - The words "Used coffee grows mushrooms that sell." are on screen from frame 0, and the voice starts at 0.10 s.
- **The thumbnail is the same composition** with "USED COFFEE / GROWS MUSHROOMS".
- **The words are truthful:** businesses grow and sell oyster mushrooms on spent coffee grounds (R1, R2).

## Final script (English narration = captions) · 64 words before the CTA, 29.6 s including the CTA
| Line | Time (s) | Caption text (spoken form where different) |
|---|---|---|
| L1 | 0.10–2.09 | Used coffee grows mushrooms that sell. (big hook caption, on screen from frame 0) |
| L2 | 2.43–7.39 | A Rotterdam farm grew 26 tonnes of mushrooms on old coffee. Why does it work? (TTS "twenty-six tons") |
| L3 | 7.73–11.43 | Brewing already heat-treated it, so mushroom threads move in first. |
| L4 | 11.77–14.43 | Mixed with straw and spawn, the bags turn white. |
| L5 | 14.77–17.34 | Then oyster mushrooms burst out for restaurants. |
| L6 | 17.68–21.36 | Say 150 kilos sell for ₹18,000. (spoken "a hundred and fifty kilos … eighteen thousand rupees") |
| L7 | 21.70–26.55 | After spawn, bags, collection, labour and room, about ₹5,000 is left. (TTS "labor … five thousand") |
| L8 | 27.20–29.68 | Join WastePaisa and put your scrap to use. (accepted CTA, verbatim) |

Draft-stage changes:
- The first script ran 30.9 s of speech and every line was shortened.
- Whisper transcribed "Why coffee?" as "White coffee.", so it became "Why does it work?".
- The hook and L4 captions overflowed x 900. L4 was re-split and the caption auto-shrink was added.

## Research (accessed 30 Nov 2026). Facts, listings and assumptions are kept apart
- **R1, RotterZwam (Rotterdam; company website, primary):** https://www.rotterzwam.nl/en/
  - Homepage counters: "419.840 kg coffee grounds rescued", "26.693 kg oyster mushrooms grown" (Dutch thousands separators).
  - "Rotterzwam saves coffee grounds from being incinerated. We strive to use this valuable resource for mushroom cultivation."
  - "You can taste Rotterzwam products at (company) restaurants and catering partners".
  - Source for L2 ("26 tonnes", rounded down from 26.7 t), the proof card and the restaurant buyer in L5.
  - Secondary profiles say it collects grounds from city cafés and has grown in a former tropical swimming pool since 2013.
- **R2, GroCycle (UK mushroom-growing company; its own guide, primary):** https://grocycle.com/growing-mushrooms-in-coffee-grounds/
  - "Normally when growing mushrooms you need to first pasteurise the straw or sterilise the sawdust… The beauty of growing on coffee waste is
    that the grounds are already pasteurised".
  - Cafés are "very happy to give you their grounds", making them "a great free source of substrate". The company says it turned café
    grounds into "more than 20 tonnes of mushrooms".
  - Source for L3 (heat-treated by brewing) and for the grounds costing nothing. The recipe percentages on that page are deliberately not
    shown: the brief asks for a high-level substrate.
- **R3, Abou Fayssal et al., "Combined effect of olive pruning residues and spent coffee grounds on Pleurotus ostreatus production…",
  PLoS ONE 16(9): e0255794 (2021)** (peer-reviewed): https://pmc.ncbi.nlm.nih.gov/articles/PMC8462683/
  - Substrates with spent coffee grounds mixed into wheat straw (up to a third) gave biological efficiency of about 95–105 %, comparable
    to straw alone. A mix with 66 % grounds was not productive.
  - "This study suggests using OLPR and SCG in low proportions as nutritional supplements to the commercial wheat straw."
  - Source for L4's "mixed with straw" and for describing the substrate as a blend rather than pure grounds.
- **R4, Office of the Principal Scientific Adviser, Government of India, "Low cost ready to fruit bag developed in ICAR-DMR (Ghar-Ghar
  mushroom)"** (government): https://psa.gov.in/livelihood/10521
  - "With a production cost of only ₹30–40 per bag, each unit yields about 600–800 g of mushrooms".
  - Basis for the per-bag cost (₹35) and yield (≈ 0.75 kg).
- **R5, Maurya et al. (ICAR-IIVR), "Mushroom and spawn production: An ideal component for start-ups…", Indian Horticulture, Mar–Apr 2023**
  (ICAR journal): https://epubs.icar.org.in/index.php/IndHort/article/download/135862/49867/472771
  - A Varanasi oyster grower is "selling their fresh produce @₹120/kg" (dried at ₹700/kg). Oyster biological efficiency "can range
    between 70-80% or more depending on the substrate".
  - Oyster mushrooms "remain fresh for 3 to 6 days in a refrigerator/cool place", which is why a nearby buyer matters.
  - Source for the ₹120/kg selling price.
- **Not reachable:** ICAR-DMR's own rate page (dmrsolan.icar.gov.in; proxy 502 and connection reset) and ICAR Krishi (proxy 502). Their
  figures (fresh oyster ₹100/kg, spawn ₹100/kg, as shown in search snippets) are not used.

### Illustrative crop (on screen as "ASSUMED"): 200 bags in a small grow room
| Item | ₹ | Basis |
|---|---|---|
| Spent coffee grounds from cafés | 0 | R2 (cafés give them away) |
| Spawn, straw and bags ≈ ₹35 per bag × 200 | 7,000 | R4 (₹30–40 per bag) |
| Collection trips to cafés | 1,000 | assumption |
| Labour | 3,000 | assumption |
| Grow room (rent share, power, misting) | 2,000 | assumption |
| **Costs per crop** | **13,000** | arithmetic |
| **Revenue:** 200 bags × ≈ 0.75 kg = 150 kg × ₹120/kg | **18,000** | R4 yield; R5 price |
| **Left before overheads** | **≈ 5,000** | arithmetic; about 28 % of revenue |
- **Revenue vs profit:** ₹18,000 is what buyers pay (revenue); about ₹5,000 is left after spawn, bags, collection, labour and the room.
- **Not modelled:** bags that fail, unsold or spoiled stock (shelf life 3–6 days, R5), packing and delivery, registration and taxes, and
  the time to win restaurant buyers. No income is promised.

## Source-to-claim map
| Claim (spoken or on screen) | Sources | Safeguard |
|---|---|---|
| Used coffee grows mushrooms that sell (cup tips grounds into a white grow bag with oyster clusters) | R1, R2 | Generic drawing, no brand |
| A Rotterdam farm grew 26 tonnes of mushrooms on old coffee (shelves of fruiting bags; card ROTTERDAM FARM · 26,693 KG MUSHROOMS · from 419,840 kg of coffee grounds) | R1 | Exact counters on the card; spoken figure rounded down |
| Why does it work? (heap of grounds; "?") | — | Answered by L3 |
| Brewing already heat-treated it, so mushroom threads move in first (espresso machine with hot water and steam; HEAT-TREATED BY BREWING; spawn grains send threads through the grounds; THREADS MOVE IN FIRST) | R2 | No temperatures or method steps |
| Mixed with straw and spawn, the bags turn white (GROUNDS, STRAW, SPAWN join one bag; it whitens; WEEKS LATER: WHITE) | R2, R3 | High-level substrate only |
| Then oyster mushrooms burst out for restaurants (clusters burst from holes; plated mushrooms; RESTAURANTS) | R1 | Buyer as stated by the farm |
| Say 150 kilos sell for ₹18,000 (ASSUMED; crates; 150 KG; PER KG ₹120; ₹18,000 · 200 BAGS · 150 KG × ₹120) | R4, R5 | "Say", ASSUMED tag |
| After spawn, bags, collection, labour and room, about ₹5,000 is left (ASSUMED; ₹18,000 bar: SPAWN + BAGS ₹7,000, COLLECTION ₹1,000, LABOUR ₹3,000, GROW ROOM ₹2,000; LEFT ≈ ₹5,000) | R2, R4; assumptions | Bar to scale; labels left of the right-side controls |
| Join WastePaisa and put your scrap to use | accepted CTA; `assets/listing.json` | No invented feature or payout |

## Storyboard (Scrap Shop X-ray, smooth 30 fps; point-cloud shop persists; key light per scene; 0.35 s dissolve + depth push)
| Section | Time | Scene |
|---|---|---|
| Hook (frame 0) | 0–2.25 s | Café cup pours grounds into a white-laced grow bag; three oyster clusters burst from its holes; big caption from frame 0 |
| Proof | 2.25–6.3 s | Three shelves of grow bags pop in and fruit (2.5–4.6); ROTTERDAM FARM · 26,693 KG MUSHROOMS card (4.3) |
| Question | 6.3–7.6 s | A heap of used grounds; "?" on "why" (6.5) |
| Mechanism: brewing | 7.6–11.6 s | Espresso machine: hot water and steam through the grounds (7.79); HEAT-TREATED BY BREWING on "heat" (8.45); the spent puck; spawn grains send white threads through it (9.62–11.3), THREADS MOVE IN FIRST (10.1) |
| Mechanism: bag | 11.6–14.6 s | GROUNDS (11.83), STRAW (12.19) and SPAWN (12.55) fly into one clear bag; it turns from brown to white (13.0–14.3), WEEKS LATER: WHITE on "white" (13.77) |
| Buyer | 14.6–17.6 s | Oyster clusters burst from four holes (15.4–16.4); a plate of mushrooms and RESTAURANTS on "restaurants" (16.38) |
| Payoff: sales (assumed) | 17.6–21.6 s | ASSUMED; crates of mushrooms stack; 150 KG (18.79); PER KG ₹120 tag on "sell" (19.33); ₹18,000 pops on the figure (19.96) |
| Payoff: profit (assumed) | 21.6–27.0 s | ₹18,000 bar: SPAWN + BAGS (22.0), COLLECTION (23.08), LABOUR (23.74), GROW ROOM (24.22); LEFT ≈ ₹5,000 on "five thousand" (25.21) |
| CTA | 27–30 s | Accepted English end card: icon, WastePaisa wordmark, "Put your scrap to use", mascot waves. Voice CTA 27.2–29.68 |

## QA (final export)
- **Disk and decode:** 24 GB free at the start. **ffprobe:** **30.000000 s**; H.264 High **yuv420p 1080×1920**, 30/1, **900** frames; AAC-LC
  48 kHz stereo, duration_ts **1,440,000**.
- **Decode, loudness, clipping:**
  - Whole decode exited 0 with 0 bytes of errors.
  - Loudness **−15.0 LUFS**, true peak **−1.4 dBFS**, LRA 2.7 LU.
  - Sample peak −1.45 dBFS, flat factor 0 (no clipped runs).
- **Captions** (900 frames logged, `qa/caption-bounds.json`): ink **x 105.6–894.4**, **y 293.5–456.5** (inside the brief's upper band,
  y ~280–460), at most 2 lines; the hook caption is present at frame 0.
- **Timing and intelligibility** (ASR only; no listening possible in this cloud session; `qa/asr.txt`):
  - Vosk: mean word accuracy 0.956; L1, L4, L5 and L7 1.00; onsets and offsets within ±0.03 s. Misses are short function words (on →
    "an", in → "and", "a hundred" → "one hundred") and the brand.
  - faster-whisper small: matches the script word for word apart from the brand spelling.
- **Text scans:** no Devanagari and no warning/disposal wording in narration, captions, on-screen labels or the post text.
- **Fixes:**
  - Script: shortened from 30.9 s of speech; "Why coffee?" reworded after Whisper heard "White coffee".
  - Captions: the hook caption (x 88–912) and an L4 line (x 92–908) overflowed. L4 was re-split, and an auto-shrink that triggers only
    above 790 px fixed the hook.
  - Stills: the hook bag was tinted tan so the coffee shows through the threads, and the café cup was enlarged.
- **Visual review:**
  - Stills of every scene in two rounds.
  - 51 transition and representative frames decoded from the export, covering every cut (`qa/contact-transitions.png`).
  - A full sheet every 1.25 s (`qa/contact-full.png`).
  - The frame-zero thumbnail.
- **Limits:**
  - No watched or listened check: two ASR engines, level meters and decoded frames only.
  - The crop economics are assumptions. The per-bag cost and yield come from ICAR-DMR's bag (R4) and the price from one ICAR-reported
    grower (R5), not from a coffee-grounds farm in India.
  - ICAR-DMR's own rate page and ICAR Krishi could not be reached.
  - The reference reel remains unviewed.
  - The Desktop/video-review folder isn't reachable from this cloud session; the MP4 and thumbnail are delivered as chat attachments and
    in the repo, and production files stay outside any review folder.

## Provenance and licences
- Original Canvas2D code (this repo); the accepted renderer is reused. Cup, bags, mushrooms and machines are generic drawings with no
  brands.
- Kokoro-82M is Apache-2.0 and kokoro-onnx is MIT; espeak-ng G2P (GPL-3.0) was used as a tool, not shipped.
- Vosk and its English model are Apache-2.0; faster-whisper is MIT.
- Baloo 2 is OFL. The app icon is from the approved assets.
- Music and SFX are original (`education/pilot-01/audio/synth.py`).
- Models and caches stay in the scratchpad and are not committed.
