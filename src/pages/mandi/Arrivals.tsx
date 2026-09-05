import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { MANDI_ARRIVALS_TODAY } from '../../data/mockData';
import { useTransaction } from '../../context/TransactionContext';
import {
  Scale,
  Search,
  Filter,
  Truck,
  TrendingUp,
  Package,
  Calendar,
  Building,
  CheckCircle2
} from 'lucide-react';

export const Arrivals: React.FC = () => {
  const { t } = useTranslation();
  const { lots } = useTransaction();

  const [selectedCommodity, setSelectedCommodity] = useState('All');

  const filteredArrivals = MANDI_ARRIVALS_TODAY.filter(item => {
    if (selectedCommodity !== 'All' && item.commodity !== selectedCommodity) {
      return false;
    }
    return true;
  });

  const totalVolume = filteredArrivals.reduce((acc, curr) => acc + curr.volumeTonnes, 0);
  const totalVehicles = filteredArrivals.reduce((acc, curr) => acc + curr.vehiclesCount, 0);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Today's Mandi Arrivals & Weighbridge Intake
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Live physical arrivals recorded across Pimpalgaon APMC main gate weighbridges.
        </p>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-500 block">Total Arrivals Today</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalVolume} tonnes</div>
          <span className="text-xs text-amber-700 font-bold mt-0.5 block">+4.2% vs yesterday</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-500 block">Vehicles Weighed</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{totalVehicles}</div>
          <span className="text-xs text-slate-500 mt-0.5 block">Tractors & Commercial Light Vehicles</span>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
          <span className="text-xs font-bold uppercase text-slate-500 block">Top Commodity Volume</span>
          <div className="text-2xl font-black text-emerald-700 mt-1">412 tonnes</div>
          <span className="text-xs text-slate-500 mt-0.5 block">Onion (Lasalgaon / Dindori tract)</span>
        </div>
      </div>

      {/* Commodity Filter Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-700">Filter by Commodity:</span>
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Onion', 'Tomato', 'Potato', 'Wheat', 'Soybean', 'Maize'].map(c => (
            <button
              key={c}
              onClick={() => setSelectedCommodity(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCommodity === c
                  ? 'bg-amber-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Arrivals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredArrivals.map(item => (
          <div
            key={item.commodity}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-black text-sm">
                  {item.commodity.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    {item.commodity}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {item.vehiclesCount} Commercial Trucks / Trailers
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-lg font-black text-slate-900 block">
                  {item.volumeTonnes} t
                </span>
                <span className="text-[10px] text-slate-400">
                  Prev: {item.previousVolumeTonnes} t
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Modal Rate</span>
                <span className="font-black text-emerald-700 text-sm">₹{item.modalPrice} / q</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Price Spread</span>
                <span className="font-bold text-slate-700">₹{item.minPrice} – ₹{item.maxPrice}</span>
              </div>
            </div>

            <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/60 text-xs text-amber-900">
              <span className="font-bold block text-[10px] uppercase text-amber-800">Yard Capacity Status</span>
              Normal traffic throughput • Weighbridge bay 1 & 2 fully operational.
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
