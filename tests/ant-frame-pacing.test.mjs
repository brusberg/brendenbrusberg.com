/*
 * The ant simulation's frame pacing, checked against the shipped source.
 *
 * This is the invariant a crash depended on, and the second attempt at it: an
 * earlier version let a hidden tab bank up to 30 simulated seconds and drained
 * them 12 fixed steps a frame, on a colony that had gone on growing in the
 * background the whole time. The guarantee now is much simpler -- one frame
 * can never add more than MAX_DELTA of simulated time, whatever the gap -- and
 * it is worth a test that fails if anyone reintroduces arrears.
 *
 * planFrame is READ OUT OF src/sim/AntPatchSimulation.ts between the
 * ant-pacing:begin and ant-pacing:end markers, so this exercises the real
 * function rather than a copy that could drift from it. The file is
 * TypeScript and there is no build step in front of the tests, so the handful
 * of type annotations are stripped before it is evaluated; the assertions
 * below then pin the behaviour, not the text.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SIM = fs.readFileSync(path.join(ROOT, 'src/sim/AntPatchSimulation.ts'), 'utf8');
const MODEL = fs.readFileSync(path.join(ROOT, 'src/sim/AntModel.ts'), 'utf8');

const BEGIN = '/* ant-pacing:begin';
const END = '/* ant-pacing:end */';
const b = SIM.indexOf(BEGIN);
const e = SIM.indexOf(END, b);
if (b < 0 || e < 0) {
  throw new Error('ant-pacing:begin / ant-pacing:end markers missing from AntPatchSimulation.ts');
}

const num = (name, src) => {
  const m = src.match(new RegExp(`${name}\\s*=\\s*([0-9./ ]+);`));
  if (!m) throw new Error(`could not read ${name}`);
  return Number(eval(m[1]));
};
const FRAME_STEP = num('FRAME_STEP', MODEL);
const MAX_DELTA = num('MAX_DELTA', MODEL);
const MAX_CATCHUP_STEPS = num('MAX_CATCHUP_STEPS', SIM);

const body = SIM.slice(SIM.indexOf('export function planFrame', b), e)
  .replace(/^export\s+/, '')
  .replace(/:\s*\{[^}]*\}\s*(?=\{)/, '')      // the return type
  .replace(/(\w+)\s*:\s*number/g, '$1');      // parameter types
for (const token of ['Math.min', 'MAX_DELTA', 'FRAME_STEP', 'MAX_CATCHUP_STEPS']) {
  if (!body.includes(token)) throw new Error(`extracted planFrame does not reference ${token}`);
}
const planFrame = new Function('FRAME_STEP', 'MAX_DELTA', 'MAX_CATCHUP_STEPS',
  `${body}\nreturn planFrame;`)(FRAME_STEP, MAX_DELTA, MAX_CATCHUP_STEPS);

test('an ordinary frame advances one step', () => {
  const { steps, delta } = planFrame(0, 1000 / 60, 0);
  assert.equal(steps, 1);
  assert.ok(delta <= MAX_DELTA);
});

test('a gap of any length is clamped to MAX_DELTA', () => {
  for (const gapSeconds of [1, 10, 30, 120, 3600, 86_400]) {
    const { delta } = planFrame(0, gapSeconds * 1000, 0);
    assert.equal(delta, MAX_DELTA, `${gapSeconds}s gap should clamp to ${MAX_DELTA}`);
  }
});

test('no single frame can run a catch-up burst', () => {
  // The crash was ~1,800 fixed steps in one frame. The ceiling is now what
  // MAX_DELTA buys, which is far below even the MAX_CATCHUP_STEPS guard.
  const worst = Math.max(
    ...[1, 30, 300, 86_400].map((s) => planFrame(0, s * 1000, 0).steps),
  );
  assert.ok(worst <= Math.ceil(MAX_DELTA / FRAME_STEP),
    `worst case ${worst} steps should be at most ${Math.ceil(MAX_DELTA / FRAME_STEP)}`);
  assert.ok(worst < MAX_CATCHUP_STEPS,
    'MAX_CATCHUP_STEPS should be a guard against a hitch, not a catch-up engine');
});

test('arrears cannot build up across frames', () => {
  // Feed it a long run of enormous gaps: the leftover accumulator must stay
  // below one step rather than growing without bound.
  let accumulator = 0;
  for (let frame = 0; frame < 5000; frame += 1) {
    accumulator = planFrame(0, 60_000, accumulator).accumulator;
  }
  assert.ok(accumulator < FRAME_STEP,
    `accumulator settled at ${accumulator}, which is a backlog`);
});

test('time does not run backwards', () => {
  const { delta, steps } = planFrame(5000, 1000, 0);
  assert.equal(delta, 0);
  assert.equal(steps, 0);
});

test('the simulation is not advanced while the tab is hidden', () => {
  // The background ticker is the thing that made a hidden tab expensive: it
  // kept the colony growing with nobody watching, so the cost of returning
  // scaled with how long you had been gone.
  //
  // Comments are stripped first. The block above explains the timer that was
  // removed, and the word in that prose is not a timer.
  const code = SIM.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^[ \t]*\/\/.*$/gm, '');
  assert.ok(!/\bsetInterval\b/.test(code),
    'AntPatchSimulation should not run the model on a timer');
  assert.ok(/visibilitychange/.test(code),
    'AntPatchSimulation should restamp its clock when the tab comes back');
});
