---
title: "How an Ad Request Works in Google Ad Manager"
date: 2026-12-23 12:31:00 +07:00
tags: [web-ad-tech, google-ad-manager, prebid]
description: "A step-by-step look at one web ad request: Google Publisher Tag, what the request carries, how Ad Manager picks a line item, and where Prebid.js fits."
image: /how-ad-request-works-google-ad-manager/how-ad-request-works-google-ad-manager-og.png
image_alt: "Illustration: a page sends an ad request to an ad server, which picks a line item and returns a creative to an ad slot."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

When a web page shows an ad, a short chain of steps runs in the browser and on the ad server before anything appears. This post follows one ad request from the page tag to the creative, using Google Publisher Tag (GPT) and Google Ad Manager, and shows where Prebid.js fits when header bidding is used. Every technical statement is tied to Google's or Prebid's public documentation, read on 23 December 2026. All names in the examples are made up.

Since 2015 I have worked in ad technology and ad operations. My hands-on work includes debugging and troubleshooting ad setups, implementing GPT, maintaining ad containers and working with creative templates, in Google Ad Manager, Revive Adserver and Prebid.js. The technical steps below rest on the documents linked at the end, so you can check each one yourself. The section "From my own work" is separate: it is my own experience and observation, and it is not a statement about what Google or anyone else intends.

<figure>
<img src="how-ad-request-works-google-ad-manager-hero.svg" alt="Illustration: a page sends an ad request to an ad server, which picks a line item and returns a creative to an ad slot." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: one ad request from the page tag to the creative, with the optional Prebid step before the ad server call. Slot and ad unit names are made up.</figcaption>
</figure>

## Key takeaways

- An ad request starts in the browser: the page loads `gpt.js`, defines slots, starts services and calls `display`. By default each slot then makes its own request to Ad Manager.
- Ad Manager does not simply pick "the highest price". It lists the line items that match the request, removes the ineligible ones, lets dynamic allocation compete against guaranteed delivery goals, and then serves the best creative.
- Priorities run from 4 (Sponsorship) to 16 (House), and a lower number means higher priority. Google calls type and priority "a starting point" and "only one factor" in ad selection.
- With Prebid.js, the bids come first and the GPT request comes second, because the ad server call is held back until the bids are in or a timer fires.
- Several older GPT methods are deprecated and replaced by one config object, so older tutorials may show code that Google no longer recommends.

## The words used here

These terms are used in this post as follows. They are plain descriptions for this article, not quotes from a Google glossary, because I did not find a single glossary entry for them in the pages read.

- **Ad slot:** a place on the page, normally a `div`, where an ad can appear.
- **Ad unit:** the Ad Manager inventory item the slot points to. Its path has the format `/network-code/[parent-codes/]ad-unit-code`. The example here uses `/12345678/example_site/top_banner`, which is not a real code.
- **Ad request:** the HTTP request the browser sends to the ad server to ask for an ad. Google describes ad requests as triggered by page resources and starting an HTTP request to an ad server.
- **Line item:** a rule in Ad Manager that says what to serve, to whom and at what priority and price.
- **Creative:** the ad itself that is returned and rendered.

## Step 1: load GPT and queue your code

The page loads Google's tag library from `securepubads.g.doubleclick.net/tag/js/gpt.js`, asynchronously. Because the library may not be ready when your code runs, Google's guide creates a command queue first: `window.googletag = window.googletag || {cmd: []}`. Anything pushed with `googletag.cmd.push(fn)` runs once the library is ready.

## Step 2: define a slot

`googletag.defineSlot(adUnitPath, sizes, divId)` ties together the ad unit path, one or more sizes and the `div`. It returns `null` if the slot cannot be created. The slot is then attached to the ad service with `.addService(googletag.pubads())`.

## Step 3: start services and display

`googletag.enableServices()` switches on the GPT services for the slots defined so far. `googletag.display(divId)` registers the slot and, by default, triggers its ad request. Each slot should be displayed once. A minimal version with made-up names looks like this:

```js
googletag.cmd.push(() => {
  googletag.defineSlot('/12345678/example_site/top_banner', [728, 90], 'div-top')
           .addService(googletag.pubads());
  googletag.enableServices();
});
googletag.cmd.push(() => googletag.display('div-top'));
```

Page-wide settings go in `googletag.setConfig`, which takes options such as `singleRequest`, `lazyLoad`, `disableInitialLoad` and `targeting`. The documentation says `singleRequest` and `disableInitialLoad` must be set before `enableServices`.

## Step 4: the request leaves the browser

At this point the browser sends the ad request to Ad Manager. Google's overview of ad selection lists five things an ad request passes to the ad server:

1. the HTTP header,
2. the IP address,
3. a user identifier "with no PII" (the page names a mobile advertising ID, a PPID or DoubleClick cookies),
4. the custom targeting criteria set in the ad tags,
5. a `correlator` value shared between ad requests on the same page.

Besides these, the slot's sizes matter: Ad Manager only considers creatives that match the sizes you list, which can come from `defineSlot` or from a size mapping. Targeting can be set for the whole page (`setConfig({targeting})`) or for one slot (`slot.setConfig({targeting})`).

What the documentation does not give is a complete list of every parameter in a request. I will not claim one. The page URL, for example, appears in the GPT reference only as an optional attribute (`page_url` inside `adsenseAttributes`) that the publisher can set. The `correlator` is managed by GPT itself: the old `updateCorrelator()` call is deprecated and has no effect from the week of 7 December 2026.

## Step 5: how Ad Manager selects what to serve

Google describes the ad selection process in these steps:

1. The ad request passes its information to the ad server.
2. The ad server creates a list of all line items matching the targeting criteria.
3. Dynamic allocation checks whether Ad Exchange, AdSense, Open Bidding or a remnant line item can serve without affecting the delivery goals or pacing of guaranteed line items.
4. The ad server picks the best creative from the selected line item or from real-time bidding demand.
5. The creative is served.

Some line items are removed before the choice, for example because of frequency caps, day parting or exclusions. If more line items match than the contending limit allows, Ad Manager selects based on priority, and Google says click-through rate can matter "in some instances". Creatives are then filtered by size, and a rotation setting (Evenly, Optimized, Weighted or Sequential) applies. Optimized rotation picks the creative with the highest historical click-through rate.

### Line item types and priorities

Google's table of line item types gives these priorities. The lower the number, the higher the priority.

| Type | Priority | Class |
|---|---|---|
| Sponsorship | 4 | guaranteed |
| Standard | 6, 8 or 10 | guaranteed |
| Network, Bulk, Price priority | 12 | remnant (non-guaranteed) |
| AdSense, Ad Exchange | 12 | non-guaranteed |
| House | 16 | non-guaranteed |

Preferred Deals have a fixed priority value that Google says is typically higher than Private Auction and the Open Auction, without giving a number. Guaranteed line items use priorities 1 to 10, and priority 11 is no longer available for new reservation line items.

A guaranteed line item competes with a temporary CPM, or "opportunity cost". Open Auction or remnant demand serves only if it pays more than that cost. House demand serves only when remnant, Ad Exchange or Open Bidding demand is unavailable. Pacing, which is the rate at which Ad Manager delivers impressions for a line item, can be Frontloaded, Evenly or ASAP, and a pacing change can take up to 48 hours to apply to traffic.

Google also notes that its pricing rules were formerly called "unified pricing rules"; the rename was announced on 18 May 2026. I could not confirm from the pages read how the auction between line items and Ad Exchange is described in terms of first-price or second-price, so I do not make that claim here.

## Step 6: response and render

Ad Manager returns the creative code, and GPT injects it into the slot. GPT fires events along the way: `slotRequested`, `slotResponseReceived`, `slotRenderEnded` and `slotOnload`, plus `impressionViewable` when the impression meets the Active View criteria. You listen with `googletag.pubads().addEventListener(eventType, callback)`.

A viewable impression, in Google's wording, is one that "has appeared within a user's browser and had the opportunity to be seen". The standard Google cites is 50% of the pixels in view for one continuous second, with different thresholds for very large ads and video. From February 2027 Google plans to count web display impressions with a "begin-to-render" standard. I do not explain what it means beyond its name, because the pages I read do not.

## One request or many: single request, lazy load, refresh

By default GPT makes one request per slot. With single request architecture (SRA), slots defined before a `display` or `refresh` call go in one request, which lets Ad Manager honour roadblocks and competitive exclusions.

Lazy loading delays the request and the render until a slot is near the viewport. Its configuration has a fetch margin, a render margin and mobile scaling. The documentation's example uses 500, 200 and 2.0, and Google sets the defaults without stating them. With SRA, lazy loading only works when all slots are outside the fetch margin.

`refresh()` fetches and displays new ads for specific or all slots. Only slots registered with `display()` can be refreshed. Google's best practices say to refresh no more often than every 30 seconds, not to call `clear()` before `refresh()`, to refresh only viewable slots, and to declare refresh in Ad Manager as policy requires.

### Deprecated methods

In July 2025 GPT moved page-wide settings into one config object. Older tutorials may still show these calls.

| Old method | Replacement |
|---|---|
| `pubads().enableSingleRequest()` | `singleRequest` in the page config |
| `pubads().enableLazyLoad()` | `lazyLoad` |
| `pubads().disableInitialLoad()` | `disableInitialLoad` |
| `pubads().setTargeting()` | `targeting` |
| `pubads().collapseEmptyDivs()` | `collapseDiv` |
| `pubads().updateCorrelator()` | no effect from the week of 7 December 2026; use SRA |

`pubads().refresh()` is not marked as deprecated. Since the API changed during 2025 and 2026, check the release notes before copying old code.

## Where Prebid.js fits

Header bidding runs an auction in the browser before the ad server call. In Prebid's own basic example, the order is:

1. `disableInitialLoad()` holds back the first GPT request (the page calls this an older pattern).
2. `pbjs.requestBids({bidsBackHandler: initAdserver})` starts the auction.
3. When all bids are back or the timeout hits, `initAdserver` runs `pbjs.setTargetingForGPTAsync()` and then `googletag.pubads().refresh()`.
4. A fallback timer, 700 ms in the example, calls `initAdserver` anyway if bids are late.

So the bids come first and the GPT request follows. In effect, `disableInitialLoad` makes `display` only register the slot, and `refresh()` makes the request. The winning bid is passed to Ad Manager as key-values: `hb_bidder`, `hb_adid`, `hb_pb`, `hb_size` and `hb_format`. With "Send All Bids", per-bidder keys such as `hb_pb_<bidder>` exist too.

On the Ad Manager side, Prebid's setup guide says to create the key-values first, target `hb_pb` (or `hb_pb_<bidder>`), and make the line item rate equal to the price bucket. The line item type is Price priority at priority 12, though deals are usually set higher. The bucket size comes from the price granularity: "medium", the default, uses 0.10 steps up to a 20 cap, "high" uses 0.01 steps, and "any bid over the cap falls into the next highest bucket". That means one line item per bidder and per bucket, 201 per bidder for medium and 2001 for high.

Prebid's latest release at the time of reading was 11.61.0, published on 22 December 2026. Treat version details as time-sensitive.

## When nothing shows

An empty slot has no single cause in the pages I read, and I found no list of causes. What Google documents is narrower:

- `slotRenderEnded` carries `isEmpty`, which is true when no ad is shown. Since January 2024 it is also true for network failures.
- The Google Publisher Console is Google's own tool for inspecting ad delivery on pages that use GPT. `googletag.openConsole()` in the browser console opens it. A bookmarklet or `?google_console=1` also works, although Google says URL parameters do not work on all pages. Ctrl+F10 shows or hides it. Its tabs are Ad Slots, Page Request and Configuration, and messages are classed as Error, Warning, Info or Verbose.
- New diagnostics `SLOT_LOCATION_HIDDEN` and `SLOT_LOCATION_NOT_IN_DOM` were announced for the week of 14 December 2026.

I will not claim that a given blocker or timeout causes a given result, since the primary sources do not say so.

## Consent in two lines

With a Google-certified CMP that uses IAB TCF v2.0, GPT enters limited ads automatically from the CMP signal, so setting `limitedAds` by hand is not needed. Ad Manager required publishers and CMPs to move to TCF v2.3 by 1 March 2026, and Prebid has a TCF module that works with CMPs.

## What changed from 2024 to 2026

GPT and Ad Manager change often, so a 2026 reader should know these items:

- January 2024: network failures fire `slotRenderEnded` with `isEmpty: true`.
- July 2025: the config API replaced several `pubads()` methods.
- March 2026: after a Chrome Heavy Ad Intervention removes an ad, GPT refreshes the slot automatically; from September 2026 it does the same for viewed slots on back/forward cache navigation.
- May 2026: "unified pricing rule" became "pricing rule".
- December 2026: "codeless ad units" became "Auto ads", and the SOAP Ad Manager API is deprecated in favour of the REST API.
- February 2027 (announced): the begin-to-render impression counting standard.

## From my own work

This section is my experience, in my own words. It contains no account data, site names or numbers beyond what is stated.

**My order when a slot is empty.** First I open Chrome DevTools and look for JavaScript or page errors. Second, I open the [Google Publisher Console](https://developers.google.com/publisher-tag/guides/publisher-console), an official Google tool for inspecting ad delivery and troubleshooting ad loading issues on pages that use GPT, to see whether the slot rendered. The documented way is the URL parameter `?google_console=1`; Google's GPT documentation also lists `googletag.openConsole()`, a bookmark and the Ctrl+F10 shortcut. In my own work I often use the shorter parameter `googfc`, which I did not find in Google's documentation, so use the documented form if it does not work for you. If either step shows a problem, I fix that part first. If neither does, I check at the line item and creative level: was the request unfilled, or does a creative template throw an error?

**A case.** A showcase slot (300x250) looked empty for one day. The cause was a third-party ad whose script did not include a backfill. The fix was to create a backfill tag in Google Ad Manager.

**A common mistake.** Script logic broken by a change made by the front-end team. Ad code depends on the page around it, so it needs close coordination every time the site changes.

**Where my experience differs from the documentation.** In my experience, Google's documentation never mentions that Google's own default scripts can hurt Core Web Vitals badly, and I did not find this in the documents I read for this post. I have not seen a real solution from Google for it in my own work. That is my observation from my work, not a measured result and not a claim about Google.

Google does publish guidance on ad speed and layout shift. The GPT "General Best Practices" page covers loading GPT early and asynchronously. The "Minimize layout shift" page says reserving enough space for the slot is the only guaranteed way to avoid layout shift. Publisher Ads Audits for Lighthouse is a beta plugin that audits ad speed and quality. Core Web Vitals are Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift, as defined on web.dev.

## What this does not say

- It is not a setup guide for your account, and the steps skip many options.
- It does not list every parameter in an ad request, the causes of unfilled ads, or how Ad Manager's auction is priced.
- It does not describe the third-party cookie or Privacy Sandbox situation, which the pages I read did not cover.
- The documents change often. The dates above are the dates Google or Prebid gave, and most pages show none, so treat everything as of 23 December 2026.

## Sources

All pages were read on 23 December 2026. Most pages show no publication date.

- GPT get started: <https://developers.google.com/publisher-tag/guides/get-started>
- GPT reference: <https://developers.google.com/publisher-tag/reference>
- GPT control ad loading: <https://developers.google.com/publisher-tag/guides/control-ad-loading>
- GPT ad sizes: <https://developers.google.com/publisher-tag/guides/ad-sizes>
- GPT release notes: <https://developers.google.com/publisher-tag/release-notes>
- GPT Publisher Console: <https://developers.google.com/publisher-tag/guides/publisher-console> and <https://developers.google.com/publisher-tag/guides/publisher-console-messages>
- Ad Manager, overview of the ad selection process: <https://support.google.com/admanager/answer/1143651>
- Ad Manager, line item types and priorities: <https://support.google.com/admanager/answer/177279>
- Ad Manager, how line items compete: <https://support.google.com/admanager/answer/3721872>
- Ad Manager, pacing: <https://support.google.com/admanager/answer/2669484>
- Ad Manager, Active View: <https://support.google.com/admanager/answer/4524488>
- Ad Manager release archive: <https://support.google.com/admanager/answer/16817645>; announcements: <https://support.google.com/admanager/announcements/16204587>
- Prebid.js basic example: <https://docs.prebid.org/dev-docs/examples/basic-example.html>
- Prebid `requestBids`, `setTargetingForGPTAsync`, `setConfig`: <https://docs.prebid.org/dev-docs/publisher-api-reference/requestBids.html>, <https://docs.prebid.org/dev-docs/publisher-api-reference/setTargetingForGPTAsync.html>, <https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html>
- Prebid price granularity: <https://docs.prebid.org/adops/price-granularity.html>; Ad Manager line item setup: <https://docs.prebid.org/adops/step-by-step.html>
- Prebid TCF module: <https://docs.prebid.org/dev-docs/modules/consentManagementTcf.html>
- GPT general best practices and layout shift: <https://developers.google.com/publisher-tag/guides/general-best-practices>, <https://developers.google.com/publisher-tag/guides/minimize-layout-shift>; Publisher Ads Audits for Lighthouse: <https://developers.google.com/publisher-ads-audits>
- Core Web Vitals: <https://web.dev/articles/vitals> (last updated 31 October 2024); optimizing CLS: <https://web.dev/articles/optimize-cls> (last updated 7 February 2025)
- Prebid.js releases: <https://api.github.com/repos/prebid/Prebid.js/releases/latest>
