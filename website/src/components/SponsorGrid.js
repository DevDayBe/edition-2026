import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import sponsors from '@site/data/sponsors.json';
import styles from './ui.module.css';

export const TIERS = ['Platinum', 'Gold', 'Silver', 'Community', 'Média', 'Innovation'];

function Logo({s}) {
  const src = useBaseUrl(s.logo);
  return (
    <a href={s.url} className={styles.sponsor} title={s.name} rel="noopener">
      <img src={src} alt={s.name} loading="lazy" />
    </a>
  );
}

export default function SponsorGrid({tiers = TIERS, showTitles = true}) {
  return (
    <>
      {tiers.map((tier) => {
        const items = sponsors.filter((s) => s.tier === tier);
        if (!items.length) return null;
        const big = tier === 'Platinum' || tier === 'Gold';
        return (
          <section key={tier}>
            {showTitles && <h3 className={styles.tier}>Partenaire{items.length > 1 ? 's' : ''} {tier}</h3>}
            <div className={clsx(styles.sponsorGrid, big && styles.big)}>
              {items.map((s) => (
                <Logo key={s.name} s={s} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
