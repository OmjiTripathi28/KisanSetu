import React from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import {
  ShieldCheck,
  Building,
  MapPin,
  Clock,
  CheckCircle2,
  Award,
  CreditCard,
  FileCheck2,
  TrendingUp,
  Info
} from 'lucide-react';

export const BuyerProfileView: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Buyer Credentials & Verification Profile
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Audited business registration, trade reliability index, and historical settlement metrics.
        </p>
      </div>

      {/* Purpose Callout */}
      <div className="p-3.5 bg-blue-50 border-l-4 border-blue-600 rounded-r-xl text-xs text-blue-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold block uppercase text-[10px] tracking-wider text-blue-800">
            System Purpose
          </strong>
          Buyer verification helps farmers/FPOs assess transaction reliability before accepting offers.
        </div>
      </div>

      {/* Profile Overview Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-900 text-white flex items-center justify-center font-black text-xl shadow-md">
              NF
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-slate-900">
                  Nashik Fresh Foods
                </h1>
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified Buyer
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Direct Agrifresh Aggregator & Institutional Retail Sourcing Partner
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  Ambad MIDC, Nashik, Maharashtra
                </span>
                <span>•</span>
                <span>Incorporated: 2018</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Score Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Payment Reliability</span>
            <span className="text-2xl font-black text-emerald-600 mt-1 block">96%</span>
            <span className="text-[10px] text-slate-500">Escrow on-time release</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Fulfilment Rate</span>
            <span className="text-2xl font-black text-blue-600 mt-1 block">94%</span>
            <span className="text-[10px] text-slate-500">Contract honor score</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Completed Deals</span>
            <span className="text-2xl font-black text-slate-900 mt-1 block">128</span>
            <span className="text-[10px] text-slate-500">Over last 18 months</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Avg Settlement</span>
            <span className="text-2xl font-black text-purple-600 mt-1 block">42 hrs</span>
            <span className="text-[10px] text-slate-500">Post delivery assaying</span>
          </div>
        </div>

        {/* Business Credentials Audit */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Audited Business Credentials
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">GSTIN Registration</span>
                <span className="font-mono font-bold text-slate-800">27AAACN1234F1Z5</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                Verified
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">FSSAI License</span>
                <span className="font-mono font-bold text-slate-800">11521034000189</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                Active
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">APMC Trader License</span>
                <span className="font-mono font-bold text-slate-800">PIMP-TRD-2021-084</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                Authorized
              </span>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Cold-Chain Fleet</span>
                <span className="font-bold text-slate-800">18 Partner Reefer Trucks</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                Audited
              </span>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500">
          Representative prototype data. Government market data and official GSTN/MCA API federation planned in Phase 2 roadmap.
        </div>
      </div>
    </div>
  );
};
