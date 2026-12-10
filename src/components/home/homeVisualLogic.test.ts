import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSplitPercent,
  getSplitForPreset,
  getPresetFromSplit,
  getPipelineStateForTurn,
  getNextTurn,
  calculateScoreStrokeOffset,
} from './homeVisualLogic';

test('clampSplitPercent enforces bounds and handles NaN', () => {
  assert.equal(clampSplitPercent(50), 50);
  assert.equal(clampSplitPercent(-10), 12);
  assert.equal(clampSplitPercent(110), 88);
  assert.equal(clampSplitPercent(Number.NaN), 50);
});

test('preset split mapping round-trips cleanly', () => {
  assert.equal(getPresetFromSplit(getSplitForPreset('manual')), 'manual');
  assert.equal(getPresetFromSplit(getSplitForPreset('split')), 'split');
  assert.equal(getPresetFromSplit(getSplitForPreset('automated')), 'automated');
});

test('getPipelineStateForTurn unlocks stages progressively', () => {
  const t0 = getPipelineStateForTurn(0, 4);
  assert.equal(t0.leadCaptured, false);
  assert.equal(t0.progressPercent, 0);

  const t2 = getPipelineStateForTurn(2, 4);
  assert.equal(t2.leadCaptured, true);
  assert.equal(t2.qualified, true);
  assert.equal(t2.slotLocked, false);
  assert.equal(t2.progressPercent, 50);

  const t4 = getPipelineStateForTurn(4, 4);
  assert.equal(t4.crmSynced, true);
  assert.equal(t4.progressPercent, 100);
});

test('getNextTurn loops cleanly after final turn', () => {
  assert.equal(getNextTurn(1, 4), 2);
  assert.equal(getNextTurn(4, 4), 1);
});

test('calculateScoreStrokeOffset computes SVG stroke dashoffset accurately', () => {
  const fullCircle = calculateScoreStrokeOffset(100, 24);
  assert.equal(fullCircle, 0);
  const halfCircle = calculateScoreStrokeOffset(50, 24);
  assert.ok(halfCircle > 74 && halfCircle < 76);
});
