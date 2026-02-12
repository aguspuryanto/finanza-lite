
import React from 'react';
import { FinancialData } from '../types';
import { FORMAT_CURRENCY } from '../constants';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  Briefcase,
  Layers 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface DashboardProps {
  data: FinancialData;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Fix: Explicitly cast Object.values to number[] to avoid 'unknown' type errors during arithmetic reduction.
  const netIncome = data.revenue - (data.cogs.directMaterials + data.cogs.directLabor + data.cogs.factoryOverhead) - (Object.values(data.expenses) as number[]).reduce((a, b) => a + b, 0);
  const profitMargin = (netIncome / data.revenue) * 100;
  
  const stats = [
    { label: 'Total Pendapatan', value: data.revenue, icon: <TrendingUp className="text-emerald-500" />, color: 'bg-emerald-50' },
    { label: 'Laba Bersih', value: netIncome, icon: <DollarSign className="text-indigo-500" />, color: 'bg-indigo-50' },
    { label: 'Total Aset', value: data.assets.cash + data.assets.receivables + data.assets.inventory + data.assets.fixedAssets, icon: <Briefcase className="text-blue-500" />, color: 'bg-blue-50' },
    { label: 'Margin Laba', value: `${profitMargin.toFixed(1)}%`, icon: <Activity className="text-rose-500" />, color: 'bg-rose-50' },
  ];

  const chartData = [
    { name: 'Jan', rev: 4000, exp: 2400 },
    { name: 'Feb', rev: 3000, exp: 1398 },
    { name: 'Mar', rev: 2000, exp: 9800 },
    { name: 'Apr', rev: 2780, exp: 3908 },
    { name: 'Mei', rev: 1890, exp: 4800 },
    { name: 'Jun', rev: 2390, exp: 3800 },
    { name: 'Jul', rev: 3490, exp: 4300 },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <h4 className="text-xl font-black text-slate-900">
                {typeof stat.value === 'number' ? FORMAT_CURRENCY(stat.value) : stat.value}
              </h4>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Tren Pendapatan vs Beban</h3>
            <select className="bg-slate-50 border-none rounded-lg text-xs font-bold px-3 py-2 outline-none">
              <option>6 Bulan Terakhir</option>
              <option>1 Tahun</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="rev" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="exp" stroke="#94a3b8" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-2">Likuiditas Perusahaan</h3>
            <p className="text-slate-400 text-sm">Rasio kas terhadap kewajiban lancar</p>
          </div>
          
          <div className="my-8">
            <div className="flex justify-between items-end mb-2">
              <span className="text-3xl font-black">2.4x</span>
              <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                <TrendingUp size={12} /> +15% MoM
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
               <div className="bg-indigo-500 h-full w-[75%] rounded-full shadow-[0_0_15px_rgba(79,70,229,0.5)]"></div>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Kas Tersedia</span>
                <span className="font-bold">{FORMAT_CURRENCY(data.assets.cash)}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Total Utang</span>
                <span className="font-bold">{FORMAT_CURRENCY(data.liabilities.accountsPayable + data.liabilities.bankLoans)}</span>
             </div>
          </div>

          <button className="w-full mt-8 py-4 bg-white/10 hover:bg-white/20 transition rounded-2xl font-bold text-sm">
             Optimasi Arus Kas
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
