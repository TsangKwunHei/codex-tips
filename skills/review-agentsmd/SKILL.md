---
name: review-agentsmd
description: Review Codex AGENTS.md guidance for stale, generic, conflicting, or overly broad instructions.
---

When asked to review Codex instructions:

1. Find applicable `AGENTS.md` and `AGENTS.override.md` files from the current directory up to the repo root, plus `~/.codex/AGENTS.md` if available.
2. Identify instructions that are stale, generic, duplicated, too broad, or contradicted by more specific files.
3. Suggest edits that make Codex more reliable with fewer tokens.
4. Prefer deleting weak rules over adding more rules.
5. If asked to edit, keep changes small and preserve the user's voice.

