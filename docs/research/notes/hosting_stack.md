# Hosting, database, jobs, storage and email for a small companion chat web app (solo founder, Switzerland)

**All pages below were accessed on 2026-12-22** unless marked otherwise. Provider prices are in the currency shown and exclude VAT/tax. "Not named" means I read the page and found no mention; it is not permission. Policy readings are mine, not legal advice, and no provider was contacted.

## Stack comparison: 100 / 1,000 / 10,000 monthly users

### Takeaway
Cheapest at every size on this model: Cloudflare (about $5 / $6 / $76 a month). Simplest with Swiss-hosted data: Vercel Pro + Supabase Zurich (about $45 / $71 / $332). Hetzner is about $15 / $38 / $105 but you run everything yourself. LLM, moderation, payments and domain costs are excluded, and will probably matter more than hosting.

| Stack | 100 users | 1,000 users | 10,000 users | Fixed base |
|---|---|---|---|---|
| **A. Cloudflare**: Workers Paid + Durable Objects + R2 + Cloudflare Email (beta) + self-hosted Better Auth | $5.00 | $6.35 | $75.56 | $5 |
| **B. Vercel Pro + Supabase Pro (Zurich)** + Supabase Auth + Resend | $45.00 | $70.80 | $331.97 | $45, or $65 once Resend is paid |
| **C. Hetzner VPS** (app, Postgres, worker) + Object Storage + Resend + Better Auth | $14.62 | $38.47 | $105.16 | all server cost is fixed |
| **D. Railway Pro (Amsterdam)**: web + worker + Postgres + bucket + Resend + Better Auth | $20.00 | $51.83 | $173.75 | $20, or $40 with Resend |

### Cost arithmetic (all inferences from the cited prices further down)

**Assumed usage per monthly user. These are my assumptions, not sourced data:**
- 200 messages sent + 200 replies; 20 delayed messages; 600 dynamic requests; 20 page views at 15 asset requests each; 4 emails; 30 MB egress.
- 5 MB of files. 2 KB stored per message including indexes, 12 months kept. So stored chat = users x 400 x 2 KB x 12 = 0.96 / 9.6 / 96 GB. A new app starts far below the 12-month figure.
- Each AI reply holds a server connection open for 10 seconds. CPU per request: 7 ms (Cloudflare), 50 ms (Vercel).

| Volume | 100 | 1,000 | 10,000 |
|---|---|---|---|
| Dynamic requests | 60k | 600k | 6M |
| AI replies incl. delayed | 22k | 220k | 2.2M |
| Delayed jobs | 2k | 20k | 200k |
| Emails | 400 | 4k | 40k |
| Files / egress | 0.5 / 3 GB | 5 / 30 GB | 50 / 300 GB |

**A. Cloudflare**
- 100: $5 fixed; everything else is inside allowances.
- 1,000: $5 + storage (9.6 - 5 GB, rounded up to 5 x $0.20 = $1.00) + email (1,000 over 3,000 x $0.35/1,000 = $0.35) = **$6.35**.
- 10,000: $5 fixed + $70.56 variable:
  - Worker CPU: (6.2M x 7 ms = 43.4M ms - 30M) x $0.02/M = $0.27
  - Durable Object requests: 6.2M - 1M, rounded up to 6M x $0.15 = $0.90
  - Durable Object duration: 2.2M x 10 s x 0.128 GB = 2.816M GB-s - 0.4M, rounded up to 3M x $12.50 = $37.50
  - Chat storage: (96 - 5) x $0.20 = $18.20
  - R2: (50 - 10) x $0.0185 = $0.74
  - Email: 37,000 x $0.35/1,000 = $12.95
- Biggest lever: stream replies from a plain Worker (no duration charge) instead of through the Durable Object and the $37.50 largely disappears.
- With Resend instead of beta Cloudflare Email: $5.00 / $26.00 / $82.61.

**B. Vercel + Supabase**
- 100: $20 + $25; Vercel usage about $2 is inside the $20 credit; Resend free = **$45**.
- 1,000: $45 + Vercel usage above credit ($20.60 - $20 = $0.60) + Supabase Small compute ($15 - $10 credit = $5) + disk (1.6 GB x $0.125 = $0.20) + Resend $20 = **$70.80**.
- 10,000: $45 + $286.97:
  - Vercel memory: 2.2M x 10 s / 3,600 = 6,111 h x 2 GB x $0.0152 = $185.78
  - CPU: 86.1 h x $0.184 = $15.84; invocations: 6.2M x $0.60/M = $3.72; queue operations: 0.8M x $0.78/M = $0.62
  - Total usage $205.97 less $20 credit = $185.97
  - CDN: about 9M requests needs the $20 tier (10M)
  - Supabase Medium compute $60 - $10 = $50; disk 88 GB x $0.125 = $11; Resend $20
- The memory line is an **upper bound**: it assumes one reply per function instance. Vercel can run several requests in one instance, which would cut it; I did not measure by how much.

**C. Hetzner** (converted at 1 EUR = 1.0690 USD; [ECB daily rate, 2026-12-22](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml))
- 100: CX23 EUR 5.99 x 1.2 (backups) + Object Storage EUR 6.49 = EUR 13.68 = **$14.62**.
- 1,000: CX33 EUR 8.99 x 1.2 + 6.49 = EUR 17.28 = $18.47 + Resend $20 = **$38.47**.
- 10,000: two CPX32 (app, database) 2 x EUR 30.49 x 1.2 + 6.49 = EUR 79.67 = $85.16 + Resend $20 = **$105.16**.
- Excludes your own time for patching, monitoring, database recovery and security. Server sizes are my estimates, not load-tested.

**D. Railway** (sizes are my estimates, not load-tested)
- 100: 1.25 GB RAM $12.50 + 0.15 vCPU $3 + 5 GB volume $0.75 + egress/files $0.16 = $16.41, inside the $20 included = **$20**.
- 1,000: 2 GB $20 + 0.4 vCPU $8 + 15 GB $2.25 + egress $1.50 + files $0.07 = $31.82, + Resend $20 = **$51.83** (rounding).
- 10,000: 8 GB $80 + 2 vCPU $40 + 120 GB $18 + egress $15 + files $0.75 = $153.75, + Resend $20 = **$173.75**.

### Inferences
- For a solo founder, B is the least work and the only one here with the main database in Switzerland. A is far cheaper but means designing around Durable Objects.
- D1's hard 10 GB per-database cap would be hit by this model at roughly 1,000 users after about a year, so on Cloudflare plan for one small Durable Object database per user, not one shared D1.
- C has the best price predictability but the clearest written bar on later adult content.

### Gaps
- No load testing; usage figures are assumptions. Replace them with real numbers after the first month.
- Log/observability charges not modelled. Cloudflare changed Workers Logs pricing from 2026-12-01 ([Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)).

## Prices, free tiers, commercial use, and fit for delayed jobs

### Takeaway
Do not launch commercially on Vercel's free plan: its terms limit it to personal or non-commercial use. For "send this 7 minutes from now", the best fits are Cloudflare Durable Object alarms or Queues, a Vercel Queue delay (beta), QStash, or a due-jobs table polled by an always-on worker. Ordinary cron alone is a poor fit on Railway.

### Cited Findings

**Vercel**
- Hobby: "personal or non-commercial use" only; Vercel may remove projects without notice. — [Terms, section 4](https://vercel.com/legal/terms)
- On Hobby and trial Pro, Vercel may use your content for AI model training unless you opt out; on paid Pro it is off by default. — [Terms](https://vercel.com/legal/terms)
- Pro: $20/month, one deploying seat, $20 usage credit, 1M CDN requests and 1 TB transfer included. — [Pro plan](https://vercel.com/docs/plans/pro-plan)
- CDN tiers above that: $20 for 10M requests, $100 for 50M. — [Flat Rate CDN](https://vercel.com/docs/pricing/flat-rate-cdn)
- Frankfurt: CPU $0.184/hour, memory $0.0152/GB-hour; queue operations $0.78/M. — [Frankfurt pricing](https://vercel.com/docs/pricing/regional-pricing/fra1). Invocations $0.60/M. — [Fair use page](https://vercel.com/docs/limits/fair-use-guidelines)
- Default function memory is 2 GB. — [Function memory](https://vercel.com/docs/functions/configuring-functions/memory)
- Blob storage: $0.023/GB. — [Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing)
- **Queues** accept a per-message delay from 0 seconds to 7 days. — [Queue limits](https://vercel.com/docs/queues/pricing). Queues are in beta on all plans. — [Queues](https://vercel.com/docs/queues)
- **Schedules** (beta) support one-time runs, with 1-15 minutes of jitter on Pro and always 15 on Hobby. — [Schedule limits](https://vercel.com/docs/schedules/limits). So a "7 minute" message could arrive a minute or more late; Queues suit it better.
- Old Cron Jobs: once per day on Hobby, once per minute on Pro; now labelled legacy. — [Cron pricing](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)

**Cloudflare**
- Workers Free: 100,000 requests/day, 10 ms CPU each. Paid: $5/month minimum, 10M requests and 30M CPU-ms included, then $0.30/M and $0.02/M ms; no egress charge. Static asset requests are free. — [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- Pages Functions are billed as Workers. — [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- D1: free 5M rows read/day, 100k written/day, 5 GB. Paid 25B read and 50M written/month, 5 GB, then $0.75/GB. — [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/). Max 10 GB per database (500 MB on Free), cannot be raised. — [D1 limits](https://developers.cloudflare.com/d1/platform/limits/)
- R2: 10 GB, 1M writes and 10M reads/month free; egress free. Storage is $0.0185/GB for new subscriptions from 2027-01-01; those started earlier keep $0.015 until 2027-03-15. — [R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- Durable Objects (paid): 1M requests then $0.15/M; 400,000 GB-s then $12.50/M; SQLite storage 5 GB then $0.20/GB. The free plan also includes SQLite-backed objects. — [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)
- **Alarms** run at least once and are retried automatically. Each object holds one alarm at a time, so store a list of due events and reset the alarm. — [Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/)
- **Queues** can delay a message up to 24 hours. — [Queue delays](https://developers.cloudflare.com/queues/configuration/batching-retries/). 1M operations/month included on Paid, then $0.40/M; about 3 operations per message. — [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)

**Supabase**
- Free: 500 MB database, 1 GB files, 5 GB egress, 50,000 monthly auth users, no backups, paused after 1 week of inactivity. — [Pricing](https://supabase.com/pricing)
- Pro: from $25/month: 100,000 auth users, 8 GB disk (then $0.125/GB), 250 GB egress (then $0.09), 100 GB files (then $0.0213), 7 days of daily backups, $10 compute credit. Compute: Micro $10, Small $15, Medium $60. Spend cap on by default. — [Pricing](https://supabase.com/pricing)
- Realtime on Pro: 500 peak connections (then $10 per 1,000) and 5M messages/month (then $2.50/M). — [Pricing](https://supabase.com/pricing)
- **Cron** can run as often as every second and call an Edge Function; at most 8 concurrent jobs recommended. — [Cron](https://supabase.com/docs/guides/cron). Pattern: store due time in a table, poll every 10-30 seconds.
- The built-in email sender is not meant for production; you need your own SMTP provider. — [Custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)

**Neon**
- Free: 100 compute-hours and 1 GB per project, 5 GB egress. Launch: no monthly minimum, $0.106/compute-hour, $0.35/GB-month, 500 GB egress. Sleeps after 5 idle minutes; can be disabled on Launch. — [Pricing](https://neon.com/pricing)
- Managed Better Auth included: up to 60k monthly users on Free, 1M on Launch. — [Pricing](https://neon.com/pricing)
- Always-on at the smallest size: 730 h x 0.25 x $0.106 = $19.35/month plus storage (my arithmetic). Constant polling for due jobs keeps it awake, so budget for this.

**Fly.io**
- No platform fee; Free plan gives $5 usage/month with a card. 512 MB machine $3.69, 1 GB $6.70 (US price; the 1 GB machine is $7.73 in Frankfurt). Egress $0.02/GB. — [Pricing](https://docs.fly.io/about/pricing)
- Managed Postgres: Developer $4 (5 GB), Basic $38 + $0.28/GB. — [Pricing](https://docs.fly.io/about/pricing), [Managed Postgres](https://docs.fly.io/postgres)
- Always-on machines can run your own job worker, so delayed messages work.

**Railway**
- Free $0 with $5 usage; Hobby $5 "personal projects"; Pro $20 with $20 usage. RAM $10/GB, CPU $20/vCPU, volume $0.15/GB, egress $0.05/GB. — [Plans](https://docs.railway.com/pricing/plans)
- Terms allow "internal, personal, and/or business use". — [Terms](https://railway.com/legal/terms). I found no separate commercial ban on Free or Hobby.
- Buckets $0.015/GB-month with free egress. — [Buckets](https://docs.railway.com/storage-buckets)
- **Cron is unsuitable**: runs at least 5 minutes apart and may slip by a few minutes. — [Cron jobs](https://docs.railway.com/cron-jobs). Use an always-on worker.

**Render**
- Workspace: Hobby $0, Pro $25. Paid web service or worker from $7; Postgres from $6 (256 MB) or $19 (1 GB); cron from $1. — [Pricing](https://render.com/pricing)
- Free services: "Do not use them for production applications". They sleep after 15 minutes and free Postgres expires after 30 days. — [Free limits](https://render.com/docs/free)
- Small always-on set-up: web $7 + worker $7 + Postgres $19 = **$33/month** (my arithmetic, Hobby workspace).

**Hetzner**
- CX23 (2 vCPU, 4 GB) EUR 5.99; CX33 (4 vCPU, 8 GB) EUR 8.99, IPv4 included, 20 TB traffic in EU. Hetzner says these are for test environments and smaller projects and that supply is limited; the page also carries "currently unavailable" text, so check stock. — [Cost-optimized](https://www.hetzner.com/cloud/cost-optimized/)
- Regular line: CPX22 (4 GB) from EUR 16.99; CPX32 (8 GB, 160 GB disk) from EUR 30.49. — [Regular performance](https://www.hetzner.com/cloud/regular-performance/)
- Backups cost 20% of the server price. — [Billing FAQ](https://docs.hetzner.com/cloud/billing/faq/)
- Object Storage: EUR 6.49/month including 1 TB storage and 1 TB egress. — [Object Storage](https://www.hetzner.com/storage/object-storage/)
- Delayed jobs work with your own worker and a due-jobs table. No free tier found.

**Upstash QStash (add-on for any stack)**
- 1,000 messages/day free, then $1 per 100,000; maximum delay 7 days free, 1 year pay-as-you-go. — [QStash pricing](https://upstash.com/pricing/qstash). EU region available. — [Regions](https://upstash.com/docs/qstash/howto/multi-region)

| Free tier | Commercial use? |
|---|---|
| Vercel Hobby | **No** |
| Cloudflare Workers Free, Supabase Free, Neon Free, Fly Free | No ban found on the pages read |
| Railway Free | Business use allowed in general terms; plan is aimed at small sleeping apps |
| Render Free | Not banned, but Render says not for production |

### Inferences
- Make every delayed send idempotent (unique job ID, "already sent" check): Cloudflare alarms and Vercel Schedules can both deliver more than once.
- Because Vercel Queues and Schedules are beta, keep the due time in your database so you can switch schedulers.

### Gaps
- "No ban found" for Cloudflare, Supabase, Neon and Fly free tiers rests on the pages read, not on written confirmation.

## Acceptable use: companion chat now, legal adult content later

### Takeaway
None of the policies I read bans companion chat as a category. For legal adult content later, no provider gives written permission. Hetzner and Fly.io have the clearest contrary wording and Vercel and Railway have broad "obscene" clauses. Cloudflare, Supabase, Neon and Render do not name legal adult content, but most keep wide discretion. Get written confirmation before building for it.

### Cited Findings
| Provider | Wording that matters | My reading: adult later |
|---|---|---|
| Hetzner | Bars content that violates rights or law, "in particular... pornographic or obscene material". — [Terms 8.2](https://www.hetzner.com/legal/terms-and-conditions/) | Avoid |
| Fly.io | Customer warrants hosted data is not "obscene, pornographic or unlawful". — [Terms, 2026-04-29](https://fly.io/legal/terms-of-service/). The shorter [use policy](https://fly.io/legal/acceptable-use-policy/) names only revenge pornography. | Avoid |
| Vercel | Bars "offensive, obscene, graphic" and "sexually exploitative" content; non-Enterprise customers may not use a service for an "objectionable purpose". — [Policy, 2026-04-21](https://vercel.com/legal/acceptable-use-policy) | High risk |
| Railway | Terms bar "obscene, or otherwise objectionable" content. — [Terms](https://railway.com/legal/terms). The [use policy](https://railway.com/legal/acceptable-use) names non-consensual intimate imagery and says to ask if unsure. | High risk; ask |
| Render | Bars "otherwise objectionable content", at its sole discretion. — [Policy, 2025-08-22](https://render.com/acceptable-use) | Unclear; ask |
| Supabase | Legal adult content not named. Bars non-consensual sexual imagery and jailbreaking third-party AI models; may act on "reputational" risk. — [Policy](https://supabase.com/aup) | Possible; ask |
| Neon | Defers to Databricks. — [Neon policy](https://neon.com/docs/security/acceptable-use-policy). That policy does not name adult content; bars unlawful, deceptive "or similarly objectionable" activity. — [Databricks policy](https://www.databricks.com/legal/acceptable-use-policy) | Possible; ask |
| Cloudflare | Bars illegal content; may remove hosted content it judges "illegal, harmful", listing child exploitation, rights violations, sensitive personal data, violence, fraud and malware. Legal adult content not named. — [Terms 2.7](https://www.cloudflare.com/terms/), [Developer Platform terms](https://www.cloudflare.com/service-specific-terms-developer-platform/) | Best textual fit; ask |
| Upstash | Bars "sexually obscene content". — [Terms](https://upstash.com/trust/terms.pdf) | Avoid putting content in payloads |

- Vercel's AI-specific rules (for its own AI services) bar presenting output as human-generated, services directed at children, and personal data of children under 13 or the local digital-consent age. — [Policy section 3](https://vercel.com/legal/acceptable-use-policy)
- Clerk bars storing personal data of users under 16 without evidence of parental consent. — [Clerk terms](https://clerk.com/legal/standard-terms)
- Resend bans pornographic or sexually explicit **email content**, and businesses it considers exploitative or "high risk"; it does not pre-approve use cases. — [Policy, 2026-12-09](https://resend.com/legal/acceptable-use)
- Postmark may refuse businesses or services involving pornography or sexually explicit content. — [Terms](https://postmarkapp.com/terms-of-service)

### Inferences
- If adult content is a real possibility, Cloudflare (compute, storage) is the lowest-regret choice on policy text. Supabase or Neon are plausible databases.
- Keep emails free of message previews, and send only IDs through queues.
- LLM, image-model and payment providers may be stricter than hosts; that was outside this assignment.

### Gaps
- No provider was asked, and I found no reliable public record of how any of them treats legal adult AI companion apps.
- The Cloudflare AI Acceptable Use Policy URL I tried returned 404, so its rules for Workers AI and AI Gateway are **unverified**.

## Data regions and data processing agreements

### Takeaway
Of the providers checked, only Supabase offers a Swiss region (Zurich). Every host has an EU location, and all offer some form of data processing agreement (DPA).

### Cited Findings
| Provider | Region | DPA |
|---|---|---|
| Supabase | **Zurich (eu-central-2)**, Frankfurt, Ireland, Paris, Stockholm, London. — [Regions](https://supabase.com/docs/guides/platform/regions) | Yes, names the Swiss data protection act. — [DPA](https://supabase.com/legal/customer-resources/data-processing-addendum) |
| Vercel | Frankfurt, Paris, Dublin, Stockholm, London; no Swiss compute region listed. — [Regions](https://vercel.com/docs/regions) | Yes, covers Swiss transfers. — [DPA, 2026-03-17](https://vercel.com/legal/dpa) |
| Cloudflare | EU jurisdiction setting for [Durable Objects](https://developers.cloudflare.com/durable-objects/reference/data-location/), [D1](https://developers.cloudflare.com/d1/configuration/data-location/) (at creation only) and [R2](https://developers.cloudflare.com/r2/reference/data-location/). Workers themselves may still run anywhere. | Yes, version 6.4 covers Swiss transfers. — [DPA](https://www.cloudflare.com/cloudflare-customer-dpa/) |
| Neon | Frankfurt, London. — [Regions](https://neon.com/docs/introduction/regions) | Referenced in [platform terms](https://neon.com/platform-terms); Swiss wording unverified |
| Fly.io | Frankfurt, Amsterdam, Paris, Stockholm, London; Managed Postgres in the first two and London. — [Regions](https://docs.fly.io/reference/regions) | Pre-signed, on request. — [Documents](https://fly.io/documents) |
| Railway | Amsterdam. — [Regions](https://docs.railway.com/deployments/regions) | Yes, references the Swiss-U.S. framework. — [DPA](https://railway.com/legal/dpa) |
| Render | Frankfurt. — [Regions](https://render.com/docs/regions) | Yes, references the Swiss-U.S. framework. — [DPA](https://render.com/dpa) |
| Hetzner | Nuremberg, Falkenstein, Helsinki. — [Cloud](https://www.hetzner.com/cloud/cost-optimized/) | Concluded in the customer account. — [Data protection](https://docs.hetzner.com/general/company-and-policy/data-protection-at-hetzner/) |

- Supabase warns that backups, logs, Edge Function execution and sub-processors can still affect where data goes, whatever region you choose. — [GDPR guide](https://supabase.com/docs/guides/security/gdpr-compliance)
- Resend stores all account data and email logs in the United States even when sending from Ireland. — [Regions](https://resend.com/docs/dashboard/domains/regions)
- Postmark's servers are in the US, with no plan to add EU ones; content is kept 45 days. — [EU data page](https://postmarkapp.com/eu-privacy)
- Clerk's DPA covers Swiss data and relies on the Data Privacy Framework. — [DPA](https://clerk.com/legal/dpa)

### Inferences
- For stack B, put Vercel functions in Frankfurt or Paris next to Zurich data.
- All US-headquartered providers here remain US companies whatever the region; Hetzner is the exception in this set.

### Gaps
- Swiss-owned hosts (for example Infomaniak or Exoscale) were not compared.
- Whether chats count as sensitive personal data, and what follows from that, needs a legal check.

## Email, login and analytics

### Takeaway
Start with Resend (free to 3,000 emails a month) or Cloudflare Email if on Cloudflare. Use the login that comes with the stack: Supabase Auth, or free open-source Better Auth. Privacy-friendly analytics can be free, or about $9 a month.

### Cited Findings

**Email**
- Resend: free 3,000/month, max 100/day; Pro $20 for 50,000, then $0.90/1,000. — [Pricing](https://resend.com/pricing.md)
- Postmark: free 100/month; Basic $15 for 10,000, then $1.80/1,000. — [Pricing](https://postmarkapp.com/pricing). At 40,000 emails on Basic: $15 + 30 x $1.80 = $69 (my arithmetic; a larger plan may be cheaper, unverified).
- Cloudflare Email: needs Workers Paid; 3,000/month included, then $0.35/1,000; sending is labelled beta. — [Pricing](https://developers.cloudflare.com/email-service/platform/pricing/). Transactional mail only. — [Terms](https://www.cloudflare.com/service-specific-terms-developer-platform/)

**Login**
- Clerk: free to 50,000 monthly retained users per app; Pro $25/month ($20 billed annually), then $0.02 each. Multi-factor login and removing Clerk branding need Pro. — [Pricing](https://clerk.com/pricing)
- Better Auth: framework free and open source; optional managed dashboard $0 or $20/month. — [Pricing](https://better-auth.com/pricing)
- Supabase Auth: included, 50,000 users on Free and 100,000 on Pro. — [Pricing](https://supabase.com/pricing)

**Analytics**
| Tool | Price | Privacy and hosting |
|---|---|---|
| Cloudflare Web Analytics | Free | No cookies or local storage. — [Page](https://www.cloudflare.com/web-analytics/) |
| Umami Cloud | Free to 100K events/month; Pro $20 for 1M. — [Pricing](https://umami.is/pricing) | US and EU servers; can be self-hosted free |
| Plausible | From $9/month for 10k page views, one site. — [Site](https://plausible.io/) | No cookies; made and hosted in the EU |
| Simple Analytics | Free with 1 month history and a badge; paid from $20/month at 100k views. — [Pricing](https://www.simpleanalytics.com/pricing) | No cookies; EU-hosted |
| Fathom | $15/month to 100,000 views, $25 to 200,000. — [Pricing](https://usefathom.com/pricing) | EU data isolation |
| GoatCounter | Free for reasonable use, including small businesses. — [Site](https://www.goatcounter.com/) | No GDPR notice needed, by its own claim |

### Inferences
- Login at these sizes costs $0 with any of the three options, so choose on data location and lock-in, not price.
- Assumed page views are 2k / 20k / 200k a month. Analytics is not in the stack totals: add $0 with Cloudflare Web Analytics, or $20 at 10,000 users with Umami Pro.
- Never send chat text to analytics; page paths should not contain companion names or conversation IDs.

### Gaps
- Plausible's prices above 10k page views were not captured (slider on the page).
- "No consent banner needed" is each vendor's claim; not checked against Swiss law.
