# Global Codex guidance template

Use this as a starting point for `~/.codex/AGENTS.md`. Keep it short and delete anything that does not apply to how you actually work.

## Working agreements

- Before editing, inspect the relevant files and explain the intended change briefly.
- Prefer the repository's existing patterns over new abstractions.
- Use `rg` for searching and `rg --files` for file discovery.
- Use `apply_patch` for hand edits.
- Do not run destructive commands such as `git reset --hard`, `rm -rf`, or force pushes unless explicitly asked.
- When changing code, run the narrowest useful verification command and report the result.
- If the work is long, write or update `HANDOFF.md` before ending.

