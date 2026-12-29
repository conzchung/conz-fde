import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { capture, checkName, commit, directory, display, stat } from './files.mjs';
import { sharedConfig } from './shared.mjs';
import { bundle, compare, latest, temporary, version } from './source.mjs';

export function target(options) {
  if (options.shared && (options.global || options.agent !== undefined)) {
    throw new Error('Use --shared on its own, without --global or --agent.');
  }
  const agents = new Map([
    ['codex', '.agents'], ['claude-code', '.claude'],
    ['cursor', options.global ? '.cursor' : '.agents'],
    ['gemini-cli', options.global ? '.gemini' : '.agents'],
  ]);
  const folder = agents.get(options.agent ?? 'codex');
  if (!folder) throw new Error('Choose an agent from ' + [...agents.keys()].join(', '));
  const base = options.shared ? join(homedir(), '.codex') : join(options.global ? homedir() : process.cwd(), folder);
  if (directory(base)) directory(join(base, 'skills'));
  return base;
}

function inventory(base) {
  const file = join(base, 'conz-fde-lock.json');
  const info = stat(file);
  if (!info) return { original: null, entries: {} };
  if (!info.isFile()) throw new Error('Expected a regular Conz FDE lockfile.');
  const original = readFileSync(file, 'utf8');
  try {
    const entries = JSON.parse(original);
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) throw new Error();
    for (const [name, entry] of Object.entries(entries)) {
      if (!checkName(name).startsWith('conz-') || !/^[0-9a-f]{64}$/.test(entry.digest) ||
          !/^\d+\.\d+\.\d+$/.test(entry.version)) throw new Error();
    }
    return { original, entries };
  } catch {
    throw new Error(`Invalid inventory. Check ${file} before retrying.`);
  }
}

function shipped(root) {
  const path = join(root, 'skills');
  if (!directory(path)) throw new Error('Missing bundled skills.');
  const names = readdirSync(path, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name.startsWith('conz-') &&
      stat(join(path, entry.name, 'SKILL.md'))?.isFile())
    .map(entry => checkName(entry.name)).sort();
  if (!names.length) throw new Error('No Conz skills found in this package.');
  return names;
}

export function list(base, options = {}) {
  const shared = options.shared && sharedConfig();
  const { entries } = inventory(base);
  const path = join(base, 'skills');
  const disk = directory(path) ? readdirSync(path).filter(name => !name.startsWith('.')) : [];
  console.log(path);
  for (const name of [...new Set([...shipped(bundle), ...disk, ...Object.keys(entries)])].sort()) {
    if (shared && !name.startsWith('conz-')) continue;
    const record = Object.hasOwn(entries, name) ? entries[name] : null;
    let state = disk.includes(name) ? 'unmanaged' : 'available';
    if (record) {
      state = 'missing';
      if (disk.includes(name)) {
        try {
          state = capture(join(path, name)).digest === record.digest ? 'installed' : 'modified';
        } catch {
          state = 'unreadable';
        }
      }
    }
    const status = shared ? [shared.included.has(name) ? 'Gemini: included' : 'Gemini: missing'] : [];
    console.log(display(name).padEnd(28), state, record?.version ?? '', ...status);
  }
}

export async function manage(command, base, names, options) {
  const receipt = inventory(base);
  const update = command === 'update';
  const chosen = names.length ? [...new Set(names)] : update ? Object.keys(receipt.entries) : shipped(bundle);
  if (!chosen.length) throw new Error('No managed skills. Run conz-fde install first.');
  for (const name of chosen) {
    if (!checkName(name).startsWith('conz-') || (update && !receipt.entries[name])) {
      throw new Error('Choose a Conz skill managed by this CLI.');
    }
  }
  const shared = options.shared && sharedConfig(chosen);
  return temporary(dir => {
    const source = update && !options.bundled ? latest(dir) : { root: bundle, version };
    const available = shipped(source.root);
    const changes = [];
    console.log(`Conz FDE ${source.version}${source.revision ? ' @ ' + source.revision : ''} → ${join(base, 'skills')}`);
    for (const name of chosen) {
      if (!available.includes(name)) throw new Error(`${name} is absent from this release.`);
      const item = capture(join(source.root, 'skills', name));
      if (item.name !== name) throw new Error('Mismatched skill name in release.');
      const dest = join(base, 'skills', name);
      const prior = receipt.entries[name];
      if (prior) {
        if (compare(prior.version, source.version) > 0) throw new Error(`Refusing to downgrade ${name}.`);
        if (capture(dest).digest !== prior.digest) throw new Error(`Local changes to ${name}. Preserve them before updating.`);
        if (prior.version === source.version && prior.digest === item.digest) continue;
        if (!update) throw new Error(`${name} is installed. Use update to change versions.`);
      }
      const adopt = !prior && Boolean(stat(dest));
      if (adopt && (!shared || capture(dest).digest !== item.digest)) {
        throw new Error(`${name} already exists outside CLI management. No files changed.`);
      }
      changes.push({ ...item, previous: prior?.digest, adopt });
      receipt.entries[name] = { version: source.version, digest: item.digest };
    }
    if (!changes.length && !shared?.additions.length) {
      console.log('Already up to date.');
      return;
    }
    for (const item of changes) {
      const action = item.adopt ? 'Adopt' : item.previous ? 'Update' : 'Install';
      console.log(`  ${action} ${item.name}`);
    }
    if (shared?.additions.length) console.log(`  Include ${shared.additions.join(', ')} in ${shared.file}`);
    if (options['dry-run']) return console.log('Preview only. No files installed.');
    commit(base, changes, receipt, shared);
    if (!changes.length) return console.log('Gemini registration repaired. Start a fresh session to reload.');
    const count = changes.length;
    console.log(`${count} ${count === 1 ? 'skill' : 'skills'} saved. Start a fresh agent session to reload.`);
  });
}
