import React from 'react';

export default function InputField({ label, value, onChange, placeholder, multiline = false, rows = 3 }) {
  const sharedStyle = {
    width: '100%',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '12px 14px',
    color: 'var(--text)',
    fontSize: 15,
    fontFamily: 'var(--font-mono)',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    resize: multiline ? 'vertical' : undefined,
    minHeight: multiline ? `${rows * 28}px` : undefined,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{
        color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
        textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
      }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          style={sharedStyle}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={sharedStyle}
        />
      )}
    </div>
  );
}
