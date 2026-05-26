import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DealGradeBadge from '../components/DealGradeBadge';
import StatCard from '../components/StatCard';
import { formatCurrency, getTodayFormatted, parseCurrency } from '../utils/calculations';

export default function SummaryPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state || !state.form || !state.results) {
      navigate('/');
    }
  }, [state, navigate]);

  if (!state || !state.form || !state.results) return null;

  const { form, results } = state;

  return (
    <div>
      <div className="no-print">
        <Navbar showBack={true} />
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px' }}>
        {/* Deal Card */}
        <div className="print-page" style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 0 48px var(--green-dim)',
        }}>
          {/* Card Header */}
          <div style={{
            background: 'var(--green)',
            padding: '24px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 800,
                fontSize: 20, color: 'var(--green-dark)', letterSpacing: 2,
              }}>
                DEAL SCOUT
              </div>
              <div style={{
                fontSize: 9, color: 'var(--green-dark)', opacity: 0.7,
                letterSpacing: 3, textTransform: 'uppercase', marginTop: 4,
              }}>
                Deal Analysis Report
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 12,
                color: 'var(--green-dark)', opacity: 0.8,
              }}>
                {getTodayFormatted()}
              </div>
              {form.preparedBy && (
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11,
                  color: 'var(--green-dark)', opacity: 0.7, marginTop: 4,
                }}>
                  Prepared by: {form.preparedBy}
                </div>
              )}
            </div>
          </div>

          {/* Card Body */}
          <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Section 1 — Property Info */}
            <div>
              <div style={{
                color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
                textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
                marginBottom: 8,
              }}>
                Property Address
              </div>
              <div style={{
                fontSize: 18, fontWeight: 500, color: 'var(--text)',
                fontFamily: 'var(--font-mono)',
              }}>
                {form.address || 'Address not provided'}
              </div>
              {form.sellerSituation && (
                <span style={{
                  display: 'inline-block', marginTop: 10,
                  padding: '4px 12px', borderRadius: 20,
                  border: '1px solid var(--amber)',
                  color: 'var(--amber)',
                  fontSize: 11, fontFamily: 'var(--font-mono)',
                  letterSpacing: 1,
                }}>
                  {form.sellerSituation}
                </span>
              )}
            </div>

            {/* Section 2 — Deal Grade */}
            <DealGradeBadge grade={results.grade} />

            {/* Section 3 — Numbers Grid (2x3) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <StatCard
                label="After Repair Value (ARV)"
                value={formatCurrency(parseCurrency(form.arv))}
                accent="var(--green)"
              />
              <StatCard
                label="Asking Price"
                value={formatCurrency(parseCurrency(form.askingPrice))}
              />
              <StatCard
                label="Estimated Repairs"
                value={formatCurrency(parseCurrency(form.repairCosts))}
              />
              <StatCard
                label={`${form.multiplier * 100}% Rule`}
                value={`${form.multiplier * 100}%`}
              />
              <StatCard
                label="Bird Dog Fee"
                value={formatCurrency(parseCurrency(form.birdDogFee) || 0)}
              />
              <StatCard
                label="Max Allowable Offer"
                value={formatCurrency(results.mao)}
                accent="var(--green)"
              />
            </div>

            {/* Section 4 — Deal Analysis Table */}
            <div style={{
              background: '#080810',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '20px 24px',
            }}>
              {[
                {
                  label: 'Deal Spread (MAO − Asking)',
                  value: formatCurrency(results.dealSpread),
                  color: results.dealSpread >= 0 ? 'var(--green)' : 'var(--red)',
                },
                {
                  label: 'Equity Available (ARV − Asking)',
                  value: formatCurrency(results.equity),
                  color: 'var(--text)',
                },
                {
                  label: 'Est. Investor Profit',
                  value: formatCurrency(results.investorProfit),
                  color: 'var(--green)',
                },
              ].map((row, i, arr) => (
                <div key={row.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
                }}>
                  <span style={{
                    color: 'var(--muted)', fontSize: 12,
                    fontFamily: 'var(--font-mono)', letterSpacing: 0.5,
                  }}>
                    {row.label}
                  </span>
                  <span style={{
                    color: row.color, fontSize: 16, fontWeight: 500,
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Section 5 — Notes */}
            {form.notes && (
              <div>
                <div style={{
                  color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
                  textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
                  marginBottom: 8,
                }}>
                  Bird Dog Notes
                </div>
                <div style={{
                  color: 'var(--muted)', fontSize: 13,
                  fontFamily: 'var(--font-mono)',
                  lineHeight: 1.7, whiteSpace: 'pre-wrap',
                }}>
                  {form.notes}
                </div>
              </div>
            )}

            {/* Section 6 — Footer */}
            <div style={{
              borderTop: '1px solid var(--border)',
              paddingTop: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span style={{
                color: 'var(--muted)', fontSize: 10,
                fontFamily: 'var(--font-mono)', letterSpacing: 1,
              }}>
                Analyzed by Deal Scout
              </span>
              <span style={{
                color: 'var(--muted)', fontSize: 10,
                fontFamily: 'var(--font-mono)', letterSpacing: 1,
              }}>
                dealscout.app
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="no-print" style={{
          display: 'flex', gap: 12, marginTop: 24,
        }}>
          <button
            onClick={() => navigate('/')}
            style={{
              flex: 1,
              padding: 16,
              borderRadius: 12,
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--muted)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: 2,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--green)'; e.target.style.color = 'var(--green)'; }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--muted)'; }}
          >
            ← ANALYZE NEW DEAL
          </button>
          <button
            onClick={() => window.print()}
            style={{
              flex: 2,
              padding: 16,
              borderRadius: 12,
              background: 'var(--green)',
              border: 'none',
              color: 'var(--green-dark)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: 2,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            PRINT / SAVE AS PDF
          </button>
        </div>
      </div>
    </div>
  );
}
