
export enum ReportType {
  NERACA = 'NERACA',
  LABA_RUGI = 'LABA_RUGI',
  ARUS_KAS = 'ARUS_KAS',
  EKUITAS = 'EKUITAS',
  HP_PRODUKSI = 'HP_PRODUKSI',
  PERPAJAKAN = 'PERPAJAKAN',
  DASHBOARD = 'DASHBOARD'
}

export interface FinancialData {
  revenue: number;
  cogs: {
    directMaterials: number;
    directLabor: number;
    factoryOverhead: number;
    openingWIP: number;
    closingWIP: number;
    openingFinishedGoods: number;
    closingFinishedGoods: number;
  };
  expenses: {
    marketing: number;
    admin: number;
    utilities: number;
    others: number;
  };
  assets: {
    cash: number;
    receivables: number;
    inventory: number;
    fixedAssets: number;
    accumulatedDepreciation: number;
  };
  liabilities: {
    accountsPayable: number;
    bankLoans: number;
    otherCurrentLiabilities: number;
  };
  equity: {
    initialCapital: number;
    retainedEarnings: number;
    dividends: number;
  };
  tax: {
    taxRate: number; // e.g. 0.22 for 22%
  };
}

export interface AIInsight {
  summary: string;
  recommendations: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}
