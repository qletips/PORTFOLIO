import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampProgress,
  computeActiveChapter,
  computeDepthOffset,
  computeSectionScrollProgress,
  isNavbarOverLightBand,
} from './scrollCraft.ts';

test('clampProgress keeps values cleanly within [0, 1]', () => {
  assert.equal(clampProgress(-0.4), 0);
  assert.equal(clampProgress(0.5), 0.5);
  assert.equal(clampProgress(1.8), 1);
  assert.equal(clampProgress(Number.NaN), 0);
});

test('computeSectionScrollProgress maps top/mid/bottom scroll positions accurately', () => {
  assert.equal(computeSectionScrollProgress(120, 2400, 900), 0);
  assert.equal(computeSectionScrollProgress(-750, 2400, 900), 0.5);
  assert.equal(computeSectionScrollProgress(-1600, 2400, 900), 1);
});

test('computeActiveChapter selects valid chapter index across timeline bounds', () => {
  assert.equal(computeActiveChapter(0, 4), 0);
  assert.equal(computeActiveChapter(0.24, 4), 0);
  assert.equal(computeActiveChapter(0.26, 4), 1);
  assert.equal(computeActiveChapter(0.55, 4), 2);
  assert.equal(computeActiveChapter(0.85, 4), 3);
  assert.equal(computeActiveChapter(1, 4), 3);
});

test('computeDepthOffset scales independent pointer and scroll planes', () => {
  const far = computeDepthOffset(0.5, 0.5, 16, 40);
  const near = computeDepthOffset(0.5, 0.5, 40, 120);
  assert.deepEqual(far, { pointerPx: 8, scrollPx: -20 });
  assert.deepEqual(near, { pointerPx: 20, scrollPx: -60 });
});

test('isNavbarOverLightBand detects when floating header crosses the inverted stone band', () => {
  assert.equal(isNavbarOverLightBand(120, 900, 44), false);
  assert.equal(isNavbarOverLightBand(20, 640, 44), true);
  assert.equal(isNavbarOverLightBand(-600, -10, 44), false);
});
