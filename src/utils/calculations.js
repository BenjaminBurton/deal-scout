/**
 * Parses a currency string or number into a float.
 * Strips dollar signs, commas, and whitespace.
 */
export function parseCurrency(value) {
  if (value === null || value === undefined || value === '') return 0;
  return parseFloat(String(value).replace(/[$,\s]/g, '')) || 0;
}

/**
 * Formats a number as USD currency string.
 * Example: 125000 => "$125,000"
 */
export function formatCurrency(value) {
  if (value === null || value === undefined) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Core deal calculation function.
 *
 * FORMULA:
 *   MAO = (ARV × multiplier) − repairCosts − birdDogFee
 *   dealSpread = MAO − askingPrice
 *   equity = ARV − askingPrice
 *   investorProfit = ARV − MAO − repairCosts
 *
 * DEAL GRADE LOGIC:
 *   "strong"   → dealSpread >= 10,000
 *   "marginal" → dealSpread >= 0 and < 10,000
 *   "nodeal"   → dealSpread < 0
 *   "empty"    → ARV or askingPrice not provided
 *
 * @param {Object} inputs
 * @param {number} inputs.arv           - After Repair Value in dollars
 * @param {number} inputs.askingPrice   - Seller's asking price in dollars
 * @param {number} inputs.repairCosts   - Estimated repair costs in dollars
 * @param {number} inputs.birdDogFee    - Bird dog fee in dollars (can be 0)
 * @param {number} inputs.multiplier    - ARV multiplier as decimal (0.65, 0.70, or 0.75)
 *
 * @returns {Object} results
 * @returns {number} results.mao
 * @returns {number} results.dealSpread
 * @returns {number} results.equity
 * @returns {number} results.investorProfit
 * @returns {string} results.grade       - "strong" | "marginal" | "nodeal" | "empty"
 */
export function calculateDeal({ arv, askingPrice, repairCosts, birdDogFee, multiplier }) {
  if (!arv || !askingPrice) {
    return { mao: null, dealSpread: null, equity: null, investorProfit: null, grade: 'empty' };
  }

  const mao = (arv * multiplier) - repairCosts - birdDogFee;
  const dealSpread = mao - askingPrice;
  const equity = arv - askingPrice;
  const investorProfit = arv - mao - repairCosts;

  let grade;
  if (dealSpread >= 10000) grade = 'strong';
  else if (dealSpread >= 0) grade = 'marginal';
  else grade = 'nodeal';

  return { mao, dealSpread, equity, investorProfit, grade };
}

/**
 * Returns today's date formatted as "Month DD, YYYY"
 * Example: "May 23, 2026"
 */
export function getTodayFormatted() {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}
