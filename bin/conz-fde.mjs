#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { display } from '../cli/files.mjs';
import { add, scan } from '../cli/guard.mjs';
import { list, manage, target } from '../cli/manage.mjs';
import { version } from '../cli/source.mjs';

const help = `Conz FDE ${version}

  conz-fde install [skill ...]           Install bundled skills (default all)
  conz-fde list                          List available and installed skills
  conz-fde update [skill ...]            Sync managed skills to the latest stable GitHub tag
  conz-fde guard scan <path ...>         Check local skills or lockfiles
  conz-fde guard add <owner/repo|./dir> Review one skill before installation

Targets default to the current project and Codex.
  --shared           Share managed skills between Codex and Gemini desktop (install, list, update)
  -g, --global       Install in your home directory instead
  -a, --agent NAME   codex, claude-code, cursor or gemini-cli
  --dry-run          Preview install, update or guard add
  --bundled          Update from this package offline
  --json             Print guard scan results as JSON
  --skill NAME       Select one skill in a collection for guard add
  --approve SHA256   Approve exactly the reviewed guard add snapshot

Examples
  conz-fde install conz-review conz-skill-guard
  conz-fde update --dry-run
  conz-fde guard scan ./skills --json
  conz-fde guard add ./candidate --dry-run

Exit 0 for success, 1 for guard findings, 2 for incomplete scans, cancellation or errors.`;

async function main(args) {
  if (!args.length || args.includes('--help') || args.includes('-h')) return console.log(help);
  if (args.length === 1 && ['--version', '-v'].includes(args[0])) return console.log(version);
  const command = args.shift();
  const action = command === 'guard' ? args.shift() : undefined;
  const scope = { global: { type: 'boolean', short: 'g' }, agent: { type: 'string', short: 'a' } };
  const managed = { ...scope, shared: { type: 'boolean' } };
  const preview = { 'dry-run': { type: 'boolean' } };
  const commands = new Map([
    ['install', { ...managed, ...preview }],
    ['list', managed],
    ['update', { ...managed, ...preview, bundled: { type: 'boolean' } }],
    ['guard scan', { json: { type: 'boolean' } }],
    ['guard add', { ...scope, ...preview, skill: { type: 'string' }, approve: { type: 'string' } }],
  ]);
  const options = command.includes(' ') ? undefined : commands.get(action ? command + ' ' + action : command);
  if (!options) throw new Error('Unknown command. Run conz-fde --help.');
  const { values, positionals } = parseArgs({ args, options, allowPositionals: true });
  if (action === 'scan') return scan(positionals, values.json);
  const base = target(values);
  if (action === 'add') {
    if (positionals.length !== 1 || (values['dry-run'] && values.approve !== undefined)) {
      throw new Error('Use guard add with one source and either --dry-run or --approve SHA256.');
    }
    return add(base, positionals[0], values);
  }
  if (command === 'list') {
    if (positionals.length) throw new Error('list takes no skill names.');
    return list(base, values);
  }
  if (command === 'install' || command === 'update') return manage(command, base, positionals, values);
  throw new Error('Unknown action. Run conz-fde --help.');
}

try {
  process.exitCode = (await main(process.argv.slice(2))) ?? 0;
} catch (error) {
  console.error('conz-fde:', display(error.message));
  process.exitCode = 2;
}
