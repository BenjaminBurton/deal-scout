import React from 'react';

export default function StatCard({ label, value, accent, dimIfNull = false }) {
  const isEmpty = value === '—' || value === null || value === undefined;

  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${accent && !isEmpty ? accent + '40' : 'var(--border)'}`,
      borderRadius: 10,
      padding: '14px 18px',
      opacity: dimIfNull && isEmpty ? 0.4 : 1,
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
        textTransform: 'uppercase', marginBottom: 8, fontFamily: 'var(--font-mono)',
      }}>
        {label}
      </div>
      <div style={{
        color: accent && !isEmpty ? accent : 'var(--text)',
        fontSize: 24,
        fontWeight: 500,
        fontFamily: 'var(--font-mono)',
        letterSpacing: -0.5,
      }}>
        {value || '—'}
      </div>
    </div>
  );
}
