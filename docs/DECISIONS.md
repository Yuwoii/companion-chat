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

## Open

The proposals wait for approval in [DESIGN.md](DESIGN.md), section 1. They are not decisions yet.

| Question | Proposal |
|---|---|
| Demo countries | Switzerland, then the EU. US and UK blocked |
| Age check | 18+ confirmation for the platonic demo, a real check before romance, payment or the US. The research report suggested a real check before memory for everyone, so a lawyer must confirm this lighter version |
| Stack | Next.js on Vercel Pro, Supabase in Zurich |
| Model | Mistral 5 Flash first, confirmed by a blind test |
| Usage cap | 50 replies a day in the demo, 3,000 a month when paid |
| Adult version | Separate deployment and suppliers, later |
| Launch language | Not proposed yet. The owner decides |
