import React from 'react';

const GRADES = {
  strong:   { label: 'STRONG DEAL',   bg: '#00c896', color: '#001a12', icon: '▲' },
  marginal: { label: 'MARGINAL DEAL', bg: '#f5a623', color: '#1a0a00', icon: '◆' },
  nodeal:   { label: 'NO DEAL',       bg: '#e84040', color: '#ffffff', icon: '▼' },
  empty:    { label: 'ENTER NUMBERS', bg: '#1e1e30', color: '#555570', icon: '○' },
};

export default function DealGradeBadge({ grade }) {
  const config = GRADES[grade] || GRADES.empty;
  const hasGlow = grade && grade !== 'empty';

  return (
    <div style={{
      background: config.bg,
      color: config.color,
      borderRadius: 12,
      padding: '20px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 22,
      letterSpacing: 4,
      textTransform: 'uppercase',
      boxShadow: hasGlow ? `0 0 24px ${config.bg}58` : 'none',
      transition: 'all 0.35s ease',
    }}>
      <span style={{ fontSize: 16 }}>{config.icon}</span>
      {config.label}
    </div>
  );
}
