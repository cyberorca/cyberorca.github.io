---
title: "Backups, Ransomware and a Small-Site Checklist"
date: 2026-12-29 07:27:00 +07:00
tags: [security, ransomware, backups]
description: "What the 2026 data says about ransomware, why offline tested backups matter, and a short checklist for small sites. Data only, no advice to pay or not."
image: /backups-ransomware-and-a-small-site-checklist/backups-ransomware-and-a-small-site-checklist-og.png
image_alt: "Illustration: a checklist with ticked items beside a laptop, a backup drive disconnected from it, and a lock."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Ransomware is malware that locks your data and demands payment. You cannot stop every attempt, so a practical preparation is to make the damage small before anything happens. This last post in the series looks at what the 2026 reports say about ransomware, what CISA and the FBI recommend about backups, and gives a short checklist for a small site. It is general background, not professional security advice, and it contains no attack detail.

Sources accessed 26 December 2026; the Verizon, FBI and ENISA figures were checked again on 29 December 2026. The earlier posts are [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/), [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/), [Phishing Has Moved to Your Phone](/phishing-has-moved-to-your-phone/), [Passwords, MFA and Passkeys](/passwords-mfa-and-passkeys/) and [Patching and Plugins](/patching-and-plugins/).

<figure>
<img src="backups-ransomware-and-a-small-site-checklist-hero.svg" alt="Illustration: a checklist with ticked items beside a laptop, a backup drive disconnected from it, and a lock." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>A backup that is offline, encrypted and tested can be the fallback when other defences fail.</figcaption>
</figure>

## Key takeaways

- In Verizon's 2026 data, ransomware appeared in **48%** of breaches (44% the year before). **69%** of victims did not pay. The median ransom paid was **$139,875** (down from $150,000).
- The FBI received **3,611** ransomware complaints in 2025 (3,156 in 2024) and reported $32.3 million in losses, which it says leaves out lost business and recovery costs.
- ENISA calls ransomware the most impactful incidents in the short term.
- CISA advises keeping **offline, encrypted backups** of critical data and **testing** that they work, because some ransomware looks for backups it can reach and deletes or encrypts them.
- This post does not say whether anyone should pay a ransom. It reports the numbers.

## What the data says

**Verizon DBIR 2026** ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)): ransomware in 48% of breaches, 69% of ransomware victims did not pay, median ransom paid $139,875. The dataset is a contributed sample of more than 22,000 confirmed breaches (from over 31,000 incidents), so "48%" means "of breaches in this dataset". The report draws uncertainty bars around its numbers, so a four-point change from 44% to 48% should be read with care.

**FBI IC3 2025** ([report, PDF](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)): 3,611 ransomware complaints, up from 3,156 in 2024 and 2,825 in 2023, with $32.3 million in reported losses and 63 new ransomware variants identified. The FBI notes that the figures cover what victims report and exclude lost business and recovery costs, so the true cost is higher.

**ENISA Threat Landscape 2026** ([publication page](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026)): ransomware as "the most impactful incidents in the short-term".

The numbers measure different things. A complaint count is not an attack count, and a share of breaches is not a share of companies. What they agree on is the direction: ransomware is a regular part of the picture, and most victims in Verizon's data did not pay.

<figure>
<img src="backups-ransomware-and-a-small-site-checklist-ransomware-numbers.svg" alt="Bar chart: ransomware in 48 percent of breaches, up from 44, and 69 percent of ransomware victims did not pay." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Ransomware numbers from one large 2026 dataset (a contributed sample, not a census).</figcaption>
</figure>

## Backups: what the guidance says

**CISA's #StopRansomware Guide** ([guide](https://www.cisa.gov/stopransomware/ransomware-guide)) recommends keeping offline, encrypted backups of critical data and regularly testing that the backups are available and intact. It gives the reason: many ransomware variants try to find backups that are reachable and then delete or encrypt them, so a backup that is always connected is at risk. The guide has been updated with recommendations on cloud backups.

**The FBI's recommendations** in the IC3 report include creating off-site or offline backups, regularly maintaining the backup and restoration process, keeping backups encrypted and immutable, removing default credentials, enabling multi-factor authentication and limiting admin accounts.

Putting those together in plain words:
- A backup you cannot reach from the machine that was attacked is more likely to survive.
- A backup you have never restored is a guess. Test it.
- "Immutable" means the backup is locked against changes or deletion for a set period. How strong the lock is depends on the service and its settings, so read your provider's description.

## A small-site checklist

This is general advice built from the guidance above and the earlier posts. It is not complete and does not guarantee recovery.

**Before anything happens**
1. **Back up the site files and database** on a schedule. Keep at least one copy **off the server** and not permanently connected to it. Off the server only helps if the server's saved login cannot also delete the copy. Prefer a backup service with versions or locked (immutable) copies, or a copy you disconnect after each backup.
2. **Test a restore** at least once, to a test location, so you know how long it takes and that the files work.
3. **Encrypt backups** that contain personal data, protect the backup account with multi-factor authentication, and keep the key or password somewhere separate and offline, or the backup is useless.
4. **Update everything** (CMS, themes, plugins) and remove what you do not use. See [Patching and Plugins](/patching-and-plugins/).
5. **Turn on multi-factor authentication** for hosting, domain, email and site admin accounts. See [Passwords, MFA and Passkeys](/passwords-mfa-and-passkeys/).
6. **Remove default credentials and unused accounts.** Limit who is an admin.
7. **Know who to call.** Write down your host's support contact and where your backups are, so you are not searching during a bad day.

**If something looks wrong**
8. **Disconnect** the affected machine from the network if you can. For a hosted site, ask your host to take it offline or suspend it. Do not delete evidence.
9. **Contact your host or a qualified professional** quickly.
10. **Find out how they got in before you restore.** Ask your host or a professional, and fix it: update, remove the flaw or account, change every password, key and token. Restore onto a clean system, not over the compromised one, and keep the evidence.
11. **Change passwords** for related accounts from a clean device.
12. **Report it**: to your bank if money or card details are involved, and to the relevant authority or service. Check your host's or provider's own guidance for the official reporting channel.

Whether to pay a ransom is a decision for the affected organisation with professional and legal advice. This post gives the data only: in Verizon's dataset most victims did not pay, and paying does not guarantee data comes back (that second part is general knowledge, not a figure from the reports).

## What to back up

This section is general advice, not from a single source.

- **Site files** (themes, plugins, uploads) and the **database**. Without the database, a content site usually cannot rebuild its pages and posts.
- **Configuration**: the settings files and a list of your plugins and versions, so you can rebuild the same site.
- **Email and documents** that matter to the business, if they are stored on the same machine or account.
- **Credentials and recovery codes,** stored securely and offline, for your host, domain and backup account. A backup you cannot reach because the only login was on the broken machine is not much help.

## How often, and how long to keep them

How often depends on how fast your data changes. A brochure site that changes monthly needs fewer backups than a shop taking orders every hour. A useful question is: "If I had to go back to the last backup, how much work would I lose, and can I live with that?" Keep several older copies too, not only the latest. If something quietly broke or was encrypted a week ago, the latest backup may contain the problem.

## Testing a restore

A restore test is the step most people skip. At least once, and again after a big change:

1. Restore the backup to a **test location**, not over your live site.
2. Open the site, log in and check a few pages and a form.
3. Note how long it took and what you needed (passwords, file locations, a developer's help).
4. Write the steps down so someone else can follow them.

If the test fails, you have learned that at a calm time, which is the whole point.

## Ransomware in plain words

Ransomware is malware that encrypts files or locks systems and demands payment to restore access. The data in this post describes how often it shows up and what it costs in reported terms. CISA's guide groups prevention by how attackers get in: through internet-facing flaws and misconfigurations, through compromised credentials, and through phishing. That is why the earlier posts in this series matter here: [updates](/patching-and-plugins/) close the first, [strong sign-ins](/passwords-mfa-and-passkeys/) address the second, and [careful habits](/phishing-has-moved-to-your-phone/) help with the third. Backups are the fallback for when those fail. They help you recover your data. They do not undo data theft, and some ransomware incidents also involve stolen data (general knowledge, not from the reports above). If personal data may have been taken, ask a professional about your reporting duties.

## What the numbers cannot tell you

- **How likely your own site is to be hit.** The data is about breaches and complaints in large samples, not your risk.
- **How often data came back after a payment.** The reports in this post do not measure it.
- **What a recovery costs you.** The FBI says its loss figure leaves out lost business and recovery costs, which for a small organisation can be the larger part.

## What this does not show

- **No recovery guarantees.** Backups reduce the damage but cannot promise a full recovery.
- **US and global samples.** IC3 is US-only and victim-reported; Verizon is a contributed sample; ENISA is Europe.
- **No Indonesia-specific data or reporting channel** is cited.
- **Reported losses understate real costs**, by the FBI's own note.
- This is general advice and is not professional security advice. If you run a business, ask a qualified professional about your own setup.
