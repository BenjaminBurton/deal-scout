export function parseCurrency(value: string | null | undefined): number {
  if (!value) return 0;
  return parseFloat(String(value).replace(/[$,\s]/g, '')) || 0;
}

export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export type DealGrade = 'strong' | 'marginal' | 'nodeal' | 'empty';

export interface DealResults {
  mao: number | null;
  dealSpread: number | null;
  equity: number | null;
  investorProfit: number | null;
  grade: DealGrade;
}

export function calculateDeal(params: {
  arv: number;
  askingPrice: number;
  repairCosts: number;
  birdDogFee: number;
  multiplier: number;
}): DealResults {
  const { arv, askingPrice, repairCosts, birdDogFee, multiplier } = params;
  if (!arv || !askingPrice) {
    return { mao: null, dealSpread: null, equity: null, investorProfit: null, grade: 'empty' };
  }
  const mao = arv * multiplier - repairCosts - birdDogFee;
  const dealSpread = mao - askingPrice;
  const equity = arv - askingPrice;
  const investorProfit = arv - mao - repairCosts;
  let grade: DealGrade;
  if (dealSpread >= 10000) grade = 'strong';
  else if (dealSpread >= 0) grade = 'marginal';
  else grade = 'nodeal';
  return { mao, dealSpread, equity, investorProfit, grade };
}

export function calculateSubToPayment(params: {
  loanBalance: number;
  annualRate: number;
  remainingMonths: number;
}): number | null {
  const { loanBalance, annualRate, remainingMonths } = params;
  if (!loanBalance || !annualRate || !remainingMonths) return null;
  const r = annualRate / 12 / 100;
  const n = remainingMonths;
  if (r === 0) return Math.round((loanBalance / n) * 100) / 100;
  const payment = loanBalance * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return Math.round(payment * 100) / 100;
}

export function calculateSubToEquity(params: {
  arv: number;
  loanBalance: number;
  repairCosts: number;
}): number | null {
  const { arv, loanBalance, repairCosts } = params;
  if (!arv || !loanBalance) return null;
  return arv - loanBalance - (repairCosts || 0);
}

export function getTodayFormatted(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
