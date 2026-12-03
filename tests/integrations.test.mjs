import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

function manifest(path) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
}

test('native packages share the same identity and release version', () => {
  const portable = manifest('../plugin.json');
  assert.equal(portable.name, 'conz-fde');

  for (const path of [
    '../.antigravity-plugin/plugin.json',
    '../.claude-plugin/plugin.json',
    '../.cursor-plugin/plugin.json',
    '../.kimi-plugin/plugin.json',
    '../gemini-extension.json',
    '../package.json',
  ]) {
    const adapter = manifest(path);
    assert.equal(adapter.name, portable.name, path);
    assert.equal(adapter.version, portable.version, path);
  }
});

test('marketplaces and adapters use the repository root and shared skills', () => {
  const [codex] = manifest('../.agents/plugins/marketplace.json').plugins;
  const [claude] = manifest('../.claude-plugin/marketplace.json').plugins;
  assert.equal(codex.name, 'conz-fde');
  assert.equal(claude.name, 'conz-fde');
  assert.deepEqual(codex.source, { source: 'local', path: './' });
  assert.equal(claude.source, './');

  assert.equal(manifest('../.cursor-plugin/plugin.json').skills, './skills/');
  assert.equal(manifest('../.kimi-plugin/plugin.json').skills, './skills/');
  assert.deepEqual(manifest('../package.json').pi.skills, ['./skills']);
});
