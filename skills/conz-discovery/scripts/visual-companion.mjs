import { createHash, randomBytes } from 'node:crypto';
import { appendFileSync, closeSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

const host = '127.0.0.1';
const sessionKeyPattern = /^[a-f0-9]{48}$/;
const choicePattern = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
const maxBodyBytes = 4096;
const headers = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};

function send(response, status, body = '', type = 'text/plain; charset=utf-8') {
  response.writeHead(status, { ...headers, 'Content-Type': type });
  response.end(body);
}

function readScreen(path) {
  try {
    const html = readFileSync(path, 'utf8');
    return { html, revision: createHash('sha256').update(html).digest('hex') };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { html: '<h1>Waiting for a mockup</h1>', revision: 'waiting' };
  }
}

async function recordChoice(request, response, paths) {
  if (request.headers['content-type'] !== 'application/json') {
    send(response, 415, 'Expected application/json');
    return;
  }

  let length = 0;
  const chunks = [];
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > maxBodyBytes) {
      request.resume();
      send(response, 413, 'Selection is too large');
      return;
    }
    chunks.push(chunk);
  }

  let input;
  try {
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    send(response, 400, 'Invalid selection');
    return;
  }

  if (typeof input?.choice !== 'string' || !choicePattern.test(input.choice)) {
    send(response, 400, 'Invalid choice ID');
    return;
  }
  const { revision } = readScreen(paths.screen);
  if (input.revision !== revision || revision === 'waiting') {
    send(response, 409, 'Mockup has changed');
    return;
  }

  const choice = { choice: input.choice, revision, timestamp: new Date().toISOString() };
  appendFileSync(paths.events, `${JSON.stringify(choice)}\n`, { mode: 0o600 });
  send(response, 204);
}

async function start(paths) {
  const browser = readFileSync(new URL('./browser.js', import.meta.url), 'utf8');
  const key = randomBytes(24).toString('hex');
  const descriptor = openSync(paths.session, 'wx', 0o600);
  let origin;
  let stopping = false;

  const server = createServer((request, response) => {
    void route(request, response).catch(error => {
      if (response.destroyed) return;
      console.error(error.message);
      if (!response.headersSent) send(response, 500, 'Companion request failed');
      else response.destroy();
    });
  });

  function stop() {
    if (stopping) return;
    stopping = true;
    server.close(() => unlinkSync(paths.session));
    server.closeAllConnections();
  }

  async function route(request, response) {
    const url = new URL(request.url, origin);
    if (request.headers.host !== new URL(origin).host || url.origin !== origin || url.searchParams.get('key') !== key) {
      send(response, 403, 'Invalid session');
      return;
    }

    const endpoint = `${request.method} ${url.pathname}`;
    switch (endpoint) {
      case 'GET /': {
        const { html, revision } = readScreen(paths.screen);
        const script = `<script defer src="/companion.js?key=${key}" data-revision="${revision}"></script>`;
        send(response, 200, `${html}\n${script}`, 'text/html; charset=utf-8');
        break;
      }
      case 'GET /companion.js':
        send(response, 200, browser, 'text/javascript; charset=utf-8');
        break;
      case 'GET /state':
        send(response, 200, JSON.stringify({ revision: readScreen(paths.screen).revision }), 'application/json');
        break;
      case 'POST /choice':
        await recordChoice(request, response, paths);
        break;
      case 'POST /stop':
        response.once('finish', stop);
        send(response, 204);
        break;
      default:
        send(response, 404, 'Not found');
    }
  }

  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, host, resolve);
    });
    const { port } = server.address();
    origin = `http://${host}:${port}`;
    const session = { port, key };
    writeFileSync(descriptor, `${JSON.stringify(session)}\n`);
    console.log(JSON.stringify({ url: `${origin}/?key=${key}`, screen: paths.screen, events: paths.events }));
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
  } catch (error) {
    server.close();
    unlinkSync(paths.session);
    throw error;
  } finally {
    closeSync(descriptor);
  }
}

async function stop(paths) {
  const { port, key } = JSON.parse(readFileSync(paths.session, 'utf8'));
  if (!Number.isInteger(port) || port < 1 || port > 65535 || typeof key !== 'string' || !sessionKeyPattern.test(key)) {
    throw new Error('Invalid companion session file');
  }
  const response = await fetch(`http://${host}:${port}/stop?key=${key}`, {
    method: 'POST',
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`Could not stop companion (HTTP ${response.status})`);
}

try {
  const [command, directory, ...extra] = process.argv.slice(2);
  if (!directory || extra.length || (command !== 'start' && command !== 'stop')) {
    throw new Error('Usage: node visual-companion.mjs <start|stop> <session-directory>');
  }
  const paths = {
    session: resolve(directory, 'session.json'),
    screen: resolve(directory, 'screen.html'),
    events: resolve(directory, 'events.jsonl'),
  };
  if (command === 'start') await start(paths);
  else await stop(paths);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
