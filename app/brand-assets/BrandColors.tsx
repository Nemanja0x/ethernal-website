'use client';

import { useEffect, useState } from 'react';

const colors = [
  ['Purple', '#663BB7'],
  ['Blue', '#468FFF'],
  ['Violet', '#8D55FF'],
  ['Navy', '#080B14'],
  ['White', '#FFFFFF']
];

export default function BrandColors() {
  const [copied, setCopied] = useState('');
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(''), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      window.prompt('Copy this HEX value', hex);
    }
  }

  return (
    <div className="asset-colors">
      {colors.map(([name, hex]) => (
        <button key={hex} type="button" data-hex={hex} aria-label={'Copy ' + name + ' ' + hex}
          onClick={() => copy(hex)}>
          <span className="asset-chip" style={{ backgroundColor: hex }} />
          <span>{name}</span>
          <small aria-live="polite">{copied === hex ? 'Copied!' : hex}</small>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
          </svg>
        </button>
      ))}
    </div>
  );
}
