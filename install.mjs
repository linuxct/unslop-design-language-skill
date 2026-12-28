import { lstatSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const { values, positionals: agents } = parseArgs({
  allowPositionals: true,
  options: {
    global: { type: 'boolean', short: 'g' },
    remove: { type: 'boolean' },
    'dry-run': { type: 'boolean' },
    print: { type: 'boolean' },
    help: { type: 'boolean', short: 'h' },
  },
});
const source = readFileSync(new URL('./skills/unslop-ui/SKILL.md', import.meta.url), 'utf8');
const body = source.replaceAll('\r\n', '\n').replace(/^---\n[\s\S]*?\n---\n/, '').trim();
if (values.print) {
  console.log(body);
  process.exit(0);
}
if (values.help || !agents.length) {
  console.log(`Usage: node install.mjs [--global] [--dry-run] [--remove] <agent> ...
  Personal or current project: claude codex omp pi opencode gemini
  Current project only:        agents (AGENTS.md) cursor copilot
  --global, -g                 Apply to all projects for the selected agents
  --dry-run                    Show which files would change without editing
  --print                      Output plain instructions for other clients

Installs the UI requirements as startup instructions, not a command.
Run again to update. --remove removes only this installer's marked section.
Start a new session after changing the rules.`);
  process.exit(values.help ? 0 : 1);
}

const home = homedir();
const { env } = process;
const profile = env.OMP_PROFILE || env.PI_PROFILE;
const ompHome = profile ? join(home, '.omp', 'profiles', profile, 'agent') : join(home, '.omp', 'agent');
const globalDirs = {
  claude: env.CLAUDE_CONFIG_DIR || join(home, '.claude'),
  codex: env.CODEX_HOME || join(home, '.codex'),
  omp: env.PI_CODING_AGENT_DIR || ompHome,
  pi: env.PI_CODING_AGENT_DIR || join(home, '.pi', 'agent'),
  opencode: join(env.XDG_CONFIG_HOME || join(home, '.config'), 'opencode'),
  gemini: join(home, '.gemini'),
};

function destination(agent) {
  if (values.global && !Object.hasOwn(globalDirs, agent)) throw Error(`No global target for ${agent}`);
  const dir = values.global ? globalDirs[agent] : process.cwd();
  switch (agent) {
    case 'omp': return resolve(dir, values.global ? '' : '.agents', 'rules/unslop-ui.md');
    case 'claude': return resolve(dir, values.global ? '' : '.claude', 'rules/unslop-ui.md');
    case 'cursor': return resolve(dir, '.cursor/rules/unslop-ui.mdc');
    case 'copilot': return resolve(dir, '.github/copilot-instructions.md');
    case 'gemini': return resolve(dir, 'GEMINI.md');
    case 'codex':
    case 'pi':
    case 'opencode':
    case 'agents': {
      const file = resolve(dir, 'AGENTS.md');
      const override = resolve(dir, 'AGENTS.override.md');
      if ((agent === 'codex' || agent === 'pi') && lstatSync(override, { throwIfNoEntry: false })) return override;
      if (agent === 'pi' || agent === 'opencode') {
        // Preserve the active fallback instead of shadowing its instructions with a new file.
        const candidates = agent === 'pi' ? ['AGENTS.md', 'AGENTS.MD', 'CLAUDE.md', 'CLAUDE.MD'] : ['AGENTS.md', 'CLAUDE.md'];
        for (const name of candidates) {
          const candidate = resolve(dir, name);
          if (lstatSync(candidate, { throwIfNoEntry: false })) return candidate;
        }
      }
      return file;
    }
    default: throw Error(`Unknown agent: ${agent}. See --help.`);
  }
}

const begin = '<!-- unslop-ui:begin -->';
const end = '<!-- unslop-ui:end -->';
function plan(file, agent) {
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (stat && !stat.isFile()) throw Error(`Not a regular file: ${file}`);
  const text = stat ? new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(readFileSync(file)) : '';
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const frontmatter = agent === 'omp' || agent === 'cursor' ? `---${eol}alwaysApply: true${eol}---${eol}` : '';
  const dedicated = !!frontmatter || agent === 'claude';
  const block = [begin, body.replaceAll('\n', eol), end, ''].join(eol);
  const start = text.indexOf(begin);
  const stop = text.indexOf(end);
  let next;
  if (start === -1 && stop === -1) {
    if (values.remove) return;
    if (dedicated && text) throw Error(`Refusing to overwrite an unrelated rule: ${file}`);
    next = (stat && !dedicated ? text + eol.repeat(2) : frontmatter) + block;
  } else {
    if (start < 0 || stop < start || start !== text.lastIndexOf(begin) || stop !== text.lastIndexOf(end)) {
      throw Error(`Ambiguous unslop-ui markers in ${file}`);
    }
    const before = text.slice(0, start);
    const after = text.slice(stop + end.length).replace(/^\r?\n/, '');
    if (dedicated && before !== frontmatter) throw Error(`Modified rule header in ${file}`);
    if (!values.remove) next = before + block + after;
    else if (before === frontmatter && !after) next = null;
    else if (!after && before.endsWith(eol.repeat(2))) next = before.slice(0, -2 * eol.length);
    else next = before + after;
  }
  if (next !== text) return { file, next, mode: stat?.mode };
}

// Validate every target before touching any. Several clients share the same project file.
const targets = new Map(agents.map(agent => [destination(agent), agent]));
const changes = [...targets].map(([file, agent]) => plan(file, agent)).filter(Boolean);
if (!changes.length) console.log('No changes needed.');
for (const { file, next, mode } of changes) {
  console.log(`${values['dry-run'] ? 'Would ' : ''}${values.remove ? 'remove from' : 'install in'} ${file}`);
  if (values['dry-run']) continue;
  if (next === null) {
    unlinkSync(file);
    continue;
  }
  mkdirSync(dirname(file), { recursive: true });
  const temp = `${file}.unslop-ui-${process.pid}`;
  writeFileSync(temp, next, { flag: 'wx', mode });
  renameSync(temp, file);
}
