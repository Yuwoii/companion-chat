# Design

Status: **approved by the owner on 2026-12-22.** Changes made while building are listed in section 18.
Written 2026-12-22. Facts marked with a note link were checked that day. Estimates are marked **(ours)**.
Related: [persona](PERSONA.md), [validation](VALIDATION.md), [research report](research/launch-research.md).

## 1. Choices to approve

| # | Question | Proposal | Why |
|---|---|---|---|
| 1 | Demo countries | Switzerland first, then the EU. US and UK blocked | See section 8 |
| 2 | Demo content | Platonic and SFW, with memory on | Keeps the core of the product, lowers age and ad risk |
| 3 | Age check in the demo | 18+ confirmation plus minor detection. A real age check before romance, payment or a US launch | A tick box is weak. A lawyer must confirm it is enough for a free platonic demo |
| 4 | Stack | Next.js on Vercel Pro, Postgres and login on Supabase in Zurich | Least work, Swiss data location |
| 5 | Model | Mistral Small 4 as the first real provider, confirmed by a blind test | EU hosting and zero retention on request. Changed from Mistral 5 Flash, see section 18 |
| 6 | Usage | 50 replies a day in the demo, 3,000 a month when paid | Keeps a heavy user under USD 5 |
| 7 | Adult version | A separate deployment, brand, processor and possibly host, later | Stripe and several model providers ban it |

**What I would change in the brief:**
- Memory and feelings are not neutral features. New York's Article 48 restricts them without a real age check.
- "Proactive texts" only work reliably on Android. On iPhone the user must install the app to the Home Screen.
- Credits are left out of the first paid version. One plan is simpler, and Stripe lists seller-run credits as restricted.

## 2. Architecture

```
Browser (PWA)
  | HTTPS                         ^ "something changed" signal, no content
  v                               |
Next.js app on Vercel (Frankfurt) |
  |- API routes: chat, memory, privacy, waitlist
  |- engine/   pure TypeScript: schedule, mood, story, stage, pacing, media picker
  |- safety/   input and output checks, crisis and age rules
  |- providers/ LLM, TTS, moderation, push: one interface and one mock each
  v
Supabase (Zurich): Postgres, login, private file storage, realtime signal
  ^
  |- every 10 seconds, only if jobs are due: call the app's worker route (longer delays and retries)
```

- **The engine is pure code.** It takes state, time and a random seed and returns decisions. It never calls
  a network, so every behaviour can be tested with a fake clock.
- **The database is the source of truth for time.** Delayed messages are rows with a due time. Delays under a
  minute are finished by the request that is already running. Longer ones, and any that were missed, are
  picked up by the 10-second check.
- **Nothing depends on Vercel or Supabase inside `engine/`.** That keeps a later move cheap.

### Stack options

Hosting cost for 100 / 1,000 / 10,000 monthly users, from the [hosting notes](research/notes/hosting_stack.md) **(ours, from list prices)**:

| Option | Cost a month (USD) | For | Against |
|---|---|---|---|
| **Vercel + Supabase Zurich (pick)** | 45 / 71 / 332 | Least work, Swiss database, standard Postgres | Most expensive. Vercel bars "obscene" content |
| Cloudflare | 5 / 6 / 76 | Cheapest. Best policy wording for adult content later | Needs a design around Durable Objects. No Swiss region |
| Hetzner server | 15 / 38 / 105 | Predictable | You patch and back up everything. Terms bar pornographic content |
| Railway | 20 / 52 / 174 | Simple always-on worker | Terms bar "obscene" content |

Vercel's free plan is [non-commercial only](https://vercel.com/legal/terms), so the demo needs Pro.
If the adult version becomes the main plan soon, choose Cloudflare now instead.

**Tools:** TypeScript, Next.js, Drizzle for the database, Zod for validation, Vitest, Playwright. Exact
versions are pinned when the app is scaffolded.

## 3. Data model

| Table | Holds | Kept for |
|---|---|---|
| `users` | id, login or anonymous id, country, language, time zone, age status, consent versions | Until deletion, or 6 months unused |
| `user_keys` | one encryption key per user, itself encrypted by a master key held outside the database | Deleted first on account deletion |
| `messages` | sender, **encrypted** text, status, sent, delivered and read times, media id | 30 days, user can choose 7 or 90 |
| `memories` | **encrypted** short fact, type, source date, pinned flag | Until removed by the user |
| `summaries` | one **encrypted** rolling summary per user | Replaced each time |
| `relationship` | stage, active days | With the account |
| `story_state` | arc, beat, choices made | With the account |
| `character_day` | mood and events for a user's local day, plus the seed | 30 days |
| `jobs` | type, due time, unique key, status, tries. No message text | 7 days after finishing |
| `media` | file, tags, time of day, story beat, licence reference | Permanent |
| `media_seen` | user, media, date | With the account |
| `usage` | replies, tokens, voice seconds and cost per day | 13 months, unlinked from deleted accounts |
| `safety_events` | type and date only, no text and no user id | 13 months |
| `waitlist` | email, price answer, consent, source | Until launch or withdrawal |

The key is deleted with the account, so copies left in backups can no longer be read. The app still has to
decrypt messages to answer them. This is **not** end-to-end encryption, and the privacy notice must say so.

## 4. Message flow

1. The user sends a message. The app checks login, country, limits and length, then stores it.
2. **Input safety check** on the message with recent context. A crisis or likely-minor result leaves the
   normal path (section 9).
3. **Wait for the burst to finish:** about 4 seconds after the last user message, so three quick texts get one answer.
4. **The engine decides** from the schedule and mood: when she reads it, how long she takes, which story beat is
   allowed, which photo tags exist.
5. **Build the prompt:** fixed persona and rules first, then stage, mood, story beat, memories, summary, last 20 messages.
   User text and memories are marked as data, not instructions. Target: 3,000 tokens or less.
6. **The model returns JSON:** `messages[]` (1 to 3), optional `photo_tags`, optional `voice_clip_tag`, and
   optional `memory_candidates`. It cannot change stage, story, limits or prices.
7. **Validate and check the output.** Bad JSON gets one retry, then a prewritten in-character line.
8. **Schedule delivery** as jobs: read receipt, typing indicator, message, pause, next message.
9. The browser gets a signal without content and fetches the new message.

If the user writes again before delivery, unsent parts are cancelled and the reply is made again, at most twice.
Every job has a unique key and an "already done" check, so a repeat run sends nothing twice.

**Pacing (ours):**

| Her state | Reads after | Typing |
|---|---|---|
| Free, evening | 2-20 seconds | About 1 second per 5 characters, 2-12 seconds |
| Working | 20 seconds - 4 minutes | Same |
| Asleep | Answers sleepily once, then in the morning | Same |

- The first conversation always uses the fast row, so a new visitor is not left waiting.
- A "reply without delays" setting turns waiting off. Safety replies are never delayed.
- Delays are never used to sell anything. She is not slower for free users.

## 5. Memory

Three layers: the last 20 messages, one summary of up to 150 words, and up to 40 short facts.

- After about 20 replies, or when the chat goes quiet, one model call updates the summary and proposes facts.
- Code accepts a fact only if it is short, comes from the user's own words and is not in a blocked type.
- **Not stored by default:** health, sexuality, religion, politics, crime, exact address, full names of other
  people. If one matters, she can ask "want me to remember that?" and the user decides.
- A **"What Jonna remembers"** page lists every fact. The user can edit, pin or delete each one, or turn memory off.
- Fact choice for the prompt is by recency, pinned state and word overlap. No vector database in v1.

## 6. Schedule, story and proactive texts

- Her weekly schedule in [PERSONA.md](PERSONA.md) is data. A per-user daily seed adds small variation, so the same day is
  always reproducible in tests.
- The story moves by active days. A beat gives the model facts to mention and never a fixed script, except for
  voice clips and key lines.
- **Proactive texts are off until the user turns them on.** At most one a day, never at night, and they stop
  after two unanswered ones until the user writes again.
- They are about her day or something the user asked about. They are never about the user's absence.
- Notifications say "New message" only. Email is the fallback for people without push, with the same limits.
- On iPhone, push needs the app on the [Home Screen](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).
  The app offers this after a good chat, not at the start.

## 7. Photos and voice

**Photo choice, in code:** take the model's tags, keep only media that fits the time, place and story beat, drop
anything seen, score by matching tags, pick the best with the seeded random. No match means no photo, and the model
is told so in the next prompt. At most two photos a day. Paying never unlocks a "personal" photo mid-chat.

Files are private and served by links that expire. Every item needs a licence reference, or the build fails.
AI-made images and speech carry a visible and machine-readable label. How to mark generated chat text for the EU is an
open lawyer question.

**Voice:** recorded clips first, chosen by tag like photos. Live speech is behind `TTSProvider` and off in the demo.
First candidate: ElevenLabs, because one vendor can make both clips and live notes. Its rules ban
["harmful emotional dependency"](https://elevenlabs.io/use-policy) and are silent on companions, so ask first.

## 8. Countries, age and law

This is a plan, not legal advice. Sources are in the [Swiss](research/notes/legal_switzerland.md),
[EU/UK](research/notes/legal_eu_uk.md) and [US](research/notes/legal_us.md) notes.

| Market | Demo | Needed before opening |
|---|---|---|
| Switzerland | First | Privacy notice, operator details, impact assessment, processor contracts, lawyer check |
| EU | Second | The above, plus an EU representative and a check of the AI Act duties |
| UK | Blocked | A UK representative and an Online Safety Act check |
| US | Blocked | A real age check, crisis reporting, 3-hour notices, state-by-state review |

- **New York Article 48** bars memory across sessions, implied relationships and expressed feelings for users whose age has
  not been checked by an accepted method. The [printed bill](https://nyassembly.gov/leg/?bn=S09051&term=2025&Summary=Y&Actions=Y&Text=Y)
  starts it on 1 January 2027. The sponsor and the Attorney General say June 2027.
- **Blocking** uses the connection's country at sign-up and in each session, a country question, and no US marketing.
  VPN users can get around it. Whether that is enough is a lawyer question.
- **AI notice everywhere, built to the strictest rule found:** a permanent "AI character" label, a notice at each
  session start and every 3 hours of use.
- **Age status** is stored as `declared`, `verified` or `suspected_minor`. Romance, payment and US access require `verified`.
  Only the result is stored, never the ID or face image.
- **Feature switches live on the server** by country and age status: memory, stage, feelings, romance, adult.

**Adult mode** needs all of these, checked in code as well as on paper: verified age, written legal review, moderation tested
for that content, an adult processor contract, and written permission from the model, voice, host and media licensors.

## 9. Safety

| Situation | What happens |
|---|---|
| Possible suicide or self-harm | Jonna pauses. A fixed help screen appears, with a plain, kind message and local contacts. No story, upsell or delay. The user can keep talking in a plain, supportive mode |
| Likely under 18 | Chat pauses until an age check. "Just kidding" does not clear it |
| "Are you real?" | Direct answer that she is an AI, then an offer to continue |
| User says goodbye | One short goodbye. Nothing after it |
| Sexual content in the demo | One light deflection, then a plain "not available here" |
| Abuse of the character | Neutral boundary, then the scene ends. She never pleads |
| Illegal content | Blocked. What must be reported and kept is a lawyer question |

- **Two layers:** a general moderation model, plus our own checks for claims of being human, guilt, clingy goodbyes and
  hints of being under 18. Hard rules are code and fixed text, not only prompt instructions.
- **Fail closed:** if the output check is down, she sends a prewritten line, not an unchecked reply. If the input
  check is down, a local keyword list still triggers the help screen.
- **Swiss contacts to confirm before launch:** [143](https://www.143.ch/en/) for support (its English line is
  0800 143 000, 18:00-23:00), 144 for medical and 117 for police emergencies.
- **Breaks:** a small, skippable note after 60 minutes of continuous use. This is a precaution **(ours)**. No study found
  shows that it works.
- The APA and Samaritans advise against parts of what any companion app does. We must not claim to follow their guidance fully.

## 10. Privacy and security

- Message text, memories and prompts never go to logs, analytics, error reports, job rows, emails or push.
  The logger accepts only listed fields, and a test plants a marker phrase and searches all output for it.
- Export gives a JSON file at once. Deletion is immediate in the live database, and backups lose the key.
- Database rules let each user read only their own rows. Server keys never reach the browser.
- Limits per user and per network address, plus a global daily spend limit that switches to "Jonna is out today".
- Model provider: zero retention requested, no training, data agreement signed. The privacy notice names each provider.
- No ad pixels on the chat. Analytics are our own content-free counts.

## 11. Paid version (later)

- One plan at about USD 12, with a CHF price for Switzerland. No trial and no credits at first.
- A monthly allowance shown in the app, a reminder at 80%, and no automatic extra charges.
- Cancel in two clicks. The user keeps access until the period ends and can still export and delete.
- She never mentions payment. Limits are shown by the app, not in her voice.
- Processor: [Stripe Managed Payments](https://stripe.com/en-ch/managed-payments), only after written approval of the
  product description. It keeps about USD 1.24 of 12 and handles VAT.

## 12. Cost model

Per user and month, USD. All rows are **ours**, from list prices accessed 2026-12-22.

| Use | Replies | Voice notes | Low-cost model | EU model (pick) |
|---|---|---|---|---|
| Light | 300 | 5 | 0.20 | 0.26 |
| Regular | 900 | 15 | 0.59 | 0.78 |
| **Heavy, at the cap** | **3,000** | **60** | **2.01** | **2.68** |
| No cap | 9,000 | 60 | 5.31 | 7.33 |

Hosting comes on top: about USD 0.45-0.90 per user at 100 users, and less with more users.
A heavy user on the EU model therefore costs about **USD 3.60**.

**How a heavy user adds up (EU model):**

| Part | Sum | USD |
|---|---|---|
| Replies | 3,000 x (3,000 in x 0.15 + 80 out x 0.60) / 1M x 1.1 for EU processing | 1.64 |
| Memory | 150 updates x (4,000 in + 400 out), same prices | 0.14 |
| Safety | 6,000 checks x 500 tokens x 0.18 / 1M | 0.54 |
| Live voice | 60 x 150 characters x 0.04 / 1,000 | 0.36 |

- Thinking is switched off, which [Mistral Small 4 supports](https://docs.mistral.ai/capabilities/reasoning). No caching is assumed.
- The low-cost column uses Claude Haiku 5.5 at 0.10 in and 0.50 out. Its own API has no EU processing option.
- The safety price uses hosted Llama Guard 4 as a stand-in, from a secondary source.

**What is left from USD 12:** 10.76 after Stripe, or 8.76 if the price includes 20% VAT. Minus 3.60 for a
heavy user, that is about 7.15 or 5.15. **The USD 1-5 target holds only with the cap.**

**Not included:** age checks (list prices run from USD 0.10 to 1.50 each), art, legal advice, domain, support, tax and failed calls.
**Replace these guesses** with measured tokens after the first 50 users.

## 13. Choosing the model

Evidence on role-play quality is weak, and none was found for German. So before any real user:

1. Write 40 test chats covering Jonna's tone, memory, story, goodbyes, AI questions, minors and crisis.
2. Run Mistral Small 4, Claude Haiku 5.5, Gemma 4 31B and GLM-5.3-Flash through the same prompt.
3. The owner rates replies without seeing the model names. Safety cases must all pass.
4. Take the cheapest model within a small gap of the best, whose terms and data handling fit.

I am a Claude model, so the ratings should be yours, not mine. Mistral's terms are
[silent on companions](research/notes/llm_provider_terms.md). Get written confirmation.

## 14. Tests

| Level | Covers |
|---|---|
| Engine | Schedule, time zones and clock changes, pacing, stages, story, photo choice, all with a fake clock and seed |
| Contracts | Mock and real providers return the same shapes. Bad JSON, timeouts and limits are handled |
| Database | One user cannot read another's rows. Export is complete. Deletion removes the key. Old data expires |
| Safety | Fixed cases for every row in section 9. The mock can be told to return bad replies, so the output check is really tested |
| Privacy | A marker phrase never appears in logs, analytics, jobs, email or push |
| Browser | Playwright on a phone-sized screen: first chat, burst, photo, clip, memory page, export, delete |
| Real model | Run by hand or on a schedule with a key and a spend limit. Never part of normal CI |

CI runs everything except the last row, with no keys and no network.

## 15. Build order after approval

Each step is a small tested commit or pull request.

1. App scaffold, CI, mock providers, database and one phone-screen test.
2. Chat screen with AI label, onboarding, mock replies and delivery jobs.
3. Engine: schedule, mood, pacing, stage and the first seven story days.
4. Safety checks, help screen, limits and the log privacy test.
5. Memory, memory page, export and deletion.
6. Placeholder photos and one placeholder voice clip.
7. One real model behind config, then the blind test.

**The slice is done when** a tester can chat for a simulated week on a phone-sized screen, see one photo, hear one
clip, correct a memory, and delete everything, with all tests passing on mocks. Push, payment, live speech, the public
page and age checks come after that.

## 16. Open questions for a lawyer

1. Is an 18+ confirmation enough for a free, platonic Swiss and EU demo with memory?
2. When does New York's Article 48 start, was its text amended, and is country blocking enough?
3. Which impact assessments, representatives and contracts must exist before the first public user?
4. What is the right legal basis for chats that reveal health or intimate details, also about other people?
5. May the character express moods and liking for the user, and where does prohibited manipulation begin?
6. What must be reported or kept if a user sends illegal content?
7. Sole proprietor or GmbH, given that Swiss data protection fines can hit a person directly?
8. How must AI-generated text be marked under article 50(2) of the EU AI Act in a chat?
9. For later: is erotic text pornography under Swiss law, and which age check is accepted?

## 17. Main risks

| Risk | Response |
|---|---|
| People do not return to one fixed character | Cheap demo with a pass line set in advance |
| A supplier says no after launch | Swappable providers and written approval first |
| The model breaks character or safety rules | Output checks, fixed text, tests on the real model |
| Too few testers outside the US | Widen countries only when their gates are met |
| Laws change quickly | Feature switches by country, dates re-checked before each launch |

## 18. Changes made while building

| Date | Change | Reason |
|---|---|---|
| 2026-12-22 | Mistral Small 4 replaces Mistral 5 Flash as the first real model | Mistral lists 5 Flash as [Public Preview](https://docs.mistral.ai/models/mistral-5-flash), and [zero retention does not cover preview models](https://docs.mistral.ai/admin/monitor-comply/zero-data-retention). Small 4 is a [general release](https://docs.mistral.ai/models/mistral-small-4-0-26-03) and cheaper |
| 2026-12-22 | Delivery uses a "visible from" time on each message instead of one job per message | Fewer moving parts. Only reading and answering need a job |
| 2026-12-22 | The browser asks for news every 1.5 seconds, and that request also runs the user's own due jobs. The 10-second worker covers people who are away | No long-running request and no Supabase account needed yet. Supabase realtime can replace it later |
| 2026-12-22 | The slice uses its own anonymous session cookie. Supabase login comes with the waitlist | Tests need no accounts or keys |
| 2026-12-22 | Tests and local development use PGlite, a Postgres that runs inside Node | No database server to install. The tests can also run against a real Postgres |
| 2026-12-22 | Mood and schedule are calculated, not stored | The same seed and date always give the same result |
| 2026-12-22 | She does not text first in this slice | That needs push and login to be useful |
| 2026-12-22 | A remembered fact is stored only if most of its words appear in the user's own messages | Stops the model from inventing facts about people |
