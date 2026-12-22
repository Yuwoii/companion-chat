# Payment processing for an AI companion subscription (Swiss merchant)

All sources accessed 22 December 2026. Labels used below: **[primary]** = the processor's or network's own document, read directly. **[search extract]** = the site refused automated access (HTTP 403), so the wording comes from a search engine's extract, not a full read. **[secondary]** = third party. No company was contacted.

## 1. What do Stripe, Paddle, Lemon Squeezy, PayPal and Polar say about AI companions, AI content and adult content?

### Takeaway
None of the five names SFW AI companions as clearly allowed. Stripe is silent on them, which makes it the best first application for the SFW version. Polar bans "AI relationship services" outright, Paddle is doubtful, and Lemon Squeezy has closed sign-ups. Stripe, Paddle, Lemon Squeezy and Polar all prohibit an adult version. PayPal's current adult wording could not be read first-hand.

### Cited Findings

**Stripe (list last updated 22 September 2026) [primary]**
- Prohibits "pornography and other mature audience content (including literature, imagery, and other media) designed for the purpose of sexual gratification", "adult live-chat features", and "any artificial-intelligence generated content that meets the above criteria". "Literature" means text-only erotic chat is caught, not just images. — [Stripe list](https://stripe.com/legal/restricted-businesses)
- "We can't currently work with businesses that sell or offer adult content or services"; the FAQ also names "sexually oriented dating services". — [Stripe FAQ](https://support.stripe.com/questions/prohibited-and-restricted-businesses-list-faqs)
- Prohibits negative-option marketing and "reduced price trials with unclear or hidden pricing". Approval in restricted categories can be "modified or revoked by Stripe at any time". — [Stripe list](https://stripe.com/legal/restricted-businesses)
- Two **restricted** (review needed) categories sit close to this product: "online dating and matchmaking services", and stored value, where "seller-maintained stored value or credits may be subject to limits". Own-app chat credits are therefore not banned but may be capped. — [Stripe list](https://stripe.com/legal/restricted-businesses)
- The list does not mention AI companions, AI girlfriends/boyfriends or relationship chatbots. **Policy silent; needs written confirmation.** — [Stripe list](https://stripe.com/legal/restricted-businesses)
- Third-party views conflict. One vendor says a non-sexual companion may be approved after review ([MobiusPay](https://mobiuspay.com/blog/will-stripe-and-paypal-accept-nsfw-ai)). Another says most romantic or intimate companions are outside Stripe's policy ([The Payments Edge](https://thepaymentsedge.com/high-risk-merchants/ai-companion-payment-processing-guide/)). [secondary, search extracts; both sites have a commercial interest in high-risk processing]

**Stripe Managed Payments (Stripe as merchant of record) [primary]**
- Switzerland (CH) is a supported business location. Eligible tax codes include "Artificial Intelligence as a Service – Personal Use", described as covering "LLMs, image generators, or chatbots". The product must be fully automated and sold directly. — [Eligibility](https://docs.stripe.com/payments/managed-payments/eligibility.md)
- This shows that consumer chatbots are an eligible product type. It does not say companions are approved.

**Paddle (policy last updated 13 April 2026) [primary]**
- Prohibits "sexually-oriented or pornographic products or services, any material of a lewd and lascivious nature, dating services/applications, or any other products/services intended for this industry". — [Paddle AUP](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle)
- Under content generation it lists deep fakes, face swaps, voice impersonation and use of a person's likeness without consent. "Human-like faces in realistic, stylized, or animated forms" is a **Restricted Category** that gets enhanced due diligence. — [Paddle AUP](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle)
- It also prohibits "virtual currency or stored value, including... store credit". This could be read to cover chat credits. — [Paddle AUP](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle)
- AI companions are not named. **Policy silent; needs written confirmation** on companions, avatar images and credits.

**Lemon Squeezy [primary]**
- "No longer accepting new sign-ups and will shut down on March 31, 2027"; it directs sellers to Stripe Managed Payments. — [Lemon Squeezy](https://www.lemonsqueezy.com/)
- Its list prohibits "sexually-oriented or pornographic content of any kind, including NSFW chatbots" and dating sites. — [Prohibited products](https://docs.lemonsqueezy.com/help/getting-started/prohibited-products)

**Polar [primary]**
- Prohibits "adult AI-generated content **and AI relationship services**". — [Polar AUP](https://polar.sh/legal/acceptable-use-policy)
- Chatbot generators and AI content-generation tools (text, image, video, voice) are restricted and "may not be accepted"; NSFW is excluded. — [Polar AUP](https://polar.sh/legal/acceptable-use-policy)

**PayPal**
- The only Swiss-branded policy file read directly is old (17 July 2023). It bars "certain sexually oriented materials or services" and "items that are considered obscene", without defining "certain". — [PayPal CH AUP PDF](https://www.paypalobjects.com/marketing/ua/pdf/CH/en/acceptableuse-full.pdf) [primary, probably superseded]
- A policy tracker says the current AUP is dated 4 November 2026. From an earlier capture (May 2026) it lists a **pre-approval** item for mature adult content that names video on demand and webcam, plus a ban on certain sexually oriented materials. — [ConductAtlas](https://conductatlas.com/platform/paypal/paypal-acceptable-use-policy/) [secondary]
- No PayPal text on AI companions was found. **Needs written confirmation.**

### Inferences
- For the SFW version: apply to Stripe with a full product description (romantic tone, avatar images, age gate, moderation), and get the answer in writing. Pay the extra for Managed Payments if VAT handling is wanted.
- Do not plan on Polar or Lemon Squeezy. Treat Paddle as a second choice.
- An adult version must not run on the Stripe account. A separate product, site and processor is safer than an "adult mode" toggle, because Stripe reviews what the business offers.
- "SFW" has to be true in practice. If the bot produces erotic text on request, it falls within Stripe's wording.

### Gaps
- No processor publishes where "romantic" ends and "sexual" begins.
- PayPal's November 2026 text could not be retrieved (HTTP 403 or truncated page).

## 2. Which adult-friendly processors accept AI companion or AI adult content and Swiss merchants, and at what cost?

### Takeaway
Segpay is the only one of the four found to publish AI-specific onboarding guidance, so it is the best-evidenced option. Epoch lists Switzerland by name and publishes clear fees (15%, USD 1,950 a year, no reserve), but its merchant pages do not mention AI. Verotel accepts merchants "worldwide" but costs more and holds a 10% reserve. No processor's own page was found that says AI companion chat is accepted, so all four need written confirmation.

### Cited Findings

| | AI stance in own documents | Swiss merchants | Processing fee | Setup / annual | Reserve |
|---|---|---|---|---|---|
| **Segpay** | Published AI guidance; AI content is under its content rules | "Europe" stated; Switzerland not confirmed | Quote only; third-party estimate 9–14% | Visa USD 950 + Mastercard USD 500 a year | 5%, 6 months rolling |
| **Epoch** | Silent | Yes, listed by name | 15.00% up to USD 5,000/week, falling to 13.25% | No setup fee; USD 1,950 initial and annual card registration | None |
| **Verotel** | Silent | Yes ("Worldwide") | Basic 15.5%; Premium 14.0–13.0%; **+1.5% on renewals** | Basic EUR 500 a year (renewal waived at EUR 100+/week); Premium EUR 0 | 10%, 6 months rolling |
| **CCBill** | Silent in AUP | Not confirmed | Not published; older third-party figure 10.8–14.5% | Visa USD 950 + Mastercard USD 1,000 a year | Decided at underwriting |

**Segpay**
- Its prohibited-content rules (non-consent, intoxication, incest, violence, weapons and more) explicitly apply to "AI-generated and computer content", including wording and descriptions. All content needs review before publication. — [Segpay prohibited content](https://gethelp.segpay.com/docs/Content/ComplianceDocs/ProhibitedContent.htm) [primary]
- "User uploads are prohibited on AI sites." — [Segpay UGC](https://gethelp.segpay.com/docs/Content/ComplianceDocs/UserGeneratedContent.htm) [primary]
- It has a roadmap for adult AI site approval that favours closed-loop systems and says AI chatbots should have built-in moderation. — [Segpay roadmap](https://segpay.com/blog/your-roadmap-for-adult-ai-site-approval/) [search extract; post is about 20 months old]
- It says it underwrites AI programs like user-generated content sites, that prompts should be tightly defined, and that most acquirers are staying away from AI-generated adult sites. — [Segpay on AI content](https://segpay.com/blog/ai-generated-content/) [search extract]
- Fees vary by model and volume; registration is USD 950 (Visa) and USD 500 (Mastercard) a year; 5% six-month rolling reserve; it can process for merchants in the US, UK and Europe. — [Segpay FAQ](https://cs.segpay.com/faq/) [search extract]
- It asks for proof of "material presence" in the country of registration, age verification and a complaints link. — [Segpay checklist](https://segpay.com/wp-content/uploads/2024/12/Adult_Content_Website_Checklist.pdf) [search extract]
- The 9–14% rate and a USD 0.10 authorisation fee are third-party figures. — [PaymentPop](https://paymentpop.com/merchant-accounts/segpay-reviews/), [The Payments Edge](https://thepaymentsedge.com/payments/processor-showdown-2025/) [secondary, search extracts; which site gave which figure was not checked]

**Epoch** — [Epoch merchant page](https://epoch.com/business_services) [primary]
- Switzerland is on its qualifying-country list. The business must be incorporated in the card networks' Europe region **and at least one principal must live there**.
- 15.00% up to USD 5,000 average weekly volume, then tiers down to 13.25%. No transaction, monthly or decline fee. USD 1 per refund, USD 12.50 per chargeback.
- "We do not withhold any reserve." Card registration is USD 1,950 initially and each year.
- Supports recurring billing, tokens/credits and one-click purchases, and lists TWINT and PayPal as payment types.
- The page does not mention adult content or AI. **Policy silent; needs written confirmation.**

**Verotel** — [Price chart](https://www.verotel.com/en/pricechart.html), [Merchant agreement](https://www.verotel.com/en/merchantagreement.html) [primary; page footer dated 2023]
- Advertises "Adult? No problem!" — [Verotel home](https://www.verotel.com/en/index.html).
- Basic: 15.5% flat, no history needed. Premium: 14.0% down to 13.0%, needs 6 months of processing statements, and EUR 25 a week if volume is under EUR 1,000 a week.
- Recurring charges after the first cost an extra 1.5 points. A 2.5-point surcharge applies if chargebacks reach 1.0%. No refund or chargeback fees.
- The agreement holds 10% for 26 weeks and lets Verotel adjust it.
- Neither page mentions AI. **Policy silent; needs written confirmation.**

**CCBill**
- No standard rates published. High-risk merchants pay annual registration of Visa USD 950 and Mastercard USD 1,000. — [CCBill pricing](https://ccbill.com/pricing) [primary]
- The AUP requires clear disclosure of trials and recurring charges, bans "extreme violence, incest... rape" in images **or wording**, and does not mention AI. After suspension, funds can be held six months to a year. — [CCBill AUP](https://ccbill.com/cs/client/policies/ccbill/acceptable_use.html) [primary]
- The AUP does not address chat credits. CCBill has Irish and UK payment-institution entities, but no Swiss eligibility statement was found. — [CCBill AUP](https://ccbill.com/cs/client/policies/ccbill/acceptable_use.html), [CCBill pricing](https://ccbill.com/pricing) [primary]
- 10.8–14.5% for adult is an older third-party figure. — [Merchant Machine](https://merchantmachine.co.uk/ccbill) [secondary, search extract]. A July 2026 review says CCBill no longer publishes rates and mentions a rolling reserve and a six-month hold after cancellation. — [Merchant Maverick](https://www.merchantmaverick.com/reviews/ccbill-review/) [secondary]

**Others**
- MobiusPay ([site](https://mobiuspay.com/blog/mastercard-adult-content-rules)) and Corepay ([page](https://corepay.net/industries/ai-adult-chatbot-payment-processing-experts/)) market adult-AI merchant accounts. No Swiss eligibility or fees were verified. [secondary; Corepay page seen only in search results]

### Inferences
- Suggested order for written enquiries on the adult version: Segpay, Epoch, Verotel, CCBill.
- Text roleplay raises a specific risk: the content bans cover wording, not just images. An open-ended erotic chatbot can breach them through user prompts, so output filters for these themes are needed before applying.
- Rules requiring review before publication fit pre-made images better than live generated chat. How each processor applies them to private chat is the key question to ask.
- Annual registration of USD 1,450–1,950 is a fixed cost: at USD 1,950, that is USD 1.63 per subscriber per month with 100 subscribers, and USD 0.33 with 500.

### Gaps
- No primary statement from any processor accepting AI companion chat specifically.
- Segpay and CCBill rates, and Swiss acceptance by both, need a quote.
- Segpay's website blocked direct reading; its FAQ and blog claims rest on search extracts.

## 3. What do Visa and Mastercard require for adult content, AI content and subscriptions?

### Takeaway
Adult sales use MCC 5967 and need card-network registration through the acquirer before the first transaction, and industry sources say this includes AI-generated adult content. For subscriptions, both networks require upfront price disclosure, consent and easy online cancellation. If trials are offered, send the reminder exactly 7 days before the end, which satisfies both networks.

### Cited Findings

**Visa, adult and AI** — [Visa Rules, 24 October 2026](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) [primary]
- Rule 1.9.2.1: acquirers must ensure MCC 5967 merchants comply with section 3.1.1 of the Visa Integrity Risk Program Guide (rule updated October 2026).
- Rules 1.9.2.1 and 1.3.3.4: bans cover "computer-generated images, cartoons, simulation, or any other media" depicting child sexual abuse, incest, bestiality, rape or other non-consensual sexual behaviour, and non-consensual mutilation. Synthetic content therefore has no exemption.
- The public Visa Rules contain no use of "AI-generated" or "artificial intelligence" tied to adult content (text search).
- High-integrity-risk merchants must be registered with Visa before submitting transactions, with annual attestation by the acquirer. — [VIRP guide, April 2023](https://www.visa.cl/content/dam/VCOM/regional/lac/SPA/chile/Documents/visa-integrity-risk-program-chile.pdf) [primary, older edition; public copy lacks section 3.1.1]
- LegitScript says Visa's updated standards require MCC 5967 for adult content "including AI-generated adult content", and MCC 7273 for dating. — [LegitScript, 16 February 2026](https://www.legitscript.com/regulatory-and-card-brand-compliance/adult-escort-and-dating-merchants-are-your-practices-in-line-with-virp-updates/) [secondary]

**Mastercard, adult and AI** (Mastercard's rulebooks returned HTTP 403, so these are secondary)
- Rules are in Security Rules and Procedures, section 9.4.1: acquirer registration, ID and age checks and written consent for everyone depicted, pre-publication review, complaints resolved within 7 business days, monthly reports to the acquirer, and temporary access to paywalled areas on request. — [MobiusPay, 30 June 2026](https://mobiuspay.com/blog/mastercard-adult-content-rules) [secondary]
- The same source says the February 2026 edition covers content a provider can "upload or generate", and reads that as covering AI content. The search engine shows a newer edition dated 4 August 2026 that was not read. — [MobiusPay](https://mobiuspay.com/blog/mastercard-adult-content-rules), [Mastercard manual](https://www.mastercard.us/content/dam/public/mastercardcom/na/global-site/documents/SPME-Manual.pdf)
- From 1 January 2026, merchant monitoring requires a site scan before the first transaction and extends to members-only areas. — [MobiusPay](https://mobiuspay.com/blog/mastercard-adult-content-rules) [secondary]

**Subscriptions**

| Topic | Visa [primary: Visa Rules, Table 5-20] | Mastercard [secondary: [TD Bank guide, August 2026](https://www.td.com/content/dam/tdct/document/pdf/business-banking/pcn-updates-for-subscription-merchants-en.pdf)] |
|---|---|---|
| Checkout disclosure | Europe region: merchant name, description, trial length, amount due now (even if zero), and amount and date of each renewal, on both the card-entry page and the checkout screen | Price and billing frequency at the point of payment, with affirmative acceptance. A link or scroll box is not enough |
| Confirmation | Europe region: within 2 business days | By email at enrolment, with cancellation instructions |
| Receipts | Trial and renewal terms plus a cancellation link (per TD guide) | After every charge, with cancellation instructions |
| Trial ending | Notify at least 7 days before the charge, with amount, date and an easy cancel link | Remind 3 to 7 days before the trial ends (trials over 7 days, per [Braintree](https://developer.paypal.com/braintree/articles/guides/recurring-billing/mastercard-requirements)) |
| Changed terms | Europe region: at least 7 days' notice | 3 to 7 days' notice |
| Cancellation | Simple, and online if the order was online | Online or electronic |

- Visa source: [Visa Rules, 24 October 2026](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf).
- Automatic credit top-ups are "unscheduled credential-on-file" transactions: the trigger event must be disclosed, and in the Europe region changes in amount need at least 2 working days' notice. — [Visa Rules](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) [primary]

### Inferences
- The simplest compliant launch has no trial, a clear monthly price beside the pay button, one-click cancellation, and credits bought manually rather than by auto top-up.
- With a trial of 7 days or less, Visa's 7-day notice is effectively due at sign-up. A trial longer than 7 days is easier to run correctly.
- A SFW companion should not be coded MCC 5967. If the bot gives sexual output while processed as ordinary software, that is a miscoding risk as well as a processor breach.

### Gaps
- Mastercard's current text and Visa's current section 3.1.1 were not read. Ask the acquirer for both.
- How consent and ID rules apply when no real person is depicted is not settled in any primary source found.

## 4. What is left from a USD 12 subscription, and who handles VAT?

### Takeaway
On a USD 12.00 renewal with no VAT, the merchant keeps about USD 11.18 with Stripe, USD 10.76–10.90 with a merchant of record that handles VAT, and USD 9.96–10.20 with Verotel or Epoch. Only Stripe Managed Payments and Paddle are both open to new sellers, not explicitly closed to companions, and documented as merchant of record with VAT handling.

### Cited Findings

Published rates used:
- Stripe Switzerland: 3.25% + CHF 0.30 (international cards), 2.9% + CHF 0.30 (Swiss cards), Billing 0.7%, Managed Payments an extra 3.5%. — [Stripe CH pricing](https://stripe.com/en-ch/pricing). The 3.5% is on top of standard fees, and Billing is separate. — [Managed Payments](https://stripe.com/en-ch/managed-payments)
- Paddle: 5% + USD 0.50, all-inclusive. — [Paddle pricing](https://www.paddle.com/pricing)
- Polar Starter: 5% + USD 0.50, plus 1.5% for non-US cards; charged on the total including tax. — [Polar fees](https://polar.sh/docs/merchant-of-record/fees)
- Lemon Squeezy: 5% + USD 0.50, +1.5% non-US, +0.5% subscriptions. — [Fees](https://docs.lemonsqueezy.com/help/getting-started/fees)
- PayPal Switzerland: 3.4% + fixed fee, plus 1.29% (EEA/UK) or 1.99% (elsewhere). — [PayPal CH fees](https://www.paypal.com/ch/business/paypal-business-fees) (cached copy dated March 2022; the same rates were [reported on 31 October 2026](https://platformdtc.com/de/fees/paypal/switzerland)). Fixed fee is USD 0.30 for USD receipts. — [PayPal CH PDF, 2021](https://www.paypalobjects.com/marketing/ua/pdf/CH/en/merchant-fee-111021.pdf)
- Exchange rate: USD 1 = CHF 0.86501 on 22 December 2026, so CHF 0.30 = USD 0.347. — [Frankfurter](https://api.frankfurter.dev/v1/latest?base=USD&symbols=CHF,EUR)

**Calculated net per USD 12.00 renewal** (calculation, not quoted). Net A: buyer pays USD 12 with no VAT. Net B: USD 12 includes 20% VAT, so USD 2.00 goes to the tax office. Fees are taken on the full USD 12.

| Option | Arithmetic | Fee | Net A | Net B | Usable? |
|---|---|---|---|---|---|
| Stripe, international card | 12 × 3.95% + 0.347 | 0.82 | **11.18** | 9.18* | SFW, if confirmed |
| Stripe, Swiss card | 12 × 3.6% + 0.347 | 0.78 | **11.22** | 9.22* | SFW, if confirmed |
| Stripe Managed Payments, international card | 12 × 7.45% + 0.347 | 1.24 | **10.76** | 8.76 | SFW, if confirmed |
| Paddle | 12 × 5% + 0.50 | 1.10 | **10.90** | 8.90 | SFW doubtful |
| PayPal, EEA/UK buyer | 12 × 4.69% + 0.30 | 0.86 | **11.14** | 9.14* | SFW, if confirmed |
| PayPal, other foreign buyer | 12 × 5.39% + 0.30 | 0.95 | **11.05** | 9.05* | SFW, if confirmed |
| Polar Starter | 12 × 6.5% + 0.50 | 1.28 | 10.72 | 8.72 | **No** |
| Lemon Squeezy | 12 × 7% + 0.50 | 1.34 | 10.66 | 8.66 | **No** (closed) |
| Epoch | 12 × 15% | 1.80 | **10.20** | 8.20* | Adult, if confirmed |
| Verotel Basic, first charge | 12 × 15.5% | 1.86 | 10.14 | 8.14* | Adult, if confirmed |
| Verotel Basic, renewals | 12 × 17% | 2.04 | **9.96** | 7.96* | Adult, if confirmed |
| Segpay (third-party estimate) | 12 × 9% to 14% + 0.10 | 1.18–1.78 | 10.22–10.82 | 8.22–8.82* | Adult, if confirmed |
| CCBill (old third-party rates) | 12 × 10.8% to 14.5% | 1.30–1.74 | 10.26–10.70 | 8.26–8.70* | Adult, if confirmed |

\* The merchant must file and pay the VAT itself unless the processor confirms otherwise in writing.

Not included: annual card registration, refunds, chargebacks, currency conversion, payout fees, income tax. Reserves delay cash but are not a fee: Verotel would hold USD 1.20 and Segpay USD 0.60 of each USD 12 for about six months.

A USD 5 credit pack nets about USD 4.46 with Stripe (international card, including the 0.7% Billing fee), 4.28 with Managed Payments, 4.25 with Paddle or Epoch, and 4.22 with Verotel Basic. The fixed fee matters more on small packs.

**Merchant of record and VAT**
- Stripe Managed Payments: yes. Stripe (via Link) calculates, collects, files and remits VAT, GST and sales tax in 80+ countries. — [Managed Payments](https://stripe.com/en-ch/managed-payments). Swiss domestic sales are covered; in unsupported countries the merchant stays liable. — [Tax compliance](https://docs.stripe.com/payments/managed-payments/tax-compliance.md)
- With Managed Payments, statements show `LINK.COM*` plus the merchant's descriptor, and Stripe can refund buyers within 60 days in some cases. — [How it works](https://docs.stripe.com/payments/managed-payments/how-it-works.md)
- Paddle: yes, collects and remits. — [Paddle pricing](https://www.paddle.com/pricing). Polar and Lemon Squeezy: also merchants of record. — [Polar](https://polar.sh/docs/merchant-of-record/fees), [Lemon Squeezy](https://docs.lemonsqueezy.com/help/getting-started/fees)
- Standard Stripe: no. The business stays merchant of record, keeps the tax liability and handles remittance. — [Managed Payments FAQ](https://stripe.com/en-ch/managed-payments)
- Epoch and Verotel describe themselves as payment facilitators. — [Epoch](https://epoch.com/business_services), [Verotel](https://www.verotel.com/en/pricechart.html). Their pages make no promise to remit VAT.

### Inferences
- Managed Payments costs USD 0.42 more per USD 12 than plain Stripe. That is a small price for avoiding foreign VAT registrations at launch.
- Moving from Stripe Managed Payments to Epoch costs about USD 0.56 more per renewal, plus USD 1,950 a year, and puts VAT work back on the merchant. An adult tier probably needs a higher price.
- PayPal alone is not a full solution; it suits a second payment button beside cards.

### Gaps
- VAT treatment by CCBill, Segpay, Epoch and Verotel: nothing found. Ask in writing who is the seller for VAT.
- Whether Paddle and Stripe Managed Payments charge their percentage on the VAT-inclusive total was assumed, not confirmed.
- Stripe's Swiss currency-conversion and dispute fees were not found on the pages read.
- Swiss and EU VAT thresholds were outside this scope and need a tax adviser.

### Questions to send the processors before building
1. Do you accept an AI companion chat with romantic but non-sexual roleplay and AI-generated avatar images? (Stripe, Paddle, PayPal)
2. Do you accept fully synthetic adult text chat and images with no real person depicted, and how do pre-publication review and consent rules apply? (Segpay, Epoch, Verotel, CCBill)
3. Do you accept a Swiss company with Swiss-resident directors? (Segpay, CCBill)
4. Are prepaid chat credits allowed, and do they expire? (all)
5. Who is the merchant of record and who remits VAT? (adult processors)
6. Full quote: rate, renewal surcharge, reserve, registration, minimums, exit hold. (adult processors)
