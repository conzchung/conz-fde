import { mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { directory, stat } from './files.mjs';

const sharedPath = '~/.codex/skills';

function readConfig(file) {
  const info = stat(file);
  if (!info) return null;
  if (!info.isFile()) throw new Error('Expected a regular Gemini skills.json file.');
  return readFileSync(file, 'utf8');
}

function skillRoot(path) {
  if (path.startsWith('~/')) return resolve(homedir(), path.slice(2));
  return isAbsolute(path) ? resolve(path) : null;
}

function checkDuplicates(home, config, names, entries) {
  for (const entry of entries) {
    const root = skillRoot(entry.path);
    if (!root || root === skillRoot(sharedPath)) continue;
    for (const name of names) {
      if (Array.isArray(entry.include_only) && !entry.include_only.includes(name)) continue;
      if (stat(join(root, name, 'SKILL.md'))) {
        throw new Error(`Duplicate skill ${name} in Gemini source ${entry.path}. Resolve it before sharing.`);
      }
    }
  }
  const plugins = join(config, 'plugins');
  const roots = [join(home, '.agents'), join(home, '.gemini')];
  if (directory(plugins)) {
    for (const plugin of readdirSync(plugins, { withFileTypes: true })) {
      if (plugin.isDirectory()) roots.push(join(plugins, plugin.name));
    }
  }
  for (const root of roots) {
    const skills = join(root, 'skills');
    if (!directory(root) || !directory(skills)) continue;
    for (const name of names) {
      const path = join(skills, name);
      if (stat(path)) throw new Error(`Duplicate skill at ${path}. Resolve it before sharing.`);
    }
  }
}

// Replace on the Gemini filesystem even when Codex lives on a different volume.
function replace(dir, file, expected, content, undo) {
  const temp = mkdtempSync(join(dir, '.conz-fde-'));
  try {
    const staged = join(temp, 'skills.json');
    if (content !== null) writeFileSync(staged, content, { mode: 0o600 });
    if (readConfig(file) !== expected) throw new Error('Gemini skills.json changed. Retry.');
    if (content === null) rmSync(file);
    else renameSync(staged, file);
    undo?.push(() => replace(dir, file, content, expected));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

export function sharedConfig(names = []) {
  const home = homedir();
  const gemini = join(home, '.gemini');
  const config = join(gemini, 'config');
  const file = join(config, 'skills.json');
  if (directory(gemini)) directory(config);
  const original = readConfig(file);
  let data;
  try {
    data = JSON.parse(original ?? '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error();
    if (!Object.hasOwn(data, 'entries')) data.entries = [];
    if (!Array.isArray(data.entries) || data.entries.some(e => typeof e?.path !== 'string')) throw new Error();
  } catch {
    throw new Error(`Invalid Gemini configuration at ${file}.`);
  }
  const matches = data.entries.filter(e => skillRoot(e.path) === skillRoot(sharedPath));
  const entry = matches[0] ?? { path: sharedPath, include_only: [] };
  if (matches.length > 1 || !Array.isArray(entry.include_only) ||
      entry.include_only.some(name => typeof name !== 'string') || Object.hasOwn(entry, 'exclude')) {
    throw new Error(`Expected one explicit include_only list for ${sharedPath} in ${file}.`);
  }
  if (!matches.length) data.entries.push(entry);
  const included = new Set(entry.include_only);
  const additions = names.filter(name => !included.has(name));
  if (names.length) checkDuplicates(home, config, names, data.entries);
  entry.include_only.push(...additions);
  return {
    included, additions, file,
    apply(stage, undo) {
      if (!additions.length) {
        if (readConfig(file) !== original) throw new Error('Gemini skills.json changed. Retry.');
        return;
      }
      if (!directory(gemini)) mkdirSync(gemini, { mode: 0o700 });
      if (!directory(config)) mkdirSync(config, { mode: 0o700 });
      if (original !== null) writeFileSync(join(stage, 'gemini-original.json'), original, { mode: 0o600 });
      const content = JSON.stringify(data, null, 2) + '\n';
      replace(config, file, original, content, undo);
    },
  };
}
