# 42 — English-28 30 s #01: Louis Pasteur and the swan-neck flask, "WHY DID IT STAY CLEAR?" (ninth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch:** 2026-12-01-english-28 (the user's brief "NEXT EPISODE — English batch 28, authorized 1 December"; worked on 2026-12-01)
- **Video:** `videos/aarambh/production/30s/2026-12-01-english-28/aarambh-30s-english28-01.mp4`
  - sha256 `8b34717b4526a315701ba424cd7df445db6c1192b68093a87e2aefe3f11efb50`
- **Thumbnail:** `videos/aarambh/production/30s/2026-12-01-english-28/aarambh-30s-english28-01-thumbnail.png` (1080x1920 RGB; it is frame 0)
  - sha256 `4dcecf8552d7adaf558a245afd8c838bfa7b01911b56439c5a13975f4c63ae54`
- **Spec:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo (QA below)
- **Language:** English narration and English captions only; the established Meshline/Recall narrator (Kokoro-82M, 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98) and the established procedural soundtrack recipe.

## The brief (persisted so future iterations can follow it)
- **Topic suggested:** "How Percy Spencer spotted the microwave oven idea." A cleared historical portrait; fact-check the popular candy-bar story against archival evidence; show the documented engineering achievement in moving VOX scrapbook pages.
- **Replacement rule:** "Check actual past topics and use a substantially different verified topic in the same app genre if repeated."
- **Keep:** the approved visual format, latest app branding and feedback.
- **Structure:** a truthful striking first frame, immediate hook, one tangible visual mechanism, sparse large text, depth and motion, upper safe-zone English captions, English narration, licensed or original music, and a brief supported app CTA.
- **Deliverable:** render, QA and push a real 30.000 s 1080x1920 H.264/yuv420p MP4 with AAC plus the first-frame thumbnail and source notes; check disk early; full-decode the final file; output `videos/aarambh/production/30s/2026-12-01-english-28/aarambh-30s-english28-01.mp4` to `claude-video/aarambh`.
- **Constraints:** if a prior render is still active, finish it first; keep each batch separate; no Blender, paid APIs or social publishing.

## Pre-flight (2026-12-01)
- **Repo and branch:** `cumbersomeamir/animations`, branch `claude-video/aarambh`, local = remote at `8dda7b9` (english-27, record 41).
- **No active render** (no `render.mjs` or ffmpeg processes); batch 27's MP4 on the remote matches record 41. No `2026-12-01-english-28` folder existed; it was created after `test ! -e`.
- **Disk:** 60 GB free; no streaming or temporary-space workaround needed.
- **Container recycled since batch 27:** the scratchpad (voice and ASR venv, models) and the git-ignored `node_modules` were gone. Rebuilt and verified:
  - **venv:** `kokoro-onnx==0.6.1`, `faster-whisper==1.2.1`, and `scipy==1.16.3` (pinned in `education/pilot-01/requirements-audio.txt`). numpy resolved to 2.5.5 against the pinned 2.5.4, a patch-level difference.
  - **Kokoro models:** from the official `model-files-v1.0` release; sha256 `7d5df8ec…` and `bca610b8…` match record `11`.
  - **Voice check:** the rebuilt narrator produced the CTA sentence byte-identical to batch 27 (S7 md5 `611764a9…`).
  - **Whisper:** tiny.en and small.en re-downloaded.
  - **`node_modules`:** restored with `npm ci` from the committed lockfile (`@napi-rs/canvas` 1.0.11).
- **Pilot helper:** the pilot-01 helper `.pyc` that the audio build rewrites was restored before commit.

## Topic check and replacement
- **Delivered history:** episode 11 (english-09, record `22`) was "Percy Spencer, radar magnetrons and microwave cooking (U.S. Patent 2,495,429)". It already checked the candy-bar anecdote ("Retellings change the snack; the documented record is his 1945 patent") and showed the real patent. The brief's subject and its fact-check angle were both covered.
- **Replacement:** Louis Pasteur's swan-neck flask. A grep for pasteur, swan-neck and harvey over `videos/aarambh` found nothing, so it is fresh.
- **Same genre, substantially different question:** a real scientist, a real portrait, a real object (the flask he used) and his own words; one mystery answered with one tangible mechanism.
  - Question: "is it the air, or the dust in it?" (Spencer: "why did a magnetron melt a snack, and how did it become an oven?").
  - Mechanism: a bent neck lets air in but holds back the dust that carries life, so heat-treated broth stays clear until dust can reach it.
  - Setting: a flask, a lamp, the inside of a glass neck (no radar or kitchens).
  - Lesson: to find a real cause, separate the suspects. This differs from Franklin's "give it a safe path" (27), Röntgen's "test one change at a time" (26) and Snow's "who was spared" (20).

## First frame (rule)
- **Frame 0 (t = 0):**
  - the real swan-neck flask Pasteur used (Wellcome Collection photograph) with its clear liquid glowing softly and gold dust specks settling in the low bend (animated overlay);
  - his real portrait (Paul Nadar) as a tilted print overlapping the corner;
  - "WHY DID IT" (cream) / "STAY CLEAR?" (gold): 5 words, a question the story answers.
- **No intro:** no logo, flicker, fade from black or fade-in; frame 0 mean luminance 51.5/255.
- **No caption at frame 0:** the first caption appears at 0.22 s.

## Story structure
| beat | time (s) | narration | picture (on-screen text) |
|---|---|---|---|
| hook | 0.05–3.91 | "Boiled broth still spoiled. Many said life simply arose in it." | frame-0 composition; dust keeps drifting into the bend; a light sweep across the portrait |
| question | 4.50–7.61 | "Louis Pasteur asked: is it the air, or the dust in it?" | hard cut with flash (4.44): an open flask of broth; air wisps and gold dust drift toward its mouth; his portrait chip; "AIR?" then "DUST?" |
| proof 1: the flask | 8.20–10.91 | "He boiled broth in a flask with a long, bent neck." | push (7.90–8.15) to a cream page: a flask on a lamp; the broth boils; the neck glows and bends into an S; "bent neck"; stamp "1861 / PARIS" |
| proof 2: the mechanism | 11.50–14.21 | "Air could still get in, but dust settled in the bend." | dive (11.15–11.48) into the glass neck: soft air currents flow all the way through; gold dust drifts in and settles in the low bend; "air", "DUST STOPS HERE" |
| proof 3: clear, then not | 14.90–19.19 | "The broth stayed clear. Snap the neck off, and in a day or two, it spoiled." | page turn (14.55–14.90) to the real flask (Wellcome), dust in its bend, the liquid glowing: "CLEAR", "a flask Pasteur used"; whip (16.19–16.49) to a drawn flask: the neck snaps and falls, dust falls straight in; "DAY 1", "DAY 2"; the broth turns murky: "SPOILED" |
| payoff | 20.60–23.63 | "Lesson: to find a real cause, separate the suspects." | slide (20.25–20.60) to a cream page: AIR and DUST cards pinned together; "?"; a bent divider separates them; DUST ringed "CAUSE", AIR "cleared"; card "separate the suspects" (held to 26.7) |
| CTA | 27.10–29.87 | "Download Aarambh to support livelihood tools." | CTA slide (26.70–27.10): app icon, "Download Aarambh / to support livelihood tools / Fund verified livelihood tools and follow their impact. / Get it on Google Play" |

## Final script (English; 76 words)
1. Boiled broth still spoiled. Many said life simply arose in it.
2. Louis Pasteur asked: is it the air, or the dust in it?
3. He boiled broth in a flask with a long, bent neck.
4. Air could still get in, but dust settled in the bend.
5. The broth stayed clear. Snap the neck off, and in a day or two, it spoiled.
6. Lesson: to find a real cause, separate the suspects.
7. Download Aarambh to support livelihood tools.

- **TTS-only spelling:** "Aa-rumbh".
- **Phoneme override:** "separate the" -> sˈɛpɚɹˌeɪt (espeak read the adjective sˈɛpɹət).

## Sources (accessed 2026-12-01)
- **Primary:** L. Pasteur, "Sur les corpuscules organisés qui existent dans l'atmosphère. Examen de la doctrine des générations spontanées", lecture given to the Société chimique de Paris on 19 May 1861. Full proofread text on French Wikisource (https://fr.wikisource.org/wiki/Sur_les_corpuscules_organis%C3%A9s_qui_existent_dans_l%E2%80%99atmosph%C3%A8re), read in full through the parse API.
  - "Je place dans un ballon une liqueur putrescible, et j'étire ensuite le col en le recourbant et le contournant de diverses manières, puis je fais bouillir le liquide pendant deux à trois minutes. Le liquide reste intact."
  - "Tout se passe à l'entrée. L'air intérieur fait coussin. Les mouvements ne s'y propagent pas, ou avec tant de lenteur que les poussières entraînées ont le temps de tomber et de s'arrêter en route."
  - "Vient-on, au contraire, à donner un trait de lime au col et à le détacher, au bout de un à deux jours les productions commencent à se montrer."
  - "toutes les productions des infusions qui ont été chauffées sont dues exclusivement aux poussières qui sont en suspension dans l'air … Il n'y a quoi que ce soit dans l'air, hormis les particules solides qu'il charrie, qui soit une condition de la vie dans les infusions."
  - Context in the same lecture: Needham and Buffon's support for spontaneous generation; Pouchet's results at the end of 1859; the Académie des sciences prize question.
- **Object:** Wellcome Collection, "Swan-necked flask used by Pasteur in his experiments to disprove the doctrine of spontaneous generation" (M0012521; https://wellcomecollection.org/works/jsp96zrp), CC BY 4.0 via Wikimedia Commons.
- **Portrait:** Wikimedia Commons "Louis Pasteur, foto av Paul Nadar, Crisco edit.jpg" (Paul Nadar, before 1895; public domain).
- **Checked and not used:** the popular claim that his original flasks are "still sterile" today. Only a vendor page and an unsourced article said so, and the Science Museum Group's record for a dated flask says there is no evidence Pasteur used it. The claim is not in the video.

## Claim map (documented, interpretive, illustrative)
- **Documented (his 1861 lecture):**
  - he boiled a spoilable liquid in a flask whose neck he had drawn out and bent;
  - the liquid stayed unaltered;
  - air movements reached the inside so slowly that the dust had time to fall and stop on the way;
  - when the neck was filed and broken off, growths appeared within one to two days;
  - the cause was the dust in the air and nothing else in it.
- **Interpretive:**
  - "Boiled broth still spoiled. Many said life simply arose in it" summarises the spontaneous-generation view he examines (Needham, Pouchet);
  - "broth" stands for his "liqueur putrescible" (a spoilable infusion);
  - "Snap the neck off" stands for "donner un trait de lime au col et à le détacher";
  - "spoiled" stands for "les productions commencent à se montrer" (mould and microbes appearing);
  - "dust settled in the bend" stands for "s'arrêter en route" in the bent neck.
- **Illustrative:**
  - the dust specks over the real photograph and inside the neck are drawn far larger than real particles;
  - the macro neck shape is schematic;
  - "DAY 1 / DAY 2" counters;
  - the murky broth;
  - the "1861 / PARIS" stamp dates the lecture (his experiments ran 1859–1861);
  - the suspect board is a lesson diagram.
- **Deliberately not claimed:**
  - that his flasks remain sterile today;
  - how long the liquid stayed clear (the lecture gives no duration for this method);
  - the 1864 Sorbonne lecture quotation (not read here);
  - any food-safety or sterilisation advice.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- **Real material:** the real flask photograph as a taped print (frame 0 and the "CLEAR" page, credited "Wellcome Collection, CC BY 4.0"); the Nadar portrait as a tilted print and a round chip.
- **Look:** deep-green backgrounds, cream paper pages, gold accents (dust), and a muted red for SPOILED/CAUSE; Fraunces/Inter; grain; "★ Aarambh" bottom-right.
- **One idea per shot.** On-screen words: the 5-word hook, "AIR?", "DUST?", "1861 / PARIS", "bent neck", "air", "DUST STOPS HERE", "CLEAR", "a flask Pasteur used", "DAY 1 / DAY 2", "SPOILED", "AIR", "DUST", "?", "CAUSE", "cleared", "separate the suspects", plus the spoken caption.
- **Depth and meaningful motion:**
  - dust drifting into the real flask's bend;
  - wisps and dust falling toward an open flask;
  - the neck heating and bending;
  - a dive into the glass neck with air currents passing and dust settling;
  - the snapped neck falling;
  - the broth clouding;
  - the suspect cards separating.
- **Transitions:** hard cut + flash, push, dive, page turn, whip, slide, CTA slide.
- **Captions:** Inter 800 54 px, plate centred at x = 500, y 300–460; frame-0 prints start at y ≥ 560.

## QA (final export)
- **ffprobe:** h264 High yuv420p 1080x1920 30/1, 900 frames (900 decoded), 30.000000 s; aac LC 48 kHz 2 ch, 30.000000 s; 7.3 MB.
- **Full decode** (`-xerror`): no errors.
- **Loudness:** −15.0 LUFS integrated, −1.5 dBTP true peak, LRA 3.7.
- **Clipping:** sample peak −1.86 dBFS, flat factor 0; audio md5 `e6066c86facf6bc9377b69e9e6a661c6`.
- **First frame:** equals the thumbnail composition (1.45/255, H.264 only); mean luminance 51.5/255; soft twinkles from 0.05 s; narration placed at 0.05 s (speech onset +0.04 s; first window above −34 dBFS at 0.08 s).
- **Captions** (`qa/caption_bounds.txt`): 14 groups of at most 2 lines; widest line 649 px, so the plate runs x 145–855 and y 300–460; first caption at 0.22 s.
- **Narration onsets** (measured in each WAV): every sentence starts 0.03–0.07 s after its placement. ASR stamps "Air" (S4) late and "Download" early, so those captions fall back to the placed starts.
- **ASR on the export:**
  - tiny.en (`qa/asr_final.txt`), 76 words: matches the script except "it's" (it) and "RM" (Aarambh);
  - small.en, no prompt: matches except "snapped the neck off" (Snap the neck off: the /p/ runs into "the") and "R.U.M.B";
  - small.en with a name prompt: the same "snapped", otherwise exact including "Aarambh".
- **Sync** (`qa/sync.txt`), 24 events, including:
  - the portrait sweep at 1.92 on "Many" (2.22);
  - "AIR?" at 6.31 on "air" (6.46); "DUST?" at 6.87 on "dust" (7.02);
  - the boil at 8.27 on "boiled" (8.42);
  - the 1861 stamp at 9.15 on "flask" (9.30);
  - the bend from 9.63 on "long, bent neck" (9.88–10.56);
  - the airflow at 11.55 (placed S4 11.50);
  - the dust settling from 12.82 on "dust" (13.02);
  - "DUST STOPS HERE" at 13.60 on "bend" (13.90);
  - "CLEAR" at 15.54 on "clear" (15.74);
  - the snap at 16.49 on "Snap" (16.64);
  - DAY 1 at 17.71 on "day" (17.86); DAY 2 at 18.12 on "two" (18.22);
  - SPOILED at 18.57 on "spoiled" (18.72);
  - "?" at 21.54 on "real" (21.74);
  - the divider at 22.25 on "separate" (22.40);
  - the verdict at 23.02 on "suspects" (23.12).
- **Frames:** reviewed on the final export: `qa/contact_representative.jpg` (every 1 s) and `qa/contact_transitions.jpg` (27 frames incl. t = 0 and the ending).
- **Fixes:**
  - **Before the full render:**
    - the cream-page flask's glass neck was nearly invisible, so it gained an ink outline;
    - the neck interior looked like a road with lane markings, so it was restyled as glass with soft glowing air currents.
  - **After the first full render:** the portrait's light sweep was timed to his name at 4.34 s, 0.1 s before the hard cut, so it moved into the hook (1.92 s). The full render, mux and QA above were rerun.

## Remaining limits
- **No listening:** I cannot listen in this container. Narration, sync and clipping were checked with two ASR models, word timestamps, onset measurements and audio statistics; no human listening was done. "Snap the neck off" may be heard as "snapped the neck off".
- **Sources:** the lecture is the 1861 summary of his longer memoir (Annales des sciences naturelles, 1861), which was not opened. The Wellcome object page was cited from its Commons record, not opened directly.
- **Simplifications:**
  - "broth" for his spoilable infusions;
  - one neck shape;
  - oversized dust;
  - day counters for "one to two days".
- **No review folder:** none in this cloud container. The MP4 and thumbnail are attached in chat and pushed only to the app branch.
