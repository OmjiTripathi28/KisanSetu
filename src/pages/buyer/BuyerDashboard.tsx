import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { StatusBadge } from '../../components/Common/StatusBadge';
import {
  ShoppingCart,
  Package,
  Send,
  FileCheck2,
  TrendingUp,
  MapPin,
  ShieldCheck,
  ArrowRight,
  PlusCircle,
  Search,
  Sparkles,
  Award,
  AlertCircle
} from 'lucide-react';

export const BuyerDashboard: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lots, offers, buyerRequirements, deals, activeLot } = useTransaction();

  const activeRequirementsCount = 8;
  const matchingLotsCount = 12;
  const offersSentCount = offers.length + 4;
  const pendingTransactionsCount = deals.length + 2;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <ShoppingCart className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 bg-white/10 px-2 py-0.5 rounded">
                Verified Buyer Portal
              </span>
              <span className="text-[10px] font-bold bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-400/30">
                GSTIN & FSSAI Audited
              </span>
            </div>
            <h1 className="text-base sm:text-lg font-black mt-1">
              Buyer Dashboard • <span className="text-blue-200">Nashik Fresh Foods</span>
            </h1>
            <p className="text-xs text-blue-200/80 mt-0.5">
              Procurement Command Center • Direct FPO Linking & Quality Sourcing
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => navigate('/buyer/requirements')}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Create Requirement</span>
          </button>
          <button
            onClick={() => navigate('/buyer/find-produce')}
            className="px-3.5 py-2 bg-white text-slate-900 hover:bg-blue-50 text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5 text-blue-700" />
            <span>Find Produce</span>
          </button>
        </div>
      </div>

      {/* TOP KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Requirements</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{activeRequirementsCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-blue-600 font-bold">3 commodities</span> actively seeking
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Matching Lots</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{matchingLotsCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-600 font-bold">94% top match</span>: {activeLot.id}
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Offers Sent</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{offersSentCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-purple-600 font-bold">{offers.filter(o => o.status === 'Pending').length} pending</span> farmer responses
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Transactions</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">{pendingTransactionsCount}</div>
          <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-amber-600 font-bold">Deal {deals[0]?.id || 'KS-DEAL-2026-014'}</span> active
          </div>
        </div>
      </div>

      {/* Primary Matching Lot Spotlight */}
      <div className="bg-white border-2 border-emerald-500/80 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm">
              94%
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Top Matched Lot
                </span>
                <span className="font-mono text-xs font-black text-slate-900">
                  {activeLot.id}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    activeLot.qualityStatus === 'Verified'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-amber-50 text-amber-800 border-amber-300'
                  }`}
                >
                  {activeLot.qualityStatus === 'Verified' ? (
                    <>
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>✓ Verified Quality</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3 h-3 text-amber-600" />
                      <span>Farmer Declared</span>
                    </>
                  )}
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900 mt-1">
                {activeLot.farmerName || 'Nashik Valley FPO'} • {activeLot.quantityTonnes} tonnes {activeLot.crop}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/buyer/find-produce')}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>View & Make Offer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Location</span>
            <span className="font-bold text-slate-800">{activeLot.location} (24 km)</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Quality Spec</span>
            <span className="font-bold text-slate-800">{activeLot.grade} ({activeLot.sizeRange})</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Expected Price</span>
            <span className="font-bold text-emerald-700">₹{activeLot.expectedPrice || 2650}/q</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-slate-400 text-[10px] uppercase font-bold block">Assay Status</span>
            <span className="font-bold text-slate-800">
              {activeLot.assayId ? `Assayed (${activeLot.assayId})` : 'Pending Lab Assaying'}
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Active Procurement Requirements & Active Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Requirements */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                My Active Procurement Requirements
              </h3>
              <p className="text-[11px] text-slate-500">
                Live demand broadcasts matching incoming farmer lots
              </p>
            </div>
            <button
              onClick={() => navigate('/buyer/requirements')}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {buyerRequirements.slice(0, 3).map(req => (
              <div
                key={req.id}
                className="p-3.5 bg-slate-50 hover:bg-blue-50/50 border border-slate-200 rounded-xl transition-colors flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-slate-900">
                      {req.commodity}
                    </span>
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                      {req.requiredQuantity}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">
                      Max ₹{req.maxPrice}/q
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {req.minimumQuality} • {req.preferredLocation} • Required {req.requiredBy}
                  </div>
                </div>

                <button
                  onClick={() => navigate('/buyer/find-produce')}
                  className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition-colors shadow-2xs"
                >
                  Match Lots
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Active Deals / Execution Progress */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-black text-slate-900">
                Active Deals & Fulfilment Pipeline
              </h3>
              <p className="text-[11px] text-slate-500">
                Confirmed contracts moving through logistics and settlement
              </p>
            </div>
            <button
              onClick={() => navigate('/buyer/deals')}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1"
            >
              <span>View Deals</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {deals.slice(0, 2).map(deal => (
              <div
                key={deal.id}
                className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-200 px-1.5 py-0.5 rounded">
                      {deal.id}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {deal.farmerName}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    {deal.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>{deal.quantityTonnes} tonnes {deal.commodity} @ ₹{deal.pricePerQ}/q</span>
                  <span className="font-black text-slate-900">₹{deal.totalGross.toLocaleString()}</span>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">
                    Logistics: <strong className="text-slate-700">{deal.logisticsStatus}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate('/buyer/logistics')}
                      className="text-blue-700 hover:underline font-bold"
                    >
                      Track Logistics
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      onClick={() => navigate('/buyer/payments')}
                      className="text-blue-700 hover:underline font-bold"
                    >
                      Manage Payment
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
