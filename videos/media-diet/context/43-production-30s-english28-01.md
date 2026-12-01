# 43 · English episode 28 (30 s) — "Same Switch 2. One battery's glued in. One isn't." (the screw-in Switch 2 battery)

Output: `videos/media-diet/production/30s/2026-12-01-english-28/media-diet-30s-english28-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english28-01.jpg` = frame 0. Batch 28 (authorised 1 Dec 2026). Start check: remote tip
d51db2b (batch 27 delivered — MP4, thumbnail and docs on the branch; nothing unfinished); no batch-28 folder, commit or checkpoint anywhere.
Session user videos2@tensorblue.com (CLAUDE.md lists info@tensorblue.com; noted, unchanged).

## Brief (verbatim essentials)
"Choose one verified technology announcement from within 72 hours of 1 December if available. Explain a concrete mechanism with a visible
before/after or measurement. Skip recent robot, fusion lift and asteroid subjects. If needed use a clearly dated recent primary source."
"Check actual past topics and use a substantially different verified topic in the same app genre if repeated." Follow the approved visual
format, latest branding and feedback; truthful striking first frame, immediate hook, one tangible visual mechanism, sparse large text,
depth and motion, upper safe-zone English captions, English narration, original music, brief supported CTA. Render, QA and push a real
30.000 s 1080×1920 H.264/yuv420p MP4 with AAC plus first-frame thumbnail and source notes; check disk early; full-decode the final file.
No Blender, paid APIs or social publishing.

## Subject (actual), topic-history check and feedback applied
iFixit's teardown of Nintendo's revised European Switch 2, reported by The Verge on 30 Nov 2026 (inside the window): the launch model's
battery is held on adhesive foam that took "a full suite of pry tools and generous amounts of isopropyl alcohol" to remove (iFixit, 2025);
the revised EU model's battery needs "only a standard Philips screwdriver" and is "no longer secured with adhesives"; the cause is the EU
Battery Regulation's user-removable, user-replaceable rule (applies 18 Feb 2027; Nintendo's own support page confirms user-replaceable
battery revisions in Europe); per iFixit, not planned for Japan or the Americas. Candidates and rejections: SOURCES.md (WashU polymer
20 Nov — outside the window; older DARPA power-beaming and cylinder-sail items). No prior episode covered repairability, adhesives versus
fasteners, a console or a right-to-repair law; no robot, fusion or asteroid content.
Feedback applied ("more powerful, trendy … not hit or miss"): a mass-market device millions own, a same-product before/after that is
instantly readable (pink glue versus four screws), a law as the cause and a regional twist as the payoff.

## Story and pacing (8 shots, cuts on caption boundaries)
frame 0 / thumbnail: two opened generic handhelds on a blue teardown mat — top: battery on pink foam glue; bottom: battery under a screwed
bracket with a screwdriver hovering + hook "SAME SWITCH 2. / ONE BATTERY'S GLUED IN." (2 lines; "One isn't." follows as a normal caption at 2.50 s) + chip "illustration · launch model
(top) vs revised EU model" → 3.54–7.30 s push-in on the revised console; its back cover lifts off at "tore down" ("revised EU model" +
"iFixit teardown · reported 30 Nov 2026") → 7.30–10.12 s low close-up: the launch battery's pink foam pad pulses at "foam glue"
("battery on foam glue") → 10.12–13.72 s a pry card slides under the edge, an alcohol dropper drips, the battery peels up with foam
strands stretching ("pry tools + alcohol" + "iFixit, launch-model teardown (2025)") → 13.72–17.64 s the revised console: no foam; a
Phillips screwdriver backs out four screws, the bracket lifts, the battery lifts out clean ("no glue · standard screwdriver") →
17.64–21.37 s a generic EU Battery Regulation rulebook lands, the 18 FEB 2027 calendar flips up, a battery pops up at "swap"
("user-replaceable by law" + "EU Battery Regulation · applies from 18 Feb 2027") → 21.37–25.92 s a paper globe turns from the Americas
to Europe, a paper house pops up at "home fix", Europe turns green at "Europe only" ("Europe only, for now" + "not planned for Japan or
the Americas (iFixit)") → 25.92–30 s CTA sign.

## Narration = captions (approved English voice) — 79 words, 25.9 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Same Switch 2. One battery's glued in. One isn't. (hook cue from frame 0: "SAME SWITCH 2. / ONE BATTERY'S GLUED IN."; then "One isn't.") |
| V2 | 3.62 | iFixit just tore down Nintendo's new European model. |
| V3 | 7.38 | The launch model's battery sits on foam glue. |
| V4 | 10.20 | Freeing it took pry tools and alcohol to soften the glue. |
| V5 | 13.80 | The new one has no glue. A standard screwdriver gets it out. |
| V6 | 17.72 | Why? New EU rules demand batteries users can swap. |
| V7 | 21.45 | So a worn battery becomes a home fix, in Europe only, for now. |
| V8 | 26.00 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.12) |
ASR map for the Whisper check: "switch too/two" → "switch 2", "i fix it" → "ifixit".

## Operational (disk)
Root disk ~9 MB free (unchanged since batch 24); the disk checkout (62dc6a7) was not fetched into or modified; no cache or earlier output
touched. As for batches 24–27 the episode is produced entirely in RAM (/dev/shm, 16 GB tmpfs): a sparse partial clone at /dev/shm/repo28,
frames, audio, encode (CRF 20), QA and Git push from that clone; Chromium temp files in RAM.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 5bbe571850bf259c00f429c21b73436e3ee75a11453b1dda18493136293e264d (12.4 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −1.8 dBTP; captions ink y 371–488,
x 195–886; labels x 204–877, y 1344–1478; 0 violations; caption↔speech 10/10; Whisper per line 1.0 (full pass 0.987); 14 chunk starts
continuous. Thumbnail = frame 0 as JPEG (SHA-256 2fe6567c…d580), mean abs diff vs encoded frame 0 = 1.97/255.
Fixes: screwdriver hop between screws (frames 420–539 re-rendered); hook reduced to two lines per the caption rule (frames 0–119
re-rendered).
Limits: teardown findings via The Verge's report and iFixit's 2025 teardown; the full procedure may still need opening tools (one
secondary report); illustrative paper models; not yet watched or listened to by a human.
