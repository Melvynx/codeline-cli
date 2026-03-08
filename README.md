# codeline-cli

CLI for the codeline API. Made with [api2cli.dev](https://api2cli.dev).

## Install

```bash
npx api2cli install <user>/codeline-cli
```

This clones the repo, builds the CLI, links it to your PATH, and installs the AgentSkill to your coding agents.

## Install AgentSkill only

```bash
npx skills add <user>/codeline-cli
```

## Usage

```bash
codeline-cli auth set "your-token"
codeline-cli auth test
codeline-cli --help
```

## Resources

Run `codeline-cli --help` to see available resources.

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
