# Cowork prompt: GoDaddy DNS clean-up for marketlube.in, 13 Oct 2026

The GoDaddy part of [cowork-access-cleanup-2026-10-13.md](cowork-access-cleanup-2026-10-13.md), on its own, as the founder asked on 13 Oct 2026 (the GitHub collaborator is already removed, and no other Vercel login is needed).

Two facts were corrected from the chat history before this was written, so this prompt is safer than the first one:

- **The `_vercel` record for `www.marketlube.in` is ours.** On 30 Sep 2026 the DNS held one `_vercel` record only, the one for `lalsons`. The records for `marketlube.in` and `www.marketlube.in` were added at the cutover on 2 Oct. Both stay.
- **The second Google verification record (starts `GdtCtaVTHC`) is not a stranger's.** Search Console lists it as an unused ownership token, and the Cowork report of 7 Oct 2026 names its owner: hello@marketlube.in, the company's own Google account. It may also be the record that verifies the domain for Google Workspace mail. It stays.

**Changed the same night (founder, 13 Oct 2026): the old project subdomains stay.** "they are the projects we did, they will help for seo". Read on 13 Oct: `lalsons` loads (certificate valid to Dec 2026); `dsleep`, `hawksee` and `millstore` have certificates that expired in June to August 2025, so browsers show a security warning; `mill-store` answers 404; `skymark` does not answer. A page that does not load gives search engines nothing, so the useful step is to bring each project back online under a Vercel team the founder controls and to give it a work page on marketlube.in, not to delete its record. The one record still worth removing is `skymark`, an address pointing at a single server that no longer answers: if that server address is ever given to someone else, their site would appear on our subdomain.

```text
Clean up old DNS records for my domain marketlube.in in GoDaddy. Work in my Chrome and keep a log.

ACCOUNT: GoDaddy, the account that holds marketlube.in. Check the signed-in account first and stop if marketlube.in is not in it.

HARD RULES
- ASK ME BEFORE EVERY deletion. Show me the record exactly (type, name, value) and wait for my yes. One record at a time.
- Stop at any password, 2FA code or "confirm" screen and let me type it.
- Only DELETE the records listed in Part 2. Never edit a record, never add one, never change nameservers, forwarding, or any other setting. Nothing that costs money.
- NEVER TOUCH these records, whatever else you see:
  - A record "@" = 76.76.21.21
  - CNAME "www" = cname.vercel-dns.com
  - every MX record
  - TXT "@" that starts v=spf1
  - the DMARC record (_dmarc)
  - BOTH TXT google-site-verification records on "@" (one starts KwoCOBNcKD, one starts GdtCtaVTHC)
  - TXT "_vercel" = vc-domain-verify=marketlube.in,7d39fd87494ddec040e5
  - TXT "_vercel" = vc-domain-verify=www.marketlube.in,7ad7d8d219a1636c95aa
  - the records named "send" and "resend._domainkey"
  - A record "accounts"
  - any record whose name contains "_spfm", "_domainkey" or "_dmarc"
- If a record I ask you to delete looks different from what I describe (another value, another type), do not delete it: show it to me.

PART 1: READ
1. Open GoDaddy > My Products > marketlube.in > DNS (Manage DNS).
2. Give me the full table of records: type, name, value (cut TXT values to the first 45 characters), TTL. Count them.
3. Mark each record as KEEP (it is in the list above), DELETE CANDIDATE (it is in Part 2) or UNKNOWN (neither). Do nothing with UNKNOWN records: just list them for me.

PART 2: OLD PROJECT SUBDOMAINS (delete nothing here unless I say so in this chat)
The records "lalsons", "dsleep", "hawksee", "millstore" and "mill-store" (CNAME to cname.vercel-dns.com) and the TXT record "_vercel" for lalsons belong to past client projects. KEEP ALL OF THEM: I may bring those projects back online. Only report each record as it is.
1. A record "skymark" (points to 13.202.189.176, a server that does not answer). Ask me whether that server is still ours. Delete this one record only if I say it is not.

PART 3: CHECK
1. Reload the DNS page. Give me the table again and confirm that every record in the NEVER TOUCH list is still there, unchanged. Say the count before and after.
2. Open https://marketlube.in/ and https://www.marketlube.in/ in new tabs with a hard refresh and tell me the page title of each.
3. Do not test email by sending anything. Just confirm the MX records are unchanged.

PART 4: WHO CAN GET INTO THIS GODADDY ACCOUNT (report only)
1. Open Account Settings > Delegate Access. List everyone under "People who can access my account" and their access level, and everyone under "Accounts I can access". Remove nobody: ask me.
2. Open Account Settings > Login & PIN (or Security). Tell me whether 2-step verification is on. Change nothing.

WHEN YOU FINISH, reply with: the records you deleted (with the time), the records you left and why, the UNKNOWN records, the before and after tables, who has delegate access, and whether 2-step verification is on.
```

After the run: tell the build session it is done. It re-reads the public DNS (read only) and records the result in the runbook.
