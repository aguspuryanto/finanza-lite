
import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  PieChart, 
  Wallet, 
  TrendingUp, 
  Factory, 
  ReceiptJapaneseYen,
  ChevronRight
} from 'lucide-react';
import { ReportType } from './types';

export const NAVIGATION_ITEMS = [
  { id: ReportType.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: ReportType.NERACA, label: 'Neraca', icon: <PieChart size={20} /> },
  { id: ReportType.LABA_RUGI, label: 'Laba Rugi', icon: <TrendingUp size={20} /> },
  { id: ReportType.ARUS_KAS, label: 'Arus Kas', icon: <Wallet size={20} /> },
  { id: ReportType.EKUITAS, label: 'Perubahan Ekuitas', icon: <BarChart3 size={20} /> },
  { id: ReportType.HP_PRODUKSI, label: 'HP Produksi & Penjualan', icon: <Factory size={20} /> },
  { id: ReportType.PERPAJAKAN, label: 'Laporan Perpajakan', icon: <ReceiptJapaneseYen size={20} /> },
];

export const FORMAT_CURRENCY = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);
};
