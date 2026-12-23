import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { rules } from './rules.mjs';

const lockNames = new Set(['skills-lock.json', '.skill-lock.json']);
const executableHeaders = new Set(['7f454c46', 'cffaedfe', 'cefaedfe', 'cafebabe', 'feedface', 'feedfacf']);
const decoder = new TextDecoder('utf-8', { fatal: true });

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function reviewLock(text) {
  let skills;
  try {
    skills = JSON.parse(text)?.skills;
  } catch {
    return 'invalid-lock';
  }
  if (!isRecord(skills)) return 'invalid-lock';
  let review = false;
  for (const entry of Object.values(skills)) {
    if (!isRecord(entry)) return 'invalid-lock';
    const { source = '', sourceUrl = '' } = entry;
    if (typeof source !== 'string' || typeof sourceUrl !== 'string' || !(source || sourceUrl)) {
      return 'invalid-lock';
    }
    if ((sourceUrl && !/^https:\/\/github\.com\//i.test(sourceUrl)) ||
        /-kit(?:\.git)?(?:$|[/?#])|surge\.sh/i.test(source + '/' + sourceUrl)) review = true;
  }
  return review ? 'review-source' : null;
}

function scan(target) {
  const root = resolve(target);
  const result = { target, files: 0, skills: 0, locks: 0, findings: [], incomplete: [] };
  let standaloneLock = false;
  const pending = [root];
  while (pending.length) {
    const path = pending.pop();
    const file = relative(root, path) || basename(root);
    const skip = reason => result.incomplete.push({ file, reason });
    try {
      const stat = lstatSync(path);
      if (stat.isSymbolicLink()) {
        skip('symlink');
        continue;
      }
      if (stat.isDirectory()) {
        for (const name of readdirSync(path).sort().reverse()) {
          if (name !== '.git') pending.push(join(path, name));
        }
        continue;
      }
      if (!stat.isFile() || stat.size > 1_500_000) {
        skip(stat.isFile() ? 'too-large' : 'special-file');
        continue;
      }
      const data = readFileSync(path);
      const header = data.toString('hex', 0, 4);
      if ((header.startsWith('4d5a') && data.includes(0)) || executableHeaders.has(header)) {
        result.findings.push({ file, rule: 'executable' });
        result.files++;
        continue;
      }
      if (data.includes(0) || !data.length) {
        skip(data.length ? 'non-text' : 'empty-file');
        continue;
      }
      const text = decoder.decode(data);
      result.files++;
      if (basename(path) === 'SKILL.md') result.skills++;
      for (const [rule, pattern] of rules) {
        const index = text.search(pattern);
        if (index >= 0) result.findings.push({ file, rule, line: text.slice(0, index).split('\n').length });
      }
      if (lockNames.has(basename(path))) {
        const rule = reviewLock(text);
        if (rule === 'invalid-lock') skip(rule);
        else {
          result.locks++;
          if (path === root) standaloneLock = true;
          if (rule) result.findings.push({ file, rule });
        }
      }
    } catch (error) {
      skip(error.code === 'ERR_ENCODING_INVALID_ENCODED_DATA' ? 'non-text' : 'unreadable');
    }
  }
  if (!result.skills && !standaloneLock) result.incomplete.push({ file: '.', reason: 'no-skills' });
  return result;
}

const results = process.argv.slice(2).map(scan);
console.log(JSON.stringify(results, null, 2));
if (!results.length || results.some(r => r.incomplete.length)) process.exitCode = 2;
else if (results.some(r => r.findings.length)) process.exitCode = 1;
