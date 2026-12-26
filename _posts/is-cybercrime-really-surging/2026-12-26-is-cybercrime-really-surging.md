---
title: "Is Cybercrime Really Surging?"
date: 2026-12-26 21:34:00 +07:00
tags: [security, cybercrime, data]
description: "Fraud losses are up, ransomware share is up, phishing complaints are flat. A calm read of the FBI, Verizon and ENISA reports, and what they cannot tell us."
image: /is-cybercrime-really-surging/is-cybercrime-really-surging-og.png
image_alt: "Illustration: a line chart with several lines going up, flat and sideways, and a magnifying glass over the gaps."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Headlines say cybercrime is exploding every year. The reports behind those headlines are more careful. I read three reports published in 2026 and some press coverage of statements from Indonesia, and the honest answer is: **there is no single clean surge in the data, but there is real growth in a few specific places.** This post separates the two. It is defensive background for ordinary readers and small-site owners, not professional security advice, and it contains no attack detail.

The numbers below come from the reports linked in each section, which I read on 26 December 2026. Where a figure comes from press coverage instead of the report itself, I say so.

<figure>
<img src="is-cybercrime-really-surging-hero.svg" alt="Illustration: a line chart with several lines going up, flat and sideways, and a magnifying glass over the gaps." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Some lines rise, some stay flat, and some cannot be measured.</figcaption>
</figure>

## Key takeaways

- **Reported fraud losses rose.** The FBI's 2025 report counts $20.877 billion in reported losses, a 26% increase on 2024. That is US, victim-reported data.
- **Phishing complaints did not rise.** The same report shows 191,561 phishing and spoofing complaints in 2025, against 193,407 in 2024 and 298,878 in 2023.
- **Ransomware is a bigger share of breaches** in Verizon's dataset (48%, up from 44%), but most victims in that dataset did not pay.
- **Some "surge" numbers are not comparable year to year.** ENISA changed what it counts, and Indonesian "anomaly" figures are not necessarily attacks.
- **Safe summary:** attackers keep using the same few doors; what changed is which door is most used, and how much money is lost to scams.

## First, what do people mean by "surge"?

"More cybercrime" can mean at least four different things, and the reports measure them differently:

1. **More money lost** to scams and fraud.
2. **More reported incidents** (complaints, cases examined).
3. **More of a particular attack type**, such as ransomware.
4. **More attacks attempted**, including the ones that fail.

Few public reports measure the fourth one in a way that can be compared year to year. Some vendors and agencies count attempts or suspicious traffic, but what they count differs. The others depend on who reports, what is counted and which year the counting rules changed. Keep that in mind: a bigger dataset is not the same as more crime.

## What money is lost to: the FBI's 2025 report

The FBI's Internet Crime Complaint Center (IC3) publishes a yearly report from complaints that victims send in. For 2025 ([IC3 2025 report, PDF](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)):

| Item | 2025 |
|---|---|
| Complaints | 1,008,597 |
| Reported losses | $20.877 billion |
| Change in losses from 2024 | +26% |
| Average loss (as stated in the report) | $20,699 |

By type of crime, the largest loss amounts were cryptocurrency-linked crime ($11.37 billion), business email compromise ($3.05 billion, against $2.77 billion in 2024 and $2.95 billion in 2023) and, in a separate AI-related category, $893 million. These categories overlap, so do not add them up. Complaints about investment fraud grew from 39,570 in 2023 to 47,919 in 2024 and 72,984 in 2025.

So for money lost to scams and fraud, growth is real in this dataset. Two cautions:

- **It is US-only and victim-reported.** More awareness of where to report can raise counts without raising crime. A report only shows what people send in.
- **Fraud is not hacking.** My reading of these categories is that much of the reported loss is fraud (people deceived into paying) rather than someone breaking into a system. Some categories, such as business email compromise, sit between the two. Keep the distinction in mind when you compare these figures with intrusion numbers.

## What did not rise: phishing complaints

If cybercrime were surging across the board, phishing and spoofing complaints would be a good place to see it. They are not:

| Year | Phishing and spoofing complaints (IC3) |
|---|---|
| 2023 | 298,878 |
| 2024 | 193,407 |
| 2025 | 191,561 |

That is flat-to-down since 2024 and well below 2023. It does not show that deception got less effective: complaints about business email compromise rose from 2024 to 2025 (21,442 to 24,768), and so did their reported losses ($2.77 billion to $3.05 billion). It shows that "number of complaints" and "number of attacks" are not the same thing (and how complaints are categorised can change), and that one category going flat says little about the others.

<figure>
<img src="is-cybercrime-really-surging-ic3.svg" alt="Bar charts: US phishing complaints (299 thousand, 193 thousand, 192 thousand) and business email compromise losses, 2023-25." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Phishing complaints to the FBI were flat-to-down since 2024. Total reported losses rose 26% in 2025; the business email compromise bars shown here changed little over three years. US, victim-reported.</figcaption>
</figure>

## Ransomware: share up, median ransom down

Ransomware is the case where two datasets say different things, because they measure different things.

- **In IC3's complaints**, ransomware went from 2,825 complaints in 2023 to 3,156 in 2024 and 3,611 in 2025, with $32.3 million in reported losses for 2025. The report notes that these figures cover only what victims report and exclude lost business and recovery costs. So the loss figure understates the real cost, by the report's own words. It also lists 63 new ransomware variants identified in 2025.
- **In Verizon's Data Breach Investigations Report (DBIR) 2026**, ransomware appeared in 48% of breaches, up from 44% the year before. Of ransomware victims, 69% did not pay, and the median ransom paid was $139,875, down from $150,000 ([Verizon DBIR 2026 executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). Because the report draws uncertainty bars around its numbers, a four-point rise from 44% to 48% should be read with care.

"48% of breaches" does not mean "48% of companies were hit". It means that, among the breaches in that dataset, nearly half involved ransomware. The dataset is cases that contributors shared with Verizon: more than 31,000 incidents, of which more than 22,000 were confirmed data breaches, from 145 countries. The report says itself that it is a sample, not a census, and it draws uncertainty bars around its numbers. And a dataset that grows each year can show more cases without more crime.

## Why Europe's numbers cannot show a trend

The EU's cybersecurity agency ENISA published its Threat Landscape 2026 in September 2026 ([ENISA](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026)). It records 8,257 incidents for calendar year 2025, mostly from open-source reporting. But two things changed: the reporting period moved to the calendar year, and tracking of cybercrime such as breaches and fraud was widened. ENISA says this had an impact on the numbers.

So a comparison of "8,257 now" against an earlier ENISA figure would not tell us whether anything rose. What the report does support is a qualitative point: it describes ransomware as the most impactful incidents in the short term.

## Indonesia: what "5 billion anomalies" does and does not mean

Indonesian officials have given large numbers in the press. I could not reach a primary report from the national cyber agency (BSSN) for this post, so the following is **press coverage of official statements**, not a document I read:

- [Antara](https://www.antaranews.com/berita/5682957/bssn-catat-182-potensi-serangan-siber-tiap-detik-lewat-internet) (6 August 2026) reported that BSSN recorded about 5.16 billion internet traffic anomalies in 2025.
- [Okezone](https://economy.okezone.com/read/2026/11/19/320/3255008/bssn-ungkap-ada-160-ancaman-siber-per-detik) (19 November 2026) reported about 5.5 billion for 2025.

The two figures differ, and I do not know why: probably different cuts of the data. What matters more is BSSN's own caution, which both articles carry in Indonesian ("belum tentu serangan" in one, "belum tentu insiden cyber" in the other): an anomaly is not necessarily an attack. My reading: monitoring coverage probably changes between years too. So a headline such as "billions of attacks" is a misreading, and a year-over-year trend cannot be drawn from these numbers. I have not printed a "per second" figure because the reports give inconsistent ones.

## So, is there a surge?

Here is how I would sort it, strictly from the reports above.

| Claim | What the data supports |
|---|---|
| Money lost to scams is rising | **Yes**, in US reported data (+26% in 2025) |
| Phishing is exploding | **Not in complaint counts** (flat-to-down since 2024) |
| Ransomware is a bigger part of breaches | **Yes**, in Verizon's dataset (48% vs 44%), though most victims did not pay |
| Total attacks are up in Europe | **Cannot say**, counting rules changed |
| Total attacks are up in Indonesia | **Cannot say**, "anomalies" are not necessarily attacks |

One more piece of Verizon's report belongs here, because it changes the picture: **the most common way in changed.** Exploiting software flaws is now the leading way into a breach (31%), ahead of abused credentials (13%). The next post, [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/), covers that.

## What to take from this

You do not need to believe a surge to act on the basics. Whether the line goes up or sideways, the sensible habits do not change: keep software updated, protect accounts with multi-factor authentication, keep tested backups, and treat unexpected requests for money or codes with suspicion. Later posts in this series cover those.

And when you see a "cybercrime is up X%" headline, ask four questions: **Whose data is it? What exactly is counted? Is it money, complaints or attacks? Did the counting rules change?** If the article does not say, treat the number as a headline, not a measurement.

## Limits of this post

- I read summaries and report sections, not every chapter. For ENISA, I read the summary figures; the share of social engineering and similar percentages are not quoted here because the denominators were not clear in the summary.
- The IC3 and Verizon datasets are not comparable with each other, and neither covers Indonesia in particular.
- BSSN figures come from press reports, not a primary document.
- Dates of the reports are as given in the documents or by press; exact release days were not checked.
- This is not professional security advice.
