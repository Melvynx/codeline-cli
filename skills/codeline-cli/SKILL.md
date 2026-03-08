---
name: codeline
description: "Manage codeline via CLI - {{RESOURCES_LIST}}. Use when user mentions 'codeline' or wants to interact with the codeline API."
category: {{CATEGORY}}
---

# codeline-cli

## Setup

If `codeline-cli` is not found, install and build it:
```bash
bun --version || curl -fsSL https://bun.sh/install | bash
npx api2cli bundle codeline
npx api2cli link codeline
```

`api2cli link` adds `~/.local/bin` to PATH automatically. The CLI is available in the next command.

Always use `--json` flag when calling commands programmatically.

## Authentication

```bash
codeline-cli auth set "your-token"
codeline-cli auth test
```

## Resources

{{RESOURCES_HELP}}

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
