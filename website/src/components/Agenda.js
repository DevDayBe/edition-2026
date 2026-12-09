import React from 'react';
import Link from '@docusaurus/Link';
import talks from '@site/src/data/talks.json';
import styles from './ui.module.css';
import {formatLabel} from './common';

const SERVICE = [
  {time: '08:10', label: 'Accueil & petit-déjeuner'},
  {time: '12:35', label: 'Lunch & networking'},
  {time: '18:00', label: 'Closing drink'},
];

export default function Agenda() {
  const slots = new Map();
  for (const t of talks) {
    if (!t.startsAt) continue;
    if (!slots.has(t.startsAt)) slots.set(t.startsAt, []);
    slots.get(t.startsAt).push(t);
  }
  for (const s of SERVICE) {
    if (!slots.has(s.time)) slots.set(s.time, []);
    slots.get(s.time).unshift({service: s.label});
  }
  const times = [...slots.keys()].sort();

  return (
    <div className={styles.agenda}>
      {times.map((time) => (
        <div key={time} className={styles.slot}>
          <div className={styles.slotTime}>{time}</div>
          <div className={styles.slotItems}>
            {slots
              .get(time)
              .sort((a, b) => (a.room ?? '').localeCompare(b.room ?? ''))
              .map((t, i) =>
                t.service ? (
                  <div key={i} className={styles.service}>
                    {t.service}
                  </div>
                ) : (
                  <div key={t.id} className={styles.slotItem}>
                    <span className={styles.slotRoom}>
                      {t.room}
                      {t.format && t.format !== 'Session' ? ` · ${formatLabel(t.format)}` : ''}
                    </span>
                    <span>
                      <Link to={`/docs/talks/${t.slug}`}>{t.title}</Link>
                      <span className={styles.slotSpeakers}>
                        {t.speakers.map((s) => s.name).join(', ')} · {t.lang}
                        {t.files.length ? ' · slides disponibles' : ''}
                      </span>
                    </span>
                  </div>
                ),
              )}
          </div>
        </div>
      ))}
    </div>
  );
}
