import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../skills/conz-training/scripts/progress.mjs', import.meta.url));

function measure(rounds, options = {}, status = 0) {
  const input = JSON.stringify({
    direction: 'max', initial: 87, reference: 92, minGain: 0.5, patience: 2, rounds, ...options,
  });
  const result = spawnSync(process.execPath, [script], { input, encoding: 'utf8' });
  assert.equal(result.status, status, result.stderr);
  if (status === 0) return JSON.parse(result.stdout);
  assert.equal(result.stdout, '');
  assert.doesNotMatch(result.stderr, /PRIVATE_FIXTURE/);
}

const row = (id, score, eligible = true) => ({ id, score, eligible });

test('a stronger rejected score cannot reset a plateau or displace the research parent', () => {
  const result = measure([row('one', 89), row('two', 94, false), row('three', 89)]);
  assert.deepEqual(result, {
    bestId: 'one', bestScore: 89, gainFromStart: 2, gainVsReference: -3,
    sinceGain: 2, plateau: true,
  });
});

test('small gains accumulate against the last meaningful improvement across a restart', () => {
  const history = [row('first', 87.25), row('second', 87.5)];
  assert.equal(measure(history.slice(0, 1)).sinceGain, 1);
  assert.equal(measure(history).sinceGain, 0);
  assert.equal(measure([...history, row('third', 87.75), row('fourth', 87.75)]).plateau, true);
});

test('lower is better, ties retain the incumbent, and equal decimal thresholds count', () => {
  const percent = { initial: 89, minGain: 0.1, patience: 1 };
  assert.equal(measure([row('equal', 89.1)], percent).plateau, false);
  assert.equal(measure([row('below', 89.09999)], percent).plateau, true);
  const decreasing = { direction: 'min', initial: 11.5, reference: 8, minGain: 0.1 };
  const stable = measure([row('new', 11.4), row('again', 11.4)], decreasing);
  assert.equal(stable.gainFromStart, 0.1);
  assert.equal(stable.sinceGain, 1);
  assert.equal(stable.plateau, false);
  const tiny = measure([row('small', 2e-7)], { initial: 1.1e-7, reference: 3e-7, minGain: 9e-8 });
  assert.equal(tiny.gainFromStart, 9e-8);
  assert.equal(tiny.sinceGain, 0);
  const options = { direction: 'min', initial: 0.3, reference: 0.25, minGain: 0.1 };
  const result = measure([row('first', 0.2), row('tie', 0.2)], options);
  assert.equal(result.bestId, 'first');
  assert.equal(result.sinceGain, 1);
  assert.ok(Math.abs(result.gainVsReference - 0.05) < 1e-12);
  const unchanged = measure([row('worse', 0.4), row('tie', 0.3)], { ...options, minGain: 0 });
  assert.equal(unchanged.bestId, null);
  assert.equal(unchanged.plateau, true);
});

test('incomplete or ambiguous inputs fail without echoing run data', () => {
  const bad = 'PRIVATE_FIXTURE';
  for (const rounds of [[row(bad, null)], [row(bad, 99, 'true')], [row(bad, 90), row(bad, 91)],
    [{ id: bad, score: 99 }], [row('', 90)]]) measure(rounds, {}, 2);
  for (const options of [{ direction: 'sideways' }, { minGain: -1 }, { patience: 0 },
    { patience: 2.5 }, { reference: null }]) measure([], options, 2);
});
