import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './ui.module.css';

export const PARCOURS_SLUG = {
  Plénière: 'pleniere',
  Développeurs: 'developpeurs',
  'AI Builders': 'ai-builders',
  Alliage: 'alliage',
  Executives: 'executives',
};

export function ParcoursChip({parcours}) {
  return <span className={clsx(styles.chip, styles.chipParcours, styles[`p-${PARCOURS_SLUG[parcours]}`])}>{parcours}</span>;
}

export function Chip({children, accent}) {
  return <span className={clsx(styles.chip, accent && styles.chipFiles)}>{children}</span>;
}

export function Avatar({photo, name, className}) {
  const src = useBaseUrl(photo ?? '');
  if (!photo) {
    const initials = name
      .split(/\s+/)
      .map((s) => s[0])
      .slice(0, 2)
      .join('');
    return <span className={clsx(styles.avatar, styles.avatarFallback, className)}>{initials}</span>;
  }
  return <img className={clsx(styles.avatar, className)} src={src} alt={name} loading="lazy" />;
}

export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} Mo`;
}

export function fileKind(name) {
  const ext = name.split('.').pop().toLowerCase();
  const map = {
    pdf: 'PDF', pptx: 'PPTX', ppt: 'PPT', key: 'KEY', odp: 'ODP',
    md: 'MD', txt: 'TXT', zip: 'ZIP', mp4: 'MP4', mov: 'MOV',
    png: 'IMG', jpg: 'IMG', jpeg: 'IMG', gif: 'IMG', svg: 'SVG', webp: 'IMG',
    rs: 'RS', js: 'JS', ts: 'TS', py: 'PY', cs: 'C#', json: 'JSON', toml: 'TOML', yml: 'YAML', yaml: 'YAML',
  };
  return map[ext] ?? ext.toUpperCase().slice(0, 4);
}

export function formatLabel(format) {
  return {'Lightning Talk': 'Lightning talk', Keynote: 'Keynote', Panel: 'Panel', Session: 'Session'}[format] ?? format;
}
