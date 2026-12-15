# Sources: CalMeter English 30 s english-39 (ground beef 85/15: a quarter pound raw cooks into an 83 g patty; water cooks off, about a third of the fat drips out, per 100 g the calories go up but the whole patty goes down, "BURGER / SHRANK?"), retrieved 2026-12-15

## Topic note
Batch 39 asked for "How lentils change in weight as they absorb water during cooking", comparing dry-equivalent portions. Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md`, the context notes and a `git grep` of the whole workspace. The topic repeats delivered work:
- **english-13** (`context/27-production-30s-english13-rice.md`) was dry vs cooked rice by the same original portion: "water changed the number". Lentils absorbing water is the same mechanism with a different food.
- **The same lentils request was already replaced once**, in batch 27 (`context/42-…`). The same water-uptake request type was replaced again for pasta (batch 36, `context/51-…`) and oats (batch 38, `context/53-…`).
- **english-31** (`context/46-…`) was about lentils (lentils with lemon, iron).
- The reverse mechanism (water leaving and concentrating the numbers) is also taken: grapes vs raisins (english-08; refused again in batches 26 and 34).

I replaced it with a verified topic in the same genre (cooking changes a food's weight, so the number you log depends on which state you weighed, compared on the same original portion): **ground beef, 85 % lean / 15 % fat, a quarter pound raw vs the patty it cooks into.**
- The portion is USDA's own "patty (yield from 1/4 lb raw meat)". It is the raw-weight analogue of a "dry-equivalent portion": the same starting amount, followed through cooking.
- New food: `git grep` finds no beef, burger, patty, pork, lamb or drippings topic in any context note, `SOURCES.md` or `QA.md`.
- New mechanism and payoff: weight leaves as water *and* fat. So, unlike water uptake, the calories per 100 g go up while the whole portion's calories go down, and the difference stays in the pan.
- Kept from the brief: weight change during cooking, the same starting portion compared before and after, playful tactile characters (patties and fat drops with faces and arms), verified data, the CTA "Track your nutrition with CalMeter."
- Partial overlaps disclosed:
  - english-34 (chicken, skin on vs off, roasted: another meat, and fat).
  - english-13 (rice: cooked vs raw weight on a scale).
  - The calories-per-100 g vs per-portion idea also appeared in water-uptake episodes, in the opposite direction.
- Audience note: the context states no audience, market or dietary restriction (a `grep` for india, vegetarian, audience, market, halal and cultural found nothing relevant). The app also has Hindi episodes, and beef can be sensitive for some viewers. This is flagged in the delivery report so the topic can be swapped if the English feed targets that audience.

## Sources
1. **USDA FoodData Central, SR Legacy, "Beef, ground, 85% lean meat / 15% fat, raw", FDC ID 171796 (NDB 23567).**
   - Per 100 g: energy 215 kcal (calculated, n = 0), fat 15.00 g (n = 72), protein 18.59 g (n = 72, SE 0.163), water 65.66 g (n = 107).
   - 4 oz = 113 g. USDA's beef energy factors are protein 4.27, fat 9.02 kcal/g.
   - https://fdc.nal.usda.gov/food-details/171796/nutrients
2. **USDA FoodData Central, SR Legacy, "Beef, ground, 85% lean meat / 15% fat, patty, cooked, pan-broiled", FDC ID 174033 (NDB 23569).**
   - Per 100 g: energy 232 kcal (calculated), fat 14.02 g (n = 36, SE 0.304), protein 24.62 g (n = 36, SE 0.323), water 60.61 g (n = 36).
   - Portion: **1 patty (yield from 1/4 lb raw meat) = 83 g** (n = 18, SD 4.3 g).
   - https://fdc.nal.usda.gov/food-details/174033/nutrients
3. **USDA FoodData Central, SR Legacy, "Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled", FDC ID 174032 (NDB 23568).** Cross-check only.
   - Per 100 g: 250 kcal, fat 15.41 g, protein 25.93 g, water 57.98 g.
   - 1 patty (yield from 1/4 lb raw meat) = 77 g (n = 42, SD 5.2 g).
   - https://fdc.nal.usda.gov/food-details/174032/nutrients
4. **USDA SR28 documentation, "Ground Beef Products".** It describes the study: patties pressed from 112 g of beef, cooked to 160 °F, no fat added. Excerpt in `research/sr28-doc-ground-beef-excerpt.txt`.
5. **USDA ARS Nutrient Data Laboratory, "USDA Table of Cooking Yields for Meat and Poultry" (December 2012).** https://www.ars.usda.gov/ARSUserFiles/80400525/Data/retn/USDA_CookingYields_MeatPoultry.pdf (fetched 2026-12-15, HTTP 200, 162957 bytes, sha256 `5a13eb6a…4bfc36`)
   - Introduction: cooking yields reflect "changes in food weights resulting from moisture and fat losses during cooking".
   - Row "Beef, ground, medium fat (12%-22%), patty", pan-broiled, NDB 23574: yield 73 % (n = 4, SD 2.8, range 71–76), moisture change −20.8 %, fat change −6.2 % (of raw weight).
   - Reference rows: low-fat patty pan-broiled 77 %, high-fat 69 %.
6. **Reference only:** 80 % lean / 20 % fat raw (FDC 174036 / NDB 23572) and pan-broiled patty (FDC 171798 / NDB 23574) show the same direction (254 → 246 kcal per 100 g). They are not on screen.

## Supporting files
- `research/sr28-ground-beef-rows.txt`: SR28 FOOD_DES, WEIGHT and NUT_DATA rows (protein, fat, energy, water, saturated fat, sodium) for 23567, 23569, 23568, 23572 and 23574, from `sr28asc.zip`.
- `research/fdc-ground-beef-key-values.json`: the same five foods from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`, including the calorie conversion factors. The values match SR28; FDC rounds to one decimal.
- `research/sr28-doc-ground-beef-excerpt.txt`: the SR28 documentation section on the ground beef study.
- `research/usda-cooking-yields-excerpts-2026-12-15.txt`: the cooking-yields introduction, study description, definitions and ground-beef rows, with the PDF's hash.
- `research/ground-beef-calculations.txt`: every calculation, plus what is not claimed.

## Licences and use
USDA data and publications are public domain.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "Where does a quarter of this burger go?"<br>On screen: "BURGER / SHRANK?" on frame 0; a cooked patty sizzles in a skillet inside a dashed outline of its raw size. | question, from the rows below | 30 g of 113 g = 26.5 % | 1, 2 |
| "Into the pan."<br>On screen: "INTO THE PAN!"; a fat drop plops into the drippings. | summary | see below | 2, 5 |
| "USDA: a quarter pound of raw beef cooks down to about eighty-three grams."<br>On screen: "USDA", "¼ lb RAW", a raw patty on a tray on a scale counting to 113 g; it hops to the second scale, browns and shrinks, which counts to 83 g; "≈ 83 g", "PAN-BROILED", "−30 g". | measured | 113 g raw → 83 g patty (n = 18, SD 4.3) | 1, 2 (cross-check 5: 73 %) |
| "Water cooks off, and about a third of the fat drips out."<br>On screen: "WATER" with steam, "≈ 24 g"; "⅓ OF THE FAT", "DRIPS OUT", five fat drops slide into the drippings, "≈ 5 g". | calculated | water 74.2 → 50.3 g (−23.9 g); fat 16.9 → 11.6 g (−5.3 g, 31 % of the raw fat) | 1, 2 (direction: 5) |
| "So per hundred grams, cooked beef lists more calories,"<br>On screen: "PER 100 g", both patties on scales at 100 g, "215 kcal" (raw) and "232 kcal" (cooked) with ↑. | measured (calculated energy) | 215 → 232 kcal per 100 g (+8 %) | 1, 2 |
| "but the whole patty drops from about two forty to about one ninety."<br>On screen: "PER PATTY", 24 kcal blocks (1 block = 10 kcal) on a raw patty, "≈ 240 kcal"; the patty cooks and 5 blocks fall into a small pan; "≈ 190 kcal", "COOKED PATTY". | calculated | 113 g × 2.15 = 242.9 kcal; 83 g × 2.32 = 192.6 kcal | 1, 2 |
| "Nearly all the protein stays."<br>On screen: "PROTEIN", bars "¼ lb RAW" 21.0 g and "PATTY" 20.4 g, "NEARLY ALL STAYS ✓". | calculated | 113 g × 18.59 % = 21.0 g; 83 g × 24.62 % = 20.4 g (97 %) | 1, 2 |
| "Count the raw package, and you also count the fat left in the pan."<br>On screen: "RAW PACKAGE", the tray "≈ 240 kcal" and the plated patty "≈ 190 kcal"; an arrow from the tray to the skillet; "≈ 50 kcal", "LEFT IN THE PAN". | calculated (payoff) | 242.9 − 192.6 = 50.4 kcal = fat 5.3 g × 9.02 + protein 0.6 g × 4.27 | 1, 2 |

## Assumptions stated
- **The comparison is per quarter pound of raw beef.** USDA's own portion links the raw and cooked rows: 1 patty (yield from 1/4 lb raw meat) = 83 g, pan-broiled.
- **Rounding.** "A quarter" is 26.5 %. "About eighty-three grams" is USDA's portion. "About a third" of the fat is 31 %. "About two forty" rounds 242.9 kcal and "about one ninety" rounds 192.6 kcal. "≈ 24 g" water, "≈ 5 g" fat and "≈ 50 kcal" are rounded from 23.9 g, 5.3 g and 50.4 kcal.
- **Separate samples.** The raw and cooked rows come from separate samples (regression estimates for each lean level), and energy is calculated by USDA from protein and fat (n = 0). With the yield's SD (83 ± 4.3 g), the patty is 183–203 kcal.
- **"About a third of the fat."** This is the SR-row value (31 %). The cooking-yields table's category average (−6.2 % of raw weight, for 12–22 % fat beef) would mean 41 % of the fat for a 15 %-fat patty, so "about a third" is the conservative figure.
- **"Left in the pan."** In pan-broiling the drippings stay in the skillet. The drippings are mostly water; the ≈ 50 kcal they carry is almost all fat (5.3 g × 9.02 = 47.8 kcal) plus a little protein (2.6 kcal).
- **The payoff is about matching what you weigh to the right entry.** Logging the raw package counts ≈ 240 kcal for a patty that delivers ≈ 190. Logging the patty's 83 g with the raw entry would undercount (178 kcal). The publishing caption states the rule: raw weight with the raw entry, cooked weight with the cooked entry.

## Cross-checks
- SR28 ASCII and the FDC SR Legacy JSON give the same values for all five foods.
- The cooking-yields table gives 73 % for a medium-fat pan-broiled patty (range 71–76 %), matching 83 / 113 = 73.5 %.
- Broiled instead of pan-broiled: a 77 g patty at 192.5 kcal, fat 11.9 g, protein 20.0 g. That is the same story, not on screen.
- The 80/20 rows point the same way (per 100 g 254 → 246 kcal; fat leaves). Not on screen.

## Drawings
- **To scale / exact:**
  - The scale readouts (counting to 113 g and to 83 g; "100 g" for the per-100 g comparison).
  - The kcal blocks: 24 blocks = 240 kcal, 5 fall to the pan, 19 remain = 190 kcal (1 block = 10 kcal).
  - The protein bars (21.0 g vs 20.4 g at the same scale).
  - The five fat drops in the pan scene (≈ 1 g each, ≈ 5 g).
  - The numbers "≈ 83 g", "−30 g", "≈ 24 g", "≈ 5 g", "215 / 232 kcal", "≈ 240 / ≈ 190 kcal", "≈ 50 kcal".
- **Illustrative:**
  - The skillet, the foam tray (plain "¼ lb" sticker, no brand), the plate, the steam, the sizzle, the drippings pool and its level.
  - The patty shrink (the dashed outline shows the raw size; the cooked patty is drawn smaller and thicker, not to an exact volume).
  - The faces and arms, the fat drops' faces, the hop between scales.

## Not claimed
- That every pan, heat, cooking time, lean ratio or brand gives these numbers.
- That the drippings are only fat (they are mostly water).
- Any health effect of fat or saturated fat, or that one form is better to eat.
- Food-safety guidance (the USDA study cooked to 160 °F; no temperature is stated in the video).
- Saturated fat (6.5 → 4.4 g), sodium or other nutrients (in the research notes only).
- Other lean-to-fat ratios on screen.
