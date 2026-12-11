import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import speakers from '@site/src/data/speakers.json';
import styles from './ui.module.css';
import {Avatar} from './common';

function Portrait({p}) {
  const src = useBaseUrl(p.portrait ?? '');
  if (!p.portrait) return <Avatar photo={p.photo} name={p.name} className={styles.speakerCardAvatar} />;
  return <img className={styles.portrait} src={src} alt={p.name} loading="lazy" />;
}

function Company({p}) {
  const logo = useBaseUrl(p.companyLogo ?? '');
  if (!p.company && !p.companyLogo) return null;
  return (
    <div className={styles.company}>
      {p.companyLogo && <img src={logo} alt={p.company} loading="lazy" />}
      {p.company && <span>{p.company}</span>}
    </div>
  );
}

export default function SpeakerGrid() {
  return (
    <div className={styles.speakerGrid}>
      {speakers.map((p) => (
        <div key={p.id} id={p.id} className={styles.speakerCard}>
          <Portrait p={p} />
          <h3>{p.name}</h3>
          {p.tagline && <p className={styles.speakerTag}>{p.tagline}</p>}
          <Company p={p} />
          <ul className={styles.speakerTalks}>
            {p.talks.map((t) => (
              <li key={t.id}>
                <Link to={`/docs/talks/${t.slug}`}>{t.title}</Link>
              </li>
            ))}
          </ul>
          {p.links.length > 0 && (
            <div className={styles.speakerLinks}>
              {p.links.map((l) => (
                <a key={l.url} href={l.url} rel="noopener">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
