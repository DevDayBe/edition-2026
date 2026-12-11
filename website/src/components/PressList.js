import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import presse from '@site/data/presse.json';
import styles from './ui.module.css';
import {track} from '@site/src/utils/track';

const fmtDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', {day: 'numeric', month: 'long', year: 'numeric'});

function PressCard({a}) {
  const logo = useBaseUrl(a.logo);
  return (
    <a className={styles.press} href={a.url} rel="noopener" target="_blank" onClick={() => track('press_click', {media: a.media, url: a.url})}>
      <span className={styles.pressLogo}>
        <img src={logo} alt={a.media} loading="lazy" />
      </span>
      <span className={styles.pressMeta}>
        {a.media} · {fmtDate(a.date)}
        {a.author && ` · ${a.author}`}
      </span>
      <span className={styles.pressTitle}>{a.title}</span>
      {a.teaser && <span className={styles.pressTeaser}>{a.teaser}</span>}
      <span className={styles.pressMore}>Lire l’article sur {a.media} →</span>
    </a>
  );
}

export default function PressList({limit}) {
  const items = limit ? presse.slice(0, limit) : presse;
  return (
    <div className={styles.pressGrid}>
      {items.map((a) => (
        <PressCard key={a.id} a={a} />
      ))}
    </div>
  );
}
