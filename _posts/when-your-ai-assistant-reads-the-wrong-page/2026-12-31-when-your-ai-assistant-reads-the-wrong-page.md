---
title: "When Your AI Assistant Reads the Wrong Page"
date: 2026-12-31 11:33:00 +07:00
tags: [security, ai, prompt-injection]
description: "Prompt injection is a design risk of AI assistants, not a counted wave of attacks. What the guidance says and a practical rule to limit damage."
image: /when-your-ai-assistant-reads-the-wrong-page/when-your-ai-assistant-reads-the-wrong-page-og.png
image_alt: "Illustration: an AI assistant reading a web page and an inbox, with a gate and a person approving before it can send."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

AI assistants can now read your email, browse the web and take actions on your behalf. That is useful, and it raises a design question that the main security guidance treats as unresolved: what happens when the text an assistant reads contains instructions that did not come from you? This is called **prompt injection**. This post explains the idea in plain words, what the guidance says, and one practical way to limit the damage. It is general background, not professional security advice. It contains no attack examples, because they are not needed to understand the defence.

Sources accessed 27 December 2026, re-checked 31 December 2026. It continues the series that begins with [Is Cybercrime Really Surging?](/is-cybercrime-really-surging/), and it is related to [Phishing Has Moved to Your Phone](/phishing-has-moved-to-your-phone/), where the trick is aimed at a person rather than a program.

<figure>
<img src="when-your-ai-assistant-reads-the-wrong-page-hero.svg" alt="Illustration: an AI assistant reading a web page and an inbox, with a gate and a person approving before it can send." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>An assistant that reads outside text should not also be free to act on it unchecked.</figcaption>
</figure>

## Key takeaways

- Prompt injection is a **design risk**: a language model has no reliable built-in way to tell your instructions from instructions hidden in the text it reads.
- The UK National Cyber Security Centre (NCSC) says it is very possible prompt injection will never be totally mitigated the way SQL injection can be, and advises reducing the risk and the impact.
- **No official count of incidents** appears in the reports cited: ENISA's Threat Landscape 2026 mentions indirect prompt injection once, without figures, while the executive summary of Verizon's 2026 breach report and the FBI's 2025 internet crime report do not mention it (text search of the PDFs, accessed 28 December 2026, re-checked 31 December 2026). So this post does not say it is rising.
- A rule from Meta helps limit the worst case: do not let one assistant, in one session, have untrusted input, access to private data **and** the ability to act outside, all at once. It reduces the damage; it does not remove the risk.

## What the problem is

A language model reads text and predicts what comes next. It receives your request and the content it is working on (a web page, an email, a document) as one stream of text. The NCSC explains in its blog post [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection) (8 December 2025) that, because there is no inherent distinction between data and instruction, it is very possible prompt injection may never be totally mitigated in the way SQL injection can be. So if an assistant is asked to summarise a page, and the page contains a sentence addressed to the assistant, the assistant may treat that sentence as an instruction.

The NCSC does not say "avoid AI". It says to approach the problem by reducing the risk and the impact, and that if a system's security cannot tolerate the remaining risk, it may not be a good use case for a language model. That is a sensible engineering position, and it is not alarm.

## What the numbers say, and what they do not

- **OWASP**, the open security community, ranks prompt injection first, as LLM01:2025, in its Top 10 for language-model applications ([OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)). A ranking says it is an important risk. It is not a count of incidents.
- **ENISA**'s Threat Landscape 2026 mentions "indirect prompt injection" once, among ways of getting around the safeguards of AI systems, with no figures. The executive summary of Verizon's 2026 breach report and the full FBI 2025 internet crime report do not mention it (text search of the PDFs, accessed 28 December 2026, re-checked 31 December 2026).
- The FBI report does list AI-related complaint losses for 2025, but that figure is not specific to prompt injection; it is not used here.

In summary: widely recognised as a risk, well covered in design guidance, and **not counted** in the documents cited here. If you read that attacks of this kind are "surging", ask what the number is and who counted it.

## One rule that helps: the rule of two

Meta published a practical rule in an October 2025 post, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/). It says that until research can reliably detect and refuse prompt injection, an agent should have **no more than two** of these three properties within a session:

- **A.** it can process untrustworthy input;
- **B.** it has access to sensitive systems or private data;
- **C.** it can change state or communicate externally.

If a task really needs all three, the post says the agent should not run on its own and should at least have supervision, such as a person approving the step. Its example is an email assistant that reads incoming mail (A), can see your mailbox (B) and can send replies (C).

The rule limits the worst case; it is not a promise of safety. Meta frames it as a way to avoid the highest-impact consequences of prompt injection until research can reliably detect and refuse it. With two of the three properties you still carry some risk: an assistant that reads untrusted pages and holds private data can still be misled into wrong answers, or into leaking information through, for example, links it displays. So it reduces the damage; it is not a guarantee.

A security blogger, Simon Willison, describes the same combination as a "lethal trifecta" (private data, untrusted content and external communication) in a [June 2025 post](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/). It is a personal blog: one informed opinion that agrees with the Meta rule, not an authority.

<figure>
<img src="when-your-ai-assistant-reads-the-wrong-page-rule-of-two.svg" alt="Three circles: untrusted input, private data, outside actions. All three together need supervision, e.g. a person approving." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>The rule of two: allow at most two of the three, or put a person in the loop.</figcaption>
</figure>

## What the main guidance says to do

OWASP's mitigation list for LLM01 includes, among other points (paraphrased):

- **limit what the model is allowed to do**, and give the application its own narrowly scoped keys instead of letting the model hold broad ones;
- **check outputs**, for example by requiring a fixed format and validating it;
- **require human approval for high-risk actions**;
- **separate and label outside content**, so it is clearly marked as data and not as instructions;
- **test it as an attacker would**, regularly.

OWASP also says it is unclear whether any fool-proof method of prevention exists. That matches the NCSC: layers of limits, not one fix.

A public security reference repository also lists mitigations, in four short points: treat tool output as untrusted data, break the three-property combination above, require human approval and allowlists for tools that change things or send data out, and remove markup that loads automatically. That is a pointer to the same ideas, mentioned in that list, not a recommendation by this blog, and the list's separate attack material is not used here. (Source: PayloadsAllTheThings by swisskyrepo, MIT licence, commit 22a2a5f, accessed 27 December 2026; [upstream](https://github.com/swisskyrepo/PayloadsAllTheThings/tree/22a2a5f).)

## What this means if you just use an assistant

You do not need to be an engineer to apply the idea:

1. **Ask what it can read and what it can do.** An assistant that only reads carries lower risk than one that can also send, pay, delete or post, but not zero risk: it can still be misled, and what it shows you can still carry data out.
2. **Keep approval on for actions that cannot be undone**: sending messages, spending money, changing settings, deleting files. Approve only the few steps that matter; approving every step by habit stops working as a check.
3. **Give it the least access that does the job.** A separate account or a read-only key beats full access.
4. **Do not put secrets in what it reads.** See [Your Secrets Are Probably in Your Repo](/your-secrets-are-probably-in-your-repo/).
5. **Treat its output as a draft** when the input came from somewhere you do not control.

If you build with these systems, apply the same thinking in code: constrain the tools, keep the model's keys narrow, and put the approval step in your program, not in the prompt.

## Sources and scope

- NCSC, OWASP, Meta and the personal blog above, accessed 27 December 2026, re-checked 31 December 2026.
- The field is moving quickly. Check the linked pages for newer guidance.
