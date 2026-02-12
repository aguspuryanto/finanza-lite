
import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, AlertCircle, CheckCircle2, TrendingDown } from 'lucide-react';
import { FinancialData, ReportType, AIInsight } from '../types';
import { getFinancialInsights } from '../services/geminiService';

interface AIAnalystProps {
  data: FinancialData;
  reportType: ReportType;
}

const AIAnalyst: React.FC<AIAnalystProps> = ({ data, reportType }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    setLoading(true);
    const result = await getFinancialInsights(data, reportType);
    setInsight(result);
    setLoading(false);
  };

  useEffect(() => {
    if (reportType !== ReportType.DASHBOARD) {
        fetchInsight();
    } else {
        setInsight(null);
    }
  }, [reportType]);

  if (reportType === ReportType.DASHBOARD) return null;

  return (
    <div className="mt-12 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>

      <div className="relative flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-indigo-500 rounded-2xl shadow-lg shadow-indigo-500/40">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">AI Financial Analyst</h2>
              <p className="text-indigo-300 text-sm">Powered by Gemini AI</p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 text-slate-400 py-10">
              <Loader2 className="animate-spin" />
              <span>Menganalisis data laporan {reportType.toLowerCase()}...</span>
            </div>
          ) : insight ? (
            <div className="space-y-6">
              <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl">
                <p className="text-slate-300 leading-relaxed italic">
                  "{insight.summary}"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-indigo-400 font-bold mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    Rekomendasi Strategis
                  </h4>
                  <ul className="space-y-2">
                    {insight.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0"></span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 h-full flex flex-col justify-center items-center text-center">
                   <h4 className="text-slate-400 font-bold mb-2 uppercase tracking-widest text-xs">Risk Assessment</h4>
                   <div className={`text-4xl font-black mb-1 ${
                     insight.riskLevel === 'High' ? 'text-rose-500' : 
                     insight.riskLevel === 'Medium' ? 'text-amber-500' : 'text-emerald-500'
                   }`}>
                     {insight.riskLevel.toUpperCase()}
                   </div>
                   <p className="text-xs text-slate-500">Berdasarkan indikator likuiditas & profitabilitas</p>
                </div>
              </div>
            </div>
          ) : (
             <button 
                onClick={fetchInsight}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 transition rounded-xl font-bold"
             >
                Mulai Analisis AI
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAnalyst;
