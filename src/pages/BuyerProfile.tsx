import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { BUYER_MARKETPLACE_DATA } from '../data/mockData';
import { StatusBadge } from '../components/Common/StatusBadge';
import {
  BadgeCheck,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Clock,
  TrendingUp,
  FileText,
  Truck,
  ArrowRight,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';

export const BuyerProfile: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const buyer = BUYER_MARKETPLACE_DATA.find(b => b.id === id) || BUYER_MARKETPLACE_DATA[0];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Back button */}
      <button
        onClick={() => navigate('/buyers')}
        className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Buyer Marketplace
      </button>

      {/* Header Profile Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-2xl shadow-xs">
              {buyer.buyerName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {buyer.buyerName}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  {buyer.verificationStatus}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {buyer.companyType} • Operating since 2018
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => navigate('/offers')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors flex items-center gap-1"
            >
              <span>View Offers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4 Core Reliability Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
            <span className="text-[11px] font-bold text-emerald-800 uppercase block">
              {t('buyer_profile.payment_metric')}
            </span>
            <div className="text-2xl font-black text-emerald-900 mt-1">
              {buyer.reliability.payment}%
            </div>
            <div className="text-[11px] text-emerald-700 mt-0.5">
              Zero escrow defaults
            </div>
          </div>

          <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl">
            <span className="text-[11px] font-bold text-blue-800 uppercase block">
              {t('buyer_profile.fulfilment_metric')}
            </span>
            <div className="text-2xl font-black text-blue-900 mt-1">
              {buyer.reliability.fulfilment}%
            </div>
            <div className="text-[11px] text-blue-700 mt-0.5">
              Order acceptance rate
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[11px] font-bold text-slate-500 uppercase block">
              {t('buyer_profile.transactions_count')}
            </span>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {buyer.reliability.completedDeals}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Across Maharashtra FPOs
            </div>
          </div>

          <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-xl">
            <span className="text-[11px] font-bold text-purple-800 uppercase block">
              {t('buyer_profile.avg_payment_time')}
            </span>
            <div className="text-2xl font-black text-purple-900 mt-1">
              {buyer.reliability.avgPaymentHours}h
            </div>
            <div className="text-[11px] text-purple-700 mt-0.5">
              Within 48h SLA window
            </div>
          </div>
        </div>

        {/* Verification Credentials Checklist */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Verification & Regulatory Credentials Audit
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  GSTIN Audited & Active
                </span>
                <span className="text-slate-500 font-mono text-[11px]">
                  27AAACN8491M1ZF (State: Maharashtra)
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  FSSAI Food Trade License
                </span>
                <span className="text-slate-500 font-mono text-[11px]">
                  License # 11521034000492 (Valid till 2028)
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  APMC Unified Trading License
                </span>
                <span className="text-slate-500 font-mono text-[11px]">
                  MH-MSAMB-TRD-2022-094
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-slate-900 block">
                  Dedicated Escrow Settlement
                </span>
                <span className="text-slate-500 text-[11px]">
                  Direct Bank Escrow Integration via RTGS / NEFT
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Historical Fulfilment Record */}
        <div className="pt-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Historical FPO Procurement Log
          </h3>
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">FPO Partner</th>
                  <th className="p-3">Commodity</th>
                  <th className="p-3">Volume</th>
                  <th className="p-3">Settlement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="p-3">28 Aug 2026</td>
                  <td className="p-3 font-semibold">Dindori Krishi Vikas FPO</td>
                  <td className="p-3">Onion (Grade A)</td>
                  <td className="p-3">15 tonnes</td>
                  <td className="p-3 text-emerald-600 font-bold">Cleared (38h)</td>
                </tr>
                <tr>
                  <td className="p-3">19 Aug 2026</td>
                  <td className="p-3 font-semibold">Godavari Valley Agri FPO</td>
                  <td className="p-3">Onion (Grade A)</td>
                  <td className="p-3">22 tonnes</td>
                  <td className="p-3 text-emerald-600 font-bold">Cleared (44h)</td>
                </tr>
                <tr>
                  <td className="p-3">12 Aug 2026</td>
                  <td className="p-3 font-semibold">Nashik Valley FPO</td>
                  <td className="p-3">Tomato (Grade B)</td>
                  <td className="p-3">8 tonnes</td>
                  <td className="p-3 text-emerald-600 font-bold">Cleared (41h)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-400 italic">
          * {t('buyer_profile.rep_data')}
        </div>
      </div>
    </div>
  );
};
