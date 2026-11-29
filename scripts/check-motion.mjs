import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright');
const browser = await chromium.launch({ headless: true, executablePath: process.argv[3] });
await mkdir('artifacts/motion', { recursive: true });
try {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion, serviceWorkers: 'block' });
    const page = await context.newPage();
    await page.addInitScript(() => { crypto.getRandomValues = array => { array.fill(12345); return array; }; });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:4173');
    await page.locator('#mode-gimnaziu').click();
    await page.evaluate(() => document.querySelector('#mode-gimnaziu').click());
    assert.match(await page.locator('#progress-label').textContent(), /Ziua 1 din 30/);
    const animations = await page.evaluate(() => document.getAnimations().map(animation => animation.effect.getKeyframes()));
    assert.ok(animations.length > 0, 'navigation has visible feedback');
    if (reducedMotion === 'reduce') {
      assert.equal(await page.locator('.slide-outgoing').count(), 0);
      assert.ok(animations.flat().every(frame => !frame.translate && !frame.rotate && !frame.scale), 'reduced motion has no spatial movement');
    } else {
      assert.equal(await page.locator('.slide-outgoing').count(), 0, 'no duplicated pages');
      assert.ok(animations.flat().every(frame => !frame.clipPath), 'no sharp clipping wipe');
      assert.ok(await page.locator('#scene-art img').evaluate(node => node.getAnimations().some(animation => animation.effect.getTiming().duration >= 1000)), 'coin has an expressive gesture');
    }
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `artifacts/motion/phone-${reducedMotion}.png`, fullPage: true });
    // Complete the entire month, including rapid duplicate continuation events.
    const variants = new Set();
    for (let day = 1; day <= 30; day++) {
      const before = await page.locator('#free-amount').getAttribute('data-amount');
      await page.locator('.option-button').first().click();
      await page.locator('#feedback-panel').waitFor({ state: 'visible' });
      if (day === 1) {
        const target = await page.locator('#free-amount').getAttribute('data-amount');
        assert.notEqual(before, target, 'seeded first choice changes the budget');
        if (reducedMotion === 'no-preference') {
          await page.waitForTimeout(120);
          const intermediate = Number((await page.locator('#free-amount').textContent()).replace(/[^\d-]/g, ''));
          assert.ok(intermediate > Number(target) && intermediate < Number(before), 'balance counts through intermediate amounts');
        }
        await page.waitForTimeout(800);
        assert.equal(Number((await page.locator('#free-amount').textContent()).replace(/[^\d-]/g, '')), Number(target));
      }
      await page.evaluate(() => {
        const next = document.querySelector('#continue-button');
        next.click(); next.click();
      });
      if (day < 30) {
        assert.match(await page.locator('#progress-label').textContent(), new RegExp(`Ziua ${day + 1} din 30`));
        variants.add(await page.locator('#game-screen').getAttribute('data-transition'));
        // Fast continuation settles the balance to the saved value.
        assert.equal(Number((await page.locator('#free-amount').textContent()).replace(/[^\d-]/g, '')), Number(await page.locator('#free-amount').getAttribute('data-amount')));
      }
    }
    if (reducedMotion === 'no-preference') assert.equal(variants.size, 3, 'days use three distinct entrances');
    await page.locator('#summary-screen').waitFor({ state: 'visible' });
    await page.waitForTimeout(1300);
    assert.equal(await page.locator('.slide-outgoing').count(), 0, 'snapshots are removed');
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0, 'animations settle');
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    }
    await page.locator('#reset-button').click();
    await page.locator('#confirm-reset').click();
    await page.locator('#intro-screen').waitFor({ state: 'visible' });
    await page.locator('#mode-liceu').click();
    await page.waitForTimeout(1100);
    assert.ok(Number((await page.locator('#timer-value').textContent()).replace('s', '')) < 20, 'clock runs during navigation');
    await page.reload();
    assert.ok(Number((await page.locator('#timer-value').textContent()).replace('s', '')) < 20, 'reload preserves deadline');
    await page.locator('.option-button').first().click();
    await page.reload();
    await page.locator('#feedback-panel').waitFor({ state: 'visible' });
    await page.locator('#continue-button').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(550);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'game-title');
    assert.deepEqual(errors, []);
    console.log(`${reducedMotion}: full month, rapid clicks, cleanup, reset, clock, reload, keyboard and responsive checks passed`);
    await context.close();
  }
} finally { await browser.close(); }
