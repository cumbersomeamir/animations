# Sources and claim mapping: batch 2026-12-06-english-33, "Why one alert reaches every phone at once"

Checked 2026-12-06. The files were fetched with curl through the session proxy. The sha256 prefixes are of the fetched files. Copies are not committed.

## History check (actual delivered topics 01–34)
The request was "Why moving a handheld radio antenna from horizontal to vertical can change reception" (antenna polarization). It **repeats english-26** (`39-production-30s-english26-01.md`, row 28 in `11-production-format.md`): "Why a sideways antenna can make someone harder to hear (polarization: cos² alignment, half at 45°, small leak at 90°; indoor reflections)". A horizontal-to-vertical turn is the same principle and the same picture.

**Replacement (same genre: how messages reach people when networks are strained or absent):** cell broadcast emergency alerts. A mast broadcasts one alert to an area, and every compatible phone in range receives it, with no phone number, no sign-up and no mobile data or Wi-Fi.

Never covered before (grep of all context and research for "cell broadcast", "emergency alert", "WEA": no hits). Nearest neighbours, and why this is different:
- **english-11** (row 13): why a text gets through when a call won't. That is SMS vs a call under congestion. Here SMS is only the contrast: a text is addressed to one phone and reported back, while an alert is addressed to an area.
- **english-17** (row 19): flooding in a mesh, phone to phone. Here one mast transmits and phones only listen.

## Sources
| ID | Source | Type | Status | Key quotes (verbatim) |
|---|---|---|---|---|
| S1 | **GOV.UK, "How emergency alerts work"**, https://www.gov.uk/alerts/how-alerts-work | Primary (UK government service page; OGL v3.0) | fetched (sha256 `ce74316e…`) | See the S1 quotes below the table. |
| S2 | **UK Parliament written statement HCWS740, "Resilience Update"**, 25 April 2023, Deputy Prime Minister and Chancellor of the Duchy of Lancaster; via https://questions-statements-api.parliament.uk/api/writtenstatements/statements/1623574 | Primary (ministerial statement to Parliament) | fetched (sha256 `d86e6c14…`) | See the S2 quotes below the table. |
| S3 | **3GPP TS 23.041 V20.0.0, "Technical realization of Cell Broadcast Service (CBS)"**, https://www.3gpp.org/ftp/Specs/archive/23_series/23.041/23041-k00.zip | Primary (standard) | fetched (zip sha256 `c8f19077…`), text read from the .docx | See the S3 quotes below the table. |
| S4 | **3GPP TS 23.040 V20.0.0, "Technical realization of the Short Message Service (SMS)"**, https://www.3gpp.org/ftp/Specs/archive/23_series/23.040/23040-k00.zip | Primary (standard) | fetched (zip sha256 `1b003148…`), text read from the .docx | §3.1: "SM MT denotes the capability of the GSM/UMTS system to transfer a short message submitted from the SC to one MS, and to provide information about the delivery of the short message either by a delivery report or a failure report with a specific mechanism for later delivery". |

**S1 quotes (GOV.UK):**
- "In an emergency, mobile phone masts in the surrounding area will broadcast an alert. Every compatible mobile phone or tablet in range of a mast will receive the alert."
- "Emergency alerts work on all 4G and 5G phone networks in the UK."
- "Your mobile phone or tablet does not have to be connected to mobile data or wifi to get alerts."
- "Emergency alerts are free. You do not need to sign up for them or download an app."
- "You will not receive alerts if your device is: turned off, connected to a 2G or 3G network, wifi only, not compatible". "You may not receive alerts if your device is: in airplane mode".
- "Make sure your device has all the latest software updates." Works on "iPhones running iOS 14.5 or later" and "Android phones and tablets running Android 11 or later".
- "The emergency services and the UK government do not need your phone number to send you an alert."

**S2 quotes (HCWS740):**
- "On Sunday, the Cabinet Office … delivered a successful test of the Emergency Alerts system. The test was the largest simultaneous public message in UK history". The statement is dated Tuesday 25 April 2023, so the test was Sunday 23 April 2023.
- "The vast majority of compatible devices (4G and 5G enabled), an estimated 80% of the total number of mobile phones in the UK, received the alert."
- "As intended, the broadcast continued until 15:21:00".

**S3 quotes (3GPP TS 23.041 §2):**
- "The CBS service is analogous to the Teletex service offered on television, in that like Teletex, it permits a number of unacknowledged general CBS messages to be broadcast to all receivers within a particular region."
- "CBS messages are broadcast to defined geographical areas known as cell broadcast areas."
- "CBS messages are broadcast cyclically by the cell at a frequency and for a duration agreed with the information provider."

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "Every phone nearby can get the same alert at once." / cover "NO NUMBER NEEDED"; one broadcast front lights every phone in the cell | S1, S2, S3 | Masts broadcast; every compatible phone in range receives; "largest simultaneous public message"; "broadcast to all receivers within a particular region". |
| 2 | "No one texts them." / crossed envelope, "no texts sent" | S3, S4, S1 | Cell broadcast is a separate service from SMS; the government does not need your number. |
| 3 | "A text goes to one phone and a delivery report comes back." / one route, "to: one number", ✓ token back, "delivery report ✓"; readout "text → one phone" | S4 | SM MT: "to one MS", with "a delivery report or a failure report". |
| 4 | "An alert goes to an area, not a number." / cell hexagon fills, "to: everyone in this area"; readout "alert → an area, not a number", "no report" | S3, S1 | "cell broadcast areas"; "unacknowledged"; no phone number needed. |
| 5 | "Every phone in range hears it." / front sweeps the cell, every phone lights; rings repeat | S1, S3 | "in range of a mast"; repeats = "broadcast cyclically". Speech says "every phone"; the readout adds the limits (4G/5G; iOS 14.5+ / Android 11+). |
| 6 | "No sign-up, data or Wi-Fi needed." / card: "not needed: sign-up, mobile data, Wi-Fi"; status icons struck out; readout "networks 4G and 5G", "phones iOS 14.5+ · Android 11+" | S1 | Verbatim facts. |
| 7 | "In a UK test about eighty percent of all phones got it." / card "UK national test · 23 April 2023", 80 of 100 phones lit, "80% of all UK mobile phones received it (estimated)", "UK Parliament written statement HCWS740" | S2 | "an estimated 80% of the total number of mobile phones in the UK". |
| 8 | "So keep your phone on and updated. Airplane mode may block alerts." / tags "on + updated ✓", "off: no alerts", "airplane mode: may miss"; readout "no alert if your phone is off, or on 2G/3G, or Wi-Fi only", "maybe not in airplane mode" | S1 | "turned off"; "latest software updates"; "may not receive … in airplane mode". |
| 9 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `videos/meshline/assets/listing.json` | Listing facts only. |

## Model on screen (not measured)
- **The town, the cell hexagon and the phone count** are illustrative. Real cells vary in size and shape, and alerts usually come from several masts.
- **The broadcast front's speed** is slowed so the eye can follow it. The repeats show the cyclic rebroadcast, not a real period.
- **The 100-phone grid** shows 80 lit at random positions. It does not show who missed the test alert or why.
- **The phone close-up** is a generic drawing, not any real alert screen; no real alert text or alert tone is used.

## Not claimed
- That Meshline uses cell broadcast, receives emergency alerts, or uses any network feature. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Any figure outside the UK test, any other country's alert system, or that alerts reach every phone.
- That airplane mode always blocks alerts (GOV.UK says "may not").
