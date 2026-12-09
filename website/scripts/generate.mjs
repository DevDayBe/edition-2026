#!/usr/bin/env node
/**
 * Génère les données et les pages du site à partir :
 *  - de l'export Sessionize figé dans data/sessionize/ (sessions + speakers),
 *  - de data/parcours.json (parcours DevDay par session),
 *  - des fichiers réellement déposés dans ../talks/<slug>/.
 *
 * Sorties : src/data/{talks,speakers,stats}.json et docs/talks/**.
 * Lancé automatiquement avant `npm run build` / `npm run start`.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, '..');
const repo = path.resolve(site, '..');
const talksDir = path.join(repo, 'talks');
const dataDir = path.join(site, 'data');
const outData = path.join(site, 'src', 'data');
const outDocs = path.join(site, 'docs', 'talks');

const GITHUB = 'https://github.com/DevDayBe/edition-2026';
const BRANCH = 'main';

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const sessionsRaw = readJson(path.join(dataDir, 'sessionize', 'Sessions.json'))[0].sessions;
const speakersRaw = readJson(path.join(dataDir, 'sessionize', 'Speakers.json'));
const parcoursById = readJson(path.join(dataDir, 'parcours.json'));

/** Même règle que la création initiale des dossiers talks/ (build_repo.py). */
export function slugify(title) {
  let s = title.replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/æ/g, 'ae').replace(/Æ/g, 'Ae');
  s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  s = s.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().replace(/-+/g, '-');
  if (s.length > 55) s = s.slice(0, 55).replace(/-[^-]*$/, '');
  return s;
}

const PARCOURS = [
  {name: 'Plénière', slug: 'pleniere', position: 1, description: 'Les keynotes qui ouvrent et ferment la journée, pour tous les publics.'},
  {name: 'Développeurs', slug: 'developpeurs', position: 2, description: 'Architecture, cloud, IA appliquée, craft : le cœur historique du DevDay.'},
  {name: 'AI Builders', slug: 'ai-builders', position: 3, description: 'Transformer une idée en produit avec l’IA, les agents et l’automatisation.'},
  {name: 'Alliage', slug: 'alliage', position: 4, description: 'Le parcours où développeurs, builders et executives se rencontrent.'},
  {name: 'Executives', slug: 'executives', position: 5, description: 'Stratégie, adoption de l’IA et transformation des organisations.'},
];
const parcoursMeta = Object.fromEntries(PARCOURS.map((p) => [p.name, p]));

const category = (s, name) => {
  const c = s.categories.find((x) => x.name === name);
  return c?.categoryItems?.[0]?.name ?? null;
};
const lang = (s) => (category(s, 'Language') === 'English' ? 'EN' : 'FR');
// L'API Sessionize exporte les horaires en UTC : on les affiche à l'heure de Mons.
const timeFmt = new Intl.DateTimeFormat('fr-BE', {hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Brussels'});
const localTime = (iso) => (iso ? timeFmt.format(new Date(iso)).replace('h', ':') : null);

const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/');
const fileUrl = (slug, rel) => `${GITHUB}/blob/${BRANCH}/talks/${encodePath(slug + '/' + rel)}`;
const rawUrl = (slug, rel) => `${GITHUB}/raw/${BRANCH}/talks/${encodePath(slug + '/' + rel)}`;
const folderUrl = (slug) => `${GITHUB}/tree/${BRANCH}/talks/${encodeURIComponent(slug)}`;

function listFiles(dir, base = '') {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith('.')) continue;
    const rel = base ? `${base}/${e.name}` : e.name;
    if (e.isDirectory()) {
      if (['node_modules', 'target', 'bin', 'obj', 'dist', '_unzip'].includes(e.name)) continue;
      out.push(...listFiles(path.join(dir, e.name), rel));
    } else if (!(base === '' && e.name === 'README.md')) {
      out.push({name: e.name, path: rel, size: fs.statSync(path.join(dir, e.name)).size});
    }
  }
  return out;
}

const speakerPhoto = (id) =>
  fs.existsSync(path.join(site, 'static', 'img', 'speakers', `${id}.jpg`)) ? `/img/speakers/${id}.jpg` : null;

const speakersById = Object.fromEntries(speakersRaw.map((p) => [p.id, p]));

const talks = sessionsRaw
  .filter((s) => !s.isServiceSession && s.speakers.length)
  .map((s) => {
    const id = String(s.id);
    const slug = slugify(s.title);
    const parcours = parcoursById[id] ?? 'Développeurs';
    const files = listFiles(path.join(talksDir, slug));
    const readme = path.join(talksDir, slug, 'README.md');
    return {
      id,
      slug,
      title: s.title,
      description: s.description ?? '',
      parcours,
      parcoursSlug: parcoursMeta[parcours].slug,
      format: category(s, 'Session format'),
      level: category(s, 'Level'),
      lang: lang(s),
      room: (s.room ?? '').replace(/\s+/g, ' ').trim(),
      startsAt: localTime(s.startsAt),
      endsAt: localTime(s.endsAt),
      speakers: s.speakers.map((sp) => ({
        id: sp.id,
        name: sp.name,
        tagline: speakersById[sp.id]?.tagLine ?? '',
        photo: speakerPhoto(sp.id),
      })),
      files: files.map((f) => ({...f, url: fileUrl(slug, f.path), rawUrl: rawUrl(slug, f.path)})),
      folderUrl: folderUrl(slug),
      folderExists: fs.existsSync(readme),
      feedbackUrl: `https://openfeedback.io/devday2026/0/${id}`,
      sessionizeUrl: `https://sessionize.com/s/${sp0(s)}/${slug}/${id}`,
    };
  })
  .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? '') || a.title.localeCompare(b.title, 'fr'));

function sp0(s) {
  const p = speakersById[s.speakers[0]?.id];
  return p ? `${p.firstName}-${p.lastName}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-') : 'speaker';
}

const speakers = speakersRaw
  .map((p) => ({
    id: p.id,
    name: p.fullName,
    firstName: p.firstName,
    lastName: p.lastName,
    tagline: p.tagLine ?? '',
    bio: p.bio ?? '',
    photo: speakerPhoto(p.id),
    links: (p.links ?? []).filter((l) => l.linkType !== 'Sessionize').map((l) => ({title: l.title, url: l.url, type: l.linkType})),
    talks: talks.filter((t) => t.speakers.some((x) => x.id === p.id)).map((t) => ({id: t.id, slug: t.slug, title: t.title, parcours: t.parcours})),
  }))
  .filter((p) => p.talks.length)
  .sort((a, b) => a.lastName.localeCompare(b.lastName, 'fr') || a.firstName.localeCompare(b.firstName, 'fr'));

const stats = {
  talks: talks.length,
  speakers: speakers.length,
  talksWithFiles: talks.filter((t) => t.files.length).length,
  files: talks.reduce((n, t) => n + t.files.length, 0),
  generatedAt: new Date().toISOString(),
};

// ---- écriture des données ----
fs.mkdirSync(outData, {recursive: true});
fs.writeFileSync(path.join(outData, 'talks.json'), JSON.stringify(talks, null, 1));
fs.writeFileSync(path.join(outData, 'speakers.json'), JSON.stringify(speakers, null, 1));
fs.writeFileSync(path.join(outData, 'stats.json'), JSON.stringify(stats, null, 1));
fs.writeFileSync(path.join(outData, 'parcours.json'), JSON.stringify(PARCOURS, null, 1));

// ---- écriture des pages talks ----
fs.rmSync(outDocs, {recursive: true, force: true});
fs.mkdirSync(outDocs, {recursive: true});
const yaml = (v) => JSON.stringify(v);

fs.writeFileSync(
  path.join(outDocs, '_category_.json'),
  JSON.stringify({label: 'Talks', position: 1, collapsed: false, link: {type: 'doc', id: 'talks/index'}}, null, 2),
);
fs.writeFileSync(
  path.join(outDocs, 'index.mdx'),
  `---
title: Les talks
description: ${yaml(`${stats.talks} talks, ${stats.speakers} speakers — slides et ressources de l’édition 2026.`)}
hide_table_of_contents: true
---

import TalkList from '@site/src/components/TalkList';

${stats.talks} talks, ${stats.speakers} speakers. Chaque talk a son dossier dans le dépôt : les slides et ressources apparaissent ici dès qu’elles sont déposées. **${stats.talksWithFiles} talks** ont déjà leurs fichiers.

<TalkList />
`,
);

for (const p of PARCOURS) {
  const dir = path.join(outDocs, p.slug);
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(
    path.join(dir, '_category_.json'),
    JSON.stringify({label: p.name, position: p.position, link: {type: 'doc', id: `talks/${p.slug}/index`}}, null, 2),
  );
  fs.writeFileSync(
    path.join(dir, 'index.mdx'),
    `---
title: ${yaml(p.name)}
description: ${yaml(p.description)}
hide_table_of_contents: true
---

import TalkList from '@site/src/components/TalkList';

${p.description}

<TalkList parcours=${yaml(p.name)} />
`,
  );
}

for (const t of talks) {
  const short = t.title.length > 46 ? t.title.slice(0, 44).replace(/\s+\S*$/, '') + '…' : t.title;
  const desc = (t.description || `${t.speakers.map((s) => s.name).join(', ')} — DevDay 2026`).replace(/\s+/g, ' ').slice(0, 160);
  fs.writeFileSync(
    path.join(outDocs, t.parcoursSlug, `${t.slug}.mdx`),
    `---
id: ${t.slug}
slug: /talks/${t.slug}
title: ${yaml(t.title)}
sidebar_label: ${yaml(short)}
description: ${yaml(desc)}
hide_table_of_contents: true
---

import Talk from '@site/src/components/Talk';

<Talk id=${yaml(t.id)} />
`,
  );
}

console.log(`✔ ${stats.talks} talks (${stats.talksWithFiles} avec fichiers, ${stats.files} fichiers), ${stats.speakers} speakers`);
const missing = talks.filter((t) => !t.folderExists);
if (missing.length) console.warn(`⚠ dossiers talks/ manquants : ${missing.map((t) => t.slug).join(', ')}`);
