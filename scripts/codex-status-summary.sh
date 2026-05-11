#!/usr/bin/env bash
set -euo pipefail

echo "Codex version:"
codex --version

echo
echo "Config:"
if [ -f "$HOME/.codex/config.toml" ]; then
  sed -n '1,220p' "$HOME/.codex/config.toml"
else
  echo "No ~/.codex/config.toml found"
fi

echo
echo "Installed MCP servers:"
codex mcp list || true

echo
echo "Feature flags:"
codex features list || true

