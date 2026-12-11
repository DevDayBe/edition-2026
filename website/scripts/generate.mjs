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

// Sessionize crée parfois deux profils pour la même personne (un par session) :
// on fusionne par nom normalisé. Le profil « principal » est celui qui a un portrait devday.be,
// sinon celui qui a le plus de liens ; les autres ids sont redirigés vers lui.
const normName = (n) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const devdayPathEarly = path.join(site, 'data', 'devday-speakers.json');
const devdayEarly = fs.existsSync(devdayPathEarly) ? JSON.parse(fs.readFileSync(devdayPathEarly, 'utf8')) : {};
const aliasOf = {};
{
  const groups = {};
  for (const p of speakersRaw) (groups[normName(p.fullName)] ??= []).push(p);
  for (const g of Object.values(groups)) {
    if (g.length < 2) continue;
    const score = (p) => (devdayEarly[p.id]?.portrait ? 100 : 0) + (p.links?.length ?? 0);
    const main = [...g].sort((a, b) => score(b) - score(a))[0];
    for (const p of g) if (p !== main) {
      aliasOf[p.id] = main.id;
      // liens du doublon absents du principal
      main.links = [...(main.links ?? []), ...(p.links ?? []).filter((l) => !(main.links ?? []).some((m) => m.url === l.url))];
    }
  }
}
const canonical = (id) => aliasOf[id] ?? id;
const speakersById = Object.fromEntries(speakersRaw.map((p) => [p.id, p]));
// Portraits « présentation », entreprise et logo repris de devday.be (data/devday-speakers.json, images dans static/img/portraits|companies)
const devdayPath = path.join(site, 'data', 'devday-speakers.json');
const devday = fs.existsSync(devdayPath) ? JSON.parse(fs.readFileSync(devdayPath, 'utf8')) : {};
const fromDevday = (id) => {
  const d = devday[id] ?? {};
  return {portrait: d.portrait ?? null, company: d.company ?? '', companyLogo: d.companyLogo ?? null, devdayUrl: d.devdayUrl ?? null};
};

// ---- liens « retrouver le speaker » (Sessionize) ----
const LINK_LABEL = {LinkedIn: 'LinkedIn', Twitter: 'X', Blog: 'Blog', Company_Website: 'Entreprise'};
const SKIP_LINK_TYPES = new Set(['Sessionize', 'Facebook', 'Instagram']);
const LINK_ORDER = ['LinkedIn', 'GitHub', 'X', 'Bluesky', 'Blog', 'dev.to', 'Site', 'Entreprise'];
function hostLabel(url) {
  const h = (() => { try { return new URL(url).hostname.toLowerCase(); } catch { return ''; } })();
  if (h.includes('github.com')) return 'GitHub';
  if (h.includes('bsky.app')) return 'Bluesky';
  if (h.includes('dev.to')) return 'dev.to';
  if (h.includes('linkedin')) return 'LinkedIn';
  if (h.includes('twitter.com') || h === 'x.com' || h === 'www.x.com') return 'X';
  if (h.includes('medium.com')) return 'Blog';
  return 'Site';
}
const rank = (l) => (LINK_ORDER.includes(l.label) ? LINK_ORDER.indexOf(l.label) : 99);
const sortLinks = (links) => links.sort((a, b) => rank(a) - rank(b));
function sessionizeLinks(p) {
  const out = [];
  for (const l of p?.links ?? []) {
    if (SKIP_LINK_TYPES.has(l.linkType)) continue;
    const url = l.url.trim().replace(/^Https/, 'https').replace(/^http:\/\/(www\.)?(twitter|linkedin|x)\.com/, 'https://$1$2.com');
    const label = LINK_LABEL[l.linkType] ?? hostLabel(url);
    if (!out.some((x) => x.label === label)) out.push({label, url});
  }
  return sortLinks(out);
}

// ---- sections maintenues à la main dans talks/<slug>/README.md ----
// « ## Ressources citées dans les slides » / « ## Liens partagés par le speaker » : listes de liens
// « ## Retrouver le(s) speaker(s) » : « - **Nom** — [LinkedIn](url) · [GitHub](url) »
// Markdown minimal (paragraphes, listes, gras/italique/code, liens) -> HTML, pour le résumé
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inlineMd(t) {
  return esc(t)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
}
function mdToHtml(md) {
  const out = [];
  let para = [], list = [];
  const flush = () => {
    if (para.length) out.push(`<p>${inlineMd(para.join(' '))}</p>`), (para = []);
    if (list.length) out.push(`<ul>${list.map((l) => `<li>${inlineMd(l)}</li>`).join('')}</ul>`), (list = []);
  };
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    if (/^>/.test(line)) continue; // encart « généré par IA » : le site affiche le sien
    const li = line.match(/^[-*] (.*)$/);
    if (li) { if (para.length) flush(); list.push(li[1]); continue; }
    if (!line.trim()) { flush(); continue; }
    if (list.length) flush();
    para.push(line.trim());
  }
  flush();
  return out.join('\n');
}

// Fichiers servis directement par le site (visionneuse intégrée) : PDF, Markdown, images, HTML
const VIEWABLE = /\.(pdf|md|txt|png|jpe?g|gif|svg|webp|html?)$/i;
const staticTalks = path.join(site, 'static', 'talks');
fs.rmSync(staticTalks, {recursive: true, force: true});
// Nom de fichier ASCII pour l'URL servie par le site (les accents/espaces restent dans le dépôt)
const asciiSafe = (seg) =>
  seg.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/-+/g, '-').replace(/-+(?=\.)/g, '').replace(/^-|-$/g, '');
function publishFile(slug, rel) {
  if (!VIEWABLE.test(rel)) return null;
  const safe = rel.split('/').map(asciiSafe).join('/');
  const dst = path.join(staticTalks, slug, safe);
  fs.mkdirSync(path.dirname(dst), {recursive: true});
  fs.copyFileSync(path.join(talksDir, slug, rel), dst);
  return `/talks/${slug}/${safe}`;
}

function readmeExtras(readme) {
  const extras = {resources: [], speakerLinks: {}, summary: ''};
  if (!fs.existsSync(readme)) return extras;
  const text = fs.readFileSync(readme, 'utf8').replace(/\r\n/g, '\n');
  for (const [, heading, body] of text.matchAll(/^## ([^\n]+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)) {
    const h = heading.trim();
    if (/^Résumé/i.test(h)) { extras.summary = mdToHtml(body.trim()); continue; }
    for (const line of body.split('\n')) {
      const m = line.match(/^- (.*)$/);
      if (!m) continue;
      const item = m[1].trim();
      if (/^Ressources|^Liens partagés/i.test(h)) {
        let r = item.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?:\s+—\s+(.+))?$/);
        if (r) { extras.resources.push({label: r[1], url: r[2], where: r[3] ?? ''}); continue; }
        r = item.match(/^<(https?:\/\/[^>]+)>(?:\s+—\s+(.+))?$/);
        if (r) { extras.resources.push({label: '', url: r[1], where: r[2] ?? ''}); continue; }
        r = item.match(/^(?:(.*?)\s*:\s*)?(https?:\/\/\S+)$/);
        if (r) extras.resources.push({label: r[1] ?? '', url: r[2], where: ''});
      } else if (/^Retrouver/i.test(h)) {
        const r = item.match(/^\*\*(.+?)\*\*(?:\s+—\s+(.*))?$/);
        if (!r) continue;
        extras.speakerLinks[r[1].trim()] = [...(r[2] ?? '').matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((x) => ({label: x[1], url: x[2]}));
      }
    }
  }
  return extras;
}

const talks = sessionsRaw
  .filter((s) => !s.isServiceSession && s.speakers.length)
  .map((s) => {
    const id = String(s.id);
    const slug = slugify(s.title);
    const parcours = parcoursById[id] ?? 'Développeurs';
    const files = listFiles(path.join(talksDir, slug));
    const readme = path.join(talksDir, slug, 'README.md');
    const extras = readmeExtras(readme);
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
        id: canonical(sp.id),
        name: speakersById[canonical(sp.id)]?.fullName ?? sp.name,
        tagline: speakersById[canonical(sp.id)]?.tagLine ?? '',
        photo: speakerPhoto(canonical(sp.id)) ?? speakerPhoto(sp.id),
        ...fromDevday(canonical(sp.id)),
        links: mergeLinks(sessionizeLinks(speakersById[canonical(sp.id)]), extras.speakerLinks[sp.name] ?? []),
      })),
      resources: extras.resources,
      summary: extras.summary,
      files: files.map((f) => ({...f, url: fileUrl(slug, f.path), rawUrl: rawUrl(slug, f.path), localUrl: publishFile(slug, f.path)})),
      folderUrl: folderUrl(slug),
      folderExists: fs.existsSync(readme),
      feedbackUrl: `https://openfeedback.io/devday2026/0/${id}`,
      sessionizeUrl: `https://sessionize.com/s/${sp0(s)}/${slug}/${id}`,
    };
  })
  .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? '') || a.title.localeCompare(b.title, 'fr'));

// Liens Sessionize + liens ajoutés dans le README (le README complète, sans dupliquer un libellé)
function mergeLinks(base, fromReadme) {
  const out = [...base];
  for (const l of fromReadme) if (!out.some((x) => x.label === l.label || x.url.toLowerCase() === l.url.toLowerCase())) out.push(l);
  return sortLinks(out);
}

function sp0(s) {
  const p = speakersById[s.speakers[0]?.id];
  return p ? `${p.firstName}-${p.lastName}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-') : 'speaker';
}

const speakers = speakersRaw
  .filter((p) => !aliasOf[p.id])
  .map((p) => ({
    id: p.id,
    name: p.fullName,
    firstName: p.firstName,
    lastName: p.lastName,
    tagline: p.tagLine ?? '',
    bio: p.bio ?? '',
    photo: speakerPhoto(p.id),
    ...fromDevday(p.id),
    links: mergeLinks(sessionizeLinks(p), talks.flatMap((t) => t.speakers.filter((x) => x.id === p.id).flatMap((x) => x.links))),
    talks: talks.filter((t) => t.speakers.some((x) => x.id === p.id)).map((t) => ({id: t.id, slug: t.slug, title: t.title, parcours: t.parcours})),
  }))
  .filter((p) => p.talks.length)
  .sort((a, b) => a.firstName.localeCompare(b.firstName, 'fr') || a.lastName.localeCompare(b.lastName, 'fr')); // tri par prénom, comme le line-up de devday.be

const stats = {
  talks: talks.length,
  speakers: speakers.length,
  talksWithFiles: talks.filter((t) => t.files.length).length,
  files: talks.reduce((n, t) => n + t.files.length, 0),
  resources: talks.reduce((n, t) => n + t.resources.length, 0),
  summaries: talks.filter((t) => t.summary).length,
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

console.log(`✔ ${stats.talks} talks (${stats.talksWithFiles} avec fichiers, ${stats.files} fichiers), ${stats.speakers} speakers, ${stats.summaries} résumés${Object.keys(aliasOf).length ? `, ${Object.keys(aliasOf).length} profil(s) Sessionize fusionné(s)` : ''}`);
const missing = talks.filter((t) => !t.folderExists);
if (missing.length) console.warn(`⚠ dossiers talks/ manquants : ${missing.map((t) => t.slug).join(', ')}`);
