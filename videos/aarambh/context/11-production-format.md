# 11 — Production format (durable; read before any Aarambh production round)

Status: ACTIVE since 2026-11-02 (user-approved production round `production-30s-2026-11-02`).
This supersedes 08 (tools and livelihoods niche). That lesson and the Pilot 01 output are preserved but no longer the direction.

## Channel genre (locked)
**Famous people: their achievements and life stories.**
- **One person and one verifiable achievement per episode,** told through real public-domain archive objects.
- **Useful lesson, not an ad:** no motivational slogans, invented thoughts or quotes, health, legal or income claims, testimonials, or "breakthrough" hype.

## Style module (exact)
**Archive Light Table:** https://github.com/lemomo-ai/lemo-opuscar/blob/main/styles/archive-lighttable/STYLE.md
- Read as art direction only; no code from that repo is cloned or run.
- Raw read for reference: https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/main/styles/archive-lighttable/STYLE.md

**Adaptations made for Aarambh:**

| STYLE.md | Aarambh adaptation |
|---|---|
| Cool near-white table | Cream/green glowing glass in the icon palette, framed in icon green |
| One signal colour (e.g. orange) | Icon gold `#F1B444` for marks, leaders, the research thread and caption edges |
| Bottom caption strip | Upper-centre caption plate (user rule; see "Caption safe areas" below) |
| 24 fps | 30 fps delivery |
| WebGL lens shaders | Canvas2D re-draw of the world inside a clipped, magnified circle (no pincushion distortion; noted as a simplification) |

**Unchanged from STYLE.md:**
- one world and one camera
- the loupe is the "door"
- loupe landings ease out (about 0.4 s)
- marks attach to objects with an anchor dot and leader
- the table can switch on and off
- light grain, no sepia or halftone
- `FACTS`-style claim table delivered with each film

## Recurring scene rules
1. **One continuous scene:** a single light table, no cuts. Transitions are loupe land/lift, camera glide, push and pull-back.
2. **Real objects only for archive items:** public-domain or CC0 scans at true proportions, with a credit line printed on the table next to each (author, date if known, licence, holder).
3. **Typeset cards are labelled** "TYPESET SUMMARY, NOT AN ARCHIVAL DOCUMENT". They quote the official record's wording in quotation marks. No fake letters, certificates or diplomas.
4. **The beat map:**
   - hook 0–3 s: table flickers on, loupe on the person
   - setup 3–8 s: zones or objects introduced
   - story 8–23 s: loupe moves object to object; ink lines and rays show continuity
   - takeaway 23–29 s: pull back, one gold thread traces the whole path
   - end 29–30 s: table dims
5. **No mascots, 3D presenters or text slides.** The camera, magnifier and illumination tell the story.
6. **Signature:** small gold star plus "Aarambh" bottom-right. No CTA.

## Palette (sampled from assets/icon.png)
- green `#05473A` (frame), deep `#022C24` (plates/loupe), desk `#011E18`
- cream `#FBF7EE` (caption text), paper `#FFFDF6`
- gold `#F1B444` (signal), gold-deep `#C98A22` (ink rays)
- ink `#123B31`

## Type
- Fraunces 800 for names and titles
- Inter 700/800 for captions and labels
- JetBrains Mono Bold for dates, identifiers and credits
- All OFL

## Caption safe areas (1080x1920)
- **Top band:** y 0–300 is kept free of captions and labels. Name tags fade out when the camera moves away.
- **Caption plate:** upper centre, y 336–484, dark plate `rgba(2,34,28,0.86)` with a 3 px gold edge. Text ink is about y 362–470, Inter 800 52 px. At most 2 short lines, plate width ≤ 920 (x margins ≥ 80).
- **Word groups:** captions are split into short groups timed to ASR word timestamps. There are no overlapping handoffs: each caption ends 0.06 s before the next begins.
- **Subjects:** kept between y ≈ 500 and 1500 at reading moments; nothing essential below y ≈ 1550 (platform UI).

## Audio configuration
- **Voice:** Kokoro-82M ONNX v1.0 (official `kokoro-onnx` `model-files-v1.0`: `kokoro-v1.0.onnx` sha256 `7d5df8ec…`, `voices-v1.0.bin` sha256 `bca610b8…`).
  - **Meshline blend:** `0.7·af_bella + 0.3·am_puck`, speed 0.98, lang `en-us`. Synthesised per sentence.
  - Write years as words in the TTS text (e.g. "nineteen oh three"), keep digits in captions.
  - Not Piper, no voice cloning, no imitation of a famous character.
- **Music:** original, quiet felt-piano and glass (procedural, from this app's pilot-01 helpers), ducked about 10 dB under the voice.
- **SFX:** light-table starter clicks and 100 Hz ballast hum, loupe-on-glass clacks at landings, paper sweeps on glides, pen strokes as lines draw, label ticks, glass bells on reveals.
- **Loudness:** two-pass linear loudnorm to −15 LUFS with true peak ≤ −1.5 dBTP.

## Delivery and QA checklist
- **Spec:** 1080x1920, 30 fps, exactly 30.000 s (900 frames), H.264 High yuv420p, AAC 48 kHz stereo.
- **Checks:**
  - ffprobe streams, duration and decoded frame count
  - full FFmpeg decode
  - loudness
  - contact sheets (representative and transitions)
  - caption bounds
  - one ASR and timing pass (faster-whisper tiny.en)
  - fact table against official sources
  - licences for every archive object
- **Output:** `videos/aarambh/production/30s/<date>/aarambh-30s-production-NN.mp4`, plus `publishing-caption.txt`, `README.md` (facts, licences, QA) and source.


## User feedback log (latest overrides earlier rules)
- **2026-11-02, batch-02 brief (applies to all future episodes):** every episode must change across at least FIVE distinct full pages or scenes on the light table, using actual page turns, slide swaps and cuts.
  - No loupe bobbing on a single page. The loupe is optional, used for at most one deliberate landing that tracks along a line.
  - Verify facts against institutional and primary sources (e.g. Science Museum, Bodleian, NobelPrize.org), and qualify contested "first" attributions on screen and in narration.
  - Script length about 65–80 words, fitted naturally into 30 s.

## Scene-change vocabulary (implemented in production/30s/2026-11-02-batch-02/src/render.mjs)
- **Page turn:** a vertical fold sweeps right to left. The flap shows the paper back with faint mirrored show-through and casts a shadow on the next page. About 0.7 s, with a paper swish.
- **Slide swap:** the next glass slide slides in from the right and pushes the current page off to the left. About 0.55 s, with a glass scrape and a clack.
- **Hard cut:** an instant change on a spoken word, with a light-table click and a 0.1 s white flash at ≤ 35%.
- **Index pull-back:** all pages shrink into a 3+2 grid on the table and a gold thread joins them in story order (the takeaway).
- **Page layout:** each page is a cached 900x1000 canvas drawn at 0.94 scale. The camera keeps the page top at screen y ≥ ~530 and the bottom at ≤ ~1510, so captions never cover page content.

## Episode log
- 01 (2026-11-02): Marie Curie, two sciences, two Nobel Prizes. Record: `12-production-30s-01.md`
- 02 (2026-11-02, batch-02): Ada Lovelace, Note G and the first published computer algorithm. Record: `13-production-30s-02.md`


## FEEDBACK ROUND 2026-11-02 — current rules (supersede any conflicting rule above)
**Genre (final):** famous people, achievements and life stories. Each episode teaches **one mechanism or idea** a general viewer can use or retell.

### Exact style recipe: Archive Light Table, Aarambh variant
The style is this recipe; a rendering library is not the style. Canvas2D is only the tool.
1. **Stage:** one cream/green glowing light table seen from above. The frame is icon green `#05473A` on a desk of `#011E18`, with a faint catalogue grid and diffuser grain.
2. **Objects:** paper pages (900x1000, cream `#FFFDF6`, thin green inner border, warm edge glow), drawn at 0.94 scale so their tops sit below the caption plate. Each page has:
   - a mono kicker (gold-deep `#C98A22`, e.g. "UNDER THE MICROSCOPE")
   - a Fraunces title
   - a short mono source footer, ≤ ~40 characters
3. **Content is real or honestly original:** public-domain or permissively licensed scans with on-page credit, OR original illustrations labelled "ILLUSTRATION". Never invented archive scans, letters, certificates or quotes. If no free portrait exists, use a typeset name plate rather than a fake likeness.
4. **At least five distinct pages per episode,** changed by at least three complete page changes from this set:
   - page turn (fold sweeps right to left; the flap shows the paper back)
   - slide swap (the next page pushes the current one off)
   - hard cut on a spoken word (light-table click and a small flash)
   - a CTA card sliding in
5. **The magnifier is used once,** to explain one detail. It is never bobbed over a static sheet.
6. **Objects move to explain the mechanism as it is narrated:** things stick, catch, weave, press, flex and release. No decorative rays and no static page with camera bobbing.
7. **Marks:** gold `#F1B444` leaders and dots, dark label pills (Inter 800, 32 px), and gold-deep rubber-stamp boxes for dates and outcomes (Mono 34/28 px).
8. **Camera:** gentle push (zoom 1.0–1.06) per page, a reset on each change, no wobble.
9. **End:** a brand/action CTA card in the final 3–4 s. Deep-green card, the real app icon (`assets/icon.png`), **"Download Aarambh" / "to support livelihood tools"**, and the official listing line "Fund verified livelihood tools and follow their impact." No source line on the card: sources belong in the repo and the publishing copy. *(Corrected 2026-11-03; see the CTA correction below.)*

### Safe areas (1080x1920)
- **Top band:** y < 300 has no meaningful text.
- **Captions:** upper centre, plate y 350–510, text ink about y 377–492, Inter 800 54 px, at most two lines. Plate width ≤ 900, so x stays within 90–990. Word groups are split by ASR timing, and each caption ends 0.06 s before the next starts.
- **Page content:** crucial diagrams stay within x 140–900 and y 540–1500, away from the side and bottom platform UI.

### Education and CTA rules
- **Structure:**
  - a strong opening, a real moment or observation (0–5 s)
  - the mechanism shown step by step as narrated (5–20 s)
  - a practical takeaway the viewer can reuse (20–25 s)
  - a short natural CTA (final 3–4 s): **"Download Aarambh to support livelihood tools."** (corrected 2026-11-03; the earlier "Follow Aarambh for the ideas behind great inventions" was WRONG)
- **Wording:** no filler, empty motivation or long disclaimers. Put a material qualification briefly inside the relevant sentence (e.g. "With a French weaver, he spent years…").
- **Sources:** use reliable original or institutional sources (e.g. National Inventors Hall of Fame, WIPO, museums, NobelPrize.org), recorded in the episode note and in `publishing-caption.txt`. Keep dates only if verified and needed.
- **Never** invent app capabilities, guarantees, statistics, income claims or testimonials.

### Audio (current)
- **Voice:** the cached Meshline/Recall Kokoro-82M ONNX v1.0, `0.7·af_bella + 0.3·am_puck`, en-us, speed 0.98. Synthesised per sentence and placed with about 0.4 s gaps.
- **Music:** subtle and NON-repetitive. Long pads plus a few sparse, non-periodic notes; no looping arpeggios. Ducked under the voice.
- **SFX:** one per on-screen action (stick, turn, swap, cut, loupe land, catch, weave, stamp, press, rip on pull, strap, ticks, CTA chime).
- **Loudness:** −15 LUFS integrated, true peak ≤ −1.5 dBTP (two-pass linear loudnorm).

### Delivery checks
- **Spec:** 30.000 s, 900 frames, H.264 High yuv420p, AAC LC 48 kHz stereo.
- **Checks:**
  - full FFmpeg decode
  - ffprobe streams and decoded frame count
  - loudness
  - one ASR timing pass, plus an ASR check on the export
  - word-to-event sync table
  - representative and transition contact sheets
  - caption bounds
- **Re-render** if any text is small (< ~26 px on screen for supporting facts), obstructed or overlapping, or a scene is static.

- 03 (2026-11-02, feedback round): George de Mestral, burrs and hook-and-loop fasteners. Record: `14-production-30s-feedback-01.md`


## CTA correction, 2026-11-03 (user sheet feedback; applies to all future episodes)
- **Verified against the live Google Play listing** (https://play.google.com/store/apps/details?id=in.aarambh.app, fetched 2026-11-03):
  - "Fund verified livelihood tools and follow their impact."
  - "Aarambh helps supporters fund verified tools and equipment that can help people start, continue, or grow their livelihoods …"
- **CTA narration and card:** "Download Aarambh to support livelihood tools." The card may add the listing line "Fund verified livelihood tools and follow their impact."
- **Never** describe Aarambh as a biography, learning or education app. Never invent app features or screens.
- Biography episodes stay in the approved format and genre; only the CTA changed.
- Everything else in this file (renderer recipe, captions, voice, pacing, transitions) remains accepted and unchanged.

- 04 (2026-11-03, round-02): Hedy Lamarr & George Antheil, frequency hopping. Record: `15-production-30s-round02-01.md`

## Hindi-language note, 2026-11-03 (user correction; applies when an episode is Hindi)
- **Hindi throughout:** all spoken narration and all captions are natural Hindi in Devanagari. No English narration.
- **Voice:** use a genuinely Hindi-trained local voice. Never feed Hindi to an English-only voice (the af_bella + am_puck blend is English-only).
  - Current choice: Kokoro-82M ONNX v1.0 `hf_alpha`, `lang="hi"`, speed 0.98. It was chosen by Hindi ASR CER (see `16`).
  - Rejected: Piper `hi_IN` pratham and priyamvada (CC BY-NC-SA 4.0) and rohan (IITM IndicTTS licence).
  - No cloning or imitation of any real person's voice; no paid APIs.
- **Fonts:** Noto Sans Devanagari 700/800 and Noto Serif Devanagari 800 (`@fontsource` 5.3.0, OFL). Register each font's **Latin subset as a fallback family** so digits, punctuation and Latin words render without tofu. Captions use Noto Sans Devanagari 800 at 52 px inside the existing caption plate (y 350–510, at most 2 lines).
- **Hindi CTA:** "आरंभ डाउनलोड करें, आजीविका के औज़ारों का साथ दें।" Optional listing line: "सत्यापित आजीविका औज़ारों के लिए योगदान दें और उनका असर देखें।"
- **QA:** add a Hindi ASR pass (faster-whisper small, `language="hi"`) on the export, plus an espeak-ng phoneme check of names, dates and numbers. Spell out years in the TTS text (उन्नीस सौ बासठ) while the caption shows digits.
- Everything else in this file (renderer recipe, pacing, transitions, magnifier once, safe areas, CTA meaning) is unchanged.

- 05 (2026-11-03, hindi-03): Katherine Johnson and the hand-check behind John Glenn's orbital flight (Hindi). Record: `16-production-30s-hindi03-01.md`

## Hindi skill adjustments, 2026-11-04 (from hindi-04; add to the Hindi-language note)
- **TTS text vs caption text:** the caption keeps standard spelling; the TTS text may use the spoken form. Before synthesis, check espeak-ng phonemes for every number, name and key word.
  - "छह" → TTS "छे" (cʰeː; espeak reads छह as cʰʌh, which ASR hears as "च्या").
  - Split hyphenated compounds with a space in the TTS text (ऊपर नीचे, अगल बगल); espeak drops the schwa across a hyphen.
  - Prefer words without ढ़/ड़ when an equal word exists (पढ़ना → पहचानना); espeak renders them as r.h.
- **Pacing:** about 60 Hindi words at speed 1.02 with about 0.5 s gaps gives ~26 s of speech, leaving the CTA sentence (~4.2 s) to start at ~25.5 s.
- **Real primary documents** (scans of a person's own book or patent) make strong archival pages and magnifier targets. Crop the relevant table or figure, and credit it on the print.
- **Wikimedia Commons access when its API returns 429:** read licence metadata through `en.wikipedia.org/w/api.php` (`prop=imageinfo&iiprop=extmetadata`, retry with backoff). Download a standard-width rendition (`…/thumb/…/1280px-<file>`), which is served from cache when the original URL is rate-limited.
- **Glyphs:** "→" is not in the Devanagari or Latin subsets used here, so write "से" instead. Curly quotes ‘ ’ render.

- 06 (2026-11-04, hindi-04): Louis Braille and the six-dot cell, position distinguishes symbols (Hindi). Record: `17-production-30s-hindi04-01.md`

## Feedback-05 notes, 2026-11-05 (Instagram App Performance sheet; user-approved improvements)
- **The fixed genre and the accepted style recipe stay.** A performance snapshot is a controlled topic/opening test, not permission to change the style. Post ages differ and totals do not establish causality. Per CLAUDE.md, the numbers are not stored here.
- **Opening:** an immediate visual hook in the first 1–2 s. The real portrait(s) and name plates are on screen by ~0.8 s, and the first spoken line states the surprising fact.
- **Combining-skills takeaways** name the people in the takeaway line, and the skill cards cite NIHF-style sources.
- **CTA and copy are Aarambh-only.** Never use "Help", "TensorBlue" or any other app or company name in the video, CTA or publishing caption.
- **`publishing-caption.txt` must contain the final transcript sentences verbatim,** plus sources, photo credits and hashtags. It must never contain editing instructions. Check it with a script before committing.
- **Voice:** the Meshline/Recall blend is English-only; for Hindi narration the approved voice remains Kokoro `hf_alpha` (Hindi-language note above).
- **Image licences:** prefer a scan whose repository states the rights. For example, the Internet Archive item `screenland45unse` (Library of Congress) says "not in copyright", and the cover prints the person's name. Commons file-page wikitext gives the licence template (PD-US-not renewed, PD-US-expired).

- 07 (2026-11-05, feedback-05): Hedy Lamarr & George Antheil, frequency hopping (Hindi re-test of 04 with real portraits and a combining-skills takeaway). Record: `18-production-30s-feedback05-01.md`

## English-06 notes, 2026-11-06 (language override: English episodes)
- **English episodes:** English narration and English captions only, never Hindi. Use the approved Meshline/Recall English voice (Kokoro 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98), round-02's English typography (Mono kickers, footers and stamps; Fraunces titles; Inter 800 at 54 px for captions) and tiny.en ASR. Do not reuse Hindi audio.
- **App name in English TTS:** write "Aa-rumbh" in the TTS text (espeak ˈɑːɹˈʌmb); keep "Aarambh" in captions and on the card. ASR still hears "RM"/"RUMB", so the card shows the name.
- **Hook:** ambient motion from frame 0 (snow in a scene panel) plus the portrait by 0.6 s.
- **Mechanism pages:** build them from the patent figure itself (pivot location, swept area) and cite the figure on screen ("patent Fig. 2, area a").
- **Use the right-sized ASR:** if tiny.en garbles a phrase on the full mix but hears it correctly on the isolated segment, cross-check with the small model before changing the audio; record both results.
- **Patent full text:** the USPTO full-image PDF endpoint (`image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/<7-digit number>`) works when Google Patents returns 503.

- 08 (2026-11-06, english-06): Mary Anderson and the windshield wiper (U.S. Patent 743,801). Record: `19-production-30s-english06-01.md`

## English-07 notes, 2026-11-06
- **Inventor-of-an-improvement episodes:**
  - State what already existed first (with a source), then use the patent's own word ("Improvement").
  - Add an on-screen line such as "an improvement, not the first signal".
  - Never write "invented the …" for a category that predates the patent.
- **Show the before-state as the hook.** Motion from frame 0 that demonstrates the problem (here a two-step signal causing a near miss) beats a static title.
- **Photograph licences:** prefer a dated publication made before 1931 (for example a 1916 newspaper photo whose caption names the person) over modern reprints. A local English-Wikipedia file with a "government reprint" PD claim is the weakest option; skip it when a Commons alternative exists.
- **Second ASR model:** when tiny.en mishears a short word ("let" → "lit"), run faster-whisper small (en) once on the export and save it as `qa/asr_small_crosscheck.txt`, rather than re-synthesising.

- 09 (2026-11-06, english-07): Garrett Morgan's all-stop traffic signal improvement (U.S. Patent 1,475,024). Record: `20-production-30s-english07-01.md`

## English-08 notes, 2026-11-07
- **Duplicate topics:** before scripting, grep the episode log (the "- NN (" lines above) and `videos/aarambh` for the suggested subject. Lamarr & Antheil is covered (04 English, 07 Hindi). When a brief repeats a covered subject and says to choose a fresh one, keep its requested lesson and theme with a new person, and record why in the episode note.
- **Real-image sources that work from this container:**
  - Library of Congress `tile.loc.gov/storage-services/service/pnp/<collection>/<folder>/<id>v.jpg` (for example cwpbh.00853) when Commons is rate-limited;
  - USPTO full-image PDFs for patents;
  - Commons thumbnails only at standard widths (250/330/500/960/1280), which may still 429.
- **ASR-friendly phrasing:** test risky phrases ("once a portrait…") with tiny.en and small before final placement; pick the variant both hear correctly.
- **Demonstration pages:** draw the mechanism large enough to fill the page (key, magnet, lever, pen, paper), sync each press to a spoken word, and pair it with a real patent strip on the same page.

- 10 (2026-11-07, english-08): Samuel F. B. Morse, painter turned telegraph inventor (U.S. Patent 1,647); replaces a third Lamarr & Antheil episode. Record: `21-production-30s-english08-01.md`

## English-09 notes, 2026-11-08
- **No licensed portrait:** if no openly licensed photo exists (check Commons, the en.wikipedia page image, Smithsonian Open Access and NIHF), use a typeset name plate (name · role · employer · years). Never draw a face. Use the person's real patent drawing or a museum CC0 object photo as the authentic image instead, and state the blocker in the record and the final report.
- **Anecdote vs record:** spend one sentence on it, not the episode.
  - Attribute the anecdote ("recalled", stamp "HIS OWN ACCOUNT").
  - Show how retellings vary as flipping tags.
  - Stamp the dated primary document ("DOCUMENTED · FILED …").
- **Concrete payoff from the patent's own numbers:** quote a measured comparison (here 2 vs 36 kW·s for an egg) and draw the bars to scale. Speak plain units ("2 units … instead of 36") and keep the exact units on screen.
- **ASR-risky fractions:** "one-eighteenth" was heard as "one-eighth" by both models. Say the two numbers instead and put the fraction on screen.
- **Smithsonian Open Access:** `api.si.edu/openaccess/api/v1.0/search?q=…&api_key=DEMO_KEY` (retry on 429). CC0 media come via `ids.si.edu/ids/deliveryService?id=<idsId>&max=1400`. Quote the record's notes verbatim on screen ("first *microwave* oven designed for home use", not "first oven").
- **Footers and credits:** keep print credits shorter than the print (Mono 18 px ≈ 10.8 px per character). Cite the exact patent columns that hold the quoted numbers.

- 11 (2026-11-08, english-09): Percy Spencer, radar magnetrons and microwave cooking (U.S. Patent 2,495,429). Record: `22-production-30s-english09-01.md`

## English-10 notes, 2026-11-09
- **Repeated suggestions:** briefs can re-suggest covered subjects (Lamarr & Antheil twice; Mary Anderson, episode 08). Grep the "- NN (" log lines first. When it is covered, keep the brief's lesson ("noticing an everyday friction can inspire an invention") and pick a fresh inventor whose patent shows the fix, e.g. Josephine Cochran's dish-washing machine.
- **USPTO "Journeys of Innovation" stories** (`uspto.gov/learning-and-resources/journeys-innovation/historical-stories/…`) are an official secondary source that opens from this container. They are good for the human problem (here chipped heirloom china) and for identifying portraits. Cross-check every mechanism claim in the patent text itself.
- **Reading a scanned patent without OCR:** render the text pages with `pdftoppm -r 150`, split each column into three strips about 1000 px wide, and read the strips. This finds the operating sentences ("During the continuous operation of the lever…") quickly.
- **Commons originals may 429** while standard-width thumbnails (500/250 px) download; take the licence from the file page's raw wikitext (`action=raw`).
- **Demonstration pages:** one explanation pill in a fixed slot, changing text on each spoken step, keeps a busy mechanism readable. Keep diagram labels clear of moving parts (check the lever's full swing).

- 12 (2026-11-09, english-10): Josephine Cochran's 1886 hand-operated dish-washing machine (U.S. Patent 355,139); replaces a second Mary Anderson episode. Record: `23-production-30s-english10-01.md`

## English-11 notes, 2026-11-09
- **Repeated suggestions again:** Garrett Morgan (episode 09) was re-suggested. When replacing a covered subject, keep the brief's lesson and its care about credit. Here a "made it reliable / improved" inventor (Sundback over Judson) mirrors "did not invent all traffic lights".
- **Lessons about transitions:** pick an invention whose key part is the in-between mechanism (a slider, a revolving door, a signal phase). Show the endpoints dimmed and the transition highlighted in the lesson diagram.
- **Name pronunciation:** tiny.en lacks many surnames ("Sundback" → "son back"). Accept a name when small (en) hears it exactly in isolation, and record both results. Avoid compound terms that ASR turns into wrong words ("clasp locker" → "class blocker"); keep such terms on screen only.
- **Commons search API** (`commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6`) still answers when the en.wikipedia API returns 429. Read the licence from `action=raw`, and compare the likeness with the NIHF photo to confirm identity.
- **Counters make "step by step" concrete** (TEETH PARTED 0 → 48 with a soft tick per step). Label the demo "ILLUSTRATION · after patent Fig. N".

- 13 (2026-11-09, english-11): Gideon Sundback, the 1917 separable fastener and its slider (U.S. Patent 1,219,881); replaces a second Garrett Morgan episode. Record: `24-production-30s-english11-01.md`

## "Satisfied?" feedback, 2026-11-11 — CURRENT rules (supersede any conflicting rule above)
**Full approved text:** `25-feedback-2026-11-11-story-rules.md`. Read it before every episode.

Changes to the recipe above:
- **Story:** thumbnail → hook → optional super hook → build-up + proof → payoff → CTA.
  - **Timing:** hook 0–3 s, escalation 3–5 s, proof and scene changes 5–21 s, payoff 21–27 s, CTA 27–30 s.
  - **Suspense:** from a real open question only.
- **Thumbnail:** a separate vertical thumbnail with 2–4 large words, tied to the hook, delivered with the MP4.
- **Screen:** one visual idea at a time; large, brief labels; no paragraph cards or note lines; no source footers on screen (sources go in notes and the publishing caption).
  - Never show a caption, diagram labels and an explanation at the same time.
  - Diagrams reveal sequentially, with depth, lighting and motivated transitions.
  - No decorative grid lines; no static page with a lens moving up and down.
- **Captions:** inside x 100–900, y 230–1500, with the plate centred at x = 500 and ≤ 800 px wide.
- **Feedback addressed:** "too much simultaneous information/text, motion unappealing, weak thumbnail." Keep the genre, the editorial skill and real sourced portraits.
- **QA wording:** say "ASR-checked", never "listened", unless a human listening was actually done.

- 14 (2026-11-11, english-12): Grace Hopper's wire "nanoseconds": why ~30 cm, the pepper picosecond, shorter paths = faster computers (Smithsonian NMAH 1985.3088.01); replaces a third Lamarr & Antheil episode; first episode under `25` (thumbnail delivered). Record: `26-production-30s-english12-01.md`

## English-13 notes, 2026-11-13
- **The 2026-11-13 brief re-proposed a covered subject** (Mary Anderson, episode 08). Keep its structure (three distinct mechanism pages) and its lesson (an invention can come before market demand) with a fresh inventor.
- **USPTO full-image PDFs returned 403 this session.** `patentimages.storage.googleapis.com/pdfs/US<number>.pdf` and `patents.google.com/patent/US<number>/en` (OCR text; the `A` suffix may 503) worked instead. NARA patent drawings on Commons (Record Group 241) are good period images.
- **Names:** test first-name spellings for the TTS ("Elisha" → "Alicia"; "Elysha" is heard as "Elisha"); show the name on screen.
- **Flying debris** (cut ropes, chips) must be clipped to the scene so it never enters the caption or top band.

- 15 (2026-11-13, english-13): Elisha Otis, "cut the cable": the elevator safety brake (U.S. Patent 31,128; NARA drawing); replaces a second Mary Anderson episode. Record: `27-production-30s-english13-01.md`

## English-14 notes, 2026-11-14
- **The brief's topic line may not match its detailed brief** ("a bridge collapse made useful" vs Emily Warren Roebling). Follow the detailed, verifiable brief and never adopt an unsupported framing (no collapse, no "inventor" label).
- **Portraits as artworks:** the Brooklyn Museum's Roebling portraits on Commons are PD-Art. Chartran's Washington Roebling shows the bridge through his window, a real image that carries the story. RPI's 1867 caisson section is a strong "engineering page".
- **Caption width:** at Inter 800 54 px, keep each caption line ≤ ~700 px (about 26 characters), so the plate keeps ≥ 30 px padding inside the 800 px cap.
- **`photo()` sets its own globalAlpha,** so pass fades as its `a` argument, never via a parent `globalAlpha`.

- 16 (2026-11-14, english-14): Emily Warren Roebling and the Brooklyn Bridge: she wrote down and carried the bedridden chief engineer's instructions and learned the engineering (Linda Hall Library; Brooklyn Museum portraits; RPI 1867 caisson drawing). Record: `28-production-30s-english14-01.md`

## First-frame rule, 2026-11-15 (addendum to `25`; supersedes the spotlight-flicker opening)
- Frame 0 is a finished composition: the real portrait, the key object and 2–5 truthful words, already in place.
- No fade-in, no flicker, no logo intro.
- Narration starts at about 0.05 s.
- Frame 0 doubles as the thumbnail.

## English-15 notes, 2026-11-15
- **First frame done right:** draw the scene's first state already complete (no alpha ramps at t = 0), remove the opening flicker, and render the thumbnail from `drawFrame(0)`. Verify with `qa/first_frame.txt`: frame 0 against the thumbnail, mean luminance, and audio onset.
- **Sensitive medical history:** name harms in text only (no graphic imagery). Use the regulator's exact wording for scope ("never marketed in the U.S."), and don't claim sole credit or numbers saved.
- **Real objects make strong first frames:** FDA's history photos on Flickr/Commons are public-domain U.S. government works (here the real 1960 Kevadon bottle).
- **Measure caption lines before the first full render** (≤ 700 px at Inter 800 54 px).

- 17 (2026-11-15, english-15): Frances Oldham Kelsey and thalidomide, "STOPPED AT THE DOOR": she refused approval for lack of reliable evidence despite company pressure; never marketed in the U.S. (FDA; NLM; real Kevadon bottle). First episode under the first-frame addendum. Record: `29-production-30s-english15-01.md`

## English-16 notes, 2026-11-15
- **Data stories need an honest causal line.** When a chart shows a before/after drop, say what was measured, show it (here, her own monthly figures), then say plainly what one chart cannot rule out. Use "strong evidence, not certainty", not a disclaimer card.
- **Real charts as the first frame:** a crop of the real printed diagram beside the real portrait makes a complete, truthful frame 0 ("NOT THE WOUNDS").
- **Redrawn data must be labelled** on screen (one short line, e.g. "redrawn from her 1858 figures") and drawn area-true (radius ∝ sqrt(value)) when the original is area-true.
- **Where sources disagree on a date** (commission arrival March vs around April 1855), narrate only the year.
- **Useful sources:** HistData datasets via Rdatasets CSV; Wellcome Collection books on the Internet Archive (`/download/<id>/page/nN_w900.jpg`; the first pages may be blank); SORT/idescat PDFs.

- 18 (2026-11-15, english-16): Florence Nightingale and the polar-area chart, "NOT THE WOUNDS": blue = preventable disease; after the 1855 Sanitary Commission flushed sewers, disease deaths fell, even the next winter (Jan 1855 2,761 vs Jan 1856 42); strong evidence, not certainty (Friendly & Andrews 2021; 1857 Panmure report; HistData `Nightingale`; real 1858 diagram and Hering portrait). Record: `30-production-30s-english16-01.md`

## English-17 notes, 2026-11-15
- **Topic lines can again disagree with the brief** ("made firefighters harder to burn" vs a strength and bullet-resistance brief). Follow the detailed, verifiable brief; don't add an unsupported framing.
- **Safety-equipment topics:** use the regulator's wording ("no such thing as bulletproof armor"; armour is rated to threat levels). Prefer an actionable takeaway ("ask which threats a vest is rated for") over an absolute ("stops only…"), which can overstate.
- **Group fades:** `label()`, `rod()` and `photo()` set their own globalAlpha, so a parent fade does not reach them. Pass the fade into each call. Make in-scene swaps sequential (out, then in), never overlapping.
- **Patent pages as archival pages:** crop to the column with the title and inventor so it reads on a phone; check the printed name (a related Kwolek patent misprints it "Kwoleck").
- **Names:** test TTS respellings of surnames ("Kwolek" → "Kwo-leck" for KWO-lek).
- **Licences:** CC BY-SA portraits (Science History Institute) need the photographer and institution credited in the publishing caption; CC0 museum objects (Industriemuseum Gent) make good real "object" pages.

- 19 (2026-11-15, english-17): Stephanie Kwolek and Kevlar, "A THREAD THAT SAVED LIVES": a thin, cloudy liquid spun into fibre in 1965; rod-like chains lie side by side like dry spaghetti and share the load; by weight five times stronger than steel; strong isn't bulletproof, so ask which threats a vest is rated for (SHI; NIHF; Lemelson-MIT; U.S. Patent 3,671,542; NIJ). Record: `31-production-30s-english17-01.md`

## English-18 notes, 2026-11-15
- **Myth-check stories:** when a famous story has an oversimplified version (here, "removing the handle ended the outbreak"), use the subject's own data and caveat on screen (Snow's Table 1 and "attacks had so far diminished before the use of the water was stopped"). Don't add a disclaimer card.
- **A real map as a stage:** keep the print unrotated so map points (pump, brewery, workhouse) map exactly to screen positions. Check rings at full resolution. A 'screen'-composited gold glow tints the printed death bars near the pump without altering the scan.
- **Wikimedia downloads:** original-size files now return 429 for scripts; request the standard thumbnail sizes (1280 px, 3840 px) instead.
- **Wellcome Collection scans on the Internet Archive** give clean title pages and full text for exact quotes (`/download/<id>/<id>_djvu.txt`).

- 20 (2026-11-15, english-18): John Snow and the 1854 Broad Street outbreak, "ONE HANDLE. MANY LIVES.": over 500 died in ten days near one pump; many doctors blamed bad air; nearly all the dead lived near the Broad Street pump; brewery workers drinking beer escaped and the workhouse with its own well barely suffered; the handle came off on 8 Sept, but attacks were already falling (his Table 1); lesson: map who got sick, then ask who was spared (Snow 1855; HistData; London Museum). Record: `32-production-30s-english18-01.md`

## English-19 notes, 2026-11-17
- **"Nobody believed" titles:** check which find the doubt belongs to. Here Cuvier's suspicion of a fake was about the 1823 plesiosaur, not the first ichthyosaur, so the narration used what the sources say about the ichthyosaur (locals: a monster; scientists: a crocodile).
- **Credit inside the story:** when two people share a find, show who found what on screen (JOSEPH · skull · 1811; MARY · body · 1812). A struck-through name restored at the lesson makes "credit the finder" visible without a paragraph.
- **Small archival plates** (e.g. 1814 Phil. Trans. engravings, under 900 px) work at the 960 px standard thumbnail size; keep them at or below about 920 px on screen.
- **Frame 0 with a caption above:** keep frame-0 prints below about y 545 so the 0.22 s caption plate (y 330–490) never overlaps them, and leave about 60 px between prints and the big words.

- 21 (2026-11-17, english-19): Mary Anning and her first ichthyosaur, "A MONSTER IN THE CLIFF?": as a girl she dug a five-metre skeleton from a cliff; locals said monster, scientists guessed crocodile; Joseph found the skull, Mary freed the body; named Ichthyosaurus, an extinct sea reptile; her finds inspired Duria Antiquior (1830), the first scene of ancient life drawn from fossils; papers often skipped her name; lesson: credit the finder (NHM; UCMP; Home 1814; De la Beche 1830; her 1823 letter). Record: `33-production-30s-english19-01.md`

## Feedback 2026-11-17 (summary; full text in the `25` addendum)
- Less at once: one moving idea per scene, at most one 2–3-word label.
- More appealing, explanatory motion.
- A bold, high-contrast frame-0 thumbnail with 2–4 huge words.

## English-20 notes, 2026-11-17
- **Chemistry without text:** show the obstacle and the fix as objects that move. Thick oil drips slowly and sits as a painful lump; the molecule's chains split, gain ethyl caps, and the thin droplets spread and fade into tissue. Two single-word labels ("fatty acids", then "ethyl esters") are enough.
- **Small portraits:** the 1915 Ball portrait is only 269x381. Use a 2x Lanczos copy (no added detail) at about 400–420 px, and let a large illustrated hero object carry the thumbnail.
- **Precise underlines on scanned papers:** read word boxes with `pdftotext -bbox` and convert them to fractions of the page crop, rather than guessing from previews.
- **Wording discipline:** say "her supervisor published the work without crediting her" (documented) and name Dean only through the documented term "Dean's derivatives". Avoid "water-soluble" (the esters were thin oils, per Parascandola) and "cure" (a treatment, replaced by sulfones in the 1940s).

- 22 (2026-11-17, english-20): Alice Ball and chaulmoogra oil, "HER METHOD. HIS NAME.": swallowed it caused nausea; injected it hurt and barely absorbed; she turned its fatty acids into ethyl esters, thin oils the body absorbs; she died at 24; her supervisor published the work without crediting her; Hollmann's 1922 paper called it Ball's Method; lesson: a remedy only helps if patients can take it (Parascandola/NLM; Hollmann 1922; University of Hawaiʻi). Record: `34-production-30s-english20-01.md`

## English-21 notes, 2026-11-18
- **Correct a brief's job title before scripting:** Vivien Thomas was a surgical technician, not a surgeon. Say what the person did ("coached the surgeon"), not what the title line claims.
- **Portrait licensing:** when the only portrait has a weak public-domain basis (a Commons "PD-because" tag) or conflicting rights statements, use it only with a clear caveat in the record and in the report, and keep the asset filename explicit (`…-pd-claimed`) so it can be swapped.
- **Before/after physiology as one live diagram:** one circulation diagram that changes (a narrowed artery, then a gold shunt growing, beads turning red, the figure turning pink) explains better than two separate pages, and needs only two single-word labels.
- **ASR can mis-stamp a sentence's first word** (zero-length "Thomas" at 12.76 against a 12.30 placement). Caption starts now fall back to the placed sentence start (+0.1 s) when the two differ by more than 0.25 s. Check each sentence's first caption on stills.
- **Close the loop visually:** bring the frame-0 object back in the payoff, resolved (here the stranded blue bead becomes a red bead inside the heart).

- 23 (2026-11-18, english-21): Vivien Thomas and the blue-baby shunt, "THE HANDS THEY FORGOT": blue babies lacked oxygen because too little blood reached the lungs; a shunt rerouted an artery to the lungs; Thomas perfected it on about 200 dogs and coached the surgeon; classed as a janitor and left out of the 1945 report; lesson: practise where mistakes are safe, then guide the real thing (PBS; ACC; JAMA 2008; J Med Biogr 2017; StatPearls). Portrait licence caveat in the record. Record: `35-production-30s-english21-01.md`

## English-22 notes, 2026-11-19
- **Lamarr & Antheil suggested again:** replaced again (after Morse and Hopper), this time with Elizebeth Friedman, keeping the brief's lesson ("changing a pattern protects a signal") and its frame-0 idea (a real portrait beside one luminous radio dial). Tell the lesson from whichever side the new person stands on; here the codebreaker shows why a repeating pattern leaks.
- **Explain a cipher without text:** letter tiles do the work. The same E becomes the same Q three times, the Q column grows tallest, and its top tile flips to E. Then a rotor steps on each press and E becomes Q, X, M, which all flip back to E when broken. No label is needed beyond "ENIGMA".
- **Push transitions need content on the incoming page:** an element that fades in only after the push ends leaves the push showing an empty page. Start its fade at the push's start (check a still mid-push).
- **Caption plate y 300–460** this episode, per the brief's "approximately y280-460" below the platform account UI (the standard plate was y 330–490). Keep frame-0 elements below about y 560.
- **Kokoro reads "Elizebeth" badly:** use the TTS spelling "Elizabeth" and keep the real spelling in captions. Measure each narration WAV's onset; ASR can stamp a sentence's first word 0.3 s late ("Nazi") or early ("Download").

- 24 (2026-11-19, english-22): Elizebeth Friedman, codebreaker, "SHE READ THEIR SECRETS" (replaces a third Lamarr & Antheil episode, suggested again): smugglers radioed orders in secret code and she read them anyway; their codes swapped each letter the same way every time, so patterns showed; she and an aide cracked over 12,000 messages; Nazi spies used Enigma, which changed the swap every key press, and her team still broke it; lesson: patterns that repeat leak secrets, never reuse a password (Marshall Foundation; PBS; Smithsonian Magazine; National Geographic; Cambridge; Oxford). Record: `36-production-30s-english22-01.md`

## English-23 notes, 2026-11-22
- **Session recovery:** this chat had unpushed work from superseded briefs (an unfinished 30 s campaign attempt and an unfinished 15 s painted-animation test). It was committed locally and rebased onto the remote branch; the remote `05-progress.md` was kept, and the old notes were moved to `videos/aarambh/project/PROGRESS-early-session.md`. A local branch `backup/local-pre-batch23` holds the pre-rebase state. Neither unfinished item is a deliverable.
- **Topic lines that overclaim the science:** "heard a solid core" is not what Lehmann showed. She inferred an inner core with a higher velocity (1936); its solidity came later (Hjortenberg 2009; Dziewonski & Gilbert 1971). Say the inference and the later evidence as two separate sentences.
- **3D without Blender:** a per-pixel orthographic cutaway (`src/earth.mjs`; quarter wedge removed, two lit cut faces, NASA Blue Marble graded to the icon palette) renders at about 0.2–1.2 s per frame. Close-ups compute only the on-screen window (`box`). The core is at the Earth's centre in every view, so a push into the centre never needs re-aiming.
- **Physical rays:** trace them by conserving the ray parameter in a layered sphere and mirror the downgoing half (stepping through the turning point loops forever). Move the ray head by travel time, so it visibly slows in the slow layer. Check the model against the source's numbers (here the PKP caustic at 143.4° vs Lehmann's 143°).
- **One ray per shot must be visible on a phone:** rays that refract into the shadow band only skim the inner core, so the inner-core shot uses a reflected ray (the mechanism Lehmann described for her model), recorded as illustrative.
- **Intelligibility of contractions:** "showed it's solid" and an unstressed "it is solid" were both misheard on the full mix ("it solid", "it as solid"). A stressed "is" via a phoneme override fixed it. Check every short function word on the export with both ASR models.
- **Name phonemes:** Kokoro reads "Inge" as /ɪndʒˈiː/. The override ˈɪŋə lˈeɪmən (ING-uh LAY-mun) is heard by small.en as "Inga Lehman" without a prompt and "Inge Lehmann" with one.

- 25 (2026-11-22, english-23): Inge Lehmann and the inner core, "SHE HEARD THE IMPOSSIBLE": waves arrived where a two-shell Earth said they shouldn't; the core slows waves and bends them away, leaving a quiet band (one PKP ray); yet in 1929 stations there recorded quake waves; in 1936 she proposed an inner core where waves speed up, sending some there (one reflected ray); later evidence showed it is solid; lesson: a measurement that disagrees with a prediction can reveal hidden structure (Lehmann 1987 Eos; Hjortenberg 2009; APS 2023; Dziewonski & Gilbert 1971; Royal Library portrait; NASA Blue Marble). Record: `37-production-30s-english23-01.md`

## English-24 notes, 2026-11-23 (finished 2026-11-25)
- **Real document pages work as scrapbook pages:** a public-domain facsimile page (here the Siku Quanshu print of Ge Hong's recipe, cropped from a Commons djvu via the API's `thumburl`) plus one gold highlighter pass on the relevant column reads as proof without on-screen translation; the narration carries the meaning.
- **Abstract "active ingredient":** gold sparks inside the extract carry the whole mystery (they blink out with heat, brighten when cool, gather into the crystal vial). Record them as a metaphor, not molecules.
- **Medical-history topics:** say "her team" for team work, avoid doses and treatment advice, and leave out details where sources disagree (recipe volume, crystal credit) rather than picking one.
- **Short function words under music:** small.en (no prompt) heard "parasites in mice" as "and mice" on the full mix although the WAV alone was clear. A stressed-"in" override fixed the isolated sentence but made tiny.en worse on the placed track, so it was rejected. Test a phoneme fix on the placed track and the full mix, not only the sentence WAV, and keep the ASR word count stable (caption groups are word-indexed).
- **Resuming an unpushed batch:** compare local and remote heads, confirm the remote lacks the batch, check the narration/cue hashes still reproduce the render, then reuse the verified MP4 rather than re-rendering. Restore `education/pilot-01/audio/__pycache__/*.pyc` (rewritten when its audio helpers are imported) before committing.

- 26 (2026-11-23, english-24): Tu Youyou and the low-temperature clue, "THE CLUE WAS THE TEMPERATURE": an extract against malaria kept failing; it was made with heat; Ge Hong's ancient recipe soaked the herb and wrung out the juice, no boiling; her team extracted it cool, in ether, and in 1971 it cleared parasites in mice; that led to artemisinin and a 2015 Nobel Prize; lesson: when a good idea fails, test the step you assumed was harmless (Miller & Su 2011; Lasker 2011; Nobel 2015 citation; PubChem; Commons portrait by Bengt Nyman; Siku Quanshu facsimile). Record: `38-production-30s-english24-01.md`

## English-25 notes, 2026-11-27
- **Mary Anning suggested again:** her first ichthyosaur (Joseph's skull, Mary's body, the extinct sea reptile, the ringed eye) is covered by episode 21, so this brief's "if the mechanism is covered, choose an unrelated subject" rule applied. Replaced with Henrietta Leavitt (Cepheid period–luminosity). Before scripting, grep the episode log for the suggested person and compare the mechanism and frame-0 idea, not only the name.
- **Reading a real figure on screen:** measure its pixel geometry once (axes, grid, the fitted line's endpoints) and draw annotations in figure pixels mapped to the print's screen rectangle (no print rotation). A lookup arrow on her actual line is stronger proof than a redrawn chart; keep stamps in the plot's empty region.
- **Depth from a tilt:** projecting one floor grid with a pitch parameter (all lines on the horizon at eye level, a map from above) explains "dim or far?" without text. The same parameter moves the stars, so the reveal is one continuous motion.
- **Wikimedia and ADS access:** the Commons API rate-limits (429) bursts; space requests by 3–5 s with backoff. ADS scans returned 500/202 from this container; MacTutor's verbatim excerpts and the Commons figure files covered the primary text.
- **Incoming pages need content during the slide:** start the lesson page's first elements at the slide's start (english-22 note, again).

- 27 (2026-11-27, english-25): Henrietta Leavitt and the blinking-star ruler, "A BLINK MEASURES SPACE" (replaces a second Mary Anning episode, suggested again): how far away is a star? a faint star might be weak, or just far; she studied blinking stars in one distant cloud, all about equally far; there, the brighter ones blinked slower (her real 1912 figure); so a blink gives true brightness, and faintness then gives distance; Hubble later used her rule to show Andromeda is another galaxy; lesson: to see a real pattern, compare like with like (HCO Circular 173 via MacTutor; Library of Congress; Astronomy.com; Commons portrait c. 1898; Isaac Roberts 1899). Record: `39-production-30s-english25-01.md`

## English-26 notes, 2026-11-29
- **John Snow suggested again:** the Broad Street map, the clustered deaths and the pump are episode 20's mechanism. This brief's rule ("choose a substantially different question") was applied with a new person, because a second Snow episode (for example the 1854 water-company comparison) would reuse the same portrait, disease and "who was spared" lesson. Replaced with Röntgen's 1895 X-ray tests.
- **A primary sentence on screen:** a short clipping of the scientist's own printed lines, cropped to the half-lines that matter and scaled until a phone can read it (about 38 px per line), with gold highlighter strokes on exactly the narrated phrases, is strong proof without extra text. Measure highlight boxes on a rendered still; scan-pixel guesses drifted by a word.
- **Real photos as sets:** a real laboratory photograph that dims to dark ("a darkened lab") carries the setting; the illustrated apparatus then glows on top of it.
- **Name and homograph phonemes:** test name variants on a single sentence with small.en and tiny.en before placing narration (for Röntgen, ɹˈʌntɡən is heard as "Röntgen"). Check espeak on homographs such as "lead" (it chose the verb lˈiːd).
- **Homophones in ASR QA:** "wood" and "would" are the same sound (/wʊd/); a mismatch there is the language model, not the audio.
- **Narration length:** an 80-word first draft overran a payoff-by-27 s structure by about 2.5 s. Keep drafts near 75 words and move dates to on-screen stamps.

- 28 (2026-11-29, english-26): Wilhelm Röntgen and the rays that passed through, "INVISIBLE RAYS / VISIBLE BONES" (replaces a second John Snow episode, suggested again): he saw a screen glow in a darkened lab; his tube was wrapped in black card, so what got through? paper, a thousand-page book, even thick wood let it through (his own 1895 sentence on screen); lead blocked it, bones cast shadows; a photo plate caught his wife's hand, bones and her ring (the real 22 Dec 1895 print); he named them X-rays and won the first Nobel Prize in Physics; lesson: when something surprises you, test one change at a time (Röntgen 1895, German original and Wellcome pamphlet; Nobel 1901; Commons portrait, radiograph and lab photograph). Record: `40-production-30s-english26-01.md`

## English-27 notes, 2026-11-30
- **Emily Warren Roebling suggested again:** her Brooklyn Bridge work is episode 16's subject and question, so the brief's rule ("choose a substantially different question in the same genre") was applied with a new person. Replaced with Benjamin Franklin and the lightning rod, an engineering-safety question with his own published instructions as the source.
- **Plates as proof:** old books' fold-out plates often carry the very apparatus a text describes. Check the text for the figure reference before circling it (here "a kind of sentry-box, (as in Fig. 9.)" in the 1751 book, read from the Internet Archive OCR), and crop so the whole figure shows.
- **Don't mix numbers between events:** a height from a proposal (Franklin's "20 or 30 feet") must not label a different rig (Marly's rod, whose height sources give variously). When sources disagree, show no number.
- **No scan, no fake page:** with no licensed scan of the 1753 almanac page, the instructions became a dimensioned diagram with a citation line, rather than an imitation of the page.
- **Blocked archives:** Founders Online returned empty 202 responses and a direct request was refused by the session's classifier; Library of America transcriptions, the Internet Archive OCR and Physics Today quotations covered the primary text. Do not work around a refusal.
- **Weather without recordings:** thunder as band-limited noise (30–180 Hz) with a fast attack and long decay, a high noise sweep for the crack, and filtered noise for rain sit well under the narration after loudnorm.

- 29 (2026-11-30, english-27): Benjamin Franklin and the lightning rod, "GIVE LIGHTNING A PATH" (replaces a second Emily Warren Roebling episode, suggested again): lightning could burn a house down; was lightning a giant electric spark? in 1752 French experimenters tried his test (his real 1751 plate, Fig. 9 the sentry box) and a tall iron rod drew sparks from a storm; he published how (Poor Richard Improved, 1753): a pointed rod above the roof, down into moist ground; lightning follows the metal into the earth, not the house; lesson: when you can't stop a danger, give it a safe path (Franklin 1751 and 1753; Krider, Physics Today 2006; Duplessis portrait). Record: `41-production-30s-english27-01.md`

## English-28 notes, 2026-12-01
- **Percy Spencer suggested again:** episode 11 already covered him, including the candy-bar check against his 1945 patent, so the brief's rule ("use a substantially different verified topic") was applied with a new person: Louis Pasteur's swan-neck flask.
- **Container recycling:** between sessions the scratchpad (venv, Kokoro and Whisper models) and git-ignored `node_modules` can vanish. Rebuild with `kokoro-onnx==0.6.1 faster-whisper==1.2.1 scipy==1.16.3`, the official `model-files-v1.0` files (check sha256 `7d5df8ec…` / `bca610b8…`), and `npm ci` from the batch lockfile. Prove the narrator is unchanged by re-synthesising a known sentence (the CTA) and comparing its md5 with the last batch.
- **Animate on the real object:** tracing a path along a real photograph (here the flask's neck, in image pixels) lets the mechanism play on the genuine artefact in frame 0. Say in the notes that the overlay is an illustration.
- **Popular "still true today" claims:** check museum records before using them. "His flasks are still sterile" came only from a vendor page, and a museum record contradicted the provenance of a similar flask, so it was left out.
- **Verb/adjective homographs:** espeak read "separate" as the adjective; check verbs such as separate, lead and present in the phonemizer output.
- **Hook motion timing:** a portrait light sweep keyed to a name that is spoken after the hard cut never shows. Key hook motion to words spoken before the cut.

- 30 (2026-12-01, english-28): Louis Pasteur and the swan-neck flask, "WHY DID IT STAY CLEAR?" (replaces a second Percy Spencer episode, suggested again): boiled broth still spoiled, many said life arose in it; is it the air, or the dust in it? he boiled broth in a flask with a long, bent neck; air could still get in but dust settled in the bend; the broth stayed clear (the real flask, Wellcome); snap the neck off and in a day or two it spoiled; lesson: to find a real cause, separate the suspects (Pasteur, lecture of 19 May 1861; Wellcome Collection; Nadar portrait). Record: `42-production-30s-english28-01.md`

## English-29 notes, 2026-12-02
- **George de Mestral suggested again** (with a ready-made frame-0 idea): episode 03 covered him, so the brief's rule ("a materially different verified subject … including a fresh truthful thumbnail") applied. Replaced with the Wright brothers' wing warping, with its own thumbnail.
- **Thumbnail art direction workflow:**
  - render two frame-0 candidates from the same code (`--candidates`);
  - grid them at 160 px wide beside the last four episodes;
  - measure subject-region luminance spread;
  - pick the one that reads at feed size and promises the payoff; record the decision in `qa/thumbnail_candidates.txt` (+ `qa/thumbnail_phone_grid.png`);
  - make the hook animate the winner.
- **What reads at 160 px:** a dark silhouette against a bright field beats a mid-tone object on dark green. Thin subjects (a glider seen edge-on) vanish, so show surfaces (a camera from below). Crop portraits to face and collar. One round of revision made both candidates far stronger; the first round should not be the last.
- **Simple 3D without libraries:** project points with roll/yaw/pitch and perspective, build quads, sort by depth (painter's algorithm). A twist about the long axis (box) or a spanwise warp (wings) is one angle per section. Keep warp small at large scales, or the tips turn into spikes.
- **Source wording matters:** the Smithsonian says Wilbur "pressed down on opposite corners", not "twisted the box". The patent gives the lift mechanism verbatim ("the side … presenting the larger angle of incidence will tend to lift").
- **Incoming pages need content during the push** (again): the kite now starts as the push begins.

- 31 (2026-12-02, english-29): the Wright brothers and wing warping, "THE TWIST THAT FLEW" (replaces a second George de Mestral episode, suggested again; thumbnail chosen from two candidates at phone-grid size): a gust can tip a glider, buzzards recover by twisting their wingtips; how can a stiff wing twist? Wilbur pressed an empty box at two corners, the other two moved one up, one down; wings built like that box could warp, the side angled up lifts and levels the machine (their patent); tested on a kite, then gliders at Kitty Hawk (real 1902 photo); lesson: test big ideas on something small (Wilbur to Chanute 1900; Smithsonian; US 821,393). Record: `43-production-30s-english29-01.md`

## English-30 notes, 2026-12-03
- **Stephanie Kwolek suggested again** (with a "cloudy flask" cover idea): episode 19 covered her, including the cloudy liquid. Replaced with William Harvey's one-way vein valves, with its own cover.
- **Primary source first:** Fordham's Willis translation gave every voiced claim verbatim (ch. IX, XIII, XIV, dedication). Note what the source does not claim: Harvey credits Fabricius with first depicting the valves, so the video never says he discovered them.
- **Ring real figures on measured points:** guessed knot positions missed the woodcut's knots; measure them on a full-resolution still before animating rings or a dive.
- **Cover choice:** a specific, truthful action (his own arm test) beat a generic diagram; a warm diagonal subject on deep green read well at 160 px. Avoid repeating the previous cover's device (a bright halo).
- **Loud low thumps and AAC:** a synthesised heartbeat pushed the AAC true peak above −1.5 dBTP. Lower the thump gain and normalise the WAV to −2.0 dBTP.
- **Incoming pages need content during the transition** (third time): the lesson arm now appears as the slide begins.

- 32 (2026-12-03, english-30): William Harvey and the one-way valves, "ONE WAY ONLY" (replaces a second Stephanie Kwolek episode, suggested again; cover chosen from two candidates at phone-grid size): he pressed a vein in a bound arm and one stretch stayed empty; why couldn't blood flow back in? valves inside veins open one way only, toward the heart (his real 1628 figures); in half an hour the heart pumps more blood than the body holds; so the same blood must travel in a circle; lesson: trust what you can test, not just what is written (De Motu Cordis, Willis translation, ch. IX, XIII, XIV and the dedication). Record: `44-production-30s-english30-01.md`

## English-31 notes, 2026-12-04
- **Topic kept:** Janaki Ammal was not in the delivered history, so the brief's subject was used as given.
- **Narrow a broad brief to what the sources prove:** "helped explain sugarcane traits" became one documented chain from her own 1972 paper and the INSA memoir: the 1938 sugarcane × maize cross, its count (40 + 10 + 2), the match with both parents, and "growth was probably restricted by irregular mitosis". Popular claims (high-yielding varieties, "sweetened a nation") were left out because only secondary sources were reachable.
- **Portrait clearance:** check the Commons wikitext, not just the licence field. "E K Janaki Ammal.jpg" is `PD-India` (published 1938); its US status is not settled by that tag, so record the caveat. A historical photo uploaded as "own work" is not cleared.
- **Covers:** a glow on deep green with real depth beat a bright, flat graphic again (sd 60 vs 45 at 160 px). Check the winner against the previous cover's composition too: A was mirrored because its diagonal repeated episode 30.
- **The dive transition must clear the canvas first:** otherwise the previous frame bleeds through its partial alphas (hidden in sequence, visible in out-of-order stills).
- **Reveal results after their causes:** the hybrid cell now appears only after both parents' arrows deliver their halves.

- 33 (2026-12-04, english-31): Janaki Ammal and the sugarcane × maize hybrid, "THE SECRET IN CANE" (topic as briefed; cover chosen from two candidates at phone-grid size): she counted chromosomes inside sugarcane cells; could sugarcane cross with maize? in 1938 she tried and one seedling survived; it held forty cane chromosomes, ten from maize and two extras; the count matched both parents, a true hybrid; later she and colleagues found that uneven cell division likely held back its growth; lesson: to explain the outside, count what's inside (INSA memoir; Janaki Ammal, Jagathesan & Sreenivasan, Heredity 1972). Record: `45-production-30s-english31-01.md`

## English-32 notes, 2026-12-05
- **Same subject, new angle:** Mary Anning was episode 21 (her first ichthyosaur). This brief asked for a materially different verified angle rather than a new subject, so the episode kept her and the ichthyosaur and told the "bezoar stones" in its belly (coprolites, Buckland 1829). Grep the branch for the new angle's key terms before committing to it.
- **A primary source that names the person is the strongest proof shot:** Buckland's own lines ("Miss Anning informs me … within the ribs or near the pelvis of almost every perfect skeleton"; "the skill and industry of Miss Mary Anning") were clipped and highlighted as she is spoken about. Label reported speech as reported ("W. Buckland, 1829, reporting what she told him").
- **Clippings, not page crops:** a multi-line page crop is unreadable on a phone. Cut one printed line per clipping, show it at about 1:1 scale, and measure highlighter extents on a pixel grid of the page.
- **Covers:** one large lit object with a visible flaw (a glowing crack) beat a smaller subject inside a skeleton (sd 61 vs 55 at 160 px). Re-render the candidates after any change to the winner, or the thumbnail-vs-candidate diff will be large.
- **Page turns need the incoming page filled** (fourth time): the read-date clipping now fades in from the start of the turn.
- **Commons image server:** it refused every download this session (curl 56). Internet Archive page images (`/download/<id>/page/n<leaf>.jpg`) and BHL `pageimage/<id>` both worked for period journals.

- 34 (2026-12-05, english-32): Mary Anning and the stones in the ichthyosaur's belly, "WHAT'S INSIDE?" (same subject as episode 21 with a materially different angle, per the brief; cover chosen from two candidates at phone-grid size): she kept finding strange stones inside ichthyosaur skeletons; Lyme collectors called them bezoar stones; she found them in the belly of almost every complete skeleton; broken open they held fish scales and bones, some even bones of smaller ichthyosaurs; in 1829 Buckland named them coprolites, fossil dung, crediting her finds; lesson: where a clue lies can tell you what it is (Buckland, Trans. Geol. Soc. 1829; Geological Society; BHL blog). Record: `46-production-30s-english32-01.md`

## English-33 notes, 2026-12-06
- **Repeat found, topic replaced:** Josephine Cochrane's racks and jets were episode 12 almost exactly, so the brief's replacement rule applied. Margaret Knight's paper-bag machine keeps the genre (inventor, everyday object, her own patent drawings) with a new kind of story: a rival claim settled by records.
- **Look for proof on the original record itself:** her NARA drawing sheet carries the pencil note "Interference declared with Chas. F. Annan, Sep. 13 1870". One real line on the primary record made the conflict visible without any disputed retelling.
- **Leave out disputed colour:** the "a woman couldn't understand it" line (NIHF) is called a myth by ASME, so it was not used. Crop inaccurate headlines off archival photos ("First Woman Granted an American Patent").
- **Patent figures make good motion:** the patent's own successive folds (Figs. 10–12) aligned on the tube play as a flipbook; its finished bag (Fig. 9), coloured as kraft paper under its own lines, made a strong solid cover object.
- **Covers:** one solid, warm object beat an intricate line drawing at 160 px even though the line drawing measured a higher luminance spread. Spread is not clarity: judge by eye on the grid too.
- **Printed text must be clipped at full resolution:** a half-size patent crop was unreadable on a phone; re-cut from the PDF at 100 dpi, single lines at about 1:1, highlights set from measured word boundaries.
- **Commons rate limits:** originals can return 429; the standard thumbnail widths (960, 1280, 1920) worked after a pause.

- 35 (2026-12-06, english-33): Margaret Knight and her paper-bag machine, "HER IDEA. HIS CLAIM." (replaces a second Josephine Cochrane episode, suggested again; cover chosen from two candidates at phone-grid size): a machinist claimed her machine as his own; paper bags then folded like envelopes and couldn't stand up; her machine cut, folded and glued flat bottoms from a paper tube (her 1871 patent's own folds); to prove it was hers she brought drawings, models and witnesses (the 1870 interference note on her drawing); in 1871 she won and the patent was hers; lesson: keep a record of your work, it can prove what's yours (U.S. 116,842; NARA; NIHF; ASME; Lemelson-MIT). Record: `47-production-30s-english33-01.md`

## English-34 notes, 2026-12-09
- **Spencer suggested a third time:** episode 11 covered him (with the candy-bar check), and episode 30 already replaced him once. Replaced with Alexander Fleming, keeping the brief's angle: check a famous "accident" against the person's own record (his 1929 paper; his 1945 Nobel lecture: "a chance observation … I did not neglect the observation").
- **Journal scans:** PubMed Central and Europe PMC sit behind bot checks here (not worked around). The Internet Archive's `sim_<journal>_<yyyy-mm>_<vol>_<iss>` microfilm scans of old journal issues downloaded directly (PDF + `_djvu.txt`); render pages at their native 400 ppi with `pdftoppm -r 400 -gray` and cut single lines from those.
- **NobelPrize.org** lecture PDFs and laureate pages fetched directly; ACS landmark pages are blocked.
- **IWM photos on Commons** (Ministry of Information, pre-1957) are public domain (UK Crown copyright expired); TR-series colour photos make good lesson-page portraits.
- **Hiding parts of a scan reads badly:** flat or tiled covers over Fig. 2's streaks showed seams. Keep the scan as printed and animate a gold multiply highlighter over it instead.
- **Cover:** an original illustration of what the record describes (a lit dish, colonies fading around a mould) beat the real, dark halftone at 160 px; the real photo then lands as proof within 6 s.
- 36 (2026-12-09, english-34): Alexander Fleming and the mould that dissolved his germs, "WHAT KILLED THE GERMS?" (replaces a third Percy Spencer suggestion; cover chosen from two candidates at phone-grid size): something was dissolving the germs on his dish; around a stray mould the colonies had turned see-through (his 1929 Fig. 1); he later called it a chance observation but didn't ignore it (his 1929 paper); he grew the mould in broth, tested its juice on many germs (his Fig. 2) and named it penicillin; in 1940 an Oxford team concentrated it into a medicine; lesson: when something odd happens at work, don't ignore it, test it (Br J Exp Pathol 1929; Nobel Lecture 1945; NobelPrize.org; IWM). Record: `48-production-30s-english34-01.md`

## English-35 notes, 2026-12-11
- **Nightingale's chart suggested again:** episode 18 covered her polar-area chart. Replaced with Charles Booth's street-by-street poverty survey (same genre: a Victorian data picture that changed how people saw a problem), told with his own map, table and title page.
- **Don't compare unlike numbers:** the 1885 socialist claim (up to 25% in "extreme poverty") and Booth's 30.7% "in poverty" measure different things (his lowest two classes were 8.4%). The popular "he found it was even worse" line is flagged dubious on Wikipedia. The episode states his own figure and never sets it against theirs.
- **LSE Booth site:** booth.lse.ac.uk pages and its 12 map sheets (`client-files.humap.site/booth/sheetN.jpg`, 8–10k px) download directly; the map and notebook scans are Public Domain Mark; its portraits of Booth are courtesy of Senate House Library (not used). Sheet 1 (East) prints "NIL" for the yellow class, so take the full key from a western sheet (sheet 7).
- **Internet Archive pages:** `https://archive.org/download/<id>/page/n<N>.jpg` gives a single page image; `fulltext/inside.php` on the item's server finds the page index for a phrase.
- **Wikimedia:** the Commons API stayed at HTTP 429 all session; the Commons file page (HTML) and `thumb.wikimedia.org` 1920 px thumbnails still loaded after a pause.
- **Cover:** a portrait-led cover with a 4-character number ("1 IN 3 / POOR?") beat a busy archival map as the hero at 160 px; keep busy maps as the second element.
- **Camera moves on a page:** zoom the whole page (paper + print) around the focus point, not only the print, or the print spills past the paper edge.
- 37 (2026-12-11, english-35): Charles Booth, "HE DOUBTED. HE COUNTED." (cover "1 IN 3 / POOR?"; replaces a second Florence Nightingale chart episode; cover chosen from two candidates at phone-grid size): a rich shipowner doubted London's poverty claims; he paid for his own survey, street by street (his 1898-9 map, grey, its colours returning); his teams coloured each street, black for the lowest class, yellow for the wealthy (sheet 7 and its printed key); his count, 30.7 per cent in poverty, nearly one in three (his 1891 table and bar chart); he used his data to argue for old-age pensions, made law in 1908 (his 1892 title page); lesson: doubt a number? Don't just argue. Count it yourself (LSE Charles Booth's London; Labour and Life of the People vol. II, 1891; Pauperism … Endowment of Old Age, 1892; Wellcome portrait CC BY 4.0). Record: `49-production-30s-english35-01.md`

## English-36 notes, 2026-12-12
- **Not a repeat:** no delivered episode covers Bíró, the ballpoint or a pen; the briefed topic was kept.
- **Don't over-credit an inventor:** Loud's 1888 U.S. 392,046 already used a rolling ball (for rough surfaces). Say what the person's own patent describes ("a tiny ball, free to turn in the tip"; "will not become dry"), not "he invented the ball point".
- **Patent PDFs:** DPMA hosts GB 498,997 directly; Google Patents pages and `patentimages.storage.googleapis.com` PDFs give U.S. texts and drawings. Render pages with `pdftoppm -r 220` and paper-tone them (ink on cream) for scrapbook prints.
- **Measure highlight boxes from the scan:** column/row ink profiles (numpy on the crop) put the highlighter on the right words; eyeballed boxes landed on the wrong line or word twice in this episode.
- **Name pronunciation:** Kokoro reads "Lahslo Beero" with a phoneme override `bˈɪɹoʊ` → `bˈiːɹˌoʊ`; small.en hears "Laszlo Biro".
- **Cover:** a single lit object on a diagonal ("WHY A / BALL?") beat a line-drawing patent figure as the hero at 160 px; patent line art reads as a pale card at phone size.
- **Camera pushes on pages with a portrait:** anchor the zoom so prints above the focus point don't slide up into the caption band (y 300–460).
- 38 (2026-12-12, english-36): László Bíró and the rotating ball, "WHY A / BALL?" (cover chosen from two candidates at phone-grid size): why does your pen write with a tiny ball? (a lit ballpoint writing); journalist László Bíró saw newspaper ink dry fast, without smudging (his 1938 patent's "Journalist,"; a swipe smears wet pen ink, not print); but it was too thick to flow through a fountain pen (a drop stuck on a nib); his 1938 patent: a tiny ball, free to turn in the tip (GB 498,997, its date and Fig. 2); rolling, it carries thick ink onto the paper (a cut-away); sealed behind the ball, the ink won't dry out ("will not become dry"); lesson: if a better material won't fit, redesign the tool (his 1945 Birome ad, "Seca en el acto") (NIHF; DPMA; GB 498,997; U.S. 2,390,636; c. 1950s portrait PD-AR-Photo). Record: `50-production-30s-english36-01.md`

## English-37 notes, 2026-12-13
- **Not a repeat:** no delivered episode covers Wu, parity, cobalt-60 or symmetry; the briefed topic was kept.
- **Credit the team:** say "Chien-Shiung Wu and colleagues" (Ambler, Hayward, Hoppes, Hudson at NBS); the notebook heading was added by Hudson.
- **Mirror physics in a cover:** spin is an axial vector, so the reflection's spin flips while the electrons' direction does not; draw it that way or not at all.
- **NIST/NBS material:** SP 958 and "The Fall of Parity" pages give U.S. government photos, a sketch and a notebook scan; `pdfimages` pulls the 1-bit notebook image (stored inverted).
- **Canvas helpers that set `globalAlpha` themselves ignore an outer fade:** pass the fade through the helper's own alpha (the nuclei grid overlapped the counters until fixed).
- **Sound tied to drawn events:** export event times from the renderer (`--cues` "hits") so each counter click matches a drawn arrival.
- **Cover:** a lit glass object with a crack ("MIRROR / BROKEN", 2 short words at full size) beat a portrait-plus-shard cover at 160 px.
- 39 (2026-12-13, english-37): Chien-Shiung Wu and the fall of parity, "MIRROR / BROKEN" (cover chosen from two candidates at phone-grid size): does nature care about left and right? (a spinning cobalt-60 nucleus beside a cracked mirror); physicists assumed a mirror world would work the same (two spinning tops either side of a mirror, MIRROR RULE); in 1956 Wu and colleagues tested it (her AIP portrait, the 1957 paper header, the NBS team photo); cobalt-60 chilled near absolute zero (NBS sketch, readout to 0.003 K); nuclei lined up, the rule said equal both ways, instead more electrons went opposite the spin (counters and bars); parity was broken (shatter to Ambler's notebook, "Dec 27. 1956." and "PARITY NOT CONSERVED!"); lesson: test the rules everyone trusts (TRUSTED struck, TESTED stamp); CTA. Record 51.

## English-38 notes, 2026-12-14
- **Garrett Morgan suggested a third time:** episode 09 covered his signal (and episode 13 already replaced one repeat). Replaced with Elijah McCoy's 1872 lubricator (U.S. 129,843), same genre: an overlooked Black inventor's transport improvement, told with NIHF facts, his patent text and a PD portrait.
- **Say "improved", not "invented", when the patent says "Improvement":** lubricators existed; the narration says "His 1872 patent improved the oil cup". Leave out folk etymology NIHF only hedges ("the real McCoy").
- **Quote strips from 1-bit patent scans:** a line crop cuts through neighbouring lines; blank connected ink components that lie wholly in the top rows or start below the last quoted line (scipy `ndimage.label`), and trim the strip to the text width.
- **Draw steam as solid soft puffs:** large blurred radial blobs read as a censor smear at phone size; overlapping solid circles at ~0.6 alpha read as steam.
- **Machines near the caption band:** keep tall subjects (a thumb-screw on top) below y 460; check stills at each scene's start.
- **Cover:** one lit gold machine plus a small portrait ("OIL WHILE / IT RUNS") beat a detailed locomotive close-up, which turned to murk at 160 px; the losing art was reused as the problem shot via a match cut.
- 40 (2026-12-14, english-38): Elijah McCoy's 1872 lubricator, "OIL WHILE / IT RUNS" (replaces a third Garrett Morgan suggestion; cover chosen from two candidates at phone-grid size): why did steam trains keep stopping? (his cup in section, glowing, dripping) → to be oiled (oil-drop match cut to a stopped engine, STOPPED) → trained as an engineer in Scotland (his portrait) → discrimination kept him a fireman, oiling engines (firebox, ENGINEER struck, FIREMAN) → his 1872 patent improved the oil cup (U.S. 129,843, date and "Improvement" highlighted) → steam pushes a piston, the valve lifts, oil flows; no steam, a spring shuts it (cut-away after his drawing + his page-2 sentence) → engines oiled while they ran (running engine, OILED WHILE RUNNING) → lesson: automate the chore that stops the work (MANUAL → AUTO switch) → CTA. Record: `52-production-30s-english38-01.md`

## English-39 notes, 2026-12-15
- **Not a repeat:** no delivered episode covers Telkes, solar heating, Glauber's salt or the Sun House; the briefed topic was kept.
- **Credit a collaboration fairly:** Telkes designed the heating system; Eleanor Raymond was the architect and Amelia Peabody the funder. Name all three in the caption note, and keep the narration to what her system did.
- **Tell a short-lived success honestly:** state the documented run in the narration ("two and a half winters"), and put the failure (salt stratified, containers corroded, judged unsuccessful by 1954) in the caption note. Don't imply lasting success.
- **Name pronunciation:** Kokoro reads "Telkesh" (Hungarian) from the TTS text. small.en writes it as heard. Glauber's needs a phoneme override (ɡlˈɔːbɚz → ɡlˈaʊbɚz).
- **Caption width:** check `--capbounds` padding before the full render. A 31-character line ("plentiful for when it's scarce.") at Inter 800 54 px is 782 px wide; split it into two caption groups instead of a wide plate.
- **Night covers:** cream headline text on white snow loses contrast at 160 px. Darken the ground under the headline (moonlit blue) and keep the lit object as the only bright shape.
- **A metaphor object on the cover:** make it truthful by cutting straight to the real evidence (a match cut from the jar to the container drawn in her patent), and say in the caption note that it is a metaphor.
- 41 (2026-12-15, english-39): Maria Telkes and the Dover Sun House, "SUNSHINE / AT NIGHT?" (cover chosen from two candidates at phone-grid size): how do you heat a house with sunshine at night? (a jar of salt glowing on night snow) → store it in salt (match cut to the container in her 1951 patent "Composition of Matter for the Storage of Heat") → her 1956 portrait, 1948, DOVER, MASSACHUSETTS → sun-ray reveal of the house in section: sunlit collector, air, fans, the drums of Glauber's salt → zoom into the bin, the salt melts, her 1946 patent text ("melting point of 90° F.", "heating of houses") → in-scene sunset, the salt crystallizes, heat flows back into the rooms → snow white-out to the winter front, three badges for two and a half winters → lesson: save what's plentiful for when it's scarce → CTA. Record 53.

## English-40 notes, 2026-12-16
- **Repeat caught:** the brief's Katherine Johnson / John Glenn topic is episode 05 (hindi-03). Replaced with Dorothy Vaughan (West Area Computers → FORTRAN), verified on NASA pages.
- **Film vs record:** NASA's biography says she "became an expert FORTRAN programmer"; it does not say she taught her staff (a film scene). Keep to the record.
- **Archival photos of other people:** a general headline ("COMPUTERS / WERE PEOPLE") keeps a photo of an unnamed computer truthful; say in the caption note who is not shown.
- **Caption width:** "Computers used to be people." is 800 px at Inter 800 54 px; run `--capbounds` before the first full render.
- **Punched cards:** IBM 704 FORTRAN card code (letters zone + digit; `=` 3-8, `.` 12-3-8, `*` 11-4-8) makes a believable card; mark it "ILLUSTRATION".
- 42 (2026-12-16, english-40): Dorothy Vaughan, "COMPUTERS / WERE PEOPLE" (cover chosen from two candidates at phone-grid size): computers used to be people (1952 NASA photo at a Friden) → punched-card wipe to the IBM 704 room → her portrait, 1949, FIRST BLACK SUPERVISOR → the 1944 segregated cafeteria drawing → hand calculation on a desk machine → ABOLISHED 1958, electronic computing → a FORTRAN statement punched into a card → lesson: when a new tool arrives, learn it → CTA. Record 54.

## English-41 notes, 2026-12-18
- **Not a repeat:** no delivered episode covers Ellen Swallow Richards, the 1887–1890 Massachusetts water survey or chlorine testing (nearest: ep20 John Snow, ep18 Nightingale); the briefed topic was kept.
- **Credit leadership as the record does:** MIT News says she "Led" the survey; the 1890 report's preface says she co-directed the chemical work with Thomas M. Drown. Narrate "helped lead" and name Drown in the caption note.
- **Primary-source maps beat later copies:** MIT Dome's copy of the Normal Chlorine map is marked "may be under copyright"; the 1890 report's scan on Internet Archive (PD Mark) has the same map. Measure label boxes (".10", "2.16") on the scan and ring them via the print mapper.
- **Invisible things need marked metaphors:** dissolved salt is invisible; the glass's specks, the sea-salt diagram and the gauge are labelled "ILLUSTRATION" and the caption note says so.
- **ASR homophones:** "know normal" was heard as "no normal"; reword (here "learn what's normal") rather than accept it. small.en hears "Sea salt" as "See salt" (homophone; tiny.en is right).
- **Cover:** one lit everyday object with a contradiction ("SEWAGE IN / CLEAR WATER?") beat a detailed archival map, which turns to grey texture at 160 px; the map became the proof scene.
- 43 (2026-12-18, english-41): Ellen Swallow Richards and the salt map of Massachusetts water, "SEWAGE IN / CLEAR WATER?" (cover chosen from two candidates at phone-grid size): how do you find sewage in clear water? measure its salt (glass, lens, specks) → ripple to her 1912 portrait, 1887 → MASSACHUSETTS → slide to the 1912 water-laboratory plate, 20,000+ samples → tide to the sea-salt diagram → unfold to the 1890 Normal Chlorine map, 2.16 at the coast to .10 in the west → dive to a salt gauge, excess red, SEWAGE → page turn to the 1890 sampling map, FIRST IN THE NATION → lesson: learn what's normal (one drop rises) → CTA. Record `55`.
