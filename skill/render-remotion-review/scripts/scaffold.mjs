import {cp, mkdir, readdir} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const target = process.argv[2];
if (!target) throw new Error('usage: node scaffold.mjs <target-directory>');

const destination = resolve(target);
await mkdir(destination, {recursive: true});
const existing = await readdir(destination);
if (existing.length > 0) throw new Error(`target must be empty: ${destination}`);

const skillRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
await cp(resolve(skillRoot, 'assets/starter'), destination, {recursive: true, errorOnExist: true});
await mkdir(resolve(destination, 'scripts'), {recursive: true});
await cp(resolve(skillRoot, 'scripts/validate-review-data.mjs'), resolve(destination, 'scripts/validate-review-data.mjs'), {errorOnExist: true});
console.log(JSON.stringify({target: destination, scaffolded: true}));
