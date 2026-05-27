export const PIPELINE_STAGES = [
  { key: 'new_lead', label: 'New Lead', color: '#007AFF' },
  { key: 'contacted', label: 'Contacted', color: '#af52de' },
  { key: 'analyzing', label: 'Analyzing', color: '#f5a623' },
  { key: 'offer_sent', label: 'Offer Sent', color: '#00c896' },
  { key: 'under_contract', label: 'Under Contract', color: '#00c896' },
  { key: 'closed', label: 'Closed', color: '#34c759' },
  { key: 'dead', label: 'Dead', color: '#FF3B30' },
];

export function getStageConfig(key: string) {
  return PIPELINE_STAGES.find(s => s.key === key) || PIPELINE_STAGES[0];
}

export const SELLER_SITUATIONS = [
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

export const LOAN_TYPES = ['', 'FHA', 'Conventional', 'VA', 'Other'];

import type { Deal } from './storage';

export function isDueForFollowUp(deal: Deal): boolean {
  if (!deal.followUpDate) return false;
  const due = new Date(deal.followUpDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due <= today;
}

export function formatDate(isoString: string): string {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function shortAddress(address: string): string {
  if (!address) return 'No Address';
  const comma = address.indexOf(',');
  return comma > 0 ? address.substring(0, comma) : address;
}
