# Useful with: codex exec --json "task" | jq -r -f templates/extract-jsonl.jq

select(.type == "item.completed")
| .item
| if .type == "agent_message" then
    {type, text}
  elif .type == "command_execution" then
    {type, command, status}
  elif .type == "file_change" then
    {type, path, status}
  else
    empty
  end

