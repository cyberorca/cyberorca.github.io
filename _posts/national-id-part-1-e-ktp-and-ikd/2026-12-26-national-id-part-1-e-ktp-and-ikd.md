---
title: "e-KTP and IKD: How Indonesia's ID Works and Falls Short"
date: 2026-12-26 14:25:00 +07:00
tags: [indonesia, digital-identity, privacy]
description: "How Indonesia's e-KTP card and IKD app work, what the latest numbers show, and which weaknesses have been reported, from blank cards to leak claims."
image: /national-id-part-1-e-ktp-and-ikd/e-ktp-card-anatomy-og.png
image_alt: "Illustration: an example ID card with labelled chip, photo, ID number and signature, beside a phone with a generic ID app."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Almost every adult in Indonesia has an electronic ID card, the e-KTP, and a growing number also carry its phone version, the IKD. This is part 1 of a three-part series on national ID technology. This part looks at how the Indonesian system works, what the official numbers say, and where it has been reported to fall short. [Part 2](/national-id-part-2-what-other-countries-did/) looks at six other countries, and [Part 3](/national-id-part-3-one-id-for-an-archipelago/) is a design opinion on one ID for an archipelago.

A note on sources before anything else. Numbers about coverage come from Dukcapil (the population and civil registration office) and from news reports of its statements. Technical detail about the chip is thin: the only descriptions found are news articles from 2013 and 2017, and they may be out of date. Several of the weaknesses below come from media reports and not from primary documents. Each section says which is which, and anything I could not confirm is marked **Unverified**. Nothing here is legal advice, and nothing accuses a named person of anything beyond what a court has found and the media have reported.

<figure>
<img src="e-ktp-card-anatomy.svg" alt="Illustration: an example ID card with labelled chip, photo, ID number and signature, beside a phone with a generic ID app." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: an e-KTP style card and a generic ID app. Everything is made up; no real design or number.</figcaption>
</figure>

## Key takeaways

- The e-KTP is a card with a chip. According to news articles from 2013 and 2017, the chip holds the holder's data, photo and fingerprint, and can be read only with a card reader that first matches a fingerprint. Which standard the chip follows, which cryptography it uses and which fingers it stores were not found in any source I could read.
- Coverage is high. As of 30 November 2026, Dukcapil data reported by RMOL shows 209.58 million people recorded, 97.23% of those obliged to hold a card.
- The IKD app is much newer and far less widespread. Dukcapil-based figures reported by the press put activations at about 26.5 million at the end of November 2026, roughly 12% of the people obliged to hold a card (my arithmetic).
- Reported weaknesses include card shortages, offices that still ask for photocopies instead of reading the chip, a long corruption case around the original project, unconfirmed data-leak claims in 2023, and a 2024 ransomware attack on a national data centre. Most of these rest on secondary sources.

## The card and what the chip holds

The e-KTP replaced the paper KTP. Dukcapil's homepage shows the national numbers (more on those below), and every resident has a single identity number, the NIK, which is 16 digits long as widely reported. I did not check the NIK's structure against the law text, so I do not describe it here.

What the chip holds is described in an Antara article from May 2013, "Sisi canggih e-KTP". It says the chip is a microprocessor with 8 kilobytes of memory and carries the holder's biographical data, a digital signature, a photo and a fingerprint. The same article lists three kinds of biometrics captured at enrolment: a face photo, ten fingerprints and two irises. Its own list of chip contents does not mention the irises, so whether they are on the chip is **unverified**.

Reading the chip needs a reader. A second Antara article from 2013 says the reader first matches the holder's fingerprint, and only then shows the data in the chip. In the demonstration it described, matching took about 2 seconds and the whole read about 12 seconds, with a reader designed by the state technology agency BPPT. A CNN Indonesia explainer from 2017 and the Antara articles both say the chip data is encrypted.

<figure>
<img src="national-id-part-1-e-ktp-and-ikd-reader.svg" alt="Illustration: a card enters a reader, a finger is matched on a scanner, then the data appears on a screen." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the reader matches the fingerprint first, then shows chip data. Schematic, from a 2013 report.</figcaption>
</figure>

That is where the confirmed detail ends. I could not find, in any source I read:

- the chip standard, or whether it is contact or contactless;
- the encryption algorithm or how keys are managed;
- which fingers are stored. Sources disagree: one says the right thumb and index, one says both index fingers, and the 2013 article says the reader matches the right or left index finger. I leave the question open.

A former Director General of Dukcapil is reported, in a search summary I could not open in full, to have said that the chip can be read only by institutions that have a cooperation agreement with Dukcapil. I treat that as a **secondary** claim.

## How big is it

The numbers below are from Dukcapil's website and the press. They are a snapshot, not a long series.

| Measure | Figure | Source and date |
|---|---|---|
| Population in the registry | 291,618,073 | RMOL, citing data at 30 Nov 2026 |
| People obliged to hold a KTP-el | 215,542,789 | same |
| Recorded (biometrics taken) | 209,582,496 (97.23%) | same; the arithmetic checks |
| IKD activations | 26,512,109 | same |

Dukcapil's own homepage tiles, read on 26 December 2026, show 291.66 million population, 209.6 million biometric records and 215.58 million obliged to record. They are undated, but they agree with the figures above.

Printing the card is another matter. An Ombudsman RI study, seen through search summaries, says that printing is mostly possible only at the Disdukcapil office, while enrolment can be done at sub-district level in some places. For a country of this shape, a card that can only be printed at the district office is a travel problem. That is my reading, not a quote from the study.

## The IKD: the card on the phone

IKD stands for Identitas Kependudukan Digital, the digital population ID. It is an app. Biometric Update reports that it gives access to "more than ten" administrative services in one app. JawaPos (November 2026) reports that it is used with face recognition and NIK verification in a social-protection integration.

The reported user numbers climb quickly, but from a low base:

| Date | IKD users | Source |
|---|---|---|
| Late 2024 | 13 million | Biometric Update |
| End of 2025 | 17.4 million | Biometric Update |
| Mid-2026 (H1) | 20,598,478, which is 9.9% of 208.5 million required to hold an ID card | Biometric Update, 15 Sep 2026 |
| 3 Nov 2026 | 25,181,292 | JawaPos, 9 Nov 2026 |
| 30 Nov 2026 | 26,512,109 | RMOL, 5 Dec 2026 |

Two cautions on these numbers. First, RMOL prints a share for the November figure that does not match its own totals: 26.5 million of 215.5 million is about 12.3%, and of the full population about 9.1%. I use the arithmetic and do not repeat the printed share. Second, the count of cooperating institutions differs by source: JawaPos says 7,833 institutions, RMOL says 7,853 cooperation agreements, and Biometric Update reported 7,693 agreements at the end of June. These may count different things, so I do not pick one. A 30% activation target for 2026 was reported (secondary); the reported share at the end of November was about 12%.

What I could not find: how the IKD's QR code works, whether biometrics are checked on the phone, and what legal basis it rests on. Those are **not found**, not "not done".

Dukcapil is also reported to be developing fingerprint and iris verification for SIM-card registration (Bisnis, 26 November 2026, no schedule given), and to have sought mobile enrolment kits with fingerprint and iris scanners (Biometric Update, August 2025). Both are **secondary** reports of plans.

<figure>
<img src="03-aadhaar-enrolment-station-india-770.jpg" alt="Photo: a biometric enrolment station in India with a laptop, a fingerprint scanner and a camera on a table." width="770" height="360" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Photo: a biometric enrolment station in India (Aadhaar), shown only to illustrate what enrolment equipment looks like; it is not an Indonesian site. By Ravishyam Bangalore, <a href="https://creativecommons.org/licenses/by-sa/4.0" rel="license">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Aadhaar_enrollment_drive-1.jpg">Wikimedia Commons</a>. Cropped and resized for this page; shared under the same licence.</figcaption>
</figure>

## Where it has been reported to fall short

This section is written neutrally. Most items rest on media reports, which I name, and several of the underlying primary pages could not be opened. They describe what has been reported, not what I have confirmed.

**Blank cards.** In August 2019, Republika reported the Director General saying that the central stock of blank cards was nearly exhausted and that the ministry had no procurement budget at the time. Local offices issued a temporary certificate, the "suket", in the meantime. Medcom reported the shortage lasting about six months in Depok in 2019. A more recent local report, from Infopublik, says Merauke received 10,000 extra blanks, but I did not read its date. I found no current national picture.

**Readers and photocopies.** Dukcapil's view, repeated in the press for years, is that institutions that still ask for a photocopy of the card probably have not started using readers or have not signed a cooperation agreement. I found no 2026 figure for how many readers are in use. Dukcapil also published a statement in May 2026 on the "photocopy practice" and the use of the KTP-el, but I read only the teaser.

**The original project.** The e-KTP project, valued at about Rp 5.9 trillion, was the subject of a long corruption case. According to the Jakarta Post and Tempo, the court found that the project was rigged and put the state loss at Rp 2.3 trillion; several defendants were convicted, and sentences differ between reports and court levels, so I do not list them. One businessman named in the case was reported arrested in Singapore in January 2025, and I found nothing on the outcome. I name no one here, and I say nothing about anyone's guilt beyond what courts found as reported.

**Data-leak claims (2023).** In July 2023 a hacker claimed to hold 337 million Dukcapil records. According to Katadata and Antara, the Director General said no traces of a leak were found in the central system and that the data format differed, and an investigation with the national cyber agency BSSN began. The Communications Minister was reported saying the number exceeded the population. I found no final outcome. This was a claim by a hacker and a government response; it is **not a confirmed breach**.

**A national data centre incident (2024).** This one was not a Dukcapil leak. On 20 June 2024 the Temporary National Data Centre 2 in Surabaya was hit by ransomware, which BSSN described as a LockBit 3.0 development known as Brain Cipher (CNN Indonesia, Antara). Recovery was targeted for August 2024, and one report says 238 agencies had no backup data. Claims that the attackers handed over a key for free and deleted stolen data are the attackers' claims. I include it because it shows what shared infrastructure risk looks like, not because it is about the ID card.

## The legal frame

The Personal Data Protection Law, UU 27/2022, is described in secondary summaries as placing biometric data in the "specific personal data" category, alongside health, genetic and crime records, with criminal penalties for intentional unlawful acts and administrative sanctions in Article 57. I have not read the full text, and I did not read the Population Administration Law (UU 24/2013), which sets the role of Dukcapil, so I do not describe either in detail.

## What is still not known

- The chip's standard, its cryptography and which fingers it stores.
- Whether the iris data is on the chip.
- How the IKD QR and any biometric check work, and its legal basis.
- How many readers are in use, and the current blank-card situation.
- The final outcome of the 2023 leak claim.

If you work on this and have a primary source for any of these, I would like to see it.

## Next in the series

[Part 2: What six other countries did](/national-id-part-2-what-other-countries-did/) compares Estonia, India, Singapore, Denmark, the Philippines and Malaysia. [Part 3: One ID for an archipelago](/national-id-part-3-one-id-for-an-archipelago/) is a design opinion and is labelled as such.

## Sources

Read on 26 December 2026. Search summaries are noted as such in the text.

- Antara, "Sisi canggih e-KTP", 17 May 2013: [antaranews.com](https://www.antaranews.com/berita/375300/sisi-canggih-e-ktp).
- Antara, "Data e-KTP terbaca dalam 12 detik", 8 May 2013: [antaranews.com](https://www.antaranews.com/berita/373649/data-e-ktp-terbaca-dalam-12-detik).
- CNN Indonesia, "Mengenal fungsi biometrik chip di e-KTP", 9 March 2017: [cnnindonesia.com](https://www.cnnindonesia.com/teknologi/20170309140234-185-198990/mengenal-fungsi-biometrik-chip-di-e-ktp/).
- Dukcapil, homepage: [dukcapil.kemendagri.go.id](https://dukcapil.kemendagri.go.id/).
- RMOL, 5 December 2026: [rmol.id](https://rmol.id/read/2026/12/05/730799/penguatan-nik-dan-ikd-jadi-fondasi-layanan-publik-digital).
- Biometric Update, 15 September 2026: [biometricupdate.com](https://www.biometricupdate.com/202609/indonesias-ikd-digital-id-passes-20-5m-users).
- JawaPos, 9 November 2026: [jawapos.com](https://www.jawapos.com/nasional/2611090427/kemendagri-perluas-jangkauan-ikd-7833-lembaga-sudah-kerja-sama).
- Bisnis, 26 November 2026: [teknologi.bisnis.com](https://teknologi.bisnis.com/read/20261126/101/2024835/dukcapil-kembangkan-biometrik-sidik-jari-dan-iris-mata-untuk-registrasi-kartu-sim).
- Biometric Update, August 2025: [biometricupdate.com](https://www.biometricupdate.com/202508/indonesia-expanding-population-services-wants-biometric-enrollment-vendors).
- Republika, 8 August 2019: [news.republika.co.id](https://news.republika.co.id/berita/pvx1e7428/dirjen-dukcapil-stok-blanko-ktpel-hampir-habis).
- Jakarta Post, 24 April 2018: [thejakartapost.com](https://www.thejakartapost.com/news/2018/04/24/ex-house-speaker-sentenced-to-15-years-in-prison-in-e-id-graft-case). Tempo, July 2017: [en.tempo.co](https://en.tempo.co/amp/893051/e-ktp-trial-judge-sentences-defendants-7-and-5-years-in-prison).
- Katadata, July 2023: [katadata.co.id](https://katadata.co.id/ira/berita/64b4e47e91ad5/heboh-hacker-bocorkan-data-dukcapil-begini-penjelasan-kemendagri). Antara: [antaranews.com](https://www.antaranews.com/berita/3638547/dirjen-dukcapil-format-data-diduga-bocor-berbeda-dengan-database).
- CNN Indonesia, 25 June 2024: [cnnindonesia.com](https://www.cnnindonesia.com/teknologi/20240625062350-192-1113701/apa-itu-brain-cipher-ransomware-yang-serang-pusat-data-nasional).
- UU 27/2022 (secondary summary): [id.wikisource.org](https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_27_Tahun_2022).

Primary government pages for several items could not be opened. The photograph is credited in its caption; the diagram is an original illustration with made-up details.
