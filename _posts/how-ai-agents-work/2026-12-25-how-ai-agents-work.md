---
title: "How AI Agents Work: the Loop, the Tools and Where They Fail"
date: 2026-12-25 16:37:00 +07:00
tags: [ai-robotics, ai-agents, llm]
description: "How an AI agent works: a model calling tools in a loop, with memory and a stop rule. Anthropic and OpenAI sources, dated benchmarks, known failure modes."
image: /how-ai-agents-work/how-ai-agents-work-og.png
image_alt: "Illustration: a loop of observe, think and act around a model, with a tool box, a memory shelf and a stop gate beside it."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

An AI agent is, at its core, a language model that keeps calling tools until a task is done or a rule tells it to stop. That is a smaller idea than the marketing around it suggests, and it explains both what agents can do and why they fail in the ways they do. This post walks through the loop, the tools, the memory and the failure modes, using primary sources read on 25 December 2026. Where a number comes from a company about its own system, the text says so, and every benchmark figure carries its date because these figures go stale within months.

<figure>
<img src="how-ai-agents-work-hero.svg" alt="Illustration: a loop of observe, think and act around a model, with a tool box, a memory shelf and a stop gate beside it." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the agent loop, with tools, memory and a stop rule. Original artwork for this post.</figcaption>
</figure>

## Key takeaways

- An agent is a model that uses tools in a loop and decides its own next step. A **workflow** follows steps that code fixed in advance.
- Three parts matter: the **model**, the **tools** it can call and the **memory** it can read. Everything else is wiring.
- Agents fail in repeatable ways: errors that compound over many steps, inconsistent results across repeated tries, and exposure to instructions hidden in the content they read.
- Benchmark numbers for agents are dated snapshots. Read what a benchmark measures and when it was run before you trust a headline.

## What "agent" means

The word is used loosely, so it helps to start with how the model makers themselves define it.

Anthropic, in its engineering article "Building effective agents" (published 19 December 2024), draws a line between two kinds of system. In **workflows**, models and tools are orchestrated through predefined code paths. In **agents**, the model dynamically directs its own process and tool use and keeps control over how it completes the task. The same article describes agents as typically just models using tools based on feedback from the environment, in a loop.

OpenAI, announcing its agent-building tools on 11 March 2025, describes agents as systems that independently accomplish tasks on behalf of users. Its Agents SDK, released with that announcement, lists four building blocks: agents, handoffs (one agent passing work to another), guardrails (configurable safety checks on input and output) and tracing.

The two definitions agree on the part that matters here: the system, not a fixed script, chooses what to do next. A support bot that always runs "classify, then look up, then reply" is a workflow, even if a model writes each step. A system that decides on its own whether to search, read a file, run code or ask you a question is an agent.

Anthropic's own advice is worth keeping in mind: look for the simplest solution, and add complexity only when needed, which may mean not building an agent at all. Agents trade cost and predictability for flexibility.

## The loop

The basic loop has four moves, repeated:

1. **Observe**: read the task and whatever has happened so far.
2. **Think**: have the model decide the next step.
3. **Act**: call a tool, such as a search, a file read or a code run.
4. **Observe again**: read the tool's result and go back to step 2.

The loop ends when the model decides the task is done, or when a rule stops it. A common rule is a maximum number of iterations, which Anthropic mentions as a typical stopping condition. The loop shape (observe, think, act, observe, stop) is a simplified description for this post, not a quote from either company.

The research root of this pattern is ReAct, a paper by Yao and colleagues (arXiv, submitted 6 October 2022, presented at ICLR). It has the model write out reasoning and take actions in an interleaved way, so the reasoning guides the actions and the results of the actions feed back into the reasoning. The abstract reports that, with one or two examples in the prompt, ReAct beat imitation learning by an absolute 34 percentage points on the ALFWorld text game and reinforcement learning by 10 points on the WebShop shopping task. Those are 2022 results on two specific test environments, so treat them as the origin of the idea, not as a measure of current systems.

One more detail: the loop needs **ground truth** from the environment at each step, such as a tool result or a test outcome. Without it, the model only reads its own earlier text, and mistakes have nothing to correct them.

## Tools

A tool is a function the model may ask to call, described to the model in text: a name, what it does and what inputs it takes. The surrounding program runs the call and returns the result into the conversation. Anthropic and OpenAI both name tools and retrieval (looking things up in a document store or the web) as the main additions that turn a plain model into the building block of an agent.

Tools are where agents touch the real world, so they carry most of the risk and most of the value:

- **Read-only tools** (search, read a file) are low risk. A wrong call wastes time.
- **Write tools** (send an email, change a record, run a command) can do damage. Guardrails and human approval belong here.
- **Handoffs** let one agent pass a subtask to another, which leads to multi-agent designs, covered below.

## Memory

A model sees only what is inside its context window. Agents deal with that limit in two ways that the sources describe.

**External notes.** In "How we built our multi-agent research system" (13 June 2025), Anthropic says its lead agent saves its plan to external memory, because the context can be cut off once it grows past 200,000 tokens. Agents also summarise finished phases into memory and start fresh subagents with a clean context when they near the limit. This is memory as a notebook the agent can reopen.

**A memory stream with reflection.** The "Generative Agents" paper by Park and colleagues (arXiv, 7 April 2023) simulated 25 agents in a small sandbox town. Each agent stored a record of its experiences in natural language, combined those records over time into higher-level reflections, and retrieved them as needed to plan its behaviour. It is a research simulation, not a product, but it shows the idea: store, summarise, retrieve.

For a reader building or buying an agent, the practical point is that "memory" usually means text put back into the prompt. It costs tokens, and what the agent summarised away is gone.

## Many agents, and what it costs

Some systems split a task across several agents: a lead agent plans and subagents search or work in parallel. Anthropic's article reports, for its own research system, that agents typically use about four times the tokens of a chat interaction, and multi-agent systems about fifteen times. It also reports that a multi-agent setup with a larger lead model and smaller subagents outperformed a single larger model by 90.2% on its internal research evaluation, and that token usage alone explained about 80% of the variance in performance on a browsing benchmark called BrowseComp.

All of those figures are reported by the company about its own system and its own evaluation, so read them as "what Anthropic reported", not as an independent result. The takeaway they support is modest and useful: more agents often means more tokens, and in that evaluation spending more tokens was itself a large part of the gain.

## Where agents fail

<figure>
<img src="how-ai-agents-work-compounding.svg" alt="Illustration: a chain of eight steps where an early mistake carries forward through every later step." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: why errors compound in a long agent run. Schematic, not measured data.</figcaption>
</figure>

The same sources that describe the loop also describe how it breaks.

**Errors compound.** Anthropic notes that the autonomous nature of agents means higher cost and the potential for compounding errors, and its research-system article adds that minor system failures can be catastrophic for agents. If each step has some chance of going wrong, a long chain of steps multiplies the chance. (That arithmetic is an inference, not a measured rate; no production success rate was sourced for this post.)

**Wasted effort.** In early versions of its research system, Anthropic lists agents spawning 50 subagents for simple queries, searching the web endlessly for sources that did not exist, and distracting each other.

**Inconsistent across tries.** The tau-bench paper (Yao and colleagues, arXiv, 17 June 2024) tested agents on customer-service style tasks with tools and rules, and introduced a metric called pass^k: whether the agent succeeds on every one of k repeated tries of the same task. The paper reported that even the best function-calling agents of that time, such as GPT-4o, succeeded on fewer than half the tasks, and that pass^8 was under 25% in the retail setting. Those are 2024 models, so the figures are history, but the metric is the lasting contribution. A demo that works once says little about a system that has to work every time.

**Multi-agent systems fail in patterns.** A study by Cemri and colleagues ("Why Do Multi-Agent LLM Systems Fail?", arXiv, 17 March 2025) annotated more than 1,600 traces from seven popular multi-agent frameworks. It identified 14 failure modes in three groups: system design issues, misalignment between agents, and task verification. The authors also report that performance gains on popular benchmarks are often minimal.

**Graphical interfaces are hard.** The OSWorld benchmark (arXiv, 11 April 2024) asked agents to complete tasks in real operating systems. At publication, humans completed over 72% of tasks and the best model 12.24%, mainly struggling with locating things on screen and with operational knowledge. In March 2025 OpenAI reported its computer-using model at 38.1% on the same benchmark, and said it was not yet highly reliable for automating tasks on operating systems and that human oversight is recommended. Both numbers are old for December 2026, so use them as a picture of the early gap, not of today.

**Hidden instructions.** An agent reads text from emails, web pages and files, and a model cannot reliably tell data from instructions. Simon Willison named a risky combination in June 2025, the "lethal trifecta": access to your private data, exposure to untrusted content, and the ability to communicate externally. If an agent has all three, an attacker can trick it into sending your data to them, and the only safe course he gives is to avoid the combination. The OWASP list of LLM risks for 2025 (LLM01, prompt injection) says it is unclear whether there are foolproof prevention methods, and recommends least privilege and human approval for high-risk actions. For the wider risk framing, see [Philosophy of AI & Trojan Horse](/philosophy-of-ai-and-trojan-horse/).

## How to read an agent benchmark

Benchmarks are the usual way agents are compared, and they age fast. A few habits help:

- **Ask what is measured.** SWE-bench, introduced in October 2023, gives a model real GitHub issues from 12 Python projects (2,294 problems) and checks whether its fix passes the tests. At the time, the best model solved 1.96%. A later human-filtered subset called SWE-bench Verified has 500 instances. This post does not print current SWE-bench scores, because the current leaderboard could not be read for it and the numbers change constantly.
- **Check the date.** METR measures the length of task, in human working time, that an agent completes about half the time. Its March 2025 paper put Claude 3.7 Sonnet at about 50 minutes, and found the figure had doubled roughly every seven months since 2019. METR's own page, last updated 8 September 2026, says it is no longer actively updated and that measurements above 16 hours are unreliable with its current tasks. The latest headline figure was not obtained, so none is given here.
- **Know who ran it.** Vendor-reported numbers come from the vendor's own setup. Independent runs may differ.
- **Look for repeats.** One pass is not pass^k. If a result comes from a single run, it says little about reliability.

For a worked example of reading a benchmark score carefully, see [ARC-AGI at 95%: What the Newest Benchmark Scores Show](/arc-agi-benchmark-scores-explained/), and for a case of claims against evidence, [OpenAI's Automated Researcher: What Was Claimed, What Wasn't](/openai-automated-research-what-was-claimed/).

## A short checklist before trusting an agent

This is an opinion drawn from the sources above, not a standard.

1. **Could a plain workflow do it?** If the steps are known, fixed code is cheaper and easier to test.
2. **What can it write or send?** List the write tools. Put a person in front of the risky ones.
3. **Does it hold all three legs?** Private data, untrusted input and outside communication together are the combination to avoid.
4. **How does it stop?** There should be an iteration or cost limit.
5. **Is there ground truth at each step?** Tests, schema checks or a human review beat the model grading itself.
6. **Has it been run many times?** Ask for repeated-run results, not one demo.

## Sources

Read on 25 December 2026: Anthropic, "Building effective agents" (19 December 2024) and "How we built our multi-agent research system" (13 June 2025); OpenAI, "New tools for building agents" (11 March 2025); Yao and others, ReAct (arXiv 2210.03629) and tau-bench (arXiv 2406.12045); Park and others, Generative Agents (arXiv 2304.03442); Cemri and others (arXiv 2503.13657); the OSWorld paper (arXiv 2404.07972); the SWE-bench paper (arXiv 2310.06770); METR, time-horizon paper (arXiv 2503.14499) and its time-horizons page; Simon Willison, "The lethal trifecta" (16 June 2025); OWASP, LLM01:2025 Prompt Injection. Company-reported figures are labelled in the text. The OpenAI practical guide to building agents could not be read and is not used.
