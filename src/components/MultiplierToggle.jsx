import React from 'react';

const OPTIONS = [
  { value: 0.65, label: '65%', hint: 'Conservative — slow/cold markets' },
  { value: 0.70, label: '70%', hint: 'Standard Subto rule — most markets' },
  { value: 0.75, label: '75%', hint: 'Aggressive — hot/competitive markets' },
];

export default function MultiplierToggle({ value, onChange }) {
  const activeHint = OPTIONS.find(o => o.value === value)?.hint || '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <label style={{
        color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
        textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
      }}>
        ARV Multiplier
      </label>
      <div style={{ display: 'flex', gap: 8 }}>
        {OPTIONS.map(opt => {
          const isActive = value === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              style={{
                flex: 1,
                padding: '11px 8px',
                borderRadius: 8,
                border: isActive ? '1px solid var(--green)' : '1px solid var(--border)',
                background: isActive ? 'var(--green-dim)' : 'var(--surface)',
                color: isActive ? 'var(--green)' : 'var(--muted)',
                fontFamily: 'var(--font-mono)',
                fontWeight: isActive ? 500 : 400,
                fontSize: 15,
                letterSpacing: 1,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <div style={{ color: 'var(--muted)', fontSize: 11, letterSpacing: 0.5 }}>{activeHint}</div>
    </div>
  );
}
