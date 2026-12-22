# companion-chat

Placeholder name. A messenger-style web app where adults chat with one fictional AI character.
The first milestone is a safe-for-work demo with a waitlist.

**Status:** a private demo that runs on mock providers. Nothing is public. See [docs/STATUS.md](docs/STATUS.md).

| Document | Contents |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Product rules, conventions and commands |
| [docs/STATUS.md](docs/STATUS.md) | Done, next and blockers |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decision log |
| [docs/research/launch-research.md](docs/research/launch-research.md) | Prices, provider terms, law, ads, payments and competitors, December 2026 |

## Run it

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Replies come from a mock, and the in-memory database is empty after a restart.
Needs Node 22.12 or newer. No keys.

To talk to the real model, copy `.env.example` to `.env`, set `LLM_PROVIDER=mistral` and
`MODERATION_PROVIDER=mistral`, and put your Mistral key in `LLM_API_KEY`. Your messages then go to Mistral.

## Checks

```bash
npm run check                      # repo checks, lint, types, unit and server tests
npm run test:e2e -- --trace off    # phone-screen tests, builds first
TEST_DATABASE_URL=postgres://user:pass@localhost:5432/postgres npx vitest run tests/server
```

The last one is optional and uses a real Postgres. It creates a new database for each test file and does not
remove it. The repo checks need bash, git and jq.

## Where things are

| Folder | Contents |
|---|---|
| `src/engine` | Her schedule, mood, story, timing and photo choice. Plain functions, no database |
| `src/content` | Persona prompt, fixed lines, the week, the story and placeholder media |
| `src/safety` | Local rules for crisis, age, sexual content and what she may say |
| `src/providers` | Swappable model, moderation and voice interfaces, each with a mock |
| `src/server` | Messages, jobs, memory, privacy, encryption and limits |
| `src/app`, `src/components` | Web API and screens |

## Secrets

Never commit `.env`. The mock providers are the default, so development and tests need no keys.
