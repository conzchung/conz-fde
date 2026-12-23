import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { capture, checkName, commit, directory, display, materialize, stat } from './files.mjs';
import { bundle, checkout, github, temporary } from './source.mjs';

function count(n, noun) {
  return n + ' ' + noun + (n === 1 ? '' : 's');
}

const scanner = join(bundle, 'skills/conz-skill-guard/scripts/scan.mjs');

export function scan(paths, json = false) {
  if (!paths.length) throw new Error('Pass at least one local path to guard scan.');
  const { status, stdout } = spawnSync(process.execPath, [scanner, ...paths], {
    encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  });
  if (![0, 1, 2].includes(status) || !stdout) throw new Error('Skill Guard could not complete the scan.');
  const reports = JSON.parse(stdout);
  if (json) process.stdout.write(stdout);
  else for (const report of reports) {
    const { target, files, skills, findings, incomplete } = report;
    const result = incomplete.length ? 'incomplete' : findings.length ? 'review required' : 'no findings';
    console.log(`${display(target)} — ${count(skills, 'skill')}, ${count(files, 'file')}, ${result}`);
    for (const f of findings) console.log(`  ${display(f.file)}${f.line ? ':' + f.line : ''}  ${f.rule}`);
    for (const f of incomplete) console.log(`  ${display(f.file)}  incomplete (${f.reason})`);
  }
  return status;
}

function select(root, requested) {
  if (!directory(root)) throw new Error('Missing source. Use ./path, an absolute path or owner/repository.');
  if (stat(join(root, 'SKILL.md'))) return root;
  const parent = directory(join(root, 'skills')) ? join(root, 'skills') : root;
  const choices = readdirSync(parent, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && stat(join(parent, entry.name, 'SKILL.md')))
    .map(entry => entry.name);
  if (requested && choices.includes(requested)) return join(parent, requested);
  if (!requested && choices.length === 1) return join(parent, choices[0]);
  throw new Error(choices.length ? 'Select one with --skill from ' + choices.join(', ') : 'No SKILL.md found.');
}

async function confirm(digest, approval) {
  if (approval !== undefined) {
    if (approval !== digest) throw new Error('Approval does not match this snapshot. Review it again.');
    return;
  }
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error('Approval required. Review the source, then pass --approve ' + digest);
  }
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  const controller = new AbortController();
  prompt.on('SIGINT', () => controller.abort());
  prompt.on('close', () => controller.abort());
  try {
    const answer = await prompt.question('Type install to approve this snapshot, or Enter to cancel: ',
      { signal: controller.signal }).catch(() => '');
    if (answer.trim() !== 'install') throw new Error('Cancelled. No skill installed.');
  } finally {
    prompt.close();
  }
}

export async function add(base, source, options) {
  if (options.skill !== undefined) checkName(options.skill);
  return temporary(async dir => {
    const remote = github.test(source);
    const { root, revision } = remote ? checkout(dir, source) : { root: resolve(source) };
    const selected = select(root, options.skill);
    if (remote) {
      const path = relative(root, selected).split(/[\\/]/).map(encodeURIComponent).join('/');
      console.log('Review https://github.com/' + source + '/tree/' + revision + '/' + path);
    }
    const item = capture(selected, { omitGit: selected === root });
    if (options.skill && item.name !== options.skill) throw new Error('Requested and declared names differ.');
    const review = join(dir, 'review');
    materialize(review, item);
    console.log(`Source ${display(source)}${revision ? ' @ ' + revision : ''}`);
    console.log(`Skill ${item.name} → ${join(base, 'skills', item.name)}`);
    console.log('SHA-256 ' + item.digest);
    if (capture(review).digest !== item.digest) throw new Error('Review copy does not match the source.');
    const status = scan([review]);
    if (status) {
      console.error('Blocked. Resolve findings and incomplete coverage before installation.');
      return status;
    }
    if (stat(join(base, 'skills', item.name))) throw new Error('Skill already exists. Refusing to replace it.');
    console.log('Check the instructions and scripts. A clean scan cannot establish intent.');
    if (options['dry-run']) {
      console.log('Preview only. After review, rerun without --dry-run and pass --approve ' + item.digest);
      return 0;
    }
    await confirm(item.digest, options.approve);
    if (capture(review).digest !== item.digest) throw new Error('Review copy changed. Retry.');
    commit(base, [item]);
    console.log(`Installed ${item.name}.`);
    return 0;
  });
}
