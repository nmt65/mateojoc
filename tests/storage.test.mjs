import test from 'node:test';
import assert from 'node:assert/strict';

import { createInitialState } from '../src/game-engine.js';
import { clearProgress, loadProgress, saveProgress } from '../src/storage.js';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

test('saves and loads valid progress', () => {
  const storage = memoryStorage();
  const state = { ...createInitialState(), started: true };
  assert.equal(saveProgress(storage, state), true);
  assert.deepEqual(loadProgress(storage), state);
});

test('invalid persisted data falls back to a fresh state', () => {
  const storage = memoryStorage();
  storage.setItem('luna-ta-progress', '{"day":99}');
  assert.deepEqual(loadProgress(storage), createInitialState());
});

test('storage access errors never break the game', () => {
  const broken = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
    removeItem() { throw new Error('blocked'); },
  };
  assert.deepEqual(loadProgress(broken), createInitialState());
  assert.equal(saveProgress(broken, createInitialState()), false);
  assert.equal(clearProgress(broken), false);
});

test('missing storage or missing state never reports a successful save', () => {
  assert.equal(saveProgress(undefined, createInitialState()), false);
  assert.equal(saveProgress(memoryStorage(), undefined), false);
  assert.equal(clearProgress(undefined), false);
});

test('clear removes saved progress', () => {
  const storage = memoryStorage();
  saveProgress(storage, createInitialState());
  assert.equal(clearProgress(storage), true);
  assert.deepEqual(loadProgress(storage), createInitialState());
});

