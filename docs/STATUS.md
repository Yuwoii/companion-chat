# Status

Last updated: 2026-12-22

## Phase

Phase 3 (build). The first safe-for-work slice works on mock providers. Nothing is public.

## Done

- Phase 1 (setup) and Phase 2 (persona, design, validation). The owner approved the design.
- Engine: her week, mood, friendship stage, seven story days, reply timing and photo choice.
- Chat server: encrypted messages, bursts, delivery, read receipts, limits, usage and cost counting.
- Safety: fixed help screen, likely-minor lock, AI answer, sexual content deflection, output checks.
- Memory with a page to correct, keep and delete. Export, deletion and retention.
- Phone screens: onboarding, chat, memory, settings and help, in light and dark.
- Seven placeholder pictures and one placeholder clip.
- Mistral Small 4 and Mistral moderation behind config, tested only against a fake server.
- CI runs lint, types, unit tests, server tests on two databases, and phone-screen tests.

## Next

1. The owner tries the demo and says what feels off.
2. Test the real model with a Mistral key, then the blind test (step 7 in [DESIGN.md](DESIGN.md), section 15).
3. Then, each on its own: story days 8 to 30, waitlist page, login, push.

## Open for the owner

- Launch language: English, German or both. The safety rules cover English and German, her prompt and lines only English.
- A Mistral key for the first live test. It goes in the environment settings, never in chat.
- A lawyer must confirm the points in DESIGN.md, section 16, before anything goes public.

## Blockers

None for the private demo. Before launch: written approval from the model, voice and payment providers,
and the lawyer's answers.

## Known gaps

- No live model, live moderation, voice or real-device test has been run. Cost figures are estimates.
- The mock writes canned lines, so the demo shows timing and flow, not how good her replies are.
- Local safety rules are keyword lists. They miss indirect wording. The moderation model is the second layer.
- The story stops after seven days. After that she has ordinary days.
- The account is a cookie on one device. Clearing the browser loses access until login exists. Unused accounts
  are removed after 180 days.
- `POST /api/worker` needs a scheduler once hosted. Without it, people who closed the app get their answer when
  they come back, and retention does not run.
- Daily limits reset at midnight UTC.
- She does not text first yet.
