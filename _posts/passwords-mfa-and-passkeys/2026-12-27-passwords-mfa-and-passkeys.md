---
title: "Passwords, MFA and Passkeys"
date: 2026-12-27 05:19:00 +07:00
tags: [security, passwords, mfa]
description: "What protects your accounts: long unique passwords in a manager, stronger multi-factor authentication and passkeys, sourced from NIST, CISA and vendors."
image: /passwords-mfa-and-passkeys/passwords-mfa-and-passkeys-og.png
image_alt: "Illustration: a staircase from SMS code to authenticator app to passkey, with a password manager vault beside it."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Advice about passwords has changed, and the old rules ("change it every 90 days", "add a symbol and a number") are no longer what NIST's current guidelines recommend. This post puts the current advice in order, from what to do first to what to add later: strong unique passwords, then multi-factor authentication (MFA), then passkeys. It leans on two government sources and two vendor pages, and it says where they disagree. It is general background for ordinary readers and small-site owners, not professional security advice.

I read the sources linked below on 26 December 2026. This is part of a series; the earlier posts are [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/), [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/) and [Phishing Has Moved to Your Phone](/phishing-has-moved-to-your-phone/).

<figure>
<img src="passwords-mfa-and-passkeys-hero.svg" alt="Illustration: a staircase from SMS code to authenticator app to passkey, with a password manager vault beside it." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Stronger sign-in methods sit higher; text-message codes are the weakest of the common options.</figcaption>
</figure>

## Key takeaways

- **Length and uniqueness matter more than tricks.** NIST says a password used alone should be at least 15 characters and must not be subject to composition rules (such as "one symbol") or forced periodic changes. CISA's consumer advice says at least 16 characters, random and unique per account. They differ by one character; both point the same way.
- **A password manager** is one of the easiest ways to have a different strong password for every account (CISA).
- **Not all MFA is equal.** CISA ranks phishing-resistant methods (FIDO/WebAuthn security keys and PKI-based methods) as the strongest, app-based codes next, and text or voice codes as the weakest. Passkeys are built on the same FIDO standard.
- **Passkeys** are described by Google and Apple as resistant to phishing. "Resistant" does not mean "immune", and I did not find independent adoption statistics I could verify.
- In Verizon's 2026 dataset, abused credentials began 13% of breaches. Logins matter even though software flaws now rank first.

## Why this matters

Verizon's 2026 report counts credential abuse as the first step in 13% of breaches, and it was the leading way in the year before ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). The report also looked at suppliers: only 23% of third parties had fully fixed missing or improper multi-factor authentication on cloud services, and weak passwords and permission errors took almost eight months for half of the findings to be fixed. Logins are a common weak point for organisations of every size.

## Step 1: passwords

**What NIST says.** NIST's Digital Identity Guidelines, part 63B in the 800-63-4 edition ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)), are written for US government systems, but they are widely used as a reference. For a password used as the only factor, a service must require at least 15 characters. For a password used only as one part of multi-factor sign-in, the minimum is 8. Services should allow passwords of at least 64 characters. NIST also says services must not impose other composition rules (such as requiring mixed character types) and must not force periodic password changes, which should happen only on evidence of compromise.

**What CISA says.** CISA's [Use Strong Passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords) page for the public recommends at least 16 characters, random, and unique for every account, and calls a password manager one of the easiest ways to protect your accounts.

**They differ, and that is fine.** NIST's 15 is a minimum for services to enforce. CISA's 16 is advice to individuals. I would treat 16 or more, random, as the target for a password you never have to type from memory.

**What this means in practice** (my summary of the two sources, plus general advice):
- Let a password manager generate long random passwords, one per account.
- Do not reuse a password. One breach elsewhere can then unlock your other accounts.
- Protect the manager itself with a long passphrase you can remember and with MFA.
- You do not need to change a strong, unique password on a schedule. If a password is weak or reused, change it now. Change any password you think was exposed, or that a service says was in a breach.
- Where a service limits your password to a short length or forces odd rules, that is a weakness of the service, not of you. Use the longest it allows.

<figure>
<img src="passwords-mfa-and-passkeys-password-length.svg" alt="Bar chart: NIST minimum 15 characters for single-factor passwords, 8 inside MFA, CISA advice 16 characters." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>NIST sets the minimum a service must require; CISA gives advice to individuals. Different questions, so not directly comparable.</figcaption>
</figure>

## Step 2: multi-factor authentication

MFA means signing in with something more than the password. The point is that a stolen password alone is no longer enough. CISA urges MFA for all users and all services, including email, file sharing and financial accounts, and says the methods differ a lot (CISA's fact sheet "Implementing Phishing-Resistant MFA", October 2022).

CISA's fact sheet ranks them from strongest to weakest:

| Rank | Method | CISA's description |
|---|---|---|
| Strongest | Phishing-resistant MFA: FIDO/WebAuthn security keys, or PKI-based methods (passkeys are built on the same standard) | The "gold standard" |
| Middle | App-based codes (one-time passwords) and push prompts with number matching | Ranked below phishing-resistant methods and above text or voice codes |
| Weakest | Text message (SMS) or voice codes | Vulnerable to attacks such as SIM swap and weaknesses in the phone network |

The fact sheet also warns about "push bombing", where a user is flooded with approval prompts in the hope they accept one. If you get prompts you did not start, deny them and change that password straight away: someone probably has it.

**What to do.** Turn MFA on for your **email first**, because email can reset almost every other account. Then banking, your hosting account, your site's admin login and any cloud or work tools. Use the strongest method the service offers. An SMS code is far better than nothing, but where an app or key is available, choose it. Keep your recovery codes somewhere safe and offline.

## Step 3: passkeys

A passkey replaces the password with a cryptographic key stored on your device, unlocked with your fingerprint, face or screen lock. Google's developer documentation (last updated 17 December 2026) describes passkeys as a safer and easier alternative to passwords. It says they protect against phishing because a passkey works only on the website or app it was registered for, and that they can remove the need for text-message or app codes ([Google, passkeys](https://developers.google.com/identity/passkeys)). Apple's support page describes passkeys as resistant to phishing, always strong, and designed so there are no shared secrets ([Apple, About the security of passkeys](https://support.apple.com/en-us/102195)).

Two cautions about those sources: both are vendor documentation, and both say "resistant", not "immune". I could not read the FIDO Alliance's own pages (the site refused my request), so I quote no adoption or usage statistics.

NIST also covers passkeys that sync across your devices through an account. Its guidelines allow such "syncable" authenticators for its second assurance level, and describe the trade-offs between security, privacy and usability as balanced.

**My reading of what that means for you** (general advice, not in the sources):
- A synced passkey means your Apple, Google or password-manager account becomes the key to many others. Protect that account with the strongest MFA you have, and keep its recovery options current.
- Use a passkey wherever a service offers one for an account that matters, and keep a backup sign-in method until you are sure you can recover. Make the backup a strong one, such as a second passkey or security key, or recovery codes stored offline, not a text-message code.
- A hardware security key is another phishing-resistant option; if you use one, register a second as a spare.

## A realistic order of work

1. **Email account:** long unique password, then the strongest MFA available.
2. **Password manager** for everything else, protected by a long passphrase and MFA.
3. **Money and admin accounts:** banking, hosting, domain registrar, site admin. Turn on MFA; add passkeys where offered.
4. **Replace SMS codes** with an app or key for the accounts that matter most.
5. **Delete old accounts** you no longer use. Each one is another login to defend.
6. **Write down recovery steps** and store recovery codes offline.

## For small sites and teams

- Give each person their own login. Do not share one admin password.
- Require MFA for the site admin, hosting and domain accounts.
- When someone leaves, remove their access the same day.
- If you ask users to create passwords on your site, follow the NIST direction: allow long passwords (NIST suggests at least 64 characters), and do not force odd composition rules or periodic changes.

## What this does not show

- **NIST is US-government guidance.** It is a reference, not law for readers elsewhere. I did not find Indonesian password or MFA guidance from national bodies in the sources I used, so I make no claim about it.
- **Vendor pages** (Google, Apple) describe their own products and are not independent tests.
- **No FIDO Alliance statistics** and no numbers on how often passkeys stop phishing in practice. I found none I could verify.
- **I read the NIST and CISA pages and the Verizon executive summary,** not every appendix.
- This is general advice and is not professional security advice. If you run a business, ask a qualified professional about your own setup.
