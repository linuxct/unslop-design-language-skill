# Unslop UI

This is my personal adaptation of [0x-70da’s `unslop-ui` skill](https://github.com/0x-70da/agent-skills/tree/main/skills/unslop-ui), based on @gkurttech’s *How to unslop your UI* series.

I wanted agents to apply the [40 design checks](skills/unslop-ui/SKILL.md) **from the first UI request**, without a slash command or a separate cleanup pass. The installer adds them to the agent’s startup instructions. They cover desktop web, mobile web, and mobile apps without prescribing a visual style.

## Install globally

You need Node.js (tested with Node 22). No `npm install` is required. From the root of this repository, run:

```sh
node install.mjs --global omp claude codex
```

Start a **new session** in Oh My Pi, Claude Code, or Codex. The rules now apply across your projects. Add `--dry-run` to preview which files would change before installing.

Use any combination of `omp`, `claude`, `codex`, `pi`, `opencode`, and `gemini`.

## Install for one project

Instead of `--global`, run the installer **from the project you want to configure**. Adjust the path to your copy of this repository:

```sh
node ~/Dev/unslop-design-language-skill/install.mjs omp claude codex
```

Project installs also support `cursor`, `copilot`, and `agents` (for tools that read `AGENTS.md`). For other tools, run `node install.mjs --print` from this repository and paste the output into their persistent instructions.

## Update or remove

The installer copies the rules. After updating this repository, rerun the same install command to refresh them. It replaces only its marked section and preserves surrounding instructions.

To remove the global installation above, run this from the repository root:

```sh
node install.mjs --global --remove omp claude codex
```

For a project install, add `--remove` to the original project command. Start a new session after updating or removing the rules.
