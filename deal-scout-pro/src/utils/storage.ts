import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'dealscout_deals_v1';

export interface Deal {
  id: string;
  createdAt: string;
  updatedAt: string;

  address: string;
  askingPrice: string;
  arv: string;
  repairCosts: string;
  birdDogFee: string;
  multiplier: number;
  sellerSituation: string;
  notes: string;
  preparedBy: string;

  stage: string;
  followUpDate: string;
  followUpNote: string;

  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;

  isSubTo: boolean;
  loanBalance: string;
  interestRate: string;
  remainingMonths: string;
  loanType: string;
  monthlyPITI: string;
}

export async function getAllDeals(): Promise<Deal[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function getDealById(id: string): Promise<Deal | null> {
  const deals = await getAllDeals();
  return deals.find(d => d.id === id) || null;
}

export async function saveDeal(deal: Deal): Promise<Deal> {
  const deals = await getAllDeals();
  const idx = deals.findIndex(d => d.id === deal.id);
  const updated = { ...deal, updatedAt: new Date().toISOString() };
  if (idx >= 0) deals[idx] = updated;
  else deals.unshift(updated);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
  return updated;
}

export async function deleteDeal(id: string): Promise<void> {
  const deals = (await getAllDeals()).filter(d => d.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
}

export function createEmptyDeal(): Deal {
  return {
    id: Math.random().toString(36).substring(2) + Date.now().toString(36),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    address: '',
    askingPrice: '',
    arv: '',
    repairCosts: '',
    birdDogFee: '',
    multiplier: 0.7,
    sellerSituation: '',
    notes: '',
    preparedBy: '',
    stage: 'new_lead',
    followUpDate: '',
    followUpNote: '',
    sellerName: '',
    sellerPhone: '',
    sellerEmail: '',
    isSubTo: false,
    loanBalance: '',
    interestRate: '',
    remainingMonths: '',
    loanType: '',
    monthlyPITI: '',
  };
}
