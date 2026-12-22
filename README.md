# companion-chat

Placeholder name. A messenger-style web app where adults chat with one fictional AI character.
The first milestone is a safe-for-work demo with a waitlist.

**Status:** planning. There is no app code yet. See [docs/STATUS.md](docs/STATUS.md).

| Document | Contents |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Product rules, conventions and commands |
| [docs/STATUS.md](docs/STATUS.md) | Done, next and blockers |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decision log |
| [docs/research/launch-research.md](docs/research/launch-research.md) | Prices, provider terms, law, ads, payments and competitors, December 2026 |

## Checks

```bash
bash scripts/check-repo.sh
```

Needs bash, git and jq. No API keys. Continuous integration runs the same script.

## Secrets

Copy `.env.example` to `.env` for local work. Never commit `.env`. The mock providers are the
default, so development and tests need no keys.
