# 10 · Educational progress

Session: Claude Code, branch `claude-video/wastepaisa`, 2026-11-02. App: WastePaisa
(`com.wastepaisa`), repo `cumbersomeamir/animations`. Workspace: `videos/wastepaisa/` only. No other
branches, apps, chats or private assets were opened.

## Status
**Pilot 01 "Why a paper cup is not just paper": COMPLETE (render v3, QA passed).**
- Deliverable: `videos/wastepaisa/education/pilot-01/wastepaisa-education-pilot-01.mp4`
  (SHA-256 `5121f1a42feccc7cd98238e0ea8a0a5bb616f903a67209eb92c794cec5304a0b`, 11.6 MB)
- 15.000 s · 1080×1920 · H.264 High 30/1 fps, 450 frames · AAC-LC 48 kHz stereo (720000 samples declared)
- QA report: `education/pilot-01/qa/QA.md`

## Prior work (verified at session start)
No earlier 30 s campaign render, 15 s skill test or educational pilot existed on this branch.
Context 05 said "No new video has been rendered yet" and the file tree confirmed it. Nothing
needed checkpointing or preserving. Context files 06 and 07 do not exist. The campaign deliverable in 04
remains **not started**, deliberately: the user's latest brief said not to make another campaign ad.

## Verified facts (evidence)
| Fact | Evidence |
|---|---|
| Listing: "Check recycling prices, sort waste, book pickups and track every payout." Lifestyle, free, Tensorblue AI | `assets/listing.json` (sha256 matches 03) |
| Subject claims C1–C6 (linings, other coatings, waterproofing, bonded separation, local facilities) | Dated public sources S1–S5, mapped in `education/pilot-01/sources.md` |
| User-described allowance | **Unverified**: never shown, never implied |
| Video/audio spec, decode, bounds, intelligibility | `qa/checks.json`, `qa/ffprobe.json`, `qa/decode.log`, `qa/text-bounds.json` (0/450 violations), `qa/asr-intelligibility.json` (100 %) |

## Creative choices (not facts)
Tinku (original performer), the material-dissection lab, the "Hidden materials · 01" series tag,
the cut stroke, exploded view, stretchy-arm pour, tug-of-war metaphor and facility ✓/✗ cut-outs
(labelled illustration). Palette: cream/brown/metallic with icon orange #E8741C and green #1F6B3A.
Original 96 BPM synthesized cue. Voice: Piper `en_US-kristin-medium` (public-domain LibriVox
data), +7 % pitch/formant with tin resonance. Details in context 08/09.

## Provenance and adaptations
- Skill `.claude/skills/animation-direction/SKILL.md` was read and followed: storyboard first, a reusable rig
  in this workspace, anticipation/impact/recovery, props explaining cause and effect, a full render,
  boundary and contact-sheet inspection, ffprobe and a full decode. **Adapted**: a browser Three.js 3D
  character replaced the stickman for the dimensional lab look, and editorial labelled diagrams became
  3D-anchored chips. The skill's reference repositories were not fetched or run.
- Dependencies come only from official registries: three 0.186.1, @fontsource/baloo-2 5.3.0 (npm); piper-tts 1.8.0
  and vosk 0.3.45 (PyPI, in a scratch venv). Voice and ASR models were downloaded from Hugging Face and alphacephei
  and are not committed. No Blender, paid APIs, secrets or third-party scripts.
- Narration adaptation: L3 changed from "drinks" to "liquid" after ASR showed the TTS blurred
  "drinks soaking". L4 got a comma after "But" for a clearer onset.

## Exact commands (from `education/pilot-01/`)
```bash
npm ci
python3 audio/tts.py                      # re-treat committed takes (REGEN: --regen [--only L3], needs PIPER_BIN, PIPER_VOICE_DIR, VOSK_MODEL)
python3 audio/synth.py && python3 audio/mix.py build
node src/render.js video build/video-only-v3.mp4      # 688 s for 450 frames
ffmpeg -i build/video-only-v3.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 15 -movflags +faststart wastepaisa-education-pilot-01.mp4
VOSK_PY=<venv python> VOSK_MODEL=<vosk-model-en-us-0.22-lgraph> python3 tools/qa.py wastepaisa-education-pilot-01.mp4
node src/render.js sheet build/sheet && python3 tools/make_sheet.py build/sheet character/tinku-model-sheet.png
```
Or simply run `./build.sh`.

## Render and QA state
v1 → v2 → v3 full renders. Each review fixed real defects (see the iteration log in `qa/QA.md`).
v3 passes every automated check, and its boundary, representative and dense motion sheets were reviewed.

## Unresolved / limitations
No human listening test (cloud session); intelligibility comes from two ASR models. The beaker prop is
partly in frame at the bottom-right during the bond beat. English only. The Instagram references were not viewed.

## 10 s style test, batch 2026-11-02-pre-reset: COMPLETE
S11 paper-cut motion in Tinku's scrap shop (new source, new render; the 15 s pilot is untouched).
- Output: `videos/wastepaisa/tests/10s/pre-reset-2026-11-02/wastepaisa-10s-test.mp4`, SHA-256 `a7faf0e5e63745f93ca957908c9f62ee96fc85ab82e272f00f52d3e0bc590267`
- 10.000 s · 1080×1920 · H.264 30/1 · 300 frames (120 unique stepped 12 fps frames) · AAC-LC 48 kHz stereo 480000 samples · full decode clean
- Voice: Kokoro-82M ONNX, Meshline blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us (not Piper). Narration unshortened.
- Captions y 350–466 / x 172–908, no overlaps; one ASR pass shows all words present (one inserted "and").
- QA: `tests/10s/pre-reset-2026-11-02/qa/QA.md`. Limits: no human listening test; stylised lining band; sprite-swap posing.
- Facts reused from pilot-01 sources S1–S5. Labelled illustration. No payout or allowance claims.

## Production round production-30s-2026-11-02: COMPLETE
- Output: `videos/wastepaisa/production/30s/2026-11-02/wastepaisa-30s-production-01.mp4`,
  SHA-256 `8269dd290355f045dbdef61077a0a1c158b8e97bf375ef8e20d43eff7bdf8057`
- 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.1 LUFS / −1.5 dBTP · caption ink y 354–466, x 196–884 · ASR: all script words recognised (mean 0.919, insertions only)
- Final script = approved draft verbatim. Kokoro Meshline blend. Paper-cut Motion (read-only).
- Durable format: `context/11-production-format.md`. Round record: `context/12-production-30s-01.md`. No automation created.
- Limits: no human listening test; sprite-swap posing; some board items briefly occluded when not narrated.

## Production batch production-30s-2026-11-02-batch-02: COMPLETE
- Topic: Why one aluminium can can become another can (new topic; 30s-01 preserved, its topic not reused).
- Output: `videos/wastepaisa/production/30s/2026-11-02-batch-02/wastepaisa-30s-production-02.mp4`,
  SHA-256 `263fa6beaf8b7e924d055c840a26eebd3cad8df22309e27b0ea5327f7f3c7a66`
- 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · caption ink y 354–466, x 157–924 · ASR: every script word recognised (mean 0.933; homophone + SFX insertions)
- User feedback applied and saved in `context/11-production-format.md` (simplified mascot: cylinder, lid, eyes, two arms;
  distinct scene changes; no earnings promises). Round record: `context/13-production-30s-02.md`. No automation created.
- Limits: no human listening test; simplified illustrative machinery; 2D procedurally posed mascot.

## Feedback round 2026-11-02-feedback-round: COMPLETE
- Topic: what's inside an old cable and why sorting changes a buyer's assessment (value and selling focus). Style: "Scrap Shop X-ray".
- Output: `videos/wastepaisa/production/30s/2026-11-02-feedback-round/wastepaisa-30s-feedback-01.mp4`,
  SHA-256 `5ba25a0e08aab5da58b37e919736d0ca08c5a6a1beba8e179c68ccc7cf7d85a4`
- 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo · clean decode · −15.0 LUFS / −1.5 dBTP ·
  caption ink y 366–494, x 130–950 · timing within ±0.03 s · ASR misses are homophones or brand name only
- New rules and the exact style recipe are saved in `context/11-production-format.md`; episode record in `context/14-feedback-round-01.md`.
  The old batch-02 draft was not resubmitted. No automation.
- Limits: no human listening test; brief double-exposure in 0.3 s dissolves; the local review folder isn't reachable from cloud (delivered as an attachment).

## Round 02 (2026-11-03-round-02) episode 01: COMPLETE
- Topic: brass scrap in old taps and door handles (new topic; history checked). Style: accepted Scrap Shop X-ray, unchanged.
- Output: `videos/wastepaisa/production/30s/2026-11-03-round-02/wastepaisa-30s-round02-01.mp4`,
  SHA-256 `d887246283134860a03b6f167b5acb59e82eacc72d460e197af73fca515f5e4d`
- 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo · clean decode · −15.0 LUFS / −1.4 dBTP ·
  caption ink y 366–494, x 144–936 · timing within ±0.03 s · ASR mean 0.952 (brand OOV + "an/and")
- Feedback saved as the round-02 editorial emphasis update in `context/11-production-format.md`; episode record `context/15-round-02-01.md`. No automation.

## hindi-03 (2026-11-03-hindi-03) episode 01: COMPLETE (Hindi)
- **Topic:** a small aluminium scrap business (buy → sort → clean → aggregate → sell to a recycler; turnover vs profit).
  New topic, history checked. Style: accepted Scrap Shop X-ray, unchanged.
- **Language (latest user correction):** all narration and captions are natural Hindi in Devanagari.
  - Voice: Kokoro-82M native Hindi voices **hf_beta 0.7 + hm_omega 0.3**, `lang='hi'`, speed 1.15. The English-only
    voices were not used.
  - Font: Baloo 2 Devanagari faces; caption line spacing 84 px.
- **Output:** `videos/wastepaisa/production/30s/2026-11-03-hindi-03/wastepaisa-30s-hindi03-01.mp4`,
  SHA-256 `95e28ec88b4c94e0fee5e331ec3a37d8e1a0b5b2e2e6022edc1dddd8f13e22ec`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.5 dBTP.
- **Checks:**
  - Caption ink y 348–512, x 212–868.
  - Hindi ASR on the export (Vosk small-hi): mean 0.933. Near-homophone and window-start misses were resolved by shifted
    and constrained decoding; faster-whisper small was a second check.
- **Research:** prices are illustrative (मान लीजिए / उदाहरण) because dated rates conflict.
  - Sources: Kabadiwala Online, ScrapC and National Recycling (prices); CBIC 10/2019-CT and the 2024/2026 metal-scrap GST
    notifications (GST); Legal Metrology Act 2009.
  - Episode record: `context/16-hindi-03-01.md`. A Hindi-language note was added to context 11. No automation.
- **Exact commands:** see the output folder `README.md`.
- **Unresolved:**
  - No human listening test.
  - The 1 Nov 2026 GST changes come from secondary sources.
  - The Desktop review folder isn't reachable from the cloud (delivered as an attachment).

## hindi-04 (2026-11-04-hindi-04) episode 01: COMPLETE (Hindi)
- **Topic:** collect, grade and repair discarded wooden pallets for resale instead of selling broken timber by weight. New material and
  business model; history checked. Style: accepted Scrap Shop X-ray (hindi-03 renderer), unchanged.
- **Voice:** same cached Kokoro Hindi blend (hf_beta 0.7 + hm_omega 0.3, `hi`, speed 1.15).
  - Draft wording changed after ASR: छाँटिए dropped, नग → पीस, sentence-initial पैलेट avoided, and clearer line-final verbs.
- **Output:** `videos/wastepaisa/production/30s/2026-11-04-hindi-04/wastepaisa-30s-hindi04-01.mp4`,
  SHA-256 `f77fc826c997c0444791421e009e48698eb79c5f0e531214a0677e577e080446`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.1 LUFS / −1.5 dBTP.
- **Checks:**
  - Caption ink y 347–513, x 220–860.
  - Timing within ±0.07 s.
  - Vosk mean 0.912, with near-homophone misses confirmed by constrained decoding and Whisper. ASR-only: no listening possible in the cloud.
- **Research:**
  - Illustrative batch: 20 pallets ₹3,000 → turnover ₹6,000 → profit ₹500.
  - Prices: IndiaMART asking ranges for used pallets (per piece) and pallet scrap (per kg).
  - Repair method: USDA FPL/NWPCA 2022 LCA; ISO 18613:2014.
  - Rules: ISPM 15 (export re-treatment by authorised providers); CHEP notice (pooled pallets are not for sale).
  - Episode record: `context/17-hindi-04-01.md`. Pronunciation/SFX notes added to context 11. No automation.
- **One defect fixed after the first export:** SFX masking L3's last word were lowered (remix only).
- **Exact commands:** see the output folder `README.md`.

## feedback-05 (2026-11-05-feedback-05) episode 01: COMPLETE (Hindi)
- **Topic:** separate clean, dry corrugated cardboard from mixed and wet paper before sale (fresh topic, history checked).
  - Style: accepted Scrap Shop X-ray (hindi-04 renderer), unchanged.
  - Controlled opening test: buyer/margin question with the subject and two "₹ ?" buyer tags on screen from frame 0. The performance
    snapshot is treated as non-causal.
- **Output:** `videos/wastepaisa/production/30s/2026-11-05-feedback-05/wastepaisa-30s-feedback05-01.mp4`,
  SHA-256 `6d230558752620ed84a453bc52e2b3fbe477681d47d4ea244965b92e543aaff3`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.1 LUFS / −1.4 dBTP.
- **Checks:**
  - Caption ink y 347–513, x 220–860.
  - Timing within ±0.06 s.
  - Vosk mean 0.899, confirmed by constrained decoding and Whisper; L2's final "बाहर" is an ASR ambiguity. ASR-only: no listening
    possible in the cloud.
- **Research:**
  - Illustrative batch: 300 kg ₹1,800 → sales ₹3,000 → net ₹200; unsorted −₹240.
  - Grading rules: ReMA paper-stock guideline (12 % moisture; outthrows/prohibitives); CEPI EN 643 guideline (moisture above 10 % claimed
    back).
  - Prices: Indian indicative rates; US Oct 2026 OCC vs mixed-paper prices as context only.
  - Episode record: `context/18-feedback-05-01.md`. No automation.
- **Fixed:**
  - L5's spoken arithmetic omitted the purchase cost; it was rewritten, re-timed and re-rendered once.
  - SFX under L2's last word were lowered.
- **Exact commands:** see the output folder `README.md`.

## english-06 (2026-11-06-english-06) episode 01: COMPLETE (English)
- **Topic:** discarded coconut shells into charcoal briquettes: collect, dry, drum kiln, crush/starch/press, buyer, net margin. Fresh topic,
  history checked. Style: accepted Scrap Shop X-ray, unchanged.
- **Language override:** English narration and captions. Meshline voice (Kokoro af_bella 0.7 + am_puck 0.3, en-us, 0.98), fresh takes,
  no Hindi reuse. Captions use the accepted English 70 px line spacing.
- **Output:** `videos/wastepaisa/production/30s/2026-11-06-english-06/wastepaisa-30s-english06-01.mp4`,
  SHA-256 `e908962990b43c91a26982dc6577f186def28cd465f851c6d258c4a3ca9c8e25`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.4 dBTP.
- **Checks:**
  - Caption ink y 366–494, x 146–934.
  - Timing within ±0.03 s.
  - Vosk mean 0.948 (homophones and brand OOV); Whisper matches the script. ASR-only: no listening in the cloud.
- **Research:**
  - Process: Coconut Development Board shell-charcoal note (limited air, drum kiln, briquettes, 35 kg per 1,000 shells, 50 kg sacks,
    ₹10 lakh plant); FAO moisture guidance.
  - Prices: IndiaMART briquette asking ₹30/kg; Deccan Herald Aug 2026 Kerala shells up to ₹38/kg.
  - Illustrative batch: 10,000 shells → 350 kg → ₹10,500 → ≈₹1,500 left, "if shells come cheap" (break-even ≈₹2.8/kg).
  - Episode record: `context/19-english-06-01.md`. No automation.
- **Note:** no silent recap; English number phrases needed the time. The net result and spoken takeaway hold until the CTA.

## english-07 (2026-11-06-english-07) episode 01: COMPLETE (English)
- **Topic decision:** the suggested subject (collecting and sorting corrugated cardboard; clean dry vs wet mixed) duplicates feedback-05
  (context 18). Fresh subject chosen in the same genre: **collecting and sorting PET drink bottles for a recycler** (clear vs coloured,
  trash out / PET-share grade, crush for transport, illustrative batch).
- **Style and voice:** accepted Scrap Shop X-ray (english-06 renderer), unchanged. Meshline voice, fresh English takes; English captions
  at 70 px line spacing.
- **Output:** `videos/wastepaisa/production/30s/2026-11-06-english-07/wastepaisa-30s-english07-01.mp4`,
  SHA-256 `7b3dacf549d2a6165e5bceb8a35313047636deae3d8d5f7939318a09c3181936`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.4 dBTP.
- **Checks:**
  - Caption ink y 366–494, x 133–947.
  - Timing within ±0.06 s.
  - Vosk L1–L6 word-perfect (brand OOV only), mean 0.984; Whisper matches the script. ASR-only: no listening in the cloud.
- **Research:**
  - Grading: APR PET bale spec (Grade A ≥94 % PET).
  - Transport: EPA volume-to-weight (loose 30–40 vs compacted 515 lb/yd³).
  - Clear vs coloured: letsrecycle Oct 2026 (clear £250–350/t vs coloured −£50 to +£10/t).
  - Indian rates: kabadi ₹10–20/kg; B2B asking ₹25–70/kg.
  - Illustrative batch: 400 kg → ₹8,800 → ≈₹1,500 left.
  - Episode record: `context/20-english-07-01.md`. No automation.

## english-08 (2026-11-07-english-08) episode 01: COMPLETE (English)
- **Topic:** waste glass bottles into clean, colour-graded cullet for industrial buyers (fresh; history searched for glass, cullet and
  ceramics with no hits). Covers collection, colour separation, caps and ceramics out, why ceramics are rejected (they melt hotter and
  leave flaws), a professional processing plant, and an illustrative bulk batch.
- **Style and voice:** accepted Scrap Shop X-ray (english-07 renderer), unchanged. Meshline voice, fresh English takes; English
  captions at 70 px line spacing.
- **Output:** `videos/wastepaisa/production/30s/2026-11-07-english-08/wastepaisa-30s-english08-01.mp4`,
  SHA-256 `102a00f512d9614e3059f043b187198d3c2352cb27ebdaad37b22d3428d035a5`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.5 dBTP.
- **Checks:**
  - Caption ink y 366–494, x 95–985.
  - Timing within ±0.03 s.
  - Vosk mean 0.941: the rare term "cullet" and the brand are missed; everything else is word-perfect; Whisper agrees. ASR-only: no
    listening in the cloud.
- **Research:**
  - Ceramics: GMIC (Feb 2026) — ceramics melt hotter and cause inclusions; up to 5 % production loss.
  - Colour: PAS 101 (clear Grade A 4 % other colours); ASTM E708.
  - Prices: IndiaMART cullet ₹6–15/kg (Bengaluru clear ≈₹9/kg, May 2026).
  - Illustrative batch: 10 t → ₹90,000 → ≈₹10,000 left.
  - Episode record: `context/21-english-08-01.md`. No automation.
- **One defect fixed after the first export:** two chips overlapped at ≈10.3 s; they now hand off in one slot (video re-render only).

## english-09 (2026-11-08-english-09) episode 01: COMPLETE (English)
- **Topic:** old cotton garments into industrial wiping rags (fresh; history searched for textile, garment, cotton and rag with no
  hits). Covers an oil-drop absorbency hook, cotton vs all-synthetic, buttons and zips out, white/coloured grades, workshop cutting and
  baling, factory and garage buyers, and an illustrative batch.
- **Style and voice:** accepted Scrap Shop X-ray (english-08 renderer), unchanged. Meshline voice, fresh English takes; English
  captions at 70 px line spacing.
- **Output:** `videos/wastepaisa/production/30s/2026-11-08-english-09/wastepaisa-30s-english09-01.mp4`,
  SHA-256 `8eda170ddf097d8a1e907c42900ffd1257b70751f3a4b931d56552ea23598137`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.4 dBTP.
- **Checks:**
  - Caption ink y 366–494, x 134–947.
  - Timing within ±0.03 s.
  - Vosk mean 0.963 (homophones and brand OOV); Whisper matches apart from homophones. ASR-only: no listening in the cloud.
- **Research:**
  - Spec: US A-A-2522A wiping-rag defects (fittings, 100 % synthetic, unwashed); Louisiana statewide rag contract (clean, dry, no
    buttons or pins).
  - Grading: SMART (≈30 % of sorted textiles become wiping cloth).
  - Absorbency: Cotton Inc. (via Sciencing).
  - Prices: IndiaMART/TradeIndia rag asking prices (white ₹60–100, coloured ₹40–60/kg); used-clothing ₹2–6/kg kabadi, ₹10–35/kg bulk.
  - Illustrative batch: 500 kg → 300 kg rags → ₹13,500 → ≈₹2,500 left.
  - Episode record: `context/22-english-09-01.md`. No automation.
- **Fixed before the full render:** floating heap (tray added), BALES/GARAGES chip overlap, and the missing reject-pile prop.

## english-10 (2026-11-09-english-10) episode 01: COMPLETE (English)
- **Topic:** collect used cardboard boxes and resell the intact ones as boxes before pulping the damaged ones. Not a duplicate of
  feedback-05, which graded scrap cardboard for pulping (moisture deduction, contamination downgrade); this episode is reuse before
  scrap. Covers a kilo-scale vs resale-shelf hook, dry storage (damp boxes lose strength and go to scrap), size grading with old labels
  and tape removed, repeat buyers (movers, online sellers), and an illustrative resale + scrap batch.
- **Style and voice:** accepted Scrap Shop X-ray (english-09 renderer), unchanged. Meshline voice, fresh English takes; English
  captions at 70 px line spacing.
- **Output:** `videos/wastepaisa/production/30s/2026-11-09-english-10/wastepaisa-30s-english10-01.mp4`,
  SHA-256 `192b926ebe8f9c97da90381d15409ab2792ee07bd1907fbf1424297ecd2e07bf`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.5 dBTP.
- **Checks:**
  - Caption ink y 366–494, x 120–960.
  - Timing within ±0.06 s.
  - Vosk mean 0.971 (L1 missed an unstressed "a"; brand OOV); Whisper matches word for word apart from the brand spelling. ASR-only:
    no listening in the cloud.
- **Research:**
  - Reuse: US EPA waste hierarchy (reuse above recycling); UPS packaging guidelines (remove old labels and markings on a reused box);
    Packaging World / MoveBuddha on the used-box resale model (moving and shipping boxes).
  - Moisture: Clemson thesis (Brown 2019) and Georgia Tech note: compression strength falls as humidity rises.
  - Prices: used boxes ₹5–20 per piece (IndiaMART Indore; other traders up to ₹58), marketplace ₹6–10; carton scrap ₹8–14/kg
    (Delhi household) and ₹14–20/kg (Chennai).
  - Illustrative batch: 1,000 boxes → 600 resold × ₹12 + 200 kg rejects × ₹10 = ₹9,200 → ≈₹2,500 left.
  - Episode record: `context/23-english-10-01.md`. No automation.
- **Fixes:** box stacks merged into blocks (seams added); the truck duplicated the MOVERS chip (now mini boxes); after the first full
  render the L2 caption reached x 88.7–991.3, so L2 was split into three groups at ASR onsets and the video re-rendered and re-muxed.

## english-11 (2026-11-09-english-11) episode 01: COMPLETE (English)
- **Topic:** used cooking oil collected for licensed processing (fresh; history searched for cooking oil, RUCO, biodiesel and frying,
  with only a hindi-03 GST note as a hit). Covers a polar-compound X-ray hook (never back into food), cool → labelled can with headspace,
  authorised collector check and pickup log, aggregation (one van trip vs one route for twenty kitchens), and a licensed biodiesel plant.
- **Style and voice:** accepted Scrap Shop X-ray (english-10 renderer), unchanged. Meshline voice, fresh English takes; English captions
  at 70 px line spacing. New tool: optional `ph_sub` phoneme replacement in `tts.py` ("liters" with a clear /t/).
- **Output:** `videos/wastepaisa/production/30s/2026-11-09-english-11/wastepaisa-30s-english11-01.mp4`,
  SHA-256 `f32b05c2d68d7b2e0c984d9f8b2a5bffd84667368cf7b3682aa51561ed695841`
- **Specs:**
  - 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames.
  - AAC-LC 48 kHz stereo (1,440,000 samples).
  - Clean decode · −15.0 LUFS / −1.5 dBTP.
- **Checks:**
  - Caption ink y 366.5–493.5, x 175.5–904.5.
  - Timing within ±0.03 s.
  - Vosk mean 0.971 (homophone "for", brand OOV); Whisper matches word for word apart from the brand spelling. ASR-only: no listening
    in the cloud.
- **Research:**
  - FSSAI Guidance Note 06/2018 (read in full): TPC ≤ 25 %, cool, separate labelled container with headspace, authorised aggregators only,
    records above 50 L/day, FBOs must not buy UCO.
  - FSSAI direction of 30 Jan 2019 (via reports); FSSAI-hosted RUCO explainer (plants make biodiesel); PIB 2019 OMC EOI for UCO
    biodiesel; Goa UCO policy 2026 (traceability).
  - Costs: Tata Ace hire ₹1,900–2,300 for 5–6 h; ≈₹2,000 per short trip.
  - Illustrative route: ₹2,000 ÷ 25 L = ₹80/L vs ₹2,000 ÷ 500 L = ₹4/L. No earnings or oil prices stated.
  - Episode record: `context/24-english-11-01.md`. No automation.
- **Fixed:** "liters" heard as "leaders" (phoneme override); result tickets too narrow (width option); stamp over the REG. No. line;
  map under the results not dim enough (darkened, re-rendered and re-muxed).

## english-12 (2026-11-11-english-12) episode 01: COMPLETE (English) — first episode under the 2026-11-11 Published-apps rules
- **Topic:** the proposed "sorted aluminium offcuts vs a mixed bag" duplicated hindi-03 (aluminium sort-clean-aggregate, "clean bulk
  gets a better rate"), so a fresh subject with the same story was made: stainless steel offcuts sorted by grade (same weight,
  different value; magnet can't separate 200 from 300 series; nickel; one grade per sack; buyers who test pay for proven grade and volume).
- **Rules applied:** saved in `11-production-format.md` ("PUBLISHED-APPS FEEDBACK RULES (2026-11-11)"). Theory-of-Marketing structure,
  CTA at 27–30 s, captions centred at x 500 inside x 100–900, large brief labels, key light + depth-push transitions, separate thumbnail.
- **Output:** `videos/wastepaisa/production/30s/2026-11-11-english-12/wastepaisa-30s-english12-01.mp4`,
  SHA-256 `43feaae9f472e68ae85e5c25ce7e9dc3ff3ae575729a2e5fe924b01af74f75b6`; thumbnail `wastepaisa-30s-english12-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:** caption ink x 134–866, y 343–517; timing within ±0.03 s; Vosk 1.00 on every content line (mean 0.986, brand OOV); Whisper
  word for word apart from the brand. ASR and meters only: no listening in the cloud.
- **Research:** ASSDA (304 8.0–10.5 % Ni; CrMn grades non-magnetic and hard to tell from 304; offcuts worth less; XRF or drop tests);
  BigMint 1 May 2026 (304 ₹138,000/t DAP Delhi, utensil scrap ₹71,000/t) and 16 Oct 2026 (304 ₹148,000/t Delhi); Kabadiwala Online
  household stainless ₹60–90/kg. Illustrative 500 kg lot: ₹69,000 gross − buying ₹55,000 (assumed ₹110/kg) − sorting ₹1,500 − transport
  ₹5,000 ≈ ₹7,500. Episode record: `context/25-english-12-01.md`. No automation.
- **Instagram reference:** only page metadata could be read (dexter_zee1, "Make Money ! From Hair ??!!", 5 Nov 2026); the video was not viewed.

## english-13 (2026-11-13-english-13) episode 01: COMPLETE (English)
- **Topic:** the proposed "Why cardboard buyers care about air in your load" was already covered (english-07 taught "loose bottles are
  mostly air, and air costs transport" with loose-vs-baled trucks; feedback-05 graded clean dry cardboard; english-11 spread trip cost
  over volume). Replacement with the same story criteria: steel scrap grades (thick, clean pieces vs thin, rusty sheet; furnace yield;
  same truck and trip cost, different gross). Coir pith, human hair and sort-heavy-from-light iron were checked and set aside (notes).
- **Rules:** the 2026-11-11 Published-apps rules (context 11) applied unchanged: Theory-of-Marketing structure, CTA 27–30 s, captions
  centred at x 500 inside x 100–900, large brief labels, key light + depth-push transitions, separate thumbnail ("THICK BEATS THIN.").
- **Output:** `videos/wastepaisa/production/30s/2026-11-13-english-13/wastepaisa-30s-english13-01.mp4`,
  SHA-256 `876b9d37d5bfd994f201fd1ea74d5c34408749afe9710f18f72af164767db152`; thumbnail `wastepaisa-30s-english13-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:** caption ink x 135.5–864.5, y 366–494; timing within ±0.03 s; Vosk mean 0.954 ("thin"→"then" on the export only, plural
  "punchings", brand OOV); Whisper matches the script apart from the brand. ASR and meters only: no listening in the cloud.
- **Research:** Jalna mill card 13 Nov 2026 (punching ₹39,500/t … light melting ₹31,500/t, ex GST, via Steel Baba); Steel Dynamics
  scrap inspection spec 20 Aug 2026 (#1 heavy melt ≥ ¼", free of dirt; downgrade rule); Midrex 2020 (low-density and rusty scrap yield
  less); IspatGuru (punchings clean, high yield). Same-truck example: ₹39,500 vs ₹31,500 gross, same ₹3,700 trip + sorting, ₹8,000/t
  apart; no buying price or profit assumed. Episode record: `context/26-english-13-01.md`. No automation.

## english-14 (2026-11-14-english-14) episode 01: COMPLETE (English)
- **Topic:** the proposed "Why clear plastic can earn more than a mixed-color pile" was already english-07 (clear vs coloured PET, PET-share
  grading, crushing, cost example). Replacement with the same story criteria: the household hard-plastic pile, sorted by density in water
  (PE/PP float; PVC/PET sink) and by stamped resin code (2 = HDPE, 5 = PP); buyer caps and refusals; sorted vs mixed rates; costs.
- **Rules:** the 2026-11-11 Published-apps rules (context 11) applied unchanged; thumbnail "FLOAT OR SINK?".
- **Output:** `videos/wastepaisa/production/30s/2026-11-14-english-14/wastepaisa-30s-english14-01.mp4`,
  SHA-256 `404889204bad3c8859d2ad653c269b8ad875b57ce620d4c87188a888081143dd`; thumbnail `wastepaisa-30s-english14-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:** caption ink x 135.5–864.5, y 366–494; timing within ±0.03 s; Vosk mean 0.925 (pronunciation merges also on the raw voice,
  brand OOV); Whisper matches except "stamped" heard as "stamp". ASR and meters only: no listening in the cloud.
- **Research:** LibreTexts densities (PP 0.90–0.92, HDPE 0.94–0.96, PET 1.35–1.38, PVC 1.32–1.42); Herbold sink-float tanks (PE/PP float,
  PET/PVC sink); APR model bale specs (PVC excluded, metal not allowed, other plastics capped); Scrapo index Nov 2026 (HDPE ₹70.69, PP
  ₹63.15, PVC ₹37.70 per kg, median asking); Kabadiwala Online hard plastic ₹15–30/kg. Illustrative costs ≈₹6/kg sorting+cleaning and
  ≈₹6/kg transport; no profit claimed. Episode record: `context/27-english-14-01.md`. No automation.
- **Fixed during QA:** empty first frame, overlapping density labels, bags at the right edge, hidden GAP label, a near-empty rates beat,
  and a bar accidentally disabled by an edit (caught in frame review, re-rendered).

## english-15 (2026-11-15-english-15) episode 01: COMPLETE (English)
- **Topic:** the proposed dry-vs-wet cardboard "mistake" topic was already feedback-05 (moisture deduction, contamination downgrade, sorted
  vs unsorted net). Replacement with the same story criteria and an equally strong opening: the weighing part of the brief. The same
  sack reads 50.0 vs 49.0 kg; 1 kg in 50 = 2 %; trade scales must be verified and stamped; check the stamp's year, the certificate and
  the verified test weights; an illustrative load where a 2 % light scale takes ₹300 of a ₹900 profit.
- **First-frame rule (new, 2026-11-15):** frame 0 is the composed hook (two sacks, two readouts) with "Same sack. Which weight?" on screen
  and the voice at 0.10 s; the thumbnail is the same composition. Saved in context 11.
- **Output:** `videos/wastepaisa/production/30s/2026-11-15-english-15/wastepaisa-30s-english15-01.mp4`,
  SHA-256 `640ddc89b7d0a03f99c8f47282343f03afd0c4f9db27eca586d39071abb006e5`; thumbnail `wastepaisa-30s-english15-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:** caption ink x 117.9–882.1, y 343–517, hook caption at frame 0; timing within ±0.03 s; Vosk mean 0.926 (homophones,
  apostrophes, brand); Whisper word for word apart from the brand. ASR and meters only: no listening in the cloud.
- **Research:** Legal Metrology Act 2009 s.24; Delhi Weights & Measures FAQs 38/42 (stamp shows officer ID, year, quarter; certificate
  displayed, with next due date and MPE; Rule 21 verified test weights = one-tenth of capacity; complaints). Illustrative load: ₹15,000
  sale − ₹13,500 buying − ₹600 transport = ₹900; −₹300 for a 2 % light scale. Episode record: `context/28-english-15-01.md`. No automation.
- **Fixed during QA:** "stamped test weights" (ASR) → "verified test weights" with re-timing; small scales enlarged; one caption group
  split to stay inside x 100–900; an empty beat at the start of the example filled.

## english-16 (2026-11-15-english-16) episode 01: COMPLETE (English)
- **Topic:**
  - The proposed mixed-plastic topic ("The scrap business mistake hiding inside mixed plastic") repeated english-14 (polymer sorting)
    and english-07 (sorted vs mixed plastic).
  - Replacement with the same genre, story criteria and hook shape: truck tyre casings. The same worn tyre goes to a retreader (sound
    casing) or to crumb. India retreads about 10 million tyres a year; retreaders need casings with no cuts or separations, so inspect
    and sort before sale.
  - The payoff is a transparent HYPOTHETICAL ledger that includes buying, sorting/labour and transport.
- **First-frame rule:** frame 0 shows two identical worn tyres (warm vs cool rim light) with "Same tyre. Different buyer." on screen
  and the voice at 0.10 s; the thumbnail is the same composition.
- **Output:** `videos/wastepaisa/production/30s/2026-11-15-english-16/wastepaisa-30s-english16-01.mp4`,
  SHA-256 `30368bd1ff6889fe8470ed392e4895aceb012f76aa48400743a4f7adcefefce5`; thumbnail `wastepaisa-30s-english16-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 135.5–864.5, y 343.5–516.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.897 (trade terms "retreaders"/"crumb" are recogniser confusions; brand); Whisper word for word apart from the brand.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - NITI Aayog, "Enhancing Circular Economy of Waste Tyres in India" (Jan 2026): ~10 million retreads a year, mostly truck and bus;
    retreads keep 50–70 % of performance; crumb is a separate end market.
  - BIS IS 15731:2018 (selection and inspection of retreadable casings).
  - Apollo Tyres guide: a casing must be sound, with no cuts or separations.
  - Hypothetical ledger: 6 casings × ₹1,500 + 4 crumb tyres 200 kg × ₹5 = ₹10,000; buying −₹5,000, sorting −₹700, transport
    −₹3,000; left ≈ ₹1,300. All as crumb: −₹5,500.
  - Episode record: `context/29-english-16-01.md`. No automation.
- **Fixed during QA:**
  - Scene continuity: the two-fates jump; the hook→split dissolve dimming (now one continuous scene).
  - The "≈0 MILLION" count-up, the sorting queue (read as one tyre) and small compare bars.
  - The loss corrected to −₹5,500 (no sorting cost when nothing is sorted).
- **Renderer:** labels now fade with their scene.

## english-17 (2026-11-15-english-17) episode 01: COMPLETE (English)
- **Topic (fresh):** broken ceramic tile made into mosaic coasters and tabletops, the first make-and-sell value-addition episode.
  - Ceramics appeared before only as a glass-cullet contaminant (english-08).
  - Spine: broken tile looks like rubble, so how does it become something people buy? Proof: Chandigarh's Rock Garden is studded with
    broken crockery and tile. Method: sort by colour, glue, grout, seal, felt. Buyer use: coaster set with a glass of tea, small tabletop.
  - Money: one price split into materials, labour, selling costs and profit. Takeaway: price one set before you make ten.
- **First-frame rule:** frame 0 shows shards mid-flight clicking into a finished coaster, with "From broken to bought." on screen and
  the voice at 0.10 s; the thumbnail is the same composition with "BROKEN TO BOUGHT".
- **Output:** `videos/wastepaisa/production/30s/2026-11-15-english-17/wastepaisa-30s-english17-01.mp4`,
  SHA-256 `5f1402fc8d555773d7b3468678e0514e5214c9d94b601fd02b9c6ddaa5d4a2c8`; thumbnail `wastepaisa-30s-english17-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 131.6–868.4, y 345.5–514.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.823 (near-homophones; "bought" heard as "bot" in every variant; city and brand out of vocabulary).
  - Whisper word for word apart from the brand and a phonetic spelling of the city.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - Nek Chand Foundation: broken crockery and tiles were brought to the Rock Garden for recycling.
  - WheatonArts mosaic coaster lesson: sort, adhesive, grout, sponge. Seal and felt from craft tutorials.
  - Park Güell's tile-shard bench (official site) kept as background.
  - No verified prices, so the unit economics have no numbers (per the brief).
  - Episode record: `context/30-english-17-01.md`. No automation.
- **Fixed during QA:**
  - The hook wording ("bot" → "From broken to bought").
  - Rubble fog, the Rock Garden light bar, a label repeating the caption (now a magnifier), the glass size and the tag overlap.
  - The thumbnail words.
  - The "Chandigarh's" pronunciation (phoneme fix, +0.12 s re-timing).

## english-18 (2026-11-15-english-18) episode 01: COMPLETE (English)
- **Topic (fresh):** an old flex banner cut and stitched into tote bags, the second make-and-sell episode (after english-17's mosaic).
  - Spine: can an old banner become a bag people buy? Proof: bags cut from used truck tarps have sold in Zurich since 1993. Method: cut
    away faded or torn parts, mark the usable area, cut and stitch.
  - Assumed economics: 20 totes per banner; banner ₹200 + labour ₹1,000 + handles ₹500 = ₹1,700; 16 sold at ₹150 = ₹2,400 with
    4 unsold; ≈ ₹700 left.
  - Takeaway: the banner is cheap; labour and unsold bags decide the margin.
- **First-frame rule:** frame 0 shows the banner with a cut-out hole and the tote cut from it settling in front, with "Banner to bag."
  on screen and the voice at 0.10 s; the thumbnail is the same composition with "BANNER TO BAG".
- **Output:** `videos/wastepaisa/production/30s/2026-11-15-english-18/wastepaisa-30s-english18-01.mp4`,
  SHA-256 `1e68744201149c3a1b34dca323cacd176a9a4793b0097bc3e565eb449821a374`; thumbnail `wastepaisa-30s-english18-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 116–884, y 345.5–514.5; hook caption at frame 0.
  - Timing within ±0.04 s.
  - Vosk mean 0.931 (spelling and normalisation only, plus the brand); Whisper word for word apart from the brand.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - FREITAG's own site (1993, discarded truck tarps; staff dismantle, wash and cut tarps).
  - The Better India on Project ReFlex (2025: banners checked, faded or torn sections cut away, washed, tailored, sold at local events;
    totes "a big hit").
  - Flex banners are PVC-coated polyester scrim (data sheets). Vinyl-sewing practice (longer stitch) kept in the notes.
  - No verified prices, so every rupee figure is labelled ASSUMED.
  - Episode record: `context/31-english-18-01.md`. No automation.
- **Fixed during QA:**
  - Script length and two Whisper mishearings.
  - The hook hole drawn as cream, the tarp bag overlapping the truck, and crowded takeaway blocks.

## english-19 (2026-11-17-english-19) episode 01: COMPLETE (English)
- **Topic (fresh):** old denim sorted, washed, cut and stitched into patchwork bags plus repair patches from the offcuts. It is
  different from english-09, which sold cotton garments by the kilo as wiping rags.
  - Spine: which pairs are worth cutting? Proof: a Mumbai start-up sold almost 3,000 products from old jeans in its first year.
    Method: reject thin or stretchy pairs, sort by shade, wash, cut squares.
  - Economics: 10 pairs ≈ 6 kg at a reported ₹20/kg = ₹120 of denim; 3 rejects; 3 bags + 30 patches; sales ₹1,650 − labour ₹900 −
    supplies ₹330 − denim ₹120 ≈ ₹300 left. The patches (₹300) pay for the denim.
  - Takeaway: sort first, then cut.
- **First-frame rule:** frame 0 shows jeans on a rail with one leg's panels flying into a patchwork tote, with "Old jeans, new bag." on
  screen and the voice at 0.10 s; the thumbnail is the same composition with "OLD JEANS NEW BAG".
- **Output:** `videos/wastepaisa/production/30s/2026-11-17-english-19/wastepaisa-30s-english19-01.mp4`,
  SHA-256 `5ac1e6cb6497569214a36408815a23ee145955c47a151a8542ca41e54965a358`; thumbnail `wastepaisa-30s-english19-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 133.8–866.2, y 343–517; hook caption at frame 0.
  - Timing within ±0.05 s.
  - Vosk mean 0.971; Whisper word for word apart from the brand.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - The Better India (2019) on Dwij, Mumbai: quality segregation, industrial cleaning, cutting and tailoring; denim at ₹20/kg; more
    than 2,500 jeans upcycled and almost 3,000 products sold in year one.
  - Britannica: denim is a durable cotton twill, sometimes a cotton-synthetic blend.
  - IndiaMART denim-waste listings (₹18–25/kg) as context.
  - Reject rate, yields, labour, supplies and prices are assumptions, labelled ASSUMED.
  - Episode record: `context/32-english-19-01.md`. No automation.
- **Fixed during QA:**
  - A reject-table crash, an empty bag at frame 0, folded jeans that read as bars, the mascot hiding the tray and an unlabelled tint.
  - One caption at x 99.9–900.1.
  - Cords crossing the thumbnail words (now a clothes rail).
  - A count-up showing "≈2,989" (now pops at ≈3,000).

## english-20 (2026-11-17-english-20) episode 01: COMPLETE (English)
- **Topic:** the proposed pallet-to-planter "repair-and-cut" unit repeated hindi-04's pallet repair business. Hair (the reference reel's
  subject) was rejected again: thin price data and DGFT export rules. Chosen instead: temple flower waste dried, ground and moulded into
  dhoop cones.
  - Spine: these flowers sell twice, first as offerings and then as incense. Proof: at Ujjain's Mahakal temple, women turned its
    flowers into over 30 million incense sticks (PIB, 2024). Method: dry, grind, add a binder, mould cones.
  - Assumed batch: 100 kg of free flowers → 300 packs; 270 sold at ₹40, 30 unsold; binder, packing and labour ₹9,500; ≈ ₹1,300 left.
  - Lever: ₹10 more per pack adds ₹2,700.
- **Live feedback 2026-11-17 applied and saved in context 11:**
  - Opportunity-first and zero warnings; CTA and style kept; stronger motion.
  - The reference reel could not be downloaded: fastdl showed a reCAPTCHA, which was not bypassed.
- **First-frame rule:** frame 0 shows marigolds falling from a garland into a smoking pyramid of dhoop cones beside a pack, with "These
  flowers sell twice." on screen and the voice at 0.10 s; the thumbnail is the same composition with "THESE FLOWERS SELL TWICE".
- **Output:** `videos/wastepaisa/production/30s/2026-11-17-english-20/wastepaisa-30s-english20-01.mp4`,
  SHA-256 `1665089698bc4de13f72ae66fb4ac3fe09ebf18ac11760cb24a9949e1eff6249`; thumbnail `wastepaisa-30s-english20-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 135.5–864.5, y 351–509; hook caption at frame 0.
  - Timing within ±0.04 s.
  - Vosk mean 0.899 (homophones and names); Whisper word for word apart from the brand and the Ujjain spelling.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - PIB / Ministry of Housing & Urban Affairs, 20 Sep 2024 (Ujjain 5–6 t/day, 3 TPD plant, SHG over 30 million sticks; Phool 21 t/week).
  - CSIR-CIMAP flower-to-incense technology (PSA portal).
  - The Better India 2024 on Aaruhi (sort, sun-dry, pulverise; ~1,000 kg/month; products ₹50–350).
  - The Tribune 2019 (Jammu unit).
  - Episode record: `context/33-english-20-01.md`. No automation.
- **Fixed during QA:** script length, place-name pronunciation, a sparse frame 0 (now a visible flower stream) and the price-flip
  timing.

## english-21 (2026-11-18-english-21) episode 01: COMPLETE (English)
- **Topic:** the proposed broken-terracotta mosaic planter repeated english-17's broken-ceramic mosaic (same technique, supplies and
  margin story). Tamarind seeds and jar candles were checked and dropped for weak price data. Chosen instead: old bicycles bought at
  scrap rates, sorted by frame, repaired or stripped for parts, and resold.
  - Spine: scrap price vs ride price; which old cycles are worth fixing? Proof: a Mumbai shop has sold over 100 refurbished cycles
    (₹250–₹2,500 each; new ≈ ₹7,000; FPJ 2024). Method: fix straight frames, strip the rest for parts.
  - Assumed batch: ten scrap cycles ₹4,500; fixing seven ₹7,000 (parts ₹4,900 + labour ₹2,100); seven sold at ₹2,000 plus ₹1,000 of
    scrap; ≈ ₹3,500 left.
  - Takeaway: every wreck is a cheap spare-parts shop.
- **Start state:** batch20 complete and pushed; no unfinished or running job, so nothing was cancelled or duplicated.
- **Live feedback 2026-11-17:** applied (opportunity-first, zero warnings, CTA and style kept, stronger motion).
- **First-frame rule:** frame 0 shows a cycle split rusty/shiny on a scale with SCRAP ₹ ? and RIDE ₹ ? tags and "Scrap price. Ride
  price." on screen, voice at 0.10 s; the thumbnail is the same composition with "SCRAP PRICE RIDE PRICE".
- **Output:** `videos/wastepaisa/production/30s/2026-11-18-english-21/wastepaisa-30s-english21-01.mp4`,
  SHA-256 `40d830c99b7290a4b16f18728202bfc3dedb2de846baac210b177cb4f5dba57a`; thumbnail `wastepaisa-30s-english21-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 135.5–864.5, y 343.5–516.5; hook caption at frame 0.
  - Timing within ±0.04 s.
  - Vosk mean 0.938 (homophones and brand); Whisper word for word apart from the brand.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - Free Press Journal, 5 Jan 2024 (Cycle Revolution, Andheri: over 100 sold at ₹250–₹2,500; new ≈ ₹7,000; unfixable cycles stripped
    for parts).
  - Household iron rate ₹35–42/kg (context 26) as the anchor for an assumed ₹30/kg.
  - Episode record: `context/34-english-21-01.md`. No automation.
- **Fixed during QA:**
  - The sort scene's overlap, the cost stack hitting the ASSUMED tag, the FIX ₹7,000 bracket, refit-wheel positions and the scale
    readout.
  - Two over-wide caption groups.

## english-22 (2026-11-19-english-22) episode 01: COMPLETE (English)
- **Topic kept:** a discarded coconut shell made into a hanging planter. english-06 sold shells to the charcoal-briquette trade, a
  different product and business, so the precise subject was not covered.
  - Spine: trash with a buyer; which shells sell? Proof: India grows about 20 billion coconuts a year (PIB 2026), and a Kerala
    shell-craft firm exported 40,000 pieces to Denmark (Onmanorama 2023). Method: sand an uncracked half, oil-polish, drill a drain, add
    a rope.
  - Assumed unit: shell ₹10 + oil and sandpaper ₹15 + rope ₹25 + tools share ₹5 + labour ₹75 = ₹130. A plant shop pays ₹199
    (revenue), leaving about ₹70 (margin). One online listing was seen at ₹650.
  - Takeaway: the finish is what the buyer pays for.
- **Start state:** batch20 and batch21 complete and pushed; no checkpointed or running work.
- **Brief rules (19 Nov), saved in context 11:**
  - Caption ink moved to y ~290–460 (centre y 375).
  - One headline at a time besides the spoken caption.
  - Vital labels kept left of the right-side platform controls.
- **First-frame rule:** frame 0 shows a rough scrap shell under a low lamp casting the shadow of a premium hanging planter, with "BUYER
  PAYS ₹ ?" and "Trash with a buyer." on screen; the thumbnail is the same composition with "TRASH WITH A BUYER".
- **Output:** `videos/wastepaisa/production/30s/2026-11-19-english-22/wastepaisa-30s-english22-01.mp4`,
  SHA-256 `e5900b7db56fb737d2a768237eae07ce72f98170d8c57393cd68b7568bcd8019`; thumbnail `wastepaisa-30s-english22-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.1 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 135–865, y 288.5–461.5; hook caption at frame 0.
  - Timing within ±0.04 s.
  - Vosk mean 0.909; Whisper word for word apart from the brand.
  - ASR and meters only: no listening in the cloud.
- **Research:**
  - PIB, 18 Aug 2026 (about 20,301 million nuts in 2024-25).
  - Onmanorama, 26 Sep 2023 (Thenga: sanding, buffing, coconut oil; 40,000 pieces to Denmark).
  - Brown Living listing at ₹650 (retrieved 19 Nov).
  - Shell prices up to ₹38/kg (context 19).
  - Episode record: `context/35-english-22-01.md`. No automation.

## english-23 (2026-11-21-english-23) episode 01: COMPLETE (English)
- **Topic kept:** discarded tyres made into rubber playground tiles. english-16 asked which casings a retreader buys (crumb only as the
  low-value exit); this episode asks whether scrap tyres can become a manufactured product with its own buyer, through industrial
  crumbing and binder-bound pressing. It also differs from batch22's actual subject (a hand-finished coconut-shell planter) in question,
  setting and mechanism.
  - Spine: this scrap has a market; can a scrap tyre become a cushioned playground floor? Proof: crumb rubber already goes into
    playground surfaces and flooring tiles (NITI Aayog, Jan 2026). Method: shred, pull steel with magnets, blow off fibre, sieve
    (Gradeall); mix with a PU binder and press into tiles.
  - Assumed batch (100 tiles, 500 × 500 × 25 mm): crumb ≈ 500 kg ₹11,000 + binder ≈ 45 kg ₹9,000 + labour ₹3,000 + press, power and
    colour ₹3,000 = ₹26,000. Sales 100 × ₹350 = ₹35,000 (revenue), leaving about ₹9,000. Inputs come from listed asking prices.
- **Start state:** batch22 complete and pushed (ee33424); no checkpointed or running work.
- **First-frame rule:** frame 0 shows a back-lit worn tyre whose shadow on the floor is a colourful speckled playground tile, with
  "This scrap has a market." on screen; the thumbnail is the same composition with "THIS SCRAP HAS A MARKET".
- **Output:** `videos/wastepaisa/production/30s/2026-11-21-english-23/wastepaisa-30s-english23-01.mp4`,
  SHA-256 `c4a3126bc8afba8751004dd4ac0aea9ef167d231a3dfefb3049ded3dce43568c`; thumbnail `wastepaisa-30s-english23-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.1 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 135.5–864.5, y 288.5–461.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.943; Whisper word for word apart from "sieve" → "sift" and the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:** NITI Aayog waste-tyre report (Jan 2026); Gradeall crumbing process and tyre-to-crumb ratio; crumb, PU binder and rubber
  tile asking prices (IndiaMART, TradeIndia, ExportersIndia; retrieved 21 Nov 2026). Episode record: `context/36-english-23-01.md`.
  No automation.
- **Fixed during QA:** the hook tile now sits under the tyre as its shadow; steel bits redrawn as wire; the crumbing line, proof and
  press shots rebuilt for clearer 3D forms; tyre stacks given rim light; the ASSUMED tag no longer doubles across the batch → profit cut.

## english-24 (2026-11-23-english-24) episode 01: COMPLETE (English)
- **Topic kept:** waste paper into moulded-fibre egg trays (protective packaging). Paper appeared only as cup lining (30s-01), cardboard
  grading (feedback-05) and box reuse (english-10), never as a moulded product. It also differs from batch23's actual subject (tyres
  crumbed and pressed into playground tiles) in question, setting and mechanism.
  - Spine: this egg tray was old newspaper; egg farms buy these by the thousand; how does wet paper get this strong? Proof and method:
    beat into a ~4 % pulp, vacuum-form on a mesh mould, dry so the fibres bond (UP MSME 1-Connect; BioResources 2022; Hartmann India).
  - Assumed shift: 8,000 trays × ₹3.50 = ₹28,000 sales (revenue). Paper ₹9,000 + drying fuel ₹5,000 + labour ₹4,000 + machine and
    power ₹6,000 = ₹24,000, leaving about ₹4,000. Inputs come from listed asking prices.
- **Start state:** batch23 complete and pushed (5e3ab55); no checkpointed or running work.
- **First-frame rule:** frame 0 shows a fibre tray full of eggs whose back corner is still flat newsprint ("DAILY NEWS") and turns into
  cups during the hook, with "This egg tray was old newspaper." on screen. The thumbnail is the same composition with "THIS TRAY WAS
  OLD NEWSPAPER".
- **Output:** `videos/wastepaisa/production/30s/2026-11-23-english-24/wastepaisa-30s-english24-01.mp4`,
  SHA-256 `d05194b220c980cfde8cc6b1fb8a3e53c80d82f52fa67c292ab640b8a5c0201b`; thumbnail `wastepaisa-30s-english24-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 114.6–885.4, y 288–462; hook caption at frame 0.
  - Timing within ±0.06 s.
  - Vosk mean 0.910; Whisper word for word apart from the apostrophe in "shift's" and the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Hartmann India "About Us" (recycled paper into protective packaging for egg producers).
  - UP MSME 1-Connect "Egg Tray" (process, buyers, machinery).
  - Debnath et al., BioResources 2022 (vacuum forming, ~4 % consistency, oven drying, egg trays and electronics).
  - Waste-paper, tray and machine asking prices (retrieved 23 Nov 2026).
  - The KVIC PMEGP egg-tray profile could not be opened from the container.
  - Episode record: `context/37-english-24-01.md`. No automation.
- **Fixed during QA:**
  - Stills: a misaligned mesh overlay; the mould vanished underwater, so the tank became a glass cutaway with converging fibres; the
    sparse dryer was rebuilt at full width; a bare pipe bar; a white-egg stripe; an egg that fell through the caption band; labels too
    low.
  - The newsprint was hidden under the cups, so the hook became a newspaper corner turning into cups.
  - Export: the empty start of the sales shot.

## english-25 (2026-11-27-english-25) episode 01: COMPLETE (English)
- **Topic replaced:** the brief's "used billboard into a delivery bag" repeated english-18 (flex banner cut and stitched into totes).
  - Toner remanufacturing was checked and set aside: empty-cartridge listings are as costly as the remanufactured product.
  - Chosen: paddy straw made into biomass pellets that coal power plants co-fire. The steps map onto the brief's: moisture test, dry,
    grind, then press in a hot die.
  - Spine: power plants want this straw; they blend pellets (5–10 %); how does damp, fluffy straw get there? Test moisture (under 14 %),
    dry, grind, force through a hot die; heat softens the straw's own lignin, which glues each pellet.
  - Assumed per tonne: sells for ≈ ₹7,600 (Ministry of Power benchmark, ex-GST). Straw ₹3,200 + drying ₹600 + power ₹900 + labour ₹600
    + machine wear ₹1,300 = ₹6,600, leaving about ₹1,000.
- **Start state:** english-24 complete and pushed (4ba2704); no batch 25 or 26 existed; nothing running; 25 GB free.
- **First-frame rule:** frame 0 shows a straw bale in front of a power plant with pellets riding a conveyor into it, and "Power plants want
  this straw." on screen. The thumbnail is the same composition with "POWER PLANTS WANT THIS STRAW".
- **Output:** `videos/wastepaisa/production/30s/2026-11-27-english-25/wastepaisa-30s-english25-01.mp4`,
  SHA-256 `e96eac9245389280c4e8a7447dc0ccff1f7f39087ff722006c39984acf9bd4dc`; thumbnail `wastepaisa-30s-english25-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 122.4–877.6, y 288.5–461.5; hook caption at frame 0.
  - Timing within ±0.06 s.
  - Vosk mean 0.934; Whisper word for word apart from "die" written as "dye" and the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Ministry of Power National Biomass Mission SOPs (NTPC Dadri 5–10 % co-firing; pellets denser and drier).
  - Ministry of Power benchmark letter, 8 Nov 2023 (moisture below 14 %; ₹2.24 per 1,000 kcal).
  - Scientific Reports 2020 (lignin binds above 75–100 °C).
  - Down To Earth/CSE (straw up to 30 % moisture; ≈ ₹1 crore machinery per tonne-hour).
  - Episode record: `context/38-english-25-01.md`. No automation.

## english-26 (2026-11-29-english-26) episode 01: COMPLETE (English)
- **Topic kept with a different question:** denim offcuts torn back into fibre and bonded into acoustic panels. english-19 stitched denim
  into bags and english-09 sold rags; neither made fibre or a building product.
  - Spine: these denim scraps can quiet a room; a US maker turns denim into insulation (80 % recycled denim, NRC 1.0); why does it stop
    echo? Keep ≥ 90 %-cotton denim, shred to fibre, add 15 % melt-fibre, bake at ≈ 100 °C; in the tangle, air rubs on fibres, turning
    sound into heat.
  - Assumed day: 100 panels × ₹180 = ₹18,000 (revenue). Denim ₹2,000 + binder ₹1,600 + power ₹2,400 + labour ₹3,000 + machines ₹3,000
    = ₹12,000 (costs), leaving about ₹6,000 (profit before overheads).
- **Start state:** batch 25 pushed (0619480); no batch 26 existed; batch 25 preserved; disk checked first (24 GB free).
- **First-frame rule:** frame 0 shows sound rings from a speaker fading on a denim-blue panel, with the offcuts heaped below and "These
  denim scraps can quiet a room." on screen. The thumbnail is the same composition with "THESE SCRAPS QUIET ROOMS".
- **Output:** `videos/wastepaisa/production/30s/2026-11-29-english-26/wastepaisa-30s-english26-01.mp4`,
  SHA-256 `96f3790c311edb194f07e9b44a6f28e48bfe597db8ab5c18f6f1ea9d47271f22`; thumbnail `wastepaisa-30s-english26-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 113.6–886.4, y 288.5–461.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.948; Whisper word for word apart from the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Henry UltraTouch product page, data sheet, EPD and FAQ.
  - Rubino et al. 2023 (15 % binder, ≈ 100 °C oven, viscous and thermal friction).
  - IIT Delhi Applied Acoustics 2020 abstract (denim shoddy beats glass wool).
  - NRC Canada CBD-236 (NRC definition).
  - IndiaMART asking prices.
  - Episode record: `context/39-english-26-01.md`. No automation.

## english-27 (2026-11-30-english-27) episode 01: COMPLETE (English)
- **Topic kept (fresh):** used coffee grounds grown into oyster mushrooms. No earlier coffee or mushroom episode exists.
  - Spine: used coffee grows mushrooms that sell; a Rotterdam farm (RotterZwam) grew 26,693 kg on rescued grounds; why does it work?
    Brewing already heat-treated the grounds, so mushroom threads move in first; mixed with straw and spawn, bags turn white; oyster
    mushrooms burst out for restaurants.
  - Assumed crop: 200 bags → 150 kg × ₹120 = ₹18,000 (revenue). Spawn and bags ₹7,000 + collection ₹1,000 + labour ₹3,000 + room ₹2,000
    = ₹13,000, leaving about ₹5,000.
- **Start state:** batch 26 complete and pushed (d7dabb7) with no pending checkpoint; disk checked first (24 GB free).
- **First-frame rule:** frame 0 shows a café cup tipping grounds into a white-laced grow bag with oyster clusters bursting out, and "Used
  coffee grows mushrooms that sell." on screen. The thumbnail is the same composition with "USED COFFEE GROWS MUSHROOMS".
- **Renderer note:** captions now shrink only when a line would exceed 790 px (it triggered on the hook caption); otherwise the format is
  unchanged.
- **Output:** `videos/wastepaisa/production/30s/2026-11-30-english-27/wastepaisa-30s-english27-01.mp4`,
  SHA-256 `9dae66369248cce5791c7191394711e058177121d49706e3eadee0376c9e0bb9`; thumbnail `wastepaisa-30s-english27-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 105.6–894.4, y 293.5–456.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.956; Whisper word for word apart from the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - RotterZwam site (counters; restaurant partners).
  - GroCycle (grounds already pasteurised; cafés give them free).
  - PLoS ONE 2021 (grounds mixed into straw keep ~100 % biological efficiency).
  - PSA/ICAR-DMR bag (₹30–40, 600–800 g).
  - ICAR Indian Horticulture 2023 (₹120/kg).
  - Episode record: `context/40-english-27-01.md`. No automation.

## english-28 (2026-12-01-english-28) episode 01: COMPLETE (English)
- **Topic replaced:** the brief's "broken pallet into a sellable planter" repeated hindi-04 (pallet repair) and had already been rejected in
  english-20.
  - Refurbished phones (Cashify) were checked and set aside: Cashify's own buy-back and resale figures conflict.
  - Chosen: fibre from discarded banana trunks. The steps map onto the brief's: sort sheaths, scrape the fibre out, dry and bundle.
  - Spine: this banana waste hides fibre that sells; women in Uttar Pradesh (Maa Saraswati Village Organisation, Lakhimpur Kheri) sell it to
    textile hubs; but how? Split the trunk (inner sheaths hold more fibre); blunt blades scrape off the pulp; one trunk gives about 300 g.
  - Assumed day: 18 kg × ₹150 = ₹2,700 (revenue). Stems ₹500 + labour ₹1,000 + power ₹100 + machine ₹200 + packing ₹200 = ₹2,000, leaving
    about ₹700.
- **Start state:** english-27 pushed (f9498b1); no active render; disk checked first (24 GB free).
- **First-frame rule:** frame 0 shows a cut banana trunk spilling silky fibre into a skein, with "This banana waste hides fibre that
  sells." on screen. The thumbnail is the same composition with "BANANA WASTE HIDES FIBRE".
- **Output:** `videos/wastepaisa/production/30s/2026-12-01-english-28/wastepaisa-30s-english28-01.mp4`,
  SHA-256 `32e4f88ac6d7893b797c72acddcc3c9065c58d80ddbb379e91447876eae4c7cf`; thumbnail `wastepaisa-30s-english28-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.2–893.8, y 299.5–450.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.961; Whisper word for word apart from the brand.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Vikaspedia/NRLM success story (operator, buyers, ₹150–200/kg).
  - ICAR-NIRJAFT 2016 (blunt-bar roller extractor, 15–20 kg/day, 0.80 % yield, 37.5 kg stem).
  - ICAR Indian Horticulture 2021 (by-products).
  - Down To Earth 2023 (Shravasti SHG).
  - Episode record: `context/41-english-28-01.md`. No automation.

## english-29 (2026-12-02-english-29) episode 01: COMPLETE (English)
- **Topic kept (fresh):** brewers' spent grain dried and milled into flour for bakers. No earlier spent-grain, brewery or flour episode.
  - Spine: can leftover beer grain sell again? A Bengaluru startup (Saving Grains) mills it into flour for bakers (Loafer & Co uses 5–30 %).
    Brewing takes the sugar but leaves protein and fibre. It's about 80 % water, so it's dried, then milled. 100 kg wet → about 20 kg flour.
  - Assumed day: 20 kg × ₹150 = ₹3,000 (revenue). Drying ₹1,000 + collection ₹300 + labour ₹800 + packing ₹200 + machines ₹200 = ₹2,500,
    leaving about ₹500.
- **Start state:** english-28 pushed (b4c3ac6); no active render; disk checked first (59 GB free).
  - The container had restarted: the TTS/ASR toolchain and npm fonts were rebuilt, and the voice was verified bit-identical to english-28.
- **Thumbnail (new procedure):**
  - Two frame-zero candidates: A, split screen; B, one dominant split-window flour bag fed by a scoop of wet grain.
  - Both were compared at 160 px in a phone grid with recent thumbnails. B won on silhouette and tonal separation.
  - Only B was exported. The hook "THIS SELLS AGAIN?" is the largest yet.
  - The opening scene pays off the promise: the flour side of the bag grows, then the next line names the flour business.
- **Output:** `videos/wastepaisa/production/30s/2026-12-02-english-29/wastepaisa-30s-english29-01.mp4`,
  SHA-256 `c5f1e649de496ca34e519f388e69f9660d30522991b9dfb111ac897313ed312e`; thumbnail `wastepaisa-30s-english29-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.3 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.6–893.4, y 299.5–450.5; hook caption at frame 0.
  - Timing within ±0.03 s.
  - Vosk mean 0.967; Whisper differs only by city alias, plural and one function word.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - The Better India 2023 (operator, buyer, 5–30 % substitution, grain free).
  - Saving Grains site (₹199/kg atta).
  - MDPI Foods 2025 (80 % moisture; ~30 % protein, 50 % fibre dry; sugars extracted).
  - UCC review abstract.
  - Episode record: `context/42-english-29-01.md`. No automation.

## english-30 (2026-12-03-english-30) episode 01: COMPLETE (English)
- **Topic kept (fresh):** discarded car seat belts recovered from scrapped cars and stitched on as tote shoulder straps. No earlier
  seat-belt or car-interior episode; english-18/19 bags used other materials.
  - Spine: can an old seat belt sell again? A Gurugram brand (Jaggery) turns scrapyard belts into bag straps. Belt webbing is made to hold
    over a tonne and a half (US FMVSS 209). Belts are cut from scrapped cars, scrubbed, then sun-dried. Stitched to tote bags, they sell to
    buyers as far as Japan.
  - Assumed batch: 10 totes × ₹1,800 = ₹18,000 (revenue; listed ₹1,808). Felt + belts ₹4,000 + labour ₹4,000 (40 artisan-hours, R3) +
    packing ₹2,000 + selling ₹3,500 = ₹13,500, leaving about ₹4,500.
- **Start state:** english-29 pushed (7febe94); no active render; disk checked first (57 GB free); scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, the whole vivid tote with its seat-belt strap about to clip into the buckle on its front; B, a buckle
    macro that pulls back.
  - Both were compared at 160 px in a phone grid with e26–e29. A won: one object, bold silhouette, high contrast; B lost the bag and its
    strap crossed the hook.
  - Only A was exported. The opening scene pays it off: the latch clicks in on "belt", the bag lifts and a "SELLS FOR ₹1,808" tag swings in.
- **Output:** `videos/wastepaisa/production/30s/2026-12-03-english-30/wastepaisa-30s-english30-01.mp4`,
  SHA-256 `20b0dbd0c1aca598ae75b4e6b8444fdc26aac90e9fab2fb5f23484fe863bd2a7`; thumbnail `wastepaisa-30s-english30-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.1 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.5–893.5, y 288–462; hook caption at frame 0.
  - Vosk mean 0.924 (L2 0.67, but Whisper word-perfect on L2); Whisper differs only by "Stitch" and the brand spelling.
  - 48 decoded frames across every cut.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - The Better India Jan 2022 and Global Indian Feb 2022 (operator, Mayapuri sourcing, washing and sun-drying, export buyers).
  - jaggerybags.com (process; Good Tote "seat belt shoulder strap" ₹1,808; 40 artisan-hours per 10 totes).
  - 49 CFR 571.209 (≥46 mm, ≥17,793 N).
  - Episode record: `context/43-english-30-01.md`. No automation.

## english-31 (2026-12-04-english-31) episode 01: COMPLETE (English)
- **Topic kept (fresh):** used bicycle inner tubes stitched into slim wallets. No earlier inner-tube or wallet episode; english-21 was
  scrap-bicycle repair and parts, english-16/23 used tyre rubber for other products.
  - Spine: can an old bike tube become a wallet? A Seattle maker (Alchemy Goods) collects used tubes from bike shops. Each is checked for
    holes; punctures and glue are removed. Tubes are split open, washed and cut to size, then stitched into slim wallets that list at $25.
  - Assumed buyer: a shop pays ₹350 each and resells at ₹600 (keeps ₹250). Assumed batch: 20 × ₹350 = ₹7,000 (revenue). Tubes + wash
    ₹300 + thread + snaps ₹600 + labour ₹3,000 (30 artisan-hours) + tools + delivery ₹600 = ₹4,500, leaving about ₹2,500.
- **Start state:** english-30 pushed (e2c22a0); no active render; disk checked first (57 GB free); scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a split tube ring framing an open tube-strip wallet on the dark stage; B, a large open wallet on a vivid
    orange disc with its split tube tail and valve curling off the top. A first A read as a "9" and was redesigned before the comparison.
  - Both were compared at 160 px in a phone grid with e27–e30. B won: one big black silhouette on orange, the strongest contrast; A's
    ring sank into the dark stage.
  - Only B was exported. The opening shot pays it off: the wallet snaps shut at 0.78 s and a "LISTS AT $25" tag swings in.
- **Output:** `videos/wastepaisa/production/30s/2026-12-04-english-31/wastepaisa-30s-english31-01.mp4`,
  SHA-256 `e6fbca4627fdb414553705af2afcd67cd2e0f25e592025efc7e109a1a2b611f4`; thumbnail `wastepaisa-30s-english31-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.4–893.6, y 296–454; hook caption at frame 0.
  - Vosk mean 0.925 (its misses also occur on the clean WAVs); Whisper differs only by "20 makes" and the brand spelling.
  - 48 decoded frames across every cut.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - alchemygoods.com materials, about-us and the-ag-story pages (Seattle bike shops supply tubes; checked for holes, punctures and glue
    removed; cut open, washed, stitched; made in Seattle, WA).
  - Belltown Minimalist Wallet page (inner tubes, made in Washington, regular $25); wholesale-direct page (stores carry it; no terms
    published). Shop and batch prices are assumptions; no Indian price was verified (Faire 403, greenfrogindia.com 503).
  - Episode record: `context/44-english-31-01.md`. No automation.

## english-32 (2026-12-05-english-32) episode 01: COMPLETE (English)
- **Topic (repeat handled):** discarded denim stitched into spanner tool rolls that a cycle repair shop buys. Denim was delivered before
  (english-19 patchwork bags and repair patches for shoppers; english-26 shredded acoustic panels), so this episode uses a different
  product (a workshop tool roll), a business buyer (one ten-roll order) and new demand proof (Wright Tool's "Denim Tool Rolls" category).
  Dwij's 2019 ₹20/kg price, also used in english-19, appears only as one cost line.
  - Spine: can old jeans carry a mechanic's tools? A US pro tool maker sells denim tool rolls. In Mumbai, third-grade denim sold for ₹20
    per kilo. Thin pairs are sorted out, then washed and cut into panels. Spanner pockets are stitched on, plus a strap to tie it shut.
  - Assumed order: a cycle repair shop buys ten at ₹350 = ₹3,500 (revenue). Denim + wash ₹260 + thread + ties ₹250 + labour ₹1,200
    (12 artisan-hours) + tools + delivery ₹290 = ₹2,000, leaving about ₹1,500 before rent, machine and tax.
- **Start state:** english-31 pushed (4119420); no active render; scratchpad toolchain still present; 57 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, the biggest spanner falling toward the one empty pocket of an open denim tool roll on the dark stage;
    B, old jeans on a vivid orange disc with a dashed panel on one leg and open scissors poised at it.
  - Both were compared at 160 px in a phone grid with e28–e31. B won: one strong focal point (the jeans silhouette), immediate tension
    (scissors on the cut line), four words of text; at 160 px A's roll became a plain blue panel and split attention with the spanner.
  - Only B was exported. The opening shot pays it off: the scissors cut the panel, it grows into a tool roll and six spanners drop in.
- **Output:** `videos/wastepaisa/production/30s/2026-12-05-english-32/wastepaisa-30s-english32-01.mp4`,
  SHA-256 `4ab4b92bbd3df1bdc49858d8876cea3010505e56adac0e1e68717cb71e7b302f`; thumbnail `wastepaisa-30s-english32-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 119.6–880.4, y 288.5–461.5; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 2/255).
  - Vosk mean 0.909 (its misses are spelling/homophone scores that also occur on the clean WAVs); Whisper matches the script apart from
    "toolmaker", numerals and the brand spelling.
  - 48 decoded frames across every cut.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - wrighttool.com home/about (Barberton, Ohio, 1927, hand tools for professionals) and site search for "denim roll" (category "Clip
    Rails, Denim Tool Rolls & Pouches"). The Better India, 28 Mar 2019, on Dwij (third-grade denim from Mumbai traders at Rs 20/kg;
    segregated by quality, industrially cleaned, cut and tailored).
  - The buyer, the ₹350 price and all costs except the denim are assumptions; Indian tool-roll prices were snippets only (IndiaMART and
    Flipkart 429).
  - Episode record: `context/45-english-32-01.md`. No automation.

## english-33 (2026-12-06-english-33) episode 01: COMPLETE (English)
- **Topic (repeat replaced):** the brief proposed seat-belt webbing as tote handles for bag makers, which repeats english-30 (scrapped
  car seat belts stitched onto totes as shoulder straps, Jaggery). Replaced with a same-genre, fresh, verified topic: coal power-plant
  fly ash pressed into bricks that builders buy (no earlier episode mentions fly ash or bricks).
  - Spine: can power-plant ash become a brick? In Bihar, one machine can press 18,000 fly ash bricks a day. The ash is mixed with lime,
    gypsum, sand and cement. The machine presses each brick; it cures without a kiln. Builders near power plants were told to use ash
    products.
  - Grounded money (Govt of Uttar Pradesh MSME project model, year 1): ₹110 lakh sales; costs ₹107 lakh (materials ₹69.6 L + wages,
    power, loans ₹37.8 L after ₹7.0 L of bricks kept in stock); about ₹2.8 lakh profit (about 2.5% of sales).
- **Start state:** english-32 pushed (0afd2a1); no active render; scratchpad toolchain still present; 57 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a press ram coming down on a mould heaped with loose fly ash on the dark stage; B, a grey brick
    breaking out of a heap of fly ash on a vivid orange disc. Hook "COAL ASH / BRICKS?".
  - Compared at 160 px in a phone grid with e29–e32. B won: one focal point (the brick on orange), immediate tension (still half in the
    ash), four words; at 160 px A became a thin, busy machine with grey-on-dark ash.
  - Only B was exported. The opening shot pays it off: the brick lifts free, the heap becomes a stack of six bricks, the brick lands on top.
- **Output:** `videos/wastepaisa/production/30s/2026-12-06-english-33/wastepaisa-30s-english33-01.mp4`,
  SHA-256 `7162a320e126d7089c4ea0426abef89b0e76490dd6237136974729c6ff5405d5`; thumbnail `wastepaisa-30s-english33-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.6–893.4, y 291–459; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.4/255).
  - Vosk mean 0.929 (misses are run-together "the ashes", "one hundred", "lock" for the Indian "lakh", the brand; same on clean WAVs);
    Whisper matches the script apart from "lock" for "lakh", numerals and the brand spelling.
  - 48 decoded frames across every cut.
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Development Alternatives "Stories of Change" (Indus Fly Ash Bricks, Supaul, Bihar: one machine, capacity 18,000 bricks a day).
  - CSE "Not So Green" (2018): mix of fly ash, lime, POP, sand and cement in a rotary hydraulic machine; MoEF 1999 rule on fly ash
    products in construction within 100 km of thermal plants, 300 km after the 2016 amendment.
  - Govt of Uttar Pradesh MSME 1-Connect "Fly Ash Bricks Unit" project report (2024, general assumptions): year-1 P&L used as is.
  - Supporting: Wikipedia and a JK Cement blog for unfired curing. The 2021 MoEFCC notification could not be read (404/403/503; one site
    failed TLS and was not bypassed), so the rule is dated 2016 and spoken in the past tense.
  - Episode record: `context/46-english-33-01.md`. No automation.

## english-34 (2026-12-09-english-34) episode 01: COMPLETE (English)
- **Topic (repeat replaced):** the brief proposed discarded pallet wood as shop display risers, which repeats the hindi-04 pallet lesson
  (collect, grade, repair) and the pallet-cut briefs already replaced in english-20 and english-28 (de-nail, cut, assemble). Replaced
  with a same-genre, fresh, verified topic: areca palm leaf sheaths moulded into plates (no earlier episode mentions areca or leaf plates).
  - Spine: can a fallen palm leaf become a plate that sells? Areca palms drop leaf sheaths, and farmers sell them for ₹1.20 each. Workers
    wash, dry and grade them by size, then a gas-heated hand press moulds each plate. Wholesalers buy the plates, and shops resell them.
  - Grounded money (Chinnappa et al. 2020, small unit in Shivamogga district, one year): ₹30.9 lakh sales; costs ₹24.3 lakh (leaf sheaths
    ₹12.4 L + wages ₹6.6 L + gas, packing, interest and other ₹5.3 L); about ₹6.5 lakh profit (about 21% of sales).
- **Start state:** english-33 pushed (84a7331); no active render; scratchpad toolchain still present; 57 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a gas-heated press die glowing over a leaf sheath on the dark stage; B, a fallen leaf sheath on a vivid
    orange disc with a bold dashed plate circle marked on it. Hook "PALM LEAF / PLATES?".
  - Compared at 160 px in a phone grid with e30–e33. B won: one focal point (the sheath on orange), immediate tension (the "cut here"
    circle), three words; at 160 px A became a busy press with small flames.
  - Only B was exported. The opening shot pays it off: the plate lifts out of the sheath and lands on a stack of five plates.
- **Output:** `videos/wastepaisa/production/30s/2026-12-09-english-34/wastepaisa-30s-english34-01.mp4`,
  SHA-256 `79a21575dd26bae79f4312d4f3509b4312e5b67d5c2ff2ccc0358adb8f35b771`; thumbnail `wastepaisa-30s-english34-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −14.9 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 110.4–889.6, y 310–440; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.6/255).
  - Vosk mean 0.932 (misses: "have" for an unstressed "a", "erica", "by" for "buy", "lock" for the Indian "lakh", the brand; same on clean
    WAVs); Whisper matches the script apart from "Erika", "lock", "molds", numerals and the brand spelling.
  - 48 decoded frames across every cut. Every figure pops at its final value (no counting up; english-33's counter did count up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:** Chinnappa, Patil, Manjunatha and Soumya, "Economic Utilisation of Areca Leaf Sheaths for Rural Livelihood", Indian
  Journal of Agricultural Economics 75(1), 2020 (survey of 25 units, 60 growers, Shivamogga district): ₹1.2 per sheath; women wash, dry,
  grade and pack; small units run about 14 gas-heated hand presses; Table 7 small-unit returns, costs and net returns; Table 11 value
  chain. An NCDC sample report was checked and not used (template errors).
  - Episode record: `context/47-english-34-01.md`. No automation.

## english-35 (2026-12-11-english-35) episode 01: COMPLETE (English)
- **Topic (repeat replaced):** the brief proposed retired advertising banners turned into market bags, which repeats english-18 (old flex
  banners cut and stitched into tote bags); english-25 had already replaced a billboard-to-bag brief for the same reason, and bags are
  also covered by english-19 and english-30. Replaced with a same-genre, fresh, verified topic: coir pith (coconut husk dust) washed,
  dried, sieved and pressed into 5 kg blocks for greenhouse growers. No delivered episode covers coir; it was set aside in english-13 for
  lacking verifiable economics, which a TNAU survey now supplies. Coconut shells (english-06, english-22) are a different part and product.
  - Spine: can coconut husk dust become a block that sells? Fibre mills leave over twice as much dust as fibre: coir pith. Workers wash out
    its salt, dry and sieve it, and a hydraulic press packs it into five-kilo blocks. Greenhouses buy them; pith was nearly half of India's
    coir exports (49%, 2019-20).
  - Grounded money (Amarnath & Brindha 2015, TNAU survey of Pollachi coir units, coir pith block line, one year): ₹13.1 lakh sales; costs
    ₹9.7 lakh (variable ₹8.3 L + fixed ₹1.4 L); about ₹3.4 lakh profit (about 26% of sales).
- **Start state:** english-34 pushed (f0fcd0f); no active render; scratchpad toolchain still present; 56 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a coconut husk torn into fibre over a larger dust heap on the dark stage; B, a compressed "5 KG" pith
    block on a vivid orange disc. Hook "COCONUT DUST / FOR SALE?".
  - Compared at 160 px in a phone grid with e31–e34. B won: one dark focal shape with a readable label on orange; at 160 px A's husk
    became an unrecognisable brown oval.
  - Only B was exported. The opening shot pays it off: water rains on the block, it swells into loose pith and seedlings sprout.
- **Output:** `videos/wastepaisa/production/30s/2026-12-11-english-35/wastepaisa-30s-english35-01.mp4`,
  SHA-256 `9366aea2e62827daada4c6c732bbdaccd76402ef7f8b75d237b352331c137141`; thumbnail `wastepaisa-30s-english35-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP (0.1 dB over the target after AAC) · no clipping.
- **Checks:**
  - Caption ink x 105.2–894.8, y 311.5–438.5; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.5/255).
  - Vosk mean 0.892 (misses: "call your" for "coir", "at" for "its", "save" for "sieve", "in" for "and", "by" for "buy", "lock" for the
    Indian "lakh", the brand; same on clean WAVs); Whisper matches the script apart from "Coyer" (the intended sound), "lock", "fiber",
    numerals and the brand spelling.
  - 48 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:** Amarnath & Brindha, IJTRD 2(3), 2015 (Table 1 coir pith block costs and returns); PIB, Ministry of MSME, 15 Jul 2020
  (coir pith ₹1,349.63 crore = 49% of coir exports 2019-20); van Dam, CFC Technical Paper 6 / FAO (1 kg fibre → over 2 kg pith; peat
  substitute; EC standards); UP MSME project profile and an IIFL guide (process, EC meter, 5 kg blocks, greenhouse use; supporting only).
  - Episode record: `context/48-english-35-01.md`. No automation.

## english-36 (2026-12-12-english-36) episode 01: COMPLETE (English)
- **Topic (repeat replaced):** the brief proposed fabric offcuts turned into industrial wiping rags, which repeats english-09 (old cotton
  garments sorted and cut into wiping rags, with the US A-A-2522A spec, a Louisiana rag contract and SMART grading); only the input
  differed. Replaced with a same-genre, fresh, verified use of the same offcuts: cotton knit (hosiery) cuttings chopped, beaten to pulp
  and hand-formed into rag paper. No delivered episode covers handmade paper, hosiery, Kalpi or Sanganer; english-01 (paper cups) and
  english-24 (waste paper into moulded egg trays) start from paper, not from cloth.
  - Spine: why would paper makers buy a knitwear factory's scraps? Cotton offcuts are nearly pure paper fibre. They're chopped, beaten
    to pulp, and each sheet is lifted by hand; pressed and dried, it's strong rag paper. Kalpi and Sanganer clusters make it; the US and
    UK buy the most (WITS 2024).
  - Grounded money (NIRDPR 2017 detailed project report, planned 80 kg/day unit, year one at 70%): ₹33.6 lakh sales; costs, interest
    and tax ₹30.4 lakh (raw materials ₹12.6 L, wages and salary ₹8.3 L, power and supplies ₹3.9 L, depreciation ₹1.7 L, interest and
    tax ₹3.9 L); about ₹3.2 lakh profit after tax (about 9% of sales). A plan, not a survey or a promise.
- **Start state:** english-35 pushed (83736fc); no active render; scratchpad toolchain still present; 56 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a heap of knit offcuts and a growing paper stack on the dark stage; B, one big handmade sheet on a
    vivid orange disc, its left side still a patchwork of knit offcuts. Hook "T-SHIRT SCRAPS / INTO PAPER?".
  - Compared at 160 px in a phone grid with e32–e35. B won: one pale focal shape on orange that reads as half scrap, half paper; at
    160 px A became a small cluster and its arrow was too thin.
  - Only B was exported. The opening shot pays it off: a pulp front melts the patchwork into flecked paper, a "RAG PAPER" stamp lands
    and two more sheets fan out.
- **Correction before commit:** the first export's L7 speech had lost the first "lakh" ("thirty point four" against a "₹30.4 lakh"
  caption); both ASR engines showed it. L7 became "Costs, interest, tax: ₹30.4 lakh. Profit: ₹3.2 lakh.", was re-synthesised, the cost
  bars were retimed to the new word times, and the episode was re-rendered and re-checked. The first export was never committed.
- **Output:** `videos/wastepaisa/production/30s/2026-12-12-english-36/wastepaisa-30s-english36-01.mp4`,
  SHA-256 `1459d4473ac992c9dce8949d31fade08641136d99c078eb3a6bcc42196f8e6f7`; thumbnail `wastepaisa-30s-english36-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP (0.1 dB over the target after AAC) · no clipping.
- **Checks:**
  - Caption ink x 107.0–893.0, y 311.0–439.0; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.7/255).
  - Vosk mean 0.832 (misses: "by and it were" for "buy a knitwear" in L1, which the clean WAV gets right; "by" for "buy"; "it's"
    dropped; "colby" / "sangin air" for Kalpi / Sanganer; "lock" for the Indian "lakh"; "for" and "to" for "four" and "two"; the brand);
    Whisper matches the script apart from "factory" for "factory's", "Culpe" / "Sungunair", "lock", "fiber", numerals and the brand.
  - 48 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:** NIRDPR, Hyderabad, "A Detailed Project Report on Handmade Paper Manufacturing & Conversion Unit" (2017; process and
  year-one income projection); World Bank WITS, India exports of HS 480210 hand-made paper, 2024 (US $1.12M, UK $0.98M, Germany $0.23M
  of $4.14M); Kumar, Saakshy, Chauhan & Mishra, IJFMR 2026 (cotton rags and hosiery waste over 95% cellulose; clusters incl. Kalpi and
  Sanganer); Singh & Chauhan, IPPTA (hosiery cuttings 80% of a unit's raw material).
  - Episode record: `context/49-english-36-01.md`. No automation.

## english-37 (2026-12-13-english-37) episode 01: COMPLETE (English)
- **Topic (repeat replaced):** the brief proposed clean cardboard offcuts turned into corrugated corner protectors for furniture
  shipments, which repeats english-10 (clean corrugated cardboard is worth more sold to movers and online sellers as shipping packaging
  than by the kilo); cardboard is also covered by feedback-05 and english-24, and cardboard briefs were rejected in english-07, -13 and
  -15. Replaced with a same-genre, fresh, verified processing leftover sold to a maker: rice husk from rice mills, coated with resin and
  hot-pressed into boards for doors and furniture (keeps the brief's furniture link). No delivered episode covers rice husk, husk board,
  particle board or Indowud.
  - Spine: why would furniture makers want a rice mill's husk? About a fifth of paddy is husk. It's coated with resin and hot-pressed
    into boards for doors and furniture. Chennai's Indowud buys about 3,000 tonnes a year (Construction World 2022); an architect curved
    a staircase from its boards.
  - Grounded money (Government of Uttar Pradesh MSME 1-Connect project report, rice husk particle board unit, year one at 30%
    capacity): ₹73.1 lakh sales; costs, interest and tax ₹69.4 lakh (husk and resin ₹34.2 L, wages and salaries ₹19.3 L, power and
    supplies ₹6.5 L, depreciation, rent, interest, selling costs and tax net of closing stock ₹9.4 L); about ₹3.7 lakh profit after tax
    (about 5% of sales). A projection on general assumptions, not a survey or a promise.
- **Start state:** english-36 pushed (35c7b50); no active render; scratchpad toolchain still present; 56 GB free.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates: A, a husk heap and a growing board stack on the dark stage; B, a hot press with a glowing raised platen
    over a heap of golden husk on a vivid orange disc. Hook "RICE HUSK / INTO BOARDS?".
  - Compared at 160 px in a phone grid with e33–e36. B won: one focal point (press frame around a golden heap) with built-in tension
    (the platen is about to press); at 160 px A split into two small objects on dark.
  - Only B was exported. The opening shot pays it off: the platen slams down, steam escapes, a husk board rises, a "HUSK BOARD" stamp
    lands and two more boards fan out.
- **Output:** `videos/wastepaisa/production/30s/2026-12-13-english-37/wastepaisa-30s-english37-01.mp4`,
  SHA-256 `228888905bf8c50d1ee5d3811c59e93fd82c66a567e2481597302106ac578dd0`; thumbnail `wastepaisa-30s-english37-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP (0.1 dB over the target after AAC) · no clipping.
- **Checks:**
  - Caption ink x 110.6–889.4, y 311.5–438.5; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.7/255).
  - Vosk mean 0.874 (misses: "wood", "one", "mills" for "would", "want", "mill's" in L1, identical on the clean WAV and without the one
    in-line cue; "patty" for "paddy"; "into with" for Indowud; "tons"; "lock" for the Indian "lakh"; "for" for "four"; the brand);
    Whisper matches the script apart from "Patty", "Indowood", "tons", "lock", numerals and the brand. Every "lakh" is heard.
  - 51 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:** Government of Uttar Pradesh, MSME 1-Connect, "Project Report of Rice Husk Particle Board Manufacturing Unit" (husk ≈20%
  of paddy; process; uses; year-one profitability); Construction World, 23 Jun 2022 (Indowud, Gummidipoondi near Chennai, about 3,000
  tonnes of husk a year; architectureRED's helical staircase); EPD-IES-0012055 (Indowud NFC board, 8 × 4 ft sheets); IWST/ICFRE (IPIRTI
  rice husk board technology).
  - Episode record: `context/50-english-37-01.md`. No automation.

## english-38 (2026-12-14-english-38) episode 01: COMPLETE (English)
- **Topic (unverifiable brief replaced):**
  - The brief proposed surplus jute cloth made into reusable plant-pot sleeves for nurseries. That is not a strict repeat: no episode is
    about jute, and the nursery-adjacent ones are english-22's coconut shell planters and english-35's coir pith blocks.
  - It could not be verified. No readable source names a maker or a buyer of reusable jute sleeves. Jute mills sell new biodegradable
    jute pots and grow bags (Ludlow Jute, IPM Essen listing), not reused cloth, and a Sundarbans restoration team called jute bags "very
    expensive" (Mongabay India 2023).
  - Replaced with a verified, fresh, same-genre subject: dried palmyra leaves hand-woven into mangrove nursery bags. The maker is
    Kollukkadu weavers working with OMCAR, and the buyer is the Thanjavur district administration. No delivered episode covers palmyra,
    nursery bags or mangroves; english-34's areca leaf plates differ in input, process, product and buyer.
  - Spine:
    - One palmyra leaf makes up to 20 nursery bags. Mangrove nurseries generally use plastic bags. In Kollukkadu, Tamil Nadu, weavers
      make them by hand.
    - They lasted 6 months in tidal mud and roots spread better (Restoration Ecology 2023).
    - Thanjavur's district administration asked for 6,000 in 2022 (over 5,500 supplied).
  - Money (Mongabay India 2023), revenue kept apart from costs:
    - Revenue: ₹15 a bag, so up to ₹300 of weaving pay per leaf (our arithmetic).
    - Costs: the leaf (no price published) and 40 minutes of weaving per bag, about 13 h for 20 bags (our arithmetic).
    - No profit figure is published, and the video says so. No assumed prices were invented.
- **Start state:** english-37 pushed (a448b28); no active render; scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates, both with the hook "ONE LEAF / 20 BAGS?":
    - A: one big dried palmyra fan leaf on the dark stage.
    - B: a woven bag with a mangrove seedling in front of the fan leaf on the orange disc.
  - Compared at 160 px in a phone grid with e34–e37. A won: one striking focal point (a pale radiating fan on dark) that stands apart from
    four recent orange-disc covers. B was busier at 160 px and looked like english-34's palm leaf on an orange disc.
  - Only A was exported. The opening shot pays it off: the leaf's 20 segments peel off and land as 20 small woven bags with seedlings,
    and "20 BAGS" stamps in.
- **Output:** `videos/wastepaisa/production/30s/2026-12-14-english-38/wastepaisa-30s-english38-01.mp4`,
  SHA-256 `6190f0687207a9ac47519262aa0f5eb172fb17f4f05fa4848a632add27acc90c`; thumbnail `wastepaisa-30s-english38-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.2–893.8, y 303.5–446.5; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.6–2.2/255).
  - Vosk mean 0.881 (misses: "my relief" for "palmyra leaf" in L1, the same with the one in-line cue removed; "the", "title", "route" for
    "they", "tidal", "roots" in L4, identical on the clean WAV; the place names and the brand). Whisper matches the script apart from
    "Kolokadu", "Tanjavur's", numerals and the brand.
  - 53 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Mongabay India, 18 Jul 2023: Kollukkadu weavers, ₹15 a bag, 40 minutes a bag, up to 20 bags per leaf; the 2022 order for 6,000
    bags with over 5,500 supplied (OMCAR); jute bags found too expensive in the Sundarbans.
  - Thampi, Vedharajan et al., Restoration Ecology 31(7) e13957, 2023: up to 6 months in tidal inundation, growth like plastic bags,
    better-spread roots, planted with the bag, made by local fishing-community members.
  - Episode record: `context/51-english-38-01.md`. No automation.

## english-39 (2026-12-15-english-39) episode 01: COMPLETE (English)
- **Topic (brief kept after the repeat check):**
  - The brief asked how spent coffee grounds become a usable material for moulded planters. Coffee grounds were delivered once, in
    english-27 (oyster mushrooms for restaurants). Here the product (a moulded plant pot), process (drying, granulating, moulding), buyers
    (offices paying for the pickup; garden shoppers) and lesson differ, as with english-06/english-22 for coconut shells, so the brief
    was kept rather than substituted.
  - Maker: Coffee Based (Netherlands), whose Koffie Recycle Service places a grounds bin at an organisation, swaps it when full and turns
    the grounds into a bio-based granulate for moulding. Buyers: the organisations that pay a fee per cup, and pot maker elho, which
    partnered with Coffee Based on its Coffee Collection (each pot holds at least three cups of coffee waste).
  - Spine:
    - Three cups of used coffee, moulded into one plant pot. Dutch firm Coffee Based collects grounds from office bins and turns them into
      granules, ready for moulding.
    - Pot maker elho partnered with them on its Coffee Collection (press release, Jan 2024).
  - Money, sales kept apart from costs:
    - Money flows at both ends: offices pay a fee per cup for pickup (rate not published, part returned as shop credit); elho's UK shop
      lists the 14 cm pot at £6.49 and the 22 cm at £13.99.
    - Costs for pickup, drying and moulding aren't published; no profit figure is published, and the video says so. No assumed prices.
- **Start state:** english-38 pushed (bc4f815); no active render; scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates, both with the hook "3 CUPS / = 1 POT":
    - A: three numbered paper cups pouring grounds into one moulded pot on the dark stage.
    - B: one big moulded coffee-ground pot with a coffee plant on the orange disc, and a tipped cup marked "×3" pouring into it.
  - Compared at 160 px in a phone grid with e35–e38. B won: one bold focal point (pot, plant and the ×3 cup) that reads at once; A's
    cups and plain pot shrank to small, dull shapes.
  - Only B was exported. The opening shot pays it off: grounds pour from the ×3 cup, an X-ray pass shows the grounds in the pot wall on
    "moulded", and "3 CUPS INSIDE" stamps on.
- **Output:** `videos/wastepaisa/production/30s/2026-12-15-english-39/wastepaisa-30s-english39-01.mp4`,
  SHA-256 `2c51694596c90e8ee5f8e45e2b87d2006d041c681d1ee2e627f330c565e24a75`; thumbnail `wastepaisa-30s-english39-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.1 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 110.0–890.0, y 311.0–439.0; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.5–1.7/255).
  - Vosk mean 0.885 (misses: American spellings of "moulded", "moulding", "centimetre"; "from" for "firm" and "in" for "and", the same on
    the clean WAVs; the brands). Whisper matches the script apart from a numeral, spellings and the brand.
  - 54 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - coffeebased.nl (Koffie Recycle Service; Onze impact; bio-based plant pot "made with 3 cups of coffee").
  - elho press release, 1 Jan 2024 (ace.media): partnership with Coffee Based; at least three cups of coffee waste per pot; 14–22 cm.
  - elho UK shop: The Coffee Collection Round 14 £6.49, Round 22 £13.99 (list prices, sold out when read on 15 Dec 2026).
  - Episode record: `context/52-english-39-01.md`. No automation.

## english-40 (2026-12-16-english-40) episode 01: COMPLETE (English)
- **Topic (brief replaced: unverifiable, not repeated):**
  - The brief asked how clean foam packaging offcuts become protective inserts for local shipments. No foam episode existed, but no
    maker and buyer of inserts made from foam offcuts with any sales or cost figure could be verified (Chameleon Like says its black
    insert foam "is made from 90% waste" and returns its scraps to the manufacturer, with no buyer or money named; Pregis/Foam Industries
    densify scrap for unnamed recyclers; Sarva Foam rebonds PU trims for mattress makers; thermocol recyclers make photo-frame granules).
  - Substitute, same genre (waste made into protective shipping inserts that replace foam): Mushroom Packaging, a division of Ecovative
    Design, grows end caps from hemp hurd (the woody core of the hemp stalk, a by-product of fibre production) and mycelium. Buyer:
    lighting brand Rich Brilliant Willing (RBW, Kingston, New York) has shipped its glass sconces in a two-part end cap for eight years.
  - Spine:
    - This shipping insert grew from crop waste in about a week. Mushroom Packaging fills moulds with hemp waste and mushroom roots; the
      roots knit it solid, then a kiln stops the growth (4 days in the tray, 2 more out of it, then dried).
    - Lamp maker RBW has shipped glass lights in these caps for eight years.
  - Money, sales kept apart from costs:
    - Money in (the maker's sales): brands pay a flat $1,350 for design and prototyping (3D model, two grown samples), then typically
      $2,000–$9,000 for the production tool, then a per-part price quoted after prototyping (not published).
    - The maker's costs (hurd, growing, drying) aren't published; no profit figure is published. "Cost-competitive with foam" is shown as
      the maker's claim. No assumed prices.
- **Start state:** english-39 pushed (7706eb0); no active render; scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates:
    - A: a glowing glass globe light clamped by two cream end caps on the dark stage, hook "GROWN IN / 7 DAYS".
    - B: the same light in one big cream end cap on the orange disc, the top cap hovering above, hook "GROWN FROM / CROP WASTE".
  - Compared at 160 px in a phone grid with e36–e39. B won: the disc fills the tile and the cream caps separate cleanly from the orange,
    and its hook names the waste; A's subject filled only about half the tile and its caps read as two pale blocks on dark.
  - Only B was exported. The opening shot pays it off: hemp chips fly into the bottom cap, "HEMP WASTE + MUSHROOM ROOTS" on "crop
    waste", the top cap drops shut and "GROWN IN 7 DAYS" stamps on.
- **Output:** `videos/wastepaisa/production/30s/2026-12-16-english-40/wastepaisa-30s-english40-01.mp4`,
  SHA-256 `2eaddfc56875148710ec8e0c2f5b4ff74d483425f745705d3ed3a06dbe59efdf`; thumbnail `wastepaisa-30s-english40-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.5 dBTP · no clipping.
- **Checks:**
  - Caption ink x 106.9–893.1, y 295.5–454.5; hook caption at frame 0; frame 0 matches the thumbnail (subject-region diff ≈ 1.7–1.9/255).
  - Vosk mean 0.913 (misses: American spellings of "moulds"/"mould"; "knit it … then" written "knit … than", the same on the clean WAV;
    "two" as "to"; RBW as letters; the app's brand). Whisper matches the script apart from spellings and the brand.
  - 56 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - mushroompackaging.com (homepage: "a division of Ecovative Design", hemp hurd and mycelium, $1,350 design fee, $2k–$9k hard tool,
    per-part price after prototyping, "cost-competitive" claim; our-process: 4 + 2 days, dried to disable growth; RBW case study).
  - Wikipedia "Shives": hemp hurd is the woody inner part of the stalk, a by-product of fibre production.
  - Episode record: `context/53-english-40-01.md`. No automation.

## english-41 (2026-12-18-english-41) episode 01: COMPLETE (English)
- **Topic (brief replaced: unverifiable, not repeated):**
  - The brief asked how retired climbing rope becomes woven doormats. No rope or doormat episode existed, but no named maker selling
    climbing-rope mats to a named buyer, with any cost, could be verified (Rock+Run lists a £45 floor mat "handcrafted in the UK from
    retired climbing ropes" with no maker, rope source or cost named; Edelrid publishes a DIY guide, 40 m of rope per mat; Harborside
    Rope Works' pages are gone (410/404); the Money for Old Rope scheme pages returned 403/402 and no doormat output was confirmed).
  - Substitute, same genre (retired rope woven into doormats): in 2009 new federal whale-safety rules retired the floating rope that
    tied Maine lobster traps together. Maker: rope maker Custom Cordage (Waldoboro) made about 700 mats from it. Buyer: the Maine
    Float-Rope Co. bought them to resell (Bangor Daily News, 18 Mar 2009).
  - Spine:
    - This doormat used to tie lobster traps together. In 2009, whale-safety rules retired that floating rope; lobstermen swapped it for
      vouchers by the pound.
    - Rope maker Custom Cordage made about 700 mats from it, and the Maine Float-Rope Company bought them to resell.
  - Money, kept apart:
    - Money in for lobstermen: vouchers of $1.40 a pound, credited toward new sinking rope that cost about $2 a pound (Lincoln County
      News, 29 Sep 2009).
    - Money in for the mat sellers: the mats were expected to retail from $40 (BDN). The makers' costs, the price per mat between maker
      and reseller, and profit weren't published. No assumed prices.
- **Start state:** english-40 pushed (de797ec); no active render; scratchpad toolchain still present.
- **Thumbnail (english-29 procedure):**
  - Two frame-zero candidates:
    - A: a big woven rope doormat lying on the floor with a lobster trap tied on by the same rope, dark stage, hook "THIS MAT / WAS TRAP ROPE".
    - B: the woven doormat flat-on on the orange disc with a lobster buoy on its rope, hook "LOBSTER ROPE / DOORMATS".
  - Compared at 160 px in a phone grid with e37–e40. B won: the mat is the biggest, cleanest silhouette and separates from the orange,
    the buoy says lobster, and the hook names material and product; A's flattened mat and small trap read weaker.
  - Only B was exported. The opening shot pays it off: a glint runs round the mat's rope border, the buoy sways, and "WAS TRAP ROPE"
    stamps on at the end of the line.
- **Output:** `videos/wastepaisa/production/30s/2026-12-18-english-41/wastepaisa-30s-english41-01.mp4`,
  SHA-256 `7c156d2bbcab30aa90a3e7f27a499ee42b67d9d21c5c193d585a848c64edffdb`; thumbnail `wastepaisa-30s-english41-01-thumbnail.png`.
- **Specs:** 30.000 s · 1080×1920 · H.264 yuv420p 30/1 · 900 frames · AAC-LC 48 kHz stereo (1,440,000 samples) · clean decode ·
  −15.0 LUFS / −1.4 dBTP · no clipping.
- **Checks:**
  - Caption ink x 107.0–893.0, y 298.0–452.0; 21 groups in order; hook caption at frame 0; frame 0 matches the thumbnail (subject-region
    diff ≈ 1.9–2.1/255).
  - Vosk mean 0.897 (misses are spellings: "wales", "lobsterman", "main", "float trope", a dropped "a", "makers cost", the app's brand).
    Whisper matches the script apart from "Custom Courage" on the export (clean WAV and Vosk: "cordage"), "main" and the brand.
  - 63 decoded frames across every cut. Every figure pops at its final value (no counting up).
  - ASR, meters and decoded frames only: no listening in the cloud.
- **Research:**
  - Bangor Daily News, 18 Mar 2009 (rule, Custom Cordage, about 700 mats, Maine Float-Rope Co. buys and resells, "$40 and up");
    Lincoln County News, 29 Sep 2009 ($1.40 per pound, sinking rope about $2 a pound, federally funded buyback); The New England Trading
    Company page (March 2009 federal rule, right whales, credit vouchers toward sinking rope).
  - Episode record: `context/54-english-41-01.md`. No automation.

## Next action
User review of pilot 01. If approved, research and claim-map episode 02 ("The magnet test")
from the list in context 08, reusing the rig, lab and audio pipeline with new staging. Make no app posts
until the user asks for one.
