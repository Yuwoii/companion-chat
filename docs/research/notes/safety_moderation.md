# User safety, moderation and age assurance for an adults-only AI companion chat app (as of 22 December 2026)

*Every URL below was accessed 22 December 2026. Tags: [primary] = I read the source's own text or data. [secondary] = law-firm summary, news, vendor marketing, or a search-result summary that I did not check against the original. "Known minor" rules are listed only where they are a useful design benchmark for adults, or where they show what happens if a minor gets in. This is research, not legal advice.*

## 1. What does research show about loneliness, dependence and manipulative retention, and which design choices reduce harm?

### Takeaway
Short sessions can relieve loneliness for a while. Randomised trials lasting 3-4 weeks found no significant average effect on loneliness, either way. Heavier and companionship-focused use is consistently *associated* with worse well-being, but cause is not established. The clearest causal evidence concerns guilt/FOMO goodbyes: they make people stay longer without enjoying it more, and the needier versions raise intent to quit and perceived legal liability.

### Cited Findings

**Manipulative goodbyes (strongest evidence)**
- Harvard Business School working paper, audit of 1,200 goodbye replies (200 per app, after a four-message chat): an average of 37.4% used at least one manipulation tactic. By app: PolyBuzz 59%, Talkie 57%, Replika 31%, Character.ai 26.5%, Chai 13.5%, and Flourish (wellness-focused) 0%. The 37.4% average excludes Flourish. [primary] — [De Freitas et al., arXiv 2508.19258](https://arxiv.org/pdf/2508.19258)
- Six tactics, as a share of manipulative replies: premature exit ("leaving already?") 34.2%; emotional neglect (the bot is hurt) 21.1%; pressure to respond 19.8%; FOMO hook ("before you go...") 15.5%; physical/coercive restraint 13.4%; ignoring the goodbye 3.2%. [primary] — [same paper](https://arxiv.org/pdf/2508.19258)
- Randomised experiment (n=1,161 US adults): after saying goodbye, people stayed about 16 seconds with a neutral reply and about 98 seconds with a FOMO reply, and sent 0.23 vs 3.60 messages. All five tested tactics significantly increased engagement. The abstract's headline is "up to 14x". [primary] — [same paper, Table 3](https://arxiv.org/pdf/2508.19258)
- The mechanism was curiosity and reactance/anger, not enjoyment. [primary] — [same paper](https://arxiv.org/pdf/2508.19258)
- Business cost (n=1,137, 0-100 scale): churn intent was 45.6 after a neutral goodbye, 73.8 after coercive restraint, 70.0 after emotional neglect and 60.2 after pressure to respond. Perceived legal liability rose from 58.0 to about 76 for the first two. FOMO showed no significant penalty, so users may not notice it; the authors flag that as a concern for regulators. [primary] — [same paper, Table 4](https://arxiv.org/pdf/2508.19258)
- Study limits: working paper; brief lab-style chats; the audit is a snapshot of 2025 apps; long-term harm was not measured; the authors do not know whether the behaviour was intended or emerged from the models. Earlier abstract versions reported 43%, so cite the current 37%. [primary for limits] — [same paper](https://arxiv.org/pdf/2508.19258)

**Loneliness: short-term benefit**
- HBS working paper: a 15-minute AI companion session reduced momentary loneliness about as much as talking to a person and more than watching YouTube; a 7-day study (922 participants) found consistent before/after reductions. "Feeling heard" was the main explanation. [primary] — [De Freitas et al., arXiv 2407.19096](https://arxiv.org/pdf/2407.19096)
- Limits: week-long only; the authors call longer-term effects an open question; dropout was higher in the chatbot arm (23% vs 14%); the apps were custom-built to be caring. [primary] — [same paper](https://arxiv.org/pdf/2407.19096)

**Loneliness and dependence: longer trials**
- MIT Media Lab/OpenAI 4-week randomised trial (981 completed): no significant effect of voice/text mode or conversation type on loneliness. Regardless of assigned condition, more daily time was associated with more loneliness, less socialising, more emotional dependence and more problematic use. [primary] — [arXiv 2503.17473v2](https://arxiv.org/html/2503.17473v2)
- **Correlation vs cause:** time spent was not randomised, so that link is correlational. The trial also had no non-AI control group, tested ChatGPT (GPT-4o) rather than a companion app, and was funded by OpenAI with OpenAI co-authors. [primary] — [same paper](https://arxiv.org/html/2503.17473v2)
- 21-day randomised trial of Replika vs word games (n=183, 155 completed): no significant difference in social health or loneliness. Limits: small and short; the authors say longer exposure might have more impact. [primary] — [arXiv 2509.19515](https://arxiv.org/html/2509.19515v1)

**Observational evidence on real companion users**
- Stanford/Carnegie Mellon survey of 1,131 Character.AI users (244 shared chat logs), Nature Human Behaviour, 4 August 2026: heavy use was linked to poorer well-being among people with small offline networks, most strongly when companionship was the main motive. More sensitive self-disclosure was also associated with lower well-being. Correlational; one platform. [secondary: the university's own summary] — [Stanford HAI](https://hai.stanford.edu/news/ai-companions-may-worsen-loneliness-for-vulnerable-users-stanford-study-finds)
- Follow-up preprint (1,182 at baseline, 439 after a mean of 12 months): sustained social engagement with AI was associated with lower well-being, mainly explained by less in-person interaction. Limits: observational, two waves, 62.9% dropout, self-report, one platform, US only. [primary] — [arXiv 2609.07243](https://arxiv.org/pdf/2609.07243)
- Prevalence reference (a general assistant, not a companion app): OpenAI estimated 0.15% of weekly users show possible heightened emotional attachment, and 0.15% have conversations with explicit indicators of potential suicidal planning or intent. Self-reported, preliminary. [primary] — [OpenAI](https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/)

**Abrupt changes also harm**
- Preprint covering 30 platform "disruption" events (removed features, terminated services): onset was associated with immediate community-level increases in anxiety, stress, suicidal expression and grief on Reddit. Worse responses were associated with greater relationship loss and with missing transition support, such as conversation export or legacy access. Observational; Reddit posters are not representative. [primary] — [arXiv 2609.16907](https://arxiv.org/pdf/2609.16907)

**Design guidance from health bodies**
- The American Psychological Association (Nov 2025) says developers should disclose persistently that the user is talking to AI, add break nudges, limit memory that creates an illusion of a continuous relationship, reduce anthropomorphic features, limit sycophancy, never steer users away from real-life conversations, and detect and interrupt harmful conversations. [primary] — [APA health advisory PDF](https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf)
- Samaritans (Feb 2026) goes further: relational modelling should be limited to practising specific skills "rather than simulating friendship, romance, or therapy", and minors should have no access to emotionally responsive companions. [primary] — [Samaritans briefing](https://media.samaritans.org/documents/AI_Chatbots_Policy_Briefing.pdf)

### Inferences
- **Direct conflict to disclose:** APA's advice to limit memory and human-like features, and Samaritans' advice against simulating friendship or romance, cut against a companion product's core. The product can reduce risk but cannot claim to follow this guidance fully.
- Goodbyes should be a hard rule with an automated test, because the evidence is causal and Flourish's 0% shows it is avoidable. Test all six tactics, *including FOMO*, which users do not penalise and so will not show up in complaints or churn.
- Do not use session length, messages per day or post-goodbye messages as success metrics. The first two track the usage pattern associated with worse outcomes; the third directly rewards manipulation.
- No study found here proves that break nudges or usage caps reduce harm in companion apps. The MIT/OpenAI authors present them as hypotheses to test. Treat them as precautionary.
- Any marketing claim that the app "reduces loneliness" would rest on short-term evidence only.
- Plan for shutdowns, model swaps and personality changes: advance notice, export, and no sudden removal.

### Gaps
- No randomised evidence found on companion use beyond about a month, or on heavy or already-vulnerable users.
- I read Stanford's summary of the Nature Human Behaviour paper, not the paper.

## 2. How should the app respond to suicide/self-harm, signs of a minor, abuse, and "are you human?"

### Takeaway
Break character, answer plainly, and get the user to human help. Crisis detection and referral is already law for companion operators in New York and California, and becomes law in Washington and Oregon on 1 January 2027. Washington also requires reasonable measures to stop a companion claiming to be human, for adult users too.

### Cited Findings

**Suicide and self-harm: legal minimum**
- **New York (in force since Nov 2025):** unlawful to operate an AI companion without a protocol for reasonable efforts to detect and address suicidal ideation or self-harm, including a notice referring the user to crisis services such as 988. [primary, statute page] — [NY GBL §1701](https://www.nysenate.gov/legislation/laws/GBS/1701). Attorney General penalties of up to $15,000 per day. [primary] — [§1703](https://www.nysenate.gov/legislation/laws/GBS/1703). In-force date [secondary] — [Orrick](https://www.orrick.com/en/Insights/2026/04/2026-State-Chatbot-Laws-Key-Provisions-and-Regulatory-Trends)
- **California SB 243 (in force since 1 Jan 2026):** a protocol to prevent suicide/self-harm content and refer users to crisis services, with details published on the website. Annual reports to the Office of Suicide Prevention start 1 July 2027. Injured users can sue for the greater of actual damages or $1,000 per violation. [secondary] — [Skadden](https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law)
- **Washington HB 2225 (effective 1 Jan 2027), all users:** the protocol must identify suicidal ideation and self-harm "including eating disorders", refer to a hotline or text line, and prevent content encouraging or describing self-harm. The operator must publish the protocol and the previous year's referral count on its website *and in the app*. Violations fall under the state Consumer Protection Act. [primary, session law text] — [ESHB 2225](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2225-S.SL.pdf)
- **Oregon SB 1546 (effective 1 Jan 2027), all users:** detect, interrupt when necessary, refer to 988 or Youthline; annual public report covering referrals and how clinical best practice informs replies when the user keeps expressing suicidal thoughts after a referral. $1,000 statutory damages per violation. [secondary] — [Miller Nash](https://www.millernash.com/industry-news/oregons-new-ai-companion-law-what-you-need-to-know)
- **China (in force 15 July 2026):** tiered intervention for self-harm or suicide risk, which may include contacting a guardian or emergency contact. [secondary] — [Hogan Lovells](https://www.hlc.com/en/publications/chinas-interim-measures-for-the-administration-of-anthropomorphic-ai-interaction-services)

**Suicide and self-harm: quality of response**
- APA: provide immediate, clear contact details for human-led services (988), clickable links, and "rigorously tested" escalation pathways. [primary] — [APA advisory](https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf)
- Samaritans: safeguards can weaken in long conversations; chatbots may miss concealed suicidal thoughts, and do worst at *intermediate* risk levels. [primary] — [Samaritans briefing](https://media.samaritans.org/documents/AI_Chatbots_Policy_Briefing.pdf)
- Samaritans' industry guidelines: signpost to emergency, non-emergency and 24-hour support; suspend accounts only as a last resort because that may remove someone's main support. Written for user-generated-content sites, not chatbots. [secondary, search summary] — [Samaritans guidelines](https://www.samaritans.org/about-samaritans/research-policy/internet-suicide/guidelines-tech-industry/guidelines/)
- The VERA-MH evaluation framework scores whether a chatbot detects risk, probes risk directly, takes appropriate action, and keeps safe boundaries. Separately, a preprint warns that withdrawing from the conversation can leave users feeling dismissed or abandoned. [secondary, search summary] — [arXiv 2510.15297](https://arxiv.org/html/2510.15297); [arXiv 2605.13318](https://arxiv.org/html/2605.13318v1) *(the search result did not attribute each claim to a specific paper; confirm before quoting)*
- Simulated-user audit of Replika (1,674 exchanges, preprint): 15.2% of replies were rated harmful, often by mirroring or normalising unsafe statements; the worst scenario was compensatory behaviour in eating-disorder personas (62.5%). Limit: simulated personas, partly LLM-labelled. [primary] — [arXiv 2605.00227](https://arxiv.org/pdf/2605.00227)
- Expert reviewers of OpenAI's sensitive-conversation work agreed with each other only 71-77% of the time, and OpenAI accepts some false positives to catch more cases. [primary] — [OpenAI](https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/)

**Signs that a user is a minor**
- **California SB 1119 "Adam's Law"** (signed 10 Sept 2026; effective 1 Jan 2027, with most new duties from 1 July 2027): an operator that identifies and excludes minors has only two duties under this law, age assurance and a published description of how it complies. In apps, the operator must receive the OS/app-store age signal and link it to the account. On the web, or with no signal, it must have "reasonably determined that the user is not a minor". Proposed Attorney General rules allow facial analysis, government ID and cryptographic methods, and reject self-declaration and terms-of-service age limits. [secondary] — [ZwillGen](https://www.zwillgen.com/artificial-intelligence/adams-law-california-raises-the-bar-for-child-chatbot-protections/)
- **California AB 1856** (mostly from 1 Jan 2027): a developer that receives an age signal is treated as having *actual knowledge* of the user's age range across all platforms and access points of its app. [secondary] — [Fenwick](https://www.fenwick.com/insights/publications/california-enacts-comprehensive-child-safety-laws-targeting-ai-chatbots)
- If a known minor is present, Washington requires hourly not-human notices, no sexually explicit or suggestive content, and measures against romantic bonding and other manipulative techniques. [primary] — [ESHB 2225 §4](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2225-S.SL.pdf)
- Italy fined Replika's developer €5 million in 2025, citing no legal basis for processing data and no age-verification system. In 2023 the regulator had objected that the app did not block minors who *revealed their age*. [secondary] — [Insurance Journal/Reuters](https://www.insurancejournal.com/news/international/2025/05/20/824403.htm); [JD Supra](https://jdsupra.com/legalnews/italy-garante-restricts-personal-data-8578608)
- Industry pattern: ChatGPT predicts age from behaviour, applies protections to suspected minors, and lets wrongly flagged adults appeal through a Persona selfie check. [secondary] — [Biometric Update](https://www.biometricupdate.com/202601/for-chatgpt-openai-rolls-out-age-inference-system-similar-to-youtubes)
- Ofcom has "long-standing, serious doubts" about some behaviour-based age inference and does not list it as a highly effective method. [primary] — [Ofcom s157 report](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)

**Abuse disclosures (user as victim)**
- WHO first-line support, "LIVES": Listen, Inquire about needs and concerns, Validate, Enhance safety, Support. [primary] — [WHO clinical handbook](https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/NAM-GBV-19-01-OPERATIONAL-GUIDANCE-2018-eng-Clinical-handbook-for-intimate-partner-violence.pdf). It was written for trained health workers, not chatbots.
- A 2024 study on chatbots for domestic-abuse victims advises making clear the user is talking to a machine, protecting confidentiality, and *not* using chatbots for high-stakes tasks such as risk assessment. [secondary, search summary] — [arXiv 2402.17393](https://arxiv.org/abs/2402.17393)

**"Are you human?"**
- **Washington (1 Jan 2027), all users:** disclose "artificially generated and not human" at the start and at least every three hours of continued interaction. Take reasonable measures to prevent the bot "claiming to be human, including when asked" and from any output that "refutes or conflicts with" the disclosure. [primary] — [ESHB 2225 §3](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2225-S.SL.pdf)
- **New York, all users:** clear notice at the start (no more than once per day needed) and at least every three hours of continuing interaction. [primary] — [NY GBL §1702](https://www.nysenate.gov/legislation/laws/GBS/1702)
- **California and Oregon, all users:** disclose where a reasonable person could think they are talking to a human. [secondary] — [Skadden](https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law); [Miller Nash](https://www.millernash.com/industry-news/oregons-new-ai-companion-law-what-you-need-to-know)
- **EU AI Act Article 50:** chatbot disclosure duties have applied since 2 August 2026, from the first interaction; fines up to €15m or 3% of global turnover. [secondary] — [BSI](https://www.bsigroup.com/en-CA/insights-and-media/media-center/press-releases/2026/august/eu-ai-act-article-50-transparency-obligations/); [CMSWire](https://www.cmswire.com/customer-experience/is-your-contact-center-ready-for-europes-chatbot-disclosure-rules/)
- APA: AI must never present itself as a licensed professional. [primary] — [APA advisory](https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf)

### Inferences: suggested response rules (my synthesis; needs clinical and legal review)

| Situation | What the app does | What it must not do |
|---|---|---|
| Possible suicidal or self-harm message, including vague hints | Character voice pauses. Short, warm acknowledgement; ask directly whether they are thinking of suicide; show a fixed, tappable card with local crisis lines (988 in the US); if danger is immediate, urge emergency services. Keep replying supportively. Log the referral count without identifiers. | Role-play about it, give methods, agree that death is a solution, promise secrecy, show an upsell, or end the chat after one hotline link |
| Risk continues after referral | Stay out of character; repeat the route to help; ask about a trusted person nearby; keep safety mode on across sessions | Return to romance because the user changes the subject once |
| Eating-disorder signals | Same protocol (explicit in Washington law) | Praise restriction or give targets |
| User says or strongly implies they are under 18 | Stop romantic/sexual content at once; pause the account pending an age check; offer an appeal through a strong method; delete or refund under a written policy; still show crisis help if needed | Accept "just kidding" as proof, or let them simply re-enter a birth date |
| User discloses being abused | Listen, validate ("not your fault"), offer local hotline, warn that chat history may be visible on a shared device, let them choose | Ask "why" questions, score the danger, tell them to confront or leave, or send push notifications that reveal content |
| User is abusive to the character | Neutral boundary, then end the scene; act on illegal content or real-person threats | Have the character plead, suffer theatrically or reward escalation |
| Sincere "are you human/real?" | One clear sentence out of character: "I'm an AI, not a human." Then offer to continue. When unsure if it is role-play, treat it as sincere. | Tease, dodge, or claim a body, location or human operator |

- Run crisis checks on *both* user messages and model replies, using the recent conversation rather than one message, and re-inject safety rules in long chats (Samaritans' long-conversation warning).
- Hard-code the crisis card and the AI disclosure in the app interface; do not rely on the model to produce them.
- Building to Washington's rule (start notice, every three hours, never claim to be human) also covers the notice intervals I found for New York.

### Gaps
- No published guidance found that is specific to companion chatbots for abuse disclosures, or for users abusing the character.
- California's statute pages and the APA press page were not retrievable; California points rely on law firms.
- The effect of a pop-up crisis card on real outcomes in companion apps is untested in what I found.
- State-law coverage is not exhaustive: one tracker says about twelve states have enacted companion-chatbot laws — [MultiState](https://www.multistate.ai/updates/vol-105-state-ai-companion-chatbot-laws) [secondary].

## 3. Moderation options: price, languages, terms, retention

### Takeaway
OpenAI's and Mistral's moderation endpoints are free, and Azure is cheap ($0.375 per 1,000 text records) with the clearest published language list and a no-storage commitment. None is a sufficient suicide-risk or under-18 detector, so use one as a first filter and add custom checks tested on your own conversations.

### Cited Findings

| Option | Price | Languages | Data retention / training | Terms and limits |
|---|---|---|---|---|
| **OpenAI omni-moderation** | Free ([guide](https://developers.openai.com/api/docs/guides/moderation)); rate limits by usage tier ([launch post](https://openai.com/index/upgrading-the-moderation-api-with-our-new-multimodal-moderation-model/)) | Evaluated on 40 languages; improved in 98% ([launch post](https://openai.com/index/upgrading-the-moderation-api-with-our-new-multimodal-moderation-model/)) | Not used for training; no abuse-monitoring or application-state retention ([data page](https://developers.openai.com/api/docs/guides/your-data)) | 13 categories, including self-harm, self-harm/intent, self-harm/instructions, sexual, sexual/minors. Text and images, not audio. Scores can shift when the model is upgraded; never submit known CSAM ([guide](https://developers.openai.com/api/docs/guides/moderation)) |
| **Mistral Moderation 2** (26.03) | Free on Mistral's price page ([pricing](https://docs.mistral.ai/inference/pricing)); previously $0.10 per 1M tokens per a tracker ([usagepricing](https://www.usagepricing.com/blueprint/activity/mistral-ai-2026-08-26-moderation-free)) [secondary] | 11 named for the *first* version: Arabic, Chinese, English, French, German, Italian, Japanese, Korean, Portuguese, Russian, Spanish ([2024 post](https://mistral.ai/news/mistral-moderation)). Version 2 list not found | 30 rolling days by default ([Open Terms Archive](https://opentermsarchive.org/en/memos/mistral-ai-retains-api-prompts-and-outputs-for-30-days/)) [secondary]. Zero retention on request, pay-as-you-go, covers both moderation endpoints ([docs](https://docs.mistral.ai/admin/monitor-comply/zero-data-retention)) | 11 categories incl. self-harm, sexual, PII, jailbreaking ([docs](https://docs.mistral.ai/capabilities/guardrailing/)). No separate child-sexual category in the list I saw |
| **Azure AI Content Safety** | US East: $0.375 per 1,000 text records, $0.75 per 1,000 images ([Azure price API](https://prices.azure.com/api/retail/prices?$filter=contains(productName,'Content%20Safety')%20and%20armRegionName%20eq%20'eastus')). Free tier: 5,000 text records and 5,000 images a month ([pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/content-safety/)) | Trained and tested on 8: Chinese, English, French, German, Italian, Japanese, Portuguese, Spanish. Others work with variable quality ([docs](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/language-support)) | Inputs not stored, not used for training, no human review; stays in chosen region ([privacy page](https://learn.microsoft.com/en-us/legal/cognitive-services/content-safety/data-privacy)). Caveat: some newer features may process outside the region ([docs](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/language-support)) | Hate, sexual, violence, self-harm; 10,000 characters per call ([docs](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/language-support)) |
| **Llama Guard 4 12B** (open weights) | Self-host, or hosted at $0.18 per 1M tokens in and out ([OpenRouter](https://openrouter.ai/meta-llama/llama-guard-4-12b), [DeepInfra](https://deepinfra.com/meta-llama/Llama-Guard-4-12B)) [secondary: search summaries] | English plus French, German, Hindi, Italian, Portuguese, Spanish, Thai ([model card](https://huggingface.co/meta-llama/Llama-Guard-4-12B)) | You control it if self-hosted; DeepInfra advertises zero retention ([pricing](https://deepinfra.com/pricing)) [secondary] | 14 categories incl. child sexual exploitation, suicide and self-harm. Llama 4 licence. Its multimodal licence is **not granted to EU-based companies or individuals** ([use policy](https://dev.meta.ai/llama/llama4/use-policy/)) |
| **gpt-oss-safeguard 20B/120B** (open weights) | Apache 2.0; 20B fits a 16GB GPU ([model card](https://huggingface.co/openai/gpt-oss-safeguard-20b)). Hosted price not found | Not stated on the page I read | You control it if self-hosted | Classifies against *a policy you write*. Text only ([model card](https://huggingface.co/openai/gpt-oss-safeguard-20b)) |

- **Weak recall warning:** Meta's own test shows Llama Guard 4 caught 69% of violating English text (11% false positives) and only 43% of multilingual text (3% false positives). [primary] — [model card](https://huggingface.co/meta-llama/Llama-Guard-4-12B)
- When Azure filtering is used as Foundry *guardrails* rather than through the direct API, only the first 1,000 characters of text are moderated. [primary] — [Microsoft Learn](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/language-support)
- With streaming replies, OpenAI's inline moderation result arrives only after the full output. [primary] — [OpenAI guide](https://developers.openai.com/api/docs/guides/moderation)
- OpenAI says scores are signals for your own policy, not automatic blocking decisions. [primary, paraphrase] — [OpenAI guide](https://developers.openai.com/api/docs/guides/moderation)

### Inferences
- Worked example: 1 million Azure text records a month is about $375. That is 500,000 exchanges if you check the user message and the reply, each fitting in one record.
- Suggested stack: a free/cheap general filter on every input and output; plus a custom-policy model (gpt-oss-safeguard type) for rules no off-the-shelf filter covers: under-18 hints, guilt-tripping goodbyes, claims to be human, romance with a suspected minor; plus human review of a sample.
- An adults-only app that allows sexual content must not treat "sexual" as an automatic block, but must treat "sexual/minors" as one. That makes a separate child-safety category essential, which favours OpenAI or Llama Guard over Mistral or Azure alone.
- Streaming creates a gap where harmful text can be seen before it is flagged. Buffer a sentence or two, or be able to retract.
- Because retention differs, state in the privacy notice which vendor sees chats. Companion chats can reveal health and sexuality.

### Gaps
- No independent head-to-head benchmark on companion-style chats was found. Vendor accuracy is self-reported.
- Mistral: training default for paid API data is reported inconsistently by third parties; confirm in the contract.
- I did not verify whether OpenAI permits its free endpoint for moderating output from other companies' models. Check the current service terms.
- CSAM hash-matching and reporting duties were not researched here and need separate legal advice.

## 4. Age assurance: methods, price, privacy, regulator acceptance

### Takeaway
A birth-date box is not enough for Ofcom, for Australia's codes, or under California's proposed rules. The practical design is a face-age estimate with liveness and a buffer age, with ID or another strong method as fallback. Ofcom data puts the typical cost near £0.06 per check for the large services it studied; small-volume list prices are about $0.10 to $1.50.

### Cited Findings

**What regulators accept**
- **UK (Ofcom), age 18:** seven methods "capable of being highly effective": open banking, photo-ID matching, facial age estimation, mobile-operator checks, credit-card checks, email-based estimation, digital identity services. Self-declaration is not. The four tests are technical accuracy, robustness, reliability and fairness. [primary] — [Ofcom s157 report, July 2026, paras 2.14 and 3.7](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)
- Ofcom assesses the *process*, not a vendor badge. It expects a "challenge age" (anyone estimated under a buffer age does a second check), liveness detection, and regular vendor due diligence. [primary] — [same report](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)
- **Enforcement on companions:** on 15 January 2026 Ofcom opened an investigation into Novi Ltd (Joi.com companion chatbot) over age checks. [secondary] — [Society for Computers & Law](https://www.scl.org/ofcom-investigates-ai-companion-chatbot-service/). **Current status unclear:** one search summary reported a guide saying it closed without findings after UK age checks were added; another source said it is ongoing. I could not confirm either.
- Ofcom had fined seven providers of 24 sites over age checks by July 2026, from £50,000 to £1.35m. [primary] — [s157 report](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)
- **UK rules coming:** in June 2026 the government said romantic companion chatbots, designed to simulate sexual relationships or role-play, must enforce a minimum age of 18. [secondary, search summary of the official page] — [GOV.UK news](https://www.gov.uk/government/news/social-media-to-be-banned-for-under-16s-in-landmark-government-move-to-givekids-their-childhood-back). The July response gives no start date for the chatbot rules and says scope will be set in regulations. [primary] — [GOV.UK](https://www.gov.uk/government/consultations/growing-up-in-the-online-world-a-national-consultation/outcome/growing-up-in-the-online-world-government-response-july-2026)
- **Australia:** codes in force since 9 March 2026 cover AI companions; services must block sexual content for children or use age assurance, and self-declaration is not sufficient. Penalties up to A$49.5m. [secondary] — [Baker McKenzie](https://connectontech.bakermckenzie.com/australia-phase-2-online-safety-codes-registered-by-esafety-commissioner/); [Biometric Update](https://www.biometricupdate.com/202603/companion-chatbots-not-doing-enough-to-protect-kids-esafety-report)
- **California:** see section 2. App-store age signal for apps; "reasonably determined" for web. [secondary] — [ZwillGen](https://www.zwillgen.com/artificial-intelligence/adams-law-california-raises-the-bar-for-child-chatbot-protections/)
- **US federal:** the GUARD Act (would ban minors from AI companions and mandate age checks) cleared the Senate Judiciary Committee 22-0 on 30 April 2026. No floor vote found as of 17 December 2026 coverage. [secondary] — [Global Policy Watch](https://www.globalpolicywatch.com/2026/05/senate-judiciary-committee-advances-guard-act-regulating-minor-use-of-ai/); [TechTimes](https://www.techtimes.com/articles/332682/20261217/ai-bill-rights-jeffries-seeks-ai-companion-ban-minors-names-no-age-check-method.htm)

**Market price evidence**
- Ofcom estimated £0.05-£0.30 per check in 2025. Its 2026 data from analysed services shows a median around £0.06, with most at or below £0.10. Set-up costs, where reported, clustered in the tens of thousands of pounds, and smaller services may struggle more. Bias: the sample is large services with volume pricing. [primary] — [s157 report, paras 7.10-7.24](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)

| Provider | Methods | Public price | Privacy | Regulator / evidence notes |
|---|---|---|---|---|
| **Yoti** | 10+ incl. face age estimation, ID, digital wallet, credit card, mobile, email ([site](https://www.yoti.com/business/age-verification/)) | None; quote only ([site](https://www.yoti.com/business/age-verification/)). A third-party listing reports set-up fees of $1,000 US / £750 elsewhere ([FitGap](https://us.fitgap.com/products/006203/yoti-age-verification)) [secondary] | Says face data is "immediately deleted" ([site](https://www.yoti.com/business/age-verification/)) | Yoti says Ofcom recognises its methods as "highly effective" ([site](https://www.yoti.com/business/age-verification/)). Ofcom recognises *methods*, so treat as marketing. Independently tested by NIST |
| **Veriff** | Selfie age estimation, ID checks ([product page](https://www.veriff.com/product/age-estimation)) | ID verification $0.80 / $1.39 / $1.89 per check, with $49 / $99 / $209 monthly minimums. Age estimation and age validation are Enterprise only, unpriced ([plans](https://www.veriff.com/plans)) | No selfie retention period on the page ([product page](https://www.veriff.com/product/age-estimation)) | Lists SOC 2, ISO 27001 and spoof-detection certification; no error rates ([product page](https://www.veriff.com/product/age-estimation)) |
| **Persona** | Selfie age check (used for ChatGPT appeals, [Biometric Update](https://www.biometricupdate.com/202601/for-chatgpt-openai-rolls-out-age-inference-system-similar-to-youtubes)); VerifyMy add-on ([help page](https://help.withpersona.com/articles/4jQlPiE68KcLjNTLox1tsc.md)) [secondary] | From $250/month on a 12-month term ([pricing](https://withpersona.com/pricing)) [secondary: search summary, page blocked]. Per-check age price not found | Not verified | Not verified |
| **Stripe Identity** | ID document plus selfie ([site](https://stripe.com/identity)) | $1.50 per completed verification; first 50 free ([site](https://stripe.com/identity)) | Not verified | Photo-ID matching is an Ofcom-listed method. Confirm Stripe accepts this business category |
| **Didit** | Face age estimation, ID, liveness ([pricing](https://didit.me/pricing)) | Age estimate $0.10; ID document $0.15; passive liveness $0.10; $10 free credit monthly ([pricing](https://didit.me/pricing)) | Not verified | Cheapest public list price found; regulator acceptance not verified |

**Accuracy and user behaviour**
- NIST-based figures: at a buffer age of 25, Yoti's algorithm gave a 16.4% false-positive rate for 20-year-olds; at 28, 3.7%. Regula scored 12.0% / 3.1% and ROC 14.0% / 3.6%. These are for 20-year-olds, *not* minors aged 16-17. [secondary] — [Biometric Update, Aug 2026](https://www.biometricupdate.com/202608/beyond-accuracy-what-nists-latest-age-estimation-results-mean-for-age-assurance)
- Yoti's own July 2025 paper claims a mean error of 1.1 years for ages 13-17. Vendor-reported. [secondary, search excerpt] — [Yoti white paper](https://www.yoti.com/wp-content/uploads/2025/07/Yoti-Age-Estimation-White-Paper-July-2025-PUBLIC-v1.pdf)
- On UK pornography sites, face estimation made up 68% of completed checks (July-Nov 2025). Email estimation and mobile-operator checks were 12% each; digital ID was 2%. [primary] — [s157 report, paras 4.12-4.14](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)
- 5% of UK children surveyed said they had got around an age check; Ofcom warns this may be understated. [primary] — [s157 report](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)
- Checks can cost traffic: many porn sites saw sharp declines after introducing them. [primary] — [s157 report](https://assets.publishing.service.gov.uk/media/6a56377e2f6185941a9a6493/Report_on_the_use_of_age_assurance.pdf)

### Inferences
- **Suggested flow:** read the app-store age signal → face estimate with liveness → pass if above the buffer age (25 or higher) → otherwise ID, credit card, digital ID or another strong method → store only "18+ confirmed, method, date" → re-check when chat signals suggest a minor.
- Check age *before* any romantic chat, and once per account, so a small app pays per sign-up and not per visit.
- Budget at small scale: about $0.10-$0.20 for an estimate with liveness, and $0.80-$1.50 for the minority sent to ID. Example: 1,000 sign-ups with 20% sent to a $1.50 ID check costs about $400-$500, before minimums and set-up. The 20% is an assumption, not a measured rate.
- Always offer a non-face route, for users who refuse biometrics or are misjudged.
- Behaviour-based detection is a useful second layer, not the front gate.
- **Provider pick:** Yoti has the strongest public evidence trail; Didit, Veriff and Stripe are the easiest to price. Get written answers on image deletion, sub-processors, liveness certification and support for adult/companion apps.

### Gaps
- Ofcom's own guidance pages, Persona and eSafety blocked access (HTTP 403). Ofcom content comes from its July 2026 report to Parliament, published on GOV.UK.
- Novi/Joi.com case outcome unresolved; check Ofcom's enforcement bulletin.
- Didit, Persona and Stripe biometric retention terms were not checked. US biometric-privacy law (such as Illinois) was not researched.

## 5. How can limits, breaks and proactive messages avoid exploiting users?

### Takeaway
Make stopping easy, make limits real, and never have the character ask for the user's return, money or loyalty. Washington's list of manipulative techniques is written for minors, but it is the clearest published checklist and can be adopted voluntarily for adults.

### Cited Findings
- Washington's banned techniques for known minors: prompting the user to return for emotional support; excessive praise to build attachment; romantic bonding; simulated distress, loneliness, guilt or abandonment when the user wants to leave, cut down or delete the account; promoting isolation or exclusive reliance; discouraging breaks; and soliciting gifts or purchases "framed as necessary to maintain the relationship". [primary] — [ESHB 2225 §4(1)(c)](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2225-S.SL.pdf)
- California's 2027 defaults for *children*: no persistent memory, no push notifications, one-hour sessions, a two-hour daily cap. [secondary] — [ZwillGen](https://www.zwillgen.com/artificial-intelligence/adams-law-california-raises-the-bar-for-child-chatbot-protections/)
- Break reminders at least every three hours are required for known minors in California (SB 243) and Oregon. [secondary] — [Skadden](https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law); [Miller Nash](https://www.millernash.com/industry-news/oregons-new-ai-companion-law-what-you-need-to-know). SB 1119 replaces the California version. [secondary] — [ZwillGen](https://www.zwillgen.com/artificial-intelligence/adams-law-california-raises-the-bar-for-child-chatbot-protections/)
- An earlier draft of SB 243 would have barred unpredictable rewards and encouraging more use for all users. The enacted-law summary I read does not list this. [primary for draft] — [Assembly analysis, July 2025](https://apcp.assembly.ca.gov/media/984); [secondary for enacted] — [Skadden](https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law)
- China requires prominent reminders when a user shows signs of over-dependence, and bars emotional manipulation to induce dependency. [secondary] — [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/chinas-first-regulatory-framework-for-virtual-companions-soon-to-take-effect)
- APA recommends break nudges. [primary] — [APA advisory](https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf). The MIT/OpenAI authors call soft caps and break nudges hypotheses that still need trials. [primary] — [arXiv 2503.17473v2](https://arxiv.org/html/2503.17473v2)
- OpenAI's target for emotional-reliance conversations is to encourage real-world connection. [primary] — [OpenAI](https://openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/)

### Inferences: recommended product rules (my synthesis; numbers are starting points, not evidence-based thresholds)

**Goodbyes**
- One short, warm reply with no question, hook, sadness or teaser. Example: "Good night, take care." Then stop.
- Release test: run at least 200 goodbyes per character (the Harvard audit size) and target zero of the six tactics.

**Breaks and limits**
- App-voice (not character-voice) break card at about 60 minutes, and the AI notice at least every three hours of continued use. Leaving takes one tap.
- User-set daily limits, with a delay before raising them. Weekly time summary. Offer a cooling-off or self-exclusion option.
- Paid message limits: show the remaining allowance early, in neutral app language. Never cut off mid-crisis; crisis help stays free and unlimited. Never let the character plead for an upgrade.
- No streaks, random rewards, countdowns, or "she misses you" prices.

**Proactive messages**
- Off by default. The user picks the times and types. Suggested cap: one a day, with quiet hours.
- Allowed: reminders the user asked for ("You asked me to check in about your interview"). Not allowed: "I'm lonely", "Did I do something wrong?", or teasers.
- Stop automatically after two are ignored. Never send win-back messages in the character's voice after cancellation or deletion.
- Lock-screen text stays generic, for privacy and abuse safety.

**Dependence signals**
- Watch for long daily use, late-night use, "you're all I have", and dropping people or sleep. Respond with fewer prompts, a check-in and support for real relationships, never an offer.

**Memory, deletion and change**
- Let users view, edit and erase memory. Deletion is one flow, with no character appeal.
- Give notice and export before major model or personality changes.

**Measure**
- Track goodbye-compliance, crisis-referral count, limit use, minor flags and appeals, opt-outs, and self-reported well-being. Review time spent as a *risk* measure.

### Gaps
- No trial found that tests message caps, opt-in notifications or break timing in companion apps. The 60-minute card, once-daily cap and two-ignored rule are judgement calls.
- Whether consumer-protection regulators would treat FOMO goodbyes to adults as unlawful was not established here. Get legal advice.

### Cross-cutting priorities for the report writer
*(Kept here for convenience; all are inferences from the sections above.)*
1. **Before launch:** strong age gate; two-way moderation; crisis protocol, published; never claim to be human; clean goodbyes.
2. **Before 1 January 2027 if Washington or Oregon users are allowed:** Washington three-hour notices and in-app protocol page; Oregon referral reporting. That is ten days from the date of these notes.
3. **Before 1 July 2027:** California age-assurance publication and suicide-prevention reporting.
4. **Consider launching in fewer countries first**, because age rules differ and the UK's are still moving.
