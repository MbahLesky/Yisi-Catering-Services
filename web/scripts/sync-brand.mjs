// Copies the shared brand files into the Next.js app before `dev` and `build`.
// brand/, assets/ and data/ at the repo root stay the single source of truth,
// so the website, printed menu, flyer and social posts never drift apart.
// The copies are git-ignored: never edit them here, edit the originals.
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(web, '..');
const copy = (from, to) => { mkdirSync(dirname(join(web, to)), { recursive: true }); cpSync(join(root, from), join(web, to), { recursive: true }); };

copy('data/menu.json', 'src/data/menu.json');
copy('assets/food', 'public/food');
copy('assets/people', 'public/people');
copy('brand/assets/logo-on-dark.png', 'public/brand/logo-on-dark.png');
for (const f of readdirSync(join(root, 'brand')).filter(f => f.startsWith('pattern-'))) copy(`brand/${f}`, `public/brand/${f}`);
for (const f of readdirSync(join(root, 'brand/fonts')).filter(f => f.endsWith('-latin.woff2'))) copy(`brand/fonts/${f}`, `src/fonts/${f}`);

// Colours: reuse brand/tokens.css, minus its @import (fonts come from next/font instead)
const tokens = readFileSync(join(root, 'brand/tokens.css'), 'utf8').replace(/@import[^;]+;\s*/, '');
mkdirSync(join(web, 'src/styles'), { recursive: true });
writeFileSync(join(web, 'src/styles/tokens.css'), tokens);

console.log('Synced brand files into web/');
