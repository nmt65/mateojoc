import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright');
const browser = await chromium.launch({ headless:true, executablePath:process.argv[3] });
try {
  const context = await browser.newContext({ viewport:{width:390,height:844} });
  const page = await context.newPage();
  const errors=[];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4173');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    const keys=await caches.keys();
    const cache=await caches.open(keys.find(key=>key.startsWith('luna-ta-')));
    // Simulate the unversioned assets retained by a previous installation.
    await cache.put('./app.js',new Response("throw new Error('STALE_BUILD_SCRIPT');",{headers:{'Content-Type':'text/javascript'}}));
    await cache.put('./styles.css',new Response('body { background: rgb(255, 0, 255) !important; }',{headers:{'Content-Type':'text/css'}}));
  });
  await page.reload();
  await page.waitForLoadState('networkidle');
  assert.deepEqual(errors,[],'a previous app installation must not inject old scripts into new markup');
  assert.equal(await page.locator('#mode-liceu').isEnabled(),true);
  assert.notEqual(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 0, 255)');
  await page.locator('#mode-gimnaziu').click();
  await page.locator('.option-button').nth(1).click();
  await context.setOffline(true);
  await page.reload();
  assert.equal(await page.locator('#feedback-panel').isVisible(),true,'current version and progress must survive offline reload');
  console.log('Upgrade test passed: stale unversioned CSS/JS ignored, working controls, offline reload preserves progress.');
} finally { await browser.close(); }
