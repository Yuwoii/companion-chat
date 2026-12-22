# Text-to-speech for short voice notes in an AI companion chat app

All URLs accessed 2026-12-22. "Search only" means the source was seen as a search result, not opened. Prices exclude tax. No audio was generated or listened to, so nothing here is a quality judgement. This is a reading of public terms, not legal advice.

## Recommendation

### Takeaway
Default to ElevenLabs for both jobs: v4 for pre-recorded clips, v4 Turbo or Flash for live notes, using its "Infinity" voices. Inworld is the cheaper live option for strictly non-sexual use, but its terms call for deleting outputs on termination. Avoid Azure (bans romantic chatbots), OpenAI TTS (shuts down 6 January 2027) and Hume (retired 13 November 2026).

### Cited Findings
- ElevenLabs lists v4 at $0.08 and v4 Turbo and Flash/Turbo at $0.04 per 1,000 characters. — [ElevenLabs API pricing](https://elevenlabs.io/pricing/api)
- ElevenLabs "Infinity voices" are built by ElevenLabs from licensed recordings and have an infinite notice period. — [Voice Library docs](https://elevenlabs.io/docs/eleven-creative/voices/voice-library)
- Inworld sells to companion apps on a dedicated page. — [Inworld social and companions](https://inworld.ai/social-companions)
- Inworld terms: "Upon termination, your license ends, and you must delete all Services, Models and Outputs." — [Inworld Terms, effective 11 June 2025](https://inworld.ai/terms)

### Inferences
| Job | First choice | Alternative | Why |
|---|---|---|---|
| (a) Batch clips | ElevenLabs v4, paid plan, Infinity voice | Self-hosted Qwen3-TTS or Kokoro (both Apache-2.0) | Tiny one-off spend; customer keeps output rights; no delete-on-termination clause found |
| (b) Live notes | ElevenLabs v4 Turbo or Flash ($0.12/user/month) | Inworld TTS-2 ($0.06) or TTS-2 Flash ($0.045) | One vendor keeps a character's voice the same in clips and live notes |
- Batch example: 1,000 clips x 150 characters = 150,000 characters x $0.08/1,000 = $12.00 on ElevenLabs v4. Price hardly matters for batch, so choose on voice and rights.
- Live example at 10,000 users who all use 20 notes: ElevenLabs $0.04 tier = $1,200/month; Inworld TTS-2 on demand = $600; Inworld TTS-2 Flash on demand = $450.
- Before launch, get written confirmation from the chosen vendor that a romantic companion app is acceptable. No vendor's terms reviewed here expressly permit it.

### Gaps
- Voice quality, latency and pronunciation were not tested. A listening test is needed.

## What does each option cost, and what are the plan minimums?

### Takeaway
Listed hosted prices run from about $0.001 (Kokoro) to $0.08 (ElevenLabs v4) per 1,000 characters for the main models, with outliers above that. Two of the named vendors are no longer viable for a new build.

### Cited Findings
| Option | Price per 1,000 characters | Plan minimum | Source |
|---|---|---|---|
| ElevenLabs v4, v3, v2 Multilingual | $0.08 | Pay as you go has no monthly fee; Starter $6, Creator $22, Pro $99, Scale $299, Business $990 | [pricing](https://elevenlabs.io/pricing/api) |
| ElevenLabs v4 Turbo, v3 Conversational, Flash/Turbo | $0.04 | Same | [pricing](https://elevenlabs.io/pricing/api) |
| Cartesia (1 credit per character) | $0.05 on Pro; $0.039 on Startup; $0.037 on Scale (calculated) | Pro $5 for 100K credits; Startup $49 for 1.25M; Scale $299 for 8M. Overage $65 / $45 / $38 per 1M | [pricing](https://cartesia.ai/pricing) |
| OpenAI tts-1 / tts-1-hd | $0.015 / $0.030 | None shown | [pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI gpt-4o-mini-tts | $0.60 per 1M text tokens in, $12 per 1M audio tokens out | None shown | [pricing](https://developers.openai.com/api/docs/pricing) |
| Google Chirp 3 HD | $0.030, first 1M characters/month free | None shown | [pricing](https://cloud.google.com/text-to-speech/pricing) |
| Google Neural2 | $0.016, first 1M free | None shown | [pricing](https://cloud.google.com/text-to-speech/pricing) |
| Google Standard and WaveNet | $0.004, first 4M free | None shown | [pricing](https://cloud.google.com/text-to-speech/pricing) |
| Azure Neural / Neural HD (East US) | $0.015 / $0.022 | Pay as you go; 80M-character commitment is $960/month | [Azure retail price API](https://prices.azure.com/api/retail/prices?$filter=productName%20eq%20'Azure%20Speech'%20and%20armRegionName%20eq%20'eastus') |
| Inworld TTS-2 / TTS-2 Flash, on demand | $0.020 / $0.015 | $0. Growth plan ($1,500/month) falls to $0.012 / $0.007 | [pricing](https://inworld.ai/pricing) |
| Fish Audio s3-pro | $0.015 per 1,000 UTF-8 bytes | None. drama-3 is $0.050 | [pricing](https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits) |
| Kokoro-82M, hosted | $0.00099 on DeepInfra; $0.02 on fal | None shown | [DeepInfra](https://deepinfra.com/hexgrad/Kokoro-82M), [fal](https://fal.ai/models/fal-ai/kokoro/american-english) |
| Chatterbox / Turbo, hosted | $0.025 / $0.020 on fal | None shown | [fal](https://fal.ai/models/fal-ai/chatterbox/text-to-speech), [fal Turbo](https://fal.ai/models/fal-ai/chatterbox/text-to-speech/turbo) |
| Qwen3-TTS, hosted | $0.020 on DeepInfra | None shown | [DeepInfra](https://deepinfra.com/Qwen/Qwen3-TTS) |

- ElevenLabs Starter includes 75,000 characters on v4 or 150,000 on v4 Turbo/Flash. The plan-to-allowance mapping was inferred from table order. — [pricing](https://elevenlabs.io/pricing/api)
- Google Gemini-TTS is priced per token, with audio at 25 tokens per second and no free tier. Gemini 3.8 Flash TTS (Preview) is $0.50 in / $9 out per 1M tokens until 31 December 2026, then $1 / $18. Flash-Lite is $0.50 / $6, then $1 / $12. — [pricing](https://cloud.google.com/text-to-speech/pricing)
- Azure's public pricing page showed blank amounts. The figures come from Microsoft's price API, which dates the $22 HD rate from 1 March 2026. — [Azure page](https://azure.microsoft.com/en-us/pricing/details/speech/), [price API](https://prices.azure.com/api/retail/prices?$filter=productName%20eq%20'Azure%20Speech'%20and%20armRegionName%20eq%20'eastus')
- OpenAI: tts-1, tts-1-hd and gpt-4o-mini-tts shut down on 6 January 2027 (notice given 1 October 2026). The replacement, gpt-realtime-2.1-mini, does not work on the speech endpoint. — [deprecations](https://developers.openai.com/api/docs/deprecations), [TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)
- OpenAI gpt-realtime-2.1-mini costs $10 in / $20 out per 1M audio tokens and $0.60 in / $2.40 out per 1M text tokens. — [pricing](https://developers.openai.com/api/docs/pricing)
- Hume retired its Octave TTS API, including Octave 2, on 13 November 2026. — [Hume retirement notice](https://dev.hume.ai/home/support/retired-voice-apis)

**Open-weight licences**

| Model | Licence | Status and cautions | Source |
|---|---|---|---|
| Kokoro-82M | Apache-2.0 | Model card says training data includes synthetic audio from closed TTS models of large providers | [model card](https://huggingface.co/hexgrad/Kokoro-82M) |
| Chatterbox | MIT | Retired August 2026 and no longer maintained. Every file carries an imperceptible Perth watermark. Examples use a reference clip | [GitHub](https://github.com/resemble-ai/chatterbox) |
| Qwen3-TTS 1.7B CustomVoice | Apache-2.0 | 9 preset voices | [model card](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) |
| Fish Audio S2-Pro weights | Fish Audio Research License | Self-hosting commercially needs a separate licence | [model card](https://huggingface.co/fishaudio/s2-pro) |

### Inferences
- OpenAI and Hume should drop off the shortlist. Chatterbox still works under MIT but is a weak base for a new product because nobody maintains it.
- Google's previewed Gemini-TTS prices double on 1 January 2027, so budget on the January rates.

### Gaps
- Inworld's Enterprise price for TTS-2 conflicts: "as low as $5" per 1M on its [pricing page](https://inworld.ai/pricing), $10 on its [TTS page](https://inworld.ai/tts).
- Self-hosting GPU cost was not measured.
- Commitment or committed-use discounts outside those listed were not priced.

## Who holds the rights, and can clips be stored and replayed?

### Takeaway
Most vendors leave output with the customer or disclaim ownership. ElevenLabs, Cartesia and Fish Audio require a paid tier for commercial use. Inworld's delete-on-termination clause is the main obstacle to a permanent clip library.

### Cited Findings
| Option | Output rights | Paid plan needed? | Storing and replaying | Source |
|---|---|---|---|---|
| ElevenLabs | "You retain all rights in and to your Output", as between the parties | Yes. Free use is non-commercial only | Downloaded output may be used outside the service, subject to the terms and use policy. No time limit found | [Terms, 9 Oct 2026](https://elevenlabs.io/terms-of-use) |
| Cartesia | Does not claim ownership; gives no warranty that you own it | Yes. Free plan excludes commercial use; Pro ($5) includes it | Downloadable outputs may be used outside the service, subject to terms. No time limit found | [Terms, 14 June 2024](https://cartesia.ai/legal/terms.html), [pricing](https://cartesia.ai/pricing) |
| OpenAI | Customer "owns all Output" | API is paid | No storage limit found in the parts reviewed | [Services Agreement](https://openai.com/policies/services-agreement/) |
| Google Cloud | Google asserts no ownership in new IP in Generated Output (generative services) | No separate licence tier found | Generated Output is Customer Data; no limit found in the parts reviewed | [Service Terms](https://cloud.google.com/terms/service-terms) |
| Inworld | Assigns its rights in Outputs to customer | Free on-demand plan lists a commercial licence | Must delete Outputs on termination | [Terms](https://inworld.ai/terms), [pricing](https://inworld.ai/pricing) |
| Fish Audio | Paid users licensed for commercial use. No clear output-ownership clause found | Yes. Free use is non-commercial; s3-pro-free is for testing only | No explicit rule found | [Terms, 18 Aug 2024](https://fish.audio/terms/), [pricing](https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits) |

- ElevenLabs Voice Library voices belong to contributors who can withdraw them. Output made before the notice period ends "will continue to exist and remain available for use thereafter". — [Voice Library Addendum](https://elevenlabs.io/vla)
- Some ElevenLabs library voices have no notice period; the maximum is 2 years, except Infinity voices. Some have "Live Moderation", which checks text against prohibited categories. Free users cannot use library voices through the API. — [Voice Library docs](https://elevenlabs.io/docs/eleven-creative/voices/voice-library)
- Inworld's service-specific terms (14 May 2026) also say the customer retains all rights in Output. — [Service Specific Terms](https://inworld.ai/service-specific-terms)

### Inferences
- An ordinary ElevenLabs library voice is fine for stored clips but risky for live notes, since the voice can disappear. Infinity voices avoid this.
- Ask Inworld to waive the deletion clause in writing before building a clip library on it. Its two documents pull in different directions.
- Apache-2.0 and MIT models carry no vendor account to terminate, so they offer the most durable position for stored clips. Neither licence warrants rights in the voices themselves.
- No terms reviewed bar stock voices from companion products by name, except through the content rules below.

### Gaps
- Microsoft's output-ownership terms (Product Terms) were not checked, because its romance ban already rules it out.
- Fish Audio community voices: rights depend on the uploader; no blanket clearance found.

## Do the terms allow companion, romantic or adult use, and is AI disclosure required?

### Takeaway
Only Microsoft expressly bans romantic chatbots. Others are silent on romance; Google and Fish Audio bar sexually explicit content, and Inworld bars even suggestive content. Assume AI disclosure is needed everywhere.

### Cited Findings
| Option | Companion / romantic | Adult content | AI disclosure |
|---|---|---|---|
| ElevenLabs ([use policy, 9 Oct 2026](https://elevenlabs.io/use-policy)) | Not named. Bans "creating harmful emotional dependency or undue influence" | Bans "certain forms", including visual depictions of explicit acts, erotica involving incest, bestiality or necrophilia, and non-consensual intimate content | Required where law requires it or silence would materially mislead. No removing watermarks to disguise AI content |
| Cartesia ([AUP, 23 July 2025](https://cartesia.ai/legal/acceptable-use.html); [terms](https://cartesia.ai/legal/terms.html)) | Not named | Terms bar "obscene" content; AUP bars anything "objectionable" at its sole discretion. No output representing under-18s | No explicit rule; misleading content banned |
| OpenAI ([usage policies, 17 Dec 2026](https://openai.com/policies/usage-policies/); [TTS guide](https://developers.openai.com/api/docs/guides/text-to-speech)) | No romance rule found | Bars sexual violence and non-consensual intimate content; no general adult ban found in the text reviewed | Required: clear disclosure that the voice is AI |
| Google ([use policy](https://policies.google.com/terms/generative-ai/use-policy); [service terms](https://cloud.google.com/terms/service-terms)) | Not named | Bars content for "pornography or sexual gratification". Generative services may not be used in apps likely to be accessed by under-18s | May not misrepresent provenance; wording tightens on [5 January 2027](https://policies.google.com/terms/generative-ai/use-policy/update) |
| Azure ([code of conduct, 1 May 2026](https://learn.microsoft.com/en-us/legal/ai-code-of-conduct)) | **Banned**: chatbots that "are erotic, romantic, or used for erotic or romantic purposes" | Banned, including sexually suggestive content | Required, including synthetic nature of voices |
| Inworld ([AUP, 11 June 2025](https://inworld.ai/acceptable-use-policy)) | Markets to [companion apps](https://inworld.ai/social-companions); romance not named | Bars tools that "may be inappropriate for minors", including "sexually explicit or suggestive content" and "mature themes" | Mandatory: "always clearly and prominently disclose" |
| Fish Audio ([terms](https://fish.audio/terms/)) | Not named | Bars user submissions with "sexually explicit content or pornography", and "obscene" use | May not present content as entirely human-made; proactive disclosure encouraged |

- ElevenLabs bans apps directed at under-18s unless approved in writing. — [use policy](https://elevenlabs.io/use-policy)
- Inworld audio contains watermarks and spectral fingerprints. — [Inworld TTS](https://inworld.ai/tts)
- California SB 243, in effect since 1 January 2026, requires clear notice that a companion chatbot is AI where a reasonable person could be misled, and allows private lawsuits (search only). — [Skadden](https://skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law), [MoFo](https://www.mofo.com/resources/insights/251120-new-york-and-california-enact-landmark-ai)
- New York's companion law has applied since 5 November 2025 (search only). — [MoFo](https://www.mofo.com/resources/insights/251120-new-york-and-california-enact-landmark-ai)
- EU AI Act Article 50 has applied since 2 August 2026. Providers of synthetic-audio systems already on the market had until 2 December 2026 for machine-readable marking (search only). — [Baker Botts](https://www.bakerbotts.com/thought-leadership/publications/2026/september/eu-ai-act-article-50-transparency-obligations-go-live), [Ropes & Gray](https://www.ropesgray.com/en/insights/viewpoints/2026/08/102nfqm/you-talkin-to-me-operationalising-the-eu-ai-acts-transparency-obligations)

### Inferences
- Non-sexual affectionate notes look compatible with ElevenLabs, Cartesia, Google, Fish Audio and Inworld, but this is a reading of silence, not permission.
- ElevenLabs has the most room for mildly adult audio: its named list does not include ordinary consensual erotica. The list is introduced with "This includes", so it may not be complete. Do not treat it as clearance.
- Inworld is unsuitable if any suggestive content is planned. Even romance between adults could be read as a "mature theme".
- Apache-2.0 and MIT contain no content rules, but hosts such as DeepInfra and fal have their own terms, and app-store and payment rules still apply.
- Label voice notes as AI-generated in the interface and keep any embedded watermark.

### Gaps
- No vendor statement was found that expressly approves romantic companion use.
- DeepInfra and fal content terms were not reviewed.
- Whether Google classes Chirp 3 HD as a "Generative AI Service" is not stated outright. Its docs call it built on [generative models](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd), and the [services list](https://cloud.google.com/terms/services) includes any generative feature of a service, so assume yes.

## What do 20 voice notes of 150 characters cost per user per month?

### Takeaway
Between about $0.003 and $0.24 per user per month. ElevenLabs costs $0.24 on v4 or $0.12 on Turbo/Flash; Inworld TTS-2 costs $0.06.

### Cited Findings
Volume: 20 x 150 = 3,000 characters, or 3 x the price per 1,000. Rates are from the pricing sources above.

| Option | Arithmetic | Per user per month |
|---|---|---|
| ElevenLabs v4 | 3 x $0.08 | $0.24 |
| ElevenLabs v4 Turbo / Flash | 3 x $0.04 | $0.12 |
| Cartesia Pro | 3 x $0.05 | $0.15 |
| Cartesia Startup | 3 x ($49 / 1,250) | $0.118 |
| Cartesia Scale | 3 x ($299 / 8,000) | $0.112 |
| OpenAI tts-1 / tts-1-hd (ends 6 Jan 2027) | 3 x $0.015 / 3 x $0.030 | $0.045 / $0.09 |
| Google Chirp 3 HD | 3 x $0.030 | $0.09 after free tier |
| Google Neural2 | 3 x $0.016 | $0.048 after free tier |
| Google Standard / WaveNet | 3 x $0.004 | $0.012 after free tier |
| Azure Neural / HD (bans romance) | 3 x $0.015 / 3 x $0.022 | $0.045 / $0.066 |
| Inworld TTS-2 / Flash, on demand | 3 x $0.020 / 3 x $0.015 | $0.06 / $0.045 |
| Fish Audio s3-pro (plain English text) | 3 x $0.015 | $0.045 |
| Kokoro on DeepInfra | 3 x $0.00099 | $0.003 |
| Chatterbox / Turbo on fal | 3 x $0.025 / 3 x $0.020 | $0.075 / $0.06 |
| Qwen3-TTS on DeepInfra | 3 x $0.020 | $0.06 |
| Hume | Retired | n/a |

### Inferences
- Gemini-TTS estimate, assuming 1,000 characters is about 1 minute (rate quoted on the [Kokoro card](https://huggingface.co/hexgrad/Kokoro-82M)) and 4 characters per text token (assumption). 3 minutes x 60 x 25 = 4,500 audio tokens; 3,000 / 4 = 750 text tokens. Gemini 3.8 Flash from January: 4,500 x $18/1M + 750 x $1/1M = $0.082. Flash-Lite from January: 4,500 x $12/1M + 750 x $1/1M = $0.055.
- Google's free 1M Chirp characters cover about 333 users (1,000,000 / 3,000). ElevenLabs Starter's 150,000 Turbo/Flash characters cover 50.
- Cartesia plan rates assume the full allowance is used. At low volume the plan fee is the real cost.
- Regenerating bad takes and any style-tag characters would raise these figures.

### Gaps
- No per-minute estimate for OpenAI gpt-4o-mini-tts: OpenAI's pricing page gives no tokens-per-minute figure, and the model is shutting down.
