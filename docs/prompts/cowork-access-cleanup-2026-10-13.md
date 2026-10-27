# Cowork prompt: access clean-up (GitHub, Vercel, GoDaddy, Search Console), 13 Oct 2026

Written 13 Oct 2026, after the founder asked to remove a collaborator from the website's repository and to find "a Vercel connection or token that was unused by us but was supposed to be removed".

What the chat history and a read of the public DNS show (13 Oct 2026, read only):

- **GitHub:** the repository `althameem99RB/marketlube-website` had one collaborator besides the owner: `Arjunliljo`, with write access (invited on 7 Oct 2026 as arjun7180@gmail.com). The founder removed him on 13 Oct 2026; the collaborator list read at 02:55 IST shows the owner alone. No commit on any of the seven branches carries his name. The branch `claude/xale-pitchdeck` (five commits by a Claude cloud session, 11 and 12 Oct) is the one branch this session did not create.
- **GoDaddy, the `_vercel` TXT records.** There are three. Each one tells Vercel that some Vercel account may use a marketlube.in address:
  - `vc-domain-verify=marketlube.in,7d39fd87494ddec040e5`: ours, added on 2 Oct 2026 when the site moved. Keep.
  - `vc-domain-verify=www.marketlube.in,7ad7d8d219a1636c95aa`: ours too. It was not in the DNS on 30 Sep 2026 and appeared at the cutover. Keep.
  - `vc-domain-verify=lalsons.marketlube.in,1793aa0cd3d75ff79550`: not ours. It was already there on 2 Oct and was kept on purpose that day. It lets the Vercel account that holds the old Lalsons project serve `lalsons.marketlube.in`, which still answers.
- **GoDaddy, old client subdomains** (audit of 2 Oct 2026, item 34, never done): `lalsons` (live, on another Vercel account), `dsleep`, `hawksee`, `millstore` and `mill-store` (all point at Vercel and serve nothing), `skymark` (points at a server that does not answer).
- **GoDaddy, a second Google verification record** starting `GdtCtaVTHC`: Search Console called it "1 unused verification token" on 4 Oct 2026. The Cowork report of 7 Oct 2026 names its owner as hello@marketlube.in, the company's own Google account, and it may also verify the domain for Google Workspace, so it is not a risk and it stays. (Steps 2e and 2f of Part 3 below are therefore withdrawn: keep both records. The GoDaddy-only prompt, cowork-godaddy-cleanup-2026-10-13.md, is the corrected one.)
- **Vercel:** the site is in the team "RB" (`rb-fc40`). On 30 Sep 2026 Vercel's GitHub connection covered two places: the personal account `althameem99RB` and the organisation `RB-V2`. Before 2 Oct, marketlube.in lived on a different, older Vercel account.
- No Vercel API token was ever created or pasted in the chats.

The prompt below is for Claude in Chrome (Cowork), in the founder's signed-in Chrome.

```text
Clean up who and what has access to my website, marketlube.in. Work in my Chrome, one part at a time, and keep a log.

ACCOUNTS (check the signed-in account at the top right before each part, and stop if it is a different one):
- GitHub: althameem99RB
- Vercel: the team "RB" (rb-fc40), signed in through GitHub althameem99RB / althameem99@gmail.com
- GoDaddy: the account that holds the domain marketlube.in
- Google Search Console: althameem99@gmail.com

HARD RULES
- ASK ME BEFORE EVERY removal or deletion. Show me exactly what will be removed (the name, and the value if it is a DNS record) and wait for my yes. One item at a time.
- Stop at any password, 2FA code or "confirm access" screen and let me type it.
- Never show a token, key or secret in full in your messages: the name and the last 4 characters are enough.
- Change nothing that is not listed here. No setting changes, no plan changes, nothing that costs money.
- NEVER touch these DNS records: the A record "@" (76.76.21.21); the CNAME "www" (cname.vercel-dns.com); every MX record; the SPF TXT on "@" (v=spf1 ...); the DMARC record; the TXT "_vercel" whose value is vc-domain-verify=marketlube.in,7d39fd87494ddec040e5; the TXT google-site-verification that starts KwoCOBNcKD; the records named "send" and "resend._domainkey"; the A record "accounts".
- Never click a phone, email or WhatsApp link.

PART 1: GITHUB
1. Open github.com/althameem99RB/marketlube-website/settings/access. List every collaborator and every pending invitation with their role.
2. Before removing anyone, open github.com/althameem99RB/marketlube-website/activity and read the whole list (all branches). Report every push, branch creation and branch deletion made by anyone other than althameem99RB: who, when, which branch, how many commits. Say in particular who created and pushed the branch "claude/xale-pitchdeck", and filter by the user Arjunliljo to list everything that account did.
3. The collaborator Arjunliljo was removed on 13 Oct 2026. Confirm he is not in the list, and cancel any pending invitation to arjun7180@gmail.com if one is still shown (ask me first).
4. Open Settings > Deploy keys, Settings > Webhooks, and Settings > GitHub Apps (or Integrations). List what is there (name, who added it, when, last used). Remove nothing: report.
5. Open the repositories rb-v2 and reelsbuddy-site on the same account (and any other repository the account owns). For each, list the collaborators. If Arjunliljo is there, ask me before removing him.
6. Open github.com/settings/applications and github.com/settings/installations. List the authorised and installed apps (Vercel, Claude and any other) and which repositories each can reach. Remove nothing: report.
7. Do NOT delete the branch "claude/xale-pitchdeck". Only report its last commit date.

PART 2: VERCEL
1. vercel.com > team RB > Settings > Members. List every member and pending invite with role and join date. Ask me before removing anyone who is not me.
2. Account Settings > Tokens. List each token: name, created, last used, scope, expiry. Never open or copy a token. Tell me which have never been used or were not used in the last 30 days, and ask before deleting any.
3. Account Settings > Authentication (login connections) and team Settings > Integrations (and the Git section). Report which GitHub accounts and organisations Vercel is connected to. I expect althameem99RB and the organisation RB-V2. Report only.
4. For each project in the team (marketlube-redesign, rb-v2, reelsbuddy-site and any other):
   a. Settings > Domains: list every domain and its status. For marketlube-redesign, say exactly which "_vercel" TXT values Vercel asks for or shows as verified for marketlube.in and www.marketlube.in.
   b. Settings > Git: the connected repository, and every Deploy Hook (name, branch, created). Ask before deleting a hook.
   c. Settings > Deployment Protection: is Vercel Authentication on for preview deployments? Report only.
   d. Settings > Environment Variables: the NAMES only, never the values.
5. In marketlube-redesign > Deployments, filter to Preview. Find the deployments built from the branch "claude/xale-pitchdeck". Report their dates, their status and the "created by" name. Do not open the deck and do not delete anything.
6. Search the team's domains for: lalsons.marketlube.in, dsleep.marketlube.in, hawksee.marketlube.in, millstore.marketlube.in, mill-store.marketlube.in. Tell me whether any project in THIS team holds any of them. I expect none.
7. Do NOT sign in to any other Vercel account. The old account that held marketlube.in before 2 Oct 2026 is not needed: deleting the DNS records in Part 3 is what cuts it off.

PART 3: GODADDY (the DNS of marketlube.in)
1. Open the DNS records of marketlube.in. Give me the full table: type, name, value (TXT values cut to the first 40 characters), TTL.
2. These are the candidates to delete. Take them one at a time, show me the record, and wait for my yes:
   a. TXT "_vercel" with the value vc-domain-verify=lalsons.marketlube.in,1793aa0cd3d75ff79550. It lets another Vercel account use our subdomain.
   b. CNAME "lalsons". Ask me first whether the Lalsons page should stay online. If I say delete, delete it together with (a).
   c. CNAME "dsleep", CNAME "hawksee", CNAME "millstore", CNAME "mill-store". They point at Vercel and serve nothing.
   d. A record "skymark". It points at a server that does not answer. Ask me.
   e. TXT "_vercel" with the value vc-domain-verify=www.marketlube.in,7ad7d8d219a1636c95aa. Delete it ONLY if Part 2 step 4a showed that our project does not list this value. If Vercel lists it, keep it.
   f. TXT google-site-verification that starts GdtCtaVTHC. Delete it ONLY after Part 4 step 2 confirms it is the unused one.
3. After each deletion, reload the DNS page and confirm that the records in the NEVER TOUCH list are unchanged.
4. In the GoDaddy account settings, open "Delegate Access" (people who can access my account). List who has access and at what level. Ask me before removing anyone.

PART 4: GOOGLE SEARCH CONSOLE
1. search.google.com/search-console > the property marketlube.in > Settings > Users and permissions. List every user, role and whether they are a verified owner. Ask me before removing anyone.
2. Settings > Ownership verification. List the verification methods and any "unused verification token". Give me the first 10 characters of each token so I can match it to the DNS record in Part 3 step 2f.
3. Repeat step 1 for the URL-prefix property https://www.marketlube.in/ if it is listed.

WHEN YOU FINISH, reply with:
PART A, for me: what you removed (with the time), what you left and why, and anything that needs my decision.
PART B, a table for my developer: GitHub collaborators before and after; every push not made by althameem99RB; Vercel members, tokens (names only), Git connections, domains by project, deploy hooks; the DNS table before and after; Search Console users and tokens (first 10 characters).
Then open https://marketlube.in/ and https://www.marketlube.in/ in new tabs with a hard refresh and tell me the page title of each, to prove the site still answers.
```

After the run: paste Part B back to the build session. It will re-read the DNS and the collaborator list, and record the result in the runbook.
