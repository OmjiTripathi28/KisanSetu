import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { MANDI_ARRIVALS_TODAY } from '../../data/mockData';
import {
  Landmark,
  TrendingUp,
  Package,
  ShieldCheck,
  AlertCircle,
  Clock,
  ArrowRight,
  Scale,
  Sparkles,
  BarChart3,
  CheckCircle2
} from 'lucide-react';

export const MandiDashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lots, activeLot } = useTransaction();

  // Pending assay lots
  const pendingAssayLots = lots.filter(
    l => l.qualityStatus !== 'Verified' && l.qualityStatus !== 'Assayed Verified'
  );
  const completedAssays = lots.filter(
    l => l.qualityStatus === 'Verified' || l.qualityStatus === 'Assayed Verified'
  );

  const totalArrivalsToday = 1248;
  const activeCommodities = 14;
  const pendingAssayingCount = pendingAssayLots.length + 11;
  const completedAssaysCount = completedAssays.length + 73;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gradient-to-r from-amber-900 to-orange-950 text-white rounded-2xl shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-white/10 px-2 py-0.5 rounded">
                APMC Authorized Yard
              </span>
              <span className="text-[10px] font-bold bg-white/15 text-amber-200 px-2 py-0.5 rounded border border-white/20">
                Pimpalgaon Baswant, Nashik
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-black mt-1">
              Mandi Operations Dashboard • <span className="text-amber-200">Pimpalgaon APMC</span>
            </h1>
            <p className="text-xs text-amber-200/80 mt-0.5">
              Market, Arrivals & Quality Monitoring • Authorized Grading & Assaying Facility
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => navigate('/mandi/assaying')}
            className="px-3.5 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Perform Assaying</span>
          </button>
          <button
            onClick={() => navigate('/mandi/prices')}
            className="px-3.5 py-2 bg-white text-slate-900 hover:bg-amber-50 text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <BarChart3 className="w-3.5 h-3.5 text-amber-700" />
            <span>Market Prices</span>
          </button>
        </div>
      </div>

      {/* TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Arrivals Today</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{totalArrivalsToday} tonnes</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-amber-700 font-bold">261 commercial vehicles</span> weighed
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Commodities</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{activeCommodities}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-blue-600 font-bold">Onion, Tomato, Potato</span> leading
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Assaying</span>
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-700">{pendingAssayingCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-rose-600 font-bold">Priority: {activeLot.id}</span> (10t Onion)
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Completed Assays</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">{completedAssaysCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-700 font-bold">98.4%</span> grade conformity
          </div>
        </div>
      </div>

      {/* Critical Action: Priority Assaying Queue */}
      <div className="bg-white border-2 border-amber-500/80 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-900 border border-amber-300">
                Action Required
              </span>
              <h3 className="text-base font-black text-slate-900">
                Produce Lots Pending Official Quality Assaying
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Authorized APMC laboratory verification confirms grade and issues assay certificates to buyers and FPOs.
            </p>
          </div>

          <button
            onClick={() => navigate('/mandi/assaying')}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>Assaying Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {pendingAssayLots.slice(0, 3).map(lot => (
            <div
              key={lot.id}
              className="p-4 bg-slate-50 hover:bg-amber-50/50 border border-slate-200 hover:border-amber-400 rounded-xl transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded">
                    {lot.id}
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {lot.farmerName || 'Nashik Valley FPO'}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    {lot.qualityStatus}
                  </span>
                </div>

                <div className="text-xs text-slate-600 mt-1 flex items-center gap-3">
                  <span>Commodity: <strong>{lot.crop}</strong></span>
                  <span>•</span>
                  <span>Quantity: <strong>{lot.quantityTonnes} tonnes</strong></span>
                  <span>•</span>
                  <span>Declared Grade: <strong>{lot.grade}</strong> ({lot.sizeRange})</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/mandi/assaying')}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Perform Assaying</span>
              </button>
            </div>
          ))}

          {pendingAssayLots.length === 0 && (
            <div className="p-6 text-center text-xs text-slate-500">
              ✓ All active lots in queue have been officially quality certified.
            </div>
          )}
        </div>
      </div>

      {/* Grid: Daily Arrivals Breakdown & Real-Time Price Index */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Arrivals Table Preview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                Today's Mandi Arrivals Breakdown
              </h3>
              <p className="text-[11px] text-slate-500">
                Pimpalgaon APMC Weighbridge Intake
              </p>
            </div>
            <button
              onClick={() => navigate('/mandi/arrivals')}
              className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {MANDI_ARRIVALS_TODAY.slice(0, 4).map(item => (
              <div key={item.commodity} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">{item.commodity}</span>
                  <span className="text-[10px] text-slate-400">{item.vehiclesCount} intake vehicles</span>
                </div>
                <div className="text-right">
                  <span className="font-black text-slate-900">{item.volumeTonnes} tonnes</span>
                  <span className="text-[10px] text-emerald-700 block font-bold">
                    Modal: ₹{item.modalPrice}/q
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Benchmark Prices Preview */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                Regional APMC Price Benchmarks
              </h3>
              <p className="text-[11px] text-slate-500">
                Min, Max & Modal Rates (₹/quintal)
              </p>
            </div>
            <button
              onClick={() => navigate('/mandi/prices')}
              className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
            >
              <span>Full Table</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            <div className="py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">Onion</span>
              <span className="text-slate-600">Min: ₹2,300 • Max: ₹2,650</span>
              <span className="font-black text-emerald-700 text-sm">Modal: ₹2,480</span>
            </div>
            <div className="py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">Tomato</span>
              <span className="text-slate-600">Min: ₹1,600 • Max: ₹1,950</span>
              <span className="font-black text-emerald-700 text-sm">Modal: ₹1,780</span>
            </div>
            <div className="py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">Potato</span>
              <span className="text-slate-600">Min: ₹1,800 • Max: ₹2,150</span>
              <span className="font-black text-emerald-700 text-sm">Modal: ₹2,020</span>
            </div>
            <div className="py-2.5 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">Wheat</span>
              <span className="text-slate-600">Min: ₹2,350 • Max: ₹2,550</span>
              <span className="font-black text-emerald-700 text-sm">Modal: ₹2,420</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
