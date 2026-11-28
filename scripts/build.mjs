import { cp, mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const source = new URL('../src/', import.meta.url);
const output = new URL('../dist/', import.meta.url);

await mkdir(output, { recursive: true });
const files = ['index.html', 'styles.css', 'app.js', 'decision-clock.js', 'game-engine.js', 'storage.js', 'manifest.webmanifest', 'icon.svg'];
const assetFiles = ['assets/coin-mascot-zine.webp'];
const fingerprint = createHash('sha256');
for (const file of files) fingerprint.update(await readFile(new URL(file, source)));
for (const file of assetFiles) fingerprint.update(await readFile(new URL(file, source)));
fingerprint.update(await readFile(new URL('sw.js', source)));
const buildId = fingerprint.digest('hex').slice(0, 12);
const assetBase = './assets/' + buildId + '/';
await mkdir(new URL(assetBase, output), { recursive: true });
for (const file of files.filter(file => file !== 'index.html')) {
  await cp(new URL(file, source), new URL(assetBase + file, output));
  // Root aliases keep old open tabs and static tooling compatible.
  await cp(new URL(file, source), new URL(file, output));
}
for (const file of assetFiles) {
  await mkdir(new URL(assetBase + 'assets/', output), { recursive: true });
  await mkdir(new URL('assets/', output), { recursive: true });
  await cp(new URL(file, source), new URL(assetBase + file, output));
  await cp(new URL(file, source), new URL(file, output));
}
const html = (await readFile(new URL('index.html', source), 'utf8'))
  .replace('href="./styles.css"', 'href="' + assetBase + 'styles.css"')
  .replace('src="./app.js"', 'src="' + assetBase + 'app.js"')
  .replace('href="./icon.svg"', 'href="' + assetBase + 'icon.svg"');
const worker = (await readFile(new URL('sw.js', source), 'utf8'))
  .replaceAll('__BUILD_ID__', buildId).replaceAll('__ASSET_BASE__', assetBase);
// Publish complete assets before changing entry points; don't interrupt a live preview.
await writeFile(new URL('index.next.html', output), html);
await rename(new URL('index.next.html', output), new URL('index.html', output));
await writeFile(new URL('sw.next.js', output), worker);
await rename(new URL('sw.next.js', output), new URL('sw.js', output));
console.log('Built version ' + buildId + ' in dist/');
