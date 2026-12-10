# Sources: CalMeter English 30 s english-34 (roasted chicken breast, skin on vs skin off, "SKIN ON / OR OFF?"), retrieved 2026-12-10

## Topic note
Batch 34 asked for "fresh grapes versus raisins by equal weight and typical portions", with water leaving. Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md` and the context notes. The topic is a direct repeat:
- **english-08** (`context/21-production-30s-english08-raisins.md`) was "raisins vs grapes, the same 30 g". It showed a grape cutaway losing its water as it dries into a raisin, with sugar concentrated, not created.
- The same water-leaving concentration mechanism also drove **english-10** (roasted chickpeas) and **english-17** (`context/31`, a watermelon wedge vs a few raisins).
- english-26 had already replaced an earlier repeat request for raisins vs grapes. english-28 and english-33 replaced strained-yogurt requests for the same water-removal reason.

So I replaced it with a substantially different, verified topic in the same genre: two forms of one food compared by equal weight and by a typical portion, with something visibly leaving. The replacement is **roasted chicken breast, skin on vs skin off: fat and calories per 100 g and per half breast**.
- New food group: poultry. No chicken, poultry or turkey appears in any earlier delivery; I searched every context note and production folder.
- New mechanism: the fat is in the skin. Water loss and drying play no part.
- It keeps the brief's structure: equal weight ("gram for gram"), then a typical portion (the USDA half breast), and something leaving (the skin peels off and takes most of the fat with it).
- Partial overlap disclosed: english-25 (apples) also removed an outer layer (the peel), but for fibre, in a fruit. Here the food, the nutrient (fat and energy), the direction of the change and the scenes are all different.

## Sources
1. **USDA FoodData Central, SR Legacy, "Chicken, broilers or fryers, breast, meat and skin, cooked, roasted", FDC ID 171075 (NDB 05060).**
   - Per 100 g: total fat 7.78 g (n = 16), protein 29.80 g (n = 16), water 62.44 g (n = 16), saturated fat 2.19 g, energy 197 kcal (calculated, n = 0).
   - Household weight: ½ breast, bone removed = 98 g.
   - https://fdc.nal.usda.gov/food-details/171075/nutrients
2. **USDA FoodData Central, SR Legacy, "Chicken, broilers or fryers, breast, meat only, cooked, roasted", FDC ID 171477 (NDB 05064).**
   - Per 100 g: total fat 3.57 g (n = 16), protein 31.02 g (n = 16), water 65.26 g (n = 16), saturated fat 1.01 g, energy 165 kcal (calculated).
   - Household weight: ½ breast, bone and skin removed = 86 g.
   - Refuse: 19 % bone, 9 % skin.
   - https://fdc.nal.usda.gov/food-details/171477/nutrients
3. **USDA FoodData Central, SR Legacy, "Chicken, broilers or fryers, skin only, cooked, roasted", FDC ID 171055 (NDB 05018).** Used as a cross-check only.
   - Per 100 g: total fat 40.68 g (n = 16), protein 20.36 g, energy 454 kcal.
   - https://fdc.nal.usda.gov/food-details/171055/nutrients
4. **MedlinePlus (U.S. National Library of Medicine), "Facts about saturated fats"**, review date 4/30/2026. https://medlineplus.gov/ency/patientinstructions/000838.htm
   - Context only; nothing from it is spoken.
   - It lists "chicken with skin" among fatty meats and suggests "skinless chicken".
   - A second MedlinePlus page, "High blood pressure and diet", lists "skinless poultry" as a protein source.

## Supporting files
- `research/sr28-chicken-breast-skin-rows.txt`: the SR28 FOOD_DES, NUT_DATA and WEIGHT rows, from `sr28asc.zip` (sha256 8308fd1d…ee70a).
- `research/fdc-chicken-breast-skin-key-values.json`: the same foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip` (sha256 789240d4…f96bc7). The values match SR28.
- `research/medlineplus-chicken-skin-excerpts-2026-12-10.txt`: verbatim excerpts, with the saved pages' hashes.
- `research/chicken-skin-calculations.txt`: every calculation and cross-check.

## Licences and use
USDA data is public domain. MedlinePlus is quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Same chicken breast. Skin on, or skin off?" ("SKIN ON / OR OFF?"; frame 0 shows one roast breast lifting its golden skin) | framing | none | none |
| "Gram for gram, skin on has more than twice the fat" ("100 g EACH"; scales read 100 g; fat cubes 7.78 vs 3.57 at 1 g each; "7.8 g", "3.6 g", "OVER 2× FAT") | measured + calculated | 7.78 / 3.57 = 2.18× | 1, 2 |
| "A half breast, with skin: about one hundred ninety calories" ("½ BREAST", "WITH SKIN"; scale 98 g; flame 193) | measured + calculated | 197 × 0.98 = 193.1 kcal | 1 |
| "Skin off: about one hundred forty" ("SKIN OFF"; the skin peels off, scale 98 → 86 g, flame 193 → 142) | measured + calculated | 165 × 0.86 = 141.9 kcal | 2 |
| "The skin is just twelve grams" ("THE SKIN", "JUST 12 g"; skin scale 12 g) | calculated | 98 − 86 = 12 g (12.2 % of the half breast) | 1, 2 |
| "but carries over half the fat" (cubes 4.55 on the skin, 3.07 on the meat; "4.6 g", "3.1 g", "OVER ½ THE FAT") | calculated | 7.62 − 3.07 = 4.55 g of 7.62 g = 59.7 % | 1, 2 (cross-check 3) |
| "Protein? Almost the same." ("PROTEIN / 100 g"; bars 29.8 vs 31.0 g; "30 g", "31 g", "≈ SAME") | measured | 29.80 vs 31.02 g per 100 g | 1, 2 |
| "Keep it for flavour, or peel it and save about fifty calories" ("FOR FLAVOUR", "OR PEEL IT"; flames 193 and 142; "SAVE ≈ 50 kcal") | calculated | 193.1 − 141.9 = 51.2 kcal per half breast | 1, 2 |

## Assumptions stated
- These are USDA averages for roasted broiler breast. Birds, cuts, seasoning and cooking methods vary; frying or batter would change the numbers.
- "About one hundred ninety" rounds 193 kcal, "about one hundred forty" rounds 142 kcal, and "about fifty" rounds 51 kcal.
- The 12 g of skin is the difference between USDA's two half-breast weights (98 g and 86 g). The refuse data gives the same order: 9 % skin on a bone-in breast, which is 11.1 % of the boneless meat plus skin.
- "Almost the same" protein refers to 100 g (29.8 vs 31.0 g, as labelled on screen). Per half breast it is 29.2 vs 26.7 g, because the skin adds about 2.5 g; the narration does not claim more than that.
- Energy values are calculated by USDA (n = 0). The fat, protein and water values are analytical (n = 16).

## Cross-checks
- Twelve grams of roasted skin (source 3) give 54.5 kcal and 4.88 g of fat. That is close to the 51.2 kcal and 4.55 g found by difference.
- Recombining 88.9 % meat (source 2) with 11.1 % skin (source 3) gives 197.1 kcal, 7.69 g fat and 29.84 g protein per 100 g. The table values are 197, 7.78 and 29.80.
- On the refuse basis, the skin's share of the fat is 58.1 %, which is also over half.

## Drawings
- **To scale:**
  - The fat cubes (1 cube = 1 g fat, the last cube clipped to its fraction): 7.78 vs 3.57 per 100 g; 4.55 (skin) and 3.07 (meat) per half breast.
  - The protein bars (11.5 px per g, a line every 5 g).
  - The scale readouts (100 g; 98 → 86 g; 12 g) and the flame numbers (193, 142).
- **Illustrative:**
  - The golden drips under the lifted skin in the hook have no quantity.
  - The pale yellow layer drawn under the skin stands for the fat under it.
  - The hen's-head flag, rosemary and lemon only mark the food as chicken.

## Not claimed
- Any health effect or disease risk. Saturated fat is in the research files but not in the video.
- That chicken skin is bad, or that skinless is healthier overall. The payoff is a choice: "Keep it for flavour, or peel it".
- Fried, battered or rotisserie values.
- Anything about other cuts (thigh, drumstick, wing).

## Composition and licences
- Composition follows `context/25-feedback-rules-2026-11-11.md` (including the 2026-11-15 and 2026-11-19 addenda) and `context/34-continuation-2026-11-18.md`. Thumbnail direction comes from the batch 29–34 briefs.
- Original code; original synthesized ambient bed and foley.
- Kokoro-82M (Apache-2.0) via kokoro-onnx (MIT); faster-whisper (MIT) for QA only; @napi-rs/canvas (MIT); Inter (OFL 1.1).
- USDA data is public domain.
- The app icon is the app's own approved asset (`assets/icon.png`).
