# 48 Codex tips that actually change how you work

This is not a course and it is not a feature tour.

This README is a field guide for people who already know the basic idea of coding agents and want workflows that create a visible difference in the next hour, not vague advice they nod at and forget.

Every tip is written to clear a stricter bar:

- it names the hidden failure mode
- it shows a before and after
- it gives you something concrete to run
- it explains what difference you should expect to notice

I reviewed the current Codex docs and blog posts, the open source Codex repo, public Codex skills repos, and recent research on agentic software engineering before rewriting this. See [RESEARCH.md](/Users/kwun/pj/codex-tips/RESEARCH.md) for sources and notes.

## How to use this README

Do not read all 48 tips like a novel.

Read the first 10 carefully, apply 2 or 3 in your current repo, and only then come back for the later sections on automation, skills, CI, and subagents. Most people get a bigger jump from fixing their prompt shape, verifier loop, and repo memory than from touching advanced features on day one.

The fastest path is:

1. Steal one prompt pattern.
2. Add one `AGENTS.md` rule.
3. Add one verifier command.
4. Run one `codex exec` task non-interactively.
5. Keep the artifacts.

Here is the mental model for the whole guide:

```mermaid
flowchart LR
  A[Ambiguous task] --> B[Define done when]
  B --> C[Find smallest verifier]
  C --> D[Edit with tight scope]
  D --> E[Run check]
  E --> F[Review diff and artifacts]
  F --> G[Promote repeatable workflow into AGENTS, skill, or CI]
```

<!-- TOC -->
## Table of Contents

- [Tip 0: Put `done when` in the prompt](#tip-0-put-done-when-in-the-prompt)
- [Tip 1: Make `done when` executable](#tip-1-make-done-when-executable)
- [Tip 2: Find the smallest failing command before editing](#tip-2-find-the-smallest-failing-command-before-editing)
- [Tip 3: Ask for the edit-test-repair loop explicitly](#tip-3-ask-for-the-edit-test-repair-loop-explicitly)
- [Tip 4: Move the winning prompt into `AGENTS.md`](#tip-4-move-the-winning-prompt-into-agentsmd)
- [Tip 5: Keep `AGENTS.md` short, specific, and layered](#tip-5-keep-agentsmd-short-specific-and-layered)
- [Tip 6: Update `AGENTS.md` after repeated mistakes](#tip-6-update-agentsmd-after-repeated-mistakes)
- [Tip 7: Use `AGENTS.override.md` for temporary campaigns](#tip-7-use-agentsoverridemd-for-temporary-campaigns)
- [Tip 8: Give Codex exact files when the task is narrow](#tip-8-give-codex-exact-files-when-the-task-is-narrow)
- [Tip 9: Put long-running work on rails with a spec, a plan, and a status log](#tip-9-put-long-running-work-on-rails-with-a-spec-a-plan-and-a-status-log)
- [Tip 10: Use `/diff` as the truth source](#tip-10-use-diff-as-the-truth-source)
- [Tip 11: Use `/review` after verification, not before](#tip-11-use-review-after-verification-not-before)
- [Tip 12: Start risky work in `read-only`, then loosen permissions](#tip-12-start-risky-work-in-read-only-then-loosen-permissions)
- [Tip 13: Separate sandboxing from approvals in your head](#tip-13-separate-sandboxing-from-approvals-in-your-head)
- [Tip 14: Put dangerous autonomy inside a disposable environment](#tip-14-put-dangerous-autonomy-inside-a-disposable-environment)
- [Tip 15: Test the sandbox itself when commands fail weirdly](#tip-15-test-the-sandbox-itself-when-commands-fail-weirdly)
- [Tip 16: Use profiles for repeatable safety modes](#tip-16-use-profiles-for-repeatable-safety-modes)
- [Tip 17: Use `-c` overrides for one-off experiments](#tip-17-use--c-overrides-for-one-off-experiments)
- [Tip 18: Run risky tasks in phases instead of giving full access up front](#tip-18-run-risky-tasks-in-phases-instead-of-giving-full-access-up-front)
- [Tip 19: Keep explanation work out of implementation threads](#tip-19-keep-explanation-work-out-of-implementation-threads)
- [Tip 20: Use forks to run design A and design B, then compare diffs](#tip-20-use-forks-to-run-design-a-and-design-b-then-compare-diffs)
- [Tip 21: Write handoff files before context gets stale](#tip-21-write-handoff-files-before-context-gets-stale)
- [Tip 22: Turn `codex exec` into a real command in your toolchain](#tip-22-turn-codex-exec-into-a-real-command-in-your-toolchain)
- [Tip 23: Pipe exact context through stdin instead of asking Codex to guess](#tip-23-pipe-exact-context-through-stdin-instead-of-asking-codex-to-guess)
- [Tip 24: Use `--json` when another program reads the run](#tip-24-use---json-when-another-program-reads-the-run)
- [Tip 25: Use `--output-schema` when you need stable structure](#tip-25-use---output-schema-when-you-need-stable-structure)
- [Tip 26: Keep automation clean with ephemeral runs and config isolation](#tip-26-keep-automation-clean-with-ephemeral-runs-and-config-isolation)
- [Tip 27: Do not automate a workflow until the manual version is reliable](#tip-27-do-not-automate-a-workflow-until-the-manual-version-is-reliable)
- [Tip 28: Save rerun artifacts for long or flaky batch workflows](#tip-28-save-rerun-artifacts-for-long-or-flaky-batch-workflows)
- [Tip 29: Turn repeated workflows into skills](#tip-29-turn-repeated-workflows-into-skills)
- [Tip 30: Put scripts inside skills, not inside the prompt](#tip-30-put-scripts-inside-skills-not-inside-the-prompt)
- [Tip 31: Validate behavior against logs, not just exit codes](#tip-31-validate-behavior-against-logs-not-just-exit-codes)
- [Tip 32: Use GitHub Actions when the same agent workflow should run in CI](#tip-32-use-github-actions-when-the-same-agent-workflow-should-run-in-ci)
- [Tip 33: Build a small CLI for any internal workflow you repeat](#tip-33-build-a-small-cli-for-any-internal-workflow-you-repeat)
- [Tip 34: Use MCP only when the context is live, external, or authenticated](#tip-34-use-mcp-only-when-the-context-is-live-external-or-authenticated)
- [Tip 35: Make browser or computer use produce evidence, not vibes](#tip-35-make-browser-or-computer-use-produce-evidence-not-vibes)
- [Tip 36: Create a repo-specific verification skill](#tip-36-create-a-repo-specific-verification-skill)
- [Tip 37: Create a repo-specific docs sync skill](#tip-37-create-a-repo-specific-docs-sync-skill)
- [Tip 38: Use a review checklist file when your team argues about quality](#tip-38-use-a-review-checklist-file-when-your-team-argues-about-quality)
- [Tip 39: Keep changes small enough to survive review and CI](#tip-39-keep-changes-small-enough-to-survive-review-and-ci)
- [Tip 40: Ask Codex to stop after a few repair attempts and explain the blocker](#tip-40-ask-codex-to-stop-after-a-few-repair-attempts-and-explain-the-blocker)
- [Tip 41: Use subagents for parallel reads, not parallel thrash](#tip-41-use-subagents-for-parallel-reads-not-parallel-thrash)
- [Tip 42: Give subagents file ownership when they write](#tip-42-give-subagents-file-ownership-when-they-write)
- [Tip 43: Use worktrees when parallel threads touch real code](#tip-43-use-worktrees-when-parallel-threads-touch-real-code)
- [Tip 44: Use Codex as a second reviewer on every meaningful diff](#tip-44-use-codex-as-a-second-reviewer-on-every-meaningful-diff)
- [Tip 45: Use Codex for release diff review, not just code generation](#tip-45-use-codex-for-release-diff-review-not-just-code-generation)
- [Tip 46: Keep a personal Codex lab with canary tasks and prune it](#tip-46-keep-a-personal-codex-lab-with-canary-tasks-and-prune-it)
- [Tip 47: Turn hard problems into scored improvement loops](#tip-47-turn-hard-problems-into-scored-improvement-loops)

<!-- /TOC -->

## Tip 0: Put `done when` in the prompt

The biggest prompt mistake is asking Codex to "help with" something instead of defining what completion looks like.

When people say Codex drifted, a lot of the time the real problem is that the task had no finish line. The model had a goal shape, but not a stop condition.

Before:

> Look at the auth tests and see if you can clean them up.

After:

> Fix the flaky auth test in `packages/api`. Only touch auth-related files. Do not change production behavior. Done when `pnpm test -- auth` passes and you explain the root cause in 3 bullets.

Try it now:

```text
Take your current Codex task and append: "Done when <one command>, <one artifact>, and <one constraint>."
```

Difference you should notice:

- Codex stops widening the task
- the summary gets sharper
- it is easier to tell whether the run succeeded or just sounded competent

Real-looking mini story:

An auth bug thread that kept bouncing between middleware and tests got stable as soon as the operator changed the end condition from "fix the auth issue" to "make `pnpm test auth-session --runInBand` pass without touching JWT signing." The model stopped "cleaning up nearby code" and stayed inside the broken lane.

## Tip 1: Make `done when` executable

"Done when it looks right" is where agent confidence outruns reality.

If you can turn the finish line into a command, assertion, file diff, or API response, do it. An executable finish line forces the model to cash the check.

Before:

> Update the docs and make sure the endpoint still works.

After:

> Update `docs/api.md`. Done when `curl localhost:3000/v1/billing/health` returns `200`, `pnpm test billing-route` passes, and the docs example matches the actual JSON shape.

Try it now:

- replace one fuzzy success phrase with a command
- replace one command with a narrower command if it is too slow
- add one artifact, such as a doc update, test, or changeset

Useful examples:

- `pnpm test -- auth`
- `go test ./internal/payments/...`
- `cargo test session_refresh -- --nocapture`
- `curl -s localhost:3000/health | jq .ok`

Difference you should notice:

Your review conversation shifts from "does this sound done?" to "which acceptance check is still failing?"

## Tip 2: Find the smallest failing command before editing

If Codex starts editing before it can reproduce the problem, you are gambling on its first guess.

This is one of the most practical distinctions between toy usage and serious usage. Serious usage starts with a reproducer or a failing check.

Before:

> There is probably a race around coupon validation. Please inspect checkout and fix it.

After:

> Before editing, find the smallest command that reproduces the coupon bug. If no test exists, add one first and show me the failing output. Only then patch the code.

Try it now:

```text
Before editing, find the smallest command that reproduces this. If none exists, add a failing test first.
```

Difference you should notice:

- smaller diffs
- fewer random "cleanup" edits
- easier retries because the model has a loop anchored to your bug

Concrete example:

A checkout bug might have 4 possible verifiers:

- full Playwright checkout suite in 14 minutes
- package-level integration test in 3 minutes
- one Jest test in 20 seconds
- one curl request plus fixture setup in 4 seconds

Codex is dramatically better fuelled by the 4-second version than the 14-minute version.

## Tip 3: Ask for the edit-test-repair loop explicitly

Codex is much better when you specify the loop instead of assuming it.

Some users ask for a fix, get a diff, and then wonder why the run stopped short of verification. The model often did exactly what the prompt asked for.

Use a loop like this:

> Make the minimal change. Run the narrowest relevant check. If it fails, read the failure and iterate up to three times. Stop and explain if the blocker looks unrelated.

Before:

> Fix the bug.

After:

> Fix the bug, run `pnpm test -- retry-queue`, read the failure if it still breaks, and iterate up to three times before asking for help.

Difference you should notice:

- fewer one-shot edits
- fewer dead-end reruns
- better summaries because the model has to say what failed on each pass

Small diagram:

```mermaid
flowchart TD
  A[Edit] --> B[Run narrow check]
  B -->|Pass| C[Stop and report]
  B -->|Fail| D[Read failure]
  D --> E[Change hypothesis]
  E --> A
```

## Tip 4: Move the winning prompt into `AGENTS.md`

If you have typed the same instruction twice, it probably should not live in chat anymore.

The best `AGENTS.md` lines are not moral advice. They are repo-specific instructions that prevent real mistakes.

Before:

> Use `pnpm`, not `npm`. Run `pnpm -F api test` after changing server code. Do not edit generated Prisma files.

After:

Put those lines in `AGENTS.md`, then stop repeating them.

Example:

```markdown
## Verification

- Use `pnpm`, not `npm`.
- After changing backend TypeScript, run `pnpm -F api test`.
- Do not edit `prisma/generated/*` directly.
```

Difference you should notice:

- shorter prompts
- better first turns
- less time re-priming the repo every session

Narrative:

The point is not convenience. The point is that the first 2 minutes of every session stop being spent restating local law.

## Tip 5: Keep `AGENTS.md` short, specific, and layered

The docs are clear on the mechanics: Codex loads personal guidance from `~/.codex`, then project guidance from the repo root down to the current directory, and later, closer files win. It also stops once the combined project-doc payload reaches `project_doc_max_bytes`, which defaults to 32 KiB.

That means a giant root file is often the wrong move.

Better pattern:

- `~/.codex/AGENTS.md` for your personal defaults
- `<repo>/AGENTS.md` for repo-wide build and review rules
- `<repo>/services/api/AGENTS.md` for service-specific commands
- `<repo>/services/api/payments/AGENTS.md` for local exceptions

Before:

One 500-line root file with rules for six stacks and three teams.

After:

Short root file plus narrow nested files close to the code.

Difference you should notice:

- the instructions stay accurate longer
- local tasks get more relevant context
- less chance that generic noise crowds out useful repo memory

## Tip 6: Update `AGENTS.md` after repeated mistakes

Do not write rules because they sound professional. Write them after friction.

When Codex makes the same mistake twice, ask:

> What instruction would have prevented this mistake in future runs?

That question often produces a much better `AGENTS.md` line than a blank-page attempt.

Before:

- "Write high quality code"
- "Be careful"
- "Follow best practices"

After:

- "Run `pnpm -F web test filter-panel` before touching the shared table component."
- "When editing billing flows, update the changeset before claiming the task is done."
- "Never edit `schema.generated.ts`; change the source OpenAPI file instead."

Difference you should notice:

The file stops sounding like a manifesto and starts sounding like hard-won local memory.

## Tip 7: Use `AGENTS.override.md` for temporary campaigns

For migrations, release prep, or one-off cleanup campaigns, use `AGENTS.override.md` instead of contaminating the permanent repo rules.

Concrete example:

```markdown
# AGENTS.override.md

- For this migration only, prefer mechanical edits over refactors.
- Stop after each package and show the diff.
- Do not add new dependencies.
- If a package fails tests before your change, note it and move on.
```

Before:

Temporary campaign rules get pasted into prompts for two weeks, then forgotten.

After:

The temporary rules sit in one explicit file, apply consistently, and get deleted when the campaign ends.

Difference you should notice:

- less copy-paste prompting
- fewer permanent rules created for temporary problems

## Tip 8: Give Codex exact files when the task is narrow

On small tasks, broad discovery is wasted context and wasted time.

If you already know the two files that matter, tell Codex. Do not make it spend tokens rediscovering what you already know.

Before:

> There is a bug somewhere in auth. Please find it.

After:

```text
/mention src/auth/session.ts
/mention test/auth/session.test.ts
```

Then prompt:

> Compare the session implementation and the test. Explain the mismatch first. Do not edit yet.

Alternative for review jobs:

```bash
git diff main...HEAD | codex exec "Review this diff for likely regressions. Return only findings."
```

Difference you should notice:

- less wandering
- faster first useful answer
- easier code review because the scope is visibly bounded

## Tip 9: Put long-running work on rails with a spec, a plan, and a status log

The official long-horizon Codex writeup is the best public example of this: the run stayed coherent because it had a target spec, checkpointed plans, implementation rules, verification, and a status log.

If you want Codex to work for hours or across many sessions, externalize state.

Minimal file set:

- `spec.md` for the target
- `plans.md` for milestones and acceptance criteria
- `implement.md` for operating rules
- `status.md` for current state, decisions, and next steps

Good pattern:

```mermaid
flowchart LR
  A[spec.md] --> B[plans.md]
  B --> C[implementation run]
  C --> D[status.md]
  D --> E[next session resumes cleanly]
```

Before:

One 3-hour chat thread that dies when context gets compacted.

After:

Multiple smaller sessions that all resume from durable state on disk.

Difference you should notice:

Tasks stop feeling like a conversation marathon and start feeling like managed work.

## Tip 10: Use `/diff` as the truth source

Do not ask "what changed?" when the diff can answer it precisely.

```text
/diff
```

The hidden benefit is not just visibility. It is that `/diff` reorients the conversation around observable changes instead of explanations.

Before:

> What did you change?

After:

Run `/diff`, inspect the patch, then ask about specific suspicious lines.

Good review rhythm:

1. let Codex make the narrow change
2. run `/diff`
3. question the odd lines
4. only then ask it to verify or simplify

Difference you should notice:

Fewer surprises like extra files, unasked-for refactors, or opportunistic naming churn.

## Tip 11: Use `/review` after verification, not before

`/review` is a second pass, not a substitute for a verifier.

Right order:

1. reproduce or define the target
2. make the change
3. run the narrow check
4. inspect the diff
5. run review

Before:

Run review on an unverified patch and get a plausible critique of code that may not even work.

After:

Run review on code that already passed the intended narrow check.

Good command:

```bash
codex review --uncommitted "Focus on regressions, missing tests, and security assumptions. Ignore style unless it changes behavior."
```

Difference you should notice:

Review findings get more concrete because they are grounded in a patch that already survived first contact.

## Tip 12: Start risky work in `read-only`, then loosen permissions

For unfamiliar repos or ambiguous bugs, start with a read-only pass:

```bash
codex --sandbox read-only
```

Then ask Codex to:

- inspect the relevant code
- explain the likely root cause
- identify the narrow verifier
- propose the smallest edit area

Only after that do you switch to `workspace-write`.

Before:

You open in write mode and the first hypothesis lands as a real diff.

After:

You use the first pass to sharpen scope before any file changes happen.

Difference you should notice:

Far fewer bad first edits on unfamiliar codebases.

## Tip 13: Separate sandboxing from approvals in your head

These are different knobs and confusing them wastes a lot of time.

- sandboxing controls what commands can technically access
- approvals control when Codex must stop and ask you

Before:

You think "Codex is acting weird" when the real problem is that a command cannot access a path or network resource.

After:

You debug the situation with the right question:

- is the tool blocked technically?
- or is the agent waiting interactively?

Difference you should notice:

Faster diagnosis, less superstition.

This is one of those boring ideas that immediately saves time once it clicks.

## Tip 14: Put dangerous autonomy inside a disposable environment

If you want broad autonomy, first shrink the blast radius.

Good pattern:

1. create a container, VM, Codespace, or throwaway worktree
2. mount only the repo you want touched
3. let Codex move more freely there
4. review the resulting diff outside the environment

Before:

Full host trust because "I just want to move fast."

After:

Broad autonomy, but inside an environment you are comfortable discarding.

Difference you should notice:

You get the speed of autonomy without making your main machine part of the experiment.

## Tip 15: Test the sandbox itself when commands fail weirdly

When a command behaves strangely, the dependency might not be broken. The sandbox might be.

That is why the sandbox subcommands matter:

```bash
codex sandbox macos --log-denials ls
codex sandbox linux ls
codex sandbox windows powershell -NoProfile -Command Get-Location
```

Before:

Half an hour guessing why a package manager or test runner is acting cursed.

After:

Directly inspect whether the sandbox is denying the path, binary, or network behavior you need.

Difference you should notice:

You stop debugging imagined build failures and start debugging the actual boundary.

## Tip 16: Use profiles for repeatable safety modes

Put your repeatable modes in `~/.codex/config.toml` so launching Codex is not a memory game.

Example:

```toml
[profiles.readonly]
sandbox_mode = "read-only"
approval_policy = "on-request"

[profiles.agent]
sandbox_mode = "workspace-write"
approval_policy = "never"

[profiles.review]
sandbox_mode = "read-only"
approval_policy = "never"
model_reasoning_effort = "high"
```

Then use:

```bash
codex --profile readonly
codex --profile agent
codex --profile review
```

Before:

You keep manually reconstructing launch settings and occasionally start in the wrong mode.

After:

Your most common operating shapes have names.

Difference you should notice:

Less launch drift, fewer accidental over-permissioned sessions.

## Tip 17: Use `-c` overrides for one-off experiments

Do not edit config files every time you want to try one setting.

Examples:

```bash
codex -c sandbox_mode='"read-only"'
codex -c model_reasoning_effort='"high"'
codex -c 'features.multi_agent=true'
```

This is perfect for controlled experiments:

- "Does high reasoning help on this repo review?"
- "Does read-only improve planning quality here?"
- "Does the multi-agent feature pay off on this triage task?"

Before:

Config churn or forgotten local tweaks.

After:

Cheap, explicit experiments that disappear when the command ends.

Difference you should notice:

More learning, less config debt.

## Tip 18: Run risky tasks in phases instead of giving full access up front

One of the best permission patterns is staged execution:

1. `read-only` to inspect and plan
2. `workspace-write` to edit and run narrow checks
3. temporary elevation only if the task actually needs it

That is where `/permissions` earns its keep:

```text
/permissions
```

Before:

You choose one permission shape for the whole task and hope it was the right call.

After:

You treat permissions like a phased deployment.

Concrete story:

A migration run may spend 30 minutes in read-only discovery, 20 minutes doing local package edits, and only 2 minutes with elevated permissions to run a repo-wide generation step. The right question is not "what should I start with?" It is "what is the minimum permission for this phase?"

Difference you should notice:

More control without giving up momentum.

## Tip 19: Keep explanation work out of implementation threads

Mixed-mode threads are a hidden tax.

If the thread is doing production work, do not stop in the middle to ask for a tutorial, language explanation, or architecture debate. Put that in `/side`, a new thread, or another session.

Implementation threads should keep one job:

- inspect
- edit
- verify
- report

Before:

One thread that jumps between fixing a retry bug and explaining Rust lifetimes.

After:

One thread for the bug, one side thread for the explanation.

Difference you should notice:

The implementation thread keeps its execution memory instead of filling with unrelated teaching turns.

## Tip 20: Use forks to run design A and design B, then compare diffs

`/fork` gets much more useful when you treat it as an experiment harness instead of a convenience feature.

Use it when you have two credible approaches:

```text
/fork
```

Then make each thread produce:

- a narrow implementation
- the verifier result
- the diff
- the tradeoff summary

Before:

You argue with one long thread about abstract design tradeoffs.

After:

You ask each branch to survive contact with the repo and then compare.

Prompt pattern:

> Branch A should use a local helper. Branch B should inline the logic. Both must keep behavior identical and run `pnpm test coupons`.

Difference you should notice:

Decisions get made on diffs and verifier results instead of vibes.

## Tip 21: Write handoff files before context gets stale

Long tasks fail when state lives only in chat.

Ask Codex to write a file like `HANDOFF.md` or `STATUS.md` with:

- goal
- current state
- files changed
- commands run
- failures encountered
- exact next steps

Good prompt:

> Create `STATUS.md` for the next session. Assume the next Codex thread has no transcript. Include the current blocker, commands already run, and the next three likely moves.

Before:

You reopen the repo tomorrow and spend 20 minutes reloading context.

After:

The session restarts from a durable artifact.

Difference you should notice:

Much less re-exploration and fewer duplicated dead ends.

## Tip 22: Turn `codex exec` into a real command in your toolchain

Once you start using `codex exec`, Codex stops being "the chat thing" and becomes a programmable interface.

Examples:

```bash
codex exec "summarize the top 5 risky areas in this repo"
codex exec "draft release notes for the last 10 commits" > release-notes.md
codex exec -o /tmp/review.md "review the current migration plan"
```

Before:

You only think of Codex as an interactive terminal session.

After:

You start reaching for it the way you reach for `jq`, `gh`, or a local script.

Difference you should notice:

The tool becomes composable and repeatable, not just conversational.

## Tip 23: Pipe exact context through stdin instead of asking Codex to guess

If you already have the exact input, give it directly.

Examples:

```bash
git diff main...HEAD | codex exec "Review this diff for regressions."
jq '.jobs[] | select(.status=="failed")' ci.json | codex exec "Summarize the failure pattern."
cat migration-errors.txt | codex exec "Cluster these failures by root cause."
```

Before:

You ask Codex to "look at my recent changes" in a messy working tree.

After:

You pipe the exact object it should reason about.

Difference you should notice:

The answer gets narrower and your automations get safer.

## Tip 24: Use `--json` when another program reads the run

If a script will consume the result, use structured events instead of scraping prose.

```bash
codex exec --json "summarize the repo structure" | jq
```

That gives you machine-readable output for things like:

- command runs
- file changes
- final messages
- usage events

Before:

You parse human text and pray the wording does not drift.

After:

You consume events meant for programs.

Difference you should notice:

Much less brittle automation.

## Tip 25: Use `--output-schema` when you need stable structure

If the downstream consumer is code, do not ask for a paragraph and parse it later.

Use a schema:

```bash
codex exec --output-schema risk-report.schema.json "Analyze migration risk."
```

Example schema fields:

- `summary`
- `risk_level`
- `findings[]`
- `recommended_next_commands[]`

Before:

Free-form prose that looks clear until you try to consume it in CI or another script.

After:

Guaranteed structure with types you can trust.

Difference you should notice:

You stop building regexes around model prose.

## Tip 26: Keep automation clean with ephemeral runs and config isolation

Automation should not inherit your weird personal setup by accident.

Useful flags:

```bash
codex exec --ephemeral "triage this repo"
codex exec --ignore-user-config "run with clean defaults"
codex exec --ignore-rules "skip local execpolicy rules in this controlled CI job"
```

Concrete situation:

A CI workflow should not fail because your laptop has a clever personal profile or a local rule file that never existed in CI.

Before:

Automation quietly depends on local setup.

After:

The run is explicit about what it does and does not inherit.

Difference you should notice:

Fewer "works on my machine" agent workflows.

## Tip 27: Do not automate a workflow until the manual version is reliable

The best practices doc says this directly in spirit, and the OSS maintenance writeup demonstrates it in practice. First get the workflow reliable manually. Then wrap it.

Before:

You automate a half-understood release check and now the failure is farther away from the human insight that could have fixed it.

After:

You can run the manual version cleanly, explain the steps, and then encode them.

Test for readiness:

- can a human run it twice?
- do the inputs and outputs stay stable?
- do you know what a failure means?

Difference you should notice:

Automation becomes a force multiplier, not a force multiplier for confusion.

## Tip 28: Save rerun artifacts for long or flaky batch workflows

One of the strongest ideas in the OSS maintenance writeup is not just "run lots of examples." It is "write rerun files so failures can be retried without rerunning everything."

That pattern is bigger than examples. Use it anywhere the workflow is long, flaky, or expensive:

- example suites
- integration tests
- migration batches
- docs audits
- release checks

Before:

The agent spends 40 minutes finding two failing cases and the next run starts from zero.

After:

It writes a rerun file with only the failing units.

Pseudo-shape:

```text
failed_examples.txt
failed_migrations.txt
failed_docs_checks.txt
```

Difference you should notice:

Retries become cheap and focused.

## Tip 29: Turn repeated workflows into skills

Skills are where real leverage starts to compound.

The strongest public examples are in the OpenAI Agents SDK repos, where recurring jobs like verification, docs sync, release review, example execution, and changeset validation are encoded as reusable workflows instead of long prompts.

Before:

Every recurring task is a bespoke paragraph typed into chat.

After:

The task has a named trigger and a documented workflow in `SKILL.md`.

Basic shape:

```text
.agents/skills/verify-api/SKILL.md
```

Difference you should notice:

The same repo workflow starts behaving consistently across different sessions and different people.

## Tip 30: Put scripts inside skills, not inside the prompt

A strong skill is not just instruction text. It can include scripts, references, and assets. That is the point.

Pattern:

- `SKILL.md` explains when to use the workflow
- `scripts/` does deterministic work
- `references/` holds heavy docs or examples
- `assets/` keeps diagrams or expected outputs

Before:

The prompt contains a 25-step procedure, shell snippets, and policy text all mixed together.

After:

The prompt just triggers the skill and the skill loads the right machinery.

Difference you should notice:

Less prompt bloat, better reuse, easier maintenance.

## Tip 31: Validate behavior against logs, not just exit codes

The OpenAI examples-auto-run workflow has a smart second layer: run the examples, capture stdout and stderr per example, then have Codex compare those logs against what the source code says should have happened.

That is much stronger than "process exited 0."

Use the same pattern for:

- CLI examples
- SDK tutorials
- migrations
- data pipelines
- smoke tests that talk to real systems

Before:

The script passed, but nobody checked whether the output was semantically right.

After:

Codex reads the logs and compares behavior to intent.

Difference you should notice:

You catch silent wrongness that exit codes miss.

## Tip 32: Use GitHub Actions when the same agent workflow should run in CI

If a workflow matters locally and in PRs, do not keep it trapped in your terminal.

The OSS maintenance writeup describes a strong shape:

- repo policy in `AGENTS.md`
- repo-local skills in `.agents/skills/`
- a Codex GitHub Action for the same workflow in CI

Before:

One person has a reliable local agent workflow that nobody else benefits from.

After:

The same workflow becomes part of team infrastructure.

Difference you should notice:

Less person-specific knowledge and fewer "only Sam knows how to run the smart check" situations.

## Tip 33: Build a small CLI for any internal workflow you repeat

This one is huge.

The official use cases page literally says to create a CLI Codex can use. If Codex keeps needing to check an admin API, fetch logs, refund a test invoice, or export a dataset, give it a composable command instead of making it click a UI forever.

Good examples:

```bash
internal-admin user lookup --email someone@example.com
internal-admin invoice refund --id inv_123 --dry-run
company-logs trace --request-id abc123 --json
feature-flags list --service checkout --json
```

Before:

The workflow exists only in tribal memory or in a fragile browser ritual.

After:

The workflow is a command with flags, dry-run behavior, and structured output.

Difference you should notice:

Agentic work becomes safer, faster, and more composable overnight.

## Tip 34: Use MCP only when the context is live, external, or authenticated

MCP is worth it when pasted context is the bottleneck:

- current docs
- live tickets
- authenticated GitHub or Linear state
- data outside the repo

Before:

You add servers because tools look cool.

After:

You add a server because it removes a real copy-paste loop or unlocks authenticated context.

Simple rule:

If the same job is already easy with a local CLI and a file, do that first.

Difference you should notice:

Your tool surface stays useful instead of becoming a junk drawer.

## Tip 35: Make browser or computer use produce evidence, not vibes

If Codex uses a browser or computer-use tool, make it return proof:

- exact route visited
- controls clicked
- visible error text
- console errors
- screenshot path

Prompt:

> Reproduce the bug in the browser. Do not edit code yet. Return the route, steps, visible error text, console errors, and screenshot path.

Before:

You get "I tested it and it seems broken around checkout."

After:

You get a mini bug report with evidence.

Difference you should notice:

UI automation stops feeling mystical and starts feeling auditable.

## Tip 36: Create a repo-specific verification skill

The OpenAI Agents SDK repos show the right idea here: verification is encoded as a skill, not left to memory.

That is the right move whenever validation has order or policy:

- format
- lint
- typecheck
- tests
- package-specific checks
- release metadata checks

Before:

Every session improvises what "verified" means.

After:

The repo has one reusable definition of verification.

Difference you should notice:

People stop arguing about whether the task was "properly checked" because the workflow is visible.

## Tip 37: Create a repo-specific docs sync skill

Docs drift is a perfect Codex job if you make it explicit.

The Agents SDK repos use a docs-sync style workflow that audits documentation against code and finds outdated or missing material. That is much better than asking an agent to "improve the docs."

Better target:

- compare code to docs
- list mismatches
- patch only the mismatches
- show the diff

Before:

Open-ended doc polishing with vague scope.

After:

A diff-driven audit against the actual source.

Difference you should notice:

Less marketing fluff, more factual correction.

## Tip 38: Use a review checklist file when your team argues about quality

If every code review turns into the same debate, write the rubric down and reference it from `AGENTS.md`.

Examples:

- behavioral regressions
- missing tests
- migration notes
- public API compatibility
- security-sensitive patterns

Before:

Each reviewer brings a different unspoken rubric.

After:

Codex and humans can review against a shared checklist.

Difference you should notice:

Review comments become more consistent and easier to act on.

## Tip 39: Keep changes small enough to survive review and CI

A January 2026 study of 33,000 agent-authored PRs found that unmerged PRs were more likely to touch more files, be larger, and fail CI. That lines up with what most people already feel in practice: broad diffs are where trust goes to die.

Prompt pattern:

> Keep the diff as small as possible. Do not opportunistically refactor nearby code unless it is required for the fix.

Before:

An agent fixes the bug and "helps" by renaming utilities, reformatting neighbors, and cleaning adjacent modules.

After:

The patch mostly contains the thing you asked for.

Difference you should notice:

Reviewers get calmer, CI gets simpler, and blame is easier to assign when something breaks.

## Tip 40: Ask Codex to stop after a few repair attempts and explain the blocker

Infinite perseverance is not intelligence.

Use a bound:

> Try up to three repair loops. If the failure persists, stop, summarize the blocker, and tell me whether the problem looks like test flakiness, environment setup, or a wrong hypothesis.

Before:

Long silent burn cycles that spend tokens and time without changing the underlying theory.

After:

A bounded retry loop and a forced diagnosis.

Difference you should notice:

Less invisible thrash and better handoffs when the task really does need a human nudge.

## Tip 41: Use subagents for parallel reads, not parallel thrash

The subagents docs are blunt about the tradeoff: they help by moving noisy exploration out of the main thread and running bounded work in parallel. They are best for read-heavy jobs like exploration, tests, triage, and summarization.

Good use:

> Spawn one agent for security review, one for test gaps, and one for request-flow tracing. Wait for all three and summarize disagreements.

Before:

You throw subagents at a vague problem and hope the system becomes magically smarter.

After:

Each subagent has a specific read-heavy job with a clear output.

Difference you should notice:

The main thread stays cleaner and the parallelism actually returns usable material.

## Tip 42: Give subagents file ownership when they write

If parallel agents will edit code, give them explicit boundaries.

Example:

> Agent 1 owns `packages/api`. Agent 2 owns `packages/web`. Agent 3 owns docs only. Report conflicts instead of editing outside your area.

Before:

Parallel write workers all touch shared files and the main benefit of parallelism gets eaten by merge noise.

After:

Each worker has a defined write surface and a rule for conflicts.

Difference you should notice:

Parallel edits become reviewable instead of chaotic.

## Tip 43: Use worktrees when parallel threads touch real code

Conversation forks are not enough when the code itself is diverging.

Use worktrees:

```bash
git worktree add ../myrepo-auth -b codex-auth
git worktree add ../myrepo-ui -b codex-ui
```

Before:

Multiple live threads changing the same checkout and stepping on each other.

After:

Separate directories, branches, dependencies, and diffs.

Diagram:

```mermaid
flowchart LR
  A[main repo] --> B[worktree auth]
  A --> C[worktree ui]
  B --> D[Codex session A]
  C --> E[Codex session B]
```

Difference you should notice:

Parallel work starts feeling intentional instead of improvised.

## Tip 44: Use Codex as a second reviewer on every meaningful diff

This is a boring but very high ROI habit.

After your own read and the narrow verification, run a Codex review with a strong rubric:

```bash
codex review --uncommitted "Focus on regressions, missing tests, and risky assumptions. Ignore style unless it changes behavior."
```

Before:

You use Codex mostly for generation and leave review quality on the table.

After:

You use it as an adversarial second pass.

Difference you should notice:

It catches blind spots that generation mode will not volunteer.

## Tip 45: Use Codex for release diff review, not just code generation

One of the strongest public skill patterns is release review: compare the previous release tag to the candidate, then inspect for behavior changes, migration notes, missing docs, and compatibility risk.

Prompt it like an actual gate:

> Diff `v1.8.2...HEAD`. Find public behavior changes, missing migration notes, API compatibility risks, and anything the release notes should mention.

Before:

The last review before release is basically "take one last look."

After:

The agent reviews a concrete release diff with a concrete rubric.

Difference you should notice:

Release review becomes an engineering workflow, not a vibe check.

## Tip 46: Keep a personal Codex lab with canary tasks and prune it

Strong Codex users end up with:

- `~/.codex/AGENTS.md`
- `~/.codex/config.toml`
- a few trusted skills
- a few scripts around `codex exec`
- a scratch repo for experiments

Add a few canary tasks that tell you if your setup still works:

- one verifier run
- one `codex exec --json` automation
- one skill-triggered workflow
- one browser or connector task if you rely on those

Before:

You discover a broken setup during a real migration or a hot production fix.

After:

You find regressions in a 5-minute canary repo.

Difference you should notice:

Less surprise and less attachment to stale setup.

That pruning matters. Old profiles, noisy skills, and dead MCP servers quietly rot quality.

## Tip 47: Turn hard problems into scored improvement loops

The Codex use cases page explicitly recommends scored loops for difficult problems, and the research direction points the same way. Long, ambiguous work improves when there is an objective function and iteration.

Examples:

- bug reproduction rate
- eval score
- benchmark pass rate
- failing test count
- visual diff score

Before:

You tell Codex to "keep improving" without saying what better means.

After:

You give it a score to push on.

Prompt pattern:

> The goal is to reduce failing cases in `fixtures/bad_inputs.jsonl`. Each iteration must report the new failure count and the delta from the previous run.

Difference you should notice:

Hard work becomes measurable and the model stops wandering between unrelated notions of improvement.

## Keep logs, diffs, and artifacts as first-class outputs

The best public Codex workflows do not just produce code. They produce evidence:

- diffs
- logs
- rerun files
- review notes
- status docs
- structured reports

That is why stronger community skill repos separate prompts from scripts, references, and outputs. The agent should leave behind artifacts another human or agent can inspect.

If the only thing you keep is the chat, you are throwing away most of the leverage.

## References

- Research notes for this rewrite: [RESEARCH.md](/Users/kwun/pj/codex-tips/RESEARCH.md)
- Codex best practices: https://developers.openai.com/codex/learn/best-practices
- `AGENTS.md` guide: https://developers.openai.com/codex/guides/agents-md
- Codex subagents: https://developers.openai.com/codex/concepts/subagents
- Codex use cases: https://developers.openai.com/codex/use-cases
- Run long horizon tasks with Codex: https://developers.openai.com/blog/run-long-horizon-tasks-with-codex
- Using skills to accelerate OSS maintenance: https://developers.openai.com/blog/skills-agents-sdk
- Open source Codex repo: https://github.com/openai/codex
- OpenAI Agents Python skills: https://github.com/openai/openai-agents-python/tree/main/.agents/skills
- OpenAI Agents JS skills: https://github.com/openai/openai-agents-js/tree/main/.agents/skills
- `feiskyer/codex-settings`: https://github.com/feiskyer/codex-settings
- `ComposioHQ/awesome-codex-skills`: https://github.com/ComposioHQ/awesome-codex-skills
- `jdrhyne/agent-skills`: https://github.com/jdrhyne/agent-skills
- Where Do AI Coding Agents Fail? https://arxiv.org/abs/2601.15195
- Do AI Coding Agents Log Like Humans? https://arxiv.org/abs/2604.09409
- SWE-EVO: https://arxiv.org/abs/2512.18470
