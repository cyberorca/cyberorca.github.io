---
title: "Phishing Has Moved to Your Phone"
date: 2026-12-27 05:18:00 +07:00
tags: [security, phishing, mobile]
description: "Texts, calls and fake prompts now carry many phishing attempts. What Verizon, ENISA and the FBI say, how to spot the tells, and simple ways to verify."
image: /phishing-has-moved-to-your-phone/phishing-has-moved-to-your-phone-og.png
image_alt: "Illustration: a phone with an urgent text bubble and warning triangle, beside a check mark on a call you place yourself."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Phishing used to mean a badly spelled email. Today the same trick often arrives as a text message, a phone call or a pop-up that tells you to "verify" something. This post looks at what the 2026 reports say about that shift, how to spot the warning signs, and how to check a message without having to be an expert. It is defensive background for ordinary readers and small-site owners, not professional security advice. It contains no real message templates and no instructions for building lures.

I read the reports linked below on 26 December 2026. This is part of a series; the first two posts are [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/) and [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/).

<figure>
<img src="phishing-has-moved-to-your-phone-hero.svg" alt="Illustration: a phone with an urgent text bubble and warning triangle, beside a check mark on a call you place yourself." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>An urgent message on your phone is a reason to pause and check another way. Screen text in the picture is invented.</figcaption>
</figure>

## Key takeaways

- In Verizon's 2026 report, phishing began 16% of breaches and pretexting (a made-up story to gain trust) 6%.
- In Verizon's **simulations**, lures delivered by voice or text had a median success rate about 40% higher than email lures. That chart rests on only 35 simulated campaigns, so it is a hint, not a measurement of everyday life.
- ENISA reports growing use of "ClickFix" and SMS phishing ("smishing"), and describes ransomware groups using fake human-verification prompts.
- Phishing complaints to the FBI were flat in 2025 (191,561, against 193,407 in 2024), but business email compromise, a payment-fraud category in the same report, cost $3.05 billion.
- The best habits are simple: do not act on the message itself, check through a channel you already trust, never share one-time codes, and never paste commands from a web page.

## What the reports say

**Verizon DBIR 2026** ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). Across more than 22,000 confirmed breaches (from over 31,000 incidents), phishing was the first step in 16% of breaches and pretexting in 6%. Social engineering overall was 16% of breaches, and the report counts a "human element" in 62%. The report also includes results from simulated phishing campaigns. In those, lures that arrived by voice or text had a median success rate about 40% higher than email lures (the report's wording; I could not tell whether that is a relative increase). The chart behind this figure uses 35 simulated campaigns, so I would not apply the number to everyday users. My reading: testing only email may miss how people are reached now.

**ENISA Threat Landscape 2026** (September 2026, [ENISA](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026)). The report says "ClickFix" and SMS phishing (smishing) increased in use, and describes ransomware groups using fake human-verification prompts to get in. I repeat only the description and give no detail about how such prompts are made.

**FBI IC3 2025** ([report, PDF](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)). US victims reported:

| Category | Complaints in 2025 | Reported losses |
|---|---|---|
| Phishing / spoofing | 191,561 | $215.8 million |
| Business email compromise (BEC) | 24,768 | $3.05 billion |

These are separate categories in the report and they are victim-reported US data, so this is not a like-for-like comparison, and BEC is not specifically a mobile problem. The gap between them is worth noticing: fewer complaints can still mean larger losses when the target is a payment.

**CISA's guidance** for the phishing route in its [#StopRansomware guide](https://www.cisa.gov/stopransomware/ransomware-guide) is practical: train users to identify and report suspicious activity, flag email that comes from outside your organisation, and filter attachments.

## Why a phone is a good place for phishing

The reports say that mobile-delivered lures worked better in Verizon's simulation. They do not explain why, in the parts I read. These reasons are my reading, not a finding:

- A small screen hides details such as the full web address or the sender.
- Texts and calls feel personal and urgent, and people answer them at once.
- A phone often holds email, banking, authenticator codes and work apps in one place.
- On a call, a person can pressure you in real time, which is harder to do by email.

None of this means phones are unsafe. It means the habit of checking a message needs to apply on your phone as much as at a desk.

## What the tells look like

Real examples differ every month, so rather than a list of scripts, look for **patterns**. A message deserves a pause if it:

1. **Creates urgency or fear.** "Act now", "your account will be closed", "a payment failed".
2. **Arrives unexpectedly** and asks you to do something you did not start.
3. **Asks for something sensitive**: a password, a one-time code, a card number, a payment, or to install an app.
4. **Pushes you to another channel**, such as a link, a phone number in the message, or a chat app.
5. **Claims authority**: your bank, a delivery service, a manager, a government office. Sender names and caller IDs can be faked, so a familiar name is not proof.
6. **Asks you to prove you are human** by copying something from the page and running it on your computer. A real website does not need that. Close the page.
7. **Does not quite fit**: odd wording, a sender you do not recognise, a request that is unusual for that person.

**Some tells are enough on their own to stop:** a request for a one-time code, to install something, to copy and run something, or to pay in an unusual way (gift cards, crypto, a new account). For the others, two or three together are a strong reason to stop.

## How to check without panic

The aim is to confirm through a route **you** choose, not the one the message gave you.

- **Do not use the link, number or reply button in the message.** Open the app, use a bookmark, or type the address yourself.
- **Call back on a number you already have**, such as the one printed on your card or on the official website. If they called you, hang up first and use a different phone or wait a few minutes, in case the line is still open.
- **For a request from a boss, colleague or supplier**, especially one about money or changed bank details, confirm by another channel before paying. Reported business email compromise losses were $3.05 billion in 2025 in the FBI's data.
- **Never share a one-time code** with anyone who contacts you. Only enter a code you asked for yourself.
- **Never paste a command or run something** because a page calls it a "verification" step, or because a caller tells you to.
- **Deny any sign-in prompt you did not start, and change that account's password straight away:** someone probably has it. Never approve a prompt just to make it stop.
- **Tell someone.** Report suspicious messages to your bank, the service they pretend to be, or your employer's IT contact. I did not find an official Indonesian reporting channel in the sources I used, so I do not name one here; check your bank's or provider's own page.

If you already clicked or replied: if you typed a password, change it, and every account where you reused it, from a device you trust, and turn on multi-factor authentication. If you installed something, disconnect that device from the network and get help. If you sent money or card details, contact your bank straight away. If you copied and ran something, disconnect the device and get help. If you shared a one-time code, contact the service at once and change the password.

## Stronger sign-ins make phishing less useful

Even a careful person is sometimes fooled. That is why sign-in methods matter. CISA's fact sheet on phishing-resistant multi-factor authentication ranks methods from strongest to weakest: FIDO/WebAuthn security keys (and PKI-based methods) at the top, app-based codes and number-matching prompts next, and text-message or voice codes weakest. Passkeys are built on the same FIDO standard. Text-message codes are weaker, but still far better than no multi-factor authentication. [Google's passkey documentation](https://developers.google.com/identity/passkeys) (updated 17 December 2026) says passkeys work only on the websites and apps they were registered for, which is what makes them resistant to phishing pages. [Apple's documentation](https://support.apple.com/en-us/102195) describes passkeys as resistant to phishing too. Both are vendor documents, and both say "resistant", not "immune". The next post, [Passwords, MFA and Passkeys](/passwords-mfa-and-passkeys/), covers passwords, multi-factor authentication and passkeys in more detail.

## For small sites and teams

- Turn on multi-factor authentication for email, hosting and site admin accounts first.
- Agree a rule that payment or bank-detail changes are confirmed by a second channel.
- Show a "from outside" label on external email if your mail system can.
- Say out loud, in the team, that checking a message is normal and nobody will be blamed for asking.

## What this does not show

- **The 40% figure is from simulations,** based on 35 campaigns, and compares success rates in a test. It does not say how many real people are fooled by texts.
- **I read the executive summary and report sections,** not every chapter, and not the full ENISA and Verizon appendices.
- **Complaint counts are not attack counts.** IC3 is US-only and victim-reported.
- **No Indonesian data.** I did not find Indonesian figures on mobile phishing in the sources I used, and I did not find an official Indonesian reporting channel.
- This is general advice and is not professional security advice. If you run a business, ask a qualified professional about your own setup.
