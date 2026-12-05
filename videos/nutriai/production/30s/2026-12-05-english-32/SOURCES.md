# Sources: CalMeter English 30 s english-32 (soybeans → tofu, "WHERE'S THE FIBRE?"), retrieved 2026-12-05

Topic note: batch 32 asked for "What happens to protein and fiber when soybeans become tofu". I checked the delivered history (context `11` episode list, every `production/30s/*/SOURCES.md`). Tofu, okara and soy milk were never delivered. No episode has covered how processing soybeans keeps or removes nutrients. So **the requested topic was kept**, with a verified angle that suits a calorie app: **equal-calorie household portions (1/3 cup boiled soybeans vs 1/2 cup firm tofu, about 100 kcal each), plus the mechanism (straining out okara removes most of the fibre; curdling and pressing keep the protein)**.

Partial overlaps, disclosed:
- **english-14** (`context/28`): edamame vs green peas. Young soybeans as a protein source compared with peas, per 100 g and per cup. That episode had no processing and no fibre.
- **production #03 pomegranate** (`context/14`): one line on bottled juice having almost no fibre. That was a different food and a single line.
- **feedback-05 paneer** (`context/18`): a curd food's protein and fat, made from dairy. It had no straining and no fibre comparison.
- **english-28** (`context/43`): considered tofu calcium by coagulant as a topic and rejected it. Calcium is not used here.

Completed topics checked: mango, guava, pomegranate, papaya, orange, chickpeas ×2, paneer, peanuts vs peanut butter, egg + oil, raisins vs grapes, avocado vs cucumber, potato + butter, popcorn, rice, edamame vs peas, honey vs sugar, dark vs milk chocolate, watermelon vs raisins, passion fruit, kiwi, pistachios, coconut water vs meat, pineapple, milk calcium, carrot vitamin A, apple peel fibre, mushrooms + UV vitamin D, bread vs chips sodium, egg white vs yolk, frozen peas, iceberg vs romaine, lentils + lemon iron.

1. USDA FoodData Central, SR Legacy, "Soybeans, mature cooked, boiled, without salt", **FDC ID 174271** (NDB 16109), per 100 g: 172 kcal, protein 18.21 g, total dietary fibre 6.0 g, water 62.55 g; household portion 1 cup = 172 g. https://fdc.nal.usda.gov/food-details/174271/nutrients
2. USDA FoodData Central, SR Legacy, "Tofu, firm, prepared with calcium sulfate and magnesium chloride (nigari)", **FDC ID 172448** (NDB 16126), per 100 g: 78 kcal, protein 9.04 g (n = 4), total dietary fibre 0.9 g (n = 5), water 82.93 g; household portion 0.5 cup = 126 g. https://fdc.nal.usda.gov/food-details/172448/nutrients
3. Joo KH, Kerr WL, Cavender GA. "The Effects of Okara Ratio and Particle Size on the Physical Properties and Consumer Acceptance of Tofu." *Foods* 2023;12(16):3004, doi:10.3390/foods12163004 (CC BY 4.0), https://pmc.ncbi.nlm.nih.gov/articles/PMC10453527. Quotes used:
   - "Okara, the solid byproduct of soymilk production, poses a sustainability concern, despite being rich in fiber and other healthful compounds."
   - "the cooked soy slurry was separated into the okara (residue) and the soymilk (filtrate) by filtration through six layers of grade 90 cheesecloth"
   - Okara is 52.8–58.1 % fibre of dry mass; "tofu has roughly one-tenth the fiber of okara (5.4%) but a much higher protein (53.9%)"
   - The curd was coagulated, moulded and pressed with a weight.
4. Tara McHugh, "How Tofu Is Processed", *Food Technology Magazine* (IFT), February 1, 2016, https://www.ift.org/food-technology-magazine/how-tofu-is-processed. Quotes used:
   - "the soy milk needs to be separated from the solid soy pulp or fiber, also known as okara. This can be done through centrifugation and/or filtration."
   - Coagulation's "purpose is to coagulate the protein and oil in the soy milk."
   - "the soy curd is pressed to release the excess liquid (whey permeate)"

Supporting files:
- Excerpts with file hashes: `research/tofu-process-excerpts-2026-12-05.txt`.
- Extracts: `research/fdc-soybeans-tofu-key-values.json`, from `FoodData_Central_sr_legacy_food_json_2021-10-28.zip` (sha256 789240d4…f96bc7). Cross-checks: FDC 172475 raw firm tofu with calcium sulfate, FDC 172446 soymilk, FDC 172452 okara (no fibre value in SR Legacy), FDC 174270 raw soybeans.
- SR28 rows: `research/sr28-soy-tofu-rows.txt` (`sr28asc.zip` sha256 8308fd1d…ee70a).
- Calculations: `research/soy-tofu-calculations.txt`.

Licences and use: USDA data is public domain; the journal article is CC BY 4.0; IFT is quoted for verification only.

| Claim (spoken / on screen) | Type | Value | Source |
|---|---|---|---|
| "WHERE'S THE FIBRE?" (frame 0: a soybean holding three fibre ropes, a tofu block holding one, shrugging); "Soybeans become tofu. So where does the fibre go?" | framing | ropes illustrative 3 : 1 (computed 3.44 : 1.13 g) | 1, 2 |
| a third cup of cooked soybeans and half a cup of firm tofu: about a hundred calories each ("1/3 CUP", "1/2 CUP", flame badges 99 / 98, "100 kcal EACH") | measured + calculated | 172 × 0.573 = 98.6 kcal; 78 × 1.26 = 98.3 kcal | 1, 2 |
| protein: about ten grams versus eleven ("10 g", "11 g"; towers of 10.4 and 11.4 blocks, 1 block = 1 g) | measured + calculated | 18.21 × 0.573 = 10.4 g; 9.04 × 1.26 = 11.4 g | 1, 2 |
| but fibre: about three and a half grams versus one ("3.5 g", "1 g"; 3.44 and 1.13 ropes, 1 rope = 1 g) | measured + calculated | 6.0 × 0.573 = 3.44 g; 0.9 × 1.26 = 1.13 g | 1, 2 |
| making tofu strains out okara, the fibre-rich bean pulp ("OKARA", "FIBRE-RICH PULP"; the slurry poured through a cloth-lined strainer, soy milk drains into a bowl) | authoritative | okara separated by filtration (or centrifugation); rich in fibre (52.8–58.1 % of dry mass) | 3, 4 |
| then the soy milk is curdled: its protein forms curds that are pressed ("PROTEIN CURDS", "PRESSED") | authoritative | coagulation "to coagulate the protein and oil in the soy milk"; "the soy curd is pressed" | 3, 4 |
| tofu keeps the protein; the whole bean keeps the fibre ("TOFU: PROTEIN", "BEAN: FIBRE"; the bean on 10 blocks with 3 ropes, the tofu on 11 blocks with 1 rope) | summary of the rows above | 10 vs 11 g protein; 3.4 vs 1.1 g fibre | 1–4 |

Assumptions stated:
- USDA averages for boiled mature soybeans and nigari firm tofu.
- "About a hundred" covers 98.3–98.6 kcal.
- 3.44 g is spoken as "about three and a half".
- The boiled-soybean protein and fibre values have 0 analytical data points (derived; energy calculated).
- Tofu varies by brand, coagulant and firmness.

Cross-check: the result holds per calorie, and the denser FDC 172475 tofu agrees in direction:
- Soybeans: 10.6 g protein and 3.5 g fibre per 100 kcal.
- Nigari tofu: 11.6 g protein and 1.2 g fibre per 100 kcal.
- FDC 172475: 12.0 g protein and 1.6 g fibre per 100 kcal.

Tofu's dry matter (53.0 % protein, 5.3 % fibre) matches the paper's 53.9 % / 5.4 %.

Drawings:
- To scale: blocks (1 g protein each) and ropes (1 g fibre each) in the cups scene.
- Rounded to whole blocks and ropes: the payoff pedestals and ropes (10 / 11 blocks, 3 / 1 ropes) and the hook's ropes.
- Simplified: the strainer, curds, mould and press show the household/lab filtration route. Factories may centrifuge instead (source 4).
- Illustrative only: the curds are drawn as protein blocks clumping in white curd. Coagulation also traps the oil (source 4), which the video does not show.

Not claimed:
- That tofu has no fibre (it has about 1 g in this portion).
- That okara's exact fibre per portion is known (SR Legacy has no okara fibre value).
- Anything about soy and health, hormones or allergies.
- That either food is better or worse.

Composition follows `context/25-feedback-rules-2026-11-11.md` (incl. the 2026-11-15 and 2026-11-19 addenda) and the live feedback in `context/34-continuation-2026-11-18.md`. Thumbnail direction comes from the batch 29–32 briefs.

Licences: original code; original synthesized ambient bed and foley; Kokoro-82M (Apache-2.0) via kokoro-onnx (MIT); faster-whisper (MIT) for QA only; @napi-rs/canvas (MIT); Inter (OFL 1.1); USDA data public domain; the app icon is the app's own approved asset (`assets/icon.png`).
