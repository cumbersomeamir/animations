# QA — Media Diet · 30 s English episode 39 · "Built with no anode."

**File:** `videos/media-diet/production/30s/2026-12-15-english-39/media-diet-30s-english39-01.mp4`
- **SHA-256:** `af99fcd1932e09d55fa491989b3af494124541056ae90aa4ed07315b71fd8f00`
- **Size and bit rates:** 11,620,773 bytes. Video ≈ 2.9 Mb/s (x264 CRF 20). Audio ≈ 193 kb/s, stream tagged `eng`.

**Thumbnail:** `thumbnail-english39-01.jpg` = frame 0 = frame-zero candidate A.
- **Format:** 1080×1920, JPEG q2, 259,286 bytes, SHA-256 `f916a1d8e6e3c5c5f5130577077c675bcbc326aa407aa13a9482eafd2d2673f2`.
- **Match with frame 0:**
  - The thumbnail PNG is identical to the rendered frame 0 and to the candidate-A comparison render (mean abs diff 0.0 for both).
  - JPEG vs the encoded MP4's frame 0: 1.78/255. The lossless render vs the MP4's frame 0: 1.74/255.
- **Text ink** (`thumbnail-english39-01-text-bounds.json`):
  - Hook "BUILT WITH": x 186–892, y 354–452.
  - Hook "NO ANODE": x 223–861, y 496–596.
  - Chip "illustration · cell cross-section, not to scale": x 280–801, y 1453–1475.

**Build:**
- Dependencies are symlinked from episode 29.
- Four resumable chunk workers rendered all 900 PNGs in one pass.
- Continuity was checked at all 15 chunk starts (0 flagged), plus a full 900-frame spike scan: 0 one-frame spikes and 0 large non-cut
  jumps.
- Then `SKIP_FRAMES=1 bash build/build.sh`, run once. The music levels were fixed before rendering (see Fixes).
- Thumbnail: `node build/thumb.mjs <scratch>.png`, then JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only A exported)
| | A · whole cell cross-section (exported) | B · three-quarter close-up (rejected, `?hook=B`, not exported) |
|---|---|---|
| image | frontal cross-section of a generic anode-free cell: cathode full of glowing lithium dots, separator, dark-blue electrolyte, bare copper foil; a gold dashed outline and faint gold volume mark the empty anode slot above the copper, with a soft amber glow | close three-quarter view from above on the copper and the gold ghost volume; the cathode is cropped behind the hook |
| hook | "BUILT WITH" / "NO ANODE" (136 px, gold first line) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 19.4 : 1 | 17.2 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 8.1 | ≈ 3.1 |
| edge density (clutter) | 0.12 | 0.09 |
| reads as | a battery with a glowing empty slot where a part should be: a single focal point | a vague orange box under the hook |

**How the grid was judged.**
- Tiles: 3 × 2 tiles of 160 × 284 px beside the english-35…38 thumbnails, inspected as an image.
- Before the final comparison, A was pulled back and lowered so the whole cell sits under the hook band, and the slot's gold fill was
  raised slightly. B moved from a blurred frontal close-up to a three-quarter view.
- Result: A wins on focal and hook contrast. The film opens on that exact frame, and S2 continues on the same cell.
- Both candidates are truthful, labelled illustrations.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.000 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log, qa/full-decode-result.txt |
| loudness | **−15.1 LUFS** integrated, true peak **−1.8 dBTP** (limit ≤ −1.0), LRA 2.6 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **354–596**, x **186–892** (the hook is the extreme); captions on 863 of 900 frames | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **204–878**, y **1341–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **12/12 cues OK** (hook cue from frame 0 to the first cut; V3, V4, V5 and V7 have two cues each) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line, CTA included; "fourteenth"/"a hundred"/"two point six" ↔ "14"/"100"/"2.6" normalised; the full pass adds one stray "You" after the CTA (silence hallucination; no speech there) | qa/asr.json |
| music beneath speech (stems, per line) | speech −21.5…−20.7 dB RMS; music −38.7…−34.2 dB (**13.4–17.4 dB under**); foley −58.6…−40.9 dB | measured during QA |
| cuts | 8 cuts at 2.10 · 4.47 · 7.82 · 10.91 · 12.99 · 17.37 · 19.40 · 25.52 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; 15 chunk starts continuous; no large non-cut change | scans run during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**Timing.** Each beat is checked against its word timestamp:

| beat | time | what lands |
|---|---|---|
| hook | 0–2.10 s | the hook on screen |
| first charge | 2.18 s | lithium dots leave the cathode |
| plating | 2.72–4.2 s | ions land; a thin first layer appears on the copper |
| lumps | 4.83 s | the deposit piles up unevenly; ions land on the tips |
| lithium lost | 6.77 s | lump tips flash orange and turn grey |
| calendar | 8.12 s | the page flips up to 14 DEC 2026 |
| KAIST | 9.48 s | "KAIST · South Korea" |
| before charging | 11.82 s | the fresh copper lights; "before the first charge" |
| salt | 13.35 s | BF4 anions appear in the electrolyte |
| grip | 14.47 s | the anions settle on the copper row by row |
| primer | 16.21 s | the sweep runs left to right, leaving an even layer |
| lands | 17.73 s | lithium crosses; the flat layer grows to "dense" (18.87 s) |
| cycle counter | 19.45–20.35 s | 0 → 100 |
| standard bar | 21.24 s | rises to 1× |
| LiBF4 bar | 21.86–22.9 s | rises to 2.6× (to scale) |
| sign | 25.52 s | the sign flips up |

**I cannot listen to audio in this environment.** The proxies are:
- the per-take Whisper checks;
- the ASR passes on the final mix;
- caption sync;
- stem levels.

No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–2.10 s | whole cell cross-section: cathode with lithium dots, separator, electrolyte, bare copper; glowing gold dashed empty anode slot; hook in two 136-px lines (gold / white); "not to scale" chip. |
| First charge 2.10–4.47 s | three-quarter view of the same cell; lithium dots stream from the cathode to the copper; a thin first layer appears ("first charge" → "lithium plates onto copper") + illustration chip. |
| Lumps 4.47–7.82 s | close on the copper: the deposit grows into uneven lumps ("uneven lumps"); the tips flash and turn grey ("lumps react · lithium lost") + KAIST chip. |
| Date 7.82–10.91 s | desk calendar page flips up to "DEC 14 2026" ("14 Dec 2026" → "KAIST · South Korea") + source chip. Before "December" the page lies flat and only its stand shows. |
| Fresh cell 10.91–12.99 s | a second cell with bare copper and a full cathode; the copper glows ("before the first charge") + illustration chip. |
| Primer 12.99–17.37 s | close on the fresh copper: BF4 anions appear ("LiBF4 salt added"), settle on the copper ("its anions grip copper first"), then a bright bar sweeps and leaves an even mint layer ("an even primer layer") + KAIST chip. |
| Comparison 17.37–19.40 s | both cells: grey lumps on the left, a flat dense lithium layer growing on the right ("flat and dense") + "left: standard · right: LiBF4 added" chip. |
| Payoff 19.40–25.52 s | "CAPACITY LEFT" card: counter to "after 100 cycles"; 1× bar, then the 2.6× bar ("100 cycles" → "2.6× the capacity"); footer "1.29 Ah pouch cells · same test" + KAIST chip. |
| CTA 25.52–30 s | Media Diet sign flips up; both cells hold still behind it; caption only. |
| Notes | the cells, lumps, molecules and props are illustrations (stated on frame 0 and in chips). No clipped text or missing assets. The frame before each cut shows no caption for one frame because each cue ends 0.02 s before the next begins (as in earlier episodes). |

## Fixes during this round
1. **Stem check before rendering.** Music was 11.2 / 11.6 / 9.4 dB under speech in V4, V5 and V7. The pad chords under V3, V4, V5 and
   V7 were lowered (gains 0.095 / 0.075 / 0.08 / 0.06). All lines are now 13.4–17.4 dB under speech.
2. **Preview passes before rendering.**
   - The cells were moved lower in frame, so the cathode no longer sits under the captions.
   - Focus was moved to the cut face (the first close-ups were soft).
   - The anion molecules were made smaller and start lower.
   - The primer film now envelops the anion layer instead of hiding under it.
   - The flat lithium layer was made thicker and brighter.
   - The calendar and capacity card were pulled back so their labels clear the big-label row.
   - The capacity card was redesigned at 2.0 × 2.0 with labels inside.
3. **Script.**
   - V2 "plates onto bare copper" was heard as "on a bare copper" (twice); it became "Charging plates bare copper with lithium."
   - V4 originally named "KAIST", which the voice rendered as "Kaist" and then "Cayus"; it says "Korean researchers" and KAIST is
     named on screen.

## Known limitations (honest)
- **Lab result.** The figures come from KAIST's release on its own Nature Communications paper. They are lab cells (a 1.29 Ah pouch
  cell and coin cells), not a product, and are not independently verified.
- **What is illustrated, not measured.**
  - The cell geometry and layer thicknesses.
  - The lump shapes and grey "dead" tips.
  - The anion molecules, their arrangement and the primer sweep.
  - The flat lithium slab and the ion paths.

  All are generic and not to scale. The capacity bars use the release's ratio (2.6×); absolute capacities are not shown.
- **Human review.** The file has not yet been watched or listened to by a human.
