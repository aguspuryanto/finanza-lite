
import React from 'react';
import { FinancialData } from '../types';
import { FORMAT_CURRENCY } from '../constants';

const TableRow = ({ label, value, isBold = false, isIndent = false, isTotal = false }: { label: string, value: number, isBold?: boolean, isIndent?: boolean, isTotal?: boolean }) => (
  <div className={`flex justify-between py-2 border-b border-slate-100 ${isBold ? 'font-bold' : ''} ${isTotal ? 'bg-slate-50 px-2 mt-2 rounded' : ''}`}>
    <span className={isIndent ? 'ml-6' : ''}>{label}</span>
    <span>{FORMAT_CURRENCY(value)}</span>
  </div>
);

export const NeracaReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  const totalAssets = data.assets.cash + data.assets.receivables + data.assets.inventory + data.assets.fixedAssets - data.assets.accumulatedDepreciation;
  const totalLiabilities = data.liabilities.accountsPayable + data.liabilities.bankLoans + data.liabilities.otherCurrentLiabilities;
  const totalEquity = data.equity.initialCapital + data.equity.retainedEarnings - data.equity.dividends;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold mb-4 text-indigo-600">ASET</h3>
        <div className="space-y-1">
          <p className="font-semibold text-slate-600 text-sm mt-4">Aset Lancar</p>
          <TableRow label="Kas & Setara Kas" value={data.assets.cash} isIndent />
          <TableRow label="Piutang Usaha" value={data.assets.receivables} isIndent />
          <TableRow label="Persediaan" value={data.assets.inventory} isIndent />
          
          <p className="font-semibold text-slate-600 text-sm mt-4">Aset Tetap</p>
          <TableRow label="Aset Tetap" value={data.assets.fixedAssets} isIndent />
          <TableRow label="Akumulasi Penyusutan" value={-data.assets.accumulatedDepreciation} isIndent />
          
          <TableRow label="TOTAL ASET" value={totalAssets} isBold isTotal />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold mb-4 text-indigo-600">KEWAJIBAN & EKUITAS</h3>
        <div className="space-y-1">
          <p className="font-semibold text-slate-600 text-sm mt-4">Kewajiban</p>
          <TableRow label="Utang Usaha" value={data.liabilities.accountsPayable} isIndent />
          <TableRow label="Utang Bank" value={data.liabilities.bankLoans} isIndent />
          <TableRow label="Kewajiban Lainnya" value={data.liabilities.otherCurrentLiabilities} isIndent />
          <TableRow label="Total Kewajiban" value={totalLiabilities} isBold />

          <p className="font-semibold text-slate-600 text-sm mt-8">Ekuitas</p>
          <TableRow label="Modal Saham" value={data.equity.initialCapital} isIndent />
          <TableRow label="Laba Ditahan" value={data.equity.retainedEarnings} isIndent />
          <TableRow label="Dividen" value={-data.equity.dividends} isIndent />
          <TableRow label="Total Ekuitas" value={totalEquity} isBold />

          <TableRow label="TOTAL KEWAJIBAN & EKUITAS" value={totalLiabilities + totalEquity} isBold isTotal />
        </div>
      </div>
    </div>
  );
};

export const LabaRugiReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  const totalProductionCost = data.cogs.directMaterials + data.cogs.directLabor + data.cogs.factoryOverhead;
  const grossProfit = data.revenue - totalProductionCost;
  // Fix: Cast Object.values to number[] to ensure reducer types are correctly inferred as numbers.
  const totalExpenses = (Object.values(data.expenses) as number[]).reduce((a, b) => a + b, 0);
  const netIncomeBeforeTax = grossProfit - totalExpenses;
  const taxAmount = netIncomeBeforeTax > 0 ? netIncomeBeforeTax * data.tax.taxRate : 0;
  const netIncomeAfterTax = netIncomeBeforeTax - taxAmount;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6 text-center text-slate-800">Laporan Laba Rugi</h3>
      <div className="space-y-2">
        <TableRow label="Pendapatan Penjualan" value={data.revenue} isBold />
        
        <p className="font-semibold text-slate-600 text-sm mt-4">Harga Pokok Penjualan</p>
        <TableRow label="Total Biaya Produksi" value={-totalProductionCost} isIndent />
        <TableRow label="Laba Kotor" value={grossProfit} isBold isTotal />

        <p className="font-semibold text-slate-600 text-sm mt-6">Beban Operasional</p>
        <TableRow label="Beban Pemasaran" value={data.expenses.marketing} isIndent />
        <TableRow label="Beban Administrasi & Umum" value={data.expenses.admin} isIndent />
        <TableRow label="Biaya Utilitas" value={data.expenses.utilities} isIndent />
        <TableRow label="Beban Lainnya" value={data.expenses.others} isIndent />
        <TableRow label="Total Beban" value={totalExpenses} isBold />

        <div className="mt-8 space-y-2">
          <TableRow label="Laba Bersih Sebelum Pajak" value={netIncomeBeforeTax} isBold />
          <TableRow label="Pajak Penghasilan (22%)" value={-taxAmount} />
          <TableRow label="LABA BERSIH SETELAH PAJAK" value={netIncomeAfterTax} isBold isTotal />
        </div>
      </div>
    </div>
  );
};

export const ArusKasReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  const opCashIn = data.revenue;
  // Fix: Cast Object.values to number[] to prevent 'unknown' arithmetic operator errors.
  const opCashOut = data.cogs.directLabor + data.cogs.factoryOverhead + (Object.values(data.expenses) as number[]).reduce((a, b) => a + b, 0);
  const investingCash = -data.assets.fixedAssets * 0.1; // Simulated purchase
  const financingCash = data.liabilities.bankLoans * 0.05 - data.equity.dividends;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6 text-center text-slate-800">Laporan Arus Kas (Metode Langsung)</h3>
      <div className="space-y-4">
        <div>
          <h4 className="font-bold text-slate-700 mb-2">Aktivitas Operasi</h4>
          <TableRow label="Penerimaan dari Pelanggan" value={opCashIn} isIndent />
          <TableRow label="Pembayaran Beban & Karyawan" value={-opCashOut} isIndent />
          <TableRow label="Arus Kas Bersih Operasi" value={opCashIn - opCashOut} isBold />
        </div>
        
        <div>
          <h4 className="font-bold text-slate-700 mb-2">Aktivitas Investasi</h4>
          <TableRow label="Pembelian Aset Tetap" value={investingCash} isIndent />
          <TableRow label="Arus Kas Bersih Investasi" value={investingCash} isBold />
        </div>

        <div>
          <h4 className="font-bold text-slate-700 mb-2">Aktivitas Pendanaan</h4>
          <TableRow label="Penerimaan Pinjaman Bank" value={data.liabilities.bankLoans * 0.05} isIndent />
          <TableRow label="Pembayaran Dividen" value={-data.equity.dividends} isIndent />
          <TableRow label="Arus Kas Bersih Pendanaan" value={financingCash} isBold />
        </div>

        <TableRow label="KENAIKAN/PENURUNAN BERSIH KAS" value={opCashIn - opCashOut + investingCash + financingCash} isBold isTotal />
      </div>
    </div>
  );
};

export const EkuitasReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  // Fix: Cast Object.values to number[] to ensure the netIncome calculation is performed on numeric types.
  const netIncome = data.revenue - (data.cogs.directMaterials + data.cogs.directLabor + data.cogs.factoryOverhead) - (Object.values(data.expenses) as number[]).reduce((a, b) => a + b, 0);
  const totalFinalEquity = data.equity.initialCapital + data.equity.retainedEarnings + netIncome - data.equity.dividends;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6 text-center text-slate-800">Laporan Perubahan Ekuitas</h3>
      <table className="w-full text-left">
        <thead className="border-b-2 border-slate-200 text-slate-600 uppercase text-xs">
          <tr>
            <th className="py-3 px-2">Keterangan</th>
            <th className="py-3 px-2 text-right">Modal Saham</th>
            <th className="py-3 px-2 text-right">Laba Ditahan</th>
            <th className="py-3 px-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-slate-100">
          <tr>
            <td className="py-4 px-2">Saldo Awal 1 Jan 2024</td>
            <td className="py-4 px-2 text-right">{FORMAT_CURRENCY(data.equity.initialCapital)}</td>
            <td className="py-4 px-2 text-right">{FORMAT_CURRENCY(data.equity.retainedEarnings)}</td>
            <td className="py-4 px-2 text-right font-semibold">{FORMAT_CURRENCY(data.equity.initialCapital + data.equity.retainedEarnings)}</td>
          </tr>
          <tr>
            <td className="py-4 px-2 text-emerald-600">Laba Bersih Tahun Berjalan</td>
            <td className="py-4 px-2 text-right">-</td>
            <td className="py-4 px-2 text-right text-emerald-600">{FORMAT_CURRENCY(netIncome)}</td>
            <td className="py-4 px-2 text-right text-emerald-600">{FORMAT_CURRENCY(netIncome)}</td>
          </tr>
          <tr>
            <td className="py-4 px-2 text-rose-600">Pembayaran Dividen</td>
            <td className="py-4 px-2 text-right">-</td>
            <td className="py-4 px-2 text-right text-rose-600">({FORMAT_CURRENCY(data.equity.dividends)})</td>
            <td className="py-4 px-2 text-right text-rose-600">({FORMAT_CURRENCY(data.equity.dividends)})</td>
          </tr>
          <tr className="bg-slate-50 font-bold">
            <td className="py-4 px-2">Saldo Akhir 31 Des 2024</td>
            <td className="py-4 px-2 text-right">{FORMAT_CURRENCY(data.equity.initialCapital)}</td>
            <td className="py-4 px-2 text-right">{FORMAT_CURRENCY(data.equity.retainedEarnings + netIncome - data.equity.dividends)}</td>
            <td className="py-4 px-2 text-right">{FORMAT_CURRENCY(totalFinalEquity)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export const ProductionReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  const rawMaterialsUsed = data.cogs.directMaterials; // Simplified
  const totalManufacturingCost = rawMaterialsUsed + data.cogs.directLabor + data.cogs.factoryOverhead;
  const cogm = totalManufacturingCost + data.cogs.openingWIP - data.cogs.closingWIP;
  const cogs = cogm + data.cogs.openingFinishedGoods - data.cogs.closingFinishedGoods;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6 text-center text-slate-800 text-indigo-700">Laporan Harga Pokok Produksi & Penjualan</h3>
      
      <div className="space-y-3">
        <h4 className="font-bold border-b pb-1 text-slate-800">Biaya Produksi</h4>
        <TableRow label="Biaya Bahan Baku" value={data.cogs.directMaterials} isIndent />
        <TableRow label="Biaya Tenaga Kerja Langsung" value={data.cogs.directLabor} isIndent />
        <TableRow label="Biaya Overhead Pabrik" value={data.cogs.factoryOverhead} isIndent />
        <TableRow label="Total Biaya Produksi" value={totalManufacturingCost} isBold />
        
        <h4 className="font-bold border-b pb-1 text-slate-800 mt-6">Harga Pokok Produksi (COGM)</h4>
        <TableRow label="Persediaan BDP Awal" value={data.cogs.openingWIP} isIndent />
        <TableRow label="Persediaan BDP Akhir" value={-data.cogs.closingWIP} isIndent />
        <TableRow label="HARGA POKOK PRODUKSI" value={cogm} isBold />

        <h4 className="font-bold border-b pb-1 text-slate-800 mt-6">Harga Pokok Penjualan (COGS)</h4>
        <TableRow label="Persediaan Barang Jadi Awal" value={data.cogs.openingFinishedGoods} isIndent />
        <TableRow label="Persediaan Barang Jadi Akhir" value={-data.cogs.closingFinishedGoods} isIndent />
        <TableRow label="HARGA POKOK PENJUALAN" value={cogs} isBold isTotal />
      </div>
    </div>
  );
};

export const TaxReport: React.FC<{ data: FinancialData }> = ({ data }) => {
  const revenue = data.revenue;
  const cogs = data.cogs.directMaterials + data.cogs.directLabor + data.cogs.factoryOverhead;
  // Fix: Cast Object.values to number[] to resolve 'unknown' type errors during total expense summation.
  const totalExpenses = (Object.values(data.expenses) as number[]).reduce((a, b) => a + b, 0);
  const netIncome = revenue - cogs - totalExpenses;
  const taxableIncome = netIncome > 0 ? netIncome : 0;
  const pph22 = taxableIncome * data.tax.taxRate;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-4xl mx-auto">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Laporan Komputasi Perpajakan</h3>
          <p className="text-slate-500">Form SPT Tahunan PPh Badan (Simulasi)</p>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-lg border border-slate-200">
          <span className="text-xs font-bold text-slate-500 block uppercase">Tarif Pajak</span>
          <span className="text-lg font-bold text-indigo-600">{(data.tax.taxRate * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
          <h4 className="font-bold text-indigo-900 mb-2">I. Rekonsiliasi Fiskal</h4>
          <TableRow label="Laba Neto Komersial" value={netIncome} isBold />
          <TableRow label="Koreksi Fiskal Positif (Simulasi)" value={totalExpenses * 0.05} isIndent />
          <TableRow label="Koreksi Fiskal Negatif (Simulasi)" value={0} isIndent />
          <TableRow label="Laba Neto Fiskal" value={netIncome + (totalExpenses * 0.05)} isBold />
        </div>

        <div className="p-4 space-y-2">
          <h4 className="font-bold text-slate-800 border-b pb-2">II. Perhitungan PPh Terutang</h4>
          <TableRow label="Penghasilan Kena Pajak" value={taxableIncome} />
          <TableRow label="PPh Terutang (Tarif Pasal 17)" value={pph22} isBold />
        </div>

        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100 flex justify-between items-center">
          <div>
            <h4 className="font-bold text-emerald-900">Total Pajak Harus Dibayar (PPh Pasal 29)</h4>
            <p className="text-xs text-emerald-700">Estimasi sebelum kredit pajak luar negeri / PPh 25</p>
          </div>
          <div className="text-2xl font-black text-emerald-800">
            {FORMAT_CURRENCY(pph22)}
          </div>
        </div>
      </div>
    </div>
  );
};
