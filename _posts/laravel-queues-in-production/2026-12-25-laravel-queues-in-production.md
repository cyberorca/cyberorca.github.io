---
title: "Laravel Queues in Production: Workers, Retries, Failed Jobs"
date: 2026-12-25 16:44:00 +07:00
tags: [web-dev, laravel, php]
description: "Laravel 13 queue workers, retries, backoff, timeouts and failed jobs, with job code run on 13.49.0 and a clear label on what was not tested, like Supervisor."
image: /laravel-queues-in-production/laravel-queues-in-production-og.png
image_alt: "Illustration: a queue of job blocks feeding a worker, with a retry arrow, a failed-jobs bin and a restart switch."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

A Laravel queue moves slow work, such as sending an email or resizing an image, out of the web request and into a background **worker**. In production the questions change from "how do I dispatch a job" to "what happens when it fails, how often does it retry, and who restarts the worker". This post answers those for **Laravel 13.x** (framework v13.49.0 at the time of writing). The job code and the commands marked TESTED were run on a fresh Laravel 13.49.0 app on 25 December 2026. Anything marked DOCS comes from the 13.x documentation and was not run. The post says which is which.

<figure>
<img src="laravel-queues-in-production-hero.svg" alt="Illustration: a queue of job blocks feeding a worker, with a retry arrow, a failed-jobs bin and a restart switch." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: jobs in a queue, a worker, retries, a failed-jobs bin and a restart switch. Original artwork for this post.</figcaption>
</figure>

## Key takeaways

- A worker is a long-running process: `php artisan queue:work`. It runs until you stop it, so use a process monitor to keep it alive.
- By default Laravel tries a job **once**. Set the attempts and the wait between them on the job.
- A job that exceeds its timeout stops the **worker process**, not only the job. A monitor must restart it.
- `queue:work --stop-when-empty` can exit while a failed job is still waiting out its backoff.
- Failed jobs go to the `failed_jobs` table. List, retry and delete them with Artisan commands.

## Version note: attributes, not properties

The 13.x documentation sets retry behaviour with PHP attributes such as `#[Tries(3)]`, `#[Backoff([1, 2])]` and `#[Timeout(2)]`, from the `Illuminate\Queue\Attributes` namespace. The 12.x documentation uses class properties such as `public $tries = 5;`. Whether the old properties still work on 13.x was not tested, so this post only shows the attribute form. If you are on an older version, check the docs for that version.

A fresh 13.x app defaults to `QUEUE_CONNECTION=database`, and the skeleton already includes the migration that creates the jobs tables. The docs say a migration for `failed_jobs` is typically already present too; if not, `php artisan make:queue-failed-table` creates it (DOCS).

## The worker

```bash
php artisan queue:work
```

The docs say the worker keeps running until you stop it or close the terminal (TESTED: it starts and processes jobs). Add `-v` to print job IDs, the connection and the queue names. Useful options from the docs:

| Option | What it does | Status |
|---|---|---|
| `--stop-when-empty` | process all jobs, then exit gracefully | TESTED (caveat below) |
| `--max-time=3600` | run for N seconds, then exit | TESTED |
| `--sleep=3` | seconds to wait when no jobs are available | TESTED |
| `--max-jobs=1000` | process N jobs, then exit (releases memory) | DOCS |
| `--memory=60%` | exit at a memory limit; default 128 MB | DOCS |
| `--tries=3` | default attempts for jobs without their own setting | DOCS |
| `--backoff=3` | seconds before retrying after an exception | DOCS |
| `--timeout=60` | seconds a job may run; default 60 | DOCS |
| `--queue=high,low` | process `high` fully before `low` | DOCS |
| `--once` | process one job | DOCS |

`queue:listen` reloads code on every job and, per the docs, is significantly less efficient than `queue:work`. Use `queue:work` in production.

## Retries and backoff

<figure>
<img src="laravel-queues-in-production-lifecycle.svg" alt="Illustration: one job through three attempts with waits between them, ending in a failed-jobs table with a retry arrow." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the life of a job that keeps failing, with three attempts. Schematic.</figcaption>
</figure>

By default Laravel attempts a job only once, according to the docs. To retry, put the settings on the job:

```php
<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Attributes\Backoff;
use Illuminate\Queue\Attributes\Tries;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

#[Tries(3)]
#[Backoff([1, 2])]
class AlwaysFails implements ShouldQueue
{
    use Queueable;

    public function handle(): void
    {
        Log::info('AlwaysFails attempt '.$this->attempts());
        throw new RuntimeException('boom');
    }

    public function failed(?Throwable $exception): void
    {
        Log::error('AlwaysFails gave up: '.$exception?->getMessage());
    }
}
```

This job is built to fail, so you can watch the machinery. `#[Tries(3)]` allows three attempts. `#[Backoff([1, 2])]` waits 1 second before the second attempt and 2 seconds before the third; the docs say that with an array, the last value repeats for any further attempts. The job-level `#[Tries]` takes precedence over `--tries` on the command line (DOCS).

What happened when it was run (TESTED): the log showed "attempt 2" and then "attempt 3" two seconds apart, matching the second backoff value, and then `failed()` logged "AlwaysFails gave up: boom". The 1-second first delay could not be confirmed cleanly because the worker restarted late, so only the 2-second gap is solid evidence.

Two practical notes:

- With the `database` driver, the job ID shown by `-v` changed between attempts (1, 3, 4). A release puts the job back as a new row. Use `$this->attempts()` for the attempt number, not the ID. The cause is the author's reading of the behaviour.
- The docs say a **new instance** of the job is created for `failed()`, so property changes made in `handle()` are lost.

## Timeouts

```php
#[Tries(1)]
#[Timeout(2)]
class TooSlow implements ShouldQueue
{
    use Queueable;

    public function handle(): void
    {
        sleep(10);
    }
}
```

(Imports are `Illuminate\Queue\Attributes\Timeout` and `Tries`, plus the same `ShouldQueue` and `Queueable` as above.)

When this ran (TESTED), the job was cut off after 2 seconds and marked failed, and the worker printed `Worker STOPPED Job timed out`. **The worker process itself exited.** That matches the docs, which say the worker processing the job exits with an error and that a process manager normally restarts it. The practical rule: never run a bare `queue:work` in a terminal in production. Something has to start it again.

Also from the docs: `--timeout` should be at least several seconds shorter than `retry_after` in `config/queue.php`, so the worker is stopped before the connection decides the job is stuck and retries it. The `retry_after` behaviour was not tested.

## Failed jobs

When a job exhausts its attempts it lands in the `failed_jobs` table. All of these were run (TESTED) unless marked:

```bash
php artisan queue:failed          # list failed jobs: ID, connection, queue, time
php artisan queue:retry all       # push every failed job back on the queue
php artisan queue:flush           # delete all failed job records
php artisan queue:prune-failed    # remove old failed records (24 hours by default, DOCS)
```

`queue:retry <id>` retries one job by ID and `queue:forget <id>` deletes one (DOCS, not run). In the test, `queue:retry all` printed one DONE per job, and a new worker ran them again. They failed again, as expected, because nothing had changed. Retrying only helps if the cause is fixed. `queue:prune-failed --hours=48` ran without error, but the exact retention behaviour was not tested.

## --stop-when-empty and a pending retry

The docs recommend `--stop-when-empty` for cases such as Docker. One test result is worth knowing. With a failing job still in its backoff wait, `queue:work --stop-when-empty` exited after the first failed attempt: the job was waiting, so the worker counted the queue as empty. The retries ran only when a later worker was started. If your deploy or container relies on this flag to drain the queue, retried jobs can be left behind.

## Keeping workers alive: Supervisor

This section is from the docs and **was not tested**, because it needs Linux with Supervisor installed. The docs' sample configuration runs the worker like this:

```ini
command=php /home/forge/app.com/artisan queue:work --sleep=3 --tries=3 --max-time=3600
numprocs=8
autorestart=true
stopasgroup=true
killasgroup=true
stopwaitsecs=3600
```

It is an excerpt, not a complete Supervisor file. Reading it (the author's interpretation): `autorestart=true` brings back a worker that exits, which covers the timeout case above, and `--max-time=3600` makes each worker exit after an hour so a fresh one replaces it. The docs state that `stopwaitsecs` should be greater than the seconds consumed by your longest-running job, otherwise Supervisor may kill a job mid-run. After editing the config the docs have you run `supervisorctl reread`, `update`, and `start` for the worker group. Paths and `numprocs` are examples; use your own.

## Deploys: queue:restart

Workers keep your code in memory, so a deploy does not reach them by itself. The docs say to run:

```bash
php artisan queue:restart
```

Workers then exit gracefully after finishing their current job, and the process manager starts new ones with the new code. The command ran cleanly and printed "Broadcasting queue restart signal." (TESTED). How the workers reacted was not tested. The docs add that the signal is stored in the cache, so a cache driver must be configured correctly.

On SIGTERM, SIGINT and SIGQUIT, the docs say a worker finishes its current job before exiting.

## Horizon

Laravel Horizon is a dashboard and configuration layer for queues, and the docs say it requires Redis to power the queue. Install is `composer require laravel/horizon` and `php artisan horizon:install`. Horizon's own configuration uses "supervisors" per environment, which is a Horizon concept and not the operating-system Supervisor above. Horizon, Redis and `--memory` were **not tested** for this post.

## What was not covered

Not tested: Supervisor, Horizon, the Redis and SQS drivers, `--memory`, `queue:pause` and `queue:continue` (documented for 13.x, availability in older versions unverified), `retry_after` interplay, the `--tries` command-line option, and the old `$tries` properties on 13.x. Not researched: unique jobs, batches and rate-limiting middleware. No performance figures are given, because none were measured. Experience from running queues on a live site is not part of this post; it uses only the documentation and the test run above.

## A short checklist

1. Put `#[Tries]` and `#[Backoff]` on every job that can fail for transient reasons.
2. Set `#[Timeout]` shorter than `retry_after`.
3. Run workers under a process monitor, and expect a timeout to stop the worker.
4. Run `queue:restart` on every deploy.
5. Look at `queue:failed` regularly, and fix the cause before `queue:retry`.
6. Do not rely on `--stop-when-empty` to wait for retries.

## Sources

Laravel 13.x documentation for queues and Horizon (read from the documentation repository on 25 December 2026), and a test run on a fresh Laravel 13.49.0 app with PHP 8.5.10 on macOS on the same day. Versions change; check the documentation for yours.
