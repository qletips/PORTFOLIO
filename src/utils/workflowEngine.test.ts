import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_SIMULATION_STATS,
  WORKFLOW_SCENARIOS,
  applyCompletedRun,
  computeDecodeFrame,
  computeMagneticOffset,
  computeSimulationTotals,
  computeTiltAndSpecular,
  formatLogTimestamp,
  getScenarioById,
} from './workflowEngine';

test('formatLogTimestamp outputs HH:MM:SS.mmm with zero padding', () => {
  const sample = new Date(2026, 11, 29, 9, 4, 7, 15);
  assert.equal(formatLogTimestamp(sample), '09:04:07.015');
});

test('computeSimulationTotals handles empty and populated histories', () => {
  assert.deepEqual(computeSimulationTotals(INITIAL_SIMULATION_STATS), {
    averageLatencyMs: 0,
    resilienceRate: '99.98%',
  });

  const scenario = getScenarioById('reservation');
  const afterFirst = applyCompletedRun(INITIAL_SIMULATION_STATS, scenario, true, 320);
  const afterSecond = applyCompletedRun(afterFirst, scenario, false, 280);

  assert.equal(afterSecond.totalRuns, 2);
  assert.equal(afterSecond.successfulRuns, 2);
  assert.equal(afterSecond.recoveredRetries, 1);
  assert.equal(afterSecond.minutesSaved, 16);

  assert.deepEqual(computeSimulationTotals(afterSecond), {
    averageLatencyMs: 300,
    resilienceRate: '100.00%',
  });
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
  const target = "L'automatisation invisible.";
  const mid = computeDecodeFrame(target, 0.5, 2);
  assert.equal(mid.length, target.length);
  assert.equal(mid[1], "'");
  assert.equal(mid[target.length - 1], '.');
  assert.equal(computeDecodeFrame(target, 1, 2), target);
});

test('all workflow scenarios expose 4 sequential steps with positive time savings', () => {
  assert.equal(WORKFLOW_SCENARIOS.length, 3);
  for (const scenario of WORKFLOW_SCENARIOS) {
    assert.equal(scenario.steps.length, 4);
    assert.ok(scenario.minutesSavedPerRun > 0);
    assert.ok(scenario.steps.some((step) => step.shouldSimulateRetry));
  }
});
