// make.fun news-image-20261206 entry. The sandbox has no network and runs this
// program twice, requiring both runs to emit identical bytes, so the front page
// is pre-rendered to entry.png beside this file and copied straight out.
import { mkdirSync, copyFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const pageName = 'entry.png';
const source = resolve(dirname(fileURLToPath(import.meta.url)), pageName);
const target = resolve(outDir, pageName);

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
process.stdout.write(`entry written to ${target}\n`);
