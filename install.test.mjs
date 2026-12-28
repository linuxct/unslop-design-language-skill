import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('./install.mjs', import.meta.url));
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'ui-rules-'));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  const path = name => join(root, name);
  const cwd = path('workspace');
  mkdirSync(cwd);
  const env = { HOME: root, USERPROFILE: root, SystemRoot: process.env.SystemRoot };
  const run = (...args) => execFileSync(process.execPath, [installer, ...args], { cwd, env, stdio: 'pipe' });
  return { path, run };
}

test('shared project instructions survive installation, repeat installation and removal byte for byte', t => {
  const { path, run } = fixture(t);
  const file = path('workspace/AGENTS.md');
  const original = '\uFEFF# Existing\r\n\r\nKeep localized labels: Sí';
  writeFileSync(file, original);
  const clients = ['codex', 'pi', 'opencode'];
  run(...clients);
  const installed = readFileSync(file, 'utf8');
  assert.ok(installed.startsWith(original));
  assert.equal(installed.match(/unslop-ui:begin/g)?.length, 1);
  run(...clients);
  assert.equal(readFileSync(file, 'utf8'), installed);
  run('--remove', ...clients);
  assert.equal(readFileSync(file, 'utf8'), original);
});

test('an occupied rule file prevents a partial multi-client installation', t => {
  const { path, run } = fixture(t);
  mkdirSync(path('.claude/rules'), { recursive: true });
  const file = path('.claude/rules/unslop-ui.md');
  writeFileSync(file, 'Personal instructions');
  assert.throws(() => run('--global', 'codex', 'claude'), /unrelated rule/);
  assert.equal(readFileSync(file, 'utf8'), 'Personal instructions');
  assert.equal(existsSync(path('.codex/AGENTS.md')), false);
});

test('personal installation respects active overrides, the project and later edits', t => {
  const { path, run } = fixture(t);
  mkdirSync(path('.codex'));
  const file = path('.codex/AGENTS.override.md');
  writeFileSync(file, 'First rule');
  run('--global', 'codex');
  assert.ok(readFileSync(file, 'utf8').includes('unslop-ui:begin'));
  writeFileSync(file, 'Later rule\n', { flag: 'a' });
  run('--global', '--remove', 'codex');
  assert.equal(readFileSync(file, 'utf8').trim(), 'First rule\n\nLater rule');
  assert.equal(existsSync(path('.codex/AGENTS.md')), false);
  assert.equal(existsSync(path('workspace/AGENTS.md')), false);
});
