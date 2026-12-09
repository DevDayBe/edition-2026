import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import organisateurs from '@site/data/organisateurs.json';
import styles from './ui.module.css';

function Org({o}) {
  const src = useBaseUrl(o.portrait);
  const company = o.companyUrl ? <a href={o.companyUrl}>{o.company}</a> : o.company;
  return (
    <div className={styles.org}>
      <img src={src} alt={o.name} loading="lazy" />
      <h3>{o.linkedin ? <a href={o.linkedin}>{o.name}</a> : o.name}</h3>
      <p className={styles.orgRole}>
        {o.role} @ {company}
      </p>
    </div>
  );
}

export default function OrganizerGrid() {
  return (
    <div className={styles.orgGrid}>
      {organisateurs.map((o) => (
        <Org key={o.name} o={o} />
      ))}
    </div>
  );
}
