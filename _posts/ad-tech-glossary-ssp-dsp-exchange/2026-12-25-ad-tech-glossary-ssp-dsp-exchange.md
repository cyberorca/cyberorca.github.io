---
title: "Ad Tech Glossary: Ad Server, SSP, DSP and Exchange"
date: 2026-12-25 16:39:00 +07:00
tags: [web-ad-tech, glossary]
description: "Ad server, SSP, DSP, ad exchange, header bidding, ads.txt and sellers.json in plain English, with how they connect and what the official sources say."
image: /ad-tech-glossary-ssp-dsp-exchange/ad-tech-glossary-ssp-dsp-exchange-og.png
image_alt: "Illustration: a chain from a web page to an ad server, an exchange with SSP and DSP boxes, and an advertiser."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Ad tech has a lot of three-letter words, and most explanations assume you already know them. This glossary explains the main ones in plain English: ad server, SSP, DSP, ad exchange, header bidding, ads.txt, sellers.json and the supply chain object. It also shows how they connect. One honest note first: the official bodies read for this post (IAB Tech Lab, Google and Prebid) describe what these systems do inside their standards, but none offered a one-sentence official definition of "ad server", "SSP", "DSP" or "ad exchange". So the plain definitions below are written in the author's own words, and each is followed by official text that shows the role. Sources were read on 25 December 2026.

<figure>
<img src="ad-tech-glossary-ssp-dsp-exchange-hero.svg" alt="Illustration: a chain from a web page to an ad server, an exchange with SSP and DSP boxes, and an advertiser." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: a typical ad request chain, simplified. The order varies by setup. Original artwork for this post.</figcaption>
</figure>

## Key takeaways

- The **sell side** (publishers, ad servers, SSPs) offers ad space. The **buy side** (advertisers, DSPs) bids for it.
- An **ad exchange** is the marketplace where an auction between them can happen.
- **Header bidding** lets several buyers bid before the ad server makes its final choice.
- **ads.txt** and **sellers.json** are public files that help buyers check who is allowed to sell a publisher's ad space.

If you want the step-by-step version of a single request, read [How an Ad Request Works in Google Ad Manager](/how-ad-request-works-google-ad-manager/) next.

## The two sides

The OpenRTB specification, the protocol most auctions use, says it aims to simplify the connection between *suppliers* of publisher inventory (exchanges, networks working with publishers and sell-side platforms) and competitive *buyers* of that inventory (bidders, demand-side platforms, or networks working with advertisers). That one sentence gives the whole map: supply on one side, demand on the other, and a protocol between them.

"Inventory" means the ad space a publisher has to sell, such as one ad slot on one page view. An "impression" is one showing of an ad in that slot.

## Ad server

**Plain English (author's words):** the system on the publisher's side that decides which ad fills a slot, delivers it and counts it. It holds the publisher's own deals and also connects to outside buyers.

**What the sources show:** Google describes Ad Manager as an ad management platform for publishers who manage large direct sales. Its help pages say the ad tag on a page makes a request for an ad from Ad Manager, that Ad Manager chooses the best ad to serve at the time of the request, and that it supports multiple ad exchanges and networks, including Google AdSense, Ad Exchange and third-party networks and exchanges. That is one company's product, not a general definition, but it shows the role: the ad server is called by the page and makes the final choice.

## SSP (supply-side platform)

**Plain English (author's words):** a tool a publisher uses to offer its ad slots to many buyers at once, and to take the best bid. It connects the publisher's slots to exchanges and bidders.

**What the sources show:** OpenRTB lists "sell-side platforms" among the suppliers of publisher inventory. Prebid's documentation calls SSPs, DSPs and exchanges "the bidders" that its adapters talk to, which is a reminder that in practice the labels overlap: one company can run more than one of these roles.

## DSP (demand-side platform)

**Plain English (author's words):** a tool an advertiser or agency uses to decide, impression by impression, whether to bid and how much. It is the buyer's counterpart to the SSP.

**What the sources show:** OpenRTB places "demand side platforms" with bidders and networks working with advertisers on the buying side.

## Ad exchange

**Plain English (author's words):** a marketplace that receives offers of ad space from the sell side and runs an auction among the buyers. Think of it as the auction room.

**What the sources show:** IAB Tech Lab describes real-time bidding as a way of transacting media that allows an individual ad impression to be put up for bid in real time, "a programmatic on-the-spot auction". Google's documentation for its own exchange describes the mechanics: Google sends a bidder a bid request that describes an impression being auctioned, and a bid wins the impression if it is the highest bid in the open auction. The same page says Google waits between 80 and 1,000 milliseconds for the bidder to respond. Those details are Google's, for its own exchange.

## Real-time bidding (RTB) and OpenRTB

**Plain English:** the auction happens while the page loads, in a fraction of a second, for a single impression.

**What the sources show:** OpenRTB is described by IAB Tech Lab as an open protocol for the automated trading of digital media. Its latest release on GitHub, checked on 25 December 2026, is version 2.6-202611 (18 November 2026). IAB's own page still lists an older version (2.6-202309), so a release list is the better place to check the current one. Versions change; this is a snapshot.

## Header bidding

**Plain English (author's words):** instead of calling one exchange first, the page asks several buyers for bids before it calls the ad server. The ad server then compares those bids with its own options.

**What the sources show:** Prebid's documentation says header bidding enables publishers to capture bids for ad units from demand sources that might otherwise have been missed, and suggests it might more accurately be called "pre-ad server bidding". Prebid collects bids before the ad server is called, and the ad server makes the final decision. Prebid says it launched in 2015 as a collaboration of several leading ad tech companies. The OpenRTB 2.5 release notes mention support for header bidding.

## How the pieces connect

This is a typical order, not the only one. Who is called first varies by setup, for example direct sales against open auction. Each link below is tied to the sources above, and the order is the author's simplified summary.

1. A visitor opens a page. The page runs ad code.
2. Optionally, header bidding asks SSPs, exchanges and bidders for bids first.
3. The page calls the **ad server**, with those bids attached if there are any. The ad server picks the winner among its direct deals and the outside bids.
4. For open-auction demand, an **SSP or exchange** sends a bid request to bidders. **DSPs** bid for advertisers. The highest bid wins.
5. The winning ad comes back through the ad server to the page, and the page shows it.
6. In the background, the buyer can check whether the seller was allowed to sell: the publisher's **ads.txt** says who may sell, and the seller's **sellers.json** says who they are.

The same flow, from Google Ad Manager's side, is traced step by step in the [ad request post](/how-ad-request-works-google-ad-manager/).

## ads.txt

**Plain English:** a plain text file on a publisher's own website, listing the companies the publisher authorises to sell its ad space. It is modelled on `robots.txt`.

**What the sources show:** IAB Tech Lab's page (last updated 14 September 2026) says ads.txt stands for Authorized Digital Sellers, lets publishers publicly declare the companies they authorise to sell their inventory, and makes it harder for bad actors to profit from selling counterfeit inventory. The current version is ads.txt 1.1 (August 2022), which added `OWNERDOMAIN` and `MANAGERDOMAIN`. The file is posted on the publisher's own web server, which the spec says proves the website authored it.

Each line has fields. The third says how the publisher relates to the account named in the second: `DIRECT` means the publisher directly controls that account on that system, and `RESELLER` means the publisher has authorised another entity to control the account and resell its ad space. A line has this shape, here with made-up values:

```
ssp.example.com, pub-0000000000000000, DIRECT
```

(A fourth field, a certification authority ID, is optional.) Google's AdSense help says using ads.txt is not mandatory but is highly recommended, and says to upload the file to the root directory of your site. Always take the exact line from your own ad provider's account, never from an example.

## sellers.json

**Plain English:** the other half. A company that sells ad space for others (an SSP or exchange) publishes a file saying who its sellers are, so buyers can match them against publishers' ads.txt files.

**What the sources show:** IAB Tech Lab's page (last updated 7 October 2026) says it lets buyers discover who the entities are that are either direct sellers or intermediaries in the selling of digital advertising, and that SSPs and exchanges post their files for buyers to review. Its spec has a `seller_type` of `PUBLISHER`, `INTERMEDIARY` or `BOTH`, and allows a seller to be marked confidential. The page says ads.txt does not by itself reveal the identities behind publisher account IDs, which is the gap sellers.json fills. It was finalised on 31 July 2019, together with the next item.

## The supply chain object (schain)

**Plain English:** a note carried inside a bid request listing every party that handled it, in order.

**What the sources show:** IAB Tech Lab says the SupplyChain object enables buyers to see all parties who are selling or reselling a given bid request, and that the entire chain of nodes from beginning to end represents all sellers who were paid for an individual bid request.

## How the checks fit together

Put the three transparency pieces side by side:

<figure>
<img src="ad-tech-glossary-ssp-dsp-exchange-checks.svg" alt="Illustration: three document cards, ads.txt, sellers.json and schain, that a buyer compares to check who may sell." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the three public records a buyer can compare. Example values are made up.</figcaption>
</figure>

| Piece | Who publishes it | What a buyer learns |
|---|---|---|
| ads.txt | the publisher | which companies the publisher authorises, and whether DIRECT or RESELLER |
| sellers.json | the SSP or exchange | who the sellers behind account IDs are |
| schain | travels in the bid request | every party that handled this request |

A buyer can compare them: is this seller listed in the publisher's file, and does the seller's own file agree? This post makes no claim about how often these checks find fraud, because no figure was sourced.

## A short reading guide

- **Different words, overlapping jobs.** A single company can be an exchange and an SSP, and a "network" can act as either side.
- **Vendor docs describe vendor products.** Google's pages describe Google's tools. Treat them as examples of a role, not the definition of the term.
- **Check dates.** Standards and versions change, and some official pages lag behind the latest release.
- **Keep your own IDs private.** Account IDs in ads.txt are public by design, but examples in articles should use made-up values.

## Sources

Read on 25 December 2026: the OpenRTB 2.6 specification on GitHub and its release list; IAB Tech Lab's pages on OpenRTB, ads.txt and sellers.json, and the ads.txt 1.1 and sellers.json specification files; Google Ad Manager Help ("Advertising with Ad Manager"); Google Authorized Buyers RTB documentation; Google AdSense Help ("Ads.txt guide"); Prebid's overview and header-bidding documentation. Plain-English definitions are the author's. Official pages are mostly undated unless stated; versions change.
