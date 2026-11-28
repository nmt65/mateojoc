import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const source = new URL('../src/', import.meta.url);
const output = new URL('../dist/', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const files = ['index.html', 'styles.css', 'app.js', 'game-engine.js', 'storage.js', 'manifest.webmanifest', 'icon.svg'];
for (const file of files) {
  await cp(new URL(file, source), new URL(file, output));
}
await mkdir(new URL('assets/', output), { recursive: true });
await cp(new URL('assets/hero-budget.webp', source), new URL('assets/hero-budget.webp', output));
const fingerprint = createHash('sha256');
for (const file of files) fingerprint.update(await readFile(new URL(file, source)));
fingerprint.update(await readFile(new URL('assets/hero-budget.webp', source)));
const buildId = fingerprint.digest('hex').slice(0, 12);
const worker = (await readFile(new URL('sw.js', source), 'utf8')).replaceAll('__BUILD_ID__', buildId);
await writeFile(new URL('sw.js', output), worker);
console.log('Built static app in dist/');

