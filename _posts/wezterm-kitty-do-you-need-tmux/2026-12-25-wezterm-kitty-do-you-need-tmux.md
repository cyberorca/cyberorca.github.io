---
title: "WezTerm and kitty: Do You Still Need tmux?"
date: 2026-12-25 16:36:00 +07:00
tags: [dev-tools, terminal, linux]
description: "WezTerm and kitty have tabs, splits and sessions built in. Checked against their own docs: what that covers and when tmux or Zellij is still the better pick."
image: /wezterm-kitty-do-you-need-tmux/wezterm-kitty-do-you-need-tmux-og.png
image_alt: "Illustration: a terminal with built-in tabs and splits on one side, and a server with a detached session on the other."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

WezTerm and kitty are terminal emulators with tabs, split panes and saved layouts built in, so it is fair to ask whether a separate multiplexer such as tmux is still needed. The short answer from their own documentation: for one machine and one terminal app, often not; for sessions that must survive a closed window or a dropped connection and be reachable from any terminal, usually yes. This post checks that against each project's official documentation and source files, read on 25 December 2026, and separates what is released from what is still in development.

<figure>
<img src="wezterm-kitty-do-you-need-tmux-hero.svg" alt="Illustration: a terminal with built-in tabs and splits on one side, and a server with a detached session on the other." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: tabs and splits inside the terminal, and a session kept alive on a server. Original artwork, not a screenshot of any tool.</figcaption>
</figure>

## Key takeaways

- **One machine, one terminal app:** WezTerm and kitty cover tabs, splits and layouts without tmux.
- **Sessions that outlive the window or the connection:** WezTerm can do it with a multiplexer daemon (a "domain"). kitty's equivalent is not released yet.
- **Many servers, many clients:** tmux or Zellij still work from any terminal, because they run on the server.
- Both docs themselves point out limits, so this is not a verdict that one approach is right.

## What a multiplexer does, in one minute

A terminal multiplexer splits one terminal into several panes and windows, and keeps them running on the machine even if your screen goes away. If that is new, [Terminal Multiplexers Compared: tmux, Screen, Zellij](/terminal-multiplexers-compared/) covers the idea, and the [tmux Cheat Sheet](/tmux-cheat-sheet/) lists the commands. The key point for this post is the two jobs a multiplexer does: **layout** (tabs and panes) and **persistence** (programs outlive the window). Terminal emulators with built-in features can cover the first job easily. The second is where they differ.

## The two terminals in brief

| | WezTerm | kitty |
|---|---|---|
| Latest tagged release | `20240203-110809-5046fc22` (3 February 2024) | v0.51.1 (23 November 2026) |
| Repository activity | still active (last push 23 December 2026) | active (last push 25 December 2026) |
| Licence | MIT | GPL-3.0 |
| Platforms (docs) | Linux, macOS, Windows 10, FreeBSD, NetBSD | pre-built binaries for macOS and Linux |

WezTerm has had no tagged release since February 2024 although the repository is active. Why that is, and what the stable-versus-nightly policy is, was not established, so this post draws no conclusion. Versions change; check before you install.

## WezTerm: built-in multiplexing

WezTerm's documentation says that, out of the box, you can multiplex local tabs and windows, which persist until they are closed. With some extra configuration, it says, you can enable local multiplexing with features similar to those in tmux or screen. The page also carries a note that multiplexing is still a young feature that is evolving rapidly.

The central idea is the **domain**: a distinct set of windows and tabs. WezTerm starts with a default local domain and can be configured to start or connect to others. Once connected to a domain, WezTerm attaches its windows and tabs to its own native interface, which the docs say gives a more natural experience with the mouse, clipboard and scrollback.

Three kinds of domain exist:

- **Unix domain:** a daemon on the same machine, reached over a unix socket. The docs show it started with `wezterm-mux-server --daemonize`.
- **SSH domain:** a connection to a remote WezTerm multiplexer over SSH. `wezterm connect my.server` tries to start the multiplexer daemon on the remote host and connect to it over a unix socket. A compatible WezTerm version must be installed on the remote host. Since a release in April 2023, SSH domains can be filled in from `~/.ssh/config`.
- **TLS domain:** the docs say WezTerm automatically reconnects with the certificate it obtained during bootstrapping if the connection was interrupted, and resumes the remote session.

What this means in practice: with a unix, SSH or TLS domain, a daemon owns the panes, so they do not depend on the GUI window. That is the persistence job. The documentation does not describe it in tmux's "detach and attach" words, so this post does not either.

## kitty: tabs, layouts and sessions

kitty arranges its windows with layouts: it lists Fat, Grid, Horizontal, Splits, Stack, Tall and Vertical. Its **sessions** feature is described in the docs as a simple text file where you define kitty windows, tabs, the programs to run in them and how to lay them out. You can switch with `goto_session`, so moving from one project to another takes a couple of keystrokes.

kitty can also restore a session after logout, as an opt-in setting (`restore_session_after_logout yes`). The docs state the limit: programs running in windows other than the shell are not started again, since they could have been run for their effects. So kitty brings back your layout and shells, not your running jobs.

## kitty and persistence: released versus planned

The kitty project argues against using multiplexers where possible. That is the author's opinion in the docs, not a neutral measurement, and the released-version FAQ was not read word for word for this post.

The development branch tells a different story. On GitHub's `master`, the FAQ says you do not need a multiplexer and should use **domains** instead, and a new page describes a background daemon that keeps programs running if you quit kitty or lose your SSH connection. But the same page is marked as added in version 1.0.0, and the changelog lists it under "1.0.0 [future]". **That feature is not in kitty 0.51.1.** As of 25 December 2026 it is in development, not released. If you read this later, check the kitty release notes first.

Even the planned design still has an author's opinion in it: the docs describe a multiplexer as a terminal running inside your terminal, and say anything it does not understand is lost or broken. The FAQ itself notes that you might still want a multiplexer, for example because you also need to connect from other terminals.

## What still needs tmux or Zellij

This section is partly inference, labelled where it is.

**Reaching the same session from any terminal.** WezTerm domains need a WezTerm client on your side, and the remote end must run a compatible WezTerm. kitty's own FAQ concedes the multiplexer case when you need to connect from other terminals. Inference: if you connect from a phone, a stock terminal or a borrowed machine, only a server-side multiplexer works everywhere. tmux's manual says sessions survive accidental disconnection, such as an SSH timeout.

**Servers you do not control.** WezTerm's SSH multiplexing requires WezTerm to be installed on the remote host. kitty's remote daemon needs to run remotely too; the remote setup details were not read, so they are left unverified here. A server with only tmux installed is a common situation, and it is the reason tmux's reach matters (see [tmux vs Zellij](/tmux-vs-zellij/)).

**Surviving a reboot.** kitty restores layouts and shells, not other programs. tmux itself does not restore after a reboot either; that needs a third-party plugin such as tmux-resurrect.

**Scripting from outside.** tmux has a control mode (`-C`) intended for programs that drive tmux.

<figure>
<img src="wezterm-kitty-do-you-need-tmux-checklist.svg" alt="Illustration: three cards: built-in layout, a daemon for persistence, a server-side tool." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: which job a multiplexer does, and what covers it. Schematic.</figcaption>
</figure>

## Which to choose

This is an opinion drawn from the facts above.

| Your situation | Likely fit |
|---|---|
| One laptop, one terminal app, you want tabs, splits and layouts | WezTerm or kitty alone |
| One machine, but long jobs that must survive closing the window | WezTerm with a unix domain, or tmux/Zellij |
| Many servers over SSH, different clients | tmux or Zellij on the server |
| Servers where you cannot install your terminal's daemon | tmux (or Zellij if installed) |
| You want kitty with remote persistence | wait for kitty 1.0, or use a multiplexer |

You can also combine them: a good terminal for layout on your own machine, and tmux on the servers you log in to. Neither WezTerm nor kitty claims, in the pages read, to replace tmux entirely: WezTerm describes its features as similar to those in tmux or screen, and kitty's persistence feature is not yet released.

No performance or latency numbers are given here, because none came from a named source.

## Sources

Read on 25 December 2026: WezTerm's multiplexing documentation, licence file and repository data on GitHub; kitty's documentation source files (sessions, kittens and the FAQ), its changelog and repository data on GitHub, and the rendered kitty FAQ summary; the tmux manual page. Release dates, star counts and unreleased features change often, and kitty's persistent-domains feature is on the development branch only.
