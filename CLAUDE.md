# Companion chat (placeholder name)

A messenger-style web app where adults chat with one fictional AI character.
First milestone: a SFW demo with a waitlist.

Start every session by reading `docs/STATUS.md`, then `docs/DECISIONS.md`.

## Phase gate

The owner approved `docs/DESIGN.md` on 2026-12-22. Build in the order of its section 15.
Going public, payments, adult mode or opening a new country each need a new approval from the owner.

## Product rules (fixed by the owner)

- The character is fictional and clearly 25+ in age, looks, voice and story. No school or
  childlike framing. No real-person lookalikes or voice clones.
- Say she is an AI in onboarding, in the chat UI and in ads. She never claims to be human
  when sincerely asked.
- No guilt-tripping or manufactured distress to drive payments or stop someone leaving.
- Ship spending limits, easy cancellation, data export and data deletion.
- Never generate sexual images. Use neutral placeholders. Final media needs a licence and
  documented consent that covers AI/chatbot use.
- `ADULT_MODE_ENABLED` stays `false` until age verification, legal review, moderation and an
  adult-friendly payment processor are all in place.
- Chats are highly sensitive: minimal retention, and no message content in logs, analytics,
  error reports or push notifications.
- LLM and TTS sit behind swappable interfaces. Use only providers whose terms allow the
  content. Never use the owner's Claude subscription as the app backend.

## Commands

- `bash scripts/check-repo.sh`: repo checks (required files, secrets, JSON, doc links). CI runs it.
- `npm ci`, then `npm run dev` (mock providers, in-memory database, no keys).
- `npm run check`: repo checks, lint, types and unit tests. `npm run test:e2e`: phone-screen tests (builds first).
- `npm run db:generate` after changing `src/server/schema.ts`. `npm run db:migrate` for a real Postgres.

## Conventions

- Small tested commits. Work on a branch and open a pull request, never push to `main`.
- Tests run with no API keys and no network, using mock LLM and TTS providers.
- Never commit secrets or ask for them in chat. Put new variable names in `.env.example`, blank.
- Prices, provider terms and laws need a primary-source link and an access date. Write open
  legal points as questions for a lawyer. Do not guess.
- UI work: check it on a mobile viewport in a real browser before calling it done.
- Update `docs/STATUS.md` in the same commit as the work. Log lasting choices in `docs/DECISIONS.md`.

## Session limits (checked 2026-12-22)

- The VM is temporary. Only pushed work survives, so push after each finished step.
- Project threads load this file but ignore hooks, permission rules and `env` in
  `.claude/settings.json`. Install dependencies by hand there (`npm ci` or equivalent).
- Default Node is 22. Node 24 is at `/opt/node24/bin`. Postgres and Redis are installed but
  stopped: `service postgresql start`, `service redis-server start`. Docker's daemon is not running.
- Chromium and Playwright are preinstalled. Do not run `playwright install`.
- The owner's home server is unreachable from here. Ask if something from it is needed.
