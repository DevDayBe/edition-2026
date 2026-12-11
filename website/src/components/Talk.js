import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import talks from '@site/src/data/talks.json';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './ui.module.css';
import {track} from '@site/src/utils/track';
import {Avatar, Chip, ParcoursChip, fileKind, formatLabel, formatSize} from './common';

function CompanyChip({s}) {
  const logo = useBaseUrl(s.companyLogo);
  return (
    <span className={styles.companyChip} title={s.company}>
      <img src={logo} alt={s.company} loading="lazy" />
    </span>
  );
}

export default function Talk({id}) {
  const t = talks.find((x) => x.id === id);
  if (!t) return <p>Talk introuvable.</p>;
  const plural = t.speakers.length > 1;
  const firstPdf = t.files.find((f) => f.localUrl && /\.pdf$/i.test(f.name));
  const [viewing, setViewing] = useState(firstPdf ? firstPdf.path : null);

  return (
    <article>
      <header className={styles.talkHead}>
        <div className={styles.chips}>
          <ParcoursChip parcours={t.parcours} />
          {t.format && <Chip>{formatLabel(t.format)}</Chip>}
          {t.level && <Chip>{t.level}</Chip>}
          <Chip>{t.lang}</Chip>
        </div>
        {t.startsAt && (
          <div className={styles.talkWhen}>
            Jeudi 3 décembre 2026 · {t.startsAt}–{t.endsAt} · {t.room}
          </div>
        )}
      </header>

      <h2>{plural ? 'Speakers' : 'Speaker'}</h2>
      <div className={styles.speakers}>
        {t.speakers.map((s) => (
          <div key={s.id} className={styles.speaker}>
            <Link to={`/docs/speakers#${s.id}`} className={styles.speakerMain}>
              <Avatar photo={s.portrait ?? s.photo} name={s.name} />
              <span>
                <span className={styles.speakerName}>{s.name}</span>
                {s.tagline && (
                  <>
                    <br />
                    <span className={styles.speakerTag}>{s.tagline}</span>
                  </>
                )}
              </span>
            </Link>
            {(s.company || s.links?.length > 0) && (
              <span className={styles.speakerSocial}>
                {s.companyLogo && <CompanyChip s={s} />}
                {s.links.map((l) => (
                  <a key={l.url} href={l.url} rel="noopener" title={`${s.name} sur ${l.label}`} onClick={() => track('speaker_link', {talk: t.slug, speaker: s.name, label: l.label, url: l.url})}>
                    {l.label}
                  </a>
                ))}
              </span>
            )}
          </div>
        ))}
      </div>

      {t.description && (
        <>
          <h2>Le talk</h2>
          <p className={styles.description}>{t.description}</p>
        </>
      )}

      {t.summary && (
        <>
          <h2>Résumé</h2>
          <div className={styles.aiNotice}>
            <span className={styles.aiBadge}>✨ Généré par IA</span>
            Résumé produit automatiquement à partir des slides déposées. Il peut contenir des imprécisions : les slides font foi.
          </div>
          <div className={styles.summary} dangerouslySetInnerHTML={{__html: t.summary}} />
        </>
      )}

      <h2>Slides &amp; ressources</h2>
      {t.files.length ? (
        <>
          <ul className={styles.files}>
            {t.files.map((f) => {
              const dir = f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/')) : null;
              const isPdf = /\.pdf$/i.test(f.name);
              const open = viewing === f.path;
              return (
                <li key={f.path} className={`${styles.file} ${open ? styles.fileOpen : ''}`}>
                  <span className={styles.fileIcon}>{fileKind(f.name)}</span>
                  <span className={styles.fileName}>
                    {f.name}
                    {dir && <span className={styles.fileDir}>{dir}/</span>}
                  </span>
                  <span className={styles.fileSize}>{formatSize(f.size)}</span>
                  <span className={styles.fileActions}>
                    {isPdf && f.localUrl ? (
                      <button
                        type="button"
                        className={styles.viewBtn}
                        onClick={() => {
                          if (!open) track('pdf_view', {talk: t.slug, file: f.name});
                          setViewing(open ? null : f.path);
                        }}>
                        {open ? 'Fermer' : 'Voir ici'}
                      </button>
                    ) : (
                      <a href={f.localUrl ?? f.url} target="_blank" rel="noopener" onClick={() => track('file_view', {talk: t.slug, file: f.name, kind: fileKind(f.name)})}>
                        Voir
                      </a>
                    )}
                    <a href={f.localUrl ?? f.rawUrl} download onClick={() => track('file_download', {talk: t.slug, file: f.name, kind: fileKind(f.name)})}>
                      Télécharger
                    </a>
                  </span>
                  {open && (
                    <div className={styles.viewer}>
                      <iframe src={`${f.localUrl}#view=FitH`} title={f.name} loading="lazy" />
                      <p className={styles.viewerNote}>
                        La visionneuse ne s’affiche pas ?{' '}
                        <a href={f.localUrl} target="_blank" rel="noopener">
                          Ouvrir le PDF dans un nouvel onglet
                        </a>
                        .
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className={`${styles.talkCardMeta} ${styles.filesNote}`}>
            Ces fichiers sont ceux déposés par {plural ? 'les speakers' : 'le speaker'} dans{' '}
            <a href={t.folderUrl}>le dossier du talk sur GitHub</a>.
          </p>
        </>
      ) : (
        <div className={styles.empty}>
          <p>
            <strong>Pas encore de fichiers pour ce talk.</strong> {plural ? 'Les speakers n’ont' : 'Le speaker n’a'} pas encore déposé
            {plural ? ' leurs' : ' ses'} slides — elles apparaîtront ici automatiquement dès qu’elles seront dans le dépôt.
          </p>
          <div className={styles.links}>
            <a className="button button--primary button--sm" href={t.folderUrl}>
              Ouvrir le dossier du talk
            </a>
            <Link className="button button--outline button--secondary button--sm" to="/docs/contribuer">
              Comment déposer vos slides
            </Link>
          </div>
        </div>
      )}

      {t.resources.length > 0 && (
        <>
          <h2>Ressources citées dans les slides</h2>
          <ul className={styles.resources}>
            {t.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} rel="noopener" onClick={() => track('resource_click', {talk: t.slug, url: r.url, label: r.label})}>
                  {r.label || r.url.replace(/^https?:\/\/(www\.)?/, '')}
                </a>
                {r.where && <span className={styles.resourceWhere}>{r.where}</span>}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className={styles.links}>
        <a className="button button--outline button--secondary button--sm" href={t.folderUrl}>
          Dossier GitHub
        </a>
        <a className="button button--outline button--secondary button--sm" href={t.feedbackUrl}>
          Feedback OpenFeedback
        </a>
      </div>
    </article>
  );
}
