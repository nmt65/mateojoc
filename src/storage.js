import { createInitialState, validateState } from './game-engine.js';

export const STORAGE_KEY = 'luna-ta-progress';

export function loadProgress(storage) {
  try {
    if (!storage || typeof storage.getItem !== 'function') return createInitialState();
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const value = JSON.parse(raw);
    return validateState(value) ? value : createInitialState();
  } catch {
    return createInitialState();
  }
}

export function saveProgress(storage, state) {
  try {
    if (!storage || typeof storage.setItem !== 'function' || !validateState(state)) return false;
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(storage) {
  try {
    if (!storage || typeof storage.removeItem !== 'function') return false;
    storage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

