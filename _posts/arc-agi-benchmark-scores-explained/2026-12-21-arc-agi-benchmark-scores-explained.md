---
title: "ARC-AGI at 95%: What the Newest Benchmark Scores Show"
date: 2026-12-21 09:00:00 +07:00
modified: 2026-12-21 09:00:00 +07:00
tags: [ai-robotics, ai-benchmarks, arc-agi]
description: "ARC Prize's leaderboard lists ARC-AGI-2 scores above 95% and ARC-AGI-3 scores that change with the test harness. How to read the numbers, and their limits."
toc: true
image: /arc-agi-benchmark-scores-explained/arc-agi-benchmark-scores-explained-og.png
image_width: 1200
image_height: 630
twitter_card: summary_large_image
image_alt: "Illustration: three towers for GPT-6.3 Astra: ARC-AGI-2 95.8%; ARC-AGI-3 83.0% (standard) and 100.0% (adapter harness)."
---

The ARC Prize leaderboard, read on 2026-12-21, lists a top ARC-AGI-2 score of 95.8%, held by OpenAI's GPT-6.3 Astra (dated 2026-12-11). The harder ARC-AGI-3 benchmark shows how much the test setup matters: the same model is listed at 83.0% under the standard harness and at 100.0% under a different "provider-adapter" harness. The two numbers are not comparable, and neither says that a model has general intelligence.

<figure>
<img src="arc-agi-benchmark-scores-explained-hero.svg" alt="Three towers for one model: ARC-AGI-2 at 95.8%, ARC-AGI-3 at 83.0% (standard harness) and 100.0% (adapter harness)." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: tower heights are proportional to the scores the ARC Prize leaderboard listed for GPT-6.3 Astra on 2026-12-21.</figcaption>
</figure>

## Key takeaways

- ARC-AGI-2 is close to its ceiling: the top listed scores sit between 93.8% and 95.8%.
- ARC-AGI-3 scores must be read together with the harness used and the cost per run.
- Other well-known leaderboards (Humanity's Last Exam, SWE-bench) could not be verified for this post, so no top scores are given for them.

## What the leaderboard lists for ARC-AGI-2

According to the ARC Prize leaderboard (read 2026-12-21), the top entries are:

- GPT-6.3 Astra (OpenAI): 95.8%, dated 2026-12-11
- GPT-6.2 Astra: 95.8%, dated 2026-11-17
- Gemini 4 Carbon: 94.2%, dated 2026-11-10
- GPT-6.1 Sol: 94.2%
- Gemini 4 Neon: 93.8%
- Claude Fable 5.2: 93.8%

The spread from first to sixth place is 2.0 percentage points. The page as read did not show a per-row marker saying which entries were verified by ARC Prize and which were reported by the vendor, so that distinction is not made here. Anyone citing these figures should check the marker on the live page.

## ARC-AGI-3: one model, two harnesses

On the standard harness, the leaderboard lists GPT-6.3 Astra at 83.0% with a cost of about $22.1K (2026-12-11), and Claude Fable 5.2 at 81.2% at about $21.9K (2026-11-09).

On the "provider-adapter" harness, the same page lists GPT-6.3 and GPT-6.2 Astra at 100.0% and Gemini 4 Neon at 98.3%.

For GPT-6.3 Astra that is a gap of 17 points between two setups on one benchmark. Headlines that say a model "scored 100%" on ARC-AGI-3 are accurate only for the adapter harness. Mixing the two columns, or quoting one without naming the harness, gives a misleading picture.

## Caveats when reading any benchmark score

- **Vendor-reported or independently verified.** A score a lab reports about its own model and a score confirmed by the benchmark's maintainers carry different weight. Check which one a row is.
- **Harness differences.** The ARC-AGI-3 gap above is the clearest example in the verified data.
- **Saturation.** When top scores approach 100%, the benchmark separates models less well. A 1.6-point gap (95.8% against 94.2%) near the ceiling says little about practical differences. This is an interpretation, not a statistic from the leaderboard.
- **Contamination.** If test material leaks into training data, a score may reflect memorisation rather than the skill the test is meant to measure. This is a general risk for public benchmarks; this post does not claim it happened for any listed result.
- **Cost.** ARC Prize lists cost alongside score, which is useful: a high score at a very high cost per run is a different result from the same score at low cost.

## What this does not mean

The scores do not show that any model is "generally intelligent", nor that ARC-AGI-2 is "solved" in a sense that matters outside the test. They show how listed systems performed on a specific set of puzzles under specific conditions on the dates given.

## What was not verified

Other leaderboards were checked but not used. The Humanity's Last Exam site's main table was last updated in April 2025, and no current top score was confirmed. The SWE-bench leaderboard table did not load when checked, so no current top score was confirmed. Aggregator sites that rank models by "composite" scores disagreed with each other and are not cited.

The ARC Prize blog also lists a results post for its 2026 competition, dated 2026-12-04; its contents were not reviewed for this post.

For another example of how headline claims should be read against what a source actually says, see [OpenAI's automated researcher: what was claimed, and what wasn't](/openai-automated-research-what-was-claimed/).

## Sources

- ARC Prize leaderboard, read 2026-12-21: <https://arcprize.org/leaderboard>
- ARC Prize blog (listing of posts, including one dated 2026-12-04): <https://arcprize.org/blog>
- Humanity's Last Exam site (checked, not cited for scores): <https://lastexam.ai>
- SWE-bench site (checked, not cited for scores): <https://www.swebench.com>
