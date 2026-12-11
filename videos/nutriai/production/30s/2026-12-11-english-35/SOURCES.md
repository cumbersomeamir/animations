# Sources: CalMeter English 30 s english-35 (spinach, raw vs cooked: volume per gram, "6 CUPS / = 1 CUP?"), retrieved 2026-12-11

## Topic note
Batch 35 asked for "how popping changes popcorn volume per gram". Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md` and the context notes. The topic is a direct repeat:
- **english-12** (`context/26-production-30s-english12-popcorn.md`, 2026-11-11) was "popcorn: big bowl, small kernels". It covered the same question (a big bowl from small kernels, 3 cups = 24 g), the same mechanism (steam bursts the hull and puffs the starch into a light foam) and the same lesson ("count the grams… not the size").
- Batch 23 (`context/38`) had already refused a popcorn request ("How popcorn gets huge without creating more calories") as a repeat of english-12.

So I replaced it with a substantially different, verified topic in the same genre (how preparation changes a food's volume per gram): **spinach, raw vs cooked: six cups of raw spinach weigh the same as one cup cooked, and the calories per gram stay the same**.
- New food: spinach was only idea 8 in `08-educational-strategy.md` and was never produced. A search of every context note and production folder found it only in research excerpts of english-24 and english-31 (as a food source of vitamin A and iron), never as a subject.
- New direction and mechanism: popcorn grows (steam puffs starch into a foam); spinach shrinks (heat makes the leaf cells lose their pressure and trapped air, so the leaves go limp and pack tight). No water-loss concentration claim is made: the per-100 g values are the same.
- Partial overlaps disclosed: the payoff ("a cup is not a cup") is close to english-12's lesson ("count the grams, not the size"). english-30 (iceberg vs romaine) was also a leafy green, but about water and folate; english-13 (rice) was about water added by cooking.

## Sources
1. **USDA FoodData Central, SR Legacy, "Spinach, raw", FDC ID 168462 (NDB 11457).**
   - Per 100 g: energy 23 kcal (calculated, n = 0), water 91.40 g, protein 2.86 g, fibre 2.2 g, vitamin C 28.1 mg.
   - Household weights: 1 cup = 30 g; 1 leaf = 10 g; 1 bunch = 340 g; 1 package (10 oz) = 284 g.
   - https://fdc.nal.usda.gov/food-details/168462/nutrients
2. **USDA FoodData Central, SR Legacy, "Spinach, cooked, boiled, drained, without salt", FDC ID 168463 (NDB 11458).**
   - Per 100 g: energy 23 kcal (calculated, n = 0), water 91.21 g (n = 19), protein 2.97 g, fibre 2.4 g, vitamin C 9.8 mg.
   - Household weight: 1 cup = 180 g.
   - https://fdc.nal.usda.gov/food-details/168463/nutrients
3. **Gonzalez ME, Barrett DM. "Thermal, High Pressure, and Electric Field Processing Effects on Plant Cell Membrane Integrity and Relevance to Fruit and Vegetable Quality." J Food Sci. 2010;75(7):R121–R130.** doi:10.1111/j.1750-3841.2010.01763.x. Open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC2995313/
   - "Both microbial and plant cell membranes are significantly altered following exposure to heat…"
   - Turgor pressure is "a positive hydrostatic pressure within the cells that is acting against the cell walls"; "Cellular turgor is an important component of the rigidity and firmness of plant materials."
   - "Heating produces alterations in plant tissue microstructure that influence texture, with tissue softening brought on by loss of turgor pressure and purging of occluded air…"
   - A peer-reviewed review of plant tissue in general; it gives no spinach-specific number, and none is taken from it.

## Supporting files
- `research/sr28-spinach-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows (from `sr28asc.zip`, the same archive as english-34).
- `research/fdc-spinach-raw-cooked-key-values.json`: the same foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`; the values match SR28 (water 91.2 is SR28's 91.21 rounded).
- `research/gonzalez-barrett-2010-excerpts-2026-12-11.txt`: verbatim excerpts with the saved page's sha256.
- `research/spinach-calculations.txt`: every calculation, with what is not claimed.

## Licences and use
USDA data is public domain. The journal review is quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Six cups of raw spinach weigh the same as one cup cooked." ("6 CUPS / = 1 CUP?"; a level top-pan balance with a 3-2-1 pyramid of six cups of raw leaves vs one packed cup of cooked spinach; "180 g" tags) | measured (household weights) + calculated | 6 × 30 g = 180 g; 1 cup cooked = 180 g | 1, 2 |
| "How does cooking pack it so tight?" (leaves drop into a pot; "?") | framing | none | none |
| "Heat damages the leaf cells. They lose their firm pressure, trapped air escapes, and the leaves go limp." ("HEAT"; illustrative leaf cutaway: "INSIDE A LEAF", pressure arrows fade, "CELLS SAG", air bubbles rise out, "AIR OUT", the section flattens, "LIMP!") | published mechanism (general plant tissue) | none | 3 |
| "Per gram, the calories don't change: twenty-three per hundred grams, raw or cooked." ("PER GRAM"; 100 g of each on two scales; two flames reading 23; "= SAME") | measured (calculated energy) | 23 vs 23 kcal per 100 g | 1, 2 |
| "But per cup: raw, about seven calories. Cooked, about forty." ("PER CUP"; two identical glass cups, loose vs packed; flames 7 and 41) | calculated | 30 g × 0.23 = 6.9 kcal; 180 g × 0.23 = 41.4 kcal | 1, 2 |
| "Six times the spinach in the same cup." ("6× THE SPINACH") | calculated | 180 / 30 = 6.0 | 1, 2 |
| "For leafy greens, a cup is not a cup." (six loose cups pop onto the balance until it levels with one packed cup; "A CUP ≠ A CUP") | payoff (from the rows above) | none | 1, 2 |

## Assumptions stated
- These are USDA averages. A cup of leaves weighs more or less depending on how loosely it is packed; the narration says "weigh the same" for the household measures, and "about" for the calories.
- "About seven" rounds 6.9 kcal and "about forty" rounds 41.4 kcal (the flame shows 41).
- Energy values are calculated by USDA (n = 0), not analysed.
- The video compares equal weights and equal cups. It never says how many raw cups cook down to one cup: SR28 gives no cooking yield, and boiling can lose some weight to the cooking water.
- "The calories don't change" is limited to energy. Some other nutrients do change per 100 g with boiling (vitamin C 28.1 → 9.8 mg; potassium 558 → 466 mg), and these are not claimed.

## Cross-checks
- Water per 100 g is 91.40 g raw and 91.21 g cooked, so the cooked leaf in this comparison is not a dried, concentrated leaf; its energy per gram matches.
- 6 × 6.9 kcal = 41.4 kcal, which equals one cooked cup: equal weight, equal energy.

## Drawings
- **To scale / exact:** the scale readouts (100 g each), the "180 g" tags, the flame numbers (23, 23, 7, 41) and the count of cups (six vs one).
- **Illustrative:** the leaf cutaway (cell shapes, counts, pressure arrows, number and size of air bubbles, how much the section flattens), the pot, steam and flames, the leaf faces, and the sizes of the raw mound vs the cooked clump in the per-gram scene.

## Not claimed
- Any health effect, or that cooked or raw spinach is better.
- How much raw spinach cooks down to one cup.
- Anything about other cooking methods (sautéed, steamed, frozen or canned spinach), or about other leafy greens' exact cup weights.
- Any change in vitamins or minerals with cooking.
