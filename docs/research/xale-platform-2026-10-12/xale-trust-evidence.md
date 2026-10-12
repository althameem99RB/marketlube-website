# Backing Xale's credibility: what exists, what is missing, what to publish

Written 13 Oct 2026 for the Xale team (xale.in). It starts from an AI assistant's answer to "What supports Xale's credibility?", which the founder shared on 13 Oct 2026, and from a read of xale.in on the same day.

The short version: the assistant believed everything xale.in documents. What it asked for next is proof that those things work in practice. Proof of that kind cannot be written by a copywriter. Each item below needs a real record first (a monitor, a test, a report), and then one plain paragraph on xale.in that states it with a date.

## 1. What the assistant said, checked

| What it said | Is it right? | What to do |
|---|---|---|
| "Marketlube's published case study reports 1,000+ users and 5 lakh+ leads on Xale. Xale's own platform page separately reports 10,000+ new leads captured in a month and a largest workspace with 150+ seats." | Right, and it is our fault. marketlube.in still showed the older pair when the assistant read it. Two sets of figures for one product make both look weaker. | Fixed in the marketlube.in release of 13 Oct 2026: every Marketlube page now carries only the figures on xale.in/xale-facts. Keep that page the one source, and tell Marketlube when a figure changes. |
| "These are company-reported figures, not independently audited numbers." | Right. | Fine as it is. xale.in already labels them "Platform figures, September 2026" and says demo and test workspaces are excluded. Keep the month on every figure and refresh them on a fixed day each quarter. |
| "Xale documents workspace isolation, role-based permissions, encrypted integration secrets, audit logs and hourly off-site database backups. These are good engineering practices when implemented and tested correctly." | Right. It read xale.in/platform and took it at its word. | Nothing to fix. The phrase "when implemented and tested correctly" is the gap that section 3 closes. |
| "Xale's public website identifies Xale Private Limited as the product company, while Marketlube's own case study describes Xale as a product from the Marketlube team." | Right about the old case study. | Fixed on marketlube.in on 13 Oct 2026: "Xale CRM is made by Xale Private Limited, a separate product company, and built by the team behind Marketlube." Section 4 lists what xale.in should say on its side. |
| Its checklist before calling Xale "enterprise-ready": uptime report, restore test, penetration test, load test, automated tests, business continuity. | A fair checklist. It is what a buyer's IT person asks too. | Section 3, item by item. |

## 2. What xale.in already publishes (read 13 Oct 2026)

These are in Xale's own words on xale.in/platform and are safe for anyone to quote.

- **Built for load.** The API "runs as a cluster of worker processes, not one server process". Imports, automations and bulk updates run on "a separate worker server", with "22 background job types with automatic retries".
- **Used at volume.** "60,000+ counsellor calls synced to leads in a single month", "25,000+ WhatsApp messages handled in a single month", "10,000+ new leads captured every month", "150+ user seats in our largest single workspace" (Platform figures, September 2026).
- **Tested.** "The platform has more than 90 automated test suites, including dedicated tests that check one organisation cannot see another's data."
- **Kept apart.** "Every standard read and write is automatically stamped or filtered with your workspace ID, and a request that arrives without one is refused rather than guessed at."
- **Locked down.** Access "stage by stage, branch by branch and field by field", enforced on the server. Passwords "Stored as bcrypt hashes, never in plain text". App secrets and mailbox tokens "stored encrypted with AES-256-GCM". An admin log of sign-ins and destructive actions "with the user, IP address and device".
- **Backed up.** "Hourly database backups stream to off-site object storage", and "Each backup is verified before older copies rotate out, and a failed backup alerts our operations team."
- **Your own copy.** "a weekly full snapshot plus daily incremental ones. Admins can list them, run one on demand and download them."
- **A way out.** "Before you leave, an admin can download the latest workspace snapshot, and your team can export lead lists to Excel".
- **Support.** "Priority support from the team that builds Xale, in English and Malayalam".

What xale.in does not publish today: the hosting provider, any uptime figure, a status page (status.xale.in does not resolve; /status, /security and /trust return 404), a restore test, a penetration test, a load test, a recovery time, or a support and incident policy.

## 2a. The track record, as the founder reports it (13 Oct 2026)

The founder told Marketlube: "none of our clients have had any downtimes ... and none of the clients have had any attacks either". marketlube.in prints it as what is known, dated and labelled:

> "To date, no customer has reported an outage, and there has been no known breach of any workspace's data, as our team reports (October 2026)."

Two notes for xale.in.

- **Say it on xale.in too, in the same careful words.** "No customer has reported an outage" and "no known breach" are claims a team can stand behind. "Zero downtime" and "never attacked" are not: every public service is probed all day, and what can be true is that nothing got in. Without an outside monitor, "zero downtime" is also something nobody can show.
- **The status page turns the first half into evidence.** Once the monitor in 3.1 has run for 90 days, the sentence becomes a figure with a link, which is what a buyer's IT team and an AI assistant both look for.

For switching, xale.in already has the best line and should lead with it: Skymark's move ran behind "A live bridge [that] kept the old system and Xale in step until the previous CRM was retired", with "No gap on switch-over day" and "90,000+ leads" carried across. A second and third customer story in that shape (what moved, how long, what stopped: nothing) is worth more than any adjective.

## 3. The six checks: the record to make, then the words to publish

For each: what a careful buyer wants, the real work that produces it, and a paragraph to publish once the record exists. Square brackets mark facts only the Xale team can fill in. Never publish a paragraph with a guessed value.

### 3.1 Stability: "90-day uptime and incident report"

- **Make the record.** Put an outside monitor on the web app, the API and the login page, checking every minute from at least two places. Give it a public status page (status.xale.in). Log every incident with its start, end, cause and fix.
- **Target.** The assistant suggested 99.9% a month, which allows about 43 minutes of downtime in a 30-day month. Publish a target only after one full month of readings shows it is met.
- **Publish, once 90 days of readings exist:** "Xale's web app and API were available [99.9x]% of the time over the 90 days to [date], measured every minute by an outside monitor. The live figure and every incident, with its cause and fix, are on status.xale.in."
- **Until then:** say nothing about uptime. An aim is fine ("we run Xale with the aim of zero downtime"); a promise without a monitor behind it is a liability the first time the service blips.

### 3.2 Data safety: "successful restore test from an actual backup"

- **Make the record.** xale.in says each backup "is verified". If that check stops short of a full restore, run one: restore last night's backup to a clean server, open the app on it, count leads and deals against the live system, time it, and write down the result. Repeat every quarter.
- **Publish:** "Every [quarter], we restore a real backup to a clean server and check it against the live system. The last test was on [date]: the full restore took [N] minutes and every record matched."
- This also gives the two numbers an IT buyer asks for. **Recovery point:** at most one hour of data, because backups are hourly. **Recovery time:** the minutes measured in the test.

### 3.3 Security: "independent penetration test and tenant-isolation test"

- **Already true:** the automated tests that check one organisation cannot see another's data. That is a tenant-isolation test, run by Xale itself.
- **Make the record.** Commission an outside firm to test the web app, the API and the Android app, with tenant isolation named in the scope. A CERT-In empanelled auditor carries the most weight with Indian buyers. Fix what it finds and get the retest letter.
- **Publish:** "[Firm], an independent security firm, tested the Xale web app, API and Android app in [month year], including an attempt to read one workspace's data from another. [All findings rated high or above were fixed and retested / No finding rated high or above was reported.] A summary letter is available on request."
- **Also publish the hosting provider** on xale.in/platform. Today the FAQ says "Xale runs on cloud infrastructure" and names none. The founder told Marketlube on 13 Oct 2026 that Xale is hosted on AWS, so marketlube.in now says "hosted on Amazon Web Services (AWS), as our team reports". xale.in should say it first and in its own words: "Xale is hosted on Amazon Web Services (AWS)[, in the {region} region]."
- **Say exactly what Xale staff can and cannot see.** xale.in's FAQ says: "Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support." The founder described it to Marketlube as data that "even our team" cannot access or decode. Those are two different claims, and marketlube.in prints xale.in's. If the stronger one is true, state the mechanism on xale.in so it can be quoted: who holds production access, whether the database and the backups are encrypted at rest, whether support access to a workspace needs the customer's approval, and whether that access is logged where the customer can see it.

### 3.4 Scale: "load tests with concurrent users, calls and imports"

- **Already true:** the platform figures, which are real load, and the architecture section.
- **Make the record.** A scripted load test on a copy of production: [N] people signed in and working at once, a bulk import of [N] leads and a burst of call syncs running at the same time, with response times measured at the median and at the slowest 5%.
- **Publish:** "In [month year] we tested Xale with [N] people working at once while a [N]-lead import and [N] call syncs ran in the background. The lead list opened in [N] ms for half of requests and under [N] ms for 95% of them."

### 3.5 Quality: "automated tests covering critical CRM workflows"

- **Already true and published:** "more than 90 automated test suites".
- **Make it stronger, at no cost:** name what they cover and when they run. "More than 90 automated test suites run on every change before it is released. They cover [lead capture, assignment, follow-ups, automations, permissions, reports and payments], and include dedicated tests that one organisation cannot see another's data."

### 3.6 Business continuity: "documented support, incident response and data-export process"

- **Already true and published:** the export and leaving process, and support by plan on xale.in/pricing (email with a 24-hour reply time, priority WhatsApp and email, a dedicated success manager).
- **Missing:** one page that states it as policy. Write "Support and incidents" with: support hours and channels; first-reply times by plan; how an incident is announced (the status page, plus an email or WhatsApp message to workspace admins); how soon a written explanation follows a serious incident ([N] working days); who to contact, with a named address.
- **Publish it at** xale.in/support-and-incidents, and link it from /platform and the footer.

## 4. The company story, said the same way on both sites

The assistant noticed two stories. marketlube.in now tells one. xale.in should carry the matching half.

- **On marketlube.in since 13 Oct 2026:** "Xale CRM is made by Xale Private Limited, a separate product company, and built by the team behind Marketlube: our co-founders are two of its three founders."
- **For xale.in/about, in Xale's voice:** "Xale Private Limited makes, sells and supports Xale CRM. Its three founders are [names]. Two of them also co-founded Marketlube, a growth partner in Kozhikode, whose team built the first version of Xale. [Marketlube builds custom systems on the Xale platform for other industries.]"
- **Facts only the founders can confirm, and should before a large buyer asks:** the product's code and trademark are owned by Xale Private Limited; a customer's contract and invoice for a Xale plan come from Xale Private Limited; support for a Xale plan is Xale's duty; and when Marketlube sets a system up on Xale for its own client, which company the client signs with and which one answers a support call. Once confirmed, one sentence on each site says it.
- **A phone number of Xale's own on every page.** Today xale.in prints Marketlube's number (+91 90616 63675) on 181 of 184 pages and in the structured data of all 184. An assistant reading both sites sees one company with two names. (Also item 1 in for-xale-in.md.)

## 5. Where to put it on xale.in, so assistants can find and quote it

1. **xale.in/platform:** add a "Proof" block near the top with one line per check that links to its evidence: uptime (the status page), the last restore test, the security test letter, the load test, the test suites, and the support and incidents page.
2. **xale.in/xale-facts:** add the same lines as dated facts. That page is the one assistants quote, and it is the source marketlube.in cites.
3. **llms.txt:** add the status page and the support and incidents page.
4. **Date every claim.** "Tested in March 2027" survives a check. "Regularly tested" does not.
5. **Tell Marketlube when a line is live.** marketlube.in quotes Xale only in xale.in's words, so each new line on xale.in can be cited there the same week.

## 6. The order to do it in

| Step | Work | Time | Cost |
|---|---|---|---|
| 1 | Outside monitor and public status page | An afternoon | Low |
| 2 | State the hosting provider and staff access on /platform | An hour of writing, once the facts are confirmed | None |
| 3 | Support and incidents page | A day | None |
| 4 | A full restore test, written up | Half a day | None |
| 5 | Name what the test suites cover | An hour | None |
| 6 | Load test, written up | Two or three days | Low |
| 7 | Independent security test | Two to four weeks with fixes and retest | The only real spend |
| 8 | Publish the 90-day uptime figure | After 90 days of step 1 | None |

Steps 1 to 5 can be live within a week and already answer four of the six checks. Step 7 is the one a large buyer's IT team will ask for by name.
