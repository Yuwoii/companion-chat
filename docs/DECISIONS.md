# Decisions

Newest last. Mark a replaced decision as superseded instead of deleting it.

## Decided

| Date | Decision | By | Reason |
|---|---|---|---|
| 2026-12-22 | The product rules in `CLAUDE.md` are fixed | Owner | Original brief |
| 2026-12-22 | No product code before the design is approved | Owner | Original brief |
| 2026-12-22 | v1 leaves out video, live calls, multiple characters, native apps and live image generation | Owner | Original brief |
| 2026-12-22 | No SessionStart hook yet | Claude | There are no dependencies to install, and project threads do not run repo hooks |
| 2026-12-22 | No project skills or subagents yet | Claude | Nothing repeats often enough to justify one |
| 2026-12-22 | Repo checks are one shell script that CI also runs | Claude | No stack is chosen, so nothing should depend on one |
| 2026-12-22 | Research ran before the persona choice | Claude | It does not depend on the persona, and it changes the design |
| 2026-12-22 | The character is Jonna, the repairer. The name is a working title | Owner | Picked from [three concepts](persona-concepts.md) |
| 2026-12-22 | **The design is approved. Product code may start** | Owner | Answered the approval question with "Approve, start building". Covers the proposals in [DESIGN.md](DESIGN.md), section 1 |
| 2026-12-22 | First real model is Mistral Small 4, not Mistral 5 Flash | Claude | 5 Flash is a preview model, which zero retention does not cover. Same provider, lower price |
| 2026-12-22 | The app refuses to start with adult mode on, with test settings on Vercel, or with a real model but no real moderation in production | Claude | Wrong settings should fail loudly, not run unsafely |

## Open

| Question | State |
|---|---|
| 18+ confirmation for the platonic demo | Approved as the plan. A lawyer must confirm it before a public launch |
| Launch language | Not decided. The demo is built in English |
| Final model | Mistral Small 4 until the owner's blind test |
