# Sources: CalMeter English 30 s english-37 (oats, rolled vs plain instant: about the same protein and fibre per 40 g dry; the sugar in a flavoured packet, "SAME / OAT?"), retrieved 2026-12-13

## Topic note
Batch 37 asked: "Why frozen peas and fresh peas can have similar protein and fiber." Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace. The topic repeats two delivered episodes:
- **english-29** (`context/44-production-30s-english29-frozen-peas.md`, 2026-12-02) was frozen vs fresh peas, "FROZEN BUT SWEET?". Its narration already made the requested point: "Nutrition barely changes: about eighty calories per hundred grams, frozen or fresh."
- **english-14** (`context/28-production-30s-english14-edamame.md`, 2026-11-14) was green peas vs edamame, with protein per 100 g as a central number.
So frozen vs fresh peas would repeat both the food and the "nutrition barely changes" conclusion.

I replaced it with a substantially different, verified topic in the same genre (two forms of one food that look different but give about the same protein and fibre per comparable plain portion): **oats, rolled vs plain instant**.
- New food: oats were never a delivered episode. They appear only as idea 6 in `08-educational-strategy.md` ("100 g of raw oats: carbs, fibre and protein stacked up") and as a **cancelled oats feedback round (2026-11-02) that was never published**; the context notes say nothing from it is used, and nothing from it is used here.
- New mechanism: processing (steaming time and how thin the flakes are rolled), not freezing. The useful payoff is new too: the real difference between packets is added sugar in flavoured ones, not protein or fibre.
- Kept from the brief: comparable plain portions (40 g dry each), verified data, tactile food characters (oat flakes and groats with faces and arms), the CTA "Track your nutrition with CalMeter."
- Partial overlaps disclosed: english-14 and english-29 (two forms of one food compared per portion), english-13 (dry grain weights), english-15 (honey: sugar).

## Sources
1. **USDA FoodData Central, SR Legacy, "Cereals, oats, regular and quick, not fortified, dry", FDC ID 173904 (NDB 08120).** SR28 common name: "oatmeal, old-fashioned oats, rolled oats".
   - Per 100 g: protein 13.15 g (n = 4), dietary fibre 10.1 g (n = 4), sugars 0.99 g (n = 4), sodium 6 mg, energy 379 kcal (calculated). Portion: 1 cup = 81 g.
   - https://fdc.nal.usda.gov/food-details/173904/nutrients
2. **USDA FoodData Central, SR Legacy, "Cereals, oats, instant, fortified, plain, dry", FDC ID 171661 (NDB 08122).**
   - Per 100 g: protein 11.92 g (n = 4), dietary fibre 10.0 g (n = 2), sugars 1.50 g (n = 2), sodium 220 mg, iron 24.7 mg (fortified), energy 362 kcal (calculated). Portion: 1 packet = 28 g.
   - https://fdc.nal.usda.gov/food-details/171661/nutrients
3. **USDA FoodData Central, SR Legacy, branded instant oatmeal, maple and brown sugar, dry, FDC ID 173907 (NDB 08130).**
   - Per 100 g: sugars 30.02 g (n = 3), protein 9.20 g, fibre 7.2 g, sodium 506 mg. Portion: 1 packet = 43 g.
   - https://fdc.nal.usda.gov/food-details/173907/nutrients
   - The video and caption say only "a maple one" / "maple packet"; no brand is named or shown.
4. **Harvard T.H. Chan School of Public Health, The Nutrition Source, "Oats".** https://nutritionsource.hsph.harvard.edu/food-features/oats/ (fetched 2026-12-13, HTTP 200)
   - Rolled or old-fashioned: "Oat groats that have been steamed, rolled and flattened into flakes, and then dried to remove moisture so they are shelf-stable."
   - Quick or instant: "Oat groats that are steamed for a longer period and rolled into thinner pieces so that they can absorb water easily and cook very quickly."
   - "Generally, less-processed oats such as steel-cut take 25-30 minutes to cook, whereas instant oats take 1-2 minutes."
   - "Be aware that many brands of instant oats come sweetened or flavored, so be sure to check the ingredients for no added sugar."
   - Also on the page, disclosed and not used in the narration: "Although the nutritional content between steel-cut and instant oats is relatively similar, their effects on blood sugar are not." and the glycemic-load sentences.

Not used: a Whole Grains Council page returned HTTP 404 and was discarded.

## Supporting files
- `research/sr28-oats-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows for 08120, 08122 and 08130 (from `sr28asc.zip`).
- `research/fdc-oats-key-values.json`: the same foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`. The values match SR28 (FDC rounds protein to 13.2 and 11.9 g, and sugars to 30.0 g).
- `research/oats-types-excerpts-2026-12-13.txt`: nine verbatim sentences from source 4, each checked as an exact substring of the saved page text, with the page's sha256.
- `research/oats-calculations.txt`: every calculation, plus what is not claimed.

## Licences and use
USDA data is public domain. The Harvard page is quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Rolled oats or instant: which packs more protein and fibre?" ("SAME / OAT?" on frame 0; a flake pressed under a roller; "ROLLED", "INSTANT", "WHO PACKS MORE?") | question | none | none |
| "It's nearly a tie." ("≈ TIE!") | summary of the rows below | see below | 1, 2 |
| "Per forty grams dry, USDA lists about five grams of protein and four of fibre in each." ("PER 40 g DRY", "USDA", "PROTEIN", "FIBRE"; two bowls on scales counting to 40 g; gram blocks, 1 block = 1 g, with chips "5.3 g" / "4.8 g" protein and "4.0 g" / "4.0 g" fibre; "≈ SAME") | measured + calculated | protein 40 × 13.15 % = 5.26 g vs 40 × 11.92 % = 4.77 g; fibre 4.04 g vs 4.00 g | 1, 2 |
| "Same oat. Instant is steamed longer and rolled thinner, so it cooks in a minute or two." ("SAME OAT", "STEAMED LONGER", "ROLLED THINNER", "1–2 MIN"; two groats, steam, steel roller pairs with a wide and a narrow gap, a stopwatch) | published description | instant: steamed longer, rolled thinner; 1–2 minutes | 4 |
| "The catch: flavoured packets. A maple one has about thirteen grams of sugar." ("THE CATCH", "FLAVOURED", "MAPLE PACKET", "13 g SUGAR!"; a packet tears open and pours sugar; chip "13 g") | measured + calculated | 43 g × 30.02 % = 12.9 g | 3 (and 4: many instant brands come sweetened or flavoured) |
| "Plain oats? Under one." ("PLAIN?", "PLAIN OATS", "UNDER 1 g"; chip "< 1 g") | measured + calculated | rolled 40 g: 0.40 g; plain instant packet 28 g: 0.42 g; plain instant 40 g: 0.60 g | 1, 2 |
| "Pick your speed, and keep it plain." ("PICK YOUR SPEED", "KEEP IT PLAIN ✓") | payoff (from the rows above) | none | 1–4 |

## Assumptions stated
- 40 g dry is a comparable plain portion for both: about half a cup of rolled oats (81 g per cup) and close to one and a half 28 g plain instant packets. Both are compared at the same 40 g.
- "About five grams of protein … in each" covers 5.26 g and 4.77 g; the chips show both to one decimal. "Four of fibre" covers 4.04 g and 4.00 g.
- "It's nearly a tie" refers to protein and fibre only. Rolled has about 0.5 g more protein per 40 g.
- The flavoured packet is one USDA row (maple and brown sugar). "About thirteen grams" rounds 12.9 g. Flavours and brands vary.
- "Under one" means under one gram of sugar per plain portion (0.40–0.60 g, depending on the row and portion); this is the oats' own sugar, with nothing added.
- "In a minute or two" is Harvard's general cook time for instant oats; the page also says to follow package directions.

## Cross-checks
- SR28 ASCII and the FDC SR Legacy JSON give the same values for all three foods.
- Harvard's statement that the nutritional content of oat types is relatively similar agrees with the USDA rows (protein and fibre within about 0.5 g per 40 g).

## Drawings
- **To scale / exact:** the gram blocks (1 block = 1 g, the top block cut to the fraction: 5.26, 4.77, 4.04, 4.00), the chips "5.3 g", "4.8 g", "4.0 g", "13 g" and "< 1 g", and the scale readouts (counting up to 40 g).
- **Illustrative:** the oat flakes, groats, bowls, packet and sugar heap; rim thickness (thick rolled vs thin instant) as a picture of "rolled thinner"; the steam, the roller pairs and their gaps, the ring timers and the stopwatch; the size of the sugar heap; the faces and arms. The flake pressed under a roller on frame 0 is a picture of flaking, not a factory diagram.

## Not claimed
- That rolled and instant oats are identical in every way: the plain instant row is fortified (iron, calcium) and has added sodium (220 vs 6 mg per 100 g), and Harvard notes different effects on blood sugar.
- Any glycemic, blood-sugar or other health effect.
- Any brand comparison, or that every flavoured packet has 13 g of sugar.
- Steel-cut oats (not in SR Legacy), cooked weights, or anything about toppings.
- Calories (379 vs 362 kcal per 100 g dry are in the research notes but not used).
