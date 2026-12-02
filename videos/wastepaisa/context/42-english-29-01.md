# 42 · english-29 episode 01: "Can leftover beer grain sell again?" (brewers' spent grain → sugar gone, protein and fibre stay → ~80 % water dried off → milled flour → bakers, English)

Batch `2026-12-02-english-29` (authorised 2 Dec 2026).
- **Rules applied:**
  - The Published-apps rules, the 2026-11-15 FIRST-FRAME rule and the 2026-11-17 live feedback: opportunity-first, zero warnings, a
    clean script, stronger motion, CTA and style kept.
  - The 2026-11-19 layout rules: upper captions in y ~280–460, at most one short headline besides the spoken caption, vital information
    left of the right-side platform controls.
  - **From this brief:**
    - A documented operator and buyer; revenue kept apart from profit.
    - Frame zero and thumbnail: a scoop of wet grain pours into a split-screen bag of flour, "THIS SELLS AGAIN?".
    - Deliberate thumbnail art direction: one dominant subject, bold silhouette, tonal separation, strong depth, restrained brand palette,
      and a 2–5 word hook readable at 160 px.
    - Two frame-zero candidates compared at phone-grid size, exporting only the winner. The opening scene pays off the thumbnail.
- **Language:** English narration and English captions only; every line was synthesised fresh.
- **Renderer and style:** the accepted **Scrap Shop X-ray** recipe (B), copied from `production/30s/2026-12-01-english-28/src/scene.html`
  (with the english-27 caption auto-shrink). Mascot (simple open-lid can), palette, voice, soundtrack style and CTA are unchanged.
- **New:**
  - Props: two hero compositions; wet grain flakes and heaps; a steel scoop; a grain stream; flour dust; brewery tanks; a barley-kernel
    cutaway in hot mash with sugar leaving; a water gauge and dryer; a stone mill; sacks and flour bags; a loaf; a cost bar.
  - Eight scenes.
- **Copy:** this file is also in the output folder as `PRODUCTION-NOTES.md`.

## Deliverables
- Video: `videos/wastepaisa/production/30s/2026-12-02-english-29/wastepaisa-30s-english29-01.mp4`
  SHA-256 `c5f1e649de496ca34e519f388e69f9660d30522991b9dfb111ac897313ed312e` · 11,922,121 bytes.
- Thumbnail (separate 1080×1920 PNG = the winning frame-zero composition B, hook "THIS SELLS AGAIN?"):
  `videos/wastepaisa/production/30s/2026-12-02-english-29/wastepaisa-30s-english29-01-thumbnail.png`
  SHA-256 `307e079954ff7ce9635c2a94059917bdcea69feb892a1b93830f962b77b4620f` · 1,668,885 bytes.
- Thumbnail comparison evidence: `qa/thumbnail-candidates-160px.png` (both candidates and four recent thumbnails at 160 px wide).

## Start state, environment rebuild, identity and topic decision
- **Start state:**
  - `cumbersomeamir/animations`, branch `claude-video/wastepaisa`, clean and in sync at b4c3ac6 (english-28).
  - No render was active. No `2026-12-02-english-29` folder existed. Disk was checked first: 59 GB free.
- **Environment rebuild:** the container had restarted and the scratchpad was empty, so the toolchain was rebuilt.
  - Reinstalled: the Kokoro venv (kokoro-onnx 0.6.1 with the model-files-v1.0 weights), the Vosk lgraph model, faster-whisper `small`,
    pilot-01's npm fonts (`npm ci`), and the ASR, contact-sheet and Whisper helper scripts.
  - The rebuilt voice was checked against the approved one: english-28's lines re-synthesised **bit-identical** (all 8 WAVs equal), so
    the voice is unchanged.
- **Identity:** commits are authored as Claude (noreply@anthropic.com) through this session's repo-scoped GitHub access. The mapped
  account (info@tensorblue.com) cannot be verified independently from inside the container.
- **Topic kept (fresh):** "How brewers' spent grain becomes flour a business can sell".
  - Every context file was searched for spent grain, brewer, brewery, beer, malt, okara and flour: no earlier topic.
  - It differs from english-28 (banana-trunk fibre): the material is a food by-product, the mechanism is drying a wet mash and milling
    it, and the buyer is bakeries.
- **Instagram reference** https://www.instagram.com/p/DfX3COQhs7s/: not re-attempted; the reel remains unviewed.

## Thumbnail and frame zero: two candidates, compared at phone-grid size
- **Candidate A (split screen):**
  - Left half: a dark brewery side with a fermenter and a wet-grain heap. Right half: a lit bakery side with a kraft flour bag.
  - A scoop at the orange seam pours grain that turns to flour as it crosses.
- **Candidate B (one dominant subject):**
  - A large kraft flour bag whose front is a split window: wet, glossy spent grain on the left and flour on the right, divided by a
    glowing orange line.
  - A steel scoop pours wet grain into its mouth. Brewery tanks recede in a dark vignette behind a warm rim light.
- **Comparison:** both thumbnails, with the hook "THIS SELLS / AGAIN?" (168 / 210 px type), were scaled to 160 px wide and tiled with the
  english-25 to english-28 thumbnails as a phone feed (`qa/thumbnail-candidates-160px.png`).
  - At that size, B reads as a single bold silhouette with the strongest tonal separation (dark grain against white flour inside one
    shape).
  - In A, the tank, heap, scoop and bag compete and each reads small.
  - The hook is legible in both and larger than in any earlier thumbnail.
- **Winner: B.** Only B was exported as the thumbnail and used for frame zero (`HERO_PICK = 'B'`). A appears only in the 160 px evidence
  sheet.
- **Frame 0 of the video:** composition B, with the caption "Can leftover beer grain sell again?" from frame 0 and the voice at 0.10 s.
- **Payoff:** during the hook (0.4–2.0 s) the split line sweeps so the flour side grows. The next line answers the question: a Bengaluru
  startup mills it into flour for bakers.
- **Truthful:** spent grain is dried and milled into flour that bakers use (R1, R2).

## Final script (English narration = captions) · 64 words before the CTA, 29.6 s including the CTA
| Line | Time (s) | Caption text (spoken form where different) |
|---|---|---|
| L1 | 0.10–1.94 | Can leftover beer grain sell again? (big hook caption, on screen from frame 0) |
| L2 | 2.25–5.47 | A Bengaluru startup mills it into flour for bakers. |
| L3 | 5.79–8.70 | Brewing takes the sugar but leaves protein and fibre. (TTS "fiber") |
| L4 | 9.02–12.26 | It's about 80% water, so it's dried, then milled. (spoken "eighty percent") |
| L5 | 12.58–16.62 | A hundred kilos of wet grain make about twenty kilos of flour. |
| L6 | 16.94–21.58 | At ₹150 a kilo, that's ₹3,000 in sales. (spoken "a hundred and fifty rupees … three thousand rupees") |
| L7 | 21.89–26.82 | After drying, collection, labour, packing and machines, about ₹500 is left. (TTS "labor … five hundred") |
| L8 | 27.20–29.68 | Join WastePaisa and put your scrap to use. (accepted CTA, verbatim) |

Draft-stage changes:
- The money lines were shortened to fit the CTA.
- Whisper transcribed "about twenty of flour" as "20 a flower", so it became "about twenty kilos of flour".
- The "Yes:" opener of L2 was dropped to make room.

## Research (accessed 2 Dec 2026). Facts, listings and assumptions are kept apart
- **R1, The Better India, Shivani Gupta, 16 Oct 2023** (secondary reporting with operator and buyer quotes):
  https://thebetterindia.com/332299/bengaluru-chef-elizabeth-yorke-upcycles-brewery-byproducts-into-sustainable-food-items
  - The operator is Elizabeth Yorke (Saving Grains, Bengaluru): "We take spent grain to our facility where we dry and process it into
    different products like flours, cookies, granola, and biscuits. Technically… this grain is produced for free in the city."
  - She upcycled 1,200 kg of spent grain in FY 2022–23. Bengaluru has over 60 microbreweries producing about 12,000 kg of grain by-products a
    day, "often repurposed as cattle feed or accumulating in landfills".
  - The buyer is the bakery Loafer & Co ("Brewers Toast" loaf). Founder Pranav Ullal: "We substitute a part of regular flours with spent
    grain flour… ranging from 5 to 30 percent."
  - Source for L2 and the bakery card.
- **R2, Saving Grains website (operator, primary):** https://www.savinggrains.in/
  - "High Fibre Atta… ₹199.00 per 1 Kilogram" (listed out of stock when accessed), and granola "crafted from 50% Brewers Spent Grain".
  - The operator's own retail price for spent-grain flour. The episode assumes a lower ₹150/kg trade price to bakers.
- **R3, "Nutritional Value of Brewer's Spent Grain and Consumer Acceptance of Its Value-Added Food Products", Foods 14(16): 2900 (MDPI,
  2025)** (peer-reviewed; publisher page): https://www.mdpi.com/2304-8158/14/16/2900/htm
  - Brewing extracts fermentable sugars, "leaving behind nutrient-rich BSG". BSG "constitutes approximately 85% of brewing waste" and is
    "high in moisture (80%)".
  - "BSG is composed of 60% carbohydrates (of which 50% dietary fiber), 10% lipids, and 30% proteins" (dry basis); it is traditionally
    used as livestock feed.
  - Source for L3, L4 and the "PROTEIN ≈30%", "FIBRE ≈50%" and "80% WATER" labels. The yield in L5 follows from 80 % water: 100 kg wet ≈
    20 kg dry matter.
- **R4, Lynch, Steffen and Arendt, "Brewers' spent grain: a review with an emphasis on food and health", J. Inst. Brewing (2016)** (UCC
  repository abstract): https://research.ucc.ie/en/publications/brewers-spent-grain-a-review-with-an-emphasis-on-food-and-health/
  - "BSG is rich in fibre and protein and, to date, the main use… has been as an animal feed."
- **Not reachable, or not used:**
  - PMC review pages returned a reCAPTCHA, which was not bypassed.
  - The University of Florida extension page (wet brewers' grains are 20–32 % dry matter) was in a redirect loop and was seen only in a
    search snippet.
  - The Springer PDF was blocked.

### Illustrative day (on screen as "ASSUMED"): 100 kg of wet grain from one brewery
| Item | ₹ | Basis |
|---|---|---|
| Wet spent grain, 100 kg | 0 | R1 ("produced for free") |
| Collection trip | 300 | assumption |
| Drying (≈ 78 kg of water evaporated in an electric tray dryer, ≈ 110 kWh) | 1,000 | R3 (80 % water); assumption |
| Labour | 800 | assumption |
| Packing | 200 | assumption |
| Machines: dryer + flour mill ≈ ₹2 lakh over ~3 years × 300 days, plus upkeep | 200 | assumption |
| **Costs per day** | **2,500** | arithmetic |
| **Output:** ≈ 20 kg flour (≈ 20 kg dry matter at ~8 % moisture, minus sieving and handling losses) | — | R3; assumption |
| **Revenue:** 20 kg × ₹150/kg (trade price to bakers, below R2's ₹199/kg retail) | **3,000** | R2; assumption |
| **Left before overheads** | **≈ 500** | arithmetic; about 17 % of revenue |
- **Revenue vs profit:** ₹3,000 is what bakers pay (revenue); about ₹500 a day is left after drying, collection, labour, packing and the
  machines.
- **Not modelled:** food-business licensing and lab tests, rent, GST, delivery to bakers, unsold stock and grain that cannot be dried the
  same day. No income is promised.

## Source-to-claim map
| Claim (spoken or on screen) | Sources | Safeguard |
|---|---|---|
| Can leftover beer grain sell again? (frame zero B: scoop pours wet grain into a split-window flour bag) | R1, R2 | Question; answered by L2 |
| A Bengaluru startup mills it into flour for bakers (brewery tank → DRY + MILL → FLOUR bag; card BENGALURU BAKERY BREAD · 5–30% SPENT-GRAIN FLOUR · Loafer & Co · Brewers Toast) | R1 | Operator named in notes; bakery named as reported |
| Brewing takes the sugar but leaves protein and fibre (barley kernel in HOT MASH; sugar crystals drift out, SUGAR OUT; PROTEIN ≈30%, FIBRE ≈50%, dry basis) | R3 | "≈", basis stated |
| It's about 80% water, so it's dried, then milled (gauge 80% WATER; water evaporates, DRIED; stone mill, MILLED) | R3 | "about" |
| A hundred kilos of wet grain make about twenty kilos of flour (100 KG WET sack → ≈20 KG FLOUR bag) | R3 (derived) | "about", "≈" |
| At ₹150 a kilo, that's ₹3,000 in sales (ASSUMED; flour bags; TO BAKERS; PER KG ₹150; ₹3,000 · 20 KG × ₹150 · SALES) | R2; assumption | ASSUMED tag; below the listed ₹199 |
| After drying, collection, labour, packing and machines, about ₹500 is left (ASSUMED; ₹3,000 bar: DRYING ₹1,000, COLLECTION ₹300, LABOUR ₹800, PACKING ₹200, MACHINES ₹200; LEFT ≈ ₹500) | assumptions | Bar to scale; labels left of the right-side controls |
| Join WastePaisa and put your scrap to use | accepted CTA; `assets/listing.json` | No invented feature or payout |

## Storyboard (Scrap Shop X-ray, smooth 30 fps; point-cloud shop persists; key light per scene; 0.35 s dissolve + depth push)
| Section | Time | Scene |
|---|---|---|
| Hook (frame 0) | 0–2.1 s | Composition B: scoop pours wet grain into the split-window flour bag; the split line sweeps so the flour side grows (0.4–2.0); big caption from frame 0 |
| Proof: operator and buyer | 2.1–5.6 s | BREWERY tank; grain flies to a DRY + MILL unit (3.54); FLOUR bag (4.23); bakery card on "bakers" (4.83) |
| Mechanism: sugar | 5.6–8.85 s | Barley kernel in HOT MASH; sugar crystals drift out, SUGAR OUT (6.54); PROTEIN ≈30% (7.56), FIBRE ≈50% (8.16) |
| Mechanism: water | 8.85–12.4 s | Gauge 80% WATER on "eighty percent" (9.44); water steams off as it dries, DRIED (10.82); stone mill turns flour out, MILLED (11.75) |
| Yield | 12.4–16.78 s | 100 KG WET sack (12.64); arrow; ≈20 KG FLOUR bag on "twenty kilos" (15.22) |
| Payoff: sales (assumed) | 16.78–21.73 s | ASSUMED; flour bags and a loaf, TO BAKERS; PER KG ₹150 (18.47); ₹3,000 pops on the figure (19.64) |
| Payoff: profit (assumed) | 21.73–27.0 s | ₹3,000 bar: DRYING (22.19), COLLECTION (22.85), LABOUR (23.57), PACKING (24.23), MACHINES (24.77); LEFT ≈ ₹500 on "five hundred" (25.61) |
| CTA | 27–30 s | Accepted English end card: icon, WastePaisa wordmark, "Put your scrap to use", mascot waves. Voice CTA 27.2–29.68 |

## QA (final export)
- **Disk and decode:** 59 GB free at the start. **ffprobe:** **30.000000 s**; H.264 High **yuv420p 1080×1920**, 30/1, **900** frames; AAC-LC
  48 kHz stereo, duration_ts **1,440,000**.
- **Decode, loudness, clipping:**
  - Whole decode exited 0 with 0 bytes of errors.
  - Loudness **−15.0 LUFS**, true peak **−1.3 dBFS**, LRA 2.8 LU.
  - Sample peak −1.33 dBFS, flat factor 0 (no clipped runs).
- **Captions** (900 frames logged, `qa/caption-bounds.json`): ink **x 106.6–893.4**, **y 299.5–450.5**, at most 2 lines; the hook
  caption is present at frame 0.
- **Thumbnail check:**
  - The exported thumbnail is composition B plus the hook. Frame 0 of the export matches it in the bag region (mean absolute pixel
    difference 1.5/255; the remaining difference is caption versus hook text).
  - At 160 px wide the hook "THIS SELLS AGAIN?" stays legible (`qa/thumbnail-candidates-160px.png`).
- **Timing and intelligibility** (ASR only; no listening possible in this cloud session; `qa/asr.txt`):
  - Vosk: mean word accuracy 0.967; L1–L4 and L7 1.00; onsets and offsets within ±0.03 s.
  - faster-whisper small: matches the script apart from "Bangalore" for "Bengaluru", "grains" for "grain", "in" for "and", and the
    brand spelling.
- **Text scans:** no Devanagari and no warning/disposal wording in narration, captions, on-screen labels or the post text.
- **Fixes:**
  - Environment: the scratchpad toolchain was rebuilt after a container restart, and the voice was verified bit-identical.
  - Script: "twenty of flour" (heard as "a flower") reworded; L2's "Yes:" dropped for timing.
  - Stills: the sugar shot's kernel read as a plain oval and was redrawn as a pointed, ridged barley grain in a hot-water mash.
  - Hook: the split line now sweeps so the flour side grows, paying off the thumbnail's promise.
- **Visual review:**
  - Two thumbnail candidates compared at full size and at 160 px.
  - Stills of every scene in two rounds.
  - 48 transition and representative frames decoded from the export, covering every cut (`qa/contact-transitions.png`).
  - A full sheet every 1.25 s (`qa/contact-full.png`).
- **Limits:**
  - No watched or listened check: two ASR engines, level meters and decoded frames only.
  - The operator and buyer facts come from journalism (R1) and the operator's own site (R2). The day economics are assumptions; the
    drying-energy figure in particular is an estimate.
  - PMC and the University of Florida extension page could not be read (reCAPTCHA not bypassed; redirect loop).
  - The reference reel remains unviewed.
  - The Desktop/video-review folder isn't reachable from this cloud session; the MP4 and thumbnail are delivered as chat attachments and
    in the repo, and production files stay outside any review folder.

## Provenance and licences
- Original Canvas2D code (this repo); the accepted renderer is reused. Bags, grain, tanks and machines are generic drawings. "Loafer &
  Co · Brewers Toast" appears only as a reported buyer on a text card, with no logo.
- Kokoro-82M is Apache-2.0 and kokoro-onnx is MIT; espeak-ng G2P (GPL-3.0) was used as a tool, not shipped.
- Vosk and its English model are Apache-2.0; faster-whisper is MIT.
- Baloo 2 is OFL. The app icon is from the approved assets.
- Music and SFX are original (`education/pilot-01/audio/synth.py`).
- Models and caches stay in the scratchpad and are not committed.
