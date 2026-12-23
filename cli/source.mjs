import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const bundle = fileURLToPath(new URL('../', import.meta.url));
export const version = JSON.parse(readFileSync(join(bundle, 'package.json'))).version;
const upstream = 'conzchung/conz-fde';
const stable = /^\d+\.\d+\.\d+$/;

export function compare(a, b) {
  if (!stable.test(a) || !stable.test(b)) throw new Error('Expected a stable release version.');
  return a.localeCompare(b, 'en', { numeric: true });
}

export async function temporary(action) {
  const dir = mkdtempSync(join(tmpdir(), 'conz-fde-'));
  try {
    return await action(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// Only public GitHub HTTPS, with no inherited Git config, helpers or checkout hooks.
function git(cwd, ...args) {
  const env = {
    PATH: process.env.PATH, SystemRoot: process.env.SystemRoot,
    GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1',
    GIT_TERMINAL_PROMPT: '0', GIT_ALLOW_PROTOCOL: 'https', HOME: cwd,
  };
  try {
    return execFileSync('git', ['-c', 'core.hooksPath=/dev/null', ...args], {
      env, cwd, encoding: 'utf8', timeout: 60000, stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch {
    throw new Error('Git fetch failed. Check Git, network access and the public GitHub source.');
  }
}

export const github = /^[a-z0-9][a-z0-9-]*\/[a-z0-9_][a-z0-9._-]*$/i;

export function checkout(dir, repo, tag) {
  if (!github.test(repo)) throw new Error('Expected GitHub owner/repository.');
  const root = join(dir, 'checkout');
  git(dir, 'clone', '--template=', '--depth=1', '--single-branch', '--no-tags',
    ...(tag ? ['--branch', tag] : []), '--', `https://github.com/${repo}.git`, root);
  if (/^160000 /m.test(git(root, 'ls-files', '--stage'))) {
    throw new Error('Incomplete checkout. Repositories with submodules require manual review.');
  }
  return { root, revision: git(root, 'rev-parse', 'HEAD') };
}

export function latest(dir) {
  const refs = git(dir, 'ls-remote', '--tags', `https://github.com/${upstream}.git`);
  const tags = new Map(refs.split('\n').map(line => line.split('\t').reverse()));
  const releases = [...tags.keys()].map(ref => ref.slice('refs/tags/v'.length))
    .filter(v => stable.test(v) && tags.has('refs/tags/v' + v));
  if (!releases.length) throw new Error('No stable Conz FDE tags found.');
  const version = releases.sort(compare).at(-1);
  const ref = 'refs/tags/v' + version;
  const { root, revision } = checkout(dir, upstream, 'v' + version);
  if (revision !== (tags.get(ref + '^{}') ?? tags.get(ref))) {
    throw new Error('The release tag changed during download. Retry the update.');
  }
  return { root, version, revision };
}
