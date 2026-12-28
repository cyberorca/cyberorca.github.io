---
title: "Patching and Plugins"
date: 2026-12-28 12:13:00 +07:00
tags: [security, wordpress, updates]
description: "Why unpatched software is now the top way into breaches, what the WordPress plugin numbers show, and a practical update routine for a small site."
image: /patching-and-plugins/patching-and-plugins-og.png
image_alt: "Illustration: a website with plugin blocks, one with a loose bolt and a wrench approaching, and an update arrow nearby."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

If you run a website, the most useful security habit is also the least exciting: keep everything updated. This post explains why, using Verizon's 2026 breach data, CISA's guidance and a vendor report on WordPress, and ends with a routine a small site owner can follow. WordPress is the worked example because it is common and because its plugin ecosystem shows the problem clearly. Nothing here says WordPress is "insecure": most of what follows is about how any software with many add-ons behaves. This is general background, not professional security advice, and it names no vulnerable plugin and gives no attack detail.

Sources accessed 26 December 2026. This is part of a series: [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/), [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/), [Phishing Has Moved to Your Phone](/phishing-has-moved-to-your-phone/) and [Passwords, MFA and Passkeys](/passwords-mfa-and-passkeys/) come first.

<figure>
<img src="patching-and-plugins-hero.svg" alt="Illustration: a website with plugin blocks, one with a loose bolt and a wrench approaching, and an update arrow nearby." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Most newly reported WordPress flaws in 2025 were in plugins, not in the core software.</figcaption>
</figure>

## Key takeaways

- In Verizon's 2026 data, exploiting a software flaw was the first step in **31%** of breaches, the most common way in.
- Only **26%** of critical flaws on CISA's exploited list were fully fixed, down from 38% a year earlier, and the median time to a full fix was **43 days** (32 before).
- In a vendor report on WordPress, **91%** of the new vulnerabilities found in 2025 were in plugins, 9% in themes and only 6 in WordPress core.
- That report says **46%** of the new vulnerabilities were not fixed in time for public disclosure, and that for heavily exploited flaws the median time to mass exploitation was **5 hours**.
- CISA calls outdated software a prime entry point and recommends turning on automatic updates.

## What the data says

**Verizon DBIR 2026** ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). Exploitation of vulnerabilities began 31% of breaches. The report also found that organisations were falling behind: of critical flaws on CISA's Known Exploited Vulnerabilities (KEV) list, 26% were fully remediated, against 38% the year before, and the median time to a full fix grew from 32 to 43 days. As of 26 December 2026, the KEV catalog listed about 1,870 flaws, which CISA calls the authoritative source for flaws exploited in the wild. These numbers describe a sample of breaches reported to Verizon, not every organisation.

**CISA** says that outdated software and operating systems are prime entry points for attackers and advises turning on automatic updates ([CISA, Update Software](https://www.cisa.gov/secure-our-world/update-software)).

**Patchstack, State of WordPress Security in 2026** ([report](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/), updated 25 February 2026, covering 2025). Patchstack sells website-protection products, so this is a vendor report; its numbers describe what it tracked. It reports:

| Item | Figure (2025) |
|---|---|
| New vulnerabilities found | 11,334 (a 42% increase) |
| In plugins / in themes | 91% / 9% |
| In WordPress core | 6 vulnerabilities |
| Not fixed in time for public disclosure | 46% |
| Median time to mass exploitation (heavily exploited flaws) | 5 hours |

A likely reason (my reading, not the report's): core is small here because the WordPress team maintains it in one place. Plugins and themes are written by many different developers, and a typical site uses several. So the risk is mostly in what you add, not in the base system.

<figure>
<img src="patching-and-plugins-where-flaws-were.svg" alt="Bar chart: 91 percent of new WordPress vulnerabilities in 2025 were in plugins, 9 percent in themes; core had 6." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Where the new WordPress flaws were found in 2025. Patchstack vendor report; core shown as a count.</figcaption>
</figure>

A caution on the 42% increase. More reported vulnerabilities does not necessarily mean software got worse. It may partly reflect more researchers and more disclosure programmes. That is my interpretation, not something the report states.

## What "46% not fixed at disclosure" means for you

When a flaw is made public, ideally the developer already has an update ready. For 46% of the new vulnerabilities in this report, it was not fixed in time. For a site owner that means two different situations:

1. **A fix exists.** Install it soon. The report's "5 hours" shows how quickly attackers move on the heavily exploited flaws, so for the most exploited flaws "soon" means hours or days, not months.
2. **No fix exists yet.** Check the developer's notice for a workaround, consider disabling the plugin until a fix is out, and make sure you can restore from a backup. If the plugin looks abandoned, plan to replace it.

## A small-site update routine

This is general advice, not from a single source, beyond CISA's "turn on automatic updates".

1. **Make an inventory.** List your CMS, theme, every plugin, and any other software on the server. You cannot update what you forgot you had.
2. **Delete what you do not use.** A deactivated plugin or old theme can still be a risk if it stays on the server. Fewer add-ons means fewer flaws to track.
3. **Turn on automatic updates** for security releases where you can. For sites that must not break, decide who checks updates each week and write the day down.
4. **Back up before big updates,** with a copy kept off the server. Updates occasionally break a site. A recent backup you have tested makes updating less scary. For a shop or any site you cannot afford to break, test major updates on a copy (a staging site) first, and update at a quiet time. (More on backups in the next post.)
5. **Update in a safe order:** back up, update, check the key pages and the admin login, then continue.
6. **Choose add-ons that are maintained.** Look at when a plugin was last updated and whether the developer publishes security notices. Avoid plugins that have not been updated for a long time.
7. **Limit the admin accounts** and use multi-factor authentication on them (see the previous post).
8. **Do not leave admin or remote-access panels open** to everyone if you can restrict them.
9. **Watch the notices.** Subscribe to security announcements for the software you use, or ask your host whether they alert you.
10. **Ask your host** what they patch for you (server software, PHP version) and what remains yours (plugins, themes).

## A worked example, in words

Imagine a small business site with a contact-form plugin. One morning the plugin's developer publishes a notice: a security flaw was found, and version 2.4.1 fixes it. What should the site owner do?

1. **Read the notice**, not just the headline. Does it affect your version? Is the flaw serious? Is a fix out?
2. **Back up** the site files and database first.
3. **Update the plugin**, then open the contact form, send yourself a test message, and check the admin login and two or three key pages.
4. **If the update breaks something,** ask the developer or your host for help the same day. Restoring the backup brings back the old version with the flaw, so if you do that, disable the affected plugin or limit access to the site until a working fix is in.
5. **If no fix exists yet,** disable the plugin and use a simple alternative, such as a plain email link, until the fix arrives.

Nothing in that list is advanced. It is a habit of reading notices and acting within days. The data above is a reminder of why days matter.

## Who is responsible for what

On shared or managed hosting, responsibility is split, and people often assume the other side handles it:

- **Usually the host provides:** the server's operating system and the web server software, and offers PHP versions (you usually choose a supported one). Check what your host actually promises; the terms differ.
- **Usually you:** your CMS, themes, plugins, extra scripts, user accounts and your own backups unless the host says otherwise.
- **Grey areas:** automatic plugin updates, malware scanning, and who is told when a flaw is found. Ask your host in writing.

If you hire a developer or agency, put "who updates the plugins, how often and who is told" in the agreement. An unmaintained site tends to stay unmaintained.

## Choosing add-ons with maintenance in mind

This is general advice, not drawn from a source. Before installing a plugin or theme, check:

- **When it was last updated** and whether the developer responds to reports.
- **Whether you need it.** A feature you can do without is a flaw you cannot have.
- **Whether it is from an official or well-known source,** and not a copy downloaded from a random site. Modified copies of paid plugins are a known way to get unwanted code onto a site.
- **Whether the developer publishes security notices** or a change log that mentions fixes.

Revisit the list every few months. Remove a plugin that has not seen an update for a long time and replace it with a maintained one.

## After an update: a short check

A good update routine ends with a check, because a silent failure is worse than a loud one:

- Open the home page, a post, the contact or checkout page, and the admin login.
- Look at any error notice in the admin area.
- Confirm that backups still run after the update.
- Write down what you updated and the date. If something goes wrong next week, you will know what changed.

## What this does not show

- **A vendor's data.** Patchstack's figures are from its own tracking and it sells protection products.
- **WordPress only as an example.** Other platforms have add-on ecosystems with the same issue.
- **Not a ranking of danger.** The share of flaws in plugins reflects that most code is in plugins; it does not say any named plugin is unsafe, and I name none.
- **The KEV count** is as of 26 December 2026.
- **Verizon's numbers** are a contributed sample.
- This is general advice and is not professional security advice. If you run a business, ask a qualified professional about your own setup.
