import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { ONION_7_DAY_TREND, ONION_30_DAY_TREND } from '../data/mockData';
import { OpportunityScoreCard } from '../components/Common/OpportunityScoreCard';
import {
  TrendingUp,
  SlidersHorizontal,
  Info,
  CheckCircle2,
  Truck,
  ArrowRight,
  ShieldAlert,
  Award,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export const MarketIntelligence: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { opportunities } = useTransaction();

  const [crop, setCrop] = useState('Onion');
  const [location, setLocation] = useState('Nashik');
  const [quantity, setQuantity] = useState('10');
  const [quality, setQuality] = useState('Grade A');
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d');

  const chartData = timeframe === '7d' ? ONION_7_DAY_TREND : ONION_30_DAY_TREND;
  const recommendedOpp = opportunities.find(o => o.isRecommended) || opportunities[0];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Page Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('intelligence.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
          {t('intelligence.subtitle')}
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-700 uppercase tracking-wider">
          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
          Active Lot Evaluation Parameters
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              {t('intelligence.controls_crop')}
            </label>
            <select
              value={crop}
              onChange={e => setCrop(e.target.value)}
              className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Onion">Onion (Nashik Red)</option>
              <option value="Tomato">Tomato</option>
              <option value="Potato">Potato</option>
              <option value="Wheat">Wheat</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              {t('intelligence.controls_location')}
            </label>
            <input
              type="text"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              {t('intelligence.controls_quantity')}
            </label>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
              <input
                type="number"
                value={quantity}
                onChange={e => setQuantity(e.target.value)}
                className="w-full text-xs font-bold text-slate-800 bg-transparent focus:outline-none"
              />
              <span className="text-xs text-slate-400 ml-1">Tonnes</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">
              {t('intelligence.controls_quality')}
            </label>
            <select
              value={quality}
              onChange={e => setQuality(e.target.value)}
              className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Grade A">Grade A (Farmer Declared)</option>
              <option value="Grade B">Grade B (Farmer Declared)</option>
              <option value="Assayed">Grade A (Assayed Verified)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Price & Arrival Trend Intelligence */}
      <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Price vs. Arrival Volume Analysis
              </h3>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Lasalgaon & Nashik Cluster
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Comparing price movements against physical market arrival pressure
            </p>
          </div>

          {/* 7-day vs 30-day toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 self-start sm:self-auto">
            <button
              onClick={() => setTimeframe('7d')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                timeframe === '7d'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              7-Day Trend
            </button>
            <button
              onClick={() => setTimeframe('30d')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                timeframe === '30d'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              30-Day Trend
            </button>
          </div>
        </div>

        {/* Interpretation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 block">
              {t('intelligence.price_trend_label')}
            </span>
            <span className="text-sm font-black text-emerald-600 flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-4 h-4" />
              {t('intelligence.price_trend_val')} (+6.1%)
            </span>
          </div>

          <div>
            <span className="text-[11px] font-semibold text-slate-500 block">
              {t('intelligence.arrival_trend_label')}
            </span>
            <span className="text-sm font-black text-slate-800 mt-0.5 block">
              {t('intelligence.arrival_trend_val')} (12,500 q/day)
            </span>
          </div>

          <div>
            <span className="text-[11px] font-semibold text-slate-500 block">
              Decision Synthesis
            </span>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded inline-block mt-0.5">
              Optimal Selling Window: Today
            </span>
          </div>
        </div>

        {/* Combined Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis
                yAxisId="left"
                domain={['dataMin - 150', 'dataMax + 150']}
                tick={{ fontSize: 11, fill: '#059669' }}
                unit="₹"
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                unit="q"
              />
              <Tooltip
                formatter={(val: any, name: any) => [
                  name === 'Price' ? `₹${val}/q` : `${val} quintals`,
                  name === 'Price' ? 'Modal Price' : 'Arrivals'
                ]}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
              <Bar yAxisId="right" dataKey="arrivals" name="Arrivals" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              <Line yAxisId="left" type="monotone" dataKey="price" name="Price" stroke="#059669" strokeWidth={3} dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 text-[11px] text-slate-400 italic">
          * {t('intelligence.disclaimer')}
        </div>
      </div>

      {/* Market Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Cross-Channel Selling Opportunity Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Evaluated across Mandis, Food Processors, and Institutional Direct Buyers
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            Target Batch: 10 Tonnes (100 Quintals)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">{t('intelligence.table_opportunity')}</th>
                <th className="py-3.5 px-4">{t('intelligence.table_type')}</th>
                <th className="py-3.5 px-4">{t('intelligence.table_quoted_price')}</th>
                <th className="py-3.5 px-4">{t('intelligence.table_distance')}</th>
                <th className="py-3.5 px-4">{t('intelligence.table_transport_cost')}</th>
                <th className="py-3.5 px-4 font-black text-emerald-900">
                  {t('intelligence.table_net_realization')}
                </th>
                <th className="py-3.5 px-4">{t('intelligence.table_score')}</th>
                <th className="py-3.5 px-4 text-right">{t('intelligence.table_action')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {opportunities.map(opp => {
                const isRec = opp.isRecommended;
                return (
                  <tr
                    key={opp.id}
                    className={`transition-colors ${
                      isRec
                        ? 'bg-emerald-50/60 font-semibold text-slate-900 border-l-4 border-emerald-600'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {isRec && <Award className="w-4 h-4 text-emerald-600 shrink-0" />}
                        <div>
                          <span className="font-bold text-slate-900">{opp.name}</span>
                          {isRec && (
                            <span className="ml-2 text-[10px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded">
                              RECOMMENDED
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700">
                        {opp.type}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-bold text-slate-900">
                      ₹{opp.quotedPrice.toLocaleString()}/q
                    </td>

                    <td className="py-4 px-4">
                      {opp.distanceText}
                    </td>

                    <td className="py-4 px-4 text-slate-600">
                      ₹{opp.transportCost.toLocaleString()}
                    </td>

                    <td className="py-4 px-4 font-black text-emerald-700 text-sm">
                      ₹{opp.netRealization.toLocaleString()}/q
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full font-black text-xs ${
                            isRec
                              ? 'bg-emerald-600 text-white'
                              : opp.score >= 85
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {opp.score}/100
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 text-right">
                      {isRec ? (
                        <button
                          onClick={() => navigate('/offers')}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors"
                        >
                          View Offer
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate('/buyers')}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs transition-colors"
                        >
                          Details
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* "Why This is Recommended" Detailed Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-emerald-800">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              {t('intelligence.why_recommended_title')}
            </h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {t('intelligence.why_recommended_desc')}
          </p>

          <div className="space-y-2.5 pt-2">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold">
                1
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900">Highest Net Realization (₹2,610/q):</span>
                <span className="text-slate-600 block mt-0.5">
                  Processor C quoted ₹2,750 nominally, but 95 km transit consumes ₹28,000 freight (₹280/q), dropping net realization to ₹2,470/q. Buyer A delivers ₹140/q higher net return.
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold">
                2
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900">Zero Farmgate Friction:</span>
                <span className="text-slate-600 block mt-0.5">
                  Buyer A provides coordinated doorstep collection, avoiding Mandi queueing, unloading delays, and transit weight loss.
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-xs font-bold">
                3
              </div>
              <div className="text-xs">
                <span className="font-bold text-slate-900">Payment Velocity & Trust:</span>
                <span className="text-slate-600 block mt-0.5">
                  Audited 42-hour payment turnaround with 96% reliability score against 5-day credit cycle for processors.
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() => navigate('/buyers/buyer-nashik-fresh')}
              className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
            >
              Inspect Nashik Fresh Foods Verification Audit <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Opportunity Score Breakdown Component */}
        <div className="lg:col-span-6">
          <OpportunityScoreCard
            score={recommendedOpp.score}
            breakdown={recommendedOpp.breakdown}
            buyerName={recommendedOpp.name}
          />
        </div>
      </div>
    </div>
  );
};
