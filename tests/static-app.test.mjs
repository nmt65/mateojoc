import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('static app exposes the complete game shell and PWA assets', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const css = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../dist/manifest.webmanifest', import.meta.url), 'utf8'));

  for (const id of ['app', 'game-screen', 'summary-screen', 'reset-dialog', 'toast-region']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  for (const id of ['mode-gimnaziu', 'mode-liceu']) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(html, /LUNA TA/);
  assert.match(html, /Gimnaziu \+ Liceu/);
  assert.match(html, /Alex și Mara/);
  assert.match(html, /Regula 1-1-1/);
  for (const id of ['day-route', 'decision-timer', 'timer-value', 'retry-decision', 'extra-time']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /aria-labelledby="progress-label"/);
  assert.match(html, /role="progressbar"/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media print/);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.lang, 'ro');
});

test('production code avoids native dialogs and fake links', async () => {
  const sources = await Promise.all([
    readFile(new URL('../dist/index.html', import.meta.url), 'utf8'),
    readFile(new URL('../dist/app.js', import.meta.url), 'utf8'),
  ]);
  const joined = sources.join('\n');
  assert.doesNotMatch(joined, /(?:window\.)?(?:alert|confirm|prompt)\s*\(/);
  assert.doesNotMatch(joined, /href=["']#["']/);
});
