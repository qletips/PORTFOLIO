import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDecodeFrame,
  computeMagneticOffset,
  computeTiltAndSpecular,
} from './workflowEngine';

test('computeTiltAndSpecular maps corners accurately and clamps out-of-bounds cursors', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };
  const topLeft = computeTiltAndSpecular(100, 200, rect, 6);
  assert.equal(topLeft.rotateX, 6);
  assert.equal(topLeft.rotateY, -6);
  assert.equal(topLeft.sheenX, 0);
  assert.equal(topLeft.sheenY, 0);

  const clamped = computeTiltAndSpecular(999, -50, rect, 6);
  assert.equal(clamped.sheenX, 100);
  assert.equal(clamped.sheenY, 0);
});

test('computeMagneticOffset clamps displacement to maxOffsetPx', () => {
  const rect = { left: 0, top: 0, width: 100, height: 40 };
  assert.deepEqual(computeMagneticOffset(50, 20, rect, 0.25, 10), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticOffset(500, -300, rect, 0.25, 10), { x: 10, y: -10 });
});

test('computeDecodeFrame preserves spaces/punctuation and finishes at exact target', () => {
  const target = 'faute de suivi rapide.';
  const mid = computeDecodeFrame(target, 0.4, 2);
  assert.equal(mid.length, target.length);
  assert.equal(mid[5], ' ');
  assert.equal(mid[target.length - 1], '.');
  assert.equal(computeDecodeFrame(target, 1, 2), target);
});
