import test from 'node:test';
import assert from 'node:assert/strict';

import {
  applyDecision,
  continueAfterFeedback,
  createInitialState,
  getOutcome,
  getDays,
  getResolvedCard,
  validateState,
} from '../src/game-engine.js';

test('initial state matches the fictional student budget from the brief', () => {
  const state = createInitialState();
  assert.equal(state.total, 1800);
  assert.equal(state.needsPaid, 730);
  assert.equal(state.goal, 300);
  assert.equal(state.free, 770);
  assert.equal(state.day, 0);
});

test('middle-school mode uses a smaller budget and a complete 30-day path', () => {
  const state = createInitialState('gimnaziu');
  assert.equal(state.total, 300);
  assert.equal(state.free, 100);
  assert.equal(state.goal, 80);
  assert.equal(getDays('gimnaziu').length, 30);
  const chosen = applyDecision(state, 'gym-snack-small');
  assert.equal(chosen.free, 93);
  assert.equal(chosen.protected, 8);
});

test('middle-school mode also has a legal deficit path', () => {
  const path = ['gym-snack-buy', 'gym-game-buy', 'gym-school-fancy', 'gym-friends-buy', 'gym-cards-buy', 'gym-trip-fast', 'gym-surprise-pay'];
  const state = path.reduce((current, optionId) => continueAfterFeedback(applyDecision(current, optionId)), createInitialState('gimnaziu'));
  assert.equal(getOutcome(state).status, 'deficitar');
});

test('buying now deducts the full cost and records an impulsive choice', () => {
  const state = applyDecision(createInitialState(), 'friends-buy');
  assert.equal(state.free, 650);
  assert.equal(state.spentWants, 120);
  assert.equal(state.impulsiveChoices, 1);
  assert.equal(state.day, 1);
});

test('waiting can select the cheaper alternative and protect money', () => {
  let state = applyDecision(createInitialState(), 'friends-wait');
  assert.equal(state.free, 710);
  assert.equal(state.spentWants, 60);
  assert.equal(state.protected, 60);
});

test('skipping a purchase protects its whole cost', () => {
  const state = applyDecision(createInitialState(), 'friends-skip');
  assert.equal(state.free, 770);
  assert.equal(state.protected, 120);
  assert.equal(state.day, 1);
});

test('essential surprise is paid as a need and leaves the goal intact', () => {
  const path = [
    'friends-skip',
    'headphones-wait',
    'subscription-check',
    'snack-skip',
    'game-wait',
    'delivery-normal',
  ];
  const base = path.reduce((state, optionId) => applyDecision(state, optionId), createInitialState());
  const state = applyDecision(base, 'surprise-pay');
  assert.equal(state.needsPaid, base.needsPaid + 150);
  assert.equal(state.free, base.free - 150);
  assert.equal(state.goal, 300);
  assert.equal(state.day, 7);
});

test('using the goal reserve still records the essential expense', () => {
  const path = ['friends-skip', 'headphones-wait', 'subscription-check', 'snack-skip', 'game-wait', 'delivery-normal'];
  const base = path.reduce((state, optionId) => continueAfterFeedback(applyDecision(state, optionId)), createInitialState());
  const state = applyDecision(base, 'surprise-reserve');
  assert.equal(state.needsPaid, base.needsPaid + 150);
  assert.equal(state.goal, base.goal - 150);
  assert.equal(state.free, base.free);
});

test('feedback survives reload until the player explicitly continues', () => {
  const chosen = applyDecision(createInitialState(), 'friends-wait');
  assert.equal(chosen.pendingFeedback, 'friends-wait');
  assert.equal(validateState(chosen), true);
  const continued = continueAfterFeedback(chosen);
  assert.equal(continued.pendingFeedback, null);
  assert.equal(continued.day, 1);
});

test('at least one legal path reaches the deficit outcome', () => {
  let state = createInitialState();
  while (!state.completed) {
    const current = getResolvedCard(state);
    state = continueAfterFeedback(applyDecision(state, current.options[0].id));
  }
  assert.equal(state.completed, true);
  assert.ok(state.free < 0);
  assert.equal(getOutcome(state).status, 'deficitar');
});

test('randomized order is stable for a saved seed and changes between seeds', () => {
  const first = getDays('liceu', 12345).map((day) => day.id);
  const again = getDays('liceu', 12345).map((day) => day.id);
  const other = getDays('liceu', 67890).map((day) => day.id);
  assert.deepEqual(first, again);
  assert.notDeepEqual(first, other);
  assert.equal(first.length, 30);
  assert.equal(new Set(first).size, 30);
});

test('outcome distinguishes balanced, tight, and deficit budgets', () => {
  assert.equal(getOutcome({ ...createInitialState(), free: 500 }).status, 'echilibrat');
  assert.equal(getOutcome({ ...createInitialState(), free: 80 }).status, 'tensionat');
  assert.equal(getOutcome({ ...createInitialState(), free: -1 }).status, 'deficitar');
});

test('validation rejects corrupt or impossible persisted state', () => {
  assert.equal(validateState(null), false);
  assert.equal(validateState({ ...createInitialState(), day: 99 }), false);
  assert.equal(validateState({ ...createInitialState(), free: '770' }), false);
  assert.equal(validateState({ ...createInitialState(), free: 999999 }), false);
  assert.equal(validateState({ ...createInitialState(), rule: { target: '<img onerror=alert(1)>', leak: '', shield: '' } }), false);
  assert.equal(validateState(createInitialState()), true);
});
