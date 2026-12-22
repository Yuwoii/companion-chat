# Status

Last updated: 2026-12-22

## Phase

Phase 1 (setup) is ready for review. Phase 2 (persona and design) starts with the persona talk.

## Done

- Checked the cloud environment: tools, network, git, browser, Postgres and Redis.
- Added the base files, repo checks and CI.
- Ran the market, price, terms and legal research early: [report](research/launch-research.md),
  with source notes in `docs/research/notes/`.

## Next

1. Agree the persona with the owner, one question at a time. First question: her rough vibe.
   Then offer three concepts (who she is, niche, why text her, texting style with SFW samples,
   flaws, daily life, 30-day arc).
2. Write `docs/PERSONA.md`, `docs/DESIGN.md` and `docs/VALIDATION.md`.
3. Get the owner's approval of the design. Only then scaffold the app.

## Open for the owner

- Which countries the demo opens in, and when the age check happens. See "Open" in
  [DECISIONS.md](DECISIONS.md).
- A lawyer must confirm the start date and scope of New York's Article 48.

## Blockers

- CI has not run yet. GitHub refused to start the job on 2026-12-22 because of the account's
  payment or spending limit. The same checks pass locally. The owner needs to fix it under
  GitHub "Billing & plans", then the job can be re-run.
- Before launch: written approval from the chosen model, voice and payment providers.

## Known gaps

- No live model, voice or device tests have been run. The cost figures are estimates.
- Some findings rest on secondary sources. The report marks them [S].
