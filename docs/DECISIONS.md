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

## Open

These come from the [research report](research/launch-research.md). Recommendations are not decisions.

| Question | Recommendation |
|---|---|
| Demo countries | Block the US at first. New York's Article 48 bars cross-session memory, relationship talk and expressed feelings without a real age check. Its start date is disputed: 1 January or June 2027 |
| Age check timing | Before memory, relationship progression or romance |
| Usage cap | About 3,000 replies a month, to stay under USD 5 |
| Adult version | Treat it as a separate product, with its own processor and suppliers |
| Return test | 52 demo users from all sources, pass at 6 or more returning. USD 100-200 of ads alone is too little |
| Character art | Original illustration with a written rights assignment |
| Stack | To be chosen in `DESIGN.md` |
