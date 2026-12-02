# Sources and claim mapping: batch 2026-12-02-english-29, "How phones measure distance by timing radio"

Checked 2026-12-02. The files were fetched with curl through the session proxy; sha256 prefixes are of the fetched files.

## History check (actual delivered topics 01–30) and topic replacement
- **Requested:** "Why radio waves can bend around a sharp edge" (diffraction).
- **Why replaced:** batch 30 (2026-12-01-english-28, delivered yesterday) was built on Recommendation ITU-R P.526's single **knife-edge diffraction** model: an edge near the line of sight, J(ν), "an edge just touching the line costs about three quarters of the power". Waves bending around a sharp edge is the same mechanism, source and formula, so the new episode would be a near-duplicate.
- **Replacement (same genre: everyday radio physics behind offline nearby communication):** how phones measure distance by timing a radio round trip (Wi-Fi Round-Trip-Time ranging). Never covered: no earlier episode dealt with time of flight, ranging or positioning. The thumbnail and frame zero were made fresh for this subject ("HOW FAR APART?").

| ID | Source | Type | Status | Key quote (verbatim) |
|---|---|---|---|---|
| S1 | **Android Developers, "Wi-Fi location: ranging with RTT"**, https://developer.android.com/develop/connectivity/wifi/wifi-rtt | Primary (platform documentation) | fetched (sha256 `147dfb6e…`) | "You can use the Wi-Fi location functionality provided by the Wi-Fi RTT (Round-Trip-Time) API to measure the distance to nearby RTT-capable Wi-Fi access points and peer Wi-Fi Aware devices. If you measure the distance to three or more access points, you can use a multilateration algorithm to estimate the device position that best fits those measurements. The result is typically accurate within 1-2 meters." / "Wi-Fi RTT requires the precise time measurement provided by FTM because it calculates the distance between two devices by measuring the time a packet takes to make a round trip between the devices and multiplying that time by the speed of light." (FTM: IEEE 802.11-2016; RTT API from Android 9.) |
| S2 | **Android Developers, "Wi-Fi Aware overview"**, https://developer.android.com/develop/connectivity/wifi/wifi-aware | Primary (platform documentation) | fetched (sha256 `129a6dd8…`) | "Wi-Fi Aware capabilities enable devices running Android 8.0 (API level 26) and higher to discover and connect directly to each other without any other type of connectivity between them." |
| S3 | **NIST CODATA, speed of light in vacuum**, https://physics.nist.gov/cgi-bin/cuu/Value?c | Primary (NIST) | fetched (sha256 `1cc64b5c…`) | "speed of light in vacuum … 299 792 458 m s^-1 … (exact)" (2022 CODATA) |

## Claim → source
| # | Narration / screen claim | Source | Note |
|---|---|---|---|
| 1 | "How can two phones tell how far apart they are, with no internet?" | S1, S2 | A question; answered by S1 (ranging to peer Wi-Fi Aware devices) and S2 (direct connection with no other connectivity). |
| 2 | "They time a radio signal's round trip." | S1 | "measuring the time a packet takes to make a round trip … multiplying that time by the speed of light". |
| 3 | "Radio moves at the speed of light, about thirty centimeters every nanosecond." | S1, S3 | 299 792 458 m/s × 1 ns = 0.2998 m ≈ 30 cm. Radio in air travels within 0.03% of c. |
| 4 | "Twenty nanoseconds there and back means about three meters apart." / screen "20 ns ÷ 2 × 30 cm per ns", "≈ 3 m" | S1, S3 | 20 ns × 0.2998 m/ns = 5.996 m there and back; one way = 2.998 m ≈ 3 m. The 20 ns is the flight time; FTM timestamps remove the responder's turnaround time (simplified on screen). |
| 5 | "With three access points, Wi-Fi timing can place a phone within a meter or two." / screen "within 1–2 m, typically" | S1 | "three or more access points … multilateration … typically accurate within 1-2 meters". "Typically" is on screen. |
| 6 | "So nearby phones can measure their distance, even offline." / screen "no internet needed" | S1, S2 | RTT ranges "peer Wi-Fi Aware devices"; Wi-Fi Aware devices connect "without any other type of connectivity". "Can": it needs RTT-capable hardware and Android 9 or later. |
| 7 | CTA "Download Meshline for private nearby messages, even offline." / "Download free · Android" | `assets/listing.json` | Listing facts only ("Private nearby messaging that keeps moving, even when the internet does not"; price 0; Android). |

## Not claimed
- That Meshline uses Wi-Fi RTT, Wi-Fi Aware, FTM, ranging, positioning or any particular radio. The disclaimer "generic principle, not a product feature" is on screen throughout.
- Any accuracy beyond the documented "typically 1–2 m" with three or more access points; any phone-to-phone accuracy figure.
- Time is shown slowed ("time slowed for viewing"); the map is not to scale.
