import React from 'react';

export default function CurrencyInput({ label, value, onChange, placeholder, hint }) {
  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9.]/g, '');
    onChange(raw);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{
        color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
        textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
      }}>
        {label}
      </label>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <span style={{
          position: 'absolute', left: 14, color: 'var(--green)',
          fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: 16,
          pointerEvents: 'none', userSelect: 'none',
        }}>$</span>
        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          style={{
            width: '100%',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '12px 14px 12px 28px',
            color: 'var(--text)',
            fontSize: 15,
            fontFamily: 'var(--font-mono)',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
        />
      </div>
      {hint && (
        <div style={{ color: 'var(--muted)', fontSize: 11, lineHeight: 1.4 }}>{hint}</div>
      )}
    </div>
  );
}
