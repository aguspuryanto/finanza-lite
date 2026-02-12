
import React, { useState, useEffect } from 'react';
import { ReportType, FinancialData } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { 
  NeracaReport, 
  LabaRugiReport, 
  ArusKasReport, 
  EkuitasReport, 
  ProductionReport, 
  TaxReport 
} from './components/FinancialReports';
import AIAnalyst from './components/AIAnalyst';

const INITIAL_DATA: FinancialData = {
  revenue: 1500000000,
  cogs: {
    directMaterials: 400000000,
    directLabor: 250000000,
    factoryOverhead: 150000000,
    openingWIP: 50000000,
    closingWIP: 60000000,
    openingFinishedGoods: 100000000,
    closingFinishedGoods: 120000000,
  },
  expenses: {
    marketing: 120000000,
    admin: 80000000,
    utilities: 45000000,
    others: 25000000,
  },
  assets: {
    cash: 350000000,
    receivables: 200000000,
    inventory: 180000000,
    fixedAssets: 800000000,
    accumulatedDepreciation: 150000000,
  },
  liabilities: {
    accountsPayable: 150000000,
    bankLoans: 300000000,
    otherCurrentLiabilities: 50000000,
  },
  equity: {
    initialCapital: 500000000,
    retainedEarnings: 300000000,
    dividends: 80000000,
  },
  tax: {
    taxRate: 0.22,
  },
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ReportType>(ReportType.DASHBOARD);
  const [data, setData] = useState<FinancialData>(INITIAL_DATA);

  useEffect(() => {
    const authStatus = localStorage.getItem('finanza_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('finanza_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('finanza_auth');
  };

  const renderContent = () => {
    switch (activeTab) {
      case ReportType.DASHBOARD:
        return <Dashboard data={data} />;
      case ReportType.NERACA:
        return <NeracaReport data={data} />;
      case ReportType.LABA_RUGI:
        return <LabaRugiReport data={data} />;
      case ReportType.ARUS_KAS:
        return <ArusKasReport data={data} />;
      case ReportType.EKUITAS:
        return <EkuitasReport data={data} />;
      case ReportType.HP_PRODUKSI:
        return <ProductionReport data={data} />;
      case ReportType.PERPAJAKAN:
        return <TaxReport data={data} />;
      default:
        return <Dashboard data={data} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        {renderContent()}
        
        {/* AI Analysis section (always visible on report pages) */}
        <AIAnalyst data={data} reportType={activeTab} />
      </div>

      <footer className="mt-20 border-t border-slate-200 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
         <p>&copy; 2024 Finanza Pro - Sistem Akuntansi Terpadu</p>
         <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-600 transition">Panduan Pengguna</a>
            <a href="#" className="hover:text-indigo-600 transition">Kebijakan Privasi</a>
            <a href="#" className="hover:text-indigo-600 transition">Dukungan Teknis</a>
         </div>
      </footer>
    </Layout>
  );
};

export default App;
