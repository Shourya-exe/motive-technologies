import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_INTRO_TIMELINE,
  getIntroPhaseForElapsed,
  shouldSkipIntro,
} from './introTimeline';

test('getIntroPhaseForElapsed progresses through all 5 choreography stages', () => {
  assert.equal(getIntroPhaseForElapsed(0), 'badge');
  assert.equal(getIntroPhaseForElapsed(500), 'badge');
  assert.equal(getIntroPhaseForElapsed(DEFAULT_INTRO_TIMELINE.revealAtMs), 'reveal');
  assert.equal(getIntroPhaseForElapsed(1400), 'reveal');
  assert.equal(getIntroPhaseForElapsed(DEFAULT_INTRO_TIMELINE.liftAtMs), 'lift');
  assert.equal(getIntroPhaseForElapsed(2100), 'lift');
  assert.equal(getIntroPhaseForElapsed(DEFAULT_INTRO_TIMELINE.exitAtMs), 'exit');
  assert.equal(getIntroPhaseForElapsed(DEFAULT_INTRO_TIMELINE.doneAtMs), 'done');
  assert.equal(getIntroPhaseForElapsed(9999), 'done');
});

test('getIntroPhaseForElapsed handles negative or NaN elapsed times safely', () => {
  assert.equal(getIntroPhaseForElapsed(-50), 'badge');
  assert.equal(getIntroPhaseForElapsed(Number.NaN), 'badge');
});

test('shouldSkipIntro respects reduced motion and autostart query parameter', () => {
  assert.equal(shouldSkipIntro({ prefersReducedMotion: true, search: '' }), true);
  assert.equal(shouldSkipIntro({ prefersReducedMotion: false, search: '?autostart=1' }), true);
  assert.equal(shouldSkipIntro({ prefersReducedMotion: false, search: '?skipIntro=1' }), true);
  assert.equal(shouldSkipIntro({ prefersReducedMotion: false, search: '' }), false);
});
