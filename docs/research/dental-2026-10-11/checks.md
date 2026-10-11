# Odanta: the facts checked before the build

**Lane A of the dental build, 11 Oct 2026, 05:45 to 06:10 IST** (build manifest §6.A, item 4). Lanes C (the kit's `data.ts`) and D (the page's content), the post lanes and the reviewers read this file. It answers four questions the plan left open (plan §12.5 items 2, 4 and 8; risks 21, 22 and 26): which sample names must change, which Malayalam may print, the sample's emergency number, and the two [search only] cells of the country table. Every web read is dated; "read" means 11 Oct 2026 unless it says otherwise. One real person's first name, banned by the job text, is never written here or in any file; grep for it before every commit.

Short version:

- **Swap 9 sample names (10 with the daughter's).** Lane C applies them in `data.ts` before its sums test; the sums don't change (same people, same visits, same amounts, same initials). Every other name stands.
- **Malayalam this release:** only "മലയാളം" (the language label) and ദന്തചികിത്സ in the name story, now confirmed. Every other Malayalam line stays a draft and never prints.
- **Emergency number:** 112, India's single number, confirmed at the Ministry of Home Affairs and Kerala Police.
- **Saudi citizen VAT:** ZATCA's guideline still returns 404: dropped. **Kuwait's Arabic invoices:** found in the law itself (Law No. 39 of 2014, Art. 15): lane D still drops it by default; the fix round may add it back with the source and wording in §4.

---

## 1. Sample names (plan §4.1; screens.md §4.2 and §4.3; the advances and recall lists of plan §4.1 and §4.3 screen 2)

**How.** One web search per full name with "Kochi" (`"<name>" Kochi`), one at a time, 05:45 to 06:05 IST; a second search where a hit came close. The rule applied:

- **Swap** when the name as written, or with its usual short form or spelling (Tony for Antony, Jose for Joseph, Rinu for Reenu, Meera for Mira), is the usual name of a public figure (a person with a Wikipedia article, or one the news names that way) or of a dentist.
- **Keep** a name that matches only private people, or a public figure known by a different name. A given name with one initial ("Navas K") stays unless a public figure is usually called exactly that.
- **The swap** keeps the initials, so the initials avatars and their tints stay, and keeps the first name where screens print it alone ("Kiran", "Lijo", "Sajan"). Each swap was searched the same way, and five first candidates were dropped (below).

### 1.1 Swap (lane C: `data.ts`; every lane: these old full names never print)

| Sample name (where it appears) | Why it goes (source, read 11 Oct 2026) | Swap to | Swap searched with "Kochi" |
|---|---|---|---|
| **Tony Varghese** (Athira's husband: chairs, calendar, waiting list, her family card; tour scene 6) | Antony Varghese "Pepe", Malayalam film actor from Angamaly who studied at Maharaja's College, Kochi (en.wikipedia.org/wiki/Antony_Varghese); "Tony" is the usual short form of Antony, and the search returns him | **Tobin Varghese** | none found |
| **Ivana Tony** (their daughter, 7: sealants at 4:00 pm; family card) | Follows her father's first name, as Kerala names do. ("Ivana" alone is the one-word screen name of an actress born Aleena Shaji: no full-name match) | **Ivana Tobin** | none found |
| **Joseph Kurian** (61, dentures try-in, on a blood thinner; INV-2026-0998; Lab B) | Jose (Jose Kurian), Malayalam actor born in Kochi (en.wikipedia.org/wiki/Jose_(actor)); Dr. Jose K. Kurian, a Kerala-trained prosthodontist (crowns and bridges) at Aster Clinic, Dubai (myaster.com); Justice Kurian Joseph, the reversed name, a former Supreme Court judge from Kerala | **Johny Kurian** | none found |
| **Sajan George** (bridge 14 to 16 at Lab A, 2 days late; INV-2026-1021) | Sajan K. George, president of the Global Council of Indian Christians, named "Sajan George" in the news (asianews.it) | **Sajan Gomez** | none found |
| **Kiran Das** (missed his 10:30 filling; the AI call with no answer; follow-ups; the call log; tomorrow's 10:00 am try) | Kiran Das, film editor (Kerala State Film Award, 2019) and director, born in Muvattupuzha, Ernakulam (en.wikipedia.org/wiki/Kiran_Das) | **Kiran Davis** | none found |
| **Lijo Paul** (6:00 pm check-up, not confirmed; Ask Odanta's "Move Lijo Paul's check-up" chip) | Lijo Paul, film editor, Kerala State Film Award (en.wikipedia.org/wiki/Lijo_Paul) | **Lijo Philip** | none found |
| **Jithin Raj** (Chair 2, root canal 46, visit 2) | Jithin Raj, playback singer based in Chennai and Kochi, and Jithin Raj, Malayalam film director (en.wikipedia.org/wiki/Jithin_Raj_(singer), en.wikipedia.org/wiki/Jithin_Raj_(film_director)) | **Jerin Roy** | none found |
| **Meera Nair** (advance ₹45,000, implants 36 and 46) | Meera Nair, a published author (penguinrandomhouse.com/authors/21777/meera-nair); and the film director Mira Nair's name, said the same way | **Merin Ninan** | none found |
| **Divya Menon** (advance ₹30,000, veneers 11 and 21) | Divya Menon, actress (en.wikipedia.org/wiki/Divya_Menon); Divya S. Menon, playback singer and TV anchor living in Thrippunithura, Kochi (en.wikipedia.org/wiki/Divya_S._Menon) | **Deepthi Manoj** | none found |
| **Rinu Mathew** (cleaning recall due 8 Oct; Ask Odanta's recall table) | Reenu Mathews, Malayalam film actress and Emirates cabin crew in Dubai (en.wikipedia.org/wiki/Reenu_Mathews): the same name in Malayalam | **Riya Mammen** | none found |

**First swap candidates dropped:** Tijo Varghese (a magician with a film-database page), Megha Nair (an actress's former stage name), Mini Nair (a novelist), Dhanya Mohan (surfaced a Kochi dentist), Rincy Mathew (its first name surfaced a Kochi criminal case).

**For the reviewers:** none of these ten old full names may appear under `src/`, `public/` or in the built pages and the PDF: `Tony Varghese|Ivana Tony|Joseph Kurian|Sajan George|Kiran Das\b|Lijo Paul|Jithin Raj|Meera Nair|Divya Menon|Rinu Mathew`. The plan and the research files keep the old names; they are not shipped. Copy that names only the first name ("Aysha 3:00, Bindu 5:00, Lijo 6:00") is unchanged.

### 1.2 Keep (searched; no public figure or dentist with that name)

| Name | Result |
|---|---|
| Athira Varghese (the main patient), Sneha Thomas, Fathima Rinsha, Lakshmi Amma (a common form of address for older women, also used for film characters), Aysha Hiba, Bincy Mohan, Bindu Ramesh; from the chair lists Devika Suresh, Neha Joseph, Nikhil Babu, Divya Raj, Shabna P, Rinsa K, Faris M, Anoop K, Sruthi V, Gopika S, Ramesh T | none found |
| Jomon Mathew, Anjali Suresh (advances); Shameer A, Anitha K, Albin Joy, Nandana P (recalls) | none found |
| Shihab Ali | only the reversed "Ali Shihab" inside longer names (an IAS officer; the late IUML leader Shihab Thangal): keep |
| Arun Pillai | a pharma founder named Arun Kumar Pillai, listed as "Arun Pillai" on one market-data site but known in the news as Arun Kumar: keep |
| Navas K, Haneef M | two late Malayalam actors known as "Kalabhavan Navas" and "Kalabhavan Haneef": keep (given name and initial) |
| Rahul P, Vineeth S, Rafeeq P | public figures surface (a footballer known as Rahul K P; Vineeth Sreenivasan; the writer P. S. Rafeeque), each known by a different name: keep |
| Anitha Paul | a basketball player known as Anitha Pauldurai: keep |
| Sameer Ali | a Hyderabad model in one viral story, not in Kerala: keep |
| Jose Antony | a university professor of that name in Kalady: an academic, not a public figure: keep |

**Not searched (no full name):** Haris (the new caller); the children Aadhi (5), Aadhya (6), Rayan (9), Krish (11), Nivedya (8); the dentists Dr. Nisha, Dr. Joel, Dr. Sara, Dr. Faisal, Dr. Ann and Dr. Hari (first names only, by design). One spot check for the owner: "Dr. Nisha" with dentist and Kakkanad found Kochi dentists called Nisha (one listing, its locality not given) and no Dr. Nisha's clinic in Kakkanad. Keep.

---

## 2. Malayalam (plan §2.3, §3.4.2, §5.5.1; C13; risk 22)

Every Malayalam string in the plan and its research files (all ten scanned for Malayalam script), where a lane might print it, and its status this release. Only two strings may print. Posts print no Malayalam script (they write "Malayalam" in English), and there is no Arabic anywhere this release (C13).

| String | Meaning | Where a lane might print it | Status |
|---|---|---|---|
| മലയാളം | "Malayalam", the language's own name | Ask Odanta's switch "English · മലയാളം" (lane G); the patient app's language row (lane I); a language switch on the prescription sheet | **Prints** (the label only). Code points U+0D2E U+0D32 U+0D2F U+0D3E U+0D33 U+0D02 |
| ദന്തചികിത്സ | "dental treatment": ദന്ത (tooth, dental) and ചികിത്സ (treatment) | The name story on the cover card and the PDF (lane D's content, lane B's template): "Odanta joins two old words for tooth: *odont*, from Greek, and *danta*, from Sanskrit, which Malayalam still uses in ദന്തചികിത്സ, dental treatment." | **Prints: spelling and meaning confirmed.** Olam's English to Malayalam dictionary (olam.in) gives ചികിത്സ for "treatment" (beside the joined compound രോഗചികിത്സ) and "ദന്ത ചികിത്സ സംബന്ധമായ" ("relating to dental treatment") for "dental"; Kerala Kaumudi, 5 Sep 2026, headlines "സ്പെഷ്യാലിറ്റി ദന്ത ചികിത്സ കാത്ത് കാസർകോട്" about root canals and implants. Both write it as two words; written as one word it is the compound, as in the dictionary headword ദന്തചികിത്സാശാസ്ത്രം (dentistry). Print the plan's form exactly: U+0D26 U+0D28 U+0D4D U+0D24 U+0D1A U+0D3F U+0D15 U+0D3F U+0D24 U+0D4D U+0D38 (11 code points) |
| ആദ്യ കോൾ മുതൽ അടുത്ത വിസിറ്റ് വരെ | the tagline, Malayalam draft | nowhere | **Never prints** (draft; no native check yet) |
| നമസ്കാരം, ഇത് [clinic]-ന്റെ AI അസിസ്റ്റന്റ് ആണ്. … | Odanta Voice's incoming opening, Malayalam draft (plan §3.4.2) | nowhere: the calls screen, the tour and the page show the English opening | **Never prints** |
| ഭക്ഷണത്തിന് ശേഷം | "after food", a prescription instruction (screens.md §5.7) | nowhere: the prescription and medicine cards print English ("1-0-1 after food, 3 days") | **Never prints** |
| Reminder and message templates, the fee list (PC-05, Kerala), prescription instructions and consent forms in Malayalam | none drafted | Automations' templates and previews, print sheets: show the English text; the language may be named in English ("Also in Malayalam, checked by a native speaker before use") | **Never prints** |
| A spoken Malayalam question and its transcript (Ask Odanta's states, plan §4.3 screen 2); Malayalam call transcripts (Odanta Voice's "English 17, Malayalam 6") | none drafted | show the English summary with a "Malayalam" tag, or leave the state out | **Never prints** |
| ഒഡാന്റ | "Odanta" in Malayalam letters (plan §2.1) | nowhere | **Never prints** (an unchecked transliteration) |
| ദന്ത ഡോക്ടർ, തനയ, ഒടിയുക | "dentist"; a rejected name; the "oda-" check (plan §2.2) | nowhere | **Never prints** |

**Fonts.** The kit loads Noto Sans Malayalam only where "മലയാളം" shows (or leaves the one word to the system font). The page's Poppins has no Malayalam letters, so the name story's word falls back to the system's Malayalam font (Malayalam Sangam MN on a Mac, Noto Sans Malayalam on Android, Nirmala UI on Windows): check that the cover card and the PDF show letters, not boxes.

---

## 3. The sample's emergency number

**112.** India's single emergency number for police, fire, health and women's helplines.

- Ministry of Home Affairs, "Emergency Response Support System (ERSS)": "ONE INDIA ONE EMERGENCY NUMBER 112", "a nationwide, unified emergency response system with a single emergency number '112'", calls forwarded to the "Police / Health / Fire / Disaster / Women / Children / Railways helpline system" (page last updated 13 Sep 2024; read 11 Oct 2026 at the ministry's own .भारत address, `गृहमंत्रालय.सरकार.भारत/en/commoncontent/emergency-response-support-system-erss`, because mha.gov.in returned 403 and 112.gov.in refused the connection) [primary].
- Kerala Police, ERSS page (keralapolice.gov.in/home/page/award/10): "a single emergency number '112' all over the country, integrating all existing emergency numbers" (police 100, fire and rescue 101, ambulance 108); "The new system is running all over the State now"; its State Emergency Response Centre works from Police Headquarters, Thiruvananthapuram (undated; read 11 Oct 2026) [primary].

**Use.** "112" wherever the sample needs the local emergency number: Odanta Voice's urgent-care message and settings, the hand-over line, the patient app ("In an emergency, call 112"). No Gulf numbers anywhere in the sample (the screens use the Kochi set, C21); the Gulf numbers in plan risk 26 stay unchecked and unprinted.

---

## 4. The two [search only] cells (plan §5.5.11)

**Saudi Arabia, "0% for Saudi citizens with the National ID on file": dropped.** Tried at source: ZATCA's healthcare guideline at `zatca.gov.sa/en/helpcenter/guidelines/documents/healthcare.pdf` and at `zatca.gov.sa/en/HelpCenter/guidelines/Documents/VAT%20%20Healthcare%20Guide%20English.pdf` both return 404 Not found (11 Oct 2026). Secondary pages still describe the State bearing the VAT for citizens, but no primary text was read. The Saudi row's bill cell carries the 15% rate and the Fatoora line without the citizen clause, as lane D's default.

**Kuwait, Arabic invoices: found in the law itself.** Law No. 39 of 2014 on Consumer Protection, Art. 15, as printed in the official gazette Kuwait Al-Youm, issue 1187, Sunday 8 June 2014 (its scan on WIPO Lex, record KW022, wipo.int/wipolex/en/legislation/details/19925; read 11 Oct 2026; the scan has no text layer, so the Arabic was read with macOS's text recognition, column by column, and the translation is ours):

> يلتزم المزود بأن يقدم للمستهلك فاتورة مكتوبة باللغة العربية على الأقل تثبت التعامل أو التعاقد معه على المنتج، متضمنة بصفة خاصة تاريخ التعامل أو التعاقد وثمن المنتج ومواصفاته ومنشأه وطبيعته ونوعيته وكميته، وأية بيانات أخرى تحددها اللائحة التنفيذية لهذا القانون.

"The supplier must give the consumer an invoice written in Arabic at least, proving the dealing or contract on the product, and stating in particular its date, the price, the specifications, origin, nature, type and quantity, and any other details the law's executive regulations set."

Art. 1 defines a supplier as anyone who runs a commercial or industrial activity in goods "or provides a service", and a service as "any work provided to the consumer for an agreed fee or one set by a published tariff". Whether a clinic's bill falls under this law (medical practice is licensed by the Ministry of Health) the text doesn't settle: that part is our reading.

**Status.** Lane D drops the cell by default, as briefed. The fix round may add it back with this source, worded as our reading, for example: "No VAT; KNET for online payments; bills in Arabic at least, which Kuwait's consumer protection law asks of suppliers (our reading: your adviser confirms it covers a clinic)". If it goes back, the page must also say that Arabic is the priced extra ("Odanta in Arabic", `dental-arabic`), never part of the core (C13).

---

## 5. Logo notes for the lanes (lane A)

- **On a periwinkle or mint ground, use the all-charcoal lockup:** `OdantaLockup mono="charcoal"`, or `ODANTA_LOCKUP_MONO_SVG` where Outfit can't load (the share card). The colour lockup's crown vanishes on periwinkle (it is periwinkle) and its roots on mint, and a white crown there is banned (plan §2.4). This touches the cover card (plan §5.3 says "charcoal wordmark", which keeps a periwinkle crown), the share card's periwinkle tile (plan §5.2 names `ODANTA_LOCKUP_SVG`) and the hub tile. On charcoal (the product bar, the tour's title card) the colour lockup with the white wordmark is right (`tone="dark"`).
- **Ask Odanta's avatar:** plan §2.8 says "the mark on a periwinkle disc", which breaks two logo rules (the mark inside a circle; a periwinkle crown on periwinkle). Use a rounded-square tile instead: the colour mark on charcoal, as the app icon, or the charcoal mark on periwinkle.
- **Sizes:** `OdantaLockup`'s `height` is the mark's height (the product bar's 24, the cover card's 48, the title card's 96); `OdantaMark`'s `size` is its 120-unit box (the rail's 32). The component never draws below a 16 px mark or a 96 px wide lockup. Clear space on every side: the crown's height.

---

## Sources (read 11 Oct 2026 unless dated otherwise)

- Name searches: web search, one query per name, 05:45 to 06:05 IST; the articles cited in §1.1 (en.wikipedia.org pages for Antony Varghese, Jose (actor), Kiran Das, Lijo Paul, Jithin Raj (singer), Jithin Raj (film director), Divya Menon, Divya S. Menon, Reenu Mathews; myaster.com's profile of Dr. Jose K. Kurian; asianews.it on Sajan George; penguinrandomhouse.com's author page for Meera Nair).
- Malayalam: olam.in, English to Malayalam, "treatment" and "dental" and "dentistry" (the last gives ദന്തവൈദ്യം); keralakaumudi.com, "സ്പെഷ്യാലിറ്റി ദന്ത ചികിത്സ കാത്ത് കാസർകോട്", 5 Sep 2026; the amarkosh dictionary's headword ദന്തചികിത്സാശാസ്ത്രം (seen in search results).
- 112: the Ministry of Home Affairs' ERSS page (last updated 13 Sep 2024); Kerala Police's ERSS page.
- Saudi Arabia: two ZATCA guideline addresses, both 404.
- Kuwait: Law No. 39 of 2014, Kuwait Al-Youm issue 1187 (8 Jun 2014), via WIPO Lex KW022.
