---
title: "tmux Cheat Sheet: the Commands You Actually Use"
date: 2026-12-24 14:54:00 +07:00
tags: [dev-tools, terminal, linux]
description: "A tmux 3.8a cheat sheet checked against the official manual: sessions, windows, panes, copy mode, key bindings and the config lines worth setting."
image: /tmux-cheat-sheet/tmux-cheat-sheet-og.png
image_alt: "Illustration: a terminal split into four panes, with a Ctrl+b key cap above it and a list of command rows beside it."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

tmux is a terminal multiplexer: one terminal window holds several programs, and they keep running when you disconnect. This page is the short list of commands that cover daily use, grouped by task. Every key and default below was checked against the tmux 3.8a manual and source, read on 23 December 2026. If you are still choosing a tool, start with [Terminal Multiplexers Compared: tmux, Screen, Zellij](/terminal-multiplexers-compared/).

<figure>
<img src="tmux-cheat-sheet-hero.svg" alt="Illustration: a terminal split into four panes, with a Ctrl+b key cap above it and a list of command rows beside it." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: a terminal split into four panes, the Ctrl+b prefix key and a few example commands. Original artwork for this post, not a tmux screenshot.</figcaption>
</figure>

## Key takeaways

- Almost every key starts with the **prefix**, `C-b` by default: press Ctrl and b together, release, then press the command key.
- Three ideas cover everything: a **session** holds **windows**, and a window holds **panes**.
- Detach with `C-b d`, reattach with `tmux attach`. That pair is the reason most people use tmux.
- Your version matters. This sheet is for 3.8a, and a few defaults changed in recent releases (see the last section).

## How to read the keys

`C-b d` means: hold Ctrl and press b, let go, then press d. `M-` means the Meta modifier, usually Alt. Keys with a quote or a symbol, such as `C-b "`, are typed exactly as shown. Anything in the "Command" column can also be run from a normal shell as `tmux <command>`, or from tmux itself by pressing `C-b :` and typing it.

The default bindings in this sheet come from the manual's "Default key bindings" list. To see what your own install has, run `tmux list-keys` or press `C-b ?`.

## The prefix

| Task | Key | Command or option |
|---|---|---|
| Default prefix | `C-b` | option `prefix` |
| Send the prefix through to a program inside (for example a second tmux over SSH) | `C-b C-b` | `send-prefix` |
| Change the prefix to `C-a` | n/a | `set -g prefix C-a`, then `unbind C-b`, then `bind C-a send-prefix` |

The three lines in the last row are the example from the tmux wiki. Put them in your config file (see below).

## Sessions

| Task | Key | Command |
|---|---|---|
| Start a named session | n/a | `tmux new -s work` |
| Start one without attaching | n/a | `tmux new -s work -d` |
| Attach to a session | n/a | `tmux attach -t work` |
| Detach (leave it running) | `C-b d` | `detach-client` |
| List sessions | n/a | `tmux ls` |
| Rename the current session | `C-b $` | `rename-session` |
| Choose a session from a list | `C-b s` | `switch-client` |
| Previous / next session | `C-b (` / `C-b )` | `switch-client -p` / `-n` |
| Last session | `C-b L` | `switch-client -l` |
| Kill a session | no default key | `tmux kill-session -t work` |

The session name `work` is just an example. Without `-d`, `new` attaches your terminal to the new session straight away.

## Windows

| Task | Key | Command |
|---|---|---|
| New window | `C-b c` | `new-window` |
| Next / previous window | `C-b n` / `C-b p` | `next-window` / `previous-window` |
| Go to window 0 to 9 | `C-b 0` to `C-b 9` | `select-window` |
| Choose from a list | `C-b w` | n/a |
| Last window you used | `C-b l` | `last-window` |
| Rename the window | `C-b ,` | `rename-window` |
| Close the window | `C-b &` | `kill-window` |
| Jump to the next window with a bell or activity | `C-b M-n` (`M-p` for previous) | n/a |

Windows are numbered from 0 by default (option `base-index`). Many people prefer to start at 1 to match the keyboard row: `set -g base-index 1`.

## Panes

| Task | Key | Command |
|---|---|---|
| Split: top and bottom | `C-b "` | `split-window -v` |
| Split: left and right | `C-b %` | `split-window -h` |
| Move to the pane above, below, left or right | `C-b` + arrow key | `select-pane` |
| Next pane / previously active pane | `C-b o` / `C-b ;` | `select-pane` |
| Zoom the pane to full window, and back | `C-b z` | `resize-pane -Z` |
| Close the pane | `C-b x` | `kill-pane` |
| Resize by one cell | `C-b C-Up`, `C-Down`, `C-Left`, `C-Right` | `resize-pane -U/-D/-L/-R` |
| Resize by five cells | `C-b M-Up`, `M-Down`, `M-Left`, `M-Right` | `resize-pane` |
| Swap with the previous / next pane | `C-b {` / `C-b }` | `swap-pane` |
| Rotate the panes | `C-b C-o` (forward), `C-b M-o` (back) | `rotate-window` |
| Move the pane into its own window | `C-b !` | `break-pane` |
| Show pane numbers briefly | `C-b q` | `display-panes` |
| Next preset layout | `C-b Space` | `select-layout` |

The manual describes the two split keys by the result, so this sheet does too: `"` gives a top and bottom pair, `%` gives a left and right pair. The command flags are named the other way round (`-h` is a horizontal split, `-v` a vertical one), which is a common source of confusion. If you give neither flag, `split-window` uses `-v`.

Layouts also have direct keys: `C-b M-1` to `C-b M-7` pick even-horizontal, even-vertical, main-horizontal, main-horizontal-mirrored, main-vertical, main-vertical-mirrored and tiled.

**Floating panes.** tmux added floating panes in 3.7, and 3.8a's manual lists `C-b *` to create one (`new-pane`) and `C-b g` for moving them. Older versions do not have them.

## Copy mode: scroll, search and copy

Copy mode is how you scroll back through output and copy text without the mouse.

- Enter it with `C-b [`. `C-b Page Up` enters it and scrolls up one page.
- Paste the most recently copied text with `C-b ]`. `C-b #` lists the buffers and `C-b =` lets you choose one.
- Which keys work inside depends on the `mode-keys` option. The default is emacs-style, unless your `VISUAL` or `EDITOR` environment variable contains `vi`, in which case it is vi-style. To force vi: `set -g mode-keys vi`.

| Action | vi keys | emacs keys |
|---|---|---|
| Start a selection | `Space` | `C-Space` |
| Copy the selection and leave | `Enter` | `M-w` |
| Clear the selection | `Escape` | `C-g` |
| Leave copy mode | `q` | `Escape` |
| Move the cursor | `h` `j` `k` `l` | arrow keys |
| Page up / down | `C-b` / `C-f` | `PageUp` / `PageDown` |
| Scroll one line up / down | `C-y` / `C-e` | `C-Up` / `C-Down` |
| Top / bottom of the history | `g` / `G` | `M-<` / `M->` |
| Search forward / backward | `/` / `?` | `C-s` / `C-r` |
| Repeat the search / reverse it | `n` / `N` | `n` / `N` |
| Go to a line | `:` | `g` |

Copy mode has its own key tables, `copy-mode-vi` and `copy-mode`. See the exact bindings on your install with `tmux list-keys -T copy-mode-vi` (or `-T copy-mode`).

## Key tables and your own bindings

tmux keeps keys in **key tables**. Keys you press after the prefix live in the `prefix` table; keys you press without a prefix live in the `root` table.

| Task | Command |
|---|---|
| Bind a key after the prefix | `bind-key key command` (alias `bind`) |
| Bind a key with no prefix | `bind-key -n key command` (`-n` is short for `-T root`) |
| Let a key repeat without pressing the prefix again | `bind-key -r key command` (window of `repeat-time`, default 500 ms) |
| Remove a binding | `unbind-key key` (alias `unbind`) |
| Show all bindings | `tmux list-keys`, or `C-b ?` |
| Show every command and its syntax | `tmux list-commands` |
| Run any command from inside tmux | `C-b :` |

## Config basics

tmux reads its config once, when the server starts. It looks for a system file first, then your own file in one of these places, in this order as the manual lists them:

1. `~/.tmux.conf`
2. `$XDG_CONFIG_HOME/tmux/tmux.conf` (needs 3.2 or later)
3. `~/.config/tmux/tmux.conf` (needs 3.1 or later)

The manual does not say which one wins if more than one exists, so keep a single file. To apply changes to a running server, run `tmux source-file ~/.tmux.conf`, or press `C-b :` and type `source ~/.tmux.conf`. As an example (not taken from the manual), you can bind that to a key with `bind r source-file ~/.tmux.conf`.

A small starting config, with the 3.8a defaults noted so you know what you are changing:

```
# ~/.tmux.conf
set -g prefix C-a            # default is C-b
unbind C-b
bind C-a send-prefix
set -g base-index 1          # default 0
set -g history-limit 10000   # default 2000 lines
set -g mode-keys vi          # default emacs, unless EDITOR or VISUAL contains vi
set -g escape-time 10        # default 10 ms since 3.5
bind r source-file ~/.tmux.conf
```

Notes on those defaults:

- **`mouse`**: on by default from 3.8 ("The mouse option now defaults to on", per the release notes). tmux's own build file turns it on, but a package built with other flags may differ. Older versions default to off, so `set -g mouse on` is still worth keeping if you share a config across machines.
- **`history-limit`**: 2000 lines by default. Since 3.7, changing it also applies to existing panes.
- **`escape-time`**: how long tmux waits after an Escape key press. The default was reduced to 10 ms in 3.5. Over a slow SSH link a larger value can help, according to the tmux FAQ.
- **`default-terminal`**: inside tmux, `TERM` must be `screen`, `tmux` or similar such as `tmux-256color`, according to the tmux FAQ. The built-in default depends on how your copy was built, so check it rather than assuming.

## What happens when you disconnect

The manual says a session survives "accidental disconnection (such as ssh(1) connection timeout) or intentional detaching" and can be reattached with `tmux attach`. The tmux wiki puts it this way: detaching leaves "the tmux session and any programs inside it running in the background." The session ends when its last shell exits: if there are no sessions, windows or panes left, the server exits.

## Differences between versions

If a binding from an old tutorial does nothing, check the version with `tmux -V`. These changes come from the release notes (the CHANGES file):

| Version | Change |
|---|---|
| 1.9 | `default-path` removed; use `-c` on `new-window` and `split-window` |
| 2.1 | Mouse support rewritten: the old `mouse-resize-pane`, `mouse-select-pane`, `mouse-select-window` and `mode-mouse` options are gone, replaced by one `mouse` option |
| 3.1 | `~/.config/tmux/tmux.conf` is read |
| 3.2 | `$XDG_CONFIG_HOME/tmux/tmux.conf` is read |
| 3.3 | The default `TERM` is chosen when tmux is built |
| 3.5 | `escape-time` default lowered to 10 ms |
| 3.7 | Floating panes added |
| 3.8 | `mouse` defaults to on; copy mode no longer exits at the bottom while a selection is in progress |

The 3.8a release (9 December 2026) is a bug-fix release. The development branch on GitHub already shows a 3.9 section; this sheet does not cover it.

## Sources

Read on 23 December 2026, all at the tmux 3.8a tag unless noted: the `tmux.1` manual page, the `CHANGES` file, and the source files `options-table.c` and `Makefile.am`, from [github.com/tmux/tmux](https://github.com/tmux/tmux); and the tmux wiki pages Getting-Started and FAQ at [github.com/tmux/tmux/wiki](https://github.com/tmux/tmux/wiki). tmux itself was not run for this sheet, so every entry comes from those documents, not from a test. Your distribution's build can differ.
