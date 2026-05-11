# Research notes for the Codex tips rewrite

Reviewed on May 12, 2026.

The goal of this pass was not "collect more links." The goal was to decide which tips actually deserve a slot in the top 48. The test was simple:

- does this pattern remove a common failure mode?
- does this pattern create compounding leverage?
- is there evidence that strong teams or strong users actually work this way?

## Main findings that changed the README

1. The top of the old README spent too much time on surface-level ergonomics.

Aliases, voice input, and surface choice are real, but they are not the first things that make Codex feel indispensable. The first page should teach users how to stop drift, make work verifiable, encode repo memory, and turn working prompts into repeatable systems.

2. The best Codex workflows are not "better prompts." They are better operating context.

The official best practices, `AGENTS.md` docs, and long-horizon writeups all point in the same direction:

- clear goal, context, constraints, and done-when
- durable repo guidance in `AGENTS.md`
- explicit plan or milestone files for longer work
- continuous verification
- inspectable status and artifacts

3. Strong teams are moving repeated workflows into repo-local skills.

The clearest public example is the OpenAI Agents SDK repos. They use skills for verification, docs sync, example execution, release review, and changeset validation. This is much more interesting than "use skills if you want."

4. Internal CLIs are one of the highest leverage upgrades for agentic coding.

The official use cases page explicitly calls out "Create a CLI Codex can use." This is a very strong signal. Agents are much better with composable commands than with repeated browser clicking or tribal operator knowledge.

5. Bigger agent-authored diffs are riskier than people want to admit.

The January 2026 PR study on 33k agent-authored pull requests found that not-merged PRs were larger, touched more files, and often failed CI. That supports pushing "small diff discipline" much earlier in the list.

6. Natural-language reminders are not enough for some kinds of quality.

The April 2026 logging study found explicit instructions were rare and often ineffective. That supports stronger tips around hooks, deterministic scripts, structured verification skills, and evidence-producing workflows.

7. Long-horizon work needs externalized state.

The official long-horizon Codex article and the SWE-EVO paper both reinforce the same point: once work spans many files, milestones, or hours, the agent needs scaffolding outside the chat window.

## Official docs and OpenAI sources

### 1. Codex best practices

Source:

- https://developers.openai.com/codex/learn/best-practices

What mattered:

- strong default prompt structure: goal, context, constraints, done-when
- plan first for difficult tasks
- move repeated instructions into `AGENTS.md`
- keep `AGENTS.md` practical and update it after repeated mistakes
- configure Codex intentionally
- improve reliability with tests and review
- use MCP only when it unlocks a real workflow
- common mistakes include overloading prompts, skipping planning, over-permissioning, and parallel live threads without worktrees

How it changed the rewrite:

- moved prompt structure, verification, `AGENTS.md`, and worktrees near the top
- demoted generic setup tips

### 2. `AGENTS.md` guide

Source:

- https://developers.openai.com/codex/guides/agents-md

What mattered:

- Codex reads global guidance from `~/.codex`
- project guidance is discovered from repo root down to the current directory
- `AGENTS.override.md` takes precedence over `AGENTS.md`
- nested files override broader ones because they are later in the merged instruction chain
- `project_doc_max_bytes` defaults to 32 KiB

How it changed the rewrite:

- strengthened tips on layered repo memory
- added a dedicated tip for `AGENTS.override.md`
- emphasized keeping root instructions short

### 3. Subagents concept page

Source:

- https://developers.openai.com/codex/concepts/subagents

What mattered:

- subagents reduce context pollution and context rot
- best starting uses are read-heavy jobs: exploration, tests, triage, summarization
- parallel write-heavy flows need more care because of conflicts and coordination overhead
- subagents should be triggered intentionally, not casually

How it changed the rewrite:

- reframed subagents as a tool for bounded parallelism, not magic intelligence
- split read-heavy and write-heavy advice into separate tips

### 4. Codex use cases

Source:

- https://developers.openai.com/codex/use-cases

What mattered:

- create a CLI Codex can use
- run verified operations
- save workflows as skills
- understand large codebases
- iterate on difficult problems with scored loops

How it changed the rewrite:

- added stronger tips on internal CLIs, verified operations, skills, and scored improvement loops

### 5. Run long horizon tasks with Codex

Source:

- https://developers.openai.com/blog/run-long-horizon-tasks-with-codex

What mattered:

- the agent loop is plan -> edit -> run tools -> observe -> repair -> update docs -> repeat
- the example run succeeded because it used a spec, milestone checkpoints, an implementation runbook, continuous verification, and a live status log
- long-horizon quality is about coherent time horizon and guardrails, not a single clever prompt

How it changed the rewrite:

- added a stronger early tip on externalized state for long tasks
- emphasized milestone verification and auditability

### 6. Using skills to accelerate OSS maintenance

Source:

- https://developers.openai.com/blog/skills-agents-sdk

What mattered:

- OpenAI Agents SDK repos use `AGENTS.md`, repo-local skills, scripts/references/assets, and GitHub Actions together
- recurring work such as verification, release prep, example execution, docs sync, and PR review is encoded as workflows instead of chat instructions
- the article reports higher merged PR throughput in the two SDK repos after adopting this setup

How it changed the rewrite:

- strengthened the case for skills, scripts inside skills, and CI-backed agent workflows
- added repo-specific verification and docs-sync tips

## Open source repos and community patterns

### 1. openai/codex

Source:

- https://github.com/openai/codex

Why it mattered:

- primary open source implementation of the CLI
- confirms real support for `codex exec`, sandbox testing, config, and automation-oriented usage

### 2. openai/openai-agents-python and openai/openai-agents-js

Sources:

- https://github.com/openai/openai-agents-python/tree/main/.agents/skills
- https://github.com/openai/openai-agents-js/tree/main/.agents/skills

Why they mattered:

- concrete public examples of skills that do real engineering work
- especially useful for verification, docs sync, release review, examples automation, and changeset validation

### 3. feiskyer/codex-settings

Source:

- https://github.com/feiskyer/codex-settings

Why it mattered:

- useful example of a serious personal Codex setup with multiple reusable skills
- reinforces the idea that strong users build a local skill and automation layer around Codex

### 4. ComposioHQ/awesome-codex-skills

Source:

- https://github.com/ComposioHQ/awesome-codex-skills

Why it mattered:

- strong public example of skill packaging conventions
- useful evidence that community patterns are converging on `SKILL.md` plus optional `scripts/`, `references/`, and `assets/`

### 5. jdrhyne/agent-skills

Source:

- https://github.com/jdrhyne/agent-skills

Why it mattered:

- the contribution guide has the right quality bar for skills:
  "decision trees for non-obvious choices", "trade-offs only experience teaches", and "never do X because..."
- that bar helped tighten the rewrite away from basics and toward non-obvious leverage

## Research papers

### 1. Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub

Source:

- https://arxiv.org/abs/2601.15195

What mattered:

- study of 33k agent-authored PRs
- not-merged PRs were larger, touched more files, and often failed CI
- failure reasons included misalignment, duplicates, and weak reviewer engagement

How it changed the rewrite:

- moved small-diff discipline up
- strengthened verification and CI-first advice

### 2. Do AI Coding Agents Log Like Humans? An Empirical Study

Source:

- https://arxiv.org/abs/2604.09409

What mattered:

- explicit logging instructions were rare and often ineffective
- humans frequently repaired agent logging after the fact
- the paper argues for more deterministic guardrails

How it changed the rewrite:

- strengthened the case for scripts, hooks, explicit review rubrics, and evidence-producing workflows

### 3. SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios

Source:

- https://arxiv.org/abs/2512.18470

What mattered:

- long-horizon multi-file tasks remain much harder than single-issue bugfix tasks
- agents struggle when work spans many files and many validation steps

How it changed the rewrite:

- justified stronger advice on milestone plans, status logs, and bounded subagent work

## Review of the old README

The old version was not bad. It already covered a lot of important surface area. The problems were mostly prioritization and perceived value.

What felt weak:

1. The first screen did not earn enough trust.

Starting with CLI surface preference, aliases, copy ergonomics, and voice input made the list feel more beginner-course than leverage map.

2. Too many tips were feature-shaped instead of failure-shaped.

People care about what breaks, what scales, and what compounds. They care much less that a slash command exists.

3. The README claimed `RESEARCH.md` existed, but it did not.

That hurt credibility.

4. The top of the list underweighted repo memory and verification.

Those are the two biggest unlocks for serious use.

5. The list needed more public proof.

The rewrite now leans harder on:

- official docs
- official long-horizon and OSS-maintenance writeups
- open source repo patterns
- empirical agent research

## What the rewrite optimized for

- front-load the hidden 10x ideas
- make each tip solve a real pain point
- keep examples concrete and Codex-specific
- treat Codex like a configurable engineering system, not a chat UI
- avoid generic "be careful / use best practices" filler
