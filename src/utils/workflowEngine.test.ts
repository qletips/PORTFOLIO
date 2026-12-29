import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_SIMULATION_STATS,
  WORKFLOW_SCENARIOS,
  applyCompletedRun,
  computeDecodeFrame,
  computeMagneticOffset,
  computeTiltAndSpecular,
  formatLogTimestamp,
  getScenarioById,
} from './workflowEngine';

test('formatLogTimestamp outputs HH:MM:SS with zero padding', () => {
  const sample = new Date(2026, 11, 29, 9, 4, 7);
  assert.equal(formatLogTimestamp(sample), '09:04:07');
});

test('applyCompletedRun increments completed demos and recovered delays', () => {
  const afterFirst = applyCompletedRun(INITIAL_SIMULATION_STATS, true);
  const afterSecond = applyCompletedRun(afterFirst, false);

  assert.equal(afterSecond.totalRuns, 2);
  assert.equal(afterSecond.completedRuns, 2);
  assert.equal(afterSecond.recoveredDelays, 1);
});

test('computeTiltAndSpecular maps corners accurately and clamps out-of-bounds cursors', () => {
  const rect = { left: 100, top: 200, width: 400, height: 300 };

  const center = computeTiltAndSpecular(300, 350, rect, 6);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.sheenX, 50);
  assert.equal(center.sheenY, 50);

  const farTopRight = computeTiltAndSpecular(900, 0, rect, 6);
  assert.equal(farTopRight.rotateX, 6);
  assert.equal(farTopRight.rotateY, 6);
  assert.equal(farTopRight.sheenX, 100);
  assert.equal(farTopRight.sheenY, 0);
});

test('computeMagneticOffset clamps displacement to maxOffsetPx', () => {
  const rect = { left: 100, top: 100, width: 200, height: 60 };
  const result = computeMagneticOffset(500, -100, rect, 0.5, 10);
  assert.equal(result.x, 10);
  assert.equal(result.y, -10);
});

test('computeDecodeFrame preserves spaces/punctuation and finishes at exact target', () => {
  const target = 'Ne perdez plus un seul client.';
  const mid = computeDecodeFrame(target, 0.5, 2);
  assert.equal(mid.length, target.length);
  assert.equal(mid[2], ' ');
  assert.equal(mid[target.length - 1], '.');
  assert.equal(computeDecodeFrame(target, 1, 2), target);
});

test('all client scenarios expose 4 steps and one delay-recovery check', () => {
  assert.equal(WORKFLOW_SCENARIOS.length, 3);
  const scenario = getScenarioById('reservation');
  assert.equal(scenario.headline, 'Réservations qui se confirment seules');
  for (const item of WORKFLOW_SCENARIOS) {
    assert.equal(item.steps.length, 4);
    assert.ok(item.steps.some((step) => step.canSimulateDelay));
  }
});
