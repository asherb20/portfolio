import React from 'react';
import { AlertTriangle, Lightbulb } from './icons';
import * as styles from '../styles/callout.module.css';

const VARIANTS = {
  tip: { label: 'Tip', Icon: Lightbulb },
  warning: { label: 'Warning', Icon: AlertTriangle }
};

// Tip / warning box for blog posts (Contentful "Callout" entries).
export default function Callout({ variant, title, children }) {
  // The Contentful field may be a list (e.g. ["warning"]); use its first value.
  const value = Array.isArray(variant) ? variant[0] : variant;
  const key = VARIANTS[value] ? value : 'tip';
  const { label, Icon } = VARIANTS[key];

  return (
    <aside className={`${styles.callout} ${styles[key]}`} role='note' aria-label={label}>
      <p className={styles.label}>
        <Icon size={18} color='currentColor' />
        <span>{title || label}</span>
      </p>
      {children && <div className={styles.body}>{children}</div>}
    </aside>
  );
}
