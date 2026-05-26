import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import InputField from '../components/InputField';
import CurrencyInput from '../components/CurrencyInput';
import MultiplierToggle from '../components/MultiplierToggle';
import DealGradeBadge from '../components/DealGradeBadge';
import StatCard from '../components/StatCard';
import { parseCurrency, formatCurrency, calculateDeal } from '../utils/calculations';

const SELLER_SITUATIONS = [
  '',
  'Motivated Seller',
  'Pre-Foreclosure',
  'Behind on Payments',
  'Divorce',
  'Probate / Estate Sale',
  'Tired Landlord',
  'Job Loss / Financial Hardship',
  'Vacant Property',
  'Other',
];

export default function AnalyzerPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    address: '',
    askingPrice: '',
    arv: '',
    repairCosts: '',
    birdDogFee: '',
    multiplier: 0.70,
    sellerSituation: '',
    notes: '',
    preparedBy: '',
  });

  const update = (field) => (value) => setForm(prev => ({ ...prev, [field]: value }));

  const results = calculateDeal({
    arv: parseCurrency(form.arv),
    askingPrice: parseCurrency(form.askingPrice),
    repairCosts: parseCurrency(form.repairCosts),
    birdDogFee: parseCurrency(form.birdDogFee),
    multiplier: form.multiplier,
  });

  const canGenerate = form.arv !== '' && form.askingPrice !== '';

  const handleGenerate = () => {
    if (canGenerate) {
      navigate('/summary', { state: { form, results } });
    }
  };

  return (
    <div>
      <Navbar showBack={false} />

      <div style={{
        maxWidth: 640, margin: '0 auto', padding: '32px 16px 64px',
      }}>
        {/* DEAL INPUTS */}
        <div style={{
          color: 'var(--muted)', fontSize: 10, letterSpacing: 3,
          textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
          marginBottom: 20,
        }}>
          Deal Inputs
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Row 1 — Address */}
          <InputField
            label="Property Address"
            value={form.address}
            onChange={update('address')}
            placeholder="123 Elm St, Detroit, MI 48201"
          />

          {/* Row 2 — Asking Price & ARV */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <CurrencyInput
              label="Asking Price"
              value={form.askingPrice}
              onChange={update('askingPrice')}
              placeholder="150,000"
              hint="What the seller is asking"
            />
            <CurrencyInput
              label="Estimated ARV"
              value={form.arv}
              onChange={update('arv')}
              placeholder="220,000"
              hint="After Repair Value — based on your comps"
            />
          </div>

          {/* Row 3 — Repairs & Bird Dog Fee */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <CurrencyInput
              label="Estimated Repairs"
              value={form.repairCosts}
              onChange={update('repairCosts')}
              placeholder="35,000"
              hint="Total cost to fix the property"
            />
            <CurrencyInput
              label="Your Bird Dog Fee"
              value={form.birdDogFee}
              onChange={update('birdDogFee')}
              placeholder="5,000"
              hint="Leave blank if not applicable"
            />
          </div>

          {/* Row 4 — Multiplier */}
          <MultiplierToggle
            value={form.multiplier}
            onChange={update('multiplier')}
          />

          {/* Row 5 — Seller Situation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{
              color: 'var(--muted)', fontSize: 10, letterSpacing: 2,
              textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
            }}>
              Seller Situation (Optional)
            </label>
            <select
              value={form.sellerSituation}
              onChange={e => update('sellerSituation')(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '12px 14px',
                color: form.sellerSituation ? 'var(--text)' : 'var(--muted)',
                fontSize: 15,
                fontFamily: 'var(--font-mono)',
                transition: 'border-color 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                appearance: 'none',
              }}
            >
              {SELLER_SITUATIONS.map(s => (
                <option key={s} value={s}>
                  {s || 'Select a situation...'}
                </option>
              ))}
            </select>
          </div>

          {/* Row 6 — Notes */}
          <InputField
            label="Your Notes (Optional)"
            value={form.notes}
            onChange={update('notes')}
            placeholder="Seller is flexible on timeline, property has been vacant 6+ months, motivated to close fast..."
            multiline
            rows={4}
          />

          {/* Row 7 — Prepared By */}
          <InputField
            label="Prepared By (Optional)"
            value={form.preparedBy}
            onChange={update('preparedBy')}
            placeholder="Your name — appears on the deal summary"
          />
        </div>

        {/* Divider */}
        <div style={{
          borderTop: '1px solid var(--border)',
          margin: '32px 0',
        }} />

        {/* DEAL ANALYSIS */}
        <div style={{
          color: 'var(--muted)', fontSize: 10, letterSpacing: 3,
          textTransform: 'uppercase', fontFamily: 'var(--font-mono)',
          marginBottom: 20,
        }}>
          Deal Analysis
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <DealGradeBadge grade={results.grade} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <StatCard
              label="Max Allowable Offer"
              value={results.mao !== null ? formatCurrency(results.mao) : '—'}
              accent="var(--green)"
              dimIfNull
            />
            <StatCard
              label="Deal Spread"
              value={results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}
              accent={results.dealSpread !== null && results.dealSpread >= 0 ? 'var(--green)' : 'var(--red)'}
              dimIfNull
            />
            <StatCard
              label="Equity Available"
              value={results.equity !== null ? formatCurrency(results.equity) : '—'}
              dimIfNull
            />
            <StatCard
              label="Est. Investor Profit"
              value={results.investorProfit !== null ? formatCurrency(results.investorProfit) : '—'}
              accent="var(--green)"
              dimIfNull
            />
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          style={{
            width: '100%',
            marginTop: 28,
            padding: 18,
            borderRadius: 12,
            border: 'none',
            background: canGenerate ? 'var(--green)' : '#1e1e30',
            color: canGenerate ? 'var(--green-dark)' : '#555570',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 15,
            letterSpacing: 3,
            cursor: canGenerate ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s',
          }}
        >
          GENERATE DEAL SUMMARY →
        </button>
        <div style={{
          textAlign: 'center', color: 'var(--muted)', fontSize: 11,
          marginTop: 10, letterSpacing: 0.5,
        }}>
          ARV and Asking Price required to generate summary
        </div>
      </div>
    </div>
  );
}
