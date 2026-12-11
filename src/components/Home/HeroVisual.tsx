import React from 'react';
import styles from './HeroVisual.module.css';

// A stylised SCLAB dashboard: KPI tiles, line + bar chart, and a node map — drawn in pure SVG/CSS.
export default function HeroVisual(): JSX.Element {
  const bars = [38, 56, 44, 70, 62, 84, 74, 96];
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.bar}>
        <i /><i /><i />
        <span>dashboard.sclab.io</span>
      </div>
      <div className={styles.body}>
        <div className={styles.kpis}>
          {[['12.4k', 'Sensors'], ['98.2%', 'Uptime'], ['3.1M', 'Events / day']].map(([v, l]) => (
            <div key={l} className={styles.kpi}>
              <b>{v}</b>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <div className={styles.charts}>
          <svg viewBox="0 0 320 150" className={styles.line}>
            <defs>
              <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#15a5b7" stopOpacity="0.45" />
                <stop offset="1" stopColor="#15a5b7" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#67b7a3" />
                <stop offset="1" stopColor="#037dc2" />
              </linearGradient>
            </defs>
            {[30, 60, 90, 120].map((y) => (
              <line key={y} x1="0" x2="320" y1={y} y2={y} className={styles.gridLine} />
            ))}
            <path d="M0 110 C30 100 45 60 80 70 S130 120 165 80 S220 30 250 50 S300 40 320 20 V150 H0Z" fill="url(#hv-area)" />
            <path d="M0 110 C30 100 45 60 80 70 S130 120 165 80 S220 30 250 50 S300 40 320 20" fill="none" stroke="url(#hv-line)" strokeWidth="3" strokeLinecap="round" className={styles.draw} />
            <circle cx="250" cy="50" r="5" fill="#fff" stroke="#15a5b7" strokeWidth="3" />
          </svg>
          <div className={styles.bars}>
            {bars.map((h, i) => (
              <span key={i} style={{height: `${h}%`, animationDelay: `${i * 80}ms`}} />
            ))}
          </div>
        </div>
        <svg viewBox="0 0 320 90" className={styles.map}>
          <g className={styles.net}>
            <path d="M20 60 L90 30 L150 55 L220 25 L295 50 M90 30 L110 75 L150 55 M220 25 L240 75 L295 50" />
          </g>
          {[[20, 60], [90, 30], [150, 55], [220, 25], [295, 50], [110, 75], [240, 75]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" className={styles.pulse} style={{animationDelay: `${i * 300}ms`}} />
              <circle cx={x} cy={y} r="4" fill="#15a5b7" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
