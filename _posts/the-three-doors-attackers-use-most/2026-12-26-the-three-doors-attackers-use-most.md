---
title: "The Three Doors Attackers Use Most"
date: 2026-12-26 21:35:00 +07:00
tags: [security, cybercrime, data]
description: "How breaches usually begin, per Verizon's 2026 report: unpatched software, stolen logins and phishing. What each looks like to a victim, and what helps."
image: /the-three-doors-attackers-use-most/the-three-doors-attackers-use-most-og.png
image_alt: "Illustration: a building with three doors labelled software flaw, login and message, and a shield beside each door."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

When people picture a cyberattack, they picture a hacker defeating clever technical defences. The data on how breaches actually begin is far more ordinary. In Verizon's 2026 report, most breaches start through a few common doors: a flaw in software that had not been fixed, a login that was stolen or misused, and a message that tricked a person. This post explains each door at the level of "what it looks like to a victim" and "what helps". It does not describe how to attack anything. It is general background, not professional security advice.

The figures are from the sources linked below, read on 26 December 2026. They come from reports that sample many organisations around the world, so treat them as the pattern across a large group, not a prediction for any one site or person. This is part of a series; the first post, [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/), looks at whether the numbers are growing.

<figure>
<img src="the-three-doors-attackers-use-most-hero.svg" alt="Illustration: a building with three doors labelled software flaw, login and message, and a shield beside each door." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Three of the most common first steps in one large 2026 dataset.</figcaption>
</figure>

## Key takeaways

- In Verizon's 2026 data, **exploiting a software flaw (31%)** is now the most common way into a breach. **Abused credentials (13%)** were the previous leader.
- **Phishing (16%)** and **pretexting (6%)**, which means tricking someone with a made-up story, are the people-based doors.
- These are shares of initial access. The percentages do not add up to 100 because other routes exist.
- Only 26% of critical vulnerabilities on CISA's exploited list were fully fixed, and the median time to fix was 43 days.
- The defences are dull and effective: update, protect logins with strong multi-factor authentication, and pause before acting on an unexpected message.

## What the data is

The source is the Verizon Data Breach Investigations Report 2026, 19th edition ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). It covers more than 31,000 incidents, of which more than 22,000 were confirmed data breaches, from 145 countries. The cases are contributed by organisations and investigators. The report itself says it is a sample and not a census, so a share such as "31%" means "31% of the breaches in this dataset", not "31% of all attacks anywhere".

## The three doors at a glance

| Door | How the breach began (share of breaches in the dataset) |
|---|---|
| A known software flaw was exploited | 31% |
| A login was stolen or misused (credential abuse) | 13% |
| Phishing | 16% |
| Pretexting (a made-up story to gain trust) | 6% |

<figure>
<img src="the-three-doors-attackers-use-most-initial-access.svg" alt="Bar chart of how breaches began: software flaw 31 percent, phishing 16, credential abuse 13, pretexting 6." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Software flaws overtook stolen logins as the most common way in, in one large 2026 dataset.</figcaption>
</figure>

Phishing and pretexting both belong to the third door, which is about people. The same report counts a "human element" in 62% of breaches, up from 60%. I did not check how the report defines that term, so I use it only as the report's own measure and not as a claim that people are "the weakest link".

## Door 1: the software flaw

**What it looks like to a victim.** A website, a router, a remote-access gateway or an app has a flaw. Often the maker has already announced and fixed it, and the update has simply not been installed. Sometimes no fix exists yet; then the vendor's workaround, and not exposing the device to the internet, matter most. Either way, someone finds the vulnerable system on the internet and uses the flaw. The victim often learns about it only afterwards.

**What the data says.** Exploitation of vulnerabilities was the way in for 31% of breaches. The report also found that organisations are slow on the serious ones: for critical flaws on CISA's Known Exploited Vulnerabilities list, which CISA calls the authoritative list of flaws exploited in the wild, only 26% were fully fixed, down from 38% a year earlier. The median time to a full fix was 43 days, up from 32. In the same report, the number of critical flaws to patch rose by 50% in the median case, so teams were behind on a bigger pile.

The European agency ENISA saw the same pattern from another angle. For state-linked intrusions where the way in was known (20% of cases), exploiting a vulnerability accounted for 70% of the identified cases. ENISA also reports that some ransomware groups used brute force against VPN devices, which is a reminder that exposed remote-access devices are worth extra care. I do not give any detail about how that is done.

**What helps.**
- Turn on automatic updates wherever you can, and install security updates soon after they are released. For a website, take a backup first, because a plugin update occasionally breaks a site.
- Do not leave admin or remote-access panels open to the whole internet if you can limit them to the addresses you use.
- Keep a list of what you run and expose to the internet: your website software and its plugins, routers, remote-access tools. You cannot patch what you forgot you have.
- Remove software you no longer use.
- For anything exposed to the internet, treat "known and exploited" flaws as the most urgent. CISA's list is public and free to read.

## Door 2: the login that should not have worked

**What it looks like to a victim.** Someone signs in to a real account with the real password. Nothing looks broken. The password may have been reused from another site that was breached, guessed, or typed into a fake page. The account owner finds out when mail is sent from their account, money moves or data is copied.

**What the data says.** Credential abuse began 13% of breaches in this dataset. It was the leading way in the year before, and it has been overtaken by software flaws. That is a shift in the ranking, not a sign that stolen passwords stopped working.

Verizon also looked at the other side of the contract. Only 23% of third parties (suppliers and partners) had fully fixed missing or improper multi-factor authentication on cloud services, and weak passwords and permission mistakes took almost eight months for half of the findings to be fixed. Third parties were involved in 48% of breaches, which the report describes as a 60% relative increase on the previous year's dataset. The point for a small site owner: the tools and plug-ins you connect to your accounts carry their own login risk.

**What helps.** CISA's #StopRansomware guide groups its advice by how attackers get in. For compromised credentials, it recommends phishing-resistant multi-factor authentication ([CISA guide](https://www.cisa.gov/stopransomware/ransomware-guide)). In practice:
- Use a different password for every account, and keep them in a password manager.
- Turn on multi-factor authentication for email, banking, your site's admin login and your hosting account first. Email matters most, because it can reset other accounts.
- Prefer the strongest second step your service offers over a text-message code: an authenticator app, a security key or a passkey, where the service supports one. No method is unhackable, but these are stronger than texts.
- Remove accounts and API keys you no longer use.

A later post in this series goes deeper into passwords, multi-factor authentication and passkeys.

## Door 3: the message that tricked a person

**What it looks like to a victim.** A message arrives, by email, text or phone call, with a reason to act now: a delivery problem, an invoice, a boss asking for a favour, a prompt telling you to prove you are human. It asks you to click, sign in, install something, share a code or send money. It feels routine, which is why it works.

**What the data says.** Phishing began 16% of breaches and pretexting 6%. ENISA's 2026 report describes ransomware groups using fake "human verification" prompts as one of their ways in, along with stolen credentials. I only repeat the report's description of the tactic and add no detail about how those prompts are built.

CISA's guidance for this door is practical rather than technical: train users, flag email that comes from outside the organisation, and filter attachments.

**What helps.**
- Slow down for any message that creates urgency or asks for money, codes or sign-ins.
- Do not use the link or phone number in the message. Open the site from a bookmark, the official app or by typing its address, or call the number on your card or the official website.
- Never share a one-time code with anyone who contacts you. Only enter a code you asked for yourself.
- A website should never ask you to copy something and paste it into your computer or a command window. If one does, close it.
- If a "colleague" or "boss" asks for money or gift cards by message, confirm by another channel.
- If you clicked something and are not sure, act quickly. If you typed a password, change it, and every account where you reused it, from a device you trust, and turn on multi-factor authentication. If you installed something, disconnect that device from the network and get help. If you sent money, contact your bank straight away. Tell the service or your host.

## The doors work together

The categories above are neat. Real incidents are not. A phishing message can steal a login (door 3 leading to door 2). A stolen login can be used to reach a system that also has an unpatched flaw (door 2 leading to door 1). That is why the advice is layered: updates reduce the flaws, multi-factor authentication limits what a stolen password can do, and a habit of checking messages reduces the chance of the first mistake. None of them is perfect alone.

## What this does not tell you

- **It is a sample.** Verizon's cases come from contributors. The mix of industries and countries is not the same as yours.
- **Shares are of breaches in the dataset**, not of all attacks, and the categories do not add to 100%.
- **Not Indonesia-specific.** I found no primary Indonesian dataset on initial access for this post.
- **Year-on-year changes are small differences in a changing sample**, so I treat "software flaws overtook stolen logins" as the 2026 ranking in this report, not as a law.
- **I read the report's executive summary and the sections of other reports listed in the sources**, not every chapter.
- This post gives no attack technique and is not professional security advice. If you run a business, ask a qualified security professional about your own systems.

## Sources

- Verizon, Data Breach Investigations Report 2026, executive summary (PDF), linked above.
- CISA, #StopRansomware Guide, linked above, and CISA's Known Exploited Vulnerabilities catalog at cisa.gov.
- ENISA, Threat Landscape 2026, September 2026 ([ENISA](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026)).
