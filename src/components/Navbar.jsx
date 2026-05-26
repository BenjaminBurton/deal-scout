import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ showBack = false }) {
  const navigate = useNavigate();

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 24px', borderBottom: '1px solid var(--border)',
      background: 'var(--bg)', position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 38, height: 38, background: 'var(--green)', borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--green-dark)',
        }}>D</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: 2, color: 'var(--text)' }}>
            DEAL SCOUT
          </div>
          <div style={{ fontSize: 9, color: 'var(--muted)', letterSpacing: 3, textTransform: 'uppercase' }}>
            Bird Dog Deal Analyzer
          </div>
        </div>
      </div>

      {showBack && (
        <button
          onClick={() => navigate('/')}
          style={{
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--muted)', borderRadius: 8, padding: '8px 16px',
            fontSize: 12, fontFamily: 'var(--font-mono)', cursor: 'pointer',
            letterSpacing: 1, transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.target.style.borderColor = 'var(--green)'; e.target.style.color = 'var(--green)'; }}
          onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--muted)'; }}
        >
          ← NEW DEAL
        </button>
      )}
    </nav>
  );
}
