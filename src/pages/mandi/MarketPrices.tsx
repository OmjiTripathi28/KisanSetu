import React, { useState } from 'react';
import { MANDI_PRICE_RECORDS, ONION_7_DAY_TREND } from '../../data/mockData';
import {
  Search,
  BarChart3
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const MarketPrices: React.FC = () => {

  const [commodityFilter, setCommodityFilter] = useState('All');
  const [marketFilter, setMarketFilter] = useState('Pimpalgaon APMC');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrices = MANDI_PRICE_RECORDS.filter(record => {
    if (commodityFilter !== 'All' && record.commodity !== commodityFilter) {
      return false;
    }
    if (marketFilter !== 'All' && record.market !== marketFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!record.commodity.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Mandi Market Prices & Price Discovery
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Official APMC yard modal, minimum and maximum rate schedules across major Nashik trade centers.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            placeholder="Search commodity name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto text-xs">
          <select
            value={commodityFilter}
            onChange={e => setCommodityFilter(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
          >
            <option value="All">All Commodities</option>
            <option value="Onion">Onion</option>
            <option value="Tomato">Tomato</option>
            <option value="Potato">Potato</option>
            <option value="Wheat">Wheat</option>
            <option value="Soybean">Soybean</option>
            <option value="Maize">Maize</option>
          </select>

          <select
            value={marketFilter}
            onChange={e => setMarketFilter(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700"
          >
            <option value="All">All Markets</option>
            <option value="Pimpalgaon APMC">Pimpalgaon APMC</option>
            <option value="Lasalgaon Mandi">Lasalgaon Mandi</option>
            <option value="Nashik APMC">Nashik APMC</option>
          </select>
        </div>
      </div>

      {/* Primary Rates Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-amber-700" />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Today's Modal Rate Register (04 Sep 2026)
            </span>
          </div>
          <span className="text-[11px] text-slate-500">Unit: ₹ / quintal</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th className="p-3.5 pl-6">Commodity</th>
                <th className="p-3.5">Market</th>
                <th className="p-3.5 text-right">Min Rate</th>
                <th className="p-3.5 text-right">Max Rate</th>
                <th className="p-3.5 text-right pr-6">Modal Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredPrices.map(p => (
                <tr key={p.commodity} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 pl-6 font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>{p.commodity}</span>
                  </td>
                  <td className="p-3.5 text-slate-600">{p.market}</td>
                  <td className="p-3.5 text-right text-slate-700 font-mono">
                    ₹{p.minPrice.toLocaleString()}
                  </td>
                  <td className="p-3.5 text-right text-slate-700 font-mono">
                    ₹{p.maxPrice.toLocaleString()}
                  </td>
                  <td className="p-3.5 text-right pr-6 font-mono font-black text-emerald-700 text-sm">
                    ₹{p.modalPrice.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7-Day Modal Price Trend Visualizer */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-black text-slate-900">
              7-Day Benchmark Trend Analysis — Onion (Pimpalgaon APMC)
            </h3>
            <p className="text-[11px] text-slate-500">
              Daily modal prices (₹/q) vs daily arrival volume (quintals)
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            +6.1% Trend
          </span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ONION_7_DAY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="mandiPriceColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d97706" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis domain={['dataMin - 100', 'dataMax + 100']} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                formatter={(value: any) => [`₹${value}/q`, 'Modal Rate']}
              />
              <Area type="monotone" dataKey="price" stroke="#d97706" strokeWidth={2.5} fillOpacity={1} fill="url(#mandiPriceColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
