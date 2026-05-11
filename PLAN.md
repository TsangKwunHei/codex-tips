# Plan for 48 Codex tips

This is the planned zero-to-hero arc for the main README. The goal is not to say "use Codex on your code" in 48 different ways. The goal is to teach the parts of Codex that are easy to miss: config layering, sandboxing, AGENTS.md precedence, non-interactive mode, JSONL automation, subagents, skills, hooks, MCP/apps, review loops, and the practical workflows that fall out of those features.

## Beginner: get oriented

1. Install Codex in the form you can update and debug.
2. Learn the four places Codex can run: CLI, IDE, app, and web.
3. Start every serious task from a Git repo.
4. Use `/status` as your first debugging tool.
5. Learn the handful of slash commands that change the session.
6. Use `/diff` before you ask "what changed?"
7. Use `/copy`, `pbcopy`, and files to get clean output out.
8. Use voice input for large prompts and code review notes.

## Foundations: context and instructions

9. Treat `AGENTS.md` as the Codex version of durable team memory.
10. Understand global, project, and nested `AGENTS.md` precedence.
11. Use `AGENTS.override.md` for temporary instruction experiments.
12. Keep `AGENTS.md` short enough to actually matter.
13. Use `/init` to scaffold, then edit it down.
14. Use absolute paths and `/mention` when the task spans folders.
15. Keep context fresh with `/new`, `/clear`, `/compact`, `/fork`, and `/side`.
16. Write handoff files when a task is longer than one context window.

## Control: permissions and configuration

17. Separate sandboxing from approvals in your head.
18. Pick the right sandbox for the job.
19. Use `--add-dir` and writable roots instead of starting from a giant root.
20. Use profiles for repeatable modes.
21. Use CLI `-c` overrides for one-off experiments.
22. Use `/permissions` mid-session instead of restarting.
23. Audit `danger-full-access` and keep it inside containers.
24. Use `codex sandbox` to test what a command can really do.

## Execution loops

25. Ask Codex to complete the write-test-read loop.
26. Build task-specific verification commands before implementation.
27. Use manual exponential backoff for CI and long builds.
28. Use `codex review` as a second pass, not as a replacement for tests.
29. Use `codex exec` for repeatable non-interactive jobs.
30. Use `--json` and `--output-schema` when another program reads the result.
31. Use `--ephemeral`, `--ignore-user-config`, and `--ignore-rules` for clean automation.
32. Use `codex apply` only after reviewing generated diffs.

## Tools and integrations

33. Add MCP servers only when they replace real manual work.
34. Prefer small internal CLIs over fragile browser automation.
35. Use apps/connectors for authenticated systems.
36. Make browser and computer use prove what it saw.
37. Turn repeated workflows into skills.
38. Package reusable skills as plugins.
39. Use hooks for deterministic guardrails.
40. Use notifications and statusline/title fields so long tasks do not disappear.

## Advanced work

41. Use subagents only for independent parallel work.
42. Give subagents ownership boundaries.
43. Create custom agents for real roles, not personalities.
44. Use worktrees for parallel branches and agent isolation.
45. Use Codex as an MCP server for another agent.
46. Use local providers and OSS mode for private or low-cost experiments.
47. Mine local history and logs carefully for your own workflow research.
Closing note. Keep a personal Codex lab and periodically retire bad rules.
