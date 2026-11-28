import { access, readFile } from 'node:fs/promises';

const required = ['index.html', 'styles.css', 'app.js', 'game-engine.js', 'storage.js', 'manifest.webmanifest', 'icon.svg', 'sw.js', 'assets/hero-budget.webp'];
await Promise.all(required.map((file) => access(new URL(`../dist/${file}`, import.meta.url))));
const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
if (!html.includes('lang="ro"') || !html.includes('manifest.webmanifest')) throw new Error('Static shell is incomplete');
console.log(`Static check passed (${required.length} assets)`);

