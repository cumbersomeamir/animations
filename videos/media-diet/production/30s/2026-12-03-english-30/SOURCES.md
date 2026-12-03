# Sources — Media Diet english-30 (30 s): "Why white pixels?" — Fujifilm X-T6's white focus pixels

Brief (batch 30, authorised 3 Dec 2026): one real, dated hardware announcement within 72 hours of 3 Dec 2026 (30 Nov – 3 Dec), the
surprising physical mechanism explained from a primary source; avoid previous topics; thumbnail isolates the actual component with a
2–5-word question specific to it; two distinct frame-zero candidates compared at 160 px; immediate payoff in the opening scene.

## Topic history check (context/11 rows 01–02, english06…29, bean45; records context/19…44; feedback rules context/26)
Recent: english-29 Amazon Trainium3SR (memory bandwidth), english-28 Switch 2 battery (glue vs screws), english-27 fire-suit robot dog,
english-26 ITER module, english-25 asteroid recoil, english-24 outage cascade, english-22 BYD charging, english-18 eddy currents,
english-14 metamaterials; 02 noise-cancelling headphones. No episode has covered cameras, image sensors, colour filters, light
absorption or autofocus. New subject (a camera sensor) and new mechanism (colour filters absorb the colours they don't pass).

## Dated candidates compared
| | A · Fujifilm X-T6 white focus pixels (chosen) | B · Insta360 Ace Pro 3 | C · NVIDIA Kyber Galaxy |
|---|---|---|---|
| date / primary | Fujifilm news release, 2 Dec 2026 | launch in China, via The Verge 1 Dec 2026 | nvidianews.nvidia.com, 1 Dec 2026 |
| surprising mechanism | a camera maker famed for colour adds pixels that ignore colour: the old green focus pixels' filter absorbed red and blue; white pixels keep all three | variable aperture + autofocus on an action camera (familiar optics) | radiative cooling in orbit (no figures; AI hardware right after english-29) |
| measurement from the source | phase-detection AF works one stop darker = half the light (Fujifilm, with its own footnote) | none relevant | none for cooling |
| component to isolate on the cover | the sensor and one white pixel | lens iris | server |
| verdict | **chosen** | rejected (weaker mechanism, no measurement, regional launch) | rejected (no figures; repeats the AI-hardware genre of english-29) |
Also seen: Ars Technica on nanowires that conduct better as they get thinner (research, chip wiring — close to english-29); Google
Gemini 4 Live (software); Lego single Smart Brick (sales change).

## Sources
- FUJIFILM Corporation, news release "Fujifilm Launches Mirrorless Digital Camera 'FUJIFILM X-T6'", 2 Dec 2026 (Tokyo headquarters news,
  English) — https://www.fujifilm.com/de/en/news/hq/14248. Facts used (quoted): launch "starting December 17, 2026"; "newly developed
  40.2-megapixel back-illuminated 'X-Trans CMOS 6 HR' sensor"; "the new sensor uses highly sensitive white pixels *5 for phase-detection
  pixels, which are sensitive to red and blue light in addition to green light. This enables phase-detection AF to operate in conditions
  one stop darker than previously possible in terms of exposure value (EV) *6, achieving more stable AF performance in low-light and
  low-contrast conditions"; footnote *5: "The 'X-Trans CMOS 5 HR' uses green pixels" [for phase detection]; footnote *6: "One stop
  lower in EV means half the amount of light"; *2: the current model is the X-T5.
- FUJIFILM North America newsroom, "Where Tradition Moves Forward: Fujifilm Introduces FUJIFILM X-T6…" (2 Dec 2026) —
  https://newsroom-us.fujifilm.com/press-releases/press-release-details/2026/Where-Tradition-Moves-Forward-Fujifilm-Introduces-FUJIFILM-X-T6-Mirrorless-Digital-Camera/default.aspx
  (page body not retrievable as text here; listed for completeness).
- The Verge, Andrew Liszewski, 2 Dec 2026 10:00 UTC (secondary) —
  https://www.theverge.com/tech/1048338/fujifilm-xt6-mirrorless-camera-price-specs-features-white-pixel-sensor: "a color filter featuring
  white pixels … simultaneously sensitive to green, red, and blue light isn't a new idea — high-end digital cinema cameras … and even some
  smartphones use RGBW sensors"; Fujifilm added them "to improve the speed and accuracy of the X-T6's phase-detection autofocus in
  low-light conditions"; US price $2,099.95 body (not used on screen).
- Secondary, not used on screen: Mashdigi (2 Dec 2026) describes the exact pixel layout (a 6×7 repeat with four white pixels used only for
  phase detection); Digital Camera World describes the added white filter elements. The layout is not in Fujifilm's release, so the film uses an X-Trans-like 6×6 illustration with two white sites.

## Physics (explanation)
Each photosite under a colour filter array records only the light its filter passes; a green filter absorbs most red and blue light
(that energy never reaches the photodiode). A "white" (clear) site passes red, green and blue, so it collects more photons from the same
scene. Phase-detection AF compares signals from focus pixels; more signal means a cleaner comparison in dim light. Fujifilm quantifies the
gain as AF working one stop (EV) darker, i.e. with half the light. The wells, fill levels and the "AF needs this much" line in the film are
an illustrative model of that statement, not measured data.

## What is shown versus claimed
Generic paper camera body, sensor, pixel stacks (well + filter + microlens), lamp, threshold and rear screen; no Fujifilm product
photos, artwork or logos. On screen: "illustration · Fujifilm X-T6 sensor, announced 2 Dec 2026", "Fujifilm · announced 2 Dec 2026 ·
illustration", "Fujifilm: phase-detection AF works 1 EV darker · illustration". Not claimed: the exact pixel pattern, how many white
pixels there are, image-quality changes, price, or AF speed figures.
