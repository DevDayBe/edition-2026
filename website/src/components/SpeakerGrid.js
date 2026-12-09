import React from 'react';
import Link from '@docusaurus/Link';
import speakers from '@site/src/data/speakers.json';
import styles from './ui.module.css';
import {Avatar} from './common';

const LINK_LABEL = {LinkedIn: 'LinkedIn', Twitter: 'X', Blog: 'Blog', Company_Website: 'Site', Instagram: 'Instagram', Facebook: 'Facebook', Other: 'Lien'};

export default function SpeakerGrid() {
  return (
    <div className={styles.speakerGrid}>
      {speakers.map((p) => (
        <div key={p.id} id={p.id} className={styles.speakerCard}>
          <Avatar photo={p.photo} name={p.name} />
          <h3>{p.name}</h3>
          {p.tagline && <p className={styles.speakerTag}>{p.tagline}</p>}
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
                  {LINK_LABEL[l.type] ?? l.title}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
