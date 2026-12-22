# LLM prices and character-chat suitability (small and mid-size models)

All prices are USD per 1M tokens, standard tier, accessed 2026-12-22. "Primary" = the provider's own page or API. Hosted prices from DeepInfra are read from its public model API.

## What do small models cost, and what are the caching rules?

### Takeaway
Current small models cluster at $0.06-0.30 input and $0.30-0.60 output. For this workload (3,000-token prompts), Gemini 3.x and Claude Haiku 4.5 cannot use caching because their minimum is 4,096 tokens.

### Cited Findings

**First-party prices (primary)**

| Model | Input | Cached input | Cache write | Output | Context | Source |
|---|---|---|---|---|---|---|
| GPT-6 Luna | 0.10 | 0.01 | 0.125 (30 min) / 0.25 (12 h) | 0.50 | 1.05M (a) | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-5.6 Luna | 0.20 | 0.02 | 0.25 / 0.50 | 1.20 | 1.05M (a) | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-5.4 nano | 0.20 | 0.02 | none listed | 1.25 | 400K (a) | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-5.4 mini | 0.75 | 0.075 | none listed | 4.50 | 400K (a) | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-4o mini | 0.15 | 0.075 | none listed | 0.60 | 128K (a) | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| Claude Haiku 5.5, prompts up to 100K | 0.10 | 0.01 | 0.125 (5 min) / 0.20 (1 h) | 0.50 | 1M (a) | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Haiku 5.5, prompts over 100K | 0.50 | 0.05 | 0.625 / 1.00 | 2.50 | 1M (a) | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Haiku 4.5 | 1.00 | 0.10 | 1.25 / 2.00 | 5.00 | 200K (a) | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Gemini 2.5 Flash-Lite | 0.10 | 0.01 | storage 1.00/1M/h (explicit cache) | 0.40 | 1.05M (a) | [Google](https://aistudio.google.com/docs/pricing) |
| Gemini 3.1 Flash-Lite | 0.25 | 0.025 | storage 1.00/1M/h | 1.50 | 1.05M (a) | [Google](https://aistudio.google.com/docs/pricing) |
| Gemini 3.5 Flash-Lite | 0.30 | 0.03 | storage 1.00/1M/h | 2.50 | 1.05M (a) | [Google](https://aistudio.google.com/docs/pricing) |
| Gemini 3.8 Flash, to 31 Dec 2026 | 0.75 | 0.075 | storage 0.50/1M/h | 3.75 | 1.05M (a) | [Google](https://aistudio.google.com/docs/pricing) |
| Gemini 3.8 Flash, from 1 Jan 2027 | 1.50 | 0.15 | storage 1.00/1M/h | 7.50 | 1.05M (a) | [Google](https://aistudio.google.com/docs/pricing) |
| DeepSeek V4.1 Flash 1214, off-peak | 0.15 | 0.003 | none | 0.60 | 1M | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) |
| DeepSeek V4.1 Flash 1214, peak | 0.30 | 0.006 | none | 1.20 | 1M | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) |
| Mistral 5 Nano (list) | 0.105 | 0.0125 | none | 0.30 | 1.05M (a) | [Mistral](https://docs.mistral.ai/inference/pricing) |
| Mistral 5 Flash (list) | 0.21 | 0.025 | none | 0.60 | 1M | [Mistral](https://docs.mistral.ai/inference/pricing), [context](https://docs.mistral.ai/models/mistral-5-flash) |
| Mistral Small 4 | 0.15 | none on Mistral's page; OpenRouter shows 0.015 | none | 0.60 | 262K (a) | [Mistral](https://docs.mistral.ai/inference/pricing) |
| Ministral 3 14B / 8B / 3B | 0.20 / 0.15 / 0.10 | none listed | none | same as input | 262K / 262K / 131K (a) | [Mistral](https://docs.mistral.ai/inference/pricing) |
| Grok 4.3 (cheapest xAI text price; no small model listed) | 1.25 | 0.20 | none | 2.50 | 1M | [xAI](https://docs.grok.com/developers/models) |

(a) Context length from the [OpenRouter model API](https://openrouter.ai/api/v1/models), not confirmed on the provider's page.

**Open-weight models on hosts (primary: each host's own page or API)**

| Model | Host | Input | Cached | Output | Context | Source |
|---|---|---|---|---|---|---|
| DeepSeek V4.1 Flash 1214 | DeepInfra | 0.20 | 0.006 | 0.60 | 1.05M | [API](https://api.deepinfra.com/v1/openai/models) |
| | Together | 0.24 | 0.0048 | 0.96 | - | [page](https://www.together.ai/pricing) |
| | Fireworks | 0.15 | 0.003 | 0.60 | - | [page](https://docs.fireworks.ai/serverless/pricing) |
| GLM-5.3-Flash | DeepInfra | 0.15 | 0.03 | 0.50 | 1.05M | [API](https://api.deepinfra.com/v1/openai/models) |
| | Together | 0.15 | 0.03 | 0.50 | - | [page](https://www.together.ai/pricing) |
| | Fireworks | 0.15 | 0.03 | 0.50 | - | [page](https://docs.fireworks.ai/serverless/pricing) |
| | Mistral | 0.15 | 0.03 | 0.50 | - | [page](https://docs.mistral.ai/inference/pricing) |
| Gemma 4 31B | DeepInfra | 0.20 | - | 0.40 | 262K | [API](https://api.deepinfra.com/v1/openai/models) |
| Gemma 4 31B "turbo" | DeepInfra | 0.09 | 0.05 | 0.34 | 262K | [API](https://api.deepinfra.com/v1/openai/models) |
| Gemma 4 26B-A4B | DeepInfra | 0.07 | - | 0.34 | 262K | [API](https://api.deepinfra.com/v1/openai/models) |
| Qwen4 35B-A3B | DeepInfra | 0.06 | 0.003 | 0.36 | 1.05M | [API](https://api.deepinfra.com/v1/openai/models) |
| Qwen3.8 27B | DeepInfra | 0.20 | 0.05 | 2.50 | 262K | [API](https://api.deepinfra.com/v1/openai/models) |
| | Groq (preview, not for production) | 0.80 | - | 4.00 | 131K | [page](https://console.groq.com/docs/models) |
| Qwen3.5 9B | DeepInfra | 0.10 | - | 0.15 | 262K | [API](https://api.deepinfra.com/v1/openai/models) |
| | Together | 0.17 | - | 0.25 | - | [page](https://www.together.ai/pricing) |
| Hy4 Flash (Tencent) | DeepInfra | 0.07 | 0.003 | 0.281 | 1.05M | [API](https://api.deepinfra.com/v1/openai/models) |
| | Fireworks | 0.07 | 0.003 | 0.281 | - | [page](https://docs.fireworks.ai/serverless/pricing) |
| Llama 3.3 70B Turbo | DeepInfra | 0.10 | - | 0.32 | 131K | [API](https://api.deepinfra.com/v1/openai/models) |
| Llama 3.1 8B Turbo | DeepInfra | 0.02 | - | 0.04 | 131K | [API](https://api.deepinfra.com/v1/openai/models) |
| Llama 4 Scout | DeepInfra | 0.10 | - | 0.30 | 328K | [API](https://api.deepinfra.com/v1/openai/models) |
| Mistral Small 3.2 24B | DeepInfra | 0.075 | - | 0.20 | 128K | [API](https://api.deepinfra.com/v1/openai/models) |
| Mistral Nemo 12B | DeepInfra | 0.029 | - | 0.03 | 131K | [API](https://api.deepinfra.com/v1/openai/models) |
| MiniMax M3.1 Flash | Together, Fireworks | 0.15 | 0.015 | 0.60 | - | [Together](https://www.together.ai/pricing), [Fireworks](https://docs.fireworks.ai/serverless/pricing) |
| gpt-oss-120b | DeepInfra | 0.037 | 0.0185 | 0.17 | 131K | [API](https://api.deepinfra.com/v1/openai/models) |
| | Groq | 0.33 | - | 0.71 | 131K | [page](https://console.groq.com/docs/models) |
| gpt-oss-20b | Groq | 0.17 | - | 0.36 | 131K | [page](https://console.groq.com/docs/models) |

- Groq lists Llama 3.3 70B and Llama 3.1 8B as "contact sales", with no public price — [Groq](https://console.groq.com/docs/models)

**OpenRouter**
- One model has many endpoints at different prices. DeepSeek V4.1 Flash 1214 ranged from $0.02 to $0.90 input on 2026-12-22, at different quantization levels — [OpenRouter API](https://openrouter.ai/api/v1/models/deepseek/deepseek-v4.1-flash-1214/endpoints)
- Mistral 5 Flash is $0.105 / $0.0125 / $0.30 on the "zdr" endpoint and $0.084 / $0.01 / $0.24 on the "contributor" endpoint. Both carry a `discount` field of 0.5. No end date is shown — [OpenRouter API](https://openrouter.ai/api/v1/models/mistralai/mistral-5-flash/endpoints)
- This conflicts with Mistral's own list price of $0.21 / $0.025 / $0.60 — [Mistral](https://docs.mistral.ai/inference/pricing)

**Caching rules**

| Provider | Minimum prompt | Lifetime | Write fee | Notes |
|---|---|---|---|---|
| [Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 512 tokens (Haiku 5.5); 4,096 (Haiku 4.5) | 5 min, refreshed free on use; 1 h option | 1.25x / 2x input | Below the minimum it silently does not cache |
| [OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) | 1,024 (GPT-5.6 and later) | 30 min; 12 h option | 1.25x / 2.5x input | Explicit breakpoints limit what is written |
| [Google](https://aistudio.google.com/docs/caching) | 4,096 (Gemini 3.x and 4); 2,048 (Gemini 2.5) | best effort, up to 24 h | none for implicit caching | No guaranteed savings |
| [DeepSeek](https://api-docs.deepseek.com/guides/kv_cache) | none stated | hours to days | none | Automatic, best effort |
| [Mistral](https://docs.mistral.ai/studio-api/conversations/advanced/prompt-caching) | 64-token blocks | not stated | none listed | `prompt_cache_key` raises the hit chance |

- DeepSeek peak hours are 01:00-04:00 and 06:00-10:00 UTC, Monday to Friday, excluding Chinese public holidays — [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing)
- Mistral charges 10% more for regional (including EU) inference — [Mistral](https://docs.mistral.ai/inference/pricing)
- Anthropic's newer tokenizer (Claude 4.7 and later) yields about 30% more tokens for the same text than its older one — [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)

### Inferences
- A 3,000-token prompt is under Gemini 3.x's 4,096 minimum, so budget those models uncached. Gemini 2.5 Flash-Lite is unsafe to assume cached: the request exceeds 2,048 but the shared 2,000-token prefix does not.
- German evening use (18:00-24:00 CET = 17:00-23:00 UTC) falls in DeepSeek's off-peak price. German mornings, 07:00-11:00 CET, are peak.
- The OpenAI guide does not name GPT-6 Luna; the "GPT-5.6 and later" rules are assumed to cover it. The pricing page does list a write price for it.

### Gaps
- Z.ai's own GLM price page was not opened. GLM prices above come from four hosts that agree.
- Together, Fireworks and DeepInfra caching minimums and lifetimes were not checked. The Together and Fireworks pages were read through an automated extract.
- OpenRouter's platform fee was not checked.
- Meaning of Mistral's "contributor" endpoint not checked. It may involve data sharing; check before using it.

## Which models hold a persona, text naturally and handle German?

### Takeaway
No independent benchmark found covers persona, short texting and German together for the current small models. DeepSeek V4.1 Flash has the best direct role-play evidence, but that evidence is weak. The choice needs an in-house blind test in both languages.

### Cited Findings
**EQ-Bench 4** (medium strength: independent, 16-turn role-play chats, but scored by LLM judges, English, and about emotional skill, not persona). Data generated 2026-10-24, 32 models — [data](https://eqbench.com/eqbench4/eqbench4_data.js), [method](https://eqbench.com/)

| Rank of 32 | Model | Elo | Naturalness (0-10) |
|---|---|---|---|
| 1 | Claude Opus 5 (reference) | 1365 | 7.83 |
| 18 | GLM-5.2 | 1208 | 6.61 |
| 22 | DeepSeek V4 Pro | 1156 | 6.23 |
| 23 | GPT-5.6 Luna | 1146 | 5.22 |
| 26 | Gemma 4 31B | 1110 | 5.80 |
| 28 | Gemini 3.5 Flash | 1077 | 5.03 |
| 29 | Grok 4.3 | 1065 | 4.88 |
| 30 | Claude Haiku 4.5 | 1053 | 5.53 |
| 31 | Qwen3.6 27B | 1015 | 4.79 |
| 32 | Mistral Medium 3.5 | 983 | 5.09 |

- Of the shortlist below, only Gemma 4 31B itself was tested. The others appear only through older or larger relatives.

**"AI Roleplay Bench", September 2026** (weak: known only through a blog by a company that resells these models; the original could not be found) — [GPTProto](https://gptproto.com/blog/best-ai-model-for-sillytavern)
- 14 models, 840 replies, short scenarios. It does not measure drift over hundreds of messages.
- DeepSeek V4.1 Flash: 84.4 overall (leader Kimi K3: 86.3). It kept to the word limit in 28 of 28 core replies.
- GLM-5.3 Flash: 98.3 for strict voice, but 56.7 for robustness.
- GPT-6 Luna: 71.1 overall, 68.3 companion, 60.0 strict voice, 54.2 robustness.

**Usage** (weak: popularity, not quality)
- OpenRouter's role-play collection lists three DeepSeek V4.1 Flash versions first; GLM 5.3 Flash is 5th and GPT-6 Luna 6th. The ranking uses overall token volume, not role-play volume — [OpenRouter](https://openrouter.ai/collections/roleplay)

**Gemma 4 31B, user evidence** (weak: self-reported, English only)
- A fine-tune author reports 60% fewer clichés than the stock instruct model on 200 role-play prompts (1.23 to 0.52 per 100 words), which implies the stock model is cliché-prone — [Hugging Face](https://huggingface.co/Gryphe/Gemma-4-31B-StyleTune)

**German**
- Claude Haiku 5.5 scores 97.4% of its English result in German on Global-MMLU. This is vendor-reported, a knowledge test run at maximum effort, and not a test of chat style — [Anthropic](https://platform.claude.com/docs/en/build-with-claude/multilingual-support)
- Academic role-play benchmarks found cover English/Chinese ([RMTBench](https://arxiv.org/html/2507.20352v2)) and English/Russian ([PingPong](https://arxiv.org/html/2409.06820v4)), not German.

**Hidden thinking tokens** (matters for cost and latency)
- OpenRouter marks reasoning as mandatory for GLM-5.3-Flash, Mistral 5 Flash and Mistral 5 Nano (lowest setting "low"). It can be switched off for Haiku 5.5, GPT-6 Luna, DeepSeek V4.1 Flash 1214 and Qwen4 35B; Gemma 4 31B has it off by default — [OpenRouter API](https://openrouter.ai/api/v1/models)
- Mistral's docs confirm that GLM 5.3 Flash does not support "none", and that Mistral Small 4 does — [Mistral](https://docs.mistral.ai/studio-api/conversations/reasoning)

### Inferences
**Shortlist, in suggested test order**

| # | Model | Why test it | Main doubt |
|---|---|---|---|
| 1 | DeepSeek V4.1 Flash 1214 | Best role-play score among cheap models; obeyed word limits; many hosts | The score is for the September version; 1214 is tuned for coding agents; no German evidence |
| 2 | Claude Haiku 5.5 | Low price, 512-token cache minimum, the only German figure found | No role-play score; its predecessor Haiku 4.5 ranked 30th of 32 |
| 3 | GPT-6 Luna | Same price as Haiku 5.5, longer cache lifetime | Weakest role-play score of the three tested shortlist models |
| 4 | Gemma 4 31B | Open weights, no forced thinking, role-play fine-tunes exist | Mid-to-low EQ-Bench rank; cliché complaints |
| 5 | GLM-5.3-Flash | Top strict-voice score | Low robustness; thinking cannot be switched off |
| 6 | Mistral 5 Flash | EU vendor, regional inference | Released 17 Dec 2026 on OpenRouter; no chat evidence at all; thinking appears mandatory |

- If Mistral 5 Flash is too slow because of thinking, Mistral Small 4 ($0.15 / $0.60) is the Mistral option with thinking close to off.
- Left out: Grok (no small model, 29th of 32), Gemini Flash-Lite 3.x (dearer, uncacheable here), Qwen4 35B (cheapest credible price, but no chat evidence and a low-ranked relative).
- These notes were written by a Claude model, and Haiku 5.5 is on the list. Its placement rests on price and the German figure, not on role-play evidence.

### Gaps
- No German role-play or texting-style test was found for any shortlist model.
- Reddit threads were not found through search, so community views are thinly covered.
- Nothing found measures persona drift over weeks of chat.

## What do 1,000 replies cost?

### Takeaway
The shortlist costs about $0.30-0.68 per 1,000 replies uncached at list prices (up to $1.00 at DeepSeek peak), and about $0.16-0.31 when every reply hits the cache ($0.41 at DeepSeek peak). Cache hit rate and hidden thinking move the result more than the choice of model.

### Cited Findings
Workload: 1,000 replies × 3,000 input = 3.0M input tokens (2.0M cacheable + 1.0M fresh); 1,000 × 80 output = 0.08M output tokens. Prices are from the tables above ([OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [DeepInfra](https://api.deepinfra.com/v1/openai/models), [Mistral](https://docs.mistral.ai/inference/pricing), [OpenRouter](https://openrouter.ai/api/v1/models/mistralai/mistral-5-flash/endpoints)).

| Model | No caching: 3.0×in + 0.08×out | Every reply hits: 2.0×cached + 1.0×in + 0.08×out | 70% hits (assumed) | Add per 200 hidden thinking tokens/reply |
|---|---|---|---|---|
| Claude Haiku 5.5 (Anthropic) | 3.0×0.1 + 0.08×0.5 = **$0.3400** | 2.0×0.01 + 1.0×0.1 + 0.08×0.5 = **$0.1600** | $0.2290 | +$0.1000 |
| GPT-6 Luna (OpenAI) | 3.0×0.1 + 0.08×0.5 = **$0.3400** | 2.0×0.01 + 1.0×0.1 + 0.08×0.5 = **$0.1600** | $0.2290 | +$0.1000 |
| DeepSeek V4.1 Flash 1214 (DeepSeek, off-peak) | 3.0×0.15 + 0.08×0.6 = **$0.4980** | 2.0×0.003 + 1.0×0.15 + 0.08×0.6 = **$0.2040** | $0.2922 | +$0.1200 |
| same, peak hours | 3.0×0.3 + 0.08×1.2 = **$0.9960** | 2.0×0.006 + 1.0×0.3 + 0.08×1.2 = **$0.4080** | $0.5844 | +$0.2400 |
| GLM-5.3-Flash (DeepInfra / Together / Fireworks / Mistral) | 3.0×0.15 + 0.08×0.5 = **$0.4900** | 2.0×0.03 + 1.0×0.15 + 0.08×0.5 = **$0.2500** | $0.3220 | +$0.1000 |
| Gemma 4 31B "turbo" (DeepInfra) | 3.0×0.09 + 0.08×0.34 = **$0.2972** | 2.0×0.05 + 1.0×0.09 + 0.08×0.34 = **$0.2172** | $0.2412 | +$0.0680 |
| Gemma 4 31B standard (DeepInfra) | 3.0×0.2 + 0.08×0.4 = **$0.6320** | no cached price listed | $0.6320 | +$0.0800 |
| Mistral 5 Flash (Mistral list price) | 3.0×0.21 + 0.08×0.6 = **$0.6780** | 2.0×0.025 + 1.0×0.21 + 0.08×0.6 = **$0.3080** | $0.4190 | +$0.1200 |
| Mistral 5 Flash (OpenRouter, 50%-off "zdr" endpoint) | 3.0×0.105 + 0.08×0.3 = **$0.3390** | 2.0×0.0125 + 1.0×0.105 + 0.08×0.3 = **$0.1540** | $0.2095 | +$0.0600 |

### Inferences
- **Write fees:** for Haiku 5.5 and GPT-6 Luna, a reply that misses and writes the 2,000-token prefix costs 2.0×0.125 + 1.0×0.10 + 0.08×0.50 = $0.39 per 1,000, more than not caching ($0.34). The 70% column includes this. Caching breaks even at a hit rate of about 22% (0.05 / 0.23).
- **Hit rate:** the 70% figure is an assumption, not a measurement. If the 2,000 tokens are one character prompt shared by all users and placed first, steady traffic should keep it warm. If they hold per-user memory, replies hours apart will miss a 5-minute or 30-minute cache; use the uncached column.
- **Thinking:** 200 hidden tokens per reply is illustrative. GLM-5.3-Flash and Mistral 5 Flash would always carry some such cost.
- **Token counts:** the same text gives different counts per model. If Claude needs 30% more tokens than the 3,000/80 assumed, Haiku 5.5 rises to $0.44 uncached and $0.21 cached. This is a sensitivity case, not a measured difference from other vendors.
- **Planning value:** $0.50 per 1,000 replies covers most uncached cases with thinking off. The exceptions are DeepSeek at peak, Mistral 5 Flash at list price and standard Gemma 4 31B. Example: 30 replies a day × 30 days = 900 replies, about $0.45 per user per month.

### Gaps
- Extra calls (memory summaries, moderation, proactive messages, images, voice) are not included.
- No live test calls were made, so real token counts, thinking lengths and hit rates are unmeasured.
