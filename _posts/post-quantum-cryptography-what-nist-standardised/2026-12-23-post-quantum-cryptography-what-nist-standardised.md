---
title: "Post-Quantum Cryptography: What NIST Standardised"
date: 2026-12-23 07:31:00 +07:00
tags: [computing-quantum, cryptography, security]
description: "NIST published three post-quantum standards in 2024 and a transition report in 2026. What they cover, what browsers and libraries do, and what is unknown."
image: /post-quantum-cryptography-what-nist-standardised/post-quantum-cryptography-what-nist-standardised-og.png
image_alt: "Illustration: a lock being replaced by a new lock on a timeline with three dated markers, 2024, 2030 and 2035."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Post-quantum cryptography means encryption and signature methods designed to stay safe even if large quantum computers are built. NIST, the US standards body, published the first three standards in August 2024 and a transition report in October 2026. This guide covers what those documents define, what browsers and libraries already do, and which questions the sources leave open.

<figure>
<img src="post-quantum-cryptography-what-nist-standardised-hero.svg" alt="Illustration: a lock being replaced by a new lock on a timeline with three dated markers, 2024, 2030 and 2035." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: one lock replaced by another on a timeline; the 2030 and 2035 markers are targets reported by NIST, not completed steps.</figcaption>
</figure>

## Key takeaways

- NIST published three standards on 13 August 2024: FIPS 203 (ML-KEM, for key exchange), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), which are for digital signatures.
- Browsers and libraries moved first on key exchange. Chrome and Firefox use a hybrid of the classic X25519 method and ML-KEM, and Go 1.24 turns it on by default.
- NIST's October 2026 transition report says quantum-vulnerable algorithms are to be deprecated and ultimately removed by 2035. The per-algorithm schedule is not covered here because I have not read the final text.
- Nobody can name a date for a machine that breaks RSA. A 2025 estimate lowered the hardware needed, but no machine of that kind appears in the sources read.
- The urgent case is "harvest now, decrypt later": data recorded today could be read years from now.

## What the standards are

Public-key cryptography does two jobs: agreeing on a secret key over an open network (key establishment) and proving who sent something (digital signatures). NIST's three standards cover both. The first column gives the name used in the standard; the third gives the original submission name.

| Standard | Name | Original name | Job |
|---|---|---|---|
| FIPS 203 | ML-KEM, Module-Lattice-Based Key-Encapsulation Mechanism | CRYSTALS-Kyber | key establishment |
| FIPS 204 | ML-DSA, Module-Lattice-Based Digital Signature | CRYSTALS-Dilithium | signatures |
| FIPS 205 | SLH-DSA, Stateless Hash-Based Digital Signature | SPHINCS+ | signatures |

All three were published on 13 August 2024, after drafts in August 2023. NIST's project page carries planning notes about minor errata for FIPS 203 (17 November 2025) and FIPS 204 (31 July 2026); neither standard has been revised as of 23 December 2026.

More is coming. NIST selected HQC on 11 March 2025 as a second key-establishment method (NIST IR 8545), with a standard expected roughly two years later. For the Falcon signature scheme, NIST says a standard is being developed; I found no public draft on NIST's site as of 23 December 2026. A draft publication from 13 April 2026 (SP 800-230) concerns more SLH-DSA parameter sets, and on 14 May 2026 NIST advanced nine additional signature candidates to round three.

## The timeline

NIST published its transition report, NIST IR 8547, in final form on 27 October 2026 (the draft dated from 12 November 2024). NIST's pages say that quantum-vulnerable algorithms are to be deprecated and ultimately removed by 2035. A NIST news item reports that US federal guidance aims earlier for the highest-value systems: 2030 for key establishment and 2031 for signatures. I did not read the executive order or the OMB memo behind that, so treat the dates as NIST's summary of them.

The report's detailed table of what is deprecated when, algorithm by algorithm and key size by key size, is not reproduced here. I have not read the final document, and secondary sites disagree about its details.

Outside the US, the UK's National Cyber Security Centre published a plan on 20 March 2025 (modified 3 August 2026): finish discovery and an initial plan by 2028, complete the highest-priority migrations by 2031 and finish by 2035.

## Why start now: harvest now, decrypt later

The reason given for urgency is not a quantum computer that exists. NIST's October 2026 news item describes adversaries collecting sensitive encrypted data now so they can decrypt it when quantum technology matures. For data that must stay secret for many years, NIST points to ML-KEM as the priority. One way to read this, which is my inference and not NIST's wording: recorded traffic cannot be re-protected afterwards, so key exchange is the first concern.

## What already uses it

Support spread fastest in key exchange, and mostly as a hybrid: the classic X25519 key exchange combined with ML-KEM, called X25519MLKEM768, so that breaking one part does not break the whole.

- **Chrome** used an earlier draft hybrid (X25519Kyber768) from version 124 on desktop and switched to the final ML-KEM form in version 131, according to Google's security blog (13 September 2024) and a Microsoft summary. I did not read Chrome's release notes, so I give no release date.
- **Firefox** turned on X25519MLKEM768 by default on desktop in version 132 (October 2024). A Mozilla post says 52% of Firefox's TLS handshakes are protected this way; the post is undated in my notes, so read the figure as "at the time of that post".
- **OpenSSL 3.5**, released on 8 April 2025, added ML-KEM, ML-DSA and SLH-DSA and is a long-term-support release until 8 April 2030. The release page does not say which key exchange is the default.
- **Go 1.24** (February 2025) added a `crypto/mlkem` package and enables X25519MLKEM768 by default in `crypto/tls`; the setting `GODEBUG=tlsmlkem=0` turns it off.
- **Cloudflare** says on its own page that 73% of human connections to Cloudflare use post-quantum encryption. That is Cloudflare's claim, about traffic to Cloudflare only, and I could not check it or see its date. It says nothing about the whole web. The company also plans post-quantum certificates from early 2027, which I did not verify.

I did not check BoringSSL.

## When could a quantum computer break RSA?

Nobody knows, and the sources give no consensus date. One data point is a 2025 paper by Craig Gidney (arXiv 2505.15917, 21 May 2025). It estimates that a 2048-bit RSA key could be factored in under a week by a machine with fewer than one million noisy qubits, assuming a 0.1% gate error rate and a one-microsecond cycle time. Gidney and Ekerå's 2019 estimate was about eight hours with 20 million qubits. The newer figure needs fewer qubits but a longer run. A machine of that size is not described in the sources I read. An estimate is not a prediction of when such a machine will exist.

## What developers can do now

This part is practical opinion, not NIST guidance.

- **Update the TLS libraries and runtimes you use.** The key-exchange part of the transition is already in current browsers and several libraries, often by default. Check your versions against the list above.
- **List where you use RSA or elliptic-curve keys,** for signing, certificates and key exchange, and note which data must stay secret for many years.
- **Wait for certificates and signatures.** The signature side depends on more standards and on ecosystem changes that are still in progress.
- **Do not treat a hybrid as an extra.** It exists so that a weakness in either part does not expose the traffic.

## What this does not say

- No legal or compliance claims. Whether your organisation must meet a deadline is a question for its legal and security teams.
- NIST IR 8547's per-algorithm schedule and the FIPS 206 status beyond "being developed, no public draft found" are not covered.
- Adoption figures are the vendors' own (Mozilla, Cloudflare) and cover only their traffic.
- The standards and dates change. Several pages cited here were dated late 2026, and facts are as of 23 December 2026.

## Related reading

For the history of the protocols that this traffic runs on, see [Who Built TCP/IP, and What Cerf Says He Got Wrong](/tcp-ip-origin-and-its-designers-regrets/).

## Sources

All pages were read on 23 December 2026.

- NIST, FIPS 203, 204 and 205: <https://csrc.nist.gov/pubs/fips/203/final>, <https://csrc.nist.gov/pubs/fips/204/final>, <https://csrc.nist.gov/pubs/fips/205/final>
- NIST, PQC standards announcement, 13 August 2024: <https://csrc.nist.gov/Projects/post-quantum-cryptography/pqc-standards>
- NIST, HQC selection, 11 March 2025: <https://csrc.nist.gov/news/2025/hqc-announced-as-a-4th-round-selection>
- NIST news, "NIST report provides guidelines for transition to post-quantum cryptography", 27 October 2026: <https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography>
- UK NCSC, PQC migration timelines (published 20 March 2025, modified 3 August 2026): <https://www.ncsc.gov.uk/guidance/pqc-migration-timelines>
- Google Security Blog, "A new path for Kyber on the web", 13 September 2024: <https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html>
- Microsoft Tech Community, "Browsers and post-quantum cryptography": <https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/browsers-and-post-quantum-cryptography/4579454>
- Mozilla, post-quantum transition: <https://blog.mozilla.org/en/mozilla/post-quantum-transition/>; Bugzilla 1919097: <https://bugzilla.mozilla.org/show_bug.cgi?id=1919097>
- OpenSSL 3.5 release, 8 April 2025: <https://openssl-library.org/post/2025-04-08-openssl-35-final-release/>
- Go 1.24 release notes: <https://go.dev/doc/go1.24>
- Cloudflare, post-quantum page (undated): <https://www.cloudflare.com/pqc/>
- Craig Gidney, "How to factor 2048 bit RSA integers with less than a million noisy qubits", arXiv 2505.15917, 21 May 2025: <https://arxiv.org/abs/2505.15917>
