# 48 — english-35 (2026-12-11, batch 35) 30 s #01 — English: "Where does it go?" — a dead laptop and e-waste: donate what works, give what's dead to a registered recycler

**Status: DONE.** `videos/help/production/30s/2026-12-11-english-35/help-30s-english35-01.mp4` · SHA-256 `82810ce21691569f707690abe0342132a2225378387e9046c2396384b3bb3f58`.
Thumbnail `help-30s-english35-thumbnail.png` (frame 0 + "OLD LAPTOP / WHERE TO?") · SHA-256 `3f7717f642576fc5f5fe5de8ecadb28ff42977c49f13cabad78e1dadc6b4ce2e`.
Checks before starting: no render, ffmpeg or voice process active; batch 34 complete and pushed (HEAD = origin `66777cf`; MP4 SHA prefix 2def756b,
untouched); no `2026-12-11-english-35` folder locally or on `origin/claude-video/help`; toolchain (Kokoro venv + models, Vosk, scratchpad tools) present.

## Brief (2026-12-11, kept for future iterations)
Topic "How a verified charity refurbishes donated laptops for students", dignified visuals, latest official Help icon. **Check actual delivered
history for repeats and replace with a fresh same-genre angle if needed.** Keep the approved app format and feedback. Compare two truthful 160 px
cover candidates and use the stronger as frame zero. Immediate hook, visual proof, payoff, short app CTA; English voiceover and upper-safe-area
English captions; licensed or original music; 30.000 s vertical 1080×1920 H.264/yuv420p AAC; verify full decode, audio and representative frames;
push MP4 + first-frame thumbnail to `claude-video/help`, keeping all old outputs; exact output
`videos/help/production/30s/2026-12-11-english-35/help-30s-english35-01.mp4`.

## Topic check (records 12–47) → proposal REPLACED with a fresh angle
- **Covered:** feedback-05 (record 18, Hindi, "before donating a used phone to a student, check three things") — a student needs a device for online
  classes; check the apps it must run, battery and charging, sign out and reset to erase personal data; "donate only a phone you have checked". A
  charity refurbishing donated laptops for students is the same donor question (is my old device useful to a student?) and the same mechanism
  (test, battery, wipe data, pass it on) with a new object — the same reasoning that replaced the bakery-rescue brief in batch 33.
- **Fresh angle (same subject, different mechanism and donor message):** *What happens to a device that cannot be refurbished?* Broad (every home
  has a dead phone or laptop), informative (WHO on informal e-waste recycling; India's E-Waste Rules 2022), tied to giving (donate what works; give
  what's dead to a registered recycler) and to Help's donating essentials. No record, script or caption mentions e-waste, recycling, lead or
  laptops (grep: "laptop" only as a prop note about lunchbox lids in 11).

## LIVE feedback applied (verbatim in 11)
Style kept (stage, palette, narrator, soundtrack, caption look, CTA; new choreography: a dead laptop on a smoking scrap heap of circuit boards and
wires, a WHO text card, flames on "burned", a laptop dropping onto the heap on "dumped", dark lead particles and a LEAD tag, a mother holding a
child's hand beside drifting smoke, a generic E-WASTE RECYCLER shop front stamped REGISTERED with RECYCLERS / PRODUCERS / REFURBISHERS tags, a
working laptop dropping into a DONATE box and a dead one into a registered E-WASTE bin). Icon re-taken from Google Play on 2026-12-11 before QA.

## Store / icon check (2026-12-11)
Play listing downloaded directly: "Updated on Sep 15, 2026". The og:image at =s512 is **byte-identical** to `assets/icon.png` (SHA-256
0646d82d…eebd4); the CTA draws that file. No App Store link on the listing.

## Frame zero and thumbnail: two truthful concepts at 160 px
- **A — one object:** a large open laptop with a dark screen and an empty-battery icon on the cloth; "OLD LAPTOP / WHERE TO?".
- **B — context:** the same dead laptop tilted on a scrap heap with small flames and a smoke plume; same words.
- Round 1 (3:4 centre crop and 9:16, beside the english-33/34 thumbnails): B's smoke disappeared at 160 px and an old phone crossed the floor strip;
  A's dark screen did not say "dead" → soft but denser smoke, phone moved, empty-battery icon on both from frame 0. Round 2: **B wins** — the laptop
  stays the single focal point and the flames + smoke give immediate tension that the episode resolves; A is clean but calm. Only B exported;
  A's code deleted. Comparison images kept outside the repo (session scratchpad `phone_grid35c.png`).
- **Opening-shot payoff:** the screen flickers and stays dead on "won't start" (1.4 s); smoke rises; "?" on "where" (2.1 s); WHO's warning about
  burning follows at 3.6 s.

## Story (Theory of Marketing) and final script (English; 60 words; 21.8 s of speech)
| Beat | Start–end (s) | Line |
|---|---|---|
| Hook | 0.10–2.87 | An old laptop that won't start. Where does it go? |
| Authority | 3.60–9.16 | The World Health Organization warns: burned or dumped electronic waste can release lead. |
| Stakes | 9.85–12.35 | Children and pregnant women are most at risk. |
| Open question | 13.00–13.94 | So where should it go? |
| Proof (rule) | 15.00–18.52 | In India, only registered firms may collect and process it. |
| Payoff | 20.40–24.33 | Donate what still works. Give what's dead to a registered recycler. |
| CTA | 27.10–29.67 | To donate essentials in Lucknow, download Help. |
Pronunciation: "e-waste" → ASR "you waste" in a test take; narrated as "electronic waste" (screen keeps "E-waste").

## Sources (accessed 2026-12-11) and claim status
- **E1** World Health Organization, "Electronic waste (e-waste)" fact sheet, 1 October 2024
  (https://www.who.int/news-room/fact-sheets/detail/electronic-waste-(e-waste); local SHA-256 prefix 69c8ba1b…): "Lead is a common substance released
  into the environment when e-waste is recycled, stored or dumped using informal activities, including open burning"; "Children and pregnant women
  are particularly vulnerable."; "Open burning and heating are considered the most hazardous activities due to the toxic fumes created."; heading
  "Children are the most vulnerable"; "In 2022, an estimated 62 million tonnes of e-waste were produced globally. Only 22.3% was documented as
  formally collected and recycled" (not narrated).
- **E2** Ministry of Environment, Forest and Climate Change, PIB press release, 14 December 2023 (Rajya Sabha reply), "E-Waste (Management) Rules,
  2022 in force since 1st April, 2023" (https://pib.gov.in/PressReleasePage.aspx?PRID=1986201; prefix 52d985c9…): "Under these rules, collection and
  processing of e-waste can be carried out only by registered producers, recyclers and refurbisher."; "if un-scientific and crude methods are used for
  processing … or if the material is disposed in open, then it may cause health risks". CPCB figures in the same release (2021-22: 32.92% of
  estimated e-waste collected, dismantled and recycled/disposed) were not narrated.
- Context only (not quoted on screen): summaries of the 2022 Rules note that individual consumers are not a regulated category; the hand-over duty
  applies to bulk consumers. So the payoff is phrased as advice.

| Claim (spoken) | Status | Support |
|---|---|---|
| An old laptop that won't start. Where does it go? | question (premise) | — |
| WHO warns: burned or dumped electronic waste can release lead | documented | E1 |
| Children and pregnant women are most at risk | documented (paraphrase of "particularly vulnerable" / "the most vulnerable") | E1 |
| So where should it go? | question | — |
| In India, only registered firms may collect and process it | documented ("registered producers, recyclers and refurbisher") | E2 |
| Donate what still works. Give what's dead to a registered recycler | editorial advice derived from E1 + E2 | E1, E2 |
| To donate essentials in Lucknow, download Help | verified capability | Play listing |
Not claimed: that Help collects laptops or e-waste; any named recycler, charity or brand; e-waste quantities for Lucknow; health effects beyond WHO's.

## Storyboard (7 scenes; cues in output `src/cues.json`)
| Scene | Time | Action |
|---|---|---|
| A Hook | 0–3.3 | Frame 0 (candidate B): dead laptop (empty battery) on a smoking scrap heap with small flames ("WHERE DOES IT GO?"); flicker on "won't start"; "?" on "where". |
| B WHO | 3.3–9.55 | WHO text card ("Open burning … the most hazardous"); heap; flames + smoke on "burned"; a laptop drops onto the heap on "dumped"; lead particles + LEAD tag on "lead" ("WHO WARNS" → "BURNED OR DUMPED" → "IT CAN RELEASE LEAD"); source line. |
| C Stakes | 9.55–12.75 | A mother holds a child's hand, smoke drifting from the left; CHILDREN and PREGNANT WOMEN tags ("MOST AT RISK"). |
| D Question | 12.75–14.7 | The dead laptop; "?" ("SO WHERE?"). |
| E Rule | 14.7–19.95 | Generic E-WASTE RECYCLER shop; REGISTERED stamp on "registered"; RECYCLERS / PRODUCERS / REFURBISHERS tags on "firms"; a dead laptop carried into the doorway on "collect" ("IN INDIA" → "REGISTERED FIRMS ONLY"); source line. |
| G Payoff | 19.95–26.9 | WORKS: a lit laptop drops into a DONATE box, ✓; DEAD: a dead laptop drops into a registered E-WASTE bin, ✓ ("WORKS? DONATE IT" → "DEAD? REGISTERED RECYCLER"). |
| I CTA | 26.9–30 | Helper + neighbour with the essentials sack; real Help icon + name; "LUCKNOW". |

## Captions (English; upper safe area x 100..900, y 280..460)
| Time (s) | Card |
|---|---|
| 0.07–1.91 | An old laptop that won't start. |
| 1.98–3.22 | Where does it go? |
| 3.45–5.84 | The World Health Organization warns: |
| 5.91–9.51 | burned or dumped electronic waste can release lead. |
| 9.72–12.70 | Children and pregnant women are most at risk. |
| 12.87–14.29 | So where should it go? |
| 14.88–16.91 | In India, only registered firms |
| 16.98–18.86 | may collect and process it. |
| 20.25–21.95 | Donate what still works. |
| 22.02–24.68 | Give what's dead to a registered recycler. |
| 26.97–28.67 | To donate essentials in Lucknow, |
| 28.74–29.70 | download Help. |

## QA summary
30.000000 s · H.264 High 1080×1920 yuv420p 30/1 · 900 frames · full decode clean · AAC-LC 48 kHz stereo · −15.0 LUFS / LRA 5.2 / −1.7 dBTP ·
captions x 120–880, y 316–436, 0 violations (24 frames, rule y 280–460) · frame 0 = winning candidate B (no fade, no caption) · thumbnail readable
at 160 px · every cut inspected on the final file · ASR recognises the script word for word (final mix, payoff and CTA windows) · **not listened to /
not watched in real time** (ASR + frame sheets). Details: output `QA.md`.
