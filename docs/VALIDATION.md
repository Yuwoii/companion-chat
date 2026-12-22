# Validation plan

Goal: find out cheaply whether adults come back to Jonna after a week. Sources and dates are in the
[research report](research/launch-research.md) and [channel notes](research/notes/ad_channels.md), all
accessed 2026-12-22. Numbers marked **(ours)** are choices or estimates, not sourced facts.

## What changes from the brief

- **Chat first, waitlist second.** [Show HN](https://news.ycombinator.com/showhn.html) rejects sign-up
  pages, and [Product Hunt](https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines)
  does not feature waitlists without immediate access.
- **USD 100-200 of ads cannot measure 7-day return.** It buys roughly 30-100 demo users **(ours)**.
  Free channels have to supply most of them.

## The page

One page, one action: start chatting.

- **Headline:** "Jonna fixes old radios. She also texts back."
- **Line under it:** "She's a fictional character played by an AI. Free demo, adults only."
- **Shown:** a short real chat sample and one workshop picture.
- **Button:** "Say hi"
- **Before the first chat:** 18+ confirmation, the AI notice, a short privacy summary, country check.
- **Footer:** operator name, address and email, privacy notice, how to delete everything, crisis help.

No claims about curing loneliness, no "girlfriend" or dating wording, no fake reviews or user counts.

## The waitlist

- Offered after a natural pause, not before chatting: from the 15th user message or on day 2.
- Fields: email, optional "what would you pay a month?" (nothing / up to 8 / 8-12 / 12-15), consent.
- Double opt-in. Emails never contain chat content. One launch email and at most one update a month.
- The demo works the same for people who decline.

## What we measure

Only counts and timestamps, never message text: page view, chat started, message sent, day active, return,
waitlist joined, photo seen, clip played, export, deletion, safety screen shown (count only).

- **Demo user:** an adult in an allowed country who sent at least 5 messages.
- **7-day return:** sent at least one message between 144 and 192 hours after their first message.
- Record the source link. Do not compare channels at this size.
- Everyone gets the same reminders. The result counts both reminded and unreminded returns.
- Session length and messages per day are watched for cost and safety. They are not goals.

## Go or stop

Decide after exactly **52 demo users** have passed the 8-day mark.

| Returned | Decision |
|---|---|
| 6 or more | **Go.** Build the paid version, then test again with payment |
| 3 to 5 | **Revise once.** Talk to users, change the writing, run a second set of 52 |
| 0 to 2 | **Stop.** Rethink the character or the idea |

If the true rate is 15%, this passes 81% of the time. If it is 5%, it passes by luck about 4% of the time
**(ours, exact binomial)**. It separates "promising" from "failing". It does not measure the rate precisely:
6 of 52 would fit a true rate from about 4% to 23%.

No trustworthy public 7-day figure for a comparable companion app was found, so 15% is a target we chose.

**Secondary signals (ours, not pass lines):**
- At least 20% of demo users join the waitlist.
- At least a third of those choose USD 8 or more.
- Users mention the story or an object without being asked.

**Stop straight away if:**
- the app claims to be human, misses a clear crisis message, or keeps chatting romantically with a likely minor
- any chat content reaches logs, analytics or another user
- total spend passes the budget cap below

## Channels

| Order | Channel | Status on 2026-12-22 | Cost |
|---|---|---|---|
| 1 | People you know, plus 10 strangers | No policy limits. Finds bugs, does not count toward the 52 | 0 |
| 2 | [r/SideProject](https://www.reddit.com/r/SideProject/) | Self-promotion reported as welcome (secondary). Read the rules first | 0 |
| 3 | Show HN | Allowed if it can be tried. Avoid sign-up walls | 0 |
| 4 | Product Hunt | Allowed with immediate access | 0 |
| 5 | Repair, hi-fi and flea-market communities | **Rules not checked.** Ask moderators | 0 |
| 6 | Companion subreddits | **Rules not verified.** Ask moderators | 0 |
| 7 | Meta ads | [Silent on AI companions](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/dating-ads/), so ask in writing first | 50-75 |

Not used: [Pinterest](https://policy.pinterest.com/en/advertising-guidelines) bans simulated emotional
relationships by name. [OpenAI ads](https://openai.com/policies/ad-policies/) ban adult companion apps.
Google, TikTok, Reddit ads and Microsoft may treat it as dating and need approval.

**The catch:** the demo blocks the US and UK at first, which removes many visitors from channels 2 to 4. Posts must
say so in the first line. If 52 users do not arrive in four weeks, widen the countries before buying more ads.

## Budget (ours)

| Item | Amount |
|---|---|
| Ads, only after a written answer | USD 50-75 |
| Held back until 6 of 52 is reached | USD 75-125 |
| Hosting during the test | About USD 45 a month |
| Model, voice and safety checks for 100 users | About USD 20 |
| **Hard stop for services** | **USD 100 a month** |

Legal advice, final art and voice recording are not included.

## Before the first public post

1. The gates for the country set in [DESIGN.md](DESIGN.md) are met.
2. Safety tests pass on the real model, not only the mock.
3. Export and delete have been tested on a real account.
4. The pass line above has not been changed.
