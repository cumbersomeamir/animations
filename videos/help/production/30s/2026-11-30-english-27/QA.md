# QA — `help-30s-english27-01.mp4` (2026-11-30, batch 27) — English narration + captions

All checks on the **final exported MP4**. SHA-256 `66d34848b3dafbff56cbbe02d45b5e51b4565f9049626ae23b41fae0e71af235`, 13.7 MB (13,725,196 bytes). Thumbnail `help-30s-english27-thumbnail.png` (1080×1920 PNG, SHA-256 `bec3acb4995278e219c5d60e5fdccc87e3232a8f49cc7171bfdcbe5909a6a20c`).

| Check | Result | Evidence |
|---|---|---|
| Duplicate / disk check | Before starting: batch 26 complete and on `origin/claude-video/help` (HEAD = origin `df4111d`; MP4 SHA prefix f2dd2241, untouched); no `2026-11-30-english-27` folder locally or on the remote; disk 27 GB free (production folder 1.9 GB incl. this batch; `build/` 52 MB, git-ignored) — no temporary space needed | context 40 |
| Duration / streams | container **30.000000 s**; video h264 **High**, **1080×1920**, **yuv420p**, **30/1**, **900 frames** (counted); audio **AAC-LC 48 kHz stereo**, 30.000000 s | `qa/ffprobe.json` |
| Full decode | full decode to null output, exit 0, **0 error lines**; 900 video frames read | `qa/full-decode.log`, `qa/ffprobe.json` |
| First frame | frame 0 = the hook at full lamp level (no fade, no logo): a home water corner — a window and an open blue water drum whose cut-away shows larvae under the surface, a striped mosquito at the rim; plaque "WHAT'S BREEDING HERE?" (3 words); no caption on frame 0 (first card at 0.07 s); narration from 0.10 s | `qa/frame-000.png` |
| Thumbnail | = frame 0 (plaque hidden) + "WHAT'S BREEDING / HERE?" + Help badge | `help-30s-english27-thumbnail.png` |
| Loudness | **−15.0 LUFS**, LRA 2.4 LU, **true peak −1.6 dBTP**; SFX only in pauses; nothing under the first word | `qa/loudness.txt` |
| Voice / soundtrack | Established narrator (Meshline): Kokoro-82M af_bella 0.7 + am_puck 0.3, en-us, 0.98, synthesized fresh; established original pad + mallet motif + percussion accents, ducked under the voice; no Hindi. 77 words, 24.5 s of speech, ~0.6 s between sentences (0.88 s before the CTA) | `src/script.json`, `audio/mix30.py`, `build/mix_info.json` |
| Intelligibility | **I did not listen** (no audio playback available to me). Offline English ASR (Vosk small-en-us-0.15) on the audio decoded from the final MP4 recognises the script except: "dengue" → "dang" / "dangling" / "dinky" (all three times; the voice's phonemes are dˈɛŋɡi = DENG-ghee, the standard pronunciation — the small ASR model likely lacks the word), "stop it" → "stop at", "programme" → "program" (same sound). The full pass dropped the CTA's first word "To"; an ASR pass on the CTA window cut from the same final audio returns "to donate essentials in lucknow download help" | `qa/asr-final-mix.txt`, `qa/asr-voice-track.txt`, `qa/asr-cta-window.txt` |
| Story / pacing | Hook 0.10–3.41 s · superhook (eggs in stored water; bites by day) 4.00–10.05 s · question 10.65–12.10 s · proof 12.70–21.99 s (cover, empty, scrub weekly; weekly dry day; a tight lid stops fresh eggs) · payoff 22.60–26.22 s · CTA 27.10–29.67 s | `src/cues.json`, `build/mix_info.json` |
| Captions | 15 cards from ASR word times, no overlaps; every spoken word in exactly one card. Zone (2026-11-19 brief, kept): ink **x 177–823, y 316–436** → **0 violations** in 30 checked frames (rule x 100–900, y 280–460) | `src/captions.json`, `qa/caption-bounds.json` |
| Picture / transitions | Contact sheet (frame 0 + every second) and every scene cut (3.7, 8.05, 10.35, 12.4, 16.15, 19.6, 22.3, 26.9 s; −0.3 / 0 / +0.3 s) inspected on the final file; every incoming scene has its anchor (drum, window, figure or week strip) from the slide-in. One headline at a time: WHAT'S BREEDING HERE? → EGGS IN STORED WATER → BITES BY DAY → HOW TO STOP IT? → COVER, EMPTY, SCRUB → EVERY WEEK → WEEKLY DRY DAY → LID STOPS NEW EGGS → DONATING STORAGE? → GIVE TIGHT LIDS → LUCKNOW. Vital elements kept left of x 900 | `qa/contact-sheet.png`, `qa/scene-transitions.png` |
| Icon | Play listing re-downloaded 2026-11-30 before writing QA ("Updated on Sep 15, 2026"): =s512 icon byte-identical to `assets/icon.png` (SHA-256 0646d82d…eebd4); the CTA draws that file. The listing links no App Store page | context 40 |

## Defects found and fixed
- Topic: the brief's proposal (used clothes piling up unsorted; sorting by size, condition and demand) repeats delivered history — record 12 (clothes: need, size, weather), record 22 (english-09, sorting donated shoes) and record 16 (hindi-03, unrequested goods clogging relief) → replaced with an unrelated, verified question in the same genre (stored water and dengue mosquitoes); reasons in context 40.
- Stills pass: the first drum read as a screen/tablet → redrawn as a barrel (bulging sides, hoops, rim ellipse, inset cut-away with water, larvae and eggs).
- The falling lid crossed the week strip → strip appears only just before "week" (lower, at y 930) and the lid drop is shorter.
- Two headlines ran past x 900 → shortened to "WHAT'S BREEDING HERE?" and "DONATING STORAGE?"; thumbnail words match.
- Full-pass ASR missed the CTA's "To": tested the CTA chime at 0.028 and 0 — the full pass still dropped it while a windowed pass found it (a decoder artefact, not a mix problem) → chime restored to the established 0.045; rebuilt `build/mix.wav` is byte-identical (md5 3cf3cc21…) to the one muxed, so the MP4 audio is unchanged.

## Remaining limits
- No human listening pass and no real-time viewing (ASR + loudness + frame sheets only).
- "dengue" is not recognised by the small offline ASR; the synthesized phonemes are correct but unverified by ear.
- The NCVBDC community-participation strategy PDF is dated 2017 (PDF created 13 May 2017) but is still hosted on the official NCVBDC site; WHO fact sheet dated 21 Aug 2025. The narration paraphrases NCVBDC's "Every week dry day should be observed by the community" as "a weekly dry day".
- No case numbers, outbreak, local Lucknow dengue situation or health outcome is claimed; general health information, not medical advice. Insecticides, larvicides, repellents and nets are left out to keep one mechanism.
- "If you donate water storage, give drums with tight lids" is general advice; it does not claim Help collects or delivers drums.
- Mosquito (enlarged), larvae, eggs and people are illustrative; no beneficiary is shown or invented.
- A 0.3 s blur-in at 26.6 s overlaps the payoff with the CTA (the established CTA transition).
- Desktop/video-review is not reachable from this cloud session; the MP4 and thumbnail are attached in chat and pushed.
