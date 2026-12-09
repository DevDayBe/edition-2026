import React from 'react';
import Link from '@docusaurus/Link';
import talks from '@site/src/data/talks.json';
import parcoursList from '@site/src/data/parcours.json';
import styles from './ui.module.css';
import {Chip, ParcoursChip, formatLabel} from './common';

export function TalkCard({t, showParcours = true}) {
  return (
    <Link to={`/docs/talks/${t.slug}`} className={styles.talkCard}>
      <div className={styles.chips}>
        {showParcours && <ParcoursChip parcours={t.parcours} />}
        {t.format && t.format !== 'Session' && <Chip>{formatLabel(t.format)}</Chip>}
        <Chip>{t.lang}</Chip>
      </div>
      <h3 className={styles.talkCardTitle}>{t.title}</h3>
      <p className={styles.talkCardMeta}>{t.speakers.map((s) => s.name).join(', ')}</p>
      <div className={styles.talkCardFoot}>
        <span>
          {t.startsAt} · {t.room}
        </span>
        {t.files.length ? (
          <Chip accent>
            {t.files.length} fichier{t.files.length > 1 ? 's' : ''}
          </Chip>
        ) : (
          <span>en attente des slides</span>
        )}
      </div>
    </Link>
  );
}

export default function TalkList({parcours}) {
  const groups = parcours ? parcoursList.filter((p) => p.name === parcours) : parcoursList;
  return (
    <>
      {groups.map((p) => {
        const items = talks.filter((t) => t.parcours === p.name).sort((a, b) => a.title.localeCompare(b.title, 'fr'));
        if (!items.length) return null;
        return (
          <section key={p.slug}>
            {!parcours && (
              <div className={styles.sectionTitle}>
                <h2 id={p.slug}>{p.name}</h2>
                <span className={styles.sectionCount}>
                  {items.length} talk{items.length > 1 ? 's' : ''} · {items.filter((t) => t.files.length).length} avec fichiers
                </span>
              </div>
            )}
            <div className={styles.grid}>
              {items.map((t) => (
                <TalkCard key={t.id} t={t} showParcours={false} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
