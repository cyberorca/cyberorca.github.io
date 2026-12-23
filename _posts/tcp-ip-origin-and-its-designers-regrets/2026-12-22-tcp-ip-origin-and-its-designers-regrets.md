---
title: "Who Built TCP/IP, and What Cerf Says He Got Wrong"
date: 2026-12-22 08:00:00 +07:00
tags: [computing-quantum, internet-history, networking]
description: "TCP/IP was designed in the 1970s by Vint Cerf, Bob Kahn and many others. Cerf names regrets on 32-bit addresses and security. No Kahn regret was verified."
image: /tcp-ip-origin-and-its-designers-regrets/tcp-ip-origin-and-its-designers-regrets-og.jpg
image_alt: "Photo: Vint Cerf in 2007, with the post title text: who built TCP/IP and what Cerf says he got wrong."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

TCP/IP was designed in the 1970s, with Vint Cerf and Robert Kahn as its best-known architects and many other people contributing. The regrets that public sources let us verify are Cerf's: the 32-bit address space, and limited built-in security. A third, a design detail called the pseudo-header, appears in only one recent report. No regret by Kahn was verified, and the sources read do not frame congestion control or DNS as regrets.

<figure>
<img src="tcp-ip-origin-and-its-designers-regrets-og.jpg" alt="Photo: Vint Cerf in 2007, with the post title text: who built TCP/IP and what Cerf says he got wrong." width="1200" height="630" fetchpriority="high" decoding="async" style="max-width:100%;height:auto">
<figcaption>Header image: Vint Cerf in 2007, photo by Joi Ito, <a href="https://creativecommons.org/licenses/by/2.0/deed.en">CC BY 2.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Vint_Cerf_(3).jpg">Wikimedia Commons</a> (original: <a href="https://www.flickr.com/photos/joi/1824128089/">Flickr</a>). Cropped and text added. Robert Kahn, co-author of the 1974 paper, is not pictured.</figcaption>
</figure>

## Key takeaways

- Kahn, at DARPA, wanted a way to link different networks; he asked Cerf to work on the design in spring 1973.
- The 1974 Cerf-Kahn paper, the 1977 split into separate TCP and IP layers, and the September 1981 RFCs 791 and 793 are the main milestones.
- Cerf says 32 bits were chosen for an experiment that never ended. He frames security as a trade-off with a wish, not as simple neglect.
- Others shaped the result: Postel, Pouzin, Le Lann, Zimmermann and more.

## Why a new protocol was needed

The ARPANET carried its first host-to-host link in late 1969. Its host protocol, NCP, was finished in December 1970. NCP assumed a single reliable network. Kahn, who joined DARPA in 1972, wanted "open-architecture networking": one scheme to link ARPANET with packet radio and satellite networks (Internet Society, 1997).

## Kahn, Cerf and the first design

In spring 1973 Kahn asked Cerf, then at Stanford, to work on the detailed design. An International Network Working Group had been created in October 1972, and a first written version circulated at Sussex University in September 1973 (Internet Society). Cerf and Kahn published "A Protocol for Packet Network Intercommunication" in IEEE Transactions on Communications in May 1974 (title wording varies between sources).

The first specification, RFC 675, appeared in December 1974. Its authors were Cerf, Dalal and Sunshine, and it thanked several contributors, among them Metcalfe, McKenzie, Zimmermann, Le Lann, Elie, Tomlinson and Postel. The Internet Hall of Fame bio of Louis Pouzin says the CYCLADES datagram network in France is where TCP/IP was derived from; this post treats that as influence.

## The split into TCP and IP

On 15 August 1977 Jon Postel wrote (IEN 2) that TCP was doing two jobs, host-level and internet routing, and proposed separating hop-by-hop IP from end-to-end TCP. Work on packet voice had shown that not every lost packet should be retransmitted, which helped motivate the split and UDP (Internet Society). In September 1981 Postel edited both RFC 791 (IP: connectionless, addressing, no delivery guarantee) and RFC 793 (TCP: reliable service over that unreliable layer).

A "flag day" to switch from NCP to TCP/IP was planned for 1 January 1983 in RFC 801, and the Internet Society says the switch occurred then. This post does not claim every host moved on one day.

## What Cerf says he got wrong

**Address size.** RFC 791 fixed addresses at 32 bits, which allows 4,294,967,296 values. In IEEE Spectrum (7 May 2023) Cerf said: "I thought 32 bits ought to be enough for Internet addresses." In the same interview he said that in 1973 a 128-bit proposal would have been called crazy for an experiment. Network World (22 October 2010) reported that, after a year of argument, he considered 32 bits enough for an experiment, and that the experiment never ended. That is both a regret and a trade-off.

**Security.** Cerf told IEEE Spectrum: "I didn't pay enough attention to security." In the same piece he said key distribution was messy and did not scale before public-key cryptography, and that he does not regret holding off, though he wishes more end-to-end security had been included. This is closer to a trade-off with a wish than to a simple oversight.

**Pseudo-header (one report only).** A newsletter interview published on developing.dev (21 December 2026) quotes Cerf calling the TCP pseudo-header, which tied TCP to IP addresses, "a mistake." This rests on one source and should be read as that report, not as established history.

## What this does not say

- No regret by Kahn was found in the sources read. Absence in these sources is not proof that none exists.
- Congestion control (Jacobson's 1988 work) and DNS were not framed as regrets by Cerf in any source read.
- Quotes come from public sources; Cerf and Kahn have not reviewed this article, and it reports what Cerf said without guessing why.
- Cerf and Kahn did not work alone, and exact dates for the TCP/IP split in 1978 were not verified, so none is given.
- No IPv6 adoption figure is given; none was verified.

## Related reading

For another explainer on this blog, see [ARC-AGI benchmark scores explained](/arc-agi-benchmark-scores-explained/).

For a practical tool that keeps remote work running when a connection drops, see [Terminal Multiplexers Compared: tmux, Screen, Zellij](/terminal-multiplexers-compared/).

For a newer change to how internet connections are secured, see [Post-Quantum Cryptography: What NIST Standardised](/post-quantum-cryptography-what-nist-standardised/).

## Sources

- Internet Society, "A Brief History of the Internet", 1997: <https://www.internetsociety.org/internet/history-internet/brief-history-internet/>
- Computer History Museum, Internet history exhibit (1960s, 1970s pages; undated): <https://www.computerhistory.org/internethistory/>
- RFC 675, Cerf, Dalal and Sunshine, December 1974: <https://www.rfc-editor.org/rfc/rfc675>
- IEN 2, Postel, 15 August 1977: <https://history.rfc-editor.org/ien/ien2.txt>
- RFC 791 and RFC 793, Postel (ed.), September 1981: <https://www.rfc-editor.org/rfc/rfc791>, <https://www.rfc-editor.org/rfc/rfc793>
- RFC 801, Postel, November 1981: <https://www.rfc-editor.org/rfc/rfc801>
- Internet Hall of Fame, Louis Pouzin (undated): <https://www.internethalloffame.org/inductees/louis-pouzin/>
- Tekla S. Perry, "Vint Cerf on 3 Mistakes He Made in TCP/IP", IEEE Spectrum, 7 May 2023: <https://spectrum.ieee.org/vint-cerf-mistakes>
- Paul McNamara, Network World, 22 October 2010: <https://www.networkworld.com/article/750060/software-why-ipv6-vint-cerf-keeps-blaming-himself.html>
- developing.dev, interview with Vint Cerf, 21 December 2026: <https://www.developing.dev/p/e080-vint-cerf>
