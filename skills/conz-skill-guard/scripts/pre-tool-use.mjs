import { readFileSync } from 'node:fs';
import { directInstall, rules } from './rules.mjs';

function check(payload) {
  if (!payload?.tool_name || typeof payload.tool_name !== 'string') return 'invalid-input';
  if (payload.tool_name !== 'Bash') return;
  const command = payload.tool_input?.command;
  if (typeof command !== 'string' || !command.trim()) return 'invalid-command';
  if (directInstall.test(command)) return 'direct-skill-install';
  return rules.find(([, pattern]) => pattern.test(command))?.[0];
}

let reason;
try {
  reason = check(JSON.parse(readFileSync(0, 'utf8')));
} catch {
  reason = 'invalid-input';
}
if (reason) {
  console.error('Conz Skill Guard blocked this request (' + reason + '). Review it manually.');
  process.exitCode = 2;
}
