# Facts for the AI agent pages and posts (push 27, T21)

**Researched 9 Oct 2026, 16:20 to 16:45 IST** by the facts stage of the AI agents plan. Research only: nothing in the repo, its worktrees, the live site or any account was changed. Requests were WebFetch, WebSearch and curl only (no browser automation), at least 2 seconds apart per host; no mailto, tel, sms or WhatsApp links were requested. Downloads and extracted text are in `facts-work/` (this folder): `dl/` (PDFs and pages), `text/` (extracted text), `img/` (a resized copy of the voice screenshot for viewing).

**How to read this file**

- Every fact carries its source (publisher, URL) and the date it says or was updated, where shown. **Every source below was read on 9 Oct 2026** unless a line says otherwise.
- Tags: **[primary]** a regulator's, government's or vendor's own page or document; **[secondary]** news, a law firm or a reseller; **[site]** already printed on marketlube.in (read 4 Oct 2026 by an earlier stage) and not re-read today; **[ours]** our reading or arithmetic; **(assumption)** marks every assumption.
- Money: dollars are converted at **₹96.6149 per US dollar**, the FBIL reference rate for 9 Oct 2026 shown on the [Reserve Bank of India's website](https://www.rbi.org.in/) [primary]. Our posts so far used ₹95.99 (1 Oct 2026); re-convert on the day of printing. Prices exclude GST unless stated.
- Founder's words: quoted only with "reported by our team". Xale is "built by the team behind Marketlube" (made by Xale Private Limited).

---

## The twelve facts the planner most needs

1. **India now has a legal name for AI calls.** TRAI's Third Amendment of 18 Sep 2026 defines an "Application-to-Person call or A2P call" as a call "initiated by an application, software system, or automated platform without direct human dialling ... including using autodialling, robo-calls and/or pre-recorded/artificial voice technologies". Every sender must declare A2P calling and its number ranges to its telecom provider in advance; undeclared A2P calls "shall be treated as Unsolicited commercial communication". This part starts 60 days after Gazette publication (§1.3).
2. **Number series:** 140xx for promotional calls; 1600xx for government and banking, financial services and insurance (BFSI) service calls; 1601xx for service calls by other sectors, phased in from a TRAI direction of 10 Aug 2026 (utilities, logistics, courier first) (§1.3).
3. **Enquiry-based calls last seven days,** and the enquiry must be "in writing or through digital means" and kept "in a verifiable form"; an application covers three months (§1.3).
4. **DPDP:** notice and consent duties apply from 13 May 2027; recording is "processing" under the Act; logs are kept at least one year (§1.5).
5. **UAE marketing calls:** 9 am to 6 pm, company-registered local numbers, no calls to the Do Not Call Register. Automated systems may be used, and the Ministry's very next line says "Consumers must be asked whether they want to complete the phone call before starting marketing"; recorded calls must be announced "at the start of the call". Fines AED 10,000 to 150,000 (§2.1).
6. **WhatsApp:** a business's own assistant is allowed; general-purpose AI assistants as the product are banned (Meta's terms §4.7, last modified 23 Sep 2026). Since 1 Oct 2026 service replies are charged after 1,000 free a month per number, ₹0.115 each to Indian numbers plus GST (§3).
7. **Malayalam is supported by** Google Cloud speech, Azure speech, Sarvam, AI4Bharat, Gemini Live and Gemini TTS, and ElevenLabs Eleven v3; **OpenAI does not list it** for speech; ElevenLabs' agent languages are not confirmed for it (§4.1).
8. **Malayalam is harder:** in AI4Bharat's Vistaar benchmark (May 2023) the same model averaged 32.3% word errors in Malayalam against 13.6% in Hindi (§4.2).
9. **Malayalam text costs more tokens:** for the same text, OpenAI's older cl100k_base tokenizer used 9.0 times as many tokens in Malayalam as in English (NeurIPS 2023 data). Newer tokenizers are not measured (§4.2).
10. **Voice AI per minute:** published per-minute prices run from ₹4 to ₹6 (Edesy, Malayalam listed) and ₹5.52 (Bolna) up to $0.07 to $0.31 (Retell, about ₹6.76 to ₹29.95); building on Gemini 3.8 Live plus Plivo telephony works out at about ₹1.78 a minute in our example (§5).
11. **Gemini 2.5 Flash** (the model shown in Xale's picker) has "No shutdown date announced"; Google's Gemini 2.5 native-audio preview shuts down on 17 Nov 2026 (§4.1). Whether Xale uses that preview is unknown.
12. **xale.in never mentions Rust** in the 15 pages this workflow saved today, and gives no answer time in seconds; it does say reports are "Near real-time" and refresh "within a few minutes" (§0).

---

## 0. The founder's screenshots, read against public sources

Viewed with the Read tool on 9 Oct 2026, 16:20 IST, from `/Users/althameem/Marketlube website/source-media/xale-ai/` (git-ignored).

**`xale-ai-voice-malayalam-2026-10-09.png`** (3,360 by 2,100 px). app.xale.in in Chrome; the macOS menu bar shows "Fri 9 Oct 4:17 PM". Header "Xale AI", status "ലൈവ് വോയ്സ് · മലയാളം · 0:15", toggles "അസിസ്റ്റന്റ്" and "ടെലികോളർ", a "മലയാളം" language button, a voice orb, "കേൾക്കുന്നു... പറഞ്ഞോളൂ", the question "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്ത എംപ്ലോയി ആരാണ്?" and the answer "ഇന്ന് ഏറ്റവും കൂടുതൽ കോൾസ് ചെയ്തത് [staff name] ആണ്, 132 കോൾസ്.", with mic, keyboard and end-call buttons.

- **Never publish:** the Chrome tab strip and address bar, the "'Claude' started debugging this browser" banner, Chrome's "Ask Gemini" button, the menu bar (battery, time) and the Dock. **Blur** the staff name "[staff name]" (personal data under the DPDP Act, §1.5).
- **[ours] What the screen shows about Malayalam:** the spoken question uses English loanwords written in Malayalam script ("കോൾസ്" for calls, "എംപ്ലോയി" for employee), and the answer mixes a Latin-script name and digits into Malayalam text. That is the code-mixing, names and numbers problem of §4.2, handled correctly in this one capture. One screen is a demonstration, not an accuracy measurement.

**`xale-ai-panel-2026-10-09.png`.** The Xale AI side panel: "മലയാളം" and "Clear" buttons, a model picker reading **"Gemini 2.5 Flash"**, "Voice", "Telecaller" and mute buttons, "Ask Xale AI", "Ask about your data, build an automation, or learn how the CRM works. Tap to try one:", prompts under ANALYTICS, BUILD AUTOMATIONS and LEARN THE CRM, the input "Ask anything about your CRM…", "Send", and "Enter to send · Shift+Enter for newline · mic = live voice call · ⌘K to toggle".

- **Crop out** the client dashboard at the left edge ("Pre Visa", "530", "Leads that rea…", a partial "tions" heading and a "6").
- The picker shows which model was selected for that session; it does not show which model runs the live voice call. Do not print a model name for the voice assistant unless xale.in states it.

**What xale.in says in public** (as xale.in describes it; from the copies this workflow's xale reader saved on 9 Oct 2026 at 16:16 IST in `raw-xale/`; re-read the live page before quoting):

- [xale.in/ai-crm](https://www.xale.in/ai-crm) ("Updated 8 October 2026", by Arjun CV, Founder, CTO & Director): "Talk to Xale AI A live voice call in the web CRM. Malayalam by default, English on a click. Interrupt it mid-sentence, read the live transcript, ask it to play a call recording, and have typed answers read aloud." Also: "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale." And: "Each answer shows what it looked up, with the filters it used, so a number can be checked." And: "Lead, deal and follow-up answers follow the asking user's visibility; call counts, the top-caller ran[king] ..." (our text extraction cut the sentence; [site] the LLM guide quotes it as call counts and the top-caller ranking covering the whole workspace). The screenshot's question ("who made the most calls today") is that top-caller ranking.
- [xale.in/llms.txt](https://www.xale.in/llms.txt) ("Last updated: October 2026"): for call transcription, "Xale sends the audio to Google Gemini 2.5 Flash with a prompt tuned for calls that mix Malayalam and English, or to OpenAI Whisper as a fallback, and saves the transcript on the call." This is the on-demand transcription of recorded calls, not the live assistant.
- [xale.in/crm-reports-analytics](https://www.xale.in/crm-reports-analytics): "Near real-time, and fast at scale Current-period figures refresh within a few minutes and clear as soon as leads change." The same section lists anonymised "Platform figures, September 2026" (counsellor calls synced in a single month, WhatsApp messages in a month, new leads a month, seats in the largest workspace); check on the live page which number belongs to which label before using any of them.
- **Rust:** a whole-word search of all 15 saved pages found no "Rust" (the only matches were inside "trust"). **Answer speed:** no saved page gives Xale AI's answer time in seconds. So "the backend is written in Rust" stays founder-reported, and "without any delays" has no public support (wording in §7).

---

## 1. India

### 1.1 TRAI's framework for commercial calls (TCCCPR 2018)

Source for this section unless stated: the Explanatory Memorandum to TRAI's [Second Amendment Regulations, 2025](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf) (notified 12 Feb 2025) [primary].

- TCCCPR 2018 "came into force w.e.f. 28.02.2019" and superseded the 2010 regulations.
- DLT (distributed ledger technology) "is being used for recording preferences, acquiring and verification of customer consent, complaint handling, registration of entities and registration of content templates."
- **Registration:** "TCCCPR-2018 requires that both Senders and RTMs need to register with any Access Providers." A Sender (principal entity) is the business sending the communication; RTMs are registered telemarketers. Headers (the sender IDs on SMS and the identities on calls) and content templates are registered too.
- **DND by 1909:** customers block by calling or texting 1909 or by USSD: all promotional communication ("BLOCK PROMO", `*1909*50#`) or categories 1 to 8: banking, insurance, financial products and credit cards; real estate; education; health; consumer goods and automobiles; communication, broadcasting, entertainment and IT; tourism and leisure; food and beverages (Schedule II as amended in 2025 and 2026). The 2025 schedule also lists "FULLY BLOCK" (`*1909*0#`).

### 1.2 The Second Amendment, 2025 (notified 12 Feb 2025) [primary]

[TRAI, Regulation_12022025.pdf](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf); in force 30 days after Gazette publication, a few parts after 60 days.

- **Robocalls (2025 text, replaced in 2026):** regulation 4, "Every Sender shall notify the Originating Access Provider, in advance, about the use of Auto Dialer or Robo-Calls as well as the intended objective of such calls in writing."
- **Series:** the memorandum says "as on date, promotional call should be permitted through 140-series numbers only", that "DoT has recently allotted 1600 series numbers for making transactional and service calls", and that "provisions for blocking auto-dialers and robocalls through preference registration already exists."
- **Complaints:** "every such complaint shall be made by a subscriber or recipient within seven days of receipt of the unsolicited commercial communication". The trigger against unregistered senders was revised "to five complaints within ten days".
- **Telcos' penalties for misreporting complaint counts:** ₹2 lakh, then ₹5 lakh for a second consecutive month, then ₹10 lakh for each further month.

### 1.3 The Third Amendment, 2026 (18 Sep 2026): AI calls are "A2P calls" [primary]

[TRAI, Telecom Commercial Communications Customer Preference (Third Amendment) Regulations, 2026 (05 of 2026)](https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf), dated 18 Sep 2026 (59 pages: regulations, then an Explanatory Memorandum). Summary: [PIB, "TRAI Strengthens Framework for Curbing Unsolicited Commercial Communications ...", 18 Sep 2026, 3:22 PM](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311989) [primary]. (WebFetch got HTTP 403 from PIB; curl read it.)

- **Process:** draft for consultation on 13 Mar 2026; comments to 19 Apr 2026, counter-comments to 4 May 2026; open house discussion 3 Jun 2026 (PIB).
- **When it applies:** "after thirty days from the date of their publication in the Official Gazette except (a) regulation 4, regulation 6, regulation 8(a) and regulation 18, which shall come into force after sixty days; and (b) the amendments listed in Annexure, which shall come into force after ninety days". Regulation 4 is the A2P declaration and regulation 18 the A2P termination charge. **The Gazette publication date was not found** (see §8).
- **Definition (new clause 2(ea)):** "'Application-to-Person call or A2P call' refers to a voice call that is initiated by an application, software system, or automated platform without direct human dialling and delivered to an individual telecom subscriber; including using autodialling, robo-calls and/or pre-recorded/artificial voice technologies".
- **Declaration (new regulation 4):** "Every Sender shall declare to the Originating Access Provider (OAP), in advance, about the use of Application-to-Person (A2P) calls, along with the details such as Calling Line Identification (CLI) ranges to be used for making A2P calls ... and such declaration shall be recorded on the DLT platform ... Provided that any such call made by a Sender without prior declaration to the OAP, shall be treated as Unsolicited commercial communication".
- **TRAI's reasoning (memorandum):** stakeholders asked to exclude calls with a live human agent; TRAI answered that "it will be technically not feasible for the Access Providers to identify in which case there is human agent participating" and kept the definition. It also noted the network "may not be able to differentiate ... between voice of an actual human interacting on call and a pre-recorded or artificially generated human voice", and that "the regulations apply to all A2P calls", not only commercial ones.
- **Cost (new regulation 35A):** the terminating telco "may charge the Originating Access Provider (OAP) upto Rs. 0.05 (five paisa only) per minute" for A2P calls, with no charge on A2P calls from "140xx, 1600xx, 1601xx or any other series designated by the Authority for Commercial Communications".
- **Series:** "140xx series has already been mandated for promotional calls by all the registered Senders and Telemarketers, 1600xx series has been mandated for service and transactional calls by the entities in the BFSI sectors, and for Government to citizen communications, and 1601xx numbering series for Service and Transactional Voice Calls by entities in sectors other than BFSI and Government sector." TRAI "has issued a Direction on 10th August, 2026 for first phase of its operationalisation, covering Utilities, Logistics and Courier services." The memorandum adds that "a large number of service and transaction calls are also made by the Senders using normal 10 digit numbers."
- **Designated series are protected:** no CLI from 140xx, 1600xx or 1601xx "shall be flagged as 'Suspected UCC/spam' for the Recipients" (new regulation 21A), and call management apps may not "tag, block or filter" calls from those series or let users report spam unless the report goes to the telcos' DLT platform (new regulation 34A). Users may still block numbers on their own phones.
- **Calls that rely on an enquiry ("Relationship", clause 2(bb)):** an enquiry "submitted by the Recipient to Sender within seven days immediately preceding the date of the receiving of communication ... Provided that such an inquiry shall be made in writing or through digital means, and shall be maintained in a verifiable form by the Sender"; an application covers "the three months immediately preceding".
- **Service calls (clause 2(bh)):** calls to help complete a transaction need "Explicit Consent" that "shall be valid for a period of seven days or until revoked by the customer, whichever is earlier, and it may be renewed at the instance of the customer for an additional period of seven days at a time".
- **Consent and DPDP:** new Explanation 3 to "Consent": "Nothing contained in these regulations shall exempt the Sender from its obligations, or liability under the Digital Personal Data Protection Act, 2023". Legacy consents count only where "obtained through verifiable means and are subsequently registered on the Digital Platform of the TSPs" (PIB).
- **AI spam flags lead to action:** telcos' AI/ML systems flag "Suspected high probability UCC CLI" and share it within two hours; if five or more of a sender's numbers are flagged within ten days: first instance KYC re-verification; second, physical KYC and, if misuse is found, all outgoing services barred for fifteen days; later instances, action under regulation 25(6)(b) (below).
- **Complaints (new regulation 25):** action starts when there are "three or more complaints against the Sender from unique Recipients during the last ten days" and a number of the sender is AI-flagged, or five or more complaints in ten days. Penalties for a sender found sending spam: "for the first instance of violation, outgoing services of all telecom resources including PRI/SIP trunks, SIMs etc. ... shall be barred by all the Access Providers for a period of fifteen days"; for subsequent violations, all telecom resources "disconnected by all the Access Providers for one year", the sender blacklisted and its devices blocked for one year. Restoration on appeal costs "rupees five thousand per resource", capped at "rupees five lakh", each DID number on a PRI or SIP trunk counting as a resource. Consumers can appeal a complaint decision within 15 days (PIB).
- **Telcos:** ₹1,000 "per count of such valid complaints" where spam got through because the telco did not scrub against preferences and consent.
- **Scale (memorandum, April 2026 data from the telcos):** AI systems "flagged, on an average, more than 25 Crore calls per day and 1.6 crore SMS per day as suspected spam"; across April, "about 771 crore calls and 48 crore SMS were flagged ... the number of customer complaints are only 2,66,105, out of which only 17,401 complaints could meet the threshold criteria"; "out of the total 20,591 disconnections, 15,736 SIP/PRI connections (used for A2P calls) were disconnected, accounting for approximately 75%". Jan to Apr 2026: "about 250 crore commercial messages were sent per day and about 15 Crore calls from 140 series numbers ... daily".

### 1.4 What this means for an AI voice agent in India [ours]

- An AI agent that places calls from software is making **A2P calls**: the business declares them and their number ranges to its telecom provider before use, from 60 days after Gazette publication. Undeclared, they count as spam calls, with the penalties above.
- **Promotional** AI calls go on the 140 series. **Service** calls go on 1600xx (BFSI and government), 1601xx (sectors as TRAI phases them in) or, for now, ordinary numbers where no series is mandated for the sector (assumption, from the memorandum's line on 10-digit numbers).
- **Follow-up calls on an enquiry** must happen within seven days of a written or digital enquiry that the business keeps as proof.
- An **AI receptionist that answers incoming calls** is not placing A2P calls by the definition (the call is not initiated by an application) (assumption: our reading of clause 2(ea); TRAI has not said so). The DPDP Act still applies to its recordings and transcripts (§1.5).
- Whether a call that a person dials and an AI then speaks on is an A2P call is **not settled** by the text ("without direct human dialling" against "artificial voice technologies"); ask the telecom provider before launch.
- **No TRAI provision was found that requires a caller to say it is an AI** (absence of evidence, not a confirmed gap). The UAE does require a consent question before automated marketing (§2.1). Saying so up front is our recommended practice, already in the AI page draft ("says up front that it is an AI").
- The ₹0.05 a minute A2P termination charge is levied between telcos; whether providers pass it to businesses is not known (assumption that some will).

### 1.5 DPDP Act 2023 and DPDP Rules 2025 [primary unless marked]

Sources: the Act as published in the Gazette, 11 Aug 2023 ([copy hosted by TRAI](https://www.trai.gov.in/sites/default/files/2024-09/DPDT_11082024.pdf)); [MeitY commencement notification G.S.R. 843(E), 13 Nov 2025](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf); [DPDP Rules, 2025, G.S.R. 846(E), 13 Nov 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf); [PIB backgrounder, 17 Nov 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655).

- **Dates.** The Gazette notifications are dated 13 Nov 2025; PIB says the Rules were "notified on 14 November 2025". The Act's operative sections (3 to 5, most of 6, 7 to 17, 27 to 34, 36, 37) come into force "eighteen months from the date of publication", and Rules 3, 5 to 16, 22 and 23 "eighteen months after", so **13 May 2027** [ours: 13 Nov 2025 plus 18 months, as our published posts already say]. Consent managers (section 6(9), Rule 4): one year, **13 Nov 2026**. Rules 1, 2 and 17 to 21 (the Board) applied on publication.
- **Scope.** "'personal data' means any data about an individual who is identifiable by or in relation to such data" (s. 2(t)); "processing ... includes operations such as collection, recording, organisation, structuring, storage ..." (s. 2(x)). [ours] A recorded call or a transcript of an identifiable caller is personal data, and recording it is processing. The Act also applies to processing outside India "if such processing is in connection with any activity related to offering of goods or services to Data Principals within the territory of India" (s. 3(b)), which reaches a UAE business calling Indian numbers [ours].
- **Notice an AI caller or chatbot must give** (s. 5(1) with Rule 3): before or with the consent request, the personal data and purpose, how to withdraw consent and exercise rights, and how to complain to the Board. Rule 3 asks for "an itemised description of such personal data", "the specified purpose or purposes", and a way to "withdraw her consent, with the ease of doing so being comparable to that with which such consent was given".
- **Consent standard** (s. 6(1)): "free, specific, informed, unconditional and unambiguous with a clear affirmative action", limited to the data "necessary for such specified purpose".
- **Without consent, for an enquiry** (s. 7(a)): data a person "voluntarily provided" may be used "for the specified purpose" until she says she does not consent. The Act's own illustration is a person who messages a real estate broker for a rental and shares her details; the broker may use them for that, and must stop when she says she no longer needs help.
- **Decisions about people** (s. 8(3)): where data is "used to make a decision that affects the Data Principal", the business "shall ensure its completeness, accuracy and consistency" [ours: relevant to AI lead scoring or call outcomes].
- **Erasure** (s. 8(7)): on withdrawal of consent or once "the specified purpose is no longer being served", unless a law requires retention.
- **Retention floor:** Rule 6(1)(e) keeps logs "for a period of one year"; Rule 8(3) keeps "personal data, associated traffic data and other logs of the processing for a minimum period of one year from the date of such processing". The Third Schedule's three-year erasure rule covers only e-commerce entities and social media intermediaries with at least two crore registered users in India and online gaming intermediaries with at least fifty lakh, with a 48-hour warning before erasure (Rule 8(2)).
- **Breaches** (Rule 7): tell each affected person "without delay"; tell the Board without delay and, "within seventy-two hours", in detail.
- **Children** (s. 2(f), s. 9): under 18; "verifiable consent of the parent"; no "tracking or behavioural monitoring of children or targeted advertising directed at children".
- **Penalties** (PIB): up to ₹250 crore for failing to keep reasonable security safeguards; up to ₹200 crore each for not notifying a breach and for breaching duties on children; up to ₹50 crore for other breaches.
- **Status [secondary]:** no amendment to the timeline found; MeitY's January 2026 proposal to shorten it for significant data fiduciaries was not notified, no significant data fiduciary class was notified "as of August 2026", and no Board Chairperson or Members were reported appointed "as at September 2026" ([MirvoLegal, "DPDP Rules, 2025: Compliance Timeline ... (as at September 2026)"](https://www.mirvolegal.com/insights/dpdp-rules-2025-compliance-timeline/), seen in search results only, page not opened). [site] Our DPDP checklist says the same as of 4 Oct 2026.

### 1.6 Call recording consent in India

- **No Indian statute was found that specifically requires a business to announce call recording** (absence of evidence; see §8).
- **Courts on recording without consent [secondary]:** the Delhi High Court (Justice Jasmeet Singh), in a bail order in the NSE phone-tapping case, held that "tapping phone lines or recording calls without consent is a breach of privacy" under Article 21 ([LiveLaw, 8 Dec 2022](https://www.livelaw.in/amp/news-updates/tapping-phone-lines-recording-calls-without-consent-breach-right-to-privacy-delhi-high-court-216173)). The Chhattisgarh High Court (Justice Rakesh Mohan Pandey) held that recordings made "without their knowledge and consent" infringe the right to privacy ([S.S. Rana & Co., 20 Oct 2023](https://ssrana.in/articles/chhattisgarh-high-courts-ruling-unauthorized-phone-recordings-deemed-a-violation-of-privacy-rights/)). Both concern disputes between individuals or officials, not a business announcing recording.
- **DPDP:** recording is "processing" (s. 2(x)), so the notice of §1.5 covers it from 13 May 2027.
- **Practice [ours]:** open every AI call with who is calling, that it is an AI assistant, that the call is recorded and why, and a way to reach a person; keep the enquiry or consent record. This also meets the UAE rule (§2.1).

### 1.7 Labelling of AI-generated content (context only) [secondary]

MeitY amended the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 on 10 Feb 2026, in force 20 Feb 2026: "synthetically generated information", which includes "audio, visual, or audio-visual information", must carry labels and provenance markers; the duties fall on intermediaries, with extra duties for significant social media intermediaries ([Hogan Lovells, 13 Feb 2026](https://www.hlc.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content)). Whether these rules reach a business's own AI phone call was not established; do not cite them as a calling rule.

---

## 2. UAE

### 2.1 Telemarketing: Cabinet Resolutions No. 56 and No. 57 of 2024

Primary source: [Ministry of Economy and TDRA announcement on moet.gov.ae, published 29 Aug 2024](https://www.moet.gov.ae/en/-/ministry-of-economy-and-telecommunications-and-digital-government-regulatory-authority-review-regulatory-legislations-in-organizing-operational-mechanisms-for-telemarketing-companies-in-the-uae-and-enhancing-consumer-protection-in-line-with-best-practices) [primary]. The official texts on uaelegislation.gov.ae (legislation 2519) returned Cloudflare blocks to both curl and WebFetch and were not read.

- Resolution No. 56 of 2024 regulates marketing by phone; No. 57 of 2024 sets the violations and penalties.
- **Hours:** calls only "from 9 am to 6 pm" ("Adhering to the deadlines for making telephone calls").
- **Numbers:** companies must use "local telephone numbers issued by licensed telecommunications companies in the country", registered under the licensed company (the registration wording is from the same page's summary).
- **Approval:** "Obtaining prior approval for the conduct of marketing activity from the competent authority."
- **DNCR:** no calls to "consumers whose numbers are registered in DNCR" (the Do Not Call Register).
- **Automated calls:** "Automated communication systems are possibly used to market, publicize and promote products or services provided by the company, in accordance with the provisions of this resolution. Consumers must be asked whether they want to complete the phone call before starting marketing, publicity and promoting the product or service provided by the company."
- **Recording:** "Recording of marketing phone calls, with the need to notify the consumer of such registration at the start of the call." ("Registration" here means recording.)
- **Identity:** the company must "define its identity ... and the purpose of communication at the beginning of the marketing phone call".
- **Frequency:** no new call after a refusal; if unanswered, not "more than once a day, up to a maximum of twice a week".
- **Who:** "all licensed companies in the country including those in free zones"; individuals may not telemarket from personal fixed or mobile numbers.
- **Penalties:** "18 types of administrative violations and penalties that range in value from 10 to 150 thousand dirhams".
- **[secondary]** [Clyde & Co, 18 Jul 2024](https://www.clydeco.com/en/insights/2024/07/uae-tightens-telemarketing-regulations-what-you-ne): "Effective from 27 August 2024"; calling a DNCR-registered number costs AED 50,000 for a first violation, AED 75,000 for a second and AED 150,000 for a third and later; companies must "maintain detailed records of all marketing calls"; enforcement by TDRA. The Ministry page gives no effective date.
- **[ours] For an AI voice agent selling in the UAE:** ask whether the person wants to continue before any marketing (the Ministry lists this right after allowing automated systems; whether it binds human callers too needs the official text); announce recording at the start; 9 am to 6 pm; company-registered local numbers; scrub against the DNCR; never call back after a "no".

### 2.2 TDRA

TDRA runs the DNCR, with the Ministry of Economy [secondary: search-result summaries of the same announcements]. No separate TDRA guidance on automated or AI calls was found.

### 2.3 PDPL (Federal Decree-Law No. 45 of 2021)

- [u.ae, "Data protection laws", last updated 4 Dec 2025](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws) [primary]: "It came into force on 2 January 2022." "It prohibits the processing of personal data without the consent of its owner, except for some cases in which the processing is necessary to protect a public interest or to carry out any of the legal procedures and rights." It applies "inside or outside the country". The data owner may request corrections and "restrict or stop the processing". The UAE Data Office was set up by Federal Decree-Law No. 44 of 2021.
- [Chambers Data Protection & Privacy 2026, UAE trends, updated 10 Mar 2026](https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/uae/trends-and-developments) (Bizilance Legal Consultants) [secondary]: "The Implementing Regulations, intended to clarify key aspects of the law, have yet to be issued." and "the Data Office has not yet become fully operational."
- **Conflicting claims:** some 2026 compliance blogs say executive regulations were issued (one names "Cabinet Decision No. 33 of 2024"). Not verified; treat the regulations as not issued until the official text is read (§8).
- [site] The DIFC and ADGM free zones have their own data protection regimes.

---

## 3. WhatsApp Business Platform

### 3.1 AI chatbots: what Meta bans and what stays allowed

- [Meta Terms for WhatsApp Business Platform, last modified 23 Sep 2026](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), section 4.7 "AI Providers" [primary]: providers of AI, machine learning, large language models and generative AI are "strictly prohibited from accessing or using the WhatsApp Business Platform" where those technologies are the "primary (rather than incidental or ancillary) functionality" made available. A business "may retain an AI Provider as your Solution Provider". Platform data may not be used "to create, develop, train, or improve any machine learning or artificial intelligence systems", except to "fine-tune an AI Model that is for your exclusive use".
- **Dates [secondary]:** applied to new businesses from 15 Oct 2025 and to all from 15 Jan 2026 ([Gulf News](https://gulfnews.com/technology/no-more-chatgpt-and-perplexity-on-whatsapp-meta-bans-major-ai-chatbots-from-2026-1.500316016); [TechCrunch via Yahoo](https://tech.yahoo.com/ai/meta-ai/articles/whatssapp-changes-terms-bar-general-141214399.html)); structured bots for support, bookings, order tracking, notifications and sales stay allowed.
- **Meta's pricing documentation on service messages** [primary]: "These can be powered by a person, like a customer service representative, or by a 3rd-party AI solution." ([Non-template messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages)).
- **Where AI providers were let in** ([AI Providers pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers)) [primary]: Italy "Effective February 16, 2026 until May 12, 2026"; the EEA "Effective March 11, 2026 until May 12, 2026"; Brazil "Effective March 11, 2026"; and "Effective May 13, 2026 ... Meta will no longer charge 'AI Providers' for non-template messages". India is not listed.
- **Meta's own agent in India:** [Meta, 14 May 2026](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/) [primary]: Business AI on WhatsApp is "Available in all native languages in India", can "respond to customer queries 24/7, capture leads, book appointments, and drive sales", and "a business owner can take over the conversation from the AI agent". Payments by UPI "Starting soon".
- **Meta Business Agent on the API [secondary]:** $2 per million tokens; a typical message "could use up to 25,000 tokens", about 4 to 5 US cents; billing from 1 Aug 2026 ([Business Today, 3 Jul 2026](https://www.businesstoday.in/amp/technology/artificial-intelligence/story/whatsapp-introduces-token-based-pricing-for-ai-agents-from-august-1-540699-2026-07-03)).
- **Policy** ([WhatsApp Business Messaging Policy, "Last updated: September 23, 2026"](https://whatsappbusiness.com/policy/)) [primary, partly re-read]: the sentences beginning "You may use automation when responding during the 24-hour window, but must also", "You may only contact people on WhatsApp if: (a) they have given you their" and "Don't share or ask people to share full length individual payment card numbers," are on the page today; [site] the full sentences (escalation paths to a person; opt-in; no card, account or ID numbers) are quoted in our WhatsApp AI chatbot post.

### 3.2 Pricing, India and UAE

- **Model** ([Pricing on the WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)) [primary]: "You are only charged when a template message is delivered"; rates depend on the template category and the recipient's country code. Utility templates inside an open customer service window (24 hours from the customer's last message) are free. Replying within 24 hours to a click-to-WhatsApp ad or Page button opens a free entry point window: "FEP windows remain open for 72 hours." The rate cards shown are "effective July 1, 2026".
- **Service messages since 1 Oct 2026** [primary]: "Effective October 1, 2026, Meta will charge on a per-message basis for service messages"; "By market, rates for service messages are the same as the rates for utility and authentication messages" ([non-template messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages)). "For every business phone number, the first 1,000 service messages are free each month ... Meta will charge as of the 1,001st service message per published rates" ([WhatsApp Business FAQ](https://whatsappbusiness.com/resources/faq)).
- **Inconsistency:** the main pricing page still says "All non-template messages are free", and the [platform pricing page](https://whatsappbusiness.com/products/platform-pricing/) still says service messages are sent "at no charge". The newer dated pages above win; quote those.
- **India billing:** "Billing localization launched on January 1, 2026 for partners and directly-integrated clients whose Sold-To country is India"; accounts must move to INR "by December 31, 2026" [primary, pricing page].
- **India rates [secondary]:** marketing ₹0.8631, utility ₹0.115, authentication ₹0.115, authentication-international ₹2.4971, service ₹0.115 from 1 October, plus 18% GST ([Free Press Journal, 30 Sep 2026](https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1)). Meta's INR rate card itself (a CSV linked from the pricing page) could not be fetched.
- **UAE rates:** service, utility and authentication messages to UAE numbers "$0.0157" each, from "Meta's rate card effective October 1, 2026" ([ChatMaxima, 3 Sep 2026](https://chatmaxima.com/blog/whatsapp-service-message-pricing-october-2026/)) [secondary]. [site] Meta's INR card charges ₹1.1509 per service message to a UAE number. The UAE marketing rate was not confirmed.

---

## 4. Malayalam language technology

### 4.1 Who supports Malayalam (ml-IN), as of 9 Oct 2026

| Provider | Speech to text | Text to speech | Language model or live voice | Source |
|---|---|---|---|---|
| Google Cloud | Yes. Speech-to-Text V2 lists `chirp`, `chirp_2`, `chirp_3`, `long` and `short` for ml-IN, by location (global, us, eu, europe-west4, asia-southeast1). No `telephony` model and no Indian region appeared in the rows we read (both halves of the page, via WebFetch summaries; re-check) | Yes: ml-IN Standard, WaveNet and Chirp 3: HD voices (e.g. `ml-IN-Chirp3-HD-Achernar`) | (see Gemini) | [STT languages](https://docs.cloud.google.com/speech-to-text/docs/speech-to-text-supported-languages), [TTS voices](https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types) [primary] |
| Microsoft Azure | Yes: ml-IN, with fast transcription and Custom Speech | Yes: `ml-IN-SobhanaNeural` (female), `ml-IN-MidhunNeural` (male) | n/a | [Language support, updated 9 Sep 2026](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=stt) [primary] |
| Sarvam AI | Yes: Saaras v4, "23 language support (22 Indian + Global/Indian English)", modes "transcribe, translate, verbatim, translit, codemix" | Yes: Bulbul v3, "11 languages (10 Indian + English)" | Sarvam-105B, 11 languages incl. Malayalam | [Models](https://docs.sarvam.ai/api/getting-started/models), [STT API](https://docs.sarvam.ai/api-reference-docs/speech-to-text/transcribe) [primary] |
| AI4Bharat (open source) | Yes: IndicConformer 600M, 22 languages, MIT licence | Yes: Indic Parler-TTS, 21 languages, Apache-2.0; Malayalam speakers "Anjali, Anju, Harish" (card updated 31 Oct 2024) | n/a | [IndicConformer](https://huggingface.co/ai4bharat/indic-conformer-600m-multilingual), [Indic Parler-TTS](https://huggingface.co/ai4bharat/indic-parler-tts) [primary] |
| OpenAI | Not listed. The speech-to-text guide (models `gpt-transcribe`, `gpt-4o-transcribe`, `gpt-4o-mini-transcribe`, `gpt-live-transcribe`, `whisper-1`) gives no Malayalam; Whisper "supports 98 languages, but accuracy varies", and its code list includes `"ml": "malayalam"` | Not listed: TTS "generally follows the Whisper model in terms of language support", voices "optimized for English" | n/a | [STT guide](https://developers.openai.com/api/docs/guides/speech-to-text), [TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech), [Whisper tokenizer.py](https://github.com/openai/whisper/blob/main/whisper/tokenizer.py) [primary] |
| Google Gemini API | Live API listens in 99 languages incl. Malayalam (`ml`) | Gemini TTS supports Malayalam (`gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`) | Live API models `gemini-3.8-live`, `gemini-3.8-live-extended-thinking`, `gemini-3.1-flash-live-preview`; 99 languages incl. Malayalam | [Live API guide, updated 18 Sep 2026](https://ai.google.dev/gemini-api/docs/live-guide), [Speech generation, updated 1 Oct 2026](https://ai.google.dev/gemini-api/docs/speech-generation) [primary] |
| ElevenLabs | Scribe v2 and v2 Realtime: "90+ languages" (Malayalam not confirmed) | Eleven v3: "70+ languages" incl. Malayalam; Multilingual v2 (29) and Flash v2.5 (32) do not include it | Agents: "Selecting the All option ... will configure the agent to support 31 languages" on the v2.5 model; Malayalam not confirmed | [Models](https://elevenlabs.io/docs/models), [Agents language](https://elevenlabs.io/docs/agents-platform/customization/language) [primary] |
| Meta | n/a | n/a | Business AI on WhatsApp: "Available in all native languages in India" | [Meta, 14 May 2026](https://about.fb.com/news/2026/05/introducing-business-ai-on-whatsapp-for-small-businesses-in-india/) [primary] |

**Gemini model lifecycle** ([Gemini deprecations, last updated 9 Oct 2026](https://ai.google.dev/gemini-api/docs/deprecations)) [primary]: `gemini-2.5-flash` (released 17 Jun 2025) has "No shutdown date announced", recommended replacement "3.5 Flash-Lite or 3.8 Flash"; `gemini-2.5-flash-native-audio-preview-12-2025` shuts down **17 Nov 2026**, replacement `gemini-3.8-live`; `gemini-live-2.5-flash` shut down 9 Dec 2025. Whether any of these powers Xale's live voice is not public.

### 4.2 Known problems, with dates

- **Accuracy gap.** In AI4Bharat's Vistaar benchmark, IndicWhisper's average word error rate was **32.3% in Malayalam** (Kathbath 34.8, Kathbath Hard 38.4, CommonVoice 44.5, FLEURS 22.6, IndicTTS 21.4) against 13.6% in Hindi, 25.3% in Tamil and 18.3% in Kannada ([AI4Bharat Vistaar repository](https://github.com/AI4Bharat/vistaar); paper [Bhogale et al., arXiv 2305.15386, 24 May 2023](https://arxiv.org/abs/2305.15386)) [primary]. These are 2023 open models; commercial 2026 models were not benchmarked here.
- **Word forms.** "Being a morphologically complex language, the vocabulary of Malayalam is so huge and it is impossible to build a PL and an LM that cover all diverse word forms" ([Manohar, Jayan and Rajan, arXiv 2301.06736, 17 Jan 2023](https://arxiv.org/abs/2301.06736), NSURL 2022) [primary research].
- **Manglish (code-mixing).** Social media users write Malayalam in Roman script, and code-mixed Malayalam-English needed its own dataset: "the first code-mixed dataset for Malayalam sentiment analysis" ([Chakravarthi et al., LREC 2020 SLTU-CCURL workshop, arXiv 2006.00210](https://arxiv.org/abs/2006.00210)) [primary research]. Sarvam's `codemix` mode writes "English words in English and Indic words in native script" [primary]. The founder's screenshot shows spoken Malayalam with English loanwords (§0).
- **Numbers and names.** Sarvam documents the choice: `transcribe` gives "number normalization" (digits), while `verbatim` keeps "spoken numbers as-is", and its example output mixes an English "zero" into Hindi words ([Sarvam STT API](https://docs.sarvam.ai/api-reference-docs/speech-to-text/transcribe)) [primary]. The founder's screenshot answer mixes a Latin-script name and digits into Malayalam (§0). [ours] Test names, phone numbers, rupee amounts and dates on your own calls before launch.
- **Token cost.** For the same FLORES-200 text, OpenAI's older `cl100k_base` tokenizer used **9.0 times** as many tokens for Malayalam as for English (475,535 against 52,835), against 4.8 times for Hindi and 7.65 for Tamil; Qwen's 7.3 times and LLaMA's 5.5 times for Malayalam ([Petrov et al., "Language Model Tokenizers Introduce Unfairness Between Languages", NeurIPS 2023](https://arxiv.org/abs/2305.15425); data file `assets/tokenization_lengths_validated.csv` in [the authors' repository](https://github.com/AleksandarPetrov/tokenization-fairness)) [primary research; ratios ours]. The paper's headline: "differences up to 15 times in some cases". Current tokenizers (OpenAI o200k, Gemini, Claude) were not measured; count tokens on your own Malayalam samples.
- **Data diversity.** AI4Bharat's IndicVoices: "7348 hours of read (9%), extempore (74%) and conversational (17%) audio from 16237 speakers covering 145 Indian districts and 22 languages", "1639 hours" transcribed ([Javed et al., arXiv 2403.01926, 4 Mar 2024](https://arxiv.org/abs/2403.01926)) [primary research].
- **Dialects.** No primary source measuring error rates by Malayalam dialect was found (§8). [ours] Test with recordings from the districts your callers come from.

---

## 5. Costs

### 5.1 Voice AI platforms, published prices

| Platform | Published price | What it covers, as published | Source |
|---|---|---|---|
| Vapi | "$0.05/min Vapi hosting", plus providers billed separately (transcription $0.0095 to $0.0099 a minute, OpenAI model $0.0077 to $0.0452 a minute, ElevenLabs voice $0.0146 to $0.0238 a minute, Twilio US telephony $0.008 inbound and $0.014 outbound a minute); its own example: 1,000 minutes for $82 to $129 a month; plans $0, $29 a month, $999 a month minimum | Hosting only; models, voice and telephony on top | [vapi.ai/pricing](https://vapi.ai/pricing) [primary] |
| Retell AI | "$0.07-$0.31 / min for AI Voice Agents"; parts: voice infrastructure "$0.055/minute", LLM from "$0.048/minute" (Gemini 3.5 Flash) to "$0.16/minute" (GPT 5.5), voices "$0.015/minute", US telephony "$0.015/min"; 20 concurrent calls free, then "$8.00/Concurrency/month"; "$10 in free credits" | All-in range per its page; India telephony not priced | [retellai.com/pricing](https://www.retellai.com/pricing) [primary] |
| Bland AI | Start "$0.14/min" (no platform fee, 10 concurrent, 100 calls a day); Build "$0.12/min" with "$299/month platform fee" (50 concurrent, 2,000 calls a day); transfers $0.05 or $0.04 a minute | Rate covers model, speech to text and text to speech; telephony separate | [bland.ai/pricing](https://www.bland.ai/pricing) [primary] |
| ElevenLabs Agents | "Speech Engine" "$0.08 Price per minute" beyond a plan's included minutes; burst "$0.160" a minute | Whether the language model is included was not stated in what we read | [elevenlabs.io/pricing/api](https://elevenlabs.io/pricing/api) [primary] |
| Bolna (India) | "6.00¢ (₹5.52) per minute"; "4.51¢ / min" with a volume commitment; "$5 in free credits" | Speech, model and voice; bring-your-own-keys option; Malayalam not named on the pricing page | [bolna.ai/pricing](https://www.bolna.ai/pricing) [primary] |
| Edesy (Kerala pages) | "₹4/min" (Ultra), "₹4.50/min" (Max), "₹5/min" (Pro, "₹1,499/ month" with "300 minutes included"), "₹6/min" (pay as you go); telephony "$0.07/min" on pay as you go | "Malayalam and English support" | [edesy.in/ai-voice-agent/in/malappuram](https://edesy.in/ai-voice-agent/in/malappuram) (Edesy Technology Labs Pvt Ltd) [primary]; a competitor with town pages (Malappuram, Guruvayoor, Kunnamkulam, Varkala and others) |
| Sarvam (India) | No voice-agent price on its pricing page; component prices in §5.3 | n/a | [Sarvam pricing](https://docs.sarvam.ai/api-reference-docs/pricing) [primary] |

### 5.2 Telephony

- **Plivo, India** [primary]: outbound and inbound domestic calls "₹0.38/min"; browser or WebRTC "₹0.25/min"; domestic numbers "₹200.00/month" ([plivo.com/voice/pricing/in](https://www.plivo.com/voice/pricing/in/)). Requirements for calling in India sit in a linked FAQ, not read.
- **Twilio, India** [primary]: "Outbound calls to India can only be made from international (non-Indian) numbers"; domestic outbound from Indian numbers is "N/A" ([Twilio India voice guidelines](https://www.twilio.com/en-us/guidelines/in/voice)). Calls to India cost "$0.0496 / min" (mobile) and "$0.0699 / min" (local); numbers "Starting at $1.15 / mo" ([twilio.com/en-us/voice/pricing/in](https://www.twilio.com/en-us/voice/pricing/in)). [ours] Not a route for an Indian business's domestic calls.
- **Exotel:** its own pricing page publishes no rates [primary, read]. [secondary] CloudTalk (updated 23 Jun 2026) lists Exotel plans Dabbler (about $106 for 5 months, 5,000 credits), Believer (about $212 for 11 months, 9,500 credits) and Influencer (about $530 for 11 months, 39,000 credits), credits shared across calls, SMS and WhatsApp ([cloudtalk.io/blog/exotel-pricing](https://www.cloudtalk.io/blog/exotel-pricing/)). No per-minute rate confirmed.
- **Knowlarity:** not read (TLS certificate error on knowlarity.com/pricing).
- **TRAI's A2P charge:** up to ₹0.05 a minute between telcos for A2P calls outside the 140, 1600 and 1601 series (§1.3).

### 5.3 Model and speech prices relevant to a call or a chat [primary]

| Item | Price | Source |
|---|---|---|
| Gemini 2.5 Flash | $0.30 input (text, image, video), $1.00 input (audio), $2.50 output, per million tokens | [Gemini API pricing, updated 7 Oct 2026](https://ai.google.dev/gemini-api/docs/pricing) |
| Gemini 2.5 Flash-Lite | $0.10 input ($0.30 audio), $0.40 output | same |
| Gemini 3.8 Flash (also 3.7 and 3.6 Flash) | $0.75 input and $3.75 output "through December 31, 2026"; $1.50 and $7.50 "starting January 1, 2027" | same |
| Gemini 3.5 Flash-Lite | $0.30 input, $2.50 output | same |
| Gemini 3.8 Live (voice) | audio input "$3.00 or $0.005/min", audio output "$12.00 or $0.018/min" | same |
| Gemini 2.5 Flash Native Audio | $0.50 text in, $3.00 audio in, $2.00 text out, $12.00 audio out | same |
| OpenAI gpt-6-luna | $0.10 input, $0.01 cached, $0.50 output | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI gpt-5.4-mini; gpt-5.4-nano; gpt-5-nano | $0.75 / $4.50; $0.20 / $1.25; $0.05 / $0.40 (input / output) | same |
| OpenAI gpt-realtime-2.1-mini (voice) | audio $10.00 input, $20.00 output; text $0.60 input, $2.40 output | same |
| OpenAI gpt-realtime-2.1 (voice) | audio $32.00 input, $64.00 output; text $4.00 input, $24.00 output | same |
| OpenAI transcription | gpt-transcribe $0.0045/min; gpt-4o-mini-transcribe $0.003/min; gpt-4o-transcribe and Whisper $0.006/min; gpt-live-transcribe $0.017/min | same |
| Anthropic Claude Haiku 4.5 (legacy) | $1 input, $5 output; cache reads $0.10 | [claude.com/pricing](https://claude.com/pricing) |
| Anthropic Claude Haiku 5.5 | listed as "$0.10 to $0.50" input and "$0.50 to $2.50" output, varying by prompt length (re-check the tiers before printing) | same |
| Anthropic Sonnet 5.5; Opus 5.5 | $2 / $10; $4 / $20; "Save 50% with batch processing" | same |
| Sarvam-105B | ₹29.28 input, ₹73.20 output per million tokens | [Sarvam pricing](https://docs.sarvam.ai/api-reference-docs/pricing) |
| Sarvam speech to text | ₹30 an hour; ₹45 an hour with diarization | same |
| Sarvam Bulbul v3 | ₹30 per 10,000 characters | same |
| ElevenLabs Scribe v2; v2 Realtime | $0.22 an hour; $0.39 an hour | [elevenlabs.io/pricing/api](https://elevenlabs.io/pricing/api) |
| ElevenLabs TTS | Flash or Turbo $0.04, Multilingual v2 $0.08, v3 $0.08, per 1,000 characters | same |

Google Cloud Speech-to-Text and Text-to-Speech price pages could not be read (§8).

### 5.4 Worked examples (all assumptions marked; ₹96.6149 a dollar; before GST, hosting, monitoring and build)

**A. An AI voice agent, 1,000 calls a month of 3 minutes each (3,000 minutes)** (assumption: the model listens for the whole call and speaks for half of it).

| Route | Per 3-minute call | Per month |
|---|---|---|
| Build on Gemini 3.8 Live: 3 x $0.005 + 1.5 x $0.018 = $0.042 | ₹4.06 | ₹4,058 |
| plus Plivo telephony, 3 x ₹0.38 | ₹1.14 | ₹1,140 |
| plus TRAI A2P charge if passed on, at most 3 x ₹0.05 (assumption) | ₹0.15 | ₹150 |
| plus one Plivo number | | ₹200 |
| **Build total** | **₹5.35 (about ₹1.78 a minute)** | **₹5,548** |
| Edesy, ₹4 to ₹6 a minute (plus $0.07 a minute telephony on pay as you go, ₹20.29 a call) | ₹12 to ₹18 | ₹12,000 to ₹18,000 |
| Bolna, ₹5.52 a minute | ₹16.56 | ₹16,560 |
| ElevenLabs Agents, $0.08 a minute | ₹23.19 | ₹23,188 |
| Vapi's own example, $0.082 to $0.129 a minute | ₹23.77 to ₹37.39 | ₹23,767 to ₹37,390 |
| Retell, $0.07 to $0.31 a minute | ₹20.29 to ₹89.85 | ₹20,289 to ₹89,852 |
| Bland Start, $0.14 a minute (telephony extra) | ₹40.58 | ₹40,578 |
| Bland Build, $0.12 a minute plus $299 a month (₹28,888) | ₹34.78 | ₹63,669 |

[ours] The build route is cheapest per minute but needs the engineering, Malayalam testing, consent and recording set-up, monitoring and hand-off; platform prices bundle some of that. Platforms' Malayalam quality and Indian telephony support were not checked.

**B. A WhatsApp assistant, 2,000 conversations a month, 5 bot replies each (10,000 service messages)** (assumption: each reply sends 3,000 input tokens, covering instructions, history and looked-up records, and gets 150 output tokens).

- Meta: 9,000 billable after the 1,000 free, at ₹0.115 = ₹1,035, ₹1,221 with 18% GST.
- Model on Gemini 2.5 Flash: $0.001275 a reply, ₹1,232 a month. On Gemini 3.8 Flash: ₹2,717 a month in 2026, ₹5,435 from 1 Jan 2027.
- **Total about ₹2,453 a month on Gemini 2.5 Flash, about ₹1.23 a conversation.** Malayalam replies may use several times more output tokens (§4.2).
- UAE numbers [secondary rate]: 9,000 x $0.0157 = $141.30 (AED 518.92 at the 3.6725 peg) a month for Meta's part.
- For comparison, Meta Business Agent at 4 to 5 US cents a message [secondary] would cost about $400 to $500 for the same 10,000 replies (assumption: Meta's own per-message estimate holds).

**C. An owner's data questions ("who made the most calls today?")** (assumption: 6,000 input tokens for the question, instructions and retrieved figures, and 400 output tokens): $0.0028 a question on Gemini 2.5 Flash, **about ₹0.27**; 20 questions a day for 30 days, about ₹162 a month.

---

## 6. Fast analytics on CRM and call data (general points; nothing about Xale's internals)

- **Columns, not rows.** ClickHouse: column stores compress well because "values of the same type and data distribution are located together", and compression "improves query performance as local disks and network I/O are often constrained by low throughput"; vectorized execution passes rows "in batches instead of single rows", which "allows operators to apply SIMD instructions to process multiple values at once" ([ClickHouse docs, "Why is ClickHouse so fast?"](https://clickhouse.com/docs/concepts/why-clickhouse-is-so-fast)) [primary, vendor].
- **Vectorized engines.** "DuckDB uses a columnar-vectorized query execution engine, where queries are still interpreted, but a large batch of values (a 'vector') are processed in one operation", which "greatly reduces overhead present in traditional systems such as PostgreSQL, MySQL or SQLite which process each row sequentially" ([duckdb.org/why_duckdb](https://duckdb.org/why_duckdb)) [primary, vendor].
- **Pre-aggregation.** ClickHouse: queries "may become significantly faster, sometimes by 1000x or more, if they can leverage 'transformed' data, e.g. pre-aggregated data" (vendor's claim; same ClickHouse page). [ours] Daily counts per counsellor, kept up to date as calls sync, answer "who made the most calls today" without scanning every call.
- **Rust: speed.** "Rust is blazingly fast and memory-efficient: with no runtime or garbage collector" ([rust-lang.org](https://www.rust-lang.org/)) [primary].
- **Rust: memory safety.** "Rust's rich type system and ownership model guarantee memory-safety and thread-safety" ([rust-lang.org](https://www.rust-lang.org/)). The US, UK, Australian, Canadian and New Zealand cyber agencies list Rust among memory safe languages: it "enforces correctness at compile time to prevent memory safety and concurrency problems at runtime" ([CISA and partners, "The Case for Memory Safe Roadmaps", December 2023](https://www.cisa.gov/resources-tools/resources/case-memory-safe-roadmaps)) [primary]. The same paper: "About 70 percent of Microsoft common vulnerabilities and exposures (CVEs) are memory safety vulnerabilities (based on 2006-2018 CVEs)" and about 70 percent in Google's Chromium. Google: memory safety issues "accounted for 76% of Android vulnerabilities in 2019, and are currently 24% in 2024" as new code moved to memory-safe languages ([Google Security Blog, 25 Sep 2024](https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html)) [primary].
- **Rust analytics engines exist.** "DataFusion is an extensible query engine written in Rust that uses Apache Arrow as its in-memory format" ([datafusion.apache.org](https://datafusion.apache.org/)); "The core of Polars is written in Rust" and it uses "the Apache Arrow memory model" ([pola.rs](https://pola.rs/); its speed claims against pandas are the vendor's own) [primary].
- **AI that writes queries still errs.** On the BIRD text-to-SQL benchmark, human experts reach "92.96%" execution accuracy and the best system 82.95% (GrainSQL, 7 Sep 2026) ([bird-bench.github.io](https://bird-bench.github.io/)) [primary]. [ours] Showing the filters behind each answer, as xale.in says Xale AI does (§0), is the right guard.

---

## 7. Safe wording drafts (plain English, no em dashes, checked against the rules)

- **Rust and speed (replaces "without any delays"):** "Ask in Malayalam, by voice or text, who made the most calls today, and Xale AI answers from the team's own call and CRM records. Its backend, written in Rust (reported by our team), is built for fast answers on large call and CRM logs." Do not write "instant", "in seconds" or "without delay" unless xale.in or a measurement says so. "Shows the filters it used" may be added only in xale.in's words, which describe chat answers.
- **Usage (founder's words):** "Live for Xale's customers, who use it every day, by text or by voice (reported by our team)." Never a count, percentage or customer name.
- **India rules line for the AI page:** "AI calls to customers in India count as application-to-person calls under TRAI's amendment of September 2026: the business declares them to its telecom provider before use, promotional calls go out on the 140 series, and calls on an enquiry stay within seven days of it. We set up each call flow's consent, recording notice and number series with you before it goes live."
- **UAE line:** "In the UAE, marketing calls run from 9 am to 6 pm on numbers registered to your company, start by asking whether the person wants to continue, and say the call is recorded."
- **Malayalam honesty line:** "Malayalam speech recognition still makes more mistakes than Hindi: in AI4Bharat's 2023 benchmark the same model averaged 32% word errors in Malayalam against 14% in Hindi. We test every call flow on your own recordings, names and numbers before launch."
- **Screenshot caption:** "Xale AI answering in Malayalam on app.xale.in, 9 Oct 2026. Asked 'Which employee made the most calls today?', it replies 'Today, [name] made the most calls: 132 calls.' Staff name blurred." (A real screen, never labelled a sample; the English goes in the caption or alt text.)

---

## 8. Facts I could not confirm

1. **Gazette publication date of TRAI's Third Amendment (05 of 2026).** So the exact start of the A2P declaration (60 days after publication) is unknown; TRAI's PR No. 119 of 2026 appeared in search results but was not opened.
2. **Any Indian rule requiring an AI caller to say it is an AI.** None found in TCCCPR, its 2025 and 2026 amendments or the DPDP Act and Rules.
3. **Whether a person-dialled call that an AI then speaks on is an A2P call.** The text and TRAI's reasoning leave it open.
4. **Whether telecom providers pass the ₹0.05 a minute A2P termination charge on to businesses.**
5. **An Indian statute requiring businesses to announce call recording.** None found; the court rulings found concern private disputes.
6. **Whether the 2026 IT Rules on synthetic content reach a business's own AI calls.**
7. **Official texts of UAE Cabinet Resolutions 56 and 57 of 2024** (uaelegislation.gov.ae blocked us), and so the exact article numbers and the effective date (27 Aug 2024 per Clyde & Co only).
8. **TDRA guidance specific to automated or AI calls.** None found.
9. **UAE PDPL executive regulations.** Chambers (10 Mar 2026) says not issued; some blogs say issued (one names Cabinet Decision No. 33 of 2024). Not verified. The PDPL's article on automated processing was not read.
10. **Meta's rate cards themselves.** India rates come from Free Press Journal (30 Sep 2026); the UAE's $0.0157 from ChatMaxima (3 Sep 2026); the UAE marketing rate and AED card were not found. Meta's own pages disagree on whether service messages are still free (§3.2).
11. **Meta Business Agent's API price** ($2 per million tokens; billing from 1 Aug 2026) is from Business Today only.
12. **Exotel per-minute rates** (secondary plan data only); **Knowlarity** prices (page not readable).
13. **Google Cloud Speech-to-Text and Text-to-Speech prices** (pages not readable through WebFetch).
14. **Malayalam in ElevenLabs Agents and Scribe v2**, and the languages of the "v4" models ElevenLabs' pricing page advertises "72% off until Oct 12".
15. **Malayalam quality** of OpenAI's `gpt-transcribe` and realtime models, of Gemini 3.8 Live and of each voice platform: no published Malayalam benchmark found for them.
16. **Malayalam dialect error rates.** No primary source found.
17. **Malayalam token counts on current tokenizers** (OpenAI o200k, Gemini, Claude, Sarvam): only 2023 tokenizers measured.
18. **Sarvam's voice-agent pricing**: not on its pricing page.
19. **Whether Bland, Retell or Vapi support Indian domestic telephony and Malayalam voices.** Not checked.
20. **Google's Malayalam speech models in an Indian region** (asia-south1): none appeared in the rows we read; WebFetch summarised the page, so re-check before printing a data-residency line.
21. **DPDP status after September 2026** (amendments, significant data fiduciaries, Board members): secondary sources only.
22. **Xale internals:** the Rust backend (founder only; not on xale.in), which model runs the live voice assistant, answer latency, and whether Xale uses the Gemini native-audio preview that shuts down on 17 Nov 2026. Ask the Xale team; never print them as facts.
23. **The pairing of numbers and labels** in xale.in's "Platform figures, September 2026" (our text extraction lost the layout).

---

## 9. Source log (all read 9 Oct 2026, IST)

| Time (about) | Source | Publisher | How |
|---|---|---|---|
| 16:20 | Two founder screenshots in `source-media/xale-ai/` | Founder | Read tool |
| 16:21 | `raw-xale/` copies of 15 xale.in pages (saved 16:16 by this workflow's xale reader) | Xale Private Limited | local search |
| 16:22 | Regulation_18092026.pdf (59 pages) | TRAI | curl, pypdf |
| 16:23 | Regulation_12022025.pdf (48 pages) | TRAI | curl, pypdf |
| 16:24 | PIB release 2311989 (18 Sep 2026); PIB backgrounder 2190655 (17 Nov 2025) | PIB | curl (WebFetch got 403) |
| 16:24 | DPDP Rules 2025 (G.S.R. 846(E)) | MeitY | curl, pypdf |
| 16:25 to 16:26 | Telemarketing announcement (29 Aug 2024); Clyde & Co (18 Jul 2024) | Ministry of Economy and TDRA; Clyde & Co | WebFetch (uaelegislation.gov.ae blocked) |
| 16:26 | u.ae data protection page; Chambers UAE 2026 | UAE Government; Chambers | WebFetch |
| 16:27 to 16:29 | Meta pricing, non-template messages, AI Providers, Terms; WhatsApp FAQ and pricing page; Free Press Journal; ChatMaxima | Meta; news | WebFetch |
| 16:29 to 16:33 | Google Cloud STT and TTS language pages; Azure language support; Sarvam pricing, models, STT API; OpenAI STT, TTS and pricing; Gemini pricing, deprecations, Live API, speech generation; Claude pricing; Whisper tokenizer.py | vendors | WebFetch, curl |
| 16:32 to 16:34 | Vapi, Retell, Bland, ElevenLabs pricing and models, Bolna, Edesy, Plivo, Twilio (pricing and guidelines), Exotel, CloudTalk | vendors; CloudTalk | WebFetch |
| 16:33 to 16:35 | Vistaar repo and arXiv; IndicVoices; Manohar et al.; Chakravarthi et al. (search); AI4Bharat model cards | AI4Bharat; arXiv; Hugging Face | WebFetch |
| 16:34 to 16:35 | rust-lang.org; ClickHouse; DuckDB; DataFusion; Google Security Blog (curl); CISA paper (curl, pypdf); BIRD | various | WebFetch, curl |
| 16:35 to 16:36 | DPDP Act Gazette copy (TRAI-hosted); MeitY G.S.R. 843(E) | Government of India | curl, pypdf |
| 16:37 | tokenization_lengths_validated.csv | Petrov et al. (GitHub) | GitHub API, curl |
| 16:38 to 16:41 | LiveLaw; S.S. Rana; RBI reference rate; Hogan Lovells; Polars; ElevenLabs Agents language; Business Today and MirvoLegal (search results) | various | WebFetch, WebSearch |
