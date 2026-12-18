# Sources: CalMeter English 30 s english-41 (one canned peach half with its liquid: about 24 kcal packed in water, about 73 kcal in heavy syrup; draining pours off about 20 kcal, but the drained half is still about 53 kcal, "SAME PEACH / 3× kcal?"), retrieved 2026-12-18

## Topic note
Batch 41 asked for "how water changes the weight of cooked rice using equivalent dry portions". Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace.

**The request repeats delivered work exactly.**
- english-13 (`context/27-production-30s-english13-rice.md`) was rice by dry-equivalent portion. It covered 365 kcal/100 g dry vs 130 cooked, and "fifty grams of dry rice soaks up about ninety grams of water, and weighs about one hundred forty". Its payoff was "dry with dry, cooked with cooked".
- Requests of this type have already been replaced four times:
  - batch 27, lentils;
  - batch 36, pasta → broccoli vitamin C;
  - batch 38, oats → kidney beans sodium;
  - batch 39, lentils → ground beef.

**The "water changes the weight" angle is also used up:**
- water removed: english-08, raisins;
- water added: english-13, rice;
- water and fat cooked off: english-39, beef patty;
- nutrients lost to cooking water: english-36, broccoli;
- liquid drained from a can: english-38, kidney beans;
- volume instead of weight: english-35, spinach, and english-40, banana;
- oil added when frying: english-07, egg.

**Alternatives checked and rejected:**
- **Juice from concentrate (dilution):** the same lesson as english-13, and orange juice overlaps Hindi #03 (orange).
- **Bread → toast:** the toasted SR28 rows are calculated (water n = 0), and their slice weights do not follow one slice. It is also the english-08/13 idea again, and bread was english-27.
- **Baked sweet potato:** USDA maltose is imputed (n = 0), and about 4 g of carbohydrate per potato cannot be accounted for.
- **Frying:** english-07.

**Replacement, same genre** (a liquid, not the food, changes the number you log): **canned peach halves, water pack vs heavy syrup.**
- `git grep -i "peach\|syrup"` over the workspace finds no peach or syrup episode. The only hits are "a peach kitchen" and "a peach counter" (background colours in the english-35 and english-38 QA notes) and an FAO reference table.
- USDA gives one household measure for every packing medium, "1 half, with liquid = 98 g". So the same portion (one half with its liquid) can be compared across water, juice, light syrup and heavy syrup.
- A separate USDA row for drained heavy-syrup fruit ("1 half = 73 g") shows what draining does: it removes the syrup but not the sugar that has soaked into the fruit.

**Kept from the brief:**
- A liquid changing the logged number.
- Equivalent portions: one half, the same 98 g.
- Playful food characters: peach halves with faces and arms, dripping syrup.
- The CalMeter CTA.

**Partial overlaps (disclosed):**
- english-38: canned beans, draining the can liquid, a strainer.
- english-13: water changes the number.
- english-08: sugar concentrated in fruit.
- The new part: what is in the can's liquid (water vs sugar syrup), and the fact that draining does not undo it.

## Sources
1. **USDA FoodData Central, SR Legacy** (per 100 g; "solids and liquids" = fruit and its packing liquid together).
   - **FDC 169929 / NDB 09237, "Peaches, canned, water pack, solids and liquids":** energy 24 kcal (calculated), water 93.13 g (n = 60), sugars 4.81 g, carbohydrate 6.11 g. Measure "1 half, with liquid" = 98 g.
   - **FDC 169930 / NDB 09238, "Peaches, canned, juice pack, solids and liquids":** 44 kcal, sugars 10.27 g. 1 half, with liquid = 98 g.
   - **FDC 169111 / NDB 09240, "Peaches, canned, light syrup pack, solids and liquids":** 54 kcal, sugars 13.25 g. 1 half, with liquid = 98 g.
   - **FDC 169112 / NDB 09241, "Peaches, canned, heavy syrup pack, solids and liquids":** 74 kcal, water 79.28 g (n = 529), sugars 18.64 g, carbohydrate 19.94 g. 1 half, with liquid = 98 g.
   - **FDC 168181 / NDB 09370, "Peaches, canned, heavy syrup, drained":** 72 kcal, water 80.62 g (n = 5), sugars 14.66 g, carbohydrate 18.43 g. Measure "1 half" = 73 g.
   - **FDC 169928 / NDB 09236, "Peaches, yellow, raw":** 39 kcal, sugars 8.39 g (reference for "soaked up sugar").
   - https://fdc.nal.usda.gov/food-details/169112/nutrients (and the same path for each FDC ID above)
2. **USDA National Nutrient Database for Standard Reference, Release 28** (ASCII, `sr28asc.zip`). The same rows (FOOD_DES, WEIGHT, NUT_DATA), used as the primary extract. https://fdc.nal.usda.gov/download-datasets
3. **21 CFR 145.170 (Canned peaches) (a)(3)(ii) and 145.3(m)**, eCFR point-in-time 2026-12-01, retrieved 2026-12-18.
   - Packing-medium names by sugar density: slightly sweetened / extra light sirup 10–14 °Brix; **light sirup 14–18**; **heavy sirup 18–22**; extra heavy 22–35.
   - 145.3(m): the packing medium alone is measured only 15 days or more after packing; before that, the blended contents of the whole can (fruit and syrup) are measured. This implies sugar keeps moving between syrup and fruit after canning (our reading, not the regulation's words).
   - https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-145

## Supporting files
- `research/sr28-peach-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows for 09236, 09237, 09238, 09240, 09241 and 09370.
- `research/fdc-peach-key-values.json`: the same foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`, with portions and calorie conversion factors. Values match SR28; FDC rounds to one decimal.
- `research/ecfr-21cfr145-excerpts-2026-12-18.txt`: verbatim excerpts, with the API URLs and sha256 of the retrieved XML.
- `research/peach-calculations.txt`: every calculation, the Atwater checks, the assumptions and what is not claimed.

## Licences and use
USDA data and the eCFR are US government works in the public domain.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Same peach half. Three times the calories?"<br>On screen: "SAME PEACH / 3× kcal?" on frame 0; a syrup-coated peach-half character lifting out of an open can of golden syrup. | question, answered below | heavy syrup vs water pack, per half with liquid: 72.52 / 23.52 = 3.08 | 1 |
| "It's the liquid."<br>On screen: "THE LIQUID"; the syrup in the can glows. | from the data | same fruit and portion; only the packing medium differs | 1, 3 |
| "USDA: one canned half with its liquid."<br>On screen: "USDA", "1 HALF + ITS LIQUID"; two glass bowls (water / syrup), each with a peach half, land on two scales that count to 98 g. | USDA measure | 1 half, with liquid = 98 g (every pack) | 1 |
| "Packed in water, about twenty-four calories."<br>On screen: "WATER", "≈ 24 kcal". | calculated | 98 g × 0.24 = 23.52 kcal | 1 |
| "In heavy syrup, about seventy-three."<br>On screen: "HEAVY SYRUP", "≈ 73 kcal", "×3". | calculated | 98 g × 0.74 = 72.52 kcal; ratio 3.08 | 1 |
| "Drain the syrup, and you pour off about twenty."<br>On screen: "DRAIN"; "≈ 73 kcal" over the half in a strainer; syrup runs into a glass; "POURED OFF", "≈ 20 kcal". | calculated | 98 − 73 = 25 g poured off; 72.52 − 52.56 = 19.96 kcal | 1 |
| "But the fruit has soaked up sugar, so it's still about fifty-three."<br>On screen: the drained half lands on a scale (73 g); "SOAKED UP SUGAR" with sugar cubes flying into it; "STILL ≈ 53 kcal"; the glass of syrup keeps "≈ 20 kcal". | calculated + comparison | drained half 73 g × 0.72 = 52.56 kcal. Per 100 g, sugars: drained heavy-syrup fruit 14.66 g vs fresh yellow peach 8.39 g (+75 %) | 1, 3 |
| "So check the pack on the label, water, juice or syrup, and log the one that matches."<br>On screen: "CHECK THE PACK"; a can labelled "PEACH HALVES / IN HEAVY SYRUP" with its label ringed; a ladder "kcal PER HALF + LIQUID": WATER ≈ 24, JUICE ≈ 43, LIGHT SYRUP ≈ 53, HEAVY SYRUP ≈ 73; "LOG THE MATCH" with a ✓ on HEAVY SYRUP. | calculated (payoff) | 98 g × 0.24 / 0.44 / 0.54 / 0.74 = 23.52 / 43.12 / 52.92 / 72.52 kcal | 1, 3 |

## Assumptions stated
- **"Same peach half"** means the same fruit and the same portion (one canned yellow peach half with its liquid, 98 g). USDA's pack rows are separate sample sets, not one peach measured four ways.
- **"With its liquid"** is USDA's household measure, which counts the half and its share of the can's liquid (98 g). The drained measure is 73 g, so the liquid share is 25 g. Both measures have no data-point count, so they are typical values.
- **Rounding:**
  - "about twenty-four" is 23.5 kcal and "about seventy-three" is 72.5;
  - "three times" is 3.08;
  - "about twenty" is 19.96 and "about fifty-three" is 52.6;
  - ladder values: juice 43.1 and light syrup 52.9.
- **"Soaked up sugar"** compares USDA rows: drained heavy-syrup fruit against fresh yellow peaches. Canning varieties and fresh table peaches differ, so +75 % is indicative.
  - The regulation reads the syrup alone only 15 days or more after packing (before that, the blended whole contents). That implies sugar moves between syrup and fruit after canning; this is our reading.
  - USDA's drained fruit (72 kcal/100 g) is close to its pack with syrup (74 kcal/100 g).
- **Energy is calculated by USDA** (n = 0), and brands and can sizes vary. A "juice" pack may be one fruit juice or a mix.

## Cross-checks
- SR28 ASCII and the FDC SR Legacy JSON give the same rows and the same 98 g / 73 g measures.
- Atwater sums with each row's own factors are within 3 kcal of the listed energy:
  - water pack 24.0 (listed 24);
  - heavy syrup pack 77.1 (listed 74);
  - drained 72.4 (listed 72);
  - fresh 39.5 (listed 39).
- **Poured-off syrup:** 19.96 kcal / 25 g = 80 kcal per 100 g. That matches about 20 % sugar at about 4 kcal/g, the middle of the 18–22 °Brix heavy-sirup range.

## Drawings
- **To scale / exact:**
  - The scale readouts: 98 g and 98 g; 73 g for the drained half.
  - The numbers "≈ 24 kcal", "≈ 73 kcal", "×3", "≈ 20 kcal", "≈ 53 kcal".
  - The ladder values. Bar lengths are proportional to kcal.
- **Illustrative:**
  - The cans and their label art; the glass bowls and liquid levels; the strainer, the glass and its fill level.
  - The sugar cubes (sugar is dissolved in the syrup; cubes stand for it); the syrup threads and drips.
  - The faces and arms, the hops, waves and high-five.
  - The can in the payoff is generic: no brand.

## Not claimed
- Any health effect, or that syrup-packed fruit is bad to eat.
- How much sugar leaves the fruit in a water pack (USDA has no drained water-pack row).
- Vitamin, fibre, glycaemic or satiety differences between packs.
- That rinsing removes the absorbed sugar.
- That every can, brand or half matches these weights.
- Anything about CalMeter features beyond the spoken CTA.
