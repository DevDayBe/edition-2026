#!/usr/bin/env node
/** Rafraîchit l'export Sessionize figé dans data/sessionize/ (API publique, sans clé). */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ENDPOINT = 'https://sessionize.com/api/v2/ydfx0kbq/view';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'sessionize');
fs.mkdirSync(dir, {recursive: true});

for (const view of ['Sessions', 'Speakers']) {
  const res = await fetch(`${ENDPOINT}/${view}`);
  if (!res.ok) throw new Error(`${view}: HTTP ${res.status}`);
  const json = await res.json();
  fs.writeFileSync(path.join(dir, `${view}.json`), JSON.stringify(json, null, 1));
  console.log(`✔ ${view}.json`);
}
console.log('Pensez à relancer `npm run generate` puis à vérifier data/parcours.json pour les nouvelles sessions.');
