import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { COMMODITY_SNAPSHOTS, ONION_7_DAY_TREND } from '../data/mockData';
import {
  TrendingUp,
  Package,
  Users,
  Award,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  Truck,
  Sparkles
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lots, opportunities, payment, status } = useTransaction();

  const recommendedOpp = opportunities.find(o => o.isRecommended) || opportunities[0];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner Notice */}
      <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-emerald-800 to-teal-900 text-white rounded-xl shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-emerald-300" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {t('app.sih_badge')} • SIH 26132
            </div>
            <div className="text-xs sm:text-sm font-medium opacity-95">
              Decision layer active for <span className="font-bold text-emerald-200">Nashik Valley FPO</span> (10 Tonnes Onion lot)
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <span className="text-[11px] font-semibold bg-white/15 px-2.5 py-1 rounded-full text-emerald-100 border border-white/20">
            {t('app.demo_badge')}
          </span>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">{t('dashboard.active_lots')}</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{lots.length}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-blue-600 font-semibold">10 Tonnes</span> Onion in matching
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">{t('dashboard.buyer_demand')}</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">35 t</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-purple-600 font-semibold">3 Buyers</span> looking in Nashik
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">{t('dashboard.best_score')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">94/100</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-700 font-bold">Nashik Fresh Foods</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-emerald-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase">{t('dashboard.pending_payments')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {status === 'PAYMENT_RECEIVED' ? '₹0' : `₹${payment.netRealization.toLocaleString()}`}
          </div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-amber-700 font-semibold">
              {status === 'PAYMENT_RECEIVED' ? 'Settled in Full' : 'Escrow Secured'}
            </span>
          </div>
        </div>
      </div>

      {/* Prominent Section: RECOMMENDED SELLING OPPORTUNITY */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-md">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              {t('dashboard.recommended_title')}
            </span>
            <span className="text-xs text-emerald-200/70 hidden sm:inline">
              Optimized for 10t Onion • Grade A
            </span>
          </div>
          <div className="text-xs text-emerald-300/80 font-medium">
            Computed by Transparent Multi-Factor Algorithm
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="text-xs text-emerald-300 font-semibold uppercase tracking-wider">
                Recommended Counterparty
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                {recommendedOpp.name}
              </h3>
              <p className="text-xs text-emerald-200/80 mt-1">
                Direct procurement for retail distribution • 42 km distance with farmgate pickup included
              </p>
            </div>

            {/* Price & Net Realization comparison highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10">
                <div className="text-[11px] text-emerald-300 font-medium">
                  {t('dashboard.quoted_price')}
                </div>
                <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                  ₹{recommendedOpp.quotedPrice.toLocaleString()}<span className="text-xs font-normal text-emerald-200">/q</span>
                </div>
                <div className="text-[10px] text-emerald-300/80 mt-1">
                  Nominal buyer quote
                </div>
              </div>

              <div className="bg-emerald-500/20 backdrop-blur-xs p-3 rounded-xl border border-emerald-400/30">
                <div className="text-[11px] text-emerald-200 font-medium">
                  {t('dashboard.estimated_net')}
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-300 mt-0.5">
                  ₹{recommendedOpp.netRealization.toLocaleString()}<span className="text-xs font-normal text-emerald-200">/q</span>
                </div>
                <div className="text-[10px] text-emerald-200 mt-1">
                  After ₹4,000 transport equiv
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10 col-span-2 sm:col-span-1 flex flex-col justify-center">
                <div className="text-[11px] text-emerald-300 font-medium">
                  Opportunity Score
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white mt-0.5 flex items-baseline gap-1">
                  <span>94</span>
                  <span className="text-xs font-normal text-emerald-300">/100</span>
                </div>
                <div className="text-[10px] text-emerald-300/80 mt-1">
                  Highest Net Realization & Reliability
                </div>
              </div>
            </div>

            {/* Checklist reasons */}
            <div className="pt-2">
              <div className="text-xs font-bold text-emerald-200 uppercase tracking-wider mb-2">
                {t('dashboard.reasons_match')}:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Quantity matched (10 tonnes batch)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Quality matched (Grade A declared)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Pickup available at farmgate</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Verified buyer (96% payment reliability)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3 bg-white/5 p-5 rounded-2xl border border-white/10">
            <div className="text-xs text-emerald-200 leading-relaxed">
              "KisanSetu calculated that selling to Nashik Fresh Foods yields <strong>₹240/quintal more net profit</strong> than Lasalgaon Mandi after transport deductions."
            </div>

            <button
              onClick={() => navigate('/intelligence')}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md transition-all"
            >
              <span>{t('dashboard.view_opportunity')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/offers')}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all"
            >
              <span>View Incoming Offer (₹2,700/q)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Market Snapshot & Price Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Market Snapshot Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                {t('dashboard.market_snapshot')}
              </h4>
              <p className="text-xs text-slate-500">
                Regional APMC benchmark modal prices (Nashik cluster)
              </p>
            </div>
            <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded">
              Today • 04 Sep 2026
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="pb-3">Commodity</th>
                  <th className="pb-3">{t('dashboard.modal_price')}</th>
                  <th className="pb-3">Trend</th>
                  <th className="pb-3">{t('dashboard.arrivals')}</th>
                  <th className="pb-3 text-right">Benchmark Market</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMODITY_SNAPSHOTS.map(c => {
                  const isRising = c.trend === 'Rising';
                  const isFalling = c.trend === 'Falling';
                  return (
                    <tr key={c.commodity} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 font-bold text-slate-900">{c.commodity}</td>
                      <td className="py-3 font-semibold text-slate-800">
                        ₹{c.modalPrice} <span className="text-slate-400 font-normal">/q</span>
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isRising
                              ? 'text-emerald-600'
                              : isFalling
                              ? 'text-rose-600'
                              : 'text-slate-500'
                          }`}
                        >
                          {isRising && <ArrowUpRight className="w-3.5 h-3.5" />}
                          {isFalling && <ArrowDownRight className="w-3.5 h-3.5" />}
                          {!isRising && !isFalling && <Minus className="w-3.5 h-3.5" />}
                          {c.changePercent > 0 ? `+${c.changePercent}%` : `${c.changePercent}%`}
                        </span>
                      </td>
                      <td className="py-3 text-slate-600">
                        {c.arrivalVolume.toLocaleString()} q
                      </td>
                      <td className="py-3 text-right text-slate-500">{c.marketName}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 7-Day Price Trend Mini Chart */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-base font-bold text-slate-900">
                {t('dashboard.trend_7d')}
              </h4>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                +6.1% this week
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Lasalgaon APMC modal price progression (₹/quintal)
            </p>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ONION_7_DAY_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis domain={['dataMin - 100', 'dataMax + 100']} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(val: any) => [`₹${val}/q`, 'Modal Price']}
                    labelFormatter={label => `Date: ${label}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#priceGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Trend-based decision support</span>
            <button
              onClick={() => navigate('/intelligence')}
              className="text-emerald-700 font-semibold hover:underline flex items-center gap-1"
            >
              Analyze Full Market <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
