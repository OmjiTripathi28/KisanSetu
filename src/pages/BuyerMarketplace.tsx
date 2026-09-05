import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { BUYER_MARKETPLACE_DATA } from '../data/mockData';
import { StatusBadge } from '../components/Common/StatusBadge';
import {
  Store,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Award
} from 'lucide-react';

export const BuyerMarketplace: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [selectedQuality, setSelectedQuality] = useState('All');

  const filteredBuyers = BUYER_MARKETPLACE_DATA.filter(b => {
    const matchesSearch =
      b.buyerName.toLowerCase().includes(search.toLowerCase()) ||
      b.requirement.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('buyers.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('buyers.subtitle')}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search buyers, crops, specifications..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterType('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              filterType === 'All'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('buyers.filter_all')}
          </button>
          <button
            onClick={() => setFilterType('Buyers')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              filterType === 'Buyers'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('buyers.filter_buyers')}
          </button>
          <button
            onClick={() => setFilterType('Processors')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              filterType === 'Processors'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('buyers.filter_processors')}
          </button>
        </div>
      </div>

      {/* Buyer Cards */}
      <div className="space-y-4">
        {filteredBuyers.map(buyer => {
          const isTopMatch = buyer.matchScore >= 90;
          return (
            <div
              key={buyer.id}
              className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-xs transition-all ${
                isTopMatch
                  ? 'border-emerald-500 ring-2 ring-emerald-50/70'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base">
                    {buyer.buyerName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-black text-slate-900">
                        {buyer.buyerName}
                      </h3>
                      <StatusBadge type="verification" />
                      {isTopMatch && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-600 text-white flex items-center gap-1">
                          <Award className="w-3 h-3" /> BEST COMPATIBILITY
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {buyer.companyType}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                      Compatibility Match
                    </span>
                    <span className="text-lg font-black text-emerald-700">
                      {buyer.matchScore}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Requirement & Procurement Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Procurement Demand
                  </span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">
                    {buyer.requirement}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Quoted Price
                  </span>
                  <p className="text-sm font-black text-slate-900 mt-0.5">
                    ₹{buyer.quotedPrice.toLocaleString()}<span className="text-xs font-normal text-slate-500">/q</span>
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Logistics / Transit
                  </span>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5 flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                    {buyer.distance}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Payment Turnaround
                  </span>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {buyer.paymentTerms}
                  </p>
                </div>
              </div>

              {/* Match reasons checklist */}
              <div className="pt-2 pb-4 border-t border-slate-100">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Matching Diagnostics:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {buyer.reasons.map((r, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reliability Stats Strip & Actions */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <div>
                    Payment Track: <span className="font-bold text-slate-900">{buyer.reliability.payment}%</span>
                  </div>
                  <div>
                    Deals Completed: <span className="font-bold text-slate-900">{buyer.reliability.completedDeals}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/buyers/${buyer.id}`)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1 transition-colors"
                  >
                    <span>{t('buyers.view_profile')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => navigate('/offers')}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 shadow-xs transition-colors"
                  >
                    <span>View Formal Offer</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
