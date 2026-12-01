import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const helper = process.env.CONZ_COMPANION_HELPER ??
  fileURLToPath(new URL('../skills/conz-discovery/scripts/visual-companion.mjs', import.meta.url));
const exec = promisify(execFile);

function runCompanion(command, directory) {
  return exec(process.execPath, [helper, command, directory], { timeout: 5000 });
}

test('serves the current mockup, records its choices, and stops', { timeout: 10000 }, async t => {
  const directory = await mkdtemp(join(tmpdir(), 'conz-visual-'));
  const server = spawn(process.execPath, [helper, 'start', directory], { stdio: ['ignore', 'pipe', 'pipe'] });
  const stopped = once(server, 'exit');
  t.after(async () => {
    if (server.exitCode === null && server.signalCode === null) server.kill();
    await stopped;
    await rm(directory, { recursive: true, force: true });
  });

  const output = createInterface({ input: server.stdout });
  const started = once(output, 'line').then(([line]) => JSON.parse(line));
  const { url, screen, events } = await Promise.race([
    started,
    stopped.then(([code]) => { throw new Error(`Companion exited before startup with code ${code}`); }),
  ]);
  const address = new URL(url);
  assert.equal(address.hostname, '127.0.0.1');
  assert.equal((await stat(join(directory, 'session.json'))).mode & 0o777, 0o600);
  await assert.rejects(runCompanion('start', directory), /EEXIST/);

  const endpoint = path => new URL(path + address.search, address);
  const select = (choice, revision) => fetch(endpoint('/choice'), {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ choice, revision }),
  });
  assert.equal((await fetch(address.origin)).status, 403);
  assert.equal((await fetch(`${address.origin}/stop`, { method: 'POST' })).status, 403);
  assert.match(await (await fetch(url)).text(), /Waiting for a mockup/);

  await writeFile(screen, '<button data-conz-choice="sidebar">Sidebar</button>');
  const rendered = await fetch(url);
  assert.match(rendered.headers.get('content-security-policy'), /script-src 'self'/);
  assert.match(await rendered.text(), /Sidebar.*\n<script defer src="\/companion.js\?key=/);
  assert.equal((await fetch(endpoint('/companion.js'))).status, 200);
  const initial = await (await fetch(endpoint('/state'))).json();

  await writeFile(screen, '<button data-conz-choice="top-bar">Top bar</button>');
  const current = await (await fetch(endpoint('/state'))).json();
  assert.notEqual(initial.revision, current.revision);
  assert.equal((await select('sidebar', initial.revision)).status, 409);
  assert.equal((await select('top bar', current.revision)).status, 400);
  await assert.rejects(stat(events), { code: 'ENOENT' });
  assert.equal((await select('top-bar', current.revision)).status, 204);
  const saved = JSON.parse(await readFile(events, 'utf8'));
  assert.equal(saved.choice, 'top-bar');
  assert.equal(saved.revision, current.revision);

  const pending = connect({ host: address.hostname, port: Number(address.port) });
  t.after(() => pending.destroy());
  await once(pending, 'connect');
  const connectionClosed = once(pending, 'close');
  pending.write('POST /choice HTTP/1.1\r\n');

  await runCompanion('stop', directory);
  await connectionClosed;
  assert.deepEqual(await stopped, [0, null]);
  await assert.rejects(stat(join(directory, 'session.json')), { code: 'ENOENT' });
  await assert.rejects(fetch(url));
});
