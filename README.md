# Unslop UI

This is my personal adaptation of @gkurttech’s *How to unslop your UI* video series on X. It also incorporates some details from [0x-70da’s `unslop-ui` skill](https://github.com/0x-70da/agent-skills/tree/main/skills/unslop-ui).

The [40 design checks](skills/unslop-ui/SKILL.md) apply from the first UI request, not just during a cleanup pass. They cover desktop web, mobile web, and mobile apps without prescribing a visual style.

## Install

With Node.js and npm installed, run the command for your agent. No manual clone needed.

### Claude Code

```sh
npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a claude-code
```

### OpenCode

```sh
npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a opencode
```

### Codex

```sh
npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a codex
```

### Pi and Oh My Pi

```sh
npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a pi
```

Oh My Pi reads the same `~/.agents/skills/` directory as Pi. Use `-a pi`, not `-a omp`.

### Other agents

| Agent | Global install |
| --- | --- |
| Gemini CLI | `npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a gemini-cli` |
| Cursor | `npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a cursor` |
| GitHub Copilot | `npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a github-copilot` |

For [other supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), replace the name after `-a`. You can also install for several agents at once:

```sh
npx skills add linuxct/unslop-design-language-skill --skill unslop-ui -g -a claude-code codex opencode pi
```

`-g` installs across projects. For a single project, run the command from its root without `-g`. Start a new session after installing.

## Update or remove

- Update: `npx skills update unslop-ui -g`
- Remove: `npx skills remove unslop-ui -g`

## Do I need to invoke it?

No. The skill tells agents to use it for ordinary UI work. The agent still decides when to load it.

<details>
<summary>Optional: load all 40 checks at startup instead</summary>

The Skills CLI installs a discoverable skill. If you want the full rules in every session without relying on skill selection, [download the ZIP](https://github.com/linuxct/unslop-design-language-skill/archive/refs/heads/main.zip), extract it, and run the standalone installer from the extracted folder:

```sh
node install.mjs --global omp claude codex opencode pi
```

Choose only the agents you use. This installer uses its own names (`omp` for Oh My Pi, `claude` for Claude Code). Run `node install.mjs --help` for all targets. Use `--dry-run` to preview changes or `--remove` to remove its rules. These startup instructions are separate from the Skills CLI installation.

</details>
