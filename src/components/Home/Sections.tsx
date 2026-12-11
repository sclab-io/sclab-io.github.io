import React from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from './Sections.module.css';

const I = (d: string) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

type Item = {id: string; title: string; desc: string; to: string; icon: JSX.Element};

const features: Item[] = [
  {id: 'data', title: 'Connect data', desc: 'Bring in CSV, REST APIs, Kafka, IoT and on-prem databases — then join them with Union.', to: '/docs/guide/Load Data/Data editor overview', icon: I('M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6')},
  {id: 'viz', title: 'Visualize', desc: 'Bar, line, pivot and table charts with multiple axes, thresholds and live updates.', to: '/docs/guide/Creating visualizations/Create a bar chart', icon: I('M4 20V10M10 20V4M16 20v-7M22 20H2')},
  {id: 'map', title: 'Maps & GIS', desc: 'Plot locations and GIS data on interactive maps, including mobile maps.', to: '/docs/guide/Create Map/Create maps with location data', icon: I('M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z')},
  {id: '3d', title: '3D & digital twin', desc: 'Load 3D scenes and bind live data to objects to build digital twins.', to: '/docs/guide/11-3D Editor/01-3D scene list', icon: I('M12 2l9 5v10l-9 5-9-5V7l9-5zM12 12l9-5M12 12v10M12 12L3 7')},
  {id: 'layout', title: 'Layout & actions', desc: 'Arrange pages, set lamps and wire actions so one click drives the whole dashboard.', to: '/docs/guide/Layout/Layout setting', icon: I('M3 4h8v8H3zM13 4h8v5h-8zM13 11h8v9h-8zM3 14h8v6H3z')},
  {id: 'ai', title: 'AI Agent', desc: 'Compose block-based AI agents with LLMs, vector DB tools and SMS delivery.', to: '/docs/guide/AI Agent/AI Agent overview', icon: I('M12 3v3M12 18v3M3 12h3M18 12h3M7.5 7.5l2 2M14.5 14.5l2 2M16.5 7.5l-2 2M9.5 14.5l-2 2M12 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1z')},
  {id: 'iot', title: 'IoT', desc: 'Stream MQTT and sensor data in real time and chart it as it arrives.', to: '/docs/guide/Load Data/IoT', icon: I('M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01M2 9a15 15 0 0120 0')},
  {id: 'dev', title: 'Dev tools & API', desc: 'Extend Studio with API actions, iframe messaging and the SCLAB REST API.', to: '/docs/api/intro', icon: I('M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16')},
];

const guides: {id: string; title: string; desc: string; to: string}[] = [
  {id: 'g1', title: 'Getting started', desc: 'Sign up, create your first content site and meet the editor.', to: '/docs/guide/Started with SCLAB Studio'},
  {id: 'g2', title: 'Tutorials', desc: 'Hands-on walkthroughs for connectors and DB agents.', to: '/docs/tutorial/intro'},
  {id: 'g3', title: 'API reference', desc: 'REST API, iframe messaging and sclab.js.', to: '/docs/api/intro'},
  {id: 'g4', title: 'Release history', desc: 'What changed in SCLAB Studio, version by version.', to: '/docs/history/SCLAB Studio SaaS'},
];

export function Features(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.eyebrow}><Translate id="home.features.eyebrow">What you can build</Translate></p>
        <h2 className={styles.h2}><Translate id="home.features.title">Everything between raw data and a shipped dashboard</Translate></h2>
        <div className={styles.cards}>
          {features.map((f) => (
            <Link key={f.id} to={f.to} className={styles.card}>
              <span className={styles.icon}>{f.icon}</span>
              <h3><Translate id={`home.feature.${f.id}.title`}>{f.title}</Translate></h3>
              <p><Translate id={`home.feature.${f.id}.desc`}>{f.desc}</Translate></p>
              <span className={styles.more}>→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Guides(): JSX.Element {
  return (
    <section className={`${styles.section} ${styles.alt}`}>
      <div className="container">
        <p className={styles.eyebrow}><Translate id="home.guides.eyebrow">Jump in</Translate></p>
        <h2 className={styles.h2}><Translate id="home.guides.title">Find your way around the docs</Translate></h2>
        <div className={styles.guides}>
          {guides.map((g, i) => (
            <Link key={g.id} to={g.to} className={styles.guide}>
              <span className={styles.num}>0{i + 1}</span>
              <div>
                <h3><Translate id={`home.guide.${g.id}.title`}>{g.title}</Translate></h3>
                <p><Translate id={`home.guide.${g.id}.desc`}>{g.desc}</Translate></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
