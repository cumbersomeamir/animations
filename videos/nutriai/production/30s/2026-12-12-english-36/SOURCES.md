# Sources: CalMeter English 30 s english-36 (broccoli, boiled vs steamed: vitamin C seeping into the cooking water, "LOST IN / THE POT?"), retrieved 2026-12-12

## Topic note
Batch 36 asked for "dry pasta versus cooked pasta: show water uptake and how the same portion changes in weight". Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace. The topic is a direct repeat:
- **english-13** (`context/27-production-30s-english13-rice.md`, 2026-11-11) was rice, dry vs cooked. It covered the same question (a dry grain soaks up water, so the same portion weighs more cooked), the same proof ("fifty grams of dry rice soaks up about ninety grams of water, and weighs about one hundred forty", with a scale) and the same lesson ("match the label to the rice on your scale: dry with dry, cooked with cooked"). Pasta would change only the starch shape.
- Batch 27 (`context/05-progress.md` section 34) had already refused "dry vs cooked lentils" for the same reason.
- Pasta, spaghetti, macaroni and noodles never appear as a subject in this workspace. The only hit is an FAO research page saved for feedback-05.

So I replaced it with a substantially different, verified topic in the same genre (how preparation in the kitchen changes what a food gives you): **broccoli, boiled vs steamed: vitamin C dissolves into the cooking water**.
- New food: broccoli was never a subject. It appears only as a word inside saved MedlinePlus pages (lists of food sources) and in an english-24 vitamin A excerpt.
- New question and mechanism: what boiling water takes out of a vegetable, not what water adds to a grain. Vitamin C appeared before only as a number per serving (mango, guava, papaya, orange, kiwi, passion fruit, pineapple, lentils + lemon). Cooking losses of a vitamin were never covered. english-24 (carrot) was about pigment conversion; english-29 (frozen peas) was about sugar turning to starch and made no vitamin claim; english-35 listed spinach's boiled vitamin C only under "not claimed".
- Partial overlaps disclosed: english-13 (cooking in water, raw vs cooked numbers), english-30 (a vitamin in green vegetables: folate in lettuce), english-35 (a pot on a burner and raw vs boiled USDA rows).

## Sources
1. **USDA FoodData Central, SR Legacy, "Broccoli, raw", FDC ID 170379 (NDB 11090).**
   - Per 100 g: vitamin C 89.2 mg (n = 19, SE 3.977), water 89.30 g (n = 49), energy 34 kcal (calculated, n = 0).
   - https://fdc.nal.usda.gov/food-details/170379/nutrients
2. **USDA FoodData Central, SR Legacy, "Broccoli, cooked, boiled, drained, without salt", FDC ID 169967 (NDB 11091).**
   - Per 100 g: vitamin C 64.9 mg (n = 2, analytical), water 89.25 g (n = 7), energy 35 kcal (calculated, n = 0).
   - https://fdc.nal.usda.gov/food-details/169967/nutrients
3. **Yuan GF, Sun B, Yuan J, Wang QM. "Effects of different cooking methods on health-promoting compounds of broccoli." J Zhejiang Univ Sci B. 2009;10(8):580–588.** doi:10.1631/jzus.B0920051. Open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC2722699/
   - "The greatest loss of vitamin C was observed in broccoli after stir-frying/boiling and boiling (38% and 33%, respectively) treatments…"
   - "In contrast, steaming did not cause any significant loss of vitamin C, compared with the raw sample (Fig. 3)."
   - "Vitamin C is water soluble, stir-frying/boiling and boiling might cause great losses of vitamin C by leaching into surrounding water other than thermal degradation."
   - Methods: 200 g of broccoli pieces in 400 ml of boiling water for 5 min, then drained. Steaming: 200 g suspended above 200 ml of boiling water for 5 min in a lidded steamer. Values are the mean ± SD of three replicates; one cultivar (Youxiu).
4. **MedlinePlus (NIH National Library of Medicine), Medical Encyclopedia, "Vitamin C".** https://medlineplus.gov/ency/article/002404.htm (Review Date 1/21/2025)
   - "Vitamin C is a water-soluble vitamin." "Water-soluble vitamins dissolve in water."
   - "Cooking vitamin C-rich foods or storing them for a long period of time can reduce the vitamin C content."
   - The page also says "Microwaving and steaming vitamin C-rich foods may reduce the content of vitamin C." So the video limits its steaming claim to one lab test ("Steaming? No significant loss." after "In one lab test").

Not used:
- The NIH ODS vitamin C fact sheet returned HTTP 403 to automated fetches; it was not read and is not cited.
- The USDA Table of Nutrient Retention Factors (Release 6) was downloaded, but its rotated column headings did not extract reliably, so no retention factor is quoted.

## Supporting files
- `research/sr28-broccoli-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows for 11090 and 11091 (from `sr28asc.zip`).
- `research/fdc-broccoli-raw-boiled-key-values.json`: the same foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`. The values match SR28; FDC rounds water to 89.3 and 89.2.
- `research/vitamin-c-cooking-excerpts-2026-12-12.txt`: verbatim excerpts from sources 3 and 4, each checked as an exact substring of the saved page, with each page's sha256.
- `research/broccoli-calculations.txt`: every calculation, plus what is not claimed.

## Licences and use
USDA data is public domain. The journal article and MedlinePlus are quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Boil broccoli, and about a quarter of its vitamin C is gone." ("LOST IN / THE POT?"; then "VITAMIN C" and "¼ GONE!"; a broccoli in a pot of boiling water, three of its orange vitamin C beads already loose in the water) | measured (USDA rows) + calculated | (89.2 − 64.9) / 89.2 = 27.2 % lower per 100 g | 1, 2 |
| "Where does it go?" ("?") | framing | none | none |
| "Vitamin C dissolves in water. In the pot, it seeps out of the florets." ("DISSOLVES", "SEEPS OUT!"; illustrative underwater close-up, beads glow and swim out of the crown) | published mechanism | water-soluble; boiling losses by leaching into the surrounding water | 3, 4 |
| "Per hundred grams, USDA lists eighty-nine milligrams raw, sixty-five boiled." ("PER 100 g", "USDA"; two broccoli on scales reading 100 g; test tubes filled to 89 and 65 on a 0–100 mg scale; "89 mg" and "65 mg" chips; a dashed line at the raw level and a red gap bracket; "≈ −¼") | measured | 89.2 → "89 mg"; 64.9 → "65 mg" | 1, 2 |
| "Calories? Still about thirty-five." ("CALORIES?"; flames 34 and 35; "≈ SAME") | measured (calculated energy) | 34 vs 35 kcal per 100 g | 1, 2 |
| "In one lab test, boiling cut it by a third." ("LAB TEST"; a boiling pot and a steamer; "−33%" as three beads leave the boiled crown) | published measurement | 33 % loss, 5 min boiling | 3 |
| "Steaming? No significant loss." ("STEAM?", "KEPT ✓", "STEAM WINS") | published measurement | no significant loss vs raw, 5 min steaming | 3 |
| "So steam it, and keep more vitamin C." ("STEAM IT!", "KEEP MORE C") | payoff (from the rows above) | none | 1–3 |

## Assumptions stated
- The USDA rows are two separate samples (raw n = 19, boiled n = 2), not one batch measured before and after cooking, and the boiled entry gives no cooking time. "About a quarter" rounds 27.2 %.
- Water per 100 g is almost the same (89.30 vs 89.25 g), so the per-100 g comparison is not distorted by water gained or lost.
- The lab test is one study: one cultivar, 5 minutes, three replicates. "Boiling cut it by a third" is its 33 %. "No significant loss" is that study's statistical finding for steaming, not a claim of zero loss.
- Energy values are calculated by USDA (n = 0), not analysed. "Still about thirty-five" covers 34 and 35 kcal; the flames show both numbers.

## Cross-checks
- Two independent sources point the same way: USDA tables show 27 % lower vitamin C per 100 g after boiling, and the lab test measured a 33 % loss after 5 minutes of boiling.
- The mechanism (vitamin C is water-soluble and leaches into the cooking water) is stated by both the study and MedlinePlus.

## Drawings
- **To scale / exact:** the test-tube fill levels (89.2 and 64.9 on a 0–100 mg scale), the chips "89 mg" and "65 mg", the scale readouts (100 g each), the flame numbers (34, 35) and the "−33%" chip.
- **Illustrative:** the orange "C" beads as a picture of vitamin C (molecules are invisible), the number of beads in each crown and how many leave, the underwater close-up, the halos and swimming, the pot, steamer, steam and flames, the faces and arms, and the colour difference between raw and boiled broccoli.

## Not claimed
- Any health effect, a daily-value percentage, or that boiled broccoli is bad.
- Results for other vegetables, other cooking times or other methods (microwaving, stir-frying, roasting).
- That steaming keeps all of the vitamin C in every kitchen (MedlinePlus notes that steaming may reduce it).
- That drinking the cooking water recovers the lost vitamin C.
- Any change in other nutrients with cooking.
