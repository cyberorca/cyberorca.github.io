---
title: "PHP vs Rust for Heavy Queue Jobs: What I Measured"
date: 2026-12-26 20:16:00 +07:00
tags: [web-dev, php, rust]
description: "A local benchmark of plain PHP, optimized PHP and Rust on three job types: where Rust wins, where it does not, and a checklist. One laptop, not production."
image: /php-vs-rust-for-heavy-jobs/php-vs-rust-for-heavy-jobs-og.png
image_alt: "Illustration: two conveyor lanes labelled PHP and Rust carrying the same job box, with a stopwatch between them."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Numbers are from one local run on 26 December 2026.

Every few months someone asks whether heavy background jobs should move from PHP to Rust. This post does not answer that with "yes" or "no". It shows what happened when I ran the same three small jobs in plain PHP, in optimized PHP and in Rust, on one laptop, and it says which results I trust and which I do not. **It does not tell you to rewrite your queue in Rust.** For most queues the numbers below say you should measure first.

This compares two **languages**, not two frameworks. Laravel appears only as context: how a worker behaves is covered in [Laravel Queues in Production](/laravel-queues-in-production/), and its own overhead is measured separately near the end.

<figure>
<img src="php-vs-rust-for-heavy-jobs-hero.svg" alt="Illustration: two conveyor lanes labelled PHP and Rust carrying the same job box, with a stopwatch between them." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>The same job in two languages: speed changes only where the code does the work.</figcaption>
</figure>

## Key takeaways

- When the job is a hot loop written in plain PHP, Rust was about **18 times faster** in my run (8 MiB checksum loop, whole process).
- When PHP already calls built-in C code for the work, the gap closed: in a warm worker the built-in `fnv1a32` hash took 19.7 ms and the Rust program 21.3 ms.
- When the job waits (a 200 ms sleep standing in for I/O), a warm PHP worker took 203 ms and the Rust program 211 ms. The language did not change the wait.
- SHA-256 over a 64 MiB file was faster in Rust, roughly 1.6 to 1.9 times depending on how you measure. I do not know why, and I say so below.
- Streaming a big file in PHP cut peak memory from 86 MB to 22 MB without changing the time.
- All of this is one Apple M1 laptop with 30 runs per case. It is a sketch, not a verdict.

## What I tested, and how

Three jobs, each as a plain CLI script with no framework:

| Job | What it does | What it stands for |
|---|---|---|
| `hash` | SHA-256 of a 64 MiB file | CPU work where both languages call native code |
| `fnv` | FNV-1a 32-bit checksum over an 8 MiB file | A hot loop; in plain PHP it is a `for` loop |
| `wait` | Sleep for 200 ms | Time spent waiting on a network or database |

And three **rows** per job:

1. **Plain PHP.** The obvious code: `file_get_contents()` plus `hash()`, or a `for` loop with `ord()`.
2. **Optimized PHP.** Only ordinary, realistic changes: `hash_file()` or chunked `hash_update()` to stream the file, PHP's built-in `fnv1a32` hash, and opcache with the tracing JIT switched on for the CLI (`opcache.enable_cli=1`, `opcache.jit=tracing`).
3. **Rust.** One small command-line program, built with `--release`, using the `sha2` crate for SHA-256. For every job, all rows had to print the same output. The harness stops if one differs.

The machine: Apple M1, 8 cores, 8 GB RAM, macOS 14.1.2, PHP 8.5.10 CLI, Rust 1.88.0. It is a laptop with other apps open, so expect noise. Each case ran 30 times; I report the median and the 95th percentile (p95). I measured two views:

- **Process:** the whole process, start-up included, as a cron job or a one-process-per-job setup would see it.
- **Warm worker:** the job inside a PHP process that is already running, which is what a long-lived queue worker sees. For Rust, PHP started the program with `proc_open`.

## Result 1: a hot loop in plain PHP

This is where Rust wins big. The FNV checksum over 8 MiB, whole process, median:

| Row | Median (p95) | Compared with plain PHP |
|---|---|---|
| Plain PHP, `for` loop | 426 ms (517) | 1x |
| Optimized PHP, opcache + tracing JIT | 157 ms (189) | 2.7x faster |
| Optimized PHP, built-in `fnv1a32` | 93 ms (122) | 4.6x faster |
| Rust | 23 ms (27) | 18x faster |

Three things stand out.

**Rust is about 18 times faster than the plain PHP loop.** It is also about 7 times faster than the same loop with the JIT on. That is the case people have in mind when they say "Rust is fast", and here it holds.

**The JIT helps a CPU loop a lot.** 2.7 times here. This matches what the [PHP JIT RFC](https://wiki.php.net/rfc/jit) says: little gain for typical web code, and gains for CPU-bound loops. I did not measure the JIT on a web request, so I make no claim about that.

**Optimizing PHP can mean "stop writing the loop".** The built-in `fnv1a32` hash runs in C inside PHP. In the whole-process view it is still 4 times slower than Rust, but that view includes about 74 ms of PHP start-up (see below). Look at the warm worker instead:

| Row (warm worker, 8 MiB FNV) | Median (p95) |
|---|---|
| Plain PHP, `for` loop | 354 ms (366) |
| Built-in `fnv1a32` | 19.7 ms (21.2) |
| Rust via `proc_open` | 21.3 ms (23.6) |

Inside a running worker the built-in hash matched Rust, which here included the cost of starting the Rust program. So the right comparison for this job is not "PHP vs Rust". It is "PHP code you wrote vs code that already runs as C".

## Result 2: work PHP already does in C

SHA-256 of a 64 MiB file, whole process, median:

| Row | Median (p95) | Peak memory |
|---|---|---|
| Plain PHP, `file_get_contents()` + `hash()` | 639 ms (801) | 85.7 MB |
| Optimized PHP, `hash_file()` | 663 ms (777) | 21.9 MB |
| Optimized PHP, chunked `hash_update()` | 649 ms (771) | 23.0 MB |
| Rust | 344 ms (414) | 65.4 MB |

Here Rust was faster, about 1.9 times in the process view, and about 1.6 to 1.7 times in the warm-worker view (PHP 556 to 576 ms, Rust 346 ms). PHP's optimized rows were not faster than plain PHP in time. They did not need to be, because the hashing is already native.

**Why Rust was faster here, I did not verify.** One guess is that the Rust `sha2` crate picks processor SHA instructions at run time while my PHP build may not. That is a guess; I did not check either build. Also note this compares two implementations of SHA-256, not only two languages.

**Memory is where optimized PHP changed the picture.** Streaming the file with `hash_file()` or in chunks cut peak memory from about 86 MB to about 22 MB. The Rust program here read the whole file and used 65 MB; a streaming Rust version would also be small, but I did not build one. So the memory win belongs to streaming, not to a language.

## Result 3: waiting on I/O

A 200 ms sleep stands in for waiting on a network call, an API or a database.

| View | PHP | Rust |
|---|---|---|
| Warm worker, median | 203 ms | 211 ms (via `proc_open`) |
| Whole process, median | 303 ms | 217 ms |

In a warm worker there is no gain, because the time is spent waiting. The whole-process gap of about 86 ms is start-up, not the job: a no-op PHP process took about 74 ms to start in a separate check, and a no-op Rust binary about 4.5 ms. (A second check on the same day gave a PHP start-up of 98 ms, so treat these start-up figures as machine noise, and compare only inside one table.)

If your jobs mostly wait, only the compute part can get faster. Rust cannot shorten a remote server's response time.

<figure>
<img src="php-vs-rust-for-heavy-jobs-bars.svg" alt="Bar chart of median job times for plain PHP, optimized PHP and Rust on three jobs, with a warm-worker panel." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Median time per job on one Apple M1 laptop (30 runs). Rust leads on the FNV loop and on SHA-256; in a warm worker the built-in PHP hash matches it. Indicative, not a production result.</figcaption>
</figure>

## What calling Rust from a PHP job costs

The cheapest way to try this is to run a Rust command-line program from the job. Starting it from PHP with `proc_open` cost 2.5 ms (median, 30 runs; p95 5.2 ms). Against a job of 20 ms or more that is small, and at 350 ms it disappears into noise. For very short jobs, the spawn and the extra thing to operate can cost more than they save.

There are other routes, which I did not measure:

- **A separate Rust worker or service** that reads its own queue. Clean, but you now run and monitor two systems.
- **PHP FFI.** The PHP manual describes it as dangerous and says accessing FFI data is roughly twice as slow as native PHP arrays, so it is not a speed feature by itself. Check the [FFI page](https://www.php.net/manual/en/book.ffi.php) before you consider it.
- **A PHP extension written in Rust**, for example [ext-php-rs](https://github.com/extphprs/ext-php-rs). Fastest call path, but you build and install it for each PHP version and host.

On the queue side, a Rust library such as [apalis](https://github.com/apalis-dev/apalis) lists retries, timeouts and several backends in its docs. I read its documentation but did not run it, and I did not check other Rust queue crates. A Laravel queue gives you a failed-jobs table, retry commands and backoff settings out of the box; with Rust you assemble more of that yourself and own more of the operations.

## The framework is a separate cost

I measured Laravel's overhead on its own, so it does not leak into the language numbers. Laravel 13.49.0, `database` queue driver on SQLite, same laptop:

| Case | Median (p95) |
|---|---|
| `php -r ''` (empty PHP process) | 98 ms (179) |
| `artisan --version` (framework boot only) | 219 ms (385) |
| Queue, one process per job (boot + one empty job) | 221 ms (567) |
| Queue, warm worker, empty job (gap between job starts, 300 jobs) | 1.7 ms (8.3) |
| Queue, warm worker, 8 MiB FNV job (gap between job starts) | 21.5 ms (32.3) |
| The same FNV job's work only | 19.2 ms (29.5) |

Booting Laravel cost about 120 ms per process (219 minus 98). A queue worker boots once and stays up, so in a warm worker the framework added about 2 ms per job in this setup. The trivial job cost about 21.5 ms between job starts, of which 19.2 ms was the work. These are for one trivial setup with the SQLite driver; Redis or another driver would differ, and I did not measure them. I also did not measure Laravel Octane, so I make no speed claim about it.

The practical reading: if you run one process per job, the 120 ms boot matters more than the language. If you run warm workers, it mostly does not.

## When might a job be worth moving to Rust?

This is my judgment, not a result of the benchmark. Start from measuring, and move on only if most answers are "yes":

1. **Have you timed the wait and the compute separately?** If most of the time is waiting, stop. Rust will not help.
2. **Is the compute done by PHP code you wrote** (loops, parsing, manual byte handling), rather than by a built-in or an extension such as GD, Imagick or sodium? In my run the built-in route removed most of the gap. Try that first.
3. **Did you try the cheap PHP fixes?** Streaming for memory, built-in functions for CPU, and the JIT for loops (measure it; it is off by default for the CLI unless you set it).
4. **Is the job big enough?** A job of 20 ms or less will not pay back an extra process and an extra language. Jobs of hundreds of milliseconds or more at high volume have more to gain.
5. **Does the job run often enough, or on enough machines, that the saving shows up** in cost or latency you care about?
6. **Can your team build, deploy, monitor and debug a Rust program** next to a PHP app? That is a real ongoing cost, and no benchmark here covers it.
7. **Can you start small?** One command-line program called with `proc_open` for one job is easy to try and easy to remove.

If you cannot answer 1 and 2 with data from your own jobs, my numbers will not tell you what to do.

## What this does not show

- **One laptop.** An Apple M1 with 8 GB RAM and other apps open. Not a server, no CPU pinning. p95 values are noisy; treat ratios as indicative.
- **Three tiny jobs.** No image resizing (GD or Imagick against a Rust image crate), no JSON parsing, no database work.
- **Implementations, not pure languages.** The SHA-256 gap compares PHP's bundled hash against a Rust crate.
- **JIT at process level only,** because it needs the ini setting at start-up.
- **Not production.** No real queue traffic, no failure handling, no long-running memory growth over days.
- **Not measured:** Laravel Octane, Redis as the queue driver, and queue libraries in Rust other than a documentation read of one.

If your numbers differ on your own jobs, believe yours.
