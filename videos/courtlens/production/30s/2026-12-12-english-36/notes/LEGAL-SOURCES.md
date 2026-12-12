# Legal sources: "Too young for this film?" UA age labels vs "A" (adults only) films (India)

Research date: 2026-12-12 (episode english-36, batch 36). Language of the video: English.

## Topic decision (why not the proposed topic)
- **Proposed:** "Can an Indian cinema prohibit outside food?" Verify the Supreme Court decision, the drinking-water
  nuance and exceptions.
- **Already delivered, episode 18** (2026-11-15, `context/episodes/2026-11-15-english18-cinema-outside-food.md`):
  - the same question and the same judgment: K C Cinema (K C Theatre) v. State of J&K, CA 77/2023, 3 Jan 2023
  - cinemas may set entry terms; free hygienic drinking water and reasonable food for an infant, as statements the
    Court recorded (para 33); medical/dietary cases, as a request (para 34)
  - Batch 26 already rejected the same proposal; batch 27 rejected a cinema-MRP variant.
- **Re-check of the original topic (search-level, 2026-12-12):** no later Supreme Court ruling or change on outside food
  in cinemas was found (results only point to the 3 Jan 2023 judgment), so episode 18 stands.
- **Chosen:** keep the cinema setting with a different law. Can a cinema stop your 12-year-old from a UA 16+ film? What
  about an "A" film?
  - Cinematograph Act 1952 s.4(2)(i) proviso and Explanation (b): UA 7+/13+/16+ labels guide parents and "shall not be
    enforced by any person other than the parents or lawful guardian"
  - s.7(1)(d): showing an "A" film to a minor carries a penalty up to ₹10,000 per person for every such showing
  - No episode 01–35 covers film certification; a grep of `context/` and every `notes/` folder for Cinematograph,
    CBFC, A-rated, UA 16 and film certification found nothing.
- **Batch-36 duplication check:** no `2026-12-12-english-36` folder or batch-36 file existed locally or on
  `origin/claude-video/courtlens` (in sync at 60a7f3c) before this work. Earlier outputs are untouched.

## Sources (official, fetched 2026-12-12)
1. **The Cinematograph Act, 1952 (37 of 1952), "incorporating latest amendments"**: Ministry of Information and
   Broadcasting consolidated PDF (15 pages, scanned with OCR; the provisions below were read from the page images):
   https://mib.gov.in/sites/default/files/2024-12/cinematograph-act-1952-incorporating-latest-amendments.pdf
   - sha256 `1b374f37a96c8e95ee4f8c487f04bae259b79d63e9fdbdd1c447a7ecddef900a`
   - footnotes: s.2(i) and s.4 as substituted by the Cinematograph (Amendment) Act, 2023 (12 of 2023), w.e.f.
     11-8-2023 (S.O. 3587(E), 10 Aug 2023); s.7(1) substituted by the Jan Vishwas (Amendment of Provisions) Act, 2023
     (18 of 2023), Sch. serial no. 11(A)(i), w.e.f. 7-9-2023 (S.O. 3858(E), 1 Sep 2023)
2. **PIB, 15 Nov 2024, "CBFC introduces new film certification categories for public exhibition"**:
   https://pib.gov.in/PressReleasePage.aspx?PRID=2073592 (sha256
   `c3e4160637bf51fdea5b2b9b98e7bfc3234e679416556ef6f375fcb75d298023`). "with effect from 24.10.2024, films are
   certified as 'U', 'UA 7+', 'UA 13+', 'UA 16+' and 'A' Categories"; UA = "an endorsement of caution as to whether a
   child below the age of seven, thirteen or sixteen may be allowed to see the film should be considered by the parents
   or guardian"; "A" = "restricted to adults. (Adult means a person who has completed his eighteenth year)".
3. **PIB, 31 Jul 2023, "Parliament Passes Cinematograph (Amendment) Bill, 2023"**:
   https://pib.gov.in/PressReleasePage.aspx?PRID=1944435 (sha256
   `4b17426a9ca71bc12a63ee9acc8c7fa690a1e4dfe47a7a9c1cf0ee444f267261`). The age-based markers "would be only
   recommendatory, meant for the parents or guardians to consider whether their children should view such a film".
4. **CBFC FAQ**: https://www.cbfcindia.gov.in/cbfcAdmin/faq.php (sha256
   `c546abb9c582390e11555eb970aa2121ffac942cef4b239536f78671a0aa7b3c`). "The ratings are U, UA (UA 7+, UA 13+ and
   UA 16+), A and S."
5. **Amendment check (Jan Vishwas Act 2026):** the Jan Vishwas (Amendment of Provisions) Act, 2026 (PRS copy:
   https://prsindia.org/files/bills_acts/bills_parliament/2026/Jan_Vishwas_Act_2026.pdf, sha256
   `d38327aac56a1dd06d44caed79eba8c328c82d981f9060edb6f8232176fb3ea6`) amends 80 Acts. Its Schedule's 1952 entries are
   Act 30 and Act 62 of 1952; **the Cinematograph Act (37 of 1952) is not listed**. PRS summary sha256
   `609be2c0eb427e17b2155778e2e70ca4c5e23352b7ca709e9e30146a149b11e2`; PIB backgrounder PRID=2248925 sha256
   `5521d742acdb8303259c71b1e3a3a548bfc43c45e2bc6ec3c9759b314919dd29`.
- **Not reachable:** the Gazette copy of Act 12 of 2023 (egazette.gov.in) failed the TLS certificate check; India Code
  timed out. The text relied on is the Ministry's consolidated PDF.

## Provisions used (read from the MIB page images)
- **s.2(a):** "'adult' means a person who has completed his eighteenth year".
- **s.2(i):** "'UA marker' means an age-based indicator for a film which has received or is intended to receive a 'UA'
  certificate under section 4 and such indicator may be 'UA 7+' or 'UA 13+' or 'UA 16+'" (the Central Government may
  declare other indicators by order).
- **s.4(2)(i), proviso:** "Provided that, having regard to any material in the film, if the Board is of the opinion
  that viewing of such film by any child between seven to eighteen years of age is subject to guidance of parents or
  lawful guardian, then the Board may sanction the film for unrestricted public exhibition with an endorsement to that
  effect containing UA marker."
- **Explanation (b):** "an endorsement by the Board shall enable the parents and lawful guardian of the child to
  consider whether such child should view such a film, and shall not be enforced by any person other than the parents
  or lawful guardian of the child;"
- **s.4(2)(ii):** the Board may "sanction the film for public exhibition restricted to adults"; s.5A(1)(b): such a film
  gets an "A" certificate.
- **s.7(1)(d):** whoever "exhibits or permits to be exhibited any film, which has been certified by the Board as 'A'
  within the meaning of this Act to any minor, such person shall be liable to penalty not exceeding ten thousand rupees
  per person for every such exhibition, levied by the authorised officer in such manner as may be prescribed;"
- **s.7(1), second proviso:** "Provided further that no distributor or exhibitor or owner or employee of a cinema house
  shall be liable to punishment for contravention of any condition of endorsement of caution that has been certified
  as 'UA' under this Part."

## Narration ↔ source
| Line | Source |
|---|---|
| "Too young for this film? Your kid is twelve, the film is UA sixteen-plus, and the cinema says no." | Illustrative scenario |
| "India's Cinematograph Act says:" | Cinematograph Act 1952 as amended (MIB consolidated text); on screen "CINEMATOGRAPH ACT / FILM RATINGS" |
| "UA seven, thirteen and sixteen-plus are guidance for parents," | s.2(i); s.4(2)(i) proviso; PIB 15 Nov 2024 |
| "and only parents or guardians can enforce it, not the cinema." | s.4(2)(i) Explanation (b): "shall not be enforced by any person other than the parents or lawful guardian of the child" |
| "But A-rated films are adults only, with penalties up to ten thousand rupees per child, per show." | s.4(2)(ii), s.5A(1)(b), s.2(a); s.7(1)(d) ("to any minor … not exceeding ten thousand rupees per person for every such exhibition") |
| "So UA is your call; A-rated means eighteen-plus." | Summary of the above; "check the label" (on screen) is a practical suggestion |

## Exceptions and scope (kept out of the narration)
- **"S" films:** restricted to members of a profession or class (s.4(2)(iii)). Showing one to a non-member carries the
  same penalty up to ₹10,000 per person per exhibition (s.7(1)(e)).
- **Old "UA" certificates:** films certified before 24.10.2024 carry the older "UA" label (parental guidance below 12),
  which is also parental guidance, not a ban.
- **Who pays:** the penalty is on whoever exhibits or permits the exhibition (the cinema). It is levied by an authorised
  officer "in such manner as may be prescribed". The video does not claim how often it is levied.
- **Revision of penalties (not fully verified):** PRS's summary of the 2026 Bill says the Jan Vishwas Act, 2023
  "provides for revision of fines and penalties specified by it every three years"; the 2026 Act's own s.3 words its
  rule as 10% of the *minimum* amount every three years. The 2023 Act's text was not fetched (egazette TLS failure).
  s.7(1)(d) states only a maximum ("not exceeding ten thousand rupees"), so the video uses that figure as printed in
  the MIB text (dated 2024-12).
- **Not covered:** TV and OTT streaming (different rules, e.g. the IT Rules 2021 content classification); a cinema's
  other entry conditions unrelated to the UA marker (e.g. ticketing, conduct); state cinema-licensing rules; how a
  cinema checks age. No court ruling was found on a cinema refusing a child at a UA film despite Explanation (b).
- **Not claimed:** any statement about a real cinema, film, chain or case.

## Fact classification
- **Statute:** Cinematograph Act 1952 ss.2(a), 2(i), 4(2), 5A(1), 7(1)(d), 7(1) second proviso, as quoted from the MIB
  consolidated text.
- **Official explainer:** PIB 15 Nov 2024 (categories from 24.10.2024); PIB 31 Jul 2023 (markers "only
  recommendatory"); CBFC FAQ.
- **Illustrative:** the screen, the UA 16+ badge, the velvet rope, the child pictogram and popcorn, the "AGE 12"
  sticker, the gloved usher's hand, the parent-and-child pictogram, the "A" badge, the 18+ padlock, the penalty notice
  and coins. All are generic, with no real brand, film or cinema, and the badges are not the CBFC certificate design.
- **Practical suggestion:** check the label before you book.
