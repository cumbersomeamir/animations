# Sources: CalMeter English 30 s english-38 (canned red kidney beans: whole can vs drained vs rinsed; much of the sodium is in the liquid, most of the protein stays, "DRAIN / THE SALT?"), retrieved 2026-12-14

## Topic note
Batch 38 asked for "Whole oats versus cooked oatmeal by dry-equivalent portion", showing water uptake. Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace. The topic repeats delivered work:
- **english-13** (`context/27-production-30s-english13-rice.md`, 2026-11-13) was dry vs cooked rice by the same original portion: "water changed the number". Oats dry vs cooked is the same mechanism (water uptake makes per-100 g numbers drop) with a different grain.
- The same request type was already replaced twice for this reason: batch 27 (dry vs cooked lentils, `context/42-…`) and batch 36 (dry vs cooked pasta, `context/51-…`).
- **english-37** (`context/52-production-30s-english37-oats-rolled-instant.md`, 2026-12-13, yesterday) was about oats.

I replaced it with a verified topic in the same genre (water in the kitchen changes what you log, compared on a fair portion): **canned red kidney beans, whole can vs drained vs rinsed**.
- New food: kidney beans (and pinto beans) were never an episode. `git grep` finds "kidney" only in unrelated code (a pilot prop's "kidney arch" curve), and "rinse" nowhere in the delivered episodes.
- New mechanism and payoff: the canning liquid carries sodium. Pouring it off removes nearly half of the whole can's sodium (USDA rows), rinsing trims a little more, and most of the protein stays with the beans. The action ("drain and rinse") is new to the feed.
- Kept from the brief: water and portions (whole can with its liquid vs drained beans from one can), playful tactile characters (kidney beans with faces and arms), verified data, the CTA "Track your nutrition with CalMeter."
- Partial overlaps disclosed:
  - english-36 (broccoli: a nutrient leaving with the water). That was a wanted vitamin lost while cooking; here an unwanted mineral is poured off a ready-made product.
  - english-27 (sodium, bread vs chips).
  - english-33 (canned foods: salmon vs tuna).
  - english-10 and Hindi #04 (chickpeas, another legume).
  - english-13 (water and portion).

## Sources
1. **USDA FoodData Central, SR Legacy, "Beans, kidney, red, mature seeds, canned, solids and liquids", FDC ID 175195 (NDB 16034).**
   - Per 100 g: sodium 256 mg (n = 5, SE 27.1, range 202–339), protein 5.22 g (n = 48), water 77.96 g, energy 81 kcal (calculated).
   - Portions: 1 can = 436 g (n = 4), 1 cup = 256 g.
   - https://fdc.nal.usda.gov/food-details/175195/nutrients
2. **USDA FoodData Central, SR Legacy, "Beans, kidney, red, mature seeds, canned, drained solids", FDC ID 174285 (NDB 16145).**
   - Per 100 g: sodium 231 mg (n = 4, SE 28.3, range 179–298), protein 7.98 g (n = 4), water 68.11 g, energy 124 kcal (calculated).
   - Portion: 1 can drained solids = 266 g (n = 4).
   - https://fdc.nal.usda.gov/food-details/174285/nutrients
3. **USDA FoodData Central, SR Legacy, "Beans, kidney, red, mature seeds, canned, drained solids, rinsed in tap water", FDC ID 175243 (NDB 16335).**
   - Per 100 g: sodium 208 mg (n = 4, SE 26.5, range 164–274), protein 8.12 g (n = 4), water 68.86 g.
   - Portion: 1 cup rinsed solids = 158 g. No can weight is listed.
   - https://fdc.nal.usda.gov/food-details/175243/nutrients
4. **American Heart Association, "How to Reduce Sodium".** https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sodium/how-to-reduce-sodium (fetched 2026-12-14, HTTP 200; page "Last Reviewed: Jan 5, 2024")
   - "Drain and rinse canned beans and vegetables. This can help cut the sodium by up to 40%."
5. **U.S. Food and Drug Administration, "Sodium in Your Diet".** https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet (fetched 2026-12-14, HTTP 200; "Content current as of: 03/05/2024")
   - "Rinse sodium-containing canned foods, such as beans, tuna, and vegetables before eating. This removes some of the sodium."

Not used: a journal page (Taylor & Francis) and a CDC page returned HTTP 403, and a MyPlate page did not connect. A MedlinePlus page fetched in the search was unrelated.

## Supporting files
- `research/sr28-kidney-bean-rows.txt`:
  - SR28 FOOD_DES, WEIGHT and NUT_DATA rows (protein, energy, water, sugars, fibre, potassium, sodium) for 16034, 16145 and 16335, from `sr28asc.zip`.
  - Reference rows: low-sodium kidney beans (16337) and pinto beans (16044, 16146, 16345).
- `research/fdc-kidney-bean-key-values.json`: the same three foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`. The values match SR28; FDC rounds water to 78.0, 68.1 and 68.9 g.
- `research/sodium-rinse-excerpts-2026-12-14.txt`: the AHA and FDA sentences, each checked as an exact substring of the saved page text, with each page's sha256.
- `research/beans-sodium-calculations.txt`: every calculation, plus what is not claimed.

## Licences and use
USDA data is public domain. The AHA and FDA pages are quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Canned beans: where's the salt hiding?"<br>On screen: "DRAIN / THE SALT?" on frame 0; a tipped can pours brine through a colander; salt cubes ride the stream. | question | none | none |
| "A lot of it is in the liquid."<br>On screen: "IN THE LIQUID!" | summary of the rows below | see below | 1, 2 |
| "USDA lists a whole can of kidney beans, liquid included, at about eleven hundred milligrams of sodium."<br>On screen: "USDA", "WHOLE CAN", "+ LIQUID", "≈ 1,100 mg", "SODIUM"; the can on a scale reading 436 g; 11 salt cubes, "1 CUBE ≈ 100 mg". | measured + calculated | 436 g × 256 mg / 100 g = 1116 mg | 1 |
| "Drained, the beans hold about six hundred."<br>On screen: "DRAINED", "≈ 600 mg"; 6 of the 11 cubes stay on the beans in the colander. | measured + calculated | 266 g × 231 mg / 100 g = 614 mg | 2 |
| "Nearly half pours away."<br>On screen: "NEARLY HALF", "POURS AWAY"; 5 cubes drop into the bowl of liquid, which slides away. | calculated | (1116 − 614) / 1116 = 45 % | 1, 2 |
| "Rinse them, and USDA's number dips a little more."<br>On screen: "RINSE", "PER 100 g", "231 → 208 mg"; a tap runs over the colander. | measured | 231 → 208 mg per 100 g (−10 %) | 2, 3 (and 4, 5: rinsing removes some sodium) |
| "And most of the protein stays in the beans."<br>On screen: "PROTEIN", "MOST STAYS ✓"; bars "CAN" 22.8 g and "BEANS" 21.2 g. | measured + calculated | whole can 436 g × 5.22 % = 22.76 g; drained beans 266 g × 7.98 % = 21.23 g (93 %) | 1, 2 |
| "So drain and rinse: same beans, less salt."<br>On screen: "DRAIN + RINSE", "SAME BEANS", "LESS SALT ✓". | payoff (from the rows above) | none | 1–5 |

## Assumptions stated
- **The comparison is per can.** The whole can with its liquid (436 g) is compared with the drained beans from one can (266 g), using USDA's own portion weights for each row.
- **Rounding.** "About eleven hundred" rounds 1116 mg, and "about six hundred" rounds 614 mg. "Nearly half" is 45 %.
- **Separate samples.** The USDA rows come from separate sample sets (n = 4–5 for sodium) with wide ranges, so the 45 % split is an estimate from average values. AHA's "up to 40 %" for draining and rinsing is a separate figure with a different baseline; it is a cross-check, not the same measurement, and it is not quoted in the narration.
- **Rinsing.** The rinse step is compared per 100 g of beans, because USDA lists no can weight for rinsed beans. The 23 mg gap is smaller than either row's standard error, so the narration says only "dips a little more" and quotes no percentage. The on-screen numbers are USDA's listed values.
- **Protein.** "Most of the protein stays" compares the whole can's protein, liquid included, with the drained beans' protein (93 %). Per 100 g of beans, rinsed beans list 8.12 g and drained beans 7.98 g.
- **"Same beans, less salt."** The beans themselves are kept, and only liquid and some surface sodium leave. It does not mean the nutrition is identical in every way.

## Cross-checks
- SR28 ASCII and the FDC SR Legacy JSON give the same values for all three foods.
- AHA and FDA both advise draining or rinsing canned beans to remove some sodium, which agrees with the direction of the USDA rows.
- Pinto beans show the same pattern in USDA's rows: 268 mg canned with liquid, 239 mg drained and 212 mg rinsed, per 100 g. Not on screen.

## Drawings
- **To scale / exact:**
  - The 11 salt cubes, 1 cube ≈ 100 mg (11 for the whole can, 6 that stay with the drained beans, 5 that leave with the liquid).
  - The scale readout (counting up to 436 g).
  - The protein bars (22.8 g vs 21.2 g at the same scale).
  - The numbers "≈ 1,100 mg", "≈ 600 mg" and "231 → 208 mg" (the second number counts down).
- **Illustrative:**
  - The can (a plain label with a bean drawing, no brand), the brine stream, the colander, the catch bowl, the tap and water, the bubbles.
  - The salt grains washing out under the colander (a picture of "dips a little more", not to scale).
  - The splash, and the faces and arms.
  - The cubes stand for dissolved sodium; salt in the can is not in cubes.

## Not claimed
- An exact rinse percentage, or AHA's "up to 40 %", in the narration.
- That every can or brand has these values. Low-sodium cans exist: USDA's low-sodium kidney beans, solids and liquid, list 117 mg per 100 g.
- Any health effect of sodium, or any daily limit.
- Any fibre change: the fibre values for 16034 and 16335 are calculated (n = 0).
- That the canning liquid is useless (some recipes use it).
- Calories: 81 vs 124 vs 121 kcal per 100 g are in the research notes but not used, because the per-100 g difference is mostly water.
