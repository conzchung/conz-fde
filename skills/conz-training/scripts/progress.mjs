// One comparable line of research, ordered by completion. No trainer or filesystem access.
import { stdin } from 'node:process';

// Report the difference at the finer of the two input resolutions.
function decimals(value) {
  const [mantissa, exponent = 0] = String(value).split('e');
  const fraction = mantissa.split('.')[1] ?? '';
  return Math.max(0, fraction.length - Number(exponent));
}

function measure({ direction, initial, reference, minGain, patience, rounds }) {
  if (!['min', 'max'].includes(direction) || ![initial, reference, minGain].every(Number.isFinite)
      || minGain < 0 || !Number.isSafeInteger(patience) || patience < 1 || !Array.isArray(rounds)) {
    throw new Error();
  }
  const sign = direction === 'max' ? 1 : -1;
  function gain(score, from) {
    const precision = Math.max(decimals(score), decimals(from));
    const delta = sign * (score - from);
    return precision <= 100 ? Number(delta.toFixed(precision)) : delta;
  }
  const seen = new Set();
  let bestId = null, bestScore = initial, anchor = initial, sinceGain = 0;

  for (const { id, score, eligible } of rounds) {
    if (typeof id !== 'string' || !id.trim() || seen.has(id) || !Number.isFinite(score)
        || typeof eligible !== 'boolean') throw new Error();
    seen.add(id);
    sinceGain++;
    if (!eligible || gain(score, bestScore) <= 0) continue;
    bestId = id;
    bestScore = score;
    // Small improvements can compound. Only a meaningful gain moves the anchor.
    const delta = gain(score, anchor);
    if (delta >= minGain) {
      anchor = score;
      sinceGain = 0;
    }
  }

  const gainFromStart = gain(bestScore, initial);
  const gainVsReference = gain(bestScore, reference);
  if (![gainFromStart, gainVsReference].every(Number.isFinite)) throw new Error();
  return { bestId, bestScore, gainFromStart, gainVsReference, sinceGain, plateau: sinceGain >= patience };
}

try {
  stdin.setEncoding('utf8');
  let input = '';
  for await (const chunk of stdin) input += chunk;
  console.log(JSON.stringify(measure(JSON.parse(input))));
} catch {
  console.error('Invalid progress input. Check the metric settings, unique round IDs, numeric scores and eligibility.');
  process.exitCode = 2;
}
