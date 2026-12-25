---
title: "tmux vs Zellij: Which One to Pick"
date: 2026-12-25 16:33:00 +07:00
tags: [dev-tools, terminal, linux]
description: "tmux 3.8a or Zellij 0.46.2? A comparison from official docs: config, discoverability, plugins, session recovery, remote access and who each one suits."
image: /tmux-vs-zellij/tmux-vs-zellij-og.png
image_alt: "Illustration: two terminal windows on a balance beam, one with a key-prefix card and one with a mode bar."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

tmux and Zellij solve the same problem: one terminal window that holds several programs and keeps them running when you disconnect. They differ in how you configure them, how you learn them, how they extend and how they recover after a restart. This comparison uses the official documentation and changelogs of both projects, read on 25 December 2026, with tmux at 3.8a and Zellij at v0.46.2. It contains no speed or memory numbers, because none came from a named source and no test was run for this post (more on that below).

<figure>
<img src="tmux-vs-zellij-hero.svg" alt="Illustration: two terminal windows on a balance beam, one with a key-prefix card and one with a mode bar." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: two terminal multiplexers on a level balance. A is tmux (key prefix), B is Zellij (modes). The bars are schematic and do not claim what either tool shows on screen. Original artwork, not a screenshot.</figcaption>
</figure>

## Key takeaways

- **Pick tmux** if you work on many servers where it is already installed, want the most documented option, and are fine adding third-party plugins.
- **Pick Zellij** if you want layouts as files, built-in session recovery, a web client and friendly defaults, and accept a younger tool.
- Both keep your session alive over a dropped SSH connection. Neither choice is wrong for that.
- Treat any "X is lighter or faster" claim with caution: the official docs of both give no such numbers.

For background on the wider field, including GNU Screen, see [Terminal Multiplexers Compared: tmux, Screen, Zellij](/terminal-multiplexers-compared/). For tmux commands, see the [tmux Cheat Sheet](/tmux-cheat-sheet/).

## The two tools in one paragraph each

**tmux** is the older and more widespread tool. Its latest release on GitHub is 3.8a (9 December 2026) under the ISC licence. Its FAQ explains that the default prefix key is Ctrl+b because the prototype of tmux was originally developed inside screen, which uses Ctrl+a.

**Zellij** is a newer tool under the MIT licence. Its latest release is v0.46.2 (23 December 2026). Its repository was created in September 2020, according to GitHub data collected for the earlier comparison post. Its documentation says it builds its own interface out of plugins.

## Configuration

**tmux** reads a plain text file. By default it loads a system file and then your own, `~/.tmux.conf` or `$XDG_CONFIG_HOME/tmux/tmux.conf`, and the `source-file` command loads another file later. The file is a list of tmux commands, as the FAQ example `set -g prefix C-a` shows. If you already know tmux's commands, the config is just those commands written down.

**Zellij** uses KDL, a document language, for configuration. Its quickstart says to dump the default with `zellij setup --dump-config > ~/.config/zellij/config.kdl`, and it watches the active config file for changes, so edits apply without a restart. There is also a built-in settings screen, reached with Ctrl+o then c. Saving there keeps comments and writes a `config.kdl.bak` backup. Layouts are KDL files as well.

Neither is harder to write once you know it. The practical difference is that Zellij has a settings screen and file watching, while tmux relies on you editing a file and reloading it.

## Learning the keys

**tmux** has one prefix (Ctrl+b), then a command key. Press the prefix and `?` to list all key bindings, `s` for a session chooser and `w` for a window chooser; `tmux list-keys` prints the table. Version 3.8 added a fast switcher for windows, bound by default to Tab. The default tmux interface does not draw a hint bar, as far as the pages read for this post show; that is an inference, not an official statement.

**Zellij** divides its keybindings into **modes**. Two built-in presets exist, `default` and `unlock-first`, and the modes include normal, locked, resize, pane, move, tab, scroll, search and session, plus one called `tmux`. The documentation lists the `tmux` mode but does not describe what it contains, so this post makes no claim about it.

A widely repeated claim says Zellij shows the available keys on screen. That is not stated in the official pages read for this post. If you try Zellij, check it yourself; do not rely on this or any other write-up for it.

## Plugins

**Zellij** has a plugin system built on WebAssembly (WASI). Its documentation says plugins can be written in many languages in principle, but also that Rust is currently the only language officially supported. Zellij builds its own interface from plugins.

**tmux** has no plugin system in the official wiki or FAQ pages read. The de facto plugin manager is TPM, from the separate `tmux-plugins` organisation on GitHub. It "installs and loads tmux plugins", needs tmux 1.9 or later, git and bash, and plugins are listed in your config with lines like `set -g @plugin '...'`. TPM is third-party. tmux itself has hooks in core (`set-hook`), and 3.8 added a monitor-style hook option.

In short: Zellij ships a plugin framework with a narrow officially supported language; tmux ships hooks and leaves the ecosystem to others.

## What survives a restart

<figure>
<img src="tmux-vs-zellij-restart.svg" alt="Illustration: a dropped connection is survived by both tools; after a restart one needs a plugin and one has it built in." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: what survives a dropped connection and a restart, per the official docs. A is tmux (plugin), B is Zellij (built in). Schematic.</figcaption>
</figure>

Both tools keep a session running when your SSH connection drops. The tmux manual says each session is persistent and survives accidental disconnection, such as an SSH timeout. That protects you from a bad connection, not from a reboot.

**Zellij** has session resurrection built in. By default it saves the layout and pane commands, and optionally the visible content and scrollback, with serialization every 60 seconds (`serialization_interval`). When a session is resurrected, saved commands wait behind a "Press ENTER to run" prompt, and `--force-run-commands` skips it. The saved layout is a readable KDL file in the cache folder.

**tmux** gets reboot recovery from third-party plugins. tmux-resurrect saves and restores the environment across restarts (prefix plus Ctrl+s to save, prefix plus Ctrl+r to restore) and restores only a conservative list of programs by default. tmux-continuum adds saving every 15 minutes and automatic restore, and depends on tmux-resurrect.

This is one of the clearer differences: recovery is built into Zellij and added by plugins in tmux.

## Remote and browser access

Over plain SSH both work the same: connect, then attach.

**Zellij** adds a web client. The documentation describes a built-in web server, turned off by default, with built-in authentication and session management. You start it with `zellij web`, the default address is `http://127.0.0.1:8082`, and login tokens are created with `zellij web --create-token` and shown once. Read-only tokens exist. HTTPS is required for anything other than the local address unless you override it with a setting named as dangerous. The docs note that there is no rate limiting and recommend a reverse proxy on untrusted networks. Zellij's changelog shows remote attach over HTTPS arriving in 0.44.0 (23 March 2026) and a web app and mobile interface in 0.45.0 (20 August 2026).

**tmux** has no web client in the official pages read; that is a statement about those pages, not a claim that it cannot be done. It has a control mode (`-C`) for programs that drive tmux.

If you expose any web client, treat it as a login page to a shell: restrict who can reach it and follow the project's own security notes.

## Recent changes worth knowing

tmux 3.7 introduced floating panes and 3.8 improved them, made `mouse` default to on, and added themes and better default colours. The development branch on GitHub (a future 3.9, not released) lists more, such as floating panes replacing popups; this post does not treat anything from it as shipped.

Zellij 0.46.0 (11 November 2026) added a terminal-window desktop client, an inbox for cross-session notifications, horizontal stacks, a right-click menu and configurable mouse bindings. 0.46.1 added `zellij events`, and 0.46.2 is a fix release.

## Speed and memory: what is and is not known

Many comparisons say one is lighter or faster. For this post, neither project's official docs give a memory or speed benchmark, and no named third-party measurement was found. The tmux FAQ mentions CPU use only to suggest turning off automatic window renaming, with no figures. Zellij's changelog lists performance and memory work with no figures. No test was run for this post, because neither tool was installed on the machine used.

If you care about the number, measure it on your own machine. A fair method: use a fresh VM or container, install both from official packages, start one session with four panes each running `sleep 3600`, wait 60 seconds, record the resident memory of the whole process tree with `ps -o rss,comm`, repeat five times and take the median. Zellij loads built-in interface plugins, so count every process, not just the main one.

## Usage and maturity

Install counts are lopsided. In the earlier comparison, Homebrew's analytics showed about 665,000 installs of tmux and about 74,000 of Zellij over 365 days, and only tmux has a Debian popularity-contest entry (figures read on 23 December 2026; these change). On GitHub, tmux had about 51,000 stars and Zellij about 36,800 on 25 December 2026. Stars show interest, not quality, and installs show reach, not satisfaction. They do tell you which one a stranger's server is likelier to have: tmux.

Installing Zellij is straightforward: `cargo install --locked zellij`, `cargo binstall zellij`, prebuilt binaries for Linux, macOS and Windows, or your system's package manager. The docs note that OS-repository packages are not directly affiliated with the Zellij maintainers.

## Which one to pick

This section is opinion based on the facts above.

| If you... | Lean towards |
|---|---|
| Log in to many servers you do not control | tmux (likelier to be installed) |
| Want recovery after a reboot with no plugin manager | Zellij |
| Want layouts as readable files | Zellij |
| Want the most books, answers and examples | tmux |
| Want to reach sessions from a browser | Zellij |
| Already know tmux and are happy | Stay with tmux |

You can also use both: tmux on remote machines, Zellij locally. Switching costs a few evenings of key learning, not data, since neither stores anything you cannot recreate from a config file.

## Sources

Read on 25 December 2026: the tmux manual page, FAQ and CHANGES file, and the tmux release list on GitHub; Zellij documentation pages on configuration, layouts, keybindings and modes, plugins, session resurrection, web client and installation, and the Zellij changelog; the READMEs of TPM, tmux-resurrect and tmux-continuum. Homebrew and Debian figures come from the earlier comparison post's research, read on 23 December 2026. Versions and star counts change often.
