---
title: "How This Blog Is Built: Jekyll, GitHub Pages and Cloudflare"
date: 2026-12-25 16:45:00 +07:00
tags: [web-dev, jekyll, static-sites]
description: "The stack behind this blog: Jekyll 4.4.1 on GitHub Pages via Actions, build-time checks for images and meta data, JSON-LD and one Cloudflare analytics beacon."
image: /how-this-blog-is-built/how-this-blog-is-built-og.png
image_alt: "Illustration: source files flowing through checks and a build into a static site, with a single analytics beacon on the page."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

This blog is a static site: plain HTML files generated from Markdown, with no database and no server code. This post lists the pieces and how they fit together, using the site's own files and the official Jekyll, GitHub and Cloudflare documentation, read on 25 December 2026. It sticks to facts that can be checked in the repository. It does not cover why each tool was chosen, and it gives no build-time or performance numbers, because none were measured.

<figure>
<img src="how-this-blog-is-built-hero.svg" alt="Illustration: source files flowing through checks and a build into a static site, with a single analytics beacon on the page." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: files, two checks, a build and a static site with one analytics beacon. Original artwork for this post.</figcaption>
</figure>

## Key takeaways

- **Generator:** Jekyll 4.4.1 on Ruby 3.3, with a local copy of the Klisé theme.
- **Hosting:** GitHub Pages, published by a GitHub Actions workflow on every push to `master`.
- **Quality gates:** two scripts run before the build and fail the deploy on a real violation: one for post front matter and images, one for image provenance.
- **Structured data:** one JSON-LD block per page.
- **Analytics:** one Cloudflare Web Analytics beacon, added by hand.

## The stack and its versions

All versions below come from the repository's `Gemfile.lock`, `_config.yml` and theme files in the checkout at the time of writing, so they will drift.

| Piece | What the site uses |
|---|---|
| Generator | Jekyll 4.4.1 (released 29 January 2025) |
| Ruby | 3.3 |
| Theme | Klisé, version 1.1.0 in its own gemspec, kept as a local copy: layouts, includes and Sass live in the repository |
| Plugins in use | `jekyll-feed` 0.18.0, `jekyll-sitemap` 1.4.0, `jekyll-postfiles` 3.1.0 |
| Markdown and highlighting | kramdown 2.6.1, rouge 4.7.0 |
| Sass | `sass-embedded` 1.109.0, compressed output |
| Permalinks | `/:title/` |
| Timezone | `Asia/Jakarta` |

`jekyll-postfiles` lets each post keep its images in the same folder as the post, so one folder per article holds the text and its figures. The lock file lists platform variants of `sass-embedded`, which is what lets the same lock file build on a Mac and on the Linux runner (an inference from how Bundler handles platforms).

Some repository files are excluded from the published output, such as editor and tooling configuration, the `CNAME` file, the Gemfile and the README. A few files from the original theme, such as a `package.json` and a `vercel.json`, remain in the repository and are excluded from the output. They play no part in the deploy.

## From push to published page

<figure>
<img src="how-this-blog-is-built-pipeline.svg" alt="Illustration: seven deploy steps from a push to Pages, with two check steps that stop the deploy on a violation." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the deploy pipeline in order. Schematic.</figcaption>
</figure>

The deploy is a custom GitHub Actions workflow, `pages.yml`. In order:

1. It triggers on a push to `master`, or manually (`workflow_dispatch`).
2. The `build` job checks out the code on an Ubuntu runner.
3. **Check posts** runs `check-posts.py`.
4. **Check image provenance** runs `check-provenance.py`.
5. `ruby/setup-ruby` installs Ruby 3.3 with gem caching.
6. `jekyll build` runs with `JEKYLL_ENV=production`.
7. The built site is uploaded as a Pages artifact, and a separate `deploy` job publishes it with `actions/deploy-pages`.

The workflow has `contents: read`, `pages: write` and `id-token: write` permissions. GitHub's documentation says a Pages deploy job needs at least `pages: write` and `id-token: write`. Concurrency is set so that a running deploy is not cancelled by a newer push.

Jekyll's documentation says `JEKYLL_ENV` defaults to `development`, so setting it to `production` in the build step is what turns on production-only parts of the templates. For Jekyll on Actions, the repository's Pages source must be set to GitHub Actions instead of "Deploy from a branch".

One documented difference between the two publishing styles: GitHub's Pages limits page says a soft limit of 10 builds per hour does not apply to sites built and published with a custom Actions workflow. The same page lists other limits: published sites no larger than 1 GB, a soft bandwidth limit of 100 GB per month, and a deploy time-out of 10 minutes.

The workflow pins action versions at major versions that are older than the ones in GitHub's current example (the example uses newer majors of checkout and the Pages artifact upload). That is not an error, but check before copying them.

### The custom domain

The blog lives on a subdomain. GitHub's documentation says subdomains are set up with a CNAME record at your DNS provider, and that a `CNAME` file in the repository does not by itself add or remove a custom domain, so the domain also has to be set in the repository settings. GitHub also recommends verifying a custom domain before adding it, to avoid takeover attacks.

## The two checks before the build

Both scripts are plain Python, they run before `jekyll build`, and a failure stops the deploy early. Per their own descriptions, a real violation exits with an error, while a bug in the script itself prints a warning and lets the deploy continue, so a bug in a checker cannot block the site.

**Post check.** For every post, the front matter must contain `title`, `date`, `tags`, `description`, `image` and `image_alt`. The `image_alt` must be between 1 and 125 characters. The social image must exist next to the post, be a 1200 by 630 PNG or JPEG, and weigh at most 200 KB, with `image_width: 1200`, `image_height: 630` and `twitter_card: summary_large_image` set.

**Provenance check.** Every image in the repository needs a row in `_data/image-provenance.csv`. The columns are file, status, since, details status, credit required, credit text, needs label, tool, origin, creator, license, source URL and checked date. A row must be verified. If a licence requires credit, the credit text has to appear in the caption of every figure that shows the image. If an image is AI-generated, its caption must say so and name the tool when the row records one.

These rules are the site's own choices, not web standards.

What is not in the pipeline: a spell check, a link check and a Lighthouse run. The pages are checked by hand after each deploy.

## Structured data

Each page carries one `<script type="application/ld+json">` block with a single `@graph`. `WebSite` and `Person` appear on every page. Posts add a `BlogPosting` (headline, description, image, publication date, modified date, word count and keywords from the tags) and a `BreadcrumbList` from Home to the post.

Google's documentation says an Article may use the schema.org types Article, NewsArticle or BlogPosting, that no property is strictly required (add those that apply), and that you should validate with the Rich Results Test. It also recommends giving time zone information in dates. The template builds dates with Liquid's `date_to_xmlschema` filter, which by its name outputs the ISO 8601 form (that output was not re-checked for this post).

The description falls back from the post's `description` to its excerpt to the site description, and is truncated at 200 characters. The head also carries a canonical URL, Open Graph and Twitter tags, taken from each post's `image` and `image_alt`.

## Analytics: one beacon

The site uses Cloudflare Web Analytics. Cloudflare describes it as privacy-first analytics that works without changing DNS or using Cloudflare's proxy. The beacon is a single script line in the site's header template. The analytics token is not shown here, and Google Tag Manager exists in the templates but is switched off by a config setting (`gtm: false`).

A mistake worth recording: after the first deploy, a check found **two beacons on every page**. The hostname is proxied by Cloudflare, and Cloudflare's documentation says that for proxied sites the automatic setup is enabled by default, with a manual JS snippet as the alternative. The site had both: automatic injection and a hand-pasted snippet. The fix was to turn automatic setup off in the Cloudflare dashboard. Later checks counted one beacon per page. The lesson is to pick one method, and to count script tags in the live HTML after changing analytics.

On cookies: the Cloudflare pages read for this post do not state anything about cookies, so this post makes no claim for Cloudflare. In the site's own checks with a clean browser profile, no cookie was set.

## What this post leaves out

This post does not explain why Jekyll, GitHub Pages, Klisé or Cloudflare were picked, what they cost or how long the setup took, and does not report any build-time, page-weight or Lighthouse numbers. None of that was documented in the sources used.

## Sources

Read on 25 December 2026: the site repository's `_config.yml`, `Gemfile`, `Gemfile.lock`, theme files, workflow `pages.yml`, the two check scripts' descriptions, the JSON-LD template and the head include; Jekyll's documentation on GitHub Actions, environments and release news; GitHub's documentation on custom workflows for Pages, Pages limits and custom domains; Google's Article structured-data documentation; schema.org's BlogPosting page; Cloudflare's Web Analytics documentation. Versions and limits change; check the current pages.
