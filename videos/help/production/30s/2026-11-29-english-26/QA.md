# QA — `help-30s-english26-01.mp4` (2026-11-29, batch 26) — English narration + captions

All checks on the **final exported MP4** (second render, after the 3.7 s anchor fix). SHA-256 `f2dd22419efc41624ef6df35a3c76093f26a8f58ceecf450fbe00c04d162d88c`, 13.8 MB (13,826,294 bytes). Thumbnail `help-30s-english26-thumbnail.png` (1080×1920 PNG, SHA-256 `441a6028286e7754f8e5f00b3541956526e27c5f95e17235a962044ca1721e6a`).

| Check | Result | Evidence |
|---|---|---|
| Duplicate / disk check | Before starting: no `2026-11-29-english-26` folder locally or on `origin/claude-video/help` (HEAD = origin `f492d25`); batch 25 intact (MP4 SHA prefix 542e143b, untouched); disk 27 GB free (production folder 1.8 GB) — no temporary space needed | context 39 |
| Duration / streams | container **30.000000 s**; video h264 **High**, **1080×1920**, **yuv420p**, **30/1**, **900 frames** (counted); audio **AAC-LC 48 kHz stereo**, 30.000000 s | `qa/ffprobe.json` |
| Full decode | full decode to null output, exit 0, **0 error lines**; 900 video frames read | `qa/full-decode.log`, `qa/ffprobe.json` |
| First frame | frame 0 = the hook at full lamp level (no fade, no logo): an open ration kit on a table — ATTA and DAL sacks, an oil bottle — and a salt pouch held up under a magnifier that searches the blank space where an "iodised" mark should be; plaque "IS THE SALT IODISED?" (4 words); no caption on frame 0; narration from 0.10 s | `qa/frame-000.png` |
| Thumbnail | = frame 0 (plaque hidden) + "IS THE SALT / IODISED?" + Help badge | `help-30s-english26-thumbnail.png` |
| Loudness | **−15.0 LUFS**, LRA 2.4 LU, **true peak −1.7 dBTP**; SFX only in pauses; nothing under the first word | `qa/loudness.txt` |
| Voice / soundtrack | Established narrator (Meshline): Kokoro-82M af_bella 0.7 + am_puck 0.3, en-us, 0.98, synthesized fresh; established original pad + mallet motif + percussion accents, ducked under the voice; no Hindi. 77 words, 25.1 s of speech, ~0.55 s between sentences | `src/script.json`, `audio/mix30.py` |
| Intelligibility | **I did not listen** (no audio playback available to me). Offline English ASR (Vosk small-en-us-0.15) on the audio decoded from the final MP4 recognises the script; differences: "Uttar" → "order" (place name), "ration" → "rash and" once (the first "ration" is recognised), "too" → "to" | `qa/asr-final-mix.txt`, `qa/asr-voice-track.txt` |
| Story / pacing | Hook 0.10–3.43 s · superhook (UP figure) 3.98–8.04 s · question 8.60–10.45 s · proof 11.00–22.00 s (thyroid; pregnancy and a baby's brain; the food law) · payoff 22.60–25.97 s · CTA 27.10–29.67 s | `src/cues.json`, `build/mix_info.json` |
| Captions | 14 cards from ASR word times, no overlaps; every spoken word in exactly one card. Zone (2026-11-19 brief, kept): ink **x 134–866, y 316–436** → **0 violations** in 28 checked frames (rule x 100–900, y 280–460) | `src/captions.json`, `qa/caption-bounds.json` |
| Picture / transitions | Contact sheet (frame 0 + every second) and every scene cut (−0.3 / 0 / +0.3 s) inspected on the final file. One headline at a time: IS THE SALT IODISED? → UTTAR PRADESH → WHY A PINCH MATTERS → THYROID NEEDS IODINE → IN PREGNANCY → A BABY'S BRAIN → INDIA'S FOOD LAW → COMMON SALT: IODISED → PACKING A RATION KIT? → CHECK FOR "IODISED" → LUCKNOW. Vital elements kept left of x 900 | `qa/contact-sheet.png`, `qa/scene-transitions.png` |
| Icon | Play listing re-downloaded 2026-11-29 before writing QA ("Updated on Sep 15, 2026"): =s512 icon byte-identical to `assets/icon.png` (SHA-256 0646d82d…eebd4); the CTA draws that file. The listing links no App Store page | context 39 |

## Defects found and fixed
- Topic: the brief's proposal (pooled blanket deliveries) repeats delivered logistics episodes (round-02, hindi-03) with the object of english-24 → replaced with an unrelated, verified question (iodised salt in ration kits); reasons in context 39.
- Voice: "92 to under 87 percent" was garbled by the voice/ASR → numbers moved to the chart, narration says "fewer homes … than in the last national survey"; "But is it iodised?" was heard as "i had ized" → "But is the salt iodised?".
- Stills pass: the magnifier hid the word SALT on frame 0 → it now searches the blank mark area; chart values sat on the dashed reference line → inside the bars; the mother's pregnancy was not readable → gentle bump added; the payoff magnifier now sits on the IODISED mark.
- First full render: the survey scene slid in nearly empty at 3.7 s (first bar started at 4.0 s) → baseline + dashed outlines of both bars from the slide-in, first bar starts at the cut; re-rendered and **all QA above repeated on the final file**.

## Remaining limits
- No human listening pass and no real-time viewing (ASR + loudness + frame sheets only).
- NFHS-6 fact-sheet results are provisional (IIPS 2026); the copy read was the India & State fact-sheet compendium (182 pages, suggested citation IIPS 2026) hosted by a news site, not the official portal. NFHS-5 (2019-21) figure 92.2% appears in the same sheet and in the DHS-hosted NFHS-5 compendium. Survey periods differ slightly (UP NFHS-5 fieldwork 2020-21).
- Health statements are general (WHO); no dose, deficiency rate or outcome for any person is claimed; not medical advice. The FSSAI rule covers common (white) salt for direct consumption; rock/black salt is outside it — hence "check the salt says iodised".
- People, packets and the law board are illustrative; no beneficiary is shown or invented.
- A 0.3 s blur-in at 26.6 s overlaps the payoff with the CTA (the established CTA transition).
- Desktop/video-review is not reachable from this cloud session; the MP4 and thumbnail are attached in chat and pushed.
