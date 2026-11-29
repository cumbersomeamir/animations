# 40 — Production 30s english25-01 (English): "A thief grabs your phone and runs. The screen locks itself. How?"

Batch 2026-11-27-english-25 ("NEXT EPISODE — English batch 25", authorized 27 November; batch24 complete and pushed at 10d2803).
Workspace `production/30s/2026-11-27-english-25/` · deliverables `ideaverse-30s-english25-01.mp4` +
`ideaverse-30s-english25-01-thumbnail.png`. Repo cumbersomeamir/animations · branch claude-video/ideaverse. Free disk checked
first (11 GB free; a render needs ≈0.6 GB). Style: accepted pilot-01 DOCKET identity (colours, DOCKET, caption pill, labels,
voice, music engine, CTA card) with new choreography: a night street. LIVE feedback applied: CTA exactly "Download the Ideaverse
app."; icon re-checked (unchanged); a non-obvious everyday mechanism with a documented limit and a concrete action.

## Topic check (all records read: context/09, 12–39; batch24 actually used Optimized Battery Charging, context/39)
- Proposed: "Why your phone erases a stranger but invents the wall behind them" (AI object removal reconstructing a repeating
  tile pattern; spotting a mismatch).
- Already covered: **hindi03-01** (context/17, Magic Eraser: "AI predicts what would be there … the filled part is only a
  guess"), and the same object-removal proposal was already replaced as a repeat in english-08, -11, -13 and -19. → replaced with
  an unrelated subject, as the brief requires.
- Chosen (same fixed genre: everyday AI with a non-obvious mechanism, a documented limit and a useful action): **Android Theft
  Detection Lock** — how a phone recognises a snatch-and-run from motion and locks itself; may not trigger with steady Wi-Fi or
  Bluetooth; where to turn it on. No earlier record covers phone theft (Face ID english20-01 is about unlocking odds).

## Script (English, 69 words incl. CTA) — placements from ASR word timings
| id | start (s) | beat | line |
|---|---|---|---|
| s1 | 0.20 | hook | A thief grabs your phone and runs. The screen locks itself. How? |
| s2 | 4.45 | mechanism | Android's Theft Detection Lock uses AI and the motion sensors. |
| s3 | 8.75 | mechanism | It recognizes the jolt of a grab, then running, biking or driving away. |
| s4 | 13.65 | result | That pattern locks the screen in a moment. |
| s5 | 15.90 | documented limit | To avoid false alarms, it may not trigger with a steady Wi-Fi or Bluetooth connection. |
| s6 | 21.40 | payoff | Check it's on: Settings, Google, All services, Theft protection. |
| s7 | 27.20 | CTA | Download the Ideaverse app. |
All lines transcribed by base.en and small.en (punctuation aside).

## Facts → sources (accessed 2026-11-27)
| claim | type | source |
|---|---|---|
| Theft Detection Lock uses AI and the motion sensors | documented | Android Help, "Protect your Android device against theft", https://support.google.com/android/answer/15146908 — "To detect if someone unexpectedly takes your device and runs away, Theft Detection Lock uses AI, your device's motion sensors, Wi-Fi, and Bluetooth." |
| it recognizes the jolt of a grab, then running, biking or driving away | documented | Google blog (15 May 2024), "Android's theft protection features keep your device and data safe", https://blog.google/products/android/android-theft-protection/ — "Theft Detection Lock … uses Google AI to sense if someone snatches your phone from your hand and tries to run, bike or drive away. If a common motion associated with theft is detected, your phone screen quickly locks"; Android Help — "if someone grabs the phone out of your hand and they run, bike, or drive away, the Theft Detection Lock may activate." |
| that pattern locks the screen in a moment | documented | Same — "your phone screen quickly locks"; Help — "it automatically locks your device's screen to protect its content." |
| to avoid false alarms, it may not trigger with a steady Wi-Fi or Bluetooth connection | documented | Android Help — "To limit interruptions during regular device use, Theft Detection Lock may not trigger when: Your device has either a stable Wi-Fi connection, Bluetooth connection, or both. There were repeated locks in a short period of time." |
| check it's on: Settings, Google, All services, Theft protection | documented | Android Help — "Open your device's Settings app. Tap Google All services Theft protection. Turn on Theft Detection Lock. If the setting for 'Theft Detection Lock' is grayed out, your device doesn't support this feature." Rollout: "Android 10+ devices through a Google Play services update" (Google blog). |
| Ideaverse | — | Name + current Play icon only. No claim of any Ideaverse security feature. |
Noted, not narrated: it isn't active while the screen is already locked; Offline Device Lock and Remote Lock are separate
features; availability depends on the device ("grayed out" = unsupported); some theft protection features may be on by default.
Illustrative (not measured): the street, the snatch, all sensor traces and their shapes, the home / lock / settings screens
(EXAMPLE; generic, only the documented menu names).

## Storyboard (cues.js)
1. 0–4.35 hook: a gloved hand reaches for DOCKET's phone (frame 0); yanks it; the camera pans with it past the shop fronts; the
   screen locks itself with a flash; IT LOCKS / ITSELF?
2. 4.35–8.6 card: a phone with an AI chip and motion axes that wiggle; Wi-Fi and Bluetooth dim at the sides (AI + MOTION SENSORS).
3. 8.6–13.55 card: a calm trace, then a GRAB spike; RUN / BIKE / DRIVE patterns (THEFT MOTION).
4. 13.55–15.75 chase close-up: the running phone, lamp posts passing; the screen locks (LOCKED).
5. 15.75–21.3 card: steady Wi-Fi and Bluetooth links → a grey lock with "?" (FEWER FALSE ALARMS → MAY NOT TRIGGER).
6. 21.3–26.85 DOCKET's phone: Settings › Google › All services › Theft protection → Theft Detection Lock ON (CHECK IT'S ON).
7. 26.85–30 CTA "Download the / [icon] Ideaverse app."
Thumbnail: the hook scene + "IT LOCKS / ITSELF?".

## QA / status — DELIVERED 2026-11-29
- Output: production/30s/2026-11-27-english-25/ideaverse-30s-english25-01.mp4 · sha256 bf251cb4…393b, plus
  ideaverse-30s-english25-01-thumbnail.png ("IT LOCKS / ITSELF?"). QA.md in that folder.
- 30.000 s, 900 frames, H.264 High yuv420p 1080x1920 30 fps, AAC-LC 48 kHz stereo; full decode clean; −15.0 LUFS / −2.1 dBTP.
- English ASR on the final MP4: all seven lines MATCH, no word outside its caption; caption band SPEC PASS; text-free above the band.
- Frames: 900 in 1208 s (3 workers) + re-renders 13–131, 258–320, 639–727; score re-mixed. Finished at the start of the batch26
  session (the batch26 brief asked to preserve unfinished batch25 work; its own brief had asked for delivery).
- Limitation: ASR-only listening check (no by-ear listen possible here).
