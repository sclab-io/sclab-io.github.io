import React from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import {Features, Guides} from '@site/src/components/Home/Sections';
import HeroVisual from '@site/src/components/Home/HeroVisual';

import styles from './index.module.css';

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <span className={styles.badge}>
            <span className={styles.dot} />
            SCLAB Studio · Docs
          </span>
          <h1 className={styles.title}>
            <Translate id="home.hero.title1">Turn data into</Translate>
            <br />
            <span className={styles.gradientText}>
              <Translate id="home.hero.title2">living dashboards</Translate>
            </span>
          </h1>
          <p className={styles.subtitle}>
            <Translate id="home.hero.subtitle">
              SCLAB Studio connects your data and turns it into charts, maps, 3D scenes and AI-powered workflows — with no code. Learn how, step by step.
            </Translate>
          </p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/docs/guide/Started with SCLAB Studio">
              <Translate id="home.hero.start">Get started</Translate>
            </Link>
            <Link className={`button button--lg ${styles.ghost}`} href="https://www.sclab.io">
              <Translate id="home.hero.studio">Open Studio</Translate> ↗
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <HeroVisual />
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout
      title={translate({id: 'home.meta.title', message: 'SCLAB Documents'})}
      description={translate({
        id: 'home.meta.description',
        message: 'Guides, tutorials and API reference for SCLAB Studio — the no-code platform for data visualization, dashboards and digital twins.',
      })}>
      <Hero />
      <main>
        <Features />
        <Guides />
      </main>
    </Layout>
  );
}
