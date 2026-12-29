import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const stat = path => lstatSync(path, { throwIfNoEntry: false });

// Keep control characters from filenames out of terminal output.
export function display(text) {
  return text.replace(/[\p{Cc}\p{Cf}]/gu, c => '\\u{' + c.codePointAt(0).toString(16) + '}');
}

export function checkName(name) {
  if (typeof name !== 'string' || name.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    throw new Error('Invalid skill name. Use lowercase letters, digits and single hyphens.');
  }
  return name;
}

export function directory(path) {
  const info = stat(path);
  if (info && !info.isDirectory()) throw new Error(`Expected a real directory at ${path}.`);
  return Boolean(info);
}

// Use the same bytes for the review copy, fingerprint and installation.
export function capture(root, { omitGit = false } = {}) {
  const files = [];
  const hash = createHash('sha256');
  let bytes = 0;
  function visit(relative) {
    const path = join(root, relative);
    const info = stat(path);
    if (info?.isDirectory()) {
      for (const name of readdirSync(path).sort()) {
        if (omitGit && !relative && name === '.git') continue;
        if (name.toLowerCase() === '.git' || /[\p{Cc}\p{Cf}]/u.test(name)) {
          throw new Error('Incomplete inspection. Unsupported metadata or invisible filename.');
        }
        visit(relative ? relative + '/' + name : name);
      }
      return;
    }
    if (!info?.isFile() || info.size > 1_500_000 || files.length >= 1000 || bytes + info.size > 20_000_000) {
      throw new Error('Incomplete inspection. Check for links, special files or oversized skills.');
    }
    if (relative.toLowerCase().endsWith('/skill.md')) {
      throw new Error('Nested SKILL.md found. Review and add each skill separately.');
    }
    bytes += info.size;
    const data = readFileSync(path);
    const executable = Boolean(info.mode & 0o111);
    hash.update(JSON.stringify([relative, executable, data.length])).update(data);
    files.push({ relative, data, executable });
  }
  if (!directory(root)) throw new Error(`Missing skill folder ${root}.`);
  visit('');
  const doc = files.find(f => f.relative === 'SKILL.md')?.data.toString('utf8');
  const header = doc?.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)?.[1];
  const names = header?.split(/\r?\n/).filter(line => /^name:/.test(line));
  if (names?.length !== 1) throw new Error('Expected one name in SKILL.md frontmatter.');
  const name = checkName(names[0].match(/^name:\s*(['"]?)([a-z0-9-]+)\1\s*$/)?.[2]);
  return { name, files, digest: hash.digest('hex') };
}

export function materialize(root, snapshot) {
  mkdirSync(root);
  for (const { relative, data, executable } of snapshot.files) {
    const path = join(root, relative);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, data, { flag: 'wx', mode: executable ? 0o755 : 0o644 });
  }
}

// Stage outside agent discovery. Keep backups if an interrupted transaction needs recovery.
export function commit(base, changes, receipt, shared) {
  if (!changes.length && !shared?.additions.length) return;
  const skills = join(base, 'skills');
  const stage = join(base, '.conz-fde-stage');
  const lock = join(base, 'conz-fde-lock.json');
  if (!directory(base)) mkdirSync(base);
  if (stat(stage)) throw new Error(`Busy or interrupted install. Inspect ${stage} before retrying.`);
  mkdirSync(stage, { mode: 0o700 });
  const undo = [];
  let cleanup = true;
  try {
    if (!directory(skills)) mkdirSync(skills);
    for (const item of changes) {
      if (!item.adopt) materialize(join(stage, item.name), item);
    }
    if (receipt) {
      const info = stat(lock);
      if (info && !info.isFile()) throw new Error('Invalid inventory file.');
      const original = info ? readFileSync(lock, 'utf8') : null;
      if (original !== receipt.original) throw new Error('Installation inventory changed. Retry.');
      writeFileSync(join(stage, 'receipt.json'), JSON.stringify(receipt.entries, null, 2) + '\n');
    }
    for (const { name, previous, adopt, digest } of changes) {
      const dest = join(skills, name);
      if (adopt) {
        if (capture(dest).digest !== digest) throw new Error(`${name} changed during adoption.`);
        continue;
      }
      const backup = join(stage, 'old.' + name);
      if (previous) {
        renameSync(dest, backup);
        undo.push(() => renameSync(backup, dest));
        if (capture(backup).digest !== previous) throw new Error(`${name} changed during update.`);
      } else if (stat(dest)) {
        throw new Error(`${name} already exists. No overwrite allowed.`);
      }
      renameSync(join(stage, name), dest);
      undo.push(() => renameSync(dest, join(stage, name)));
    }
    if (shared) shared.apply(stage, undo);
    if (receipt) renameSync(join(stage, 'receipt.json'), lock);
  } catch (error) {
    for (const restore of undo.reverse()) {
      try {
        restore();
      } catch {
        cleanup = false;
      }
    }
    if (!cleanup) throw new Error(`Rollback incomplete. Preserve and inspect ${stage}.`);
    throw error;
  } finally {
    if (cleanup) rmSync(stage, { recursive: true, force: true });
  }
}
