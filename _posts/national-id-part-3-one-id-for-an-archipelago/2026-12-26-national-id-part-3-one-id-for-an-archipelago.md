---
title: "One ID for an Archipelago: A Design Proposal (Opinion)"
date: 2026-12-26 14:27:00 +07:00
tags: [indonesia, digital-identity, system-design]
description: "Opinion: how one national ID could work across many islands, with offline checks, human fallbacks and limits on who can demand it. A proposal, not fact."
image: /national-id-part-3-one-id-for-an-archipelago/national-id-part-3-one-id-for-an-archipelago-og.png
image_alt: "Illustration: seven islands with enrolment points and sync nodes linked by dashed lines to one central registry."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

This is part 3 of a three-part series, and it is different from the first two. [Part 1](/national-id-part-1-e-ktp-and-ikd/) and [Part 2](/national-id-part-2-what-other-countries-did/) reported facts with sources. **This part is my design opinion.** It is a proposal I made up from those facts, for the question "how could one ID serve many services across a country made of islands?" It is not a description of anything Indonesia has built or plans to build, I have no inside knowledge of any such plan, and I may well be wrong. Where I lean on a fact, I point to the earlier parts and say how sure the source is. Nothing here is legal advice.

<figure>
<img src="national-id-part-3-one-id-for-an-archipelago-hero.svg" alt="Illustration: seven islands with enrolment points and sync nodes linked by dashed lines to one central registry." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: a schematic map of enrolment, island sync nodes and a central registry. Not to scale, not a real coastline.</figcaption>
</figure>

## Key takeaways (all opinion)

- Design for the island with the worst connection first. Anything that needs a live call to a central server will fail there.
- Let the credential be checked offline, by a signature, and sync receipts later.
- Give services the answer they need ("over 17", "lives in this province"), not the whole record, and let the citizen read who asked.
- Always provide a human path for the fingerprint that will not read, the lost card and the phone that is not there.
- Expect the card and the phone version to run side by side for years. In Part 1, the app was at roughly 12% of the people obliged to hold a card at the end of November 2026.

## The facts I start from

These come from Parts 1 and 2, with their confidence levels.

- Indonesia has recorded 97.23% of the people obliged to hold a card (Dukcapil data via RMOL, 30 November 2026). The phone app, the IKD, had about 26.5 million activations then, roughly 12% by my arithmetic.
- Printing the card is mostly possible only at the district civil registration office, while recording can be done at sub-district level in some places (Ombudsman study, secondary).
- Blank-card shortages were reported in 2019 (secondary). Local offices issued temporary certificates meanwhile.
- Dukcapil has been reported to be seeking mobile enrolment kits with fingerprint and iris scanners (secondary, 2025).
- India shows a signed credential can be verified offline without calling the central database (secondary, 2026). It also shows biometric authentication failing at the counter: in one state study, 2.5% of ration-card authentications failed in one month (secondary).
- Estonia's exchange layer signs and logs requests between separate databases (self-reported), and its 2017 chip flaw forced a mass certificate suspension (secondary).
- Singapore's login app never sends links or QR codes by SMS or WhatsApp, as a stated anti-phishing policy (official page).
- Indonesia's personal data law, UU 27/2022, is described in secondary summaries as treating biometric data as "specific" personal data. I have not read the text.
- A 2024 ransomware attack on a national data centre and 2023 leak claims (a claim, not a confirmed breach) are the reasons I worry about a single giant store. Both rest on secondary sources.

## Six principles

| Principle | What it means | Fact it leans on |
|---|---|---|
| Data minimisation | A service gets the answer it needs, not the full record | Singapore's data pre-fill from official sources (official page) |
| Selective disclosure | The citizen chooses which attributes to share, per request | Design idea only |
| A log the citizen can read | Every access to my record is written down and I can see it | Estonia's exchange logs every request (self-reported); the citizen-facing monitor there is unverified |
| No single giant honeypot | Service data stays with its owners; the exchange is signed and logged | Estonia's model (secondary) against the 2023 and 2024 incidents |
| Legal limits on private demands | A law decides who may demand the ID | India's 2018 court ruling (secondary); UU 27/2022 |
| A fallback for every failure | A human path when a machine fails | India's biometric failures (secondary) |

One honest tension: the map above shows a central identity registry. I mean a small one, holding only who exists and the minimum needed to check them, with each ministry's data kept elsewhere. A single registry is an easier target and an easier thing to keep correct, and I do not claim the trade-off is settled.

## The flow, step by step

For each step I give two options and say which I lean towards. All of it is opinion.

### 1. Registration on remote islands

- **Option A: mobile enrolment teams** with a kit (fingerprint, iris, camera). Data is stored on the device and uploaded when the team reaches a connection.
- **Option B: fixed points** at a sub-district office, a school or a port, using the sub-district recording points that already exist.

A reaches people who cannot travel, but a stolen device and its chain of custody become a risk. B is cheaper and easier to audit, but someone has to travel. I would use B as the default and A for places B cannot reach, with the device holding data encrypted and wiping after upload. Dukcapil is already reported to be looking at kits like A (secondary).

### 2. The credential

- **Option A: the chip card**, as now.
- **Option B: a signed digital credential on the phone**, plus a signed QR printout for people without a smartphone.

The card works without a battery. The phone needs a smartphone, and a printed QR is cheap but needs a way to revoke it. I would keep both and treat the printed QR as a fallback, not a main route.

### 3. Checking it with no network

<figure>
<img src="national-id-part-3-one-id-for-an-archipelago-offline-check.svg" alt="Illustration: one phone shows a code, another phone scans it and shows a green check, with no network between them." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: checking a signed credential offline. A design idea, not an existing system.</figcaption>
</figure>

- **Option A:** the checker's phone or reader verifies the credential's digital signature against a cached list of public keys. No network call.
- **Option B:** an online check against the registry every time.

India's offline route shows A is workable (secondary). Its cost is that an offline checker cannot see that a card was revoked until it syncs. I would keep validity windows short and push revocation lists to checkers whenever they connect. The signing keys become the crown jewels: if one leaks, offline trust breaks. Estonia's 2017 flaw shows a recovery path exists, but it was costly (secondary).

### 4. Syncing when a connection appears

- **Option A:** verification receipts queue up and upload in batches when there is a link, with conflicts resolved by timestamp.
- **Option B:** immediate only.

Batches tolerate a satellite link that goes down for a day. The cost is slower detection of fraud. I lean to A.

### 5. A lost card

- **Option A:** the citizen suspends the card remotely (phone, call or village office), a replacement is printed at the office, and a temporary signed credential on the phone covers the gap.
- **Option B:** replacement only at the district office.

The reported blank-card shortages are why I like a temporary digital proof (secondary). The risk is social engineering of whoever takes the call, so the suspend step should be easy and the un-suspend step hard.

### 6. A fingerprint that will not read

- **Option A:** an alternative factor (a PIN plus the card), or an exception granted with the help of a village official, with a log entry.
- **Option B:** retry only.

India's experience (2.5% failed in one state in one month, mostly biometric mismatch, secondary) is why I do not accept B. Every failure mode I can think of ends with a person who cannot get a service, so the fallback is a feature.

### 7. Where the data lives

- **Option A:** registries stay with each ministry; a signed, logged exchange links them.
- **Option B:** one central registry for everything.

A lowers the cost of a single breach and adds work: standards, operations, agreement between agencies. B is simpler and a bigger target. I lean to A for service data, with the small identity registry described above.

## Risks I see

- A lost or stolen enrolment kit, and insider access to enrolment data.
- Phishing of the app login. A rule like Singapore's, no links or QR codes by SMS, is one cheap mitigation.
- A leaked signing key, which breaks offline trust.
- Exclusion: people without phones, with worn fingerprints, or without a card because of a shortage.
- Surveillance creep. A readable access log helps only if someone looks at it and a law gives it teeth.
- Adoption. If the phone version stays near 12% for years, any design has to run next to the card without making the card second class.

## What I would build first

If I had to choose a small first step, it would be the offline signature check and the human fallback for failed fingerprints, because both help even if nothing else changes. It would not need new enrolment hardware. Everything else depends on law, budget and agencies agreeing, which are not my area.

## What would change my mind

- A primary source on how the IKD's QR check and biometric check work today, since I could not find one (Part 1).
- Evidence that the chip card already supports offline signature checks. I found no source on the chip's standard or cryptography.
- Field data from the Philippines on how remote-island enrolment actually went. That is the closest case, and its primary sources were not readable (Part 2).
- A security review of any real design. This post is not one.

## Sources

This post draws on Parts [1](/national-id-part-1-e-ktp-and-ikd/) and [2](/national-id-part-2-what-other-countries-did/), which list the sources and say how sure each one is. Nothing in this part is a source claim about Indonesian plans. The diagrams are original illustrations with made-up details.
