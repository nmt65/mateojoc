import test from 'node:test';
import assert from 'node:assert/strict';
import { openClock, secondsLeft } from '../src/decision-clock.js';
import { createInitialState, applyDecision, continueAfterFeedback } from '../src/game-engine.js';
import { saveProgress, loadProgress } from '../src/storage.js';

const playing = () => ({ ...createInitialState('liceu'), started: true });
test('deadline tracks elapsed wall time even when ticks are suspended', () => {
  const clock = openClock(playing(), 1000);
  assert.equal(secondsLeft(clock, 1000), 20);
  assert.equal(secondsLeft(clock, 6500), 15);
  assert.equal(secondsLeft(clock, 21000), 0);
  assert.equal(secondsLeft(clock, 90000), 0);
});
test('reload preserves the deadline and continuing starts the next day clock', () => {
  const state = playing(); state.clock = openClock(state, 1000);
  let raw; const storage = { setItem(k,v) { raw=v; }, getItem() { return raw; } };
  assert.equal(saveProgress(storage,state), true);
  const restored = loadProgress(storage);
  assert.deepEqual(openClock(restored, 9000), state.clock);
  const feedback = applyDecision(restored, 'friends-wait');
  assert.equal(openClock(feedback, 10000), null);
  assert.equal(openClock(continueAfterFeedback(feedback), 10000).deadline, 30000);
});
test('gimnaziu, intro, feedback and completion never run a clock', () => {
  assert.equal(openClock({ ...playing(), mode: 'gimnaziu' }), null);
  assert.equal(openClock(createInitialState()), null);
  assert.equal(openClock({ ...playing(), pendingFeedback: 'friends-wait' }), null);
  assert.equal(openClock({ ...playing(), completed: true }), null);
});
test('accessible extra-time option gives ten times the standard limit', () => {
  assert.equal(openClock({ ...playing(), extraTime: true }, 0).deadline, 200000);
});
