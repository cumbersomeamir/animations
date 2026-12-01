# 11 — Production format (durable; approved round production-30s-2026-11-02)

Durable context for future Ideaverse production videos. No automation has been created.

## Channel
- Genre (locked): **AI news, tricks and tips**. One useful, sourced tip or explanation per video; no fabricated dated
  "news", no health/legal/income/testimonial/breakthrough claims. App appears only as a subtle signature.
- Art-direction skill (read-only reference): **Riso** —
  https://github.com/cth9191/animate/blob/main/plugins/animate/skills/animate/styles/riso/STYLE.md
  (module `plugins/animate/skills/animate/styles/riso`). Implemented with original code (no kit.js copied/executed).

## Recurring format / scene rules
- 30.000 s, 1080x1920 portrait, 30 fps (900 frames), H.264 High yuv420p, AAC-LC 48 kHz stereo.
- Beats: hook 0–3 s · visible setup 3–8 s · mechanism/story 8–23 s · takeaway 23–29 s · elegant end 29–30 s.
- One continuous printed scene (episode 01: the AI "Prompt Press"); motion on 2s; misregistration jiggle on impacts;
  no talking mascot, no text slides. Illustrative documents are fictional and labelled EXAMPLE.
- Riso grammar (adapted): three spot-ink plates multiply on cream paper (#f2ece3-ish, flat, faint fibres);
  20-level tones screened at 15°/75°/45°; plates off-register (+4,−3)/(−3,+4) with ±0.3 px boil jitter; ~0.6%
  dropouts; fills knock out, lines overprint, white = paper, no black ink; pitches fine 7 / world 10.8 / field 17.5 px.

## Palette (inks)
| ink | RGB | source |
|---|---|---|
| navy (key, registered, 15°) | (44, 62, 102) | Ideaverse icon navy #1B2333 lifted to a printable translucent ink |
| mint (75°) | (108, 218, 126) | icon mint #6CDA7E |
| amber (45°) | (255, 194, 75) | series accent (provisional, context/08) |
| paper | (242, 236, 227) | Riso STYLE paper |
Overprints: navy×mint deep teal, mint×amber lime, all three olive-dark. Plate roles in ep. 01: GOAL=mint,
CONTEXT=navy, OUTPUT=amber.

## Captions / safe areas
- Upper-centre; caption ink inside y 350–470; horizontal margins ≥ 80 px (max line width 920 px, auto-shrinks
  58→46 px); max 2 short lines; split by word groups timed from narration word timestamps.
- Top 0–300 px: no content (paper/field only). Essential visuals in y 520–1500; bottom overlay region (y > 1500)
  holds only non-essential décor (press base, signature nameplate, end registration mark).
- Captions are printed type on the navy key plate (crisp, solid tone 1). Measured per frame by qa/caption-bounds.

## Audio config
- Narration: Kokoro-82M (Apache-2.0) via kokoro-onnx 0.6.1 (MIT); model onnx-community/Kokoro-82M-v1.0-ONNX @
  1939ad2a8e416c0acfeecc08a694d14ef25f2231 (onnx/model.onnx sha256 8fbea51e…a34cb); voice blend
  **af_bella 0.7 + am_puck 0.3**, **speed 0.98**, **lang en-us**; per-sentence synthesis, silence-trimmed,
  soxr-resampled to 48 kHz. (Not cached in this container on 2026-11-02 — downloaded once from Hugging Face.)
- Music: original synthesized, quiet; voice upfront (music ducked ~8 dB, SFX ~4 dB under speech); event-linked SFX.
- Master: two-pass loudnorm to **−15 LUFS**, **TP −1.5 dBTP** (spec −14…−16 LUFS, TP ≤ −1).
- QA: one ASR (faster-whisper base.en) + timing pass on the final MP4.

## Update — batch production-30s-2026-11-02-batch-02 (user feedback, overrides earlier details)
- Keep the approved **Riso navy/mint Prompt Press** as the recurring app identity; restage it per topic (new slots,
  levers, gates, documents). Do not introduce new characters/mascots.
- Each episode needs **visible scene changes that explain the mechanism** (e.g. loupe window → plate swap → lanes →
  gate → output), not a static diagram; purposeful riso transitions (circle window with rough rim, plate slides,
  stamps, registration jolt on impacts).
- Topic-specific sourcing: cite the primary/institutional guidance for that topic (ep. 02: OWASP LLM01:2025 and
  Anthropic prompt-injection material), not generic prompting advice. Fictional, harmless examples only; never show
  a working attack or private data.
- Script length: about **65–80 words**, fitted to ~24 s of speech with ~0.45 s gaps; minimal edits for accuracy/timing.
- Do not repeat a previous topic. Episodes so far: #01 "A useful prompt has three layers" (2026-11-02),
  #02 "The instruction hidden inside an AI webpage" (2026-11-02-batch-02).
- Lesson for later episodes: avoid leaving the central stage empty for more than ~2 s while action happens elsewhere.

## Update — episode 03 (user-approved style reversion + content correction) — CURRENT DEFAULT
- **Default from episode 03: "practical everyday AI, previous production01 riso press restored".**
- Visual: revert to the **production-01 Riso Prompt Press** (videos/ideaverse/production/30s/2026-11-02/): same press,
  warm paper, GOAL/CONTEXT/OUTPUT overprinted plates (may flip to episode-specific labels), strong large readable
  objects, satisfying print/reveal motion. Do NOT use episode-02's hostile stamp / permission lever / security lesson
  or its sparse central scene. Central action large; no tiny labels (≥ 26 px for anything that matters).
- Content: everyday useful AI for ordinary viewers — no jargon, no technical AI concepts, no security lectures.
  Show an immediately usable workflow: **input → exact prompt (printed, readable) → clear result → one practical
  safeguard**. Say "a tool that supports …" rather than implying every app has a feature.
- Sources go in publishing-caption.txt and context, not as technical disclaimers on screen.
- Skill module unchanged: Riso STYLE.md (cth9191/animate …/styles/riso/STYLE.md), art direction only.
- Palette, audio (Kokoro af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; −15 LUFS, TP −1.5), captions (ink y 350–470,
  margins ≥ 80, ≤ 2 lines, top 0–300 clear) unchanged.
- Episodes: #01 three-layer prompt · #02 hidden instruction in a webpage (style not to be reused) ·
  #03 messy voice note → clear to-do list (2026-11-02-episode-03).

## STYLE CORRECTION — feedback round 2026-11-02 (user feedback; SUPERSEDES every style rule above) — CURRENT DEFAULT
- The approved "previous style" is the **15-second educational pilot**
  `videos/ideaverse/education/pilot-01/ideaverse-education-pilot-01.mp4` (source `education/pilot-01/src/`), NOT any
  30-second production episode. **Riso is banned for all future episodes**: no Prompt Press, no printer, no paper,
  no halftone/plates/misregistration, no episode-02 stamp/lever look. Do not reuse `production/30s/*/src/riso.mjs`
  or the #01–#03 scene files. Earlier Riso sections above are historical only.
- A rendering library is not the style. The style is this exact recipe (copy the pilot engine, don't re-imagine it):
  - **Character DOCKET** (`education/pilot-01/src/character/docket.js`, unchanged geometry): white/cream filing-cabinet
    robot (shell #E9EFF2, roughness 0.38), dark square screen face (#0E1424 visor, unlit canvas face with mint
    #6CDA7E glow + scanlines), mint ears/antenna-mic/toe caps/drawer handles/cuffs, slim navy #1B2333 tube limbs,
    navy boots, chest drawers NOTES + SOURCES, PRESS tag. 8 expressions (neutral happy wow skeptic puzzled focus
    determined proud), mouth bar lip-synced to narration RMS, blinks, springy antenna kicks on impacts.
  - **Stage**: dark navy-black newsroom — background/fog #0E1424 (fog 4.5→9), floor #141B2B with faint mint grid
    (rgba(108,218,126,0.10), 64 px cells, 4×4 repeat), back wall #1B2333 at z −2.4 with deep #121826 panels, mint neon
    "NEWSROOM" sign, two steel wall monitors with mint labels. Props are rounded boxes (RoundedBoxGeometry) in
    shell/navy/mint/steel; amber #FFC24B only as the warning/"wrong" accent.
  - **Light**: ACES filmic, exposure 1.05; PMREM env (navy room #2A3550, white ×4 top panel, mint ×2.5 side, white
    ×1.5 front; envIntensity 0.55); hemisphere #9FB4D9/#0E1424 0.55; warm key spot #FFF4E6 38 at (1.8,3.6,2.6) with
    PCF-soft shadows; mint rim directional 1.4 from (−2.5,2.5,−2.5); blue fill point #6C8FD9 3 at (−1.6,1.4,2);
    radial vignette 0→0.35 black.
  - **Camera**: PerspectiveCamera fov 44, eased (inOutCubic) keyframed moves between close/medium/insert setups at
    ~1.1–1.4 m height, 2–3.3 m distance; tiny drift + decaying shake kicks on impacts. Motion is character acting
    and physical prop cause-and-effect (anticipation → action → impact → recovery), hands on props via numeric IK.
  - **Captions**: Space Grotesk 700, white with mint/amber key words, on a dark pill rgba(11,16,32,0.72) with a
    2 px mint stroke rgba(108,218,126,0.35), radius 28, pop-in outBack.
- Reference frames to compare before every render: pilot at 1 s, 6 s, 11 s.

## Format rules — feedback round (supersede conflicting rules above)
- Exactly 30.000 s, 1080x1920, 30 fps, H.264 yuv420p + AAC. Strong opening, distinct scenes that show the mechanism
  while it is narrated, clear takeaway, short natural brand/action CTA in the final 3–4 s.
- Captions in the upper safe region below platform account overlays: **y < 300 clear of meaningful text** (no
  signature/badge there), caption ink within **y 340–520, x 90–990**, max two readable lines, no overlaps.
  Nothing meaningful in the bottom/side UI zones (no bottom labels); crucial diagrams centred.
- Not deliverables: contact/source sheets, a static page with camera bob. Re-render if text is small, obstructed or
  a scene is static.
- Topics: broad, relatable "AI you use daily"; no LLM-prompting tutorials or jargon. Research claims in reliable
  original sources; record them in the episode doc and publishing copy; qualifications brief and inside the
  relevant sentence; no filler, empty motivation, long disclaimers, invented app capabilities, guarantees,
  statistics, income or testimonials. Never imply Ideaverse performs the everyday function being explained.
- Voice: cached Kokoro af_bella 0.7 + am_puck 0.3, en-us, speed 0.98. Music subtle, voice clear, no repetitive
  ticking/looping figures; event-linked SFX only. Master −15 LUFS, TP −1.5.
- No paid APIs, no Blender. Preserve previous MP4s.
- Episodes in this style: feedback-01 "AI you use daily — how spam filters learn to sort email"
  (production/30s/2026-11-02-feedback-round/, see context/15).

## Round 2026-11-03 (round-02) — requested corrections only (everything above in "STYLE CORRECTION" stays as is)
- CTA changed, spoken and visible: **"Download the Ideaverse app."** (replaces "Explore more everyday AI with Ideaverse"),
  in the final 3–4 s, caption with the app icon chip.
- App icon replaced with the current official Google Play icon (fetched 2026-11-03; provenance + old hash in
  context/03-assets.json). Only the icon file changed; palette, renderer, DOCKET, caption treatment, voice, pacing kept.
- Script length for this round: natural 65–75 words. Accepted renderer for reuse: production/30s/2026-11-02-feedback-round/src
  (copied, props/choreography changed per episode).
- Episodes in this style: feedback-01 spam filters (2026-11-02-feedback-round) · round02-01 phone reads text from a photo
  (2026-11-03-round-02, see context/16).

## Round 2026-11-03 hindi-03 — requested corrections only (style recipe above unchanged)
- **Language: all narration and captions in natural Hindi (Devanagari)** for this batch (latest user correction).
  Voice: Kokoro-82M's own Hindi-trained voices (Apache-2.0), blend **hm_omega 0.7 + hf_alpha 0.3**, lang `hi`
  (espeak-ng Hindi phonemes), speed 1.07 — NOT the English af_bella/am_puck voice. Narration text fully Devanagari
  (Latin words make the phonemizer speak a language-switch tag). Piper hi_IN voices rejected: pratham/priyamvada
  CC BY-NC-SA 4.0 (non-commercial), rohan IIT-M IndicTTS licence. Verification: faster-whisper `medium` (hi) ASR on
  every clip and on the final MP4 (spelling-normalised CER) + phoneme review; no celebrity voice, no paid API.
- Captions: same pill/band/style; font stack "Space Grotesk", "Noto Sans Devanagari" (@fontsource 5.3.0, OFL) so
  Devanagari renders with real glyphs. CTA spoken + visible: "आइडियावर्स ऐप डाउनलोड कीजिए" with the icon chip.
- Icon: re-fetched from Google Play on 2026-11-03 — unchanged, no replacement (03-assets.json "checks").
- Episode: hindi03-01 "remove a background distraction from a photo" (2026-11-03-hindi-03, see context/17).

## Experimental MEME format (2026-11-03 meme-01) — reusable recipe, separate from the channel's lesson format
Use only when a meme episode is requested; the established lesson style above stays the default.
- Performer/stage unchanged: DOCKET + newsroom, accepted renderer (copied src from hindi-03), Ideaverse palette + icon.
- Structure (30 s): readable Hindi hook in 0–2 s → punchline at ~4 s with **freeze-frame** → escalation in 3 quick
  beats (each one prop + one short caption) → second freeze-frame on DOCKET's **deadpan** (half-lidded eyes, no blink)
  → payoff/confession → useful visual fix → result + "check it" → spoken + visible CTA (last ~6 s).
- Freeze-frame: picture time holds while voice continues; zoom punch 1.18–1.3× toward a focal point (DOCKET's face
  projected from 3D), slight rotation, saturation 0.55 / contrast 1.12, 0.12 s white flash, micro-shake, synthesized
  boom + sting (no samples).
- Meme captions: Noto Sans Devanagari / Space Grotesk 800, white with mint/amber keywords, thick black outline
  (stroke = 0.2 × size), no pill; outBack pop; single lines centred in the band; still y 344–520, x 90–990, ≤ 2 lines.
- Reaction vocabulary: double take (head snaps camera → prop → camera in 0.4 s), clipboard knocked from DOCKET's hand,
  deadpan stare to camera. Original only — no celebrity likeness/voice, no stock or copyrighted reaction clips.
- Mute test: every beat must read from captions + props alone.

## Round 2026-11-04 hindi-04 — channel style confirmed (no new corrections)
- Lessons use the accepted DOCKET 15 s-pilot newsroom style via the feedback-round renderer (hindi-03 src as the latest
  Hindi base). The meme episode (2026-11-03-meme-01) is a separate experiment; its freeze-frames/outlined captions are NOT
  the default. Three.js is only the engine; the style is the recipe in "STYLE CORRECTION" above.
- Hindi voice unchanged (Kokoro hm_omega 0.7 + hf_alpha 0.3, lang hi); speed 1.1 for this 62-word script.
- Episode: hindi04-01 care-label symbols (2026-11-04-hindi-04, see context/19).

## Batch 2026-11-05-feedback-05 — approved improvements (style unchanged)
- Style: accepted DOCKET 15 s-pilot lesson style via the feedback-round renderer (hindi-04 src as base); meme renderer not used.
  Three.js = engine only. "Meshline/Recall voice character" for this app = the Kokoro 0.7/0.3 blend; for Hindi the
  established Hindi-capable equivalent is used (hm_omega 0.7 + hf_alpha 0.3, lang hi) — never the English voice for Hindi.
- Sheet-driven tweaks: immediate visual hook in 0–2 s (moving scene + readable Hindi caption from 0.15 s), one concrete
  demonstration, short truthful CTA in the last ~4 s ("आइडियावर्स ऐप डाउनलोड कीजिए", "Download the Ideaverse app"), publishing caption matches the final
  transcript exactly with the Ideaverse identity only.
- Performance snapshot supplied by the user (71/72 reels with displayed plays; observed plays 302,810,711; likes 1,734,131;
  median 1.7 M): recorded as context only — unequal post ages, no causal inference; treated as a controlled topic/opening test.

## Batch 2026-11-06-english-06 — language override: ENGLISH (style unchanged)
- English narration + English captions for this batch. Voice = the approved Meshline/Recall character: Kokoro-82M
  af_bella 0.7 + am_puck 0.3, lang en-us, speed 0.98 (cached; make_voice.py from the feedback round). No Hindi audio reused.
- Captions: Space Grotesk 700 in the accepted pill, y 344–520 (same overlay code as the Hindi rounds; font stack falls
  back to Noto only for Devanagari). English ASR QA: faster-whisper base.en, numbers compared as words.
- Style: accepted DOCKET 15 s-pilot lesson style via the latest renderer (feedback-05 src as base). Meme renderer not used.
- Topic rule applied: the suggested care-label subject already existed (hindi04-01), so a fresh everyday-AI topic was
  chosen (phone live captions); see context/21.

## Batch 2026-11-06-english-07 — English (style unchanged)
- Same as english-06: approved English Kokoro voice (af_bella 0.7 + am_puck 0.3, en-us, 0.98), English captions in the
  accepted pill, latest DOCKET lesson renderer (english-06 src as base). Added @fontsource/caveat 5.3.0 (OFL) only for the
  fictional handwritten note prop — captions stay Space Grotesk. Episode: english07-01 (context/22).

## Batch 2026-11-07-english-08 — English (style unchanged)
- Same voice/captions/renderer as english-07 (english-07 src as base). Suggested object-removal topic repeated hindi03-01,
  so a fresh everyday-AI-mystery subject was used: portrait-mode background blur (context/23).
- New canvas technique inside the same style: the fictional photo is built from depth layers and blurred per layer with
  canvas `filter: blur()`; renderAt now sets the camera before the stage so billboard labels use the same frame's camera.

## Batches 2026-11-08-english-09 → 2026-11-09-english-11 — English (style unchanged)
- Same voice/captions/renderer (each batch copies the previous src). english-09: photo-library search (context/24).
- Easel card canvas drawn at 2x (setTransform(2,…)) when the camera pushes into a small part of the card.
- Queue order kept: english-09 finished first, then english-10, then english-11 (user: finish earlier jobs in order).

## Approved feedback 2026-11-11 (Published apps, "Satisfied?" column, read 11 Nov 2026) — applies to all FUTURE episodes
Episodes 09–11 were already in production before this note and keep the earlier spec; english-12 onward follow this.
- Channel: educational everyday-AI stories with a surprising mechanism and a useful payoff. Obvious AI-use tips and
  shallow "good to know" topics are REJECTED. Keep the approved 15 s-pilot DOCKET visual style, narrator and motion skill.
  No borrowed visuals/voice/CTA/assets from other apps; no unrelated short-film / camera-roll concept.
- Story ("Theory of Marketing"): thumbnail → hook → optional super hook → build-up + proof → payoff → CTA. Hook = why I
  care; build-up sustains ONE specific real question; proof makes the answer credible; payoff = useful knowledge; CTA =
  relevant next step. Suspense only from a real unanswered question, never false claims. Don't repeat the answer in every
  scene or pad with generic statements.
- Pacing (adapt naturally, total exactly 30 s): 0–3 s striking image + hook; 3–5 s optional escalation; 5–21 s visual
  explanation + proof with scene changes; 21–27 s resolve with a concrete takeaway; 27–30 s CTA.
- CTA exactly: "Download the Ideaverse app." Update the icon from the latest official store listing each episode.
- Thumbnail: a separate attractive vertical image tied to the hook, 2–4 large words.
- Screen: one visual idea at a time, no paragraph cards; on-screen labels large and brief (voice carries the detail).
  Captions readable within x=100..900, y=230..1500, avoiding platform overlays (right-side buttons). Caption, diagram
  labels and explanatory text must not compete at the same moment. Reveal diagrams sequentially; deliberate depth,
  lighting and transitions; no decorative distracting lines; motion must explain the topic.
- Facts: verify from primary/reliable sources before the final script; separate measured facts, estimates and
  illustrative assumptions; sources go in project notes, not on screen. No invented prices, returns, news, app features or
  scientific certainty. No boilerplate warning/disclaimer narration; omit risky procedures rather than lecturing; keep
  essential legal qualifications short and accurate. Unverifiable "fresh news" → pick another verified story.
- Topics: check previous episodes; if the proposed topic was covered, choose a genuinely different one in the same genre.
- Delivery/QA: render the MP4, full-decode, check duration/codecs, inspect transitions/frames, check narration, caption
  sync, clipping and missing assets; attach the MP4 + thumbnail; report limitations honestly (no claimed listening check
  that wasn't done — here: ASR-only). Production source, citations, prompts and QA stay out of the user's video-review folder.
- Proposed next topic (2026-11-11): "Why voice-cloning scams can sound like someone you know" — hook "A familiar voice is
  no longer proof."; ORIGINAL generic voice example (never a real person): short recording → voice characteristics →
  synthesis says new words → familiarity misleads; capabilities/limits without an unsourced "three seconds" claim; payoff:
  confirm unexpected urgent requests through a separate, known contact channel; no procedural fraud instructions;
  thumbnail "THAT VOICE LIED."

## Batch 2026-11-13-english-13 — 2026-11-11 rules retained (no new style changes)
- Latest feedback preserved: approved 15 s DOCKET style; obvious AI-use tips / shallow "good to know" topics rejected; icon
  re-checked from the store listing; CTA exactly "Download the Ideaverse app."; no short-film / camera-roll concept.
- Proposed "erased person → where does the background come from (inpainting)" is the 3rd request for the hindi03-01 subject
  (also swapped in english-08 and english-11) → first replaced by Face ID depth dots, then the user corrected the topic to
  AI hearing aids + overlapping voices (context/28). Topic corrections replace the job; they are not extra videos.
- New technique inside the same style: 3D props with raycast dot clouds and per-shot light dimming; one big label at a time
  pinned to the lower middle of the frame (camera-space), captions in the x 100..900 pill.

## Batch 2026-11-14-english-14 — 2026-11-11 rules retained (no new style changes)
- Proposed topic (robot vacuum: avoids a sock, still eats a cable) is new → used. Model-specific capabilities are taken only
  from manufacturers' own support pages; the episode shows one demonstration per beat (camera boxes, laser points).
- Caption checker (since english-13) fails if caption TEXT leaves x 100..900, not only the pill.

## Batch 2026-11-15-english-15 — 2026-11-11 rules retained + first-frame rule
- First frame: no logo/fade/empty setup; frame 0 = the finished composition (dark room, bright phone photo) + at most 2–5
  truthful curiosity words (IT WAS THIS DARK?), usable as the thumbnail.
- Proposed topic (camera menu translation) repeats round02-01 (photo OCR + menu ES → EN) → replaced by Night Sight
  (burst + alignment + averaging + neural denoise; moving subjects blur). Mechanism attributed to Pixel's documented Night
  Sight only; generic phone UI labelled EXAMPLE; Ideaverse CTA kept separate (lights-up cut).

## Batch 2026-11-15-english-16 (batch16) — rules as english-15
- Proposed topic (hum to search) repeats english11-01 → replaced by smart-speaker wake words (on-device snippet check,
  nothing sent until close enough, measured TV-show misactivations, lower the sensitivity). Wake phrases are shown only
  as text, never spoken in the narration, so the video cannot wake viewers' speakers.

## Batch 2026-11-15-english-17 (batch17) — rules as english-15/16
- Proposed topic (zero shutter lag / frame buffer, best-shot selection) is new → used. The general buffer mechanism
  (documented for Pixel) is kept separate from the AI best-shot feature (Top Shot only). DOCKET's mitten hands hold the
  phone; touches are shown as an on-screen touch dot (clearer than a fingertip at this scale).

## Batch 2026-11-15-english-18 (batch18) — rules as english-15/16/17
- Proposed topic (email phishing detection) repeats feedback-01 (spam filters) → replaced by card-payment fraud scoring
  (combined clues → risk score → the bank's line → false declines → confirm in the bank's own app). The payoff points to
  the bank's app, not to replying to texts (lookalike scam texts exist); no scam procedure is shown.
- Renderer lesson (english-18): in headless Chromium a canvas redraw consisting only of one full-canvas opaque fill can be
  dropped (the old picture stays). Cards that return to a blank state paint the background as two partial fills.

## Batch 2026-11-17-english-19 (batch19) — rules as before
- Proposed topic (object removal) repeats hindi03-01 for the fourth time → replaced by Samsung Galaxy moon photos (scene
  recognition + multi-frame + deep-learning detail; documented picture-vs-real confusion; Scene Optimizer off).


## Batch 2026-11-17-english-20 (batch20) — rules as before + latest LIVE feedback
- Feedback (LIVE, Satisfied? = Yes): CTA "Download the Ideaverse app." (kept), icon re-checked against the live Play listing
  each episode (unchanged), and no "obvious how to use AI" or "good to know but nothing special" topics → each episode needs a
  non-obvious mechanism plus a surprising, checkable consequence and a concrete decision.
- Proposed topic (handwritten shopping list from a photo) repeats english07-01 → replaced by Face ID's look-alike caveat
  (published 1-in-a-million odds do not hold for twins/siblings/kids under 13; worse with mask mode; passcode or mask off).
- QA lesson: a caption must start before the ASR start of its first word, not on it (boundary 10.08 s, not 10.15 s).

## Batch 2026-11-18-english-21 (batch21) — rules as before
- Proposed topic (an AI voice clone can copy a loved one but not prove who is calling) repeats english12-01 → replaced by
  invisible AI watermarks (SynthID): hidden in the pixels, found by a jointly trained model after edits, checked by Gemini;
  the trap — no mark only rules out Google's AI — and the payoff: find where the photo first appeared.

## Batch 2026-11-19-english-22 (batch22) — 2026-11-19 brief
- Proposed topic (AI slow motion / frame interpolation, "a frame that never happened") is new → used as briefed (context/37).
- Caption band moved to the brief's upper band: pill y 282–458 (CAP_TOP 282), x 100..900; tools/caption_check.py now checks
  pill y 270..470 and text ink inside x 100..900 / y 280..460; the top-band strip is y 0..270. Keep vital information away from
  the right-side and bottom platform controls (labels stay centred, above y ≈ 1500).

## Batch 2026-11-21-english-23 (batch23) — 2026-11-21 brief
- Read all topic records first (batch22 = AI slow-mo interpolation). Proposed Project Green Light is new (english10-01 was the
  map's jam/ETA prediction — different question, mechanism and setting) → used as briefed (context/38).
- Measured results carry their scope in the narration ("In Boston's pilot, one crossing …") and their source/date on the card
  and in the notes; illustrative values (timings, "+6 s") are never presented as measured.
- Choreography varied inside the same identity: a 3D tiny-city diorama with a deterministic traffic simulation (pure function of
  t via a per-frame record computed at load), three camera heights (high, top-down, street level), phone shots, one card.

## Batch 2026-11-23-english-24 (batch24) — 2026-11-23 brief
- Proposed menu camera translation repeats round02-01 (and was already replaced once in english-15) → replaced with an unrelated
  everyday subject: Optimized Battery Charging (why an iPhone pauses at 80% overnight; Charge Now) — context/39.
- Play listing now shows "Updated on Nov 23, 2026" but the icon image is unchanged (pixel-identical) — keep checking each batch.
- New choreography inside the same identity: a bedside set with a night→dawn time-lapse; cards only for the two abstract ideas.

## Batch 2026-11-27-english-25 (batch25) — 2026-11-27 brief
- Proposed AI object removal ("invents the wall behind a stranger") repeats hindi03-01 for the sixth time → replaced with an
  unrelated everyday subject: Android Theft Detection Lock (context/40). Treat any future object-removal / Magic Eraser proposal
  as covered.
- Free disk is checked before rendering (each 900-frame render ≈ 0.6 GB in build/frames; builds are gitignored).

## Batch 2026-11-29-english-26 (batch26) — 2026-11-29 brief
- Unfinished batch25 was finished and committed separately first (its own brief had asked for delivery; batch26 asked to
  preserve it).
- Proposed fake-citation / DOI-check topic repeats pilot-01's lesson (confident ≠ evidence; check the source) and is an AI-usage
  tip → replaced with autocorrect (touch model + language model; backspace to undo; add to dictionary) — context/41. Treat future
  hallucination / "check the source" proposals as covered.
- tools/asr_check.py now strips accents before comparing (café ↔ cafe).

## Batch 2026-11-30-english-27 (batch27) — 2026-11-30 brief
- Batch26 finished and pushed first (d0bd2be). Proposed voice-note speech enhancement repeats english13-01 (hearing aids: keep
  speech bits, clatter fades, overlapping voices fail) → replaced with Netflix artwork personalization (context/42). Treat future
  noise-removal / speech-enhancement proposals as covered.
- Lesson (twice now): never put a `//` comment inside a one-line JS statement edited by script — it swallows the rest of the
  line; use `/* … */` and run `node --check` after every scripted edit.

## Batch 2026-12-01-english-28 (batch28) — 2026-12-01 brief
- The container was replaced between sessions: gitignored build/ folders (rendered frames) and the scratchpad venv/model were
  gone. Recovery recipe: `npm ci` in src/, python venv with faster-whisper==1.1.1 + kokoro-onnx==0.6.1 (+ requests), Kokoro
  model onnx-community/Kokoro-82M-v1.0-ONNX @ 1939ad2a… (onnx/model.onnx, voices/af_bella.bin, voices/am_puck.bin) — the voice
  reproduces committed narration bit-for-bit. Batch27 was re-rendered from its checkpoint and pushed first.
- Proposed semantic photo search repeats english09-01 → replaced with the Maps blue dot + camera calibration (context/43).
  Treat future photo-search proposals as covered.
- Lesson: when a background job redirects its log, use an absolute path (a relative one resolved from the wrong cwd and the job
  never ran).
