---
title: "What Six Countries Did: ID Cards, Apps and Lessons"
date: 2026-12-26 14:26:00 +07:00
tags: [digital-identity, privacy, government-technology]
description: "Estonia, India, Singapore, Denmark, the Philippines and Malaysia compared: how each national digital ID works, how widely it is used, and what went wrong."
image: /national-id-part-2-what-other-countries-did/national-id-part-2-what-other-countries-did-og.png
image_alt: "Illustration: four panels for Denmark, Singapore, the Philippines and Malaysia showing a phone, a card, or both."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

This is part 2 of a three-part series on national ID technology. [Part 1](/national-id-part-1-e-ktp-and-ikd/) looked at Indonesia's e-KTP card and IKD app. This part looks at six other countries that took different routes: Estonia, India, Singapore, Denmark, the Philippines and Malaysia. For each one I cover what the ID is, how it is verified, how many people use it, what has gone wrong, and what I take from it. [Part 3](/national-id-part-3-one-id-for-an-archipelago/) turns those lessons into a design opinion.

How to read the evidence. Facts come with a source and a date. Figures from a government page are the government's own, so they are self-reported. For Denmark and the Philippines, the official pages could not be opened by my tools, so those sections rest on search summaries and news reports and are marked **secondary**. The "lesson" paragraphs are my own reading, not facts. Nothing here is legal advice.

<figure>
<img src="national-id-part-2-what-other-countries-did-hero.svg" alt="Illustration: four panels for Denmark, Singapore, the Philippines and Malaysia showing a phone, a card, or both." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: four simplified identity models. Schematic; real systems have more detail.</figcaption>
</figure>

## Key takeaways

- The six systems differ in form: a chip card plus phone login (Estonia), a 12-digit number with biometric checks (India), an app only for login (Singapore), a national login service (Denmark), a card with an electronic copy (the Philippines), and an older chip card with an app added later (Malaysia).
- High reported coverage is possible: Estonia's state says 99% of residents have a card, and Denmark's agency reports 96.6% of people over 15 with an active MitID (secondary). The Philippines reports 91 million registered, about 80% of the population (secondary).
- The failures are instructive and mostly specific: a chip key-generation flaw in Estonia, biometric failures at the point of use in India, and a hardware refresh that broke an enrolment path in Malaysia.
- Scale and geography matter. Singapore and Denmark are compact. The Philippines is the closest comparison to Indonesia, and its primary sources were the hardest to read.

## Estonia: card, signed requests, many databases

**What it is.** The Estonian ID card has a chip. e-Estonia, the government's promotion site, says that "using public key encryption, it can be used as definitive proof of ID". Phone options sit beside it: Mobile-ID and Smart-ID.

**How many use it.** e-Estonia says 99% of residents have an ID card and 64% use it regularly (self-reported; its facts page was updated 24 November 2026). The national ID site's counters on 11 December 2026 show 1,361,731 ID cards, 212,703 Mobile-ID users and 806,566 Smart-ID users.

**Architecture.** The notable piece is X-Road, a data exchange layer between organisations. e-Estonia describes it this way: "all outgoing data is digitally signed and encrypted, and all incoming data is authenticated and logged". It claims about 78,000 organisations use it indirectly, with 2.2 billion transactions a year and over 3,800 e-services (self-reported). Secondary descriptions say X-Road is an exchange layer and not one giant database: each side keeps its own logs, and data does not pass through a centre. They also note that some systems, such as health, are central databases, so "distributed" is not the whole picture. Estonia and Finland have federated their exchange layers since February 2018.

<figure>
<img src="national-id-part-2-what-other-countries-did-exchange.svg" alt="Illustration: one big database with many services versus small databases linked through a locked exchange." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: a central store compared with a secure exchange between separate databases. Schematic.</figcaption>
</figure>

**What went wrong.** In 2017, researchers found a flaw in how the chip generated its keys (known as ROCA). According to Estonian state pages and security press, about 760,000 cards had their certificates suspended from 3 November 2017, and the authority later put the number at about 800,000. Cards issued between October 2014 and October 2017 were affected, researchers had told the authority on 30 August 2017, and about 327,000 users had renewed by 8 December 2017. The cards stayed valid as ID documents. These details come from search summaries of the Estonian authority's pages, so I treat them as **secondary**.

**e-Residency.** The country's e-Residency programme counts 145,283 e-residents and 44,634 companies on its site. Estonian public broadcaster ERR reports more than 135,000 e-residents in 2025 and says the programme brought in EUR 125 million that year (secondary). The state has called the plastic card the main barrier to e-Residency and has said a phone app could replace it (secondary).

**My reading.** Signed, logged requests between separate registries is a different bet from a single central store. The 2017 flaw shows that a chip system can fail at one vendor's key generation and still be recovered, but recovery meant suspending hundreds of thousands of certificates. Phone-based login was added alongside the card, and the state itself names the card as a barrier.

## India: a number, many ways to check it

**What it is.** Aadhaar is a 12-digit number issued by the Unique Identification Authority of India (UIDAI), a statutory authority established on 12 July 2016 under the Aadhaar Act 2016. The UIDAI dashboard, updated 2 December 2026, reports 145.83 crore enrolments (about 1.46 billion), 19,050.81 crore authentications and 2,807.53 crore eKYC transactions. The dashboard does not state when the counts started, so these are cumulative totals of unknown start. The Aadhaar app can do face authentication, according to UIDAI.

**Architecture.** I read the UIDAI pages for these figures but could not open the pages that describe the biometric types, the Virtual ID or masked Aadhaar. Those details are well known but I leave them as **unverified** here. What I could source is the offline route: a signed Aadhaar record or QR code can be checked by validating its digital signature without connecting to the central database (secondary, Biometric Update, November 2026). The same report says 300 entities were onboarded for offline verification since January 2026.

**Scale on the platform side.** The India Stack site claims 67 billion identity verifications and, for payments, 8.6 billion monthly mobile transactions worth INR 14.05 trillion. These are undated self-reports, and I could not read the payment network's own figures.

**What went wrong.**

- **Court limits.** On 26 September 2018, in the Puttaswamy case, India's Supreme Court upheld the Aadhaar Act's validity but struck down or read down some parts, including private entities' ability to demand Aadhaar, the national-security disclosure clause, and some bank and SIM linking. It also said data should not be kept beyond six months. One judge dissented. Summaries differ on exactly how far section 57 was cut back, so I do not state its scope. (Secondary, Supreme Court Observer.)
- **Biometric failures at the point of use.** A study by the Indian School of Business looked at ration-card authentication in Andhra Pradesh in December 2017. It found 94,030 of 3.77 million cards failed authentication (2.5%), and 92% of those failures were biometric mismatch. That is one state and one month. UIDAI told Parliament in 2018 that match rates were roughly 90 to 95% over 2013 to 2018 and that it kept no state-wise data (both secondary).
- **People denied benefits.** The Wire reports individuals denied rations or pensions after a failed authentication. These are anecdotes, not a national rate. UIDAI circulars ask for exception handling (secondary).

**My reading.** One number with layered checks (one-time code, biometric, face, signed offline QR) lets different services pick a strength of check. But a biometric-only path hurts people whose fingerprints do not read, so a human fallback is part of the system, not an extra. The court also shows that law can limit who may demand the ID.

## Singapore: an app, with data filled in for you

**What it is.** Singpass is the national digital identity login. Its own site says "5.5M Singpass accounts" (undated, 2026) and "1,800+ integrated services". A GovTech factsheet dated 30 June 2026 says more than 4.5 million people use the Singpass app monthly (April 2026), about 90% of transactions go through the app, and there are 41 million transactions a month (secondary, from search summaries of a PDF).

**How it verifies.** The security page describes face verification, "scanning your face in real time", matched against government records, and passkeys that "only work with official Singpass logins". The stated policy is that Singpass never sends links or QR codes by SMS or WhatsApp. Another page describes MyInfo, where details "are filled automatically using information from official sources". I could not confirm the consent and selective-sharing model on those pages, so I do not describe it.

**What I could not find.** Scam or phishing incident numbers (not found). A parliamentary question in February 2026 asked about non-facial verification options; I did not read the answer. GovTech also runs an anti-fraud patrol team (secondary).

**My reading.** Singapore shows the phone-first, once-only data-fill model. It is also a compact country with very good connectivity, so its lessons on offline use and remote enrolment are limited. This post does not cover what physical card Singapore residents hold.

## Denmark: a national login hub (secondary)

The Danish identity login is MitID. The MitID site and Danish ministry pages could not be opened by my tools, so everything in this section is **secondary**, from search summaries of those pages, and the numbers do not agree:

| Source | Share | Users | Transactions |
|---|---|---|---|
| Agency for Digital Government (digst.dk), August 2026 | 96.6% of people over 15 with an active MitID | 5.5 million registered | 89 million a month (2024 average) |
| MitID's own statistics page, January 2026 | 97.2% | 5.3 million | 94.4 million a month (2025 average) |

The two sets use different years and bases, so I do not merge them. A parliamentary answer from June 2023 reports 5,066,139 MitID identities and 61,419 people still on the older NemID only. The agency also lists MitID Erhverv (for businesses, about 1.1 million active users in November 2025), AltID (an alternative for people without the app) and Digital Post.

**Not found:** launch details, the role of the civil registration number (CPR), what AltID requires, and fraud or outage reports.

**My reading.** A dedicated login service with an app and alternatives shows that a clear fallback for people without a smartphone is part of the design. I cannot say how well AltID works.

## The Philippines: an archipelago with a card and an electronic copy (secondary)

The Philippine Statistics Authority's pages returned errors, so this section is **secondary**, from BusinessWorld and Tribune.

- As of end-January 2026, 91 million Filipinos were registered and given a PhilSys number, and 90 million had a digital national ID usable through the e-government app (BusinessWorld, 26 March 2026).
- Authentication transactions reached 94.7 million (the headline says 95 million).
- In December 2025, more than 90 million were registered, about 80% of the population (Tribune, 2 December 2025).
- On cards, 50,063,728 PhilIDs had been delivered by April 2024. An undated PSA release gives 65 million PhilIDs and ePhilIDs issued, 31.4 million printed and 33.8 million electronic. I did not find a 2026 count of delivered cards.

**Not found:** the biometric types, the logistics of registering people on remote islands, and any controversy, because no readable primary page was available.

**My reading.** The Philippines is the closest comparison to Indonesia in geography. Reaching about 80% in roughly five years with an electronic ID next to the plastic card suggests that printing delays need not block use. I want a primary source before I lean on that.

## Malaysia: a card from the earlier era, an app added later

**What it is.** MyKad is Malaysia's chip card. The National Registration Department page (JPN, updated 24 December 2026) calls it the "Projek Kad Pintar Pelbagaiguna Kerajaan" and one of seven flagship applications under MSC Malaysia.

**The refresh.** Secondary reports say the new MyKad moves the chip to the back and has a larger chip memory (124 or 128 KB against 84 KB), with 53 claimed security features. Malay Mail and SoyaCincau reported in September 2026 that the new card could not yet complete online eKYC registration for MyDigital ID, with support reported as planned from 1 October 2026. I did not confirm that it was delivered.

**The app.** MyDigital ID had over a million registered users in October 2024 and about 1.4 million at the end of 2024 (The Star, secondary). The provider claims 83% of the digitally active population; that is a company claim and I could not check it. The South China Morning Post ran a headline on adoption concerns and talk of making it mandatory, which I read only as a headline. I did not find a current coverage figure.

**My reading.** An older chip card and a newer app have to be bridged. A hardware refresh that breaks the app's enrolment path is exactly the sort of gap that makes adoption slower.

## Side by side

| Country | Form | Architecture | Coverage (latest seen) |
|---|---|---|---|
| Indonesia | Chip card plus IKD app | Central registry (Dukcapil), institutions by agreement | 97.23% recorded; IKD 26.5 million (30 Nov 2026) |
| Estonia | Chip card plus Smart-ID and Mobile-ID | Distributed exchange (X-Road) | 99% have a card (self-reported) |
| India | 12-digit number, app, biometrics | Central identity database; authentication through approved providers | 145.83 crore enrolled (2 Dec 2026) |
| Singapore | Login app (Singpass) | Government data pulled with consent (MyInfo) | 5.5 million accounts |
| Denmark | App, code token, others | National login hub | 96.6% of over-15s (secondary) |
| Philippines | Card plus electronic ID | Central registry (PSA) | 91 million registered (Jan 2026, secondary) |
| Malaysia | Chip card plus MyDigital ID app | Central registry (JPN) | not found |

Coverage counts different things in different places (registered, recorded, active, accounts), so this table compares forms more than it compares success.

## What I take from it

1. Signed, logged exchange between separate databases avoids one giant store (Estonia), at the cost of agreed standards.
2. Biometric checks fail at the counter, so every system needs a human exception path (India).
3. A phone login can be added next to a card, and it can be bridged badly (Malaysia) or well.
4. Court and law limits on private use matter as much as the technology (India).
5. The country closest in shape, the Philippines, is also the least verified here.

Part 3 turns these points into a design and labels it clearly as opinion.

## What is still unverified

- Primary pages for Denmark and the Philippines, the Virtual ID and masked Aadhaar details, Singapore's consent model, and Malaysia's coverage.
- Whether Malaysia's new card now supports MyDigital ID enrolment.

## Sources

Read on 26 December 2026. Search summaries are noted in the text.

- e-Estonia: [ID card](https://e-estonia.com/solutions/estonian-e-identity/id-card/), [facts](https://e-estonia.com/facts/), [X-Road](https://e-estonia.com/solutions/interoperability-services/x-road/). National ID site: [id.ee](https://www.id.ee/en/). e-Residency: [e-resident.gov.ee](https://www.e-resident.gov.ee/).
- Estonian Information System Authority (RIA): [offers recommendations](https://ria.ee/en/news/estonia-offers-recommendations-light-eid-vulnerability), [resolves its ID card crisis](https://ria.ee/en/news/estonia-resolves-its-id-card-crisis). ERR, 2026: [e-Residency revenue](https://news.err.ee/1609934015/estonian-e-residency-program-brought-in-125-million-in-2025).
- GovInsider on X-Road: [govinsider.asia](https://govinsider.asia/intl-en/article/estonias-x-road-data-exchange-in-the-worlds-most-digital-society).
- UIDAI: [uidai.gov.in](https://www.uidai.gov.in/) and its [dashboard](https://www.uidai.gov.in/hi/aadhaar-dashboard). Biometric Update, November 2026: [offline verification](https://www.biometricupdate.com/202611/aadhaar-offline-verification-expands-as-biometric-security-use-grows).
- Supreme Court Observer, Puttaswamy judgment in plain English: [scobserver.in](https://www.scobserver.in/reports/constitutionality-of-aadhaar-justice-k-s-puttaswamy-union-of-india-judgment-in-plain-english/). ISB study: [isb.edu](https://www.isb.edu/faculty-and-research/research-directory/aadhaar-authentication-failure-in-the-public-distribution-system-of-andhra-pradesh). The Wire: [thewire.in](https://thewire.in/politics/rights/digital-exclusion-poor-elderly-face-the-brunt-of-aadhaar-based-authentication-errors). India Stack: [indiastack.org](https://indiastack.org/).
- Singpass: [about](https://www.singpass.gov.sg/main/about/), [security](https://www.singpass.gov.sg/security).
- Denmark: [digst.dk statistics](https://en.digst.dk/numbers-and-statistics/), [MitID statistics](https://www.mitid.dk/en-gb/about-mitid/mitid-statistics/).
- Philippines: BusinessWorld, 26 March 2026: [bworldonline.com](https://www.bworldonline.com/the-nation/2026/03/26/739028/psa-95m-used-national-id-for-authentication). Tribune, 2 December 2025: [tribune.net.ph](https://tribune.net.ph/2025/12/02/national-id-registrations-surpass-90-million).
- Malaysia: [JPN MyKad](https://www.jpn.gov.my/informasi/pengenalan-kepada-mykad/). Malay Mail, 21 September 2026: [malaymail.com](https://www.malaymail.com/news/tech-gadgets/2026/09/21/new-mykad-rolls-out-but-digital-services-are-still-catching-up/235936). The Star, 11 October 2024: [thestar.com.my](https://www.thestar.com.my/news/nation/2024/10/11/mydigital-id-records-over-1-million-registered-users).

Several primary pages could not be opened. The diagrams are original illustrations with made-up details.
