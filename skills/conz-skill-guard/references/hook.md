# Optional Bash hook

Use this guide to enable command checks separately from a skill audit. Installing Conz FDE leaves hooks disabled.

Keep a reviewed copy of the skill in a stable location outside repositories the agent can edit. Use absolute paths for Node.js and [pre-tool-use.mjs](../scripts/pre-tool-use.mjs), with [rules.mjs](../scripts/rules.mjs) alongside the script. Merge this entry into the existing `hooks.PreToolUse` array in [Codex hooks.json](https://learn.chatgpt.com/docs/hooks#pretooluse) or [Claude Code settings.json](https://code.claude.com/docs/en/hooks#pretooluse). Replace both example paths and preserve unrelated entries.

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "^Bash$",
      "hooks": [{
        "type": "command",
        "command": "\"/absolute/path/to/node\" \"/absolute/path/to/conz-skill-guard/scripts/pre-tool-use.mjs\""
      }]
    }]
  }
}
```

Test the script from the trusted skill folder before enabling it. This example sends only JSON to the hook.

```sh
printf '%s\n' '{"tool_name":"Bash","tool_input":{"command":"npx skills add example/demo"}}' | node scripts/pre-tool-use.mjs
echo "$?"
```

Expect a block with exit 2. Replacing the command string with `git status` should produce exit 0. After enabling, check the host's active hooks and use a harmless quoted example such as `echo "npx skills add example/demo"` to confirm it blocks a matching string. Remove only this entry to disable it.

The hook checks Bash command text for direct skill installs and selected risk patterns. This includes legitimate local installs and quoted examples. Review a blocked action manually. A malformed Bash payload returns 2. Other tools are outside its scope. The hook cannot inspect commands inside a referenced script or enforce isolation. Keep host permissions and sandboxing in place.
