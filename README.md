# Unslop UI

This is my personal adaptation of @gkurttech’s *How to unslop your UI* video series on X. It also incorporates some details from [0x-70da’s `unslop-ui` skill](https://github.com/0x-70da/agent-skills/tree/main/skills/unslop-ui).

I wanted agents to apply the [40 design checks](skills/unslop-ui/SKILL.md) **from the first UI request**, without a slash command or a separate cleanup pass. The installer adds them to the agent’s startup instructions. They cover desktop web, mobile web, and mobile apps without prescribing a visual style.

## Install

You need Node.js (tested with Node 22). No `npm install` is required. Choose **global** for all your projects or **project** for just one. Start a **new session** after installing.

### Install directly from GitHub without cloning

On macOS or Linux, paste this into Bash or Zsh. It downloads the current `main` branch into a temporary directory, runs the installer for **OpenCode**, then removes the download.

```sh
(
  set -e
  dir=$(mktemp -d)
  trap 'rm -rf -- "$dir"' EXIT
  curl -fsSL https://github.com/linuxct/unslop-design-language-skill/archive/refs/heads/main.tar.gz -o "$dir/skill.tar.gz"
  tar -xzf "$dir/skill.tar.gz" -C "$dir" --strip-components=1
  node "$dir/install.mjs" --global opencode
)
```

- For other agents, change `opencode` on the `node` line. For example, use `--global omp claude codex` for all three.
- For one project, run the block from that project's root and omit `--global`.
- Add `--dry-run` to the `node` line to preview which files would change.

On Windows, or to inspect the installer before running it, [download the ZIP](https://github.com/linuxct/unslop-design-language-skill/archive/refs/heads/main.zip), extract it, and open a terminal in the folder containing `install.mjs`.

### Install globally from a local copy

Run the command for your agent from the folder containing `install.mjs`.

| Agent | Command |
| --- | --- |
| OpenCode | `node install.mjs --global opencode` |
| Oh My Pi | `node install.mjs --global omp` |
| Pi | `node install.mjs --global pi` |
| Claude Code | `node install.mjs --global claude` |
| Codex | `node install.mjs --global codex` |
| Gemini CLI | `node install.mjs --global gemini` |

For OpenCode, the default global file is `~/.config/opencode/AGENTS.md`. If you set `XDG_CONFIG_HOME`, the installer uses `$XDG_CONFIG_HOME/opencode/` instead.

You can install for several agents at once:

```sh
node install.mjs --global omp claude codex
```

### Install for one project

Run the installer **from the root of the project you want to configure**, without `--global`. For example, to use OpenCode in that project only:

```sh
node ~/Dev/unslop-design-language-skill/install.mjs opencode
```

Adjust the path to your copy of this repository. For another agent, replace `opencode` with `omp`, `pi`, `claude`, `codex`, or `gemini`. These additional targets are project-only:

| Tool | Command |
| --- | --- |
| Cursor | `node ~/Dev/unslop-design-language-skill/install.mjs cursor` |
| GitHub Copilot | `node ~/Dev/unslop-design-language-skill/install.mjs copilot` |
| Any agent that reads `AGENTS.md` | `node ~/Dev/unslop-design-language-skill/install.mjs agents` |

OpenCode, Codex, and Pi normally share the project's `AGENTS.md`. Removing the rules from a shared file affects every agent that reads it.

### Other harnesses

Run this from the root of this repository:

```sh
node install.mjs --print
```

Paste the output into your tool's **persistent instructions** or **always-on rules**, not a chat message. This method doesn't edit any files. To update or remove the rules, edit the pasted text in that tool.

## Update or remove

The installer copies the rules. To update, rerun the GitHub block above, or refresh your local copy and repeat the original install command. Only the marked section is replaced; surrounding instructions are preserved.

To uninstall, add `--remove` to your original command, keeping the same scope and agent names. For example, to remove the global OpenCode rules:

```sh
node install.mjs --global --remove opencode
```

Start a new session after updating or removing the rules.
