# Sources: CalMeter English 30 s english-40 (one banana sliced or mashed is the same food: about 105 kcal, same sugar, fibre and potassium per banana; but a cup of mash holds 225 g vs 150 g for a cup of slices, about 200 vs 135 kcal, "MASHING / ADDS kcal?"), retrieved 2026-12-16

## Topic note
Batch 40 asked for "plain mashed and whole chickpeas from the same batch by equal weight", separating texture from nutrition. Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace. The request repeats delivered work:
- **Chickpeas were already delivered twice:** english-10 (`context/23-…`, cooked vs roasted chickpeas) and Hindi #04 (`context/17-…`, cooked chana, cup vs grams).
- **A chickpeas request was already replaced once**, in batch 21 (`context/36-…`).
- **Whole vs ground at equal weight was english-06** (`context/19-…`, peanuts vs peanut butter, the same 30 g, "Almost a tie"). Mashed vs whole chickpeas by equal weight is the same comparison: equal weight, so equal nutrition.
- **Same food in a different form, same nutrition** was also english-37 (rolled vs instant oats, "SAME / OAT?") and english-29 (frozen vs fresh peas).

I replaced it with a verified topic in the same genre (texture or form changes, nutrition per gram does not, and the logging trap is the measure), keeping the request's mashed-vs-whole angle: **banana, sliced vs mashed.**
- `git grep -i banana` over the workspace finds only `context/08-educational-strategy.md` (an unproduced idea: "100 g of raw banana: where do its calories come from?"). "mashed" appears only in a papaya research measure. No banana episode exists.
- One USDA row (SR28 09040, "Bananas, raw") covers both textures, and the same row lists two household measures that differ only by texture: 1 cup mashed = 225 g and 1 cup sliced = 150 g. So the video can show texture separate from nutrition (same per banana, same per gram) and then show where texture does matter (the cup).
- Kept from the brief: mashed vs whole pieces of the same food, compared first by equal amount (one medium banana, 118 g each), texture separated from nutrition, tactile food characters (banana slices and a mash blob with faces and arms, a fork that squishes), and the CalMeter CTA.
- Partial overlaps disclosed:
  - english-06 (whole vs ground at equal weight: same numbers).
  - english-35 (spinach, "6 CUPS = 1 CUP?"), english-12 (popcorn) and Hindi #04 (cup vs grams): a cup's weight depends on the form.
  - english-37 (rolled vs instant oats: same food, two forms).
  - The new part is the combination: equal per banana, but a cup of mash holds 1.5× the banana of a cup of slices, because mashing removes the air gaps.

## Sources
1. **USDA FoodData Central, SR Legacy, "Bananas, raw", FDC ID 173944 (NDB 09040), *Musa acuminata* Colla.**
   - Per 100 g edible portion: energy 89 kcal (calculated, n = 0), carbohydrate 22.84 g (by difference), sugars 12.23 g (n = 8, range 7.51–16.21), fibre 2.6 g (n = 13), potassium 358 mg (n = 45), protein 1.09 g (n = 12), fat 0.33 g, water 74.91 g (n = 20), sodium 1 mg, vitamin C 8.7 mg. Refuse 36 % (skin).
   - Household measures (WEIGHT table, Num_Data_Pts blank): 1 cup mashed = 225 g; 1 cup sliced = 150 g; extra small 81 g; small 101 g; **medium (7″ to 7-7/8″ long) = 118 g**; large 136 g; extra large 152 g; NLEA serving 126 g.
   - Calorie conversion factors: protein 3.36, fat 8.37, carbohydrate 3.60 kcal/g (1.09 × 3.36 + 0.33 × 8.37 + 22.84 × 3.60 = 88.65 → 89 kcal).
   - https://fdc.nal.usda.gov/food-details/173944/nutrients
2. **USDA National Nutrient Database for Standard Reference, Release 28 (ASCII, `sr28asc.zip`)**: the same row (FOOD_DES, WEIGHT and NUT_DATA), used as the primary extract. https://fdc.nal.usda.gov/download-datasets

## Supporting files
- `research/sr28-banana-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows for 09040 (protein, fat, carbohydrate, energy, water, sugars, fibre, potassium, sodium, vitamin C).
- `research/fdc-banana-key-values.json`: the same food from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`, including the portions and calorie conversion factors. The values match SR28; FDC rounds to one decimal.
- `research/banana-calculations.txt`: every calculation, the assumptions and what is not claimed.

## Licences and use
USDA data are public domain.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Does mashing a banana change its calories?"<br>On screen: "MASHING / ADDS kcal?" on frame 0; a worried banana slice in a bowl, a fork over it; the fork presses twice and the slice becomes mash. | question | answered below | 1 |
| "Gram for gram, no."<br>On screen: "GRAM FOR GRAM", "NO CHANGE". | from the data | one USDA row for raw banana, whatever the texture: 89 kcal per 100 g | 1 |
| "USDA: one medium banana, sliced or mashed, is about a hundred five calories."<br>On screen: "USDA", "1 MEDIUM BANANA"; two bananas over two bowls on scales; one pops into slices, one is squashed into mash; both scales count to 118 g; "SLICED", "MASHED", "=", "≈ 105 kcal", "EITHER WAY". | calculated | 118 g × 0.89 = 105.0 kcal | 1 |
| "Mashing changes the texture, not the sugar, fibre or potassium."<br>On screen: a fork squishes one bowl of slices into mash ("SQUISH!"); "TEXTURE"; "SAME INSIDE" with "SUGAR 14 g", "FIBRE 3.1 g", "POTASSIUM 422 mg" and "=" between the bowls. | calculated (per medium banana, either texture) | sugars 118 × 0.1223 = 14.4 g; fibre 118 × 0.026 = 3.07 g; potassium 118 × 3.58 = 422 mg | 1 |
| "But a cup of mash packs about half again as much banana:"<br>On screen: "1 CUP EACH"; slices drop into a glass measuring cup with air gaps (scale 150 g); mash fills the other (225 g); "×1.5", "MORE BANANA", "≈ 1.3" and "≈ 1.9" banana chips. | measure ratio | 225 / 150 = 1.50; 150 / 118 = 1.27 and 225 / 118 = 1.91 medium bananas per cup | 1 |
| "about two hundred calories, versus one thirty-five for a cup of slices."<br>On screen: "PER CUP", "≈ 200 kcal" over the mash cup, "≈ 135 kcal" over the slices cup. | calculated | 225 g × 0.89 = 200.25 kcal; 150 g × 0.89 = 133.5 kcal | 1 |
| "So weigh it, or log the cup that matches the texture."<br>On screen: "WEIGH IT" (a cup of mash on a scale, 225 g); "OR LOG THE CUP", "1 CUP SLICED = 150 g", "1 CUP MASHED = 225 g" with a ✓ on the mashed one. | logging step (payoff) | USDA household measures | 1 |

## Assumptions stated
- **The banana is fresh, raw and plain**, sliced or mashed with nothing added or removed (no lemon juice, sugar or drained liquid). The one USDA row covers both textures.
- **"One medium banana"** is USDA's medium measure (7″ to 7-7/8″ long), 118 g of edible fruit (peel removed).
- **Cup weights are USDA household measures** with no data-point count (Num_Data_Pts blank), so they are typical values, not measured for this video. How tightly a cup is packed changes its weight.
- **Rounding.** "About a hundred five" is 105.0 kcal. "About two hundred" is 200.25 kcal. "One thirty-five" rounds 133.5 kcal to the nearest 5 (the line runs on from "about two hundred"; the publishing caption says "about 135"). "Half again" is exactly 1.5. Sugar 14 g (14.4), fibre 3.1 g (3.07), potassium 422 mg (422.4), ≈ 1.3 and ≈ 1.9 bananas (1.27 and 1.91).
- **Energy is calculated by USDA** from protein, fat and carbohydrate (n = 0), and sugars vary between bananas (range 7.51–16.21 g per 100 g).

## Cross-checks
- SR28 ASCII and the FDC SR Legacy JSON give the same row (FDC: energy 89, sugars 12.2, fibre 2.6, potassium 358, water 74.9; portions 225 / 150 / 118 g).
- The Atwater sum with the row's own factors gives 88.65 kcal, matching the listed 89 kcal.
- Ratio check: 200.25 / 133.5 = 1.50, the same as the gram ratio, since the per-gram value is the same.

## Drawings
- **To scale / exact:**
  - The scale readouts (counting to 118 g and 118 g; 150 g and 225 g; 225 g in the payoff).
  - The numbers "≈ 105 kcal", "SUGAR 14 g", "FIBRE 3.1 g", "POTASSIUM 422 mg", "×1.5", "≈ 1.3", "≈ 1.9", "≈ 200 kcal", "≈ 135 kcal", "1 CUP SLICED = 150 g", "1 CUP MASHED = 225 g".
- **Illustrative:**
  - The bowls, the fork, the glass measuring cups and their "1 CUP" marks, the number and size of slices (a real medium banana gives more, thinner slices), the mash texture, the splats.
  - The faces and arms, the hops, waves and high-five.

## Not claimed
- Any health effect, or that one texture is better to eat.
- Glycaemic, digestion or satiety differences between textures.
- Changes with ripeness, browning or oxidation after mashing.
- Vitamin C (in the research notes only) or any nutrient not on screen.
- That every banana, cup or packing matches these weights.
- Anything about CalMeter features beyond the spoken CTA.
