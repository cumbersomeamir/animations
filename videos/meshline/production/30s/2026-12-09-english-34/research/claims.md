# Sources and claim mapping: batch 2026-12-09-english-34, "Why squelch makes weak calls disappear"

Checked 2026-12-09. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–35)
The request was "Why squelch makes weak radio signals disappear" (receive threshold). **Not a repeat:** a grep of all context, research and production notes for "squelch" finds it only as a push-to-talk sound effect in batch 02 (`13-production-30s-02.md`). No episode has explained a receiver's squelch threshold. Kept as requested.

Nearest neighbours, and why this is different:
- **english-30** (row 32): a narrower receive bandwidth lets in less noise, so a weaker signal can be heard. That is about how much noise enters the receiver. Here the subject is the gate after the receiver: whether the speaker is opened at all.
- **english-25** (row 27): slower coding (BLE Coded) decodes at lower SNR. That is a transmit/coding trade. Here nothing about the signal changes; only the listener's threshold setting does.

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **ATIS Telecom Glossary, "squelch"** (definition credited to NTIA), https://glossary.atis.org/glossary/squelch/ | Primary (standards-body glossary; successor of FS-1037C) | fetched (sha256 `d996a1d937b2…`) | "A circuit function that acts to suppress the audio output of a receiver. [NTIA] Note: The squelch function is activated in the absence of a sufficiently strong desired input signal, in order to exclude undesired lower-power input signals that may be present at or near the frequency of the desired signal." |
| S2 | **Garmin Rino 750 owner's manual, squelch setting**, https://www8.garmin.com/manuals/webhelp/rino750/EN-US/GUID-E96846BB-889B-4488-9B8A-96BBD16AB869.html | Primary (manufacturer manual, handheld two-way radio) | fetched (sha256 `023e1cd8eb78…`) | "You can adjust the sensitivity level of the squelch to filter out unwanted background noise. When you increase the squelch level, fewer weak background signals are heard." / "increase the squelch level until you no longer hear the unwanted background noise." |
| S3 | **Garmin VHF 315 owner's manual, adjusting squelch**, https://www8.garmin.com/manuals/webhelp/vhf315/EN-US/GUID-A6112D67-0786-4AEF-96DD-ECA530A61F86.html | Primary (manufacturer manual, VHF radio) | fetched (sha256 `ea6376baaf96…`) | "When you increase the squelch level, you hear fewer weak background signals when you are receiving." / "Turn the dial counter-clockwise until you hear audio. Turn the dial clockwise until there is no background noise." |
| S4 | **Garmin VHF 115/215 owner's manual, adjusting squelch**, https://www8.garmin.com/manuals/webhelp/vhf115215/EN-US/GUID-396D82EE-BAB8-4E81-A05B-DEA98CF00EC6.html | Primary (manufacturer manual, VHF radio) | fetched (sha256 `3875e59bfba7…`) | Same procedure as S3: "Turn the dial counter-clockwise until you hear audio. Turn the dial clockwise until there is no background noise." |
| S5 | **Garmin Signal VHF (app/radio) manual, squelch**, https://www8.garmin.com/manuals/webhelp/GUID-376DCF06-863E-4772-9B73-834F8852F379/EN-US/GUID-A1521AC1-D10D-401E-9E35-1694C4A6985B.html | Primary (manufacturer manual) | fetched (sha256 `0fe04dcae66e…`) | "sets the squelch level automatically to filter out static noise. To listen for weak VHF signals that might not break squelch, you can set the squelch level manually." |

Tried and not used: analog.com application notes (HTTP/2 error through the proxy), two Uniden scanner PDFs (404 pages, identical empty bodies) and the old FS-1037C mirror (404); S1 carries the same NTIA definition.

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "Your friend's faint call can reach your radio and still make no sound." / cover "HEARD / NOTHING?"; coral × on the speaker; the faint call's bar stops below the squelch line; tags "call arrives", "no sound" | S1, S2, S5 | Squelch suppresses audio when the desired signal is not "sufficiently strong"; weak signals "might not break squelch". |
| 2 | "Squelch keeps the speaker muted until a signal is strong enough to cross its threshold." / dashed squelch line on a signal-strength meter; the near friend's strong bar rises through it and the speaker opens ("heard ✓"); tag "squelch: closed" while a call sits below it | S1 | "suppress the audio output of a receiver … in the absence of a sufficiently strong desired input signal". The threshold is the squelch level (S2/S3). |
| 3 | "That way, you don't hear the steady hiss between calls." / close-up: grey "hiss" level under the line, tag "hiss: muted ✓", speaker "silence" | S2, S5 | "filter out unwanted background noise"; "filter out static noise". "Hiss" = that background noise. |
| 4 | "But set it too high, and weak calls vanish along with the hiss." / line raised ("too high"); the far friend's faint call stops under it; "nothing (call held back)" | S2, S3, S5 | "When you increase the squelch level, fewer weak background signals are heard." |
| 5 | "Lower it below the faint call, and your friend's call breaks through." / line lowered under the faint level; the same call opens the speaker ("far friend ✓") | S5, S1 | "To listen for weak VHF signals that might not break squelch, you can set the squelch level manually." |
| 6 | "So turn it down until you hear hiss, then up just until it stops." / line drops below the hiss (speaker hisses, tag "hiss"), then rises just above it ("set: just above hiss ✓", speaker "silence") | S3, S4, S2 | "Turn the dial counter-clockwise until you hear audio. Turn the dial clockwise until there is no background noise." |
| 7 | Instrument readout: "squelch defined: ATIS / NTIA" (to 12.9 s), then "setting: radio owner's manuals" | S1; S2–S5 | Attribution only. |
| 8 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- **The meter** is a schematic "signal strength" bar with three labelled levels (strong call, faint call, hiss) and one dashed squelch line. It has no units or dB values. Real radios differ in how they judge "strong enough" (for example by carrier level or by noise); the episode shows only the generic threshold idea in S1.
- **The map, distances and the two friends** are illustrative. The far friend's call is drawn faint to stand for any weak signal; distance is not the only cause of a weak signal.
- **The radios** are unbranded code-drawn handhelds. The "squelch" slider in the readout is a generic control, not any real radio's dial or menu.

## Not claimed
- That Meshline uses radio squelch, a radio band or any receive feature. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Any specific threshold value, range, or that every radio has a manual squelch control (S5 notes some set it automatically).
- Anything about tone/code squelch (CTCSS/DCS) or privacy; this episode is only about the signal-level threshold.
