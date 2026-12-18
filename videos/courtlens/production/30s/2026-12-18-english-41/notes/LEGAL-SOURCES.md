# Legal sources: "No paper bill, no complaint?" (a digital receipt as proof for a consumer complaint), India

Research date: 2026-12-18. Language of the video: English. The example is fictional:
- a new mixer (₹3,499) that broke within a week
- the store says an emailed bill "doesn't count"
- the buyer has the e-bill and a payment message on their phone

No store, brand, marketplace, bank or payment app is named or shown. The amount is a stylised "₹3,499" on a generic
e-bill and message bubble. No map of India is drawn.

Status key:
- **VERIFIED-PRIMARY:** the instrument's own text, from the issuing authority's host or a government copy of the
  Gazette text.
- **INTERPRETATION:** our plain reading of the verified text, stated as such.
- **SECONDARY:** commentary or an unofficial copy, used only for context and not narrated.
- **NOT FOUND:** searched for and not found in a primary source.

## 0. Topic decision (brief vs history)
- **Brief:** "Can an Indian store refuse a consumer complaint because the customer only has a digital receipt? Verify
  primary sources or choose a closely related supported scenario."
- **Delivered history:** none of episodes 01–40 covers a digital receipt as proof, the IT Act's legal recognition of
  electronic records, or who admits a consumer complaint.
  - Search: the episode records in `context/episodes/`, the production notes and `05-progress.md`, for "receipt",
    "e-bill", "digital", "electronic record", "IT Act", "admit" and "consumer complaint".
  - Nearest neighbours, which are different questions:
    - **Episode 16:** where you can file a consumer complaint (where you live), e-Jagriti self-filing and the two-year
      limit. This episode does not repeat filing location, e-filing or the time limit.
    - **Episode 23:** a driving licence shown in DigiLocker to traffic police (MoRTH advisory). That is a government
      document app at a checkpoint, not a shop receipt in a consumer dispute.
    - **Episodes 10 and 32:** must you give your phone number for a bill / the GST ₹200 bill rule. Those are about a
      shop issuing a bill, not about the proof value of an e-bill.
    - **Episodes 01, 04 and 38:** refunds and returns for defective goods. The defect here is only the set-up.
  - So this is **not a repeat**, and the brief's own question is answered.
- **What the primary sources support, and what the video claims:**
  1. Where any law requires something "in writing" or printed, that is satisfied by an electronic record that stays
     accessible for later reference (IT Act 2000 s.4).
  2. A "consumer" is anyone who buys goods for consideration paid or promised; "buys any goods" includes offline and
     online transactions (CPA 2019 s.2(7)(i) and Explanation (b)).
  3. On receipt of a complaint, it is the **District Commission** that admits or rejects it, after hearing the
     complainant before any rejection (CPA 2019 s.36(2)). The seller has no role in admitting it.
  4. **Payoff (INTERPRETATION):** keep the e-bill and the payment message; a digital record is still proof you can put
     before the Commission. The Commission weighs all evidence; no outcome is promised.
- **The brief's direct answer:** no. A store does not decide whether a consumer complaint is admitted, and nothing in
  the CPA 2019 requires a *paper* bill to file one.
- **Not claimed** (no primary source found, or outside the episode):
  - that an e-bill alone wins the case, or any particular outcome
  - any rule on which documents must be attached to a complaint
  - anything about the Bharatiya Sakshya Adhiniyam (its official text was unreachable; section 4)
  - filing location, e-filing or limitation (episode 16)

## 1. Information Technology Act, 2000, s.4 and s.2(1)(t) [VERIFIED-PRIMARY]
- **Gazette of India, Extraordinary, Part II, Section 1, No. 27, 9 June 2000** (Act 21 of 2000), as hosted by the
  Controller of Certifying Authorities (MeitY), fetched 2026-12-18:
  https://www.cca.gov.in/sites/files/pdf/ACT/ACT2000.pdf
  - sha256 `4e0dd7be87cebd3e5f8cb966a5f973361a4f37f49073ad8aa3436cba501f5514`
- **Cross-check:** Maharashtra Police copy of the Act, same s.4 text:
  https://www.mahapolice.gov.in/uploads/acts_rules/TheInformationTechnologyAct,2000.pdf
  - sha256 `e806047c801c317a09428dd79e94f9040fd8a4e884024271687b5ce034f3873e`
- **s.4, verbatim** ("Legal recognition of electronic records"):
  > 4. Where any law provides that information or any other matter shall be in writing or in the typewritten or
  > printed form, then, notwithstanding anything contained in such law, such requirement shall be deemed to have been
  > satisfied if such information or matter is—
  > (a) rendered or made available in an electronic form; and
  > (b) accessible so as to be usable for a subsequent reference.
- **s.2(1)(t):** "electronic record" means data, record or data generated, image or sound stored, received or sent in
  an electronic form or micro film or computer generated micro fiche. An emailed bill and a payment message are data
  received in electronic form.
- **Amendments:** the 2000 Gazette text is the original enactment. The 2008 amendment is not known to change s.4, and
  the current s.4 shown by Indian Kanoon (https://future.indiankanoon.org/doc/492974, SECONDARY) reads the same.
  India Code's consolidated copy could not be fetched (it serves only a JavaScript shell), so the amended text was not
  checked against India Code itself.
- **Exclusions (s.1(4) of the 2000 text; the 2008 amendment is reported to move this list to the First Schedule):**
  - negotiable instruments (s.13 of the Negotiable Instruments Act, 1881)
  - powers of attorney, trusts and wills
  - contracts for the sale or conveyance of immovable property
  - any other class of documents the Central Government notifies
  - Receipts and bills for goods are not on the list.

## 2. Consumer Protection Act, 2019 [VERIFIED-PRIMARY]
- **Department of Consumer Affairs PDF** (the Gazette text), fetched 2026-12-18:
  https://consumeraffairs.gov.in/public/upload/files/CP%20Act%202019_1732700731.pdf
  - sha256 `0ae7f82ab5b77d50087cd4cd2dd2dbc12755c0bdb31371fdefd042b020d50756` (the same file as earlier episodes)
- **s.2(7)(i), verbatim (opening):**
  > (7) "consumer" means any person who—
  > (i) buys any goods for a consideration which has been paid or promised or partly paid and partly promised, or
  > under any system of deferred payment …
  - It excludes a person who obtains goods for resale or for any commercial purpose (with the self-employment
    livelihood carve-out in Explanation (a)).
- **Explanation (b), verbatim:**
  > (b) the expressions "buys any goods" and "hires or avails any services" includes offline or online transactions
  > through electronic means or by teleshopping or direct selling or multi-level marketing;
- **s.36(2)–(3), verbatim:**
  > (2) On receipt of a complaint made under section 35, the District Commission may, by order, admit the complaint
  > for being proceeded with or reject the same:
  > Provided that a complaint shall not be rejected under this section unless an opportunity of being heard has been
  > given to the complainant:
  > Provided further that the admissibility of the complaint shall ordinarily be decided within twenty-one days from
  > the date on which the complaint was filed.
  > (3) Where the District Commission does not decide the issue of admissibility of the complaint within the period so
  > specified, it shall be deemed to have been admitted.
- **s.38(9) (not narrated):** the District Commission has civil-court powers including "(b) requiring the discovery
  and production of any document or other material object as evidence" and "(c) receiving of evidence on affidavits".
  The Commission, not the seller, deals with evidence.
- **s.2(47)(vii) (not narrated):** "not issuing bill or cash memo or receipt for the goods sold" is an unfair trade
  practice. Receipts were covered in episodes 10 and 32, so this is left out.

## 3. Scope of "the Consumer Commission"
- The narration says "the Consumer Commission". s.36(2) is the District Commission's power. s.49(1) (State
  Commission) and s.59(1) (National Commission) apply "the provisions relating to complaints under sections 35, 36, 37,
  38 and 39" to complaints before them [VERIFIED-PRIMARY]. Everyday purchases like a ₹3,499 mixer go to the District
  Commission.

## 4. Bharatiya Sakshya Adhiniyam, 2023 (electronic evidence) [SECONDARY, not narrated]
- BSA s.61 is reported to say that an electronic or digital record cannot be denied admissibility merely because it is
  electronic, and has the same legal effect as other documents, subject to s.63 (certificate requirements).
- **Official text not reached:**
  - India Code PDF (https://www.indiacode.nic.in/bitstream/123456789/20063/1/aa202347.pdf) served only a JavaScript
    shell (sha256 `ff3cc0f5…4a6c`)
  - the e-Gazette host reset the connection
  - other government copies found were presentations, not the Act
- **Commentary seen:**
  - Indian Kanoon, BSA s.61: https://future.indiankanoon.org/doc/7683886/
  - iPleaders: https://blog.ipleaders.in/?p=129399
  - SCC Online blog (23 Oct 2024): https://www.scconline.com/blog/post/2024/10/23/electronic-evidence-in-focus-navigating-legal-shifts-in-the-law-on-electronic-evidence-under-the-bsa-2023/
  - LiveLaw explainer: https://www.livelaw.in/top-stories/bharatiya-sakshya-adhiniyam-changes-electronic-evidence-admissibility-explainer-245852
- Consumer Commissions follow their own summary procedure, and s.63 certificates matter mainly in courts. Because the
  official text could not be verified, nothing about the BSA is said on screen or in the caption.

## 5. Narration ↔ source
| Narration | Basis | Verdict |
|---|---|---|
| "No paper bill, no complaint?" | Hook | Not a claim. |
| "Your new mixer broke in a week, and the store says an emailed bill doesn't count." | Fictional scenario | Not a claim. |
| "Under India's IT Act, a saved electronic record counts as writing in law." | IT Act s.4 | Accurate: where a law requires writing, the requirement is "deemed to have been satisfied" by information made available in electronic form that is "accessible so as to be usable for a subsequent reference". "Saved" = accessible for later reference. |
| "The Consumer Protection Act covers you if you paid, online or offline." | CPA s.2(7)(i) + Expl. (b) | Accurate simplification: a buyer for consideration "paid or promised" is a consumer, and buying includes "offline or online transactions". The resale/commercial-purpose exclusion is in the notes and caption. |
| "And it's the Consumer Commission, not the store, that admits a complaint." | CPA s.36(2)–(3) | Accurate: "the District Commission may, by order, admit the complaint … or reject the same", only after hearing the complainant; deemed admitted if not decided in time. The seller has no admitting role. |
| "So keep the e-bill and the payment message. Digital proof is still proof." | s.4 + s.38(9) | **INTERPRETATION.** A saved e-bill and payment message are electronic records you can produce as evidence; nothing makes them worthless for being digital. It does not promise the Commission will accept every detail or rule for the buyer. |
| "Follow Courtlens for everyday Indian law explained." | Accepted series CTA | No app capability claimed. |

## 6. Exceptions and limits (notes and publishing caption only)
- **Consumer status:** buying for resale or a commercial purpose takes a buyer outside "consumer" (except goods used
  only to earn a livelihood by self-employment).
- **Accessibility:** s.4 needs the record to stay accessible for later reference. Keep the email/PDF and the payment
  message (or a bank/UPI statement); a screenshot alone may be questioned.
- **Weight of evidence:** the Commission decides how much an e-bill proves. A store can dispute the purchase or the
  defect; that is argued before the Commission, not decided at the counter.
- **Excluded documents:** s.4 does not apply to the documents excluded by s.1(4) / the First Schedule (none of them is
  a shop bill).
- **Other routes:** a store may still have its own return or warranty process; this episode is only about a consumer
  complaint.

## 7. Fact classification
- **VERIFIED-PRIMARY:**
  - IT Act 2000 s.4 and s.2(1)(t) (Gazette text via CCA; Maharashtra Police copy matches)
  - CPA 2019 s.2(7)(i) with Explanation (b), s.36(2)–(3), s.38(9), s.2(47)(vii)
- **INTERPRETATION:**
  - "saved" = "accessible so as to be usable for a subsequent reference"
  - the payoff "Digital proof is still proof"
  - "covers you if you paid" as a plain reading of s.2(7)(i)
- **SECONDARY:** BSA 2023 s.61/s.63 commentary (official text unreachable; not narrated); Indian Kanoon's current
  IT Act s.4 page.
- **NOT FOUND:**
  - any provision letting a seller refuse or block a consumer complaint
  - any CPA requirement that the proof of purchase be on paper
