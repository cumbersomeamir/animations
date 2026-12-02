# Sources — Media Diet english-29 (30 s): "Same AI. Five times faster?" — Amazon's Trainium3SR and the memory wall

Brief (batch 29, authorised 2 Dec 2026): a real primary-source hardware announcement within 72 hours of 2 Dec 2026 (29 Nov – 2 Dec);
one measurable mechanism; avoid repeats; thumbnail and truthful frame zero = a striking cutaway or extreme close-up of the device in
action with a specific 3–5-word mystery; two frame-zero candidates compared at phone-grid size, only the winner exported; hook 0–3 s,
proof by 21 s, payoff by 27 s; verify claims from primary sources.

## Topic history check (context/11 rows 01–02, english06…28, bean45; records context/19…43; feedback rules context/26)
Recent: english-28 Switch 2 battery (glue vs screws), english-27 fire-suit robot dog (thermal layers), english-26 ITER module,
english-25 asteroid recoil, english-24 outage cascade, english-22 BYD charging, english-21 geothermal drilling, english-18 eddy-current
hoverboard, english-14 metamaterials. No episode has covered a chip, memory, AI inference speed or data movement. Materially new subject
(AI accelerator hardware) and mechanism (memory bandwidth limits token generation; on-chip SRAM vs HBM beside the chip).

## Dated candidates compared (all hardware, all 1 Dec 2026)
| | A · Amazon Trainium3SR (chosen) | B · NVIDIA Kyber Galaxy (with SpaceX) | C · Insta360 Ace Pro 3 |
|---|---|---|---|
| primary source | aboutamazon.com, 1 Dec 2026 | nvidianews.nvidia.com, 1 Dec 2026 (GTC Washington, D.C.) | Insta360 launch (China only), via The Verge 1 Dec 2026 |
| mechanism stated by the source | decode must read all weights for every token; even fast HBM limits it; on-chip SRAM largely removes the bottleneck | liquid-cooling loops and deployable radiators release heat into vacuum (radiative cooling) | variable aperture + autofocus on an action camera |
| measurement in the source | Ergo: > 400 output tokens/s on Trainium3 alone → up to 2,200 with Trainium3SR ("nearly 5x") | none for cooling (no power or radiator figures); "same compute density in one-third the size" | none relevant |
| verdict | **chosen**: trending (AI), a vendor-stated before/after, mechanism explained by the vendor itself | rejected: the measurable part would rest on our own Stefan–Boltzmann estimate; heat transfer overlaps english-27 | rejected: weaker mechanism, no measurement, regional launch |
Also seen: UC Berkeley microwave cement (Nature paper, reported by Ars Technica 1 Dec 2026 — a process, not a hardware announcement);
Lucid Gravity range record (car range topics already covered); Insta360, Nvidia items above.

## Sources
- Amazon, "Amazon unveils Trainium3SR…" (Amazon Staff), aboutamazon.com, published 1 Dec 2026 —
  https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip. Facts used (quoted): "Trainium3SR pairs Trainium3 with a new
  SRAM-based chip that speeds AI inference"; inference has "two phases … prefill, where the model reads your entire prompt … compute
  intensive, so it runs well on Trainium3" and "decode, where the model generates its response one token at a time. Decode is different:
  for every new token that's generated, the chip has to read all of the model's weights from memory, so its speed depends on how fast you
  can move data. That data movement is the bottleneck. High-end AI chips use high-bandwidth memory (HBM) to move data quickly, but even the
  fastest HBM limits how fast a model can generate tokens. On-chip memory, called static random-access memory (SRAM), largely removes that
  bottleneck"; "Trainium3 handles prefill, and the new chip takes over the decode step"; Ergo "On Trainium3 alone … runs at more than
  400 output tokens per second"; "On Trainium3 and Trainium3SR together, Ergo reaches up to 2,200 output tokens per second, nearly 5x
  Ergo's already industry-leading standard speed"; "Trainium3SR is available today in limited preview".
- The Register (Tobias Mann, Thomas Claburn), 1 Dec 2026 23:43 UTC (secondary, context only) —
  https://www.theregister.com/systems/2026/12/01/the-trainium4-choo-choo-is-still-rolling-down-the-track-with-bigger-promises-than-before/5313830:
  Trn3SR "doesn't use HBM at all"; "SRAM is an order of magnitude faster than HBM. The downside of SRAM is that it takes up a lot of die
  area"; chief architect Ron Diamant: 512 GB of SRAM and 41 PB/s per Trn3SR system (not used on screen).
- Interesting Engineering, 1 Dec 2026 (secondary) — https://interestingengineering.com/ai-robotics/amazon-trainium3sr-trainium4-5x-faster-inference-chips
  (same figures as Amazon).
- Rejected candidate B, primary: NVIDIA newsroom, 1 Dec 2026 —
  https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex.

## Wording checks (narration vs source)
- "Same AI. Five times faster?" — a question; the same model (Ergo) on Trainium3 vs Trainium3 + Trainium3SR; Amazon: "nearly 5x",
  > 400 → up to 2,200 tokens/s. The proof line and the chart give Amazon's exact figures ("400+ → 2,200 tokens/s").
- "For every token, the chip must read all the model's weights." — Amazon's own description of decode.
- "Memory beside the chip slows it down. Memory inside is far faster." — HBM sits beside the compute die in the package; Amazon: even the
  fastest HBM limits generation, on-chip SRAM largely removes the bottleneck; The Register: SRAM ≈ 10× faster than HBM.
- "One chip reads your prompt. The new chip writes the reply." — Amazon: Trainium3 handles prefill (reads the prompt), the new SRAM chip
  takes over decode (generates the response).
- "token ≈ a word piece" — standard definition (tokens are word fragments; the on-screen example splits "answer" into "ans" + "wer" for
  illustration, not a real tokenizer output).

## What is shown versus claimed
The chips, die layouts, HBM stacks, beads and token tiles are generic paper illustrations (no Amazon artwork, die shots or logos); on
screen: "illustration · Amazon Trainium3SR, unveiled 1 Dec 2026", "Amazon's figures · its Ergo model, output tokens/s",
"Trainium3SR · limited preview (Amazon)". Not claimed: SRAM capacity or bandwidth numbers, chip counts, power, prices, that every model
gets 5×, or independent benchmarks (the figures are Amazon's own).
