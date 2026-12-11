import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import stats from '@site/src/data/stats.json';
import parcours from '@site/src/data/parcours.json';
import talks from '@site/src/data/talks.json';
import SponsorGrid from '@site/src/components/SponsorGrid';
import OrganizerGrid from '@site/src/components/OrganizerGrid';
import PressList from '@site/src/components/PressList';
import {TalkCard} from '@site/src/components/TalkList';
import ui from '@site/src/components/ui.module.css';
import styles from './index.module.css';

function Hero() {
  const logoDark = useBaseUrl('/img/brand/logo-transmutation-dark.svg');
  const logoLight = useBaseUrl('/img/brand/logo-transmutation-light.svg');
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={clsx('container', styles.heroInner)}>
        <p className={styles.kicker}>Jeudi 3 décembre 2026 · Palais des Congrès de Mons · Édition 2026</p>
        <img className={clsx(styles.heroLogo, styles.onlyDark)} src={logoDark} alt="DevDay — Transmutation" />
        <img className={clsx(styles.heroLogo, styles.onlyLight)} src={logoLight} alt="DevDay — Transmutation" />
        <Heading as="h1" className={styles.title}>
          Make it gold. <span className={styles.titleMuted}>Les slides, le code et les ressources de l’édition 2026.</span>
        </Heading>
        <p className={styles.lead}>
          Tout ce que les speakers ont partagé sur scène, réuni au même endroit : présentations, dépôts de code, liens.
          Un dossier par talk, mis à jour au fil des contributions.
        </p>
        <div className={styles.ctas}>
          <Link className="button button--primary button--lg" to="/docs/talks">
            Explorer les talks
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/docs/contribuer">
            Déposer vos slides
          </Link>
        </div>
        <dl className={styles.stats}>
          <div>
            <dt>{stats.talks}</dt>
            <dd>talks</dd>
          </div>
          <div>
            <dt>{stats.speakers}</dt>
            <dd>speakers</dd>
          </div>
          <div>
            <dt>{stats.talksWithFiles}</dt>
            <dd>talks avec slides</dd>
          </div>
          <div>
            <dt>{stats.files}</dt>
            <dd>fichiers partagés</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}

function Section({title, kicker, children, action}) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div>
            {kicker && <p className={styles.kicker}>{kicker}</p>}
            <Heading as="h2">{title}</Heading>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const latest = talks.filter((t) => t.files.length).slice(0, 6);
  return (
    <Layout description="Slides, ressources et contenus partagés par les speakers du DevDay 2026 — Transmutation, Mons.">
      <Hero />

      <Section kicker="Par parcours" title="Trouvez votre voie">
        <div className={styles.parcoursGrid}>
          {parcours.map((p) => {
            const n = talks.filter((t) => t.parcours === p.name).length;
            const f = talks.filter((t) => t.parcours === p.name && t.files.length).length;
            return (
              <Link key={p.slug} to={`/docs/talks/${p.slug}`} className={clsx(styles.parcoursCard, styles[`pc-${p.slug}`])}>
                <span className={styles.parcoursName}>{p.name}</span>
                <span className={styles.parcoursDesc}>{p.description}</span>
                <span className={styles.parcoursCount}>
                  {n} talk{n > 1 ? 's' : ''} · {f} avec slides
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      {latest.length > 0 && (
        <Section
          kicker="Fraîchement déposés"
          title="Déjà disponibles"
          action={
            <Link className="button button--outline button--secondary" to="/docs/talks">
              Tous les talks
            </Link>
          }>
          <div className={ui.grid}>
            {latest.map((t) => (
              <TalkCard key={t.id} t={t} />
            ))}
          </div>
        </Section>
      )}

      <Section
        kicker="Ils font le DevDay avec nous"
        title="Nos partenaires"
        action={
          <Link className="button button--outline button--secondary" to="/docs/sponsors">
            Tous les partenaires
          </Link>
        }>
        <SponsorGrid tiers={['Platinum', 'Gold', 'Silver']} />
      </Section>

      <Section
        kicker="Ils parlent du DevDay"
        title="Dans la presse"
        action={
          <Link className="button button--outline button--secondary" to="/docs/presse">
            Tous les articles
          </Link>
        }>
        <PressList limit={3} />
      </Section>

      <Section kicker="Un collectif d’acteurs de la tech belge" title="Les organisateurs">
        <OrganizerGrid />
      </Section>

      <section className={styles.saveTheDate}>
        <div className="container">
          <p className={styles.kicker}>Save the date</p>
          <Heading as="h2">DevDay 2027 — jeudi 25 novembre 2027</Heading>
          <p>Toujours au Palais des Congrès de Mons. On s’y donne rendez-vous.</p>
          <a className="button button--primary" href="https://www.devday.be">
            devday.be
          </a>
        </div>
      </section>
    </Layout>
  );
}
