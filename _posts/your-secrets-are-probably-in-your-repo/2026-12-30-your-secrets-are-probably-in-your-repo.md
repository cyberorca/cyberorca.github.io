---
title: "Your Secrets Are Probably in Your Repo"
date: 2026-12-30 10:00:00 +07:00
tags: [security, secrets, git]
description: "Leaked keys in public code keep growing, per one vendor's data. How they leak, why a leaked key must be replaced first, and one small first habit."
image: /your-secrets-are-probably-in-your-repo/your-secrets-are-probably-in-your-repo-og.png
image_alt: "Illustration: a code folder with a key slipping out of a pocket, and a check mark beside the commit button."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

A "secret" in software is anything that proves who you are to another system: an API key, a password, a token, a private key. They are meant to live outside your code. In practice they end up inside it, because it is the quickest way to make something work. This post looks at one vendor's data on how often that happens, what to do the moment it does, and one small first habit, with its limits. It is general background, not professional security advice. It shows no real keys, and it does not describe how anyone finds or abuses them.

Sources accessed 27 December 2026, re-checked 29 December 2026; the two GitHub Docs pages on removing sensitive data and on push protection were read on 30 December 2026. This post follows a series that starts with [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/); the posts on [passwords and MFA](/passwords-mfa-and-passkeys/) and [patching](/patching-and-plugins/) are closely related.

<figure>
<img src="your-secrets-are-probably-in-your-repo-hero.svg" alt="Illustration: a code folder with a key slipping out of a pocket, and a check mark beside the commit button." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>A key that reaches a repository should be treated as already exposed.</figcaption>
</figure>

## Key takeaways

- A secret-scanning vendor counted **28,649,024** new secrets in public GitHub commits in 2025, up **34%** on the year before. It is vendor data and counts detections, not confirmed breaches.
- In Verizon's 2026 report credential abuse was the start of **13%** of breaches, less than exploited software flaws (**31%**), but still a large share.
- If a secret leaks, **replace it first and clean the history second**. GitHub's own guidance says removing it from the code does not stop it being used.
- Two small pre-commit checks are a modest start: one looks for your own AWS credentials, one for private-key text. They are not a full scanner, and they can be skipped.

## What the numbers say

**GitGuardian, State of Secrets Sprawl 2026** ([report page](https://www.gitguardian.com/state-of-secrets-sprawl-report-2026); the page shows no date, and it covers data from 2025). GitGuardian sells secret-scanning products, so this is a vendor report using its own detection data. It reports:

| Item | Figure |
|---|---|
| New secrets detected in public GitHub commits, 2025 | 28,649,024 (up 34%) |
| Change since 2021 | up 152% |
| Growth compared with the developer population | secrets grew 1.6 times faster than the number of developers (per the vendor) |
| AI-service secrets exposed | 1,275,105 (up 81%) |
| Unique secrets in MCP configuration files | 24,008 |

Read these with care. A detection is a string that looks like a secret; it is not proof that anyone misused it. And the figures cover public code on one platform, so they say nothing about how common leaks are in private repositories or on other hosts.

**Verizon DBIR 2026** ([executive summary, PDF](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf)). Credential abuse began 13% of breaches. That is below exploiting software flaws (31%), covered in [The Three Doors Attackers Use Most](/the-three-doors-attackers-use-most/), but it is still a large share, and a leaked key is one way a credential ends up in the wrong hands.

## How a secret ends up in a repository

None of this needs carelessness. Typical routes are ordinary:

- a test key pasted into a config file "just for now";
- an `.env` file that was not in the ignore list the first time someone ran `git add .`;
- a screenshot, a log file or a notebook with a token in it;
- a private repository that later becomes public, or is copied into a public one.

The last point is easy to miss. Git keeps history, so a key deleted from today's files can still be in an older commit that anyone who can read the repository can open.

## If a secret leaks: replace first, clean second

This applies to a private repository too: a private repository is not a safe place for a key either. GitHub's documentation on remediating a leaked secret ([GitHub Docs](https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/remediating-a-leaked-secret)) is clear on the order. It says to treat any leaked secret as compromised, that removing it from the code, pushing a new commit, or deleting and recreating the repository does not prevent it from being exploited, and that the most important step is to **revoke the secret with the provider that issued it**. It also notes that automated scanners can find exposed secrets within minutes.

A calm sequence:

1. **Revoke or rotate the secret** at the provider (the service that issued it). Create a new one and put it where the code can read it without storing it in the code. Expect a short break in whatever uses the old key; that is the price of cutting off a leaked key, so do not delay to avoid it. Do not paste the old or new key into a chat or a ticket while you work.
2. **Update the places that use it**, so nothing breaks.
3. **Check for use you did not expect.** Most providers show when and from where a key was used. Also note what the key could reach, because that tells you what else to change.
4. **Only then clean the history**, if you decide to. GitHub points out that rewriting history can be destructive and disruptive (it usually means force-pushing), so it is a decision for the people who own the repository. Cleaning the history also does not reach copies that others already made, such as clones and forks, and [GitHub's guidance on removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) says commits can stay reachable by their hashes in cached views and through pull requests, so keep treating the old key as exposed.

If the secret protected something that matters, tell whoever is responsible for that system straight away rather than fixing it quietly. If you are not sure what a key can reach, assume the worst and rotate it.

## Try it: what happens to a leaked key? {#sim-title}

<link rel="stylesheet" href="/assets/css/secrets-sim.css">
<section id="d3-sim" class="sim" aria-labelledby="sim-title" lang="en" data-back="if-a-secret-leaks-replace-first-clean-second">
<div class="sim-static">
<p><strong>Practice: find and fix a leaked key.</strong> The interactive version needs JavaScript; this is the same lesson as text. All data in this practice is fake. In the demo repository, a fake key was added in an older commit ("temp key for testing") and later removed from the latest files; it is still in the history, so treat it as exposed. The right order:</p>
<ol>
<li>Revoke or rotate the key at the provider that issued it.</li>
<li>Update the places that use it, and check the provider's log for use you did not expect (either order).</li>
<li>Only then clean the history, if the repository owners decide to. Cleaning the history does not reach copies that others already made, such as clones and forks, or cached views, so keep treating the old key as exposed; revoking is what fixes the problem.</li>
</ol>
<p>Also tell whoever is responsible for the system. A first habit: a pre-commit check. It is a start, not a full scanner, and it can be skipped.</p></div>
</section>
<script src="/assets/js/secrets-sim.js" defer></script>

## One small first habit: check before you commit

A pre-commit hook runs a check on your changes just before each commit and stops the commit if the check fails. The [pre-commit framework](https://pre-commit.com/) has a public collection of hooks, [pre-commit-hooks](https://github.com/pre-commit/pre-commit-hooks), and two of them are relevant here: `detect-aws-credentials` and `detect-private-key`. Descriptions below follow the hooks' documentation and code (accessed 27 December 2026, re-checked 29 December 2026). `detect-aws-credentials` checks for the AWS secrets that you have set up with the AWS command-line tool on your own machine, so it looks for *your* credentials turning up in the files you are committing; it is not a general detector for any AWS-looking key, and it will not notice a colleague's key or another provider's. On a machine with no AWS credentials set up, it either fails or, with an option, checks nothing. `detect-private-key` checks for private keys. Neither is a full secret scanner. A dedicated scanner is the next step if you handle many keys. This post names no specific scanner.

Hooks also have limits: they run only on the machine where they are installed, and the framework's own documentation describes ways to skip them, so they reduce slips but are not a guarantee. A check that runs on the shared side, for example in your build pipeline, does not depend on each person's machine. Some hosts can also block a push that contains a recognised secret before it reaches the repository; GitHub calls this [push protection](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection), it is often off until someone switches it on, it covers only the secret types it recognises, and it can be bypassed, so it is another layer, not a guarantee.

Two practical points. First, use the **current release** of the hooks, not an old version copied from an example: the latest release in the project's list was v6.0.0 (August 2025, accessed 27 December 2026, re-checked 29 December 2026), and newer ones may exist. Second, set it up by following the framework's own documentation.

Other habits that cost almost nothing:

- keep secrets in environment variables or a secrets manager, not in files that are committed;
- put local config files in the ignore list before you create them;
- give each key the least access it needs, so a leak reaches less;
- set short lifetimes or reminders to rotate keys that must stay long-lived.

## Sources and scope

- **Referenced public reference:** PayloadsAllTheThings by swisskyrepo, MIT licence, commit 22a2a5f, accessed 27 December 2026, re-checked 29 December 2026 ([upstream](https://github.com/swisskyrepo/PayloadsAllTheThings/tree/22a2a5f)). Its section on reducing the attack surface of leaked keys mentions the two pre-commit hooks above. The section is mentioned in that repository, not recommended here.
- Everything else comes from the pages linked above, read on 27 December 2026, re-checked 29 December 2026, except the two GitHub Docs pages on removing sensitive data and on push protection, read on 30 December 2026.
- The vendor figures do not say how many leaks are exploited.
- Each platform and provider has its own steps for revoking a key; follow their documentation.

## What to do this week

1. Search your own repositories for committed `.env` files and add them to the ignore list.
2. Consider adding a pre-commit check, following the framework's documentation. Treat it as a start, not as being covered: it can be skipped, it runs only on that one machine, and these two hooks are not a full scanner.
3. Rotate any key you have not changed in a long time, starting with those that can spend money or delete data.
4. Agree on who you tell, and how, when a key leaks. Do that before it happens.
