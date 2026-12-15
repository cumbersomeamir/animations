# 54 · English episode 39 (30 s) — "Built with no anode." (KAIST: a salt that primes the copper of an anode-free lithium battery; 2.6× capacity after 100 cycles)

- **Output:** `videos/media-diet/production/30s/2026-12-15-english-39/media-diet-30s-english39-01.mp4` (30.000 s, 1080×1920, 30 fps,
  H.264 yuv420p + AAC).
- **Thumbnail:** `…/thumbnail-english39-01.jpg` = frame 0 (the winning frame-zero candidate A).
- **Batch:** 39 (15 Dec 2026).
- **Start check:**
  - The checkout was at the remote tip 16bd9f7 (batch 38 delivered).
  - The episode-29 dependencies were intact and nothing was rendering.
  - There was no batch-39 folder, commit or checkpoint anywhere.
  - The session account differs from the account assigned in CLAUDE.md (noted, CLAUDE.md unchanged).

## Brief (verbatim essentials)
"Produce one fresh 30-second English app video. Cover one dated primary-source technology announcement from the last 72 hours with a
measurable change. Use a clearly dated recent story if needed. Check actual prior deliveries and substitute a verified fresh same-genre
angle if needed. Preserve approved format and feedback. Compare two truthful thumbnails at 160 px and use the stronger as frame zero.
Strong focal point, little text, immediate hook, animated proof, payoff and relevant app CTA. English voiceover and upper safe-area
English captions only. Original or licensed music below narration."

Delivery requirements:
- Exactly 30.000 s, 1080×1920, H.264/yuv420p with AAC.
- Verify full decode, frames, audio and captions.
- Commit and push the finished MP4 and the first-frame thumbnail, keeping prior deliveries.

## Subject (actual), dates, recency, topic-history check and feedback applied

### Subject
KAIST news release (Korean), dated 14 Dec 2026, on the Nature Communications paper by Lee, Song, Cho et al. (online 15 Nov 2026,
doi 10.1038/s41467-026-79429-1), team of Profs. Choi Nam-soon and Hong Seung-bum:
- **Anode-free cells.** No lithium metal goes in the negative electrode at assembly. On the first charge, lithium from the cathode is
  deposited on a thin copper current collector, saving the weight and space of a conventional anode.
- **The problem.** Uneven lithium deposits react with the electrolyte, so usable lithium and capacity are lost over cycles.
- **The cause found.** In the baseline electrolyte, a solvent (N,N-dimethylsulfamoyl fluoride) sticks to the copper first, and its layer
  changes once charging starts, giving an uneven protective film (SEI) and uneven lithium.
- **The fix.** DFT predicted the BF4- anion of added LiBF4 binds copper more strongly. It forms a thin layer before the first charge (KAIST:
  like priming a wall before painting). KPFM showed it hinders electron transfer into the electrolyte, and lithium deposited evenly and
  densely.
- **Results.** A 1.29 Ah multilayer pouch cell at 1.5 g electrolyte per Ah delivered 160 % more discharge capacity (2.6×) than the
  baseline-electrolyte cell after 100 cycles; 496.1 Wh/kg cell-level. A coin cell (90 %-Ni cathode, lean electrolyte) kept 80 % after
  200 cycles.

### Recency
- KAIST release dated 14 Dec 2026 (image stamped 09:54 KST); Interesting Engineering covered it on 15 Dec 2026, 08:17 UTC.
- About 1.5 days old at research time: inside the 72-hour window, no fallback needed. (The paper itself is from 15 Nov; the
  announcement is the dated news.)

### Repeat check
- context/11 and the records were searched for anode, lithium metal, copper, electrolyte, SEI, LiBF4, KAIST and battery.
- Nearest: english-22 (BYD flash charging: lithium plating on a graphite anode during fast charging, Joule heat) — a different
  mechanism about an existing anode. Also english-28 (Switch 2 glued vs screwed battery), english-16 (electric airliner), english-27
  (robot dog battery bay), english-34 (fuel cell), english-35 (compressed-air storage). None covers anode-free cells or electrolyte
  priming.
- Candidates set aside:
  - GaN transistor 59.8 W/mm (IE, 14 Dec) — niche, abstract unit;
  - gallium + sunlight e-waste recovery at 99.8 % purity (IE, 15 Dec) — weaker visual mechanism;
  - Kodiak driverless trucks for IKEA (IE, 15 Dec) — logistics news, no physics;
  - New York's largest offshore wind farm online (Electrek, 14 Dec) — no mechanism change;
  - BepiColombo separation at Mercury (ESA, 10 Dec) — outside 72 h;
  - next Starship flight — repeat of english-15;
  - a vendor AI launch — vendor-internal claims.

### Feedback applied
("More powerful, trendy… not hit or miss")
- A high-interest field (next-generation EV batteries) with a paradox hook ("BUILT WITH / NO ANODE").
- The mechanism is shown as it is spoken: lithium leaves the cathode and lands on copper; lumps pile up on the tips and grey out;
  anions settle first; a primer sweep; lithium lands flat.
- The proof is side by side (lumpy vs flat) and the payoff is one large, to-scale ratio (1× vs 2.6×).

### Format rule honoured
No decorative motion:
- Nothing moves except what the line describes. The lithium dots sit still in the cathode until "Charging"; the anions appear on "salt"
  and settle on "grip"; the sweep runs on "primer"; the flat layer grows on "lands … flat and dense".
- The calendar page flips on "December"; the cycle counter runs on "After a hundred cycles"; the bars rise on "pouch cell" and
  "delivered two point six times".
- No ambient particles. The glow sprites are static.

## Frame zero / thumbnail (two truthful candidates, compared at 160 px; only A exported)
- **A (winner, default):** the whole cross-section of the cell, frontal.
  - Cathode full of glowing lithium dots on top, separator, dark-blue electrolyte, bare copper foil at the bottom.
  - A gold dashed outline and a faint gold volume mark the empty place where an anode would sit, with a soft amber glow on the copper.
  - Hook "BUILT WITH" / "NO ANODE" (136 px, gold first line); chip "illustration · cell cross-section, not to scale".
- **B (rejected, `?hook=B`):** a three-quarter close-up from above on the copper and the gold ghost volume, with the cathode cropped
  behind the hook.
- **160-px phone grid** beside the english-35…38 thumbnails:

  | measure | A | B |
  |---|---|---|
  | hook cap height | ≈ 14.7 px | ≈ 14.7 px |
  | hook contrast | 19.4 : 1 | 17.2 : 1 |
  | focal contrast (99th percentile ÷ median luminance of the subject band) | 8.1 | 3.1 |
  | edge density | 0.12 | 0.09 |

  A wins. At 160 px it reads instantly as a battery with an empty, glowing slot. B reads as a vague orange box.
- Changes from the first preview: A pulled back and lowered so the whole cell sits under the hook band; the slot's gold fill raised
  slightly; B moved from a blurred frontal close-up to the three-quarter view (it still lost).
- That exact frame opens the film. S2 continues on the same cell from a three-quarter angle.

## Story and pacing (9 shots, cuts on caption boundaries)
1. **0–2.10, hook (A).**
2. **2.10–4.47, three-quarter view of the cell.** On "Charging" the cathode's lithium dots leave one after another, cross the separator
   and land on the copper; a thin first layer of lithium appears ("first charge" → "lithium plates onto copper"). Chip: "copper foil =
   current collector · illustration".
3. **4.47–7.82, close on the copper.** On "piles up unevenly" the deposit grows into uneven lumps and new lithium lands on the tallest
   tips ("uneven lumps"). On "waste lithium" the lump tips flash orange and turn grey ("lumps react · lithium lost"). Chip: "KAIST:
   uneven lithium reacts with the electrolyte".
4. **7.82–10.91, desk calendar.** The page flips up to "DEC 14 2026" on "December" ("14 Dec 2026" → "KAIST · South Korea"). Chip:
   "KAIST release, 14 Dec 2026 · Nature Communications".
5. **10.91–12.99, a second, fresh cell** (bare copper, cathode still full). On "before charging" the copper lights and "before the
   first charge" appears. Chip: "illustration · bare copper, cathode still full".
6. **12.99–17.37, close on the fresh copper.** On "salt" BF4 anions (boron + four fluorines) appear in the electrolyte ("LiBF4 salt
   added"); on "grip" they settle onto the copper row by row ("its anions grip copper first"); on "primer" a bright bar sweeps left to
   right and leaves an even mint layer ("an even primer layer"). Chip: "KAIST: BF4 anions coat Cu before the first charge".
7. **17.37–19.40, wide on both cells.** Left: the standard cell with its grey lumps. Right: on "lithium lands" the fresh cell's lithium
   crosses and grows as a flat, dense layer on the primer ("flat and dense"). Chip: "left: standard · right: LiBF4 added · illustration".
8. **19.40–25.52, "CAPACITY LEFT" card.** A counter runs "after 0 cycles" → "after 100 cycles" ("100 cycles"). On "pouch cell" the
   standard bar rises to 1×; on "delivered two point six times" the LiBF4 bar rises to 2.6× (to scale) ("2.6× the capacity"). Card
   footer "1.29 Ah pouch cells · same test". Chip: "KAIST: 160% more discharge capacity, 1.5 g/Ah".
9. **25.52–30, CTA:** the Media Diet sign flips up, with both cells in the background.

## Narration = captions (approved English voice) — 79 words, 26.46 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | This battery is built with no anode. (hook cue from frame 0 to the first cut: "BUILT WITH" / "NO ANODE") |
| V2 | 2.18 | Charging plates bare copper with lithium. |
| V3 | 4.55 | But it piles up unevenly, and the lumps waste lithium. (two cues) |
| V4 | 7.90 | On December fourteenth, Korean researchers showed a fix that starts before charging. (two cues; caption "December 14") |
| V5 | 13.07 | An added salt's ions grip the copper first, like primer on a wall, (two cues) |
| V6 | 17.45 | so lithium lands flat and dense. |
| V7 | 19.48 | After a hundred cycles, their pouch cell delivered two point six times the standard cell's capacity. (two cues; captions "100", "2.6") |
| V8 | 25.60 | Follow Media Diet for the physics behind the headlines. (CTA, ends 28.72) |

Whisper medium per take matches the script, with numbers written as digits.

Draft changes:
- **V2 v1/v2** ("Lithium plates onto bare copper…", "Charging plates lithium straight onto bare copper") were heard as "on a bare
  copper", so the line became "Charging plates bare copper with lithium."
- **V4 v1/v2** named "KAIST", which the voice rendered as "Kaist" / "Cayus" and "the fix starts" as "the fixed starts". It became
  "Korean researchers showed a fix that starts before charging"; the KAIST name is on screen.

## Operational
- Dependencies are symlinked from episode 29; frames and the encode are on disk; scratch is in the session scratchpad.
- The KAIST release, the Nature Communications article page and the Interesting Engineering article were saved and read directly.
- Script and build sequence: voice → starts (V1 at 0.05 s; gaps 0.30–0.32 s) → cues → audio → film.js (header + english-29 renderer
  core + episode body) → render with 4 resumable chunk workers.
- Music: the stem check before rendering put V4/V5/V7 at 11.2/11.6/9.4 dB under speech, so the chords under V3, V4, V5 and V7 were
  lowered (0.095/0.075/0.08/0.06): 13.4–17.4 dB under speech.

- QA: `SKIP_FRAMES=1 bash build/build.sh` (once) → thumbnail → JPEG.

## QA / limits (final export; details in the output folder's QA.md)
- **File:** SHA-256 af99fcd1932e09d55fa491989b3af494124541056ae90aa4ed07315b71fd8f00 (11.6 MB, CRF 20).
- **Stream:** 900 frames; video, audio and container all 30.000 s; H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng).
- **Decode and loudness:** full decode clean; −15.1 LUFS / −1.8 dBTP.
- **Layout:** caption ink y 354–596, x 186–892; labels x 204–878, y 1341–1476; 0 violations.
- **Captions and speech:** caption↔speech 12/12; Whisper word recall 1.0 on the full pass and per line.
- **Audio levels:** music 13.4–17.4 dB under speech.
- **Motion:** 15 chunk starts continuous; full 900-frame spike scan clean.
- **Thumbnail:** frame 0 = candidate A as JPEG (SHA-256 f916a1d8…2673f2). Mean abs diff vs the rendered frame 0 = 0.0; vs the encoded
  frame 0 = 1.78/255.
- **Cuts:** 2.10 · 4.47 · 7.82 · 10.91 · 12.99 · 17.37 · 19.40 · 25.52 s.

**Fixes:**
- Four pad chords lowered after the pre-render stem check (V7 music 9.4 → 14.6 dB under speech).
- Preview passes, listed in QA.md: cells lowered in frame, focus on the cut face, smaller anions, the primer film around the anion
  layer, a brighter flat lithium layer, calendar and capacity card pulled back, the card redesigned.

**Limits:**
- Lab cells, not a product; the figures are KAIST's own (release on its Nature Communications paper).
- The cells, lumps, molecules, primer sweep and ion paths are illustrative; the bars use the release's 2.6× ratio, not absolute
  capacities.
- Not yet watched or listened to by a human.
