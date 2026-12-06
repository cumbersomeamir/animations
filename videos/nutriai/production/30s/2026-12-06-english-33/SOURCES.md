# Sources: CalMeter English 30 s english-33 (canned pink salmon vs light tuna, omega-3s, "WHICH CAN?"), retrieved 2026-12-06

## Topic note
Batch 33 asked for "plain yogurt versus strained yogurt, showing what drains with the whey and comparing verified protein per 100 g". Before starting, I checked the delivery history: the context `11` episode list, every `production/30s/*/SOURCES.md` and the context notes. The topic is a repeat:
- **english-28** (`context/43`) received a brief for this same subject ("Why Greek yogurt can have more protein per spoon", whey draining away). It rejected the topic for this reason: "Greek yogurt = straining off whey concentrates protein per gram: the liquid-removal concentration of english-08 (raisins), english-10 (roasted chickpeas) and english-17, and the curd-and-whey protein of feedback-05 (paneer)."
- **english-32** (`context/47`, the previous batch) showed the same straining mechanism: okara strained out of soy slurry, and protein curds pressed so the whey drains.

So I replaced it with a substantially different, verified topic in the same genre (a two-food comparison on the same portion): **canned pink salmon vs light tuna canned in water: omega-3s (EPA + DHA) in the same 3 oz (85 g) serving**.
- New food group: fish. No fish, salmon, tuna or omega-3 appears in any earlier delivery; I searched every context note and production folder.
- New nutrient: marine omega-3 fats.
- New mechanism: oily fish vs lean fish. Omega-3s are a type of fat, so an oily fish carries more of them.
- Practical payoff for a calorie app: for more omega-3s pick salmon, at a cost of 44 more calories per serving.

## Sources
1. **USDA FoodData Central, SR Legacy, "Fish, salmon, pink, canned, drained solids", FDC ID 175175 (NDB 15260).**
   - Per 100 g: EPA (20:5 n-3) 0.334 g, DHA (22:6 n-3) 0.743 g, DPA 0.089 g, ALA 0.048 g (each n = 17); total fat 5.02 g (n = 17); protein 23.10 g; water 70.71 g; energy 138 kcal (calculated).
   - Household weights: 3 oz = 85 g; 1 can drained solids = 315 g.
   - https://fdc.nal.usda.gov/food-details/175175/nutrients
2. **USDA FoodData Central, SR Legacy, "Fish, tuna, light, canned in water, drained solids", FDC ID 173709 (NDB 15121).**
   - Per 100 g: EPA 0.028 g, DHA 0.196 g, DPA 0.004 g, ALA 0.002 g (each n = 12); total fat 0.96 g (n = 24); protein 19.44 g; water 78.14 g; energy 86 kcal (calculated).
   - Household weights: 3 oz = 85 g; 1 can = 165 g.
   - https://fdc.nal.usda.gov/food-details/173709/nutrients
3. **MedlinePlus (U.S. National Library of Medicine), "Omega-3 fats - Good for your heart"**, review date 4/30/2026. https://medlineplus.gov/ency/patientinstructions/000767.htm. Quotes used:
   - "Omega-3 fatty acids are a type of polyunsaturated fat. We need these fats to build brain cells and for other important functions."
   - "Your body does not make omega-3 fatty acids on its own. You need to get them from your diet. Certain fish are the best sources of omega-3s."
   - "Oily fish rich in omega-3s include: Salmon Mackerel Albacore tuna Trout Sardines"
   - "Oily fish, such as salmon and tuna, contain two kinds of omega-3s. These are EPA and DHA."

## Supporting files
- `research/sr28-salmon-tuna-rows.txt`: the SR28 rows. From `sr28asc.zip`, sha256 8308fd1d…ee70a.
- `research/fdc-salmon-tuna-key-values.json`: from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip`, sha256 789240d4…f96bc7. The bulk JSON labels EPA as "PUFA 2:5 n-3 (EPA)" (a typo in the file); the values match SR28.
- Cross-checks in both files: canned sockeye salmon (FDC 173693) and farmed Atlantic salmon, cooked (FDC 175168).
- `research/medlineplus-omega3-excerpts-2026-12-06.txt`: the excerpts, with the saved page's hash.
- `research/salmon-tuna-calculations.txt`: the calculations.

The NIH Office of Dietary Supplements omega-3 fact sheet refused automated access (a Cloudflare block for curl and HTTP 403 for the fetch tool). I did not retry it and do not cite it.

## Licences and use
USDA data is public domain. MedlinePlus is quoted for verification only.

## Claims
| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "WHICH CAN?" (frame 0: nine golden drops over the salmon can, two over the tuna can); "Two cans of fish, same serving. Which has more omega-threes?" | framing | drops illustrative 9 : 2 (computed 9.15 : 1.90 at 100 mg a drop) | 1, 2 |
| "3 OZ (85 g) EACH" | household weight | 85 g for both foods (SR28 WEIGHT) | 1, 2 |
| "Canned pink salmon: about nine hundred milligrams" ("EPA + DHA", "900 mg"; 9.16 drops in the gauge) | measured + calculated | (0.334 + 0.743) × 0.85 = 0.915 g | 1, 3 |
| "Light tuna, in water: about two hundred" ("200 mg"; 1.90 drops) | measured + calculated | (0.028 + 0.196) × 0.85 = 0.190 g | 2, 3 |
| "NEARLY 5×" (on screen only) | calculated | 915 / 190 = 4.8 | 1, 2 |
| "Why? Omega-threes are a type of fat" ("A TYPE OF FAT"; golden oil drops glow in the salmon) | authoritative | "a type of polyunsaturated fat" | 3 |
| "and salmon is an oily fish" ("OILY FISH"; 4.27 fat cubes at 1 g each, "4.3 g") | authoritative + measured | salmon is listed among oily fish; fat 5.02 × 0.85 = 4.27 g | 1, 3 |
| "This tuna has under a gram of fat" ("< 1 g FAT"; 0.82 cube, "0.8 g") | measured + calculated | 0.96 × 0.85 = 0.82 g | 2 |
| "Your body needs them from food, to build brain cells" ("FROM FOOD", "BRAIN CELLS"; drops from a forkful of salmon turn into brain cells) | authoritative | "Your body does not make omega-3 fatty acids on its own. You need to get them from your diet." "We need these fats to build brain cells" | 3 |
| "For more omega-threes, pick salmon: forty-four more calories" ("PICK SALMON"; flame badges 117 and 73; "+44 kcal") | calculated | 138 × 0.85 = 117.3; 86 × 0.85 = 73.1; difference 44.2 kcal | 1, 2 |

## Assumptions stated
- These are USDA averages for these two canned products. Brands vary, and so do salmon species (sockeye is higher) and tuna types (albacore is oilier than light tuna).
- "Omega-threes" here means EPA + DHA, the two named by source 3 and labelled on screen. Adding DPA and ALA gives salmon 1.03 g and tuna 0.20 g, so the comparison only widens (5.3×).
- "About nine hundred" rounds 915 mg, and "about two hundred" rounds 190 mg.
- Energy values are calculated by USDA (n = 0).
- Source 3 lists albacore, not light tuna, among oily fish. The video says only "this tuna" (light tuna canned in water) is lean.

## Cross-checks
- Per calorie, salmon still has 3.0× the EPA + DHA: 780 vs 260 mg per 100 kcal.
- Canned sockeye has 1.08 g EPA + DHA per 3 oz, and farmed Atlantic salmon, cooked, has 1.83 g (n = 2).

## Drawings
- **To scale:** the gauge tubes (1 drop = 100 mg EPA + DHA, two drops a row, the last drop clipped to its fraction) and the fat cubes (1 cube = 1 g fat). The drawn 9.16 drops differ from the computed 9.15 by 1 mg, which is under a pixel.
- **Rounded:** the hook and payoff drops (9 vs 2).
- **Illustrative:** golden drops inside the salmon piece stand for its oil. The brain cells built from drops illustrate "to build brain cells"; they are not a physiological model.

## Not claimed
- Any heart, brain or disease benefit beyond the MedlinePlus "build brain cells" sentence.
- Mercury or sodium comparisons, or how many servings a week to eat (the AHA advice quoted in source 3 is context only).
- That tuna is a poor food.
- That either food is healthier overall.

## Composition and licences
- Composition follows `context/25-feedback-rules-2026-11-11.md` (including the 2026-11-15 and 2026-11-19 addenda) and `context/34-continuation-2026-11-18.md`. Thumbnail direction comes from the batch 29–33 briefs.
- Original code; original synthesized ambient bed and foley.
- Kokoro-82M (Apache-2.0) via kokoro-onnx (MIT); faster-whisper (MIT) for QA only; @napi-rs/canvas (MIT); Inter (OFL 1.1).
- USDA data is public domain.
- The app icon is the app's own approved asset (`assets/icon.png`).
