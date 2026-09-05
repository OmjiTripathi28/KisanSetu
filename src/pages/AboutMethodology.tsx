import React from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ShieldCheck,
  Database,
  Calculator,
  Layers,
  CheckCircle2,
  AlertCircle,
  Network,
  Cpu,
  Truck,
  Building,
  Scale
} from 'lucide-react';

export const AboutMethodology: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
          SIH 26132 • Solution Architecture & Methodology
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2">
          {t('about.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('about.subtitle')}
        </p>
      </div>

      {/* Strategic Positioning: DO NOT REPLACE E-NAM */}
      <div className="bg-gradient-to-br from-emerald-900 to-slate-950 text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
            {t('about.core_positioning')}
          </h3>
        </div>

        <blockquote className="text-base sm:text-lg font-medium text-emerald-100/95 leading-relaxed italic border-l-4 border-emerald-400 pl-4">
          "{t('about.positioning_quote')}"
        </blockquote>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Not another unstructured marketplace:</strong> We do not aim to host fragmented listings without intelligent scoring and logistics links.
            </span>
          </div>

          <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Not replacing e-NAM or AGMARKNET:</strong> We build atop existing price discovery infrastructure, augmenting it with farmgate logistics and net realization intelligence.
            </span>
          </div>
        </div>
      </div>

      {/* Transparent Opportunity Scoring Engine (0-100) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('about.scoring_methodology')}
            </h3>
            <p className="text-xs text-slate-500">
              Multi-factor objective ranking model eliminating black-box bias
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 leading-relaxed">
          <strong>Opportunity Score</strong> = (Net Realization × 30%) + (Quoted Price × 20%) + (Quality Match × 15%) + (Quantity Match × 10%) + (Logistics Distance × 10%) + (Buyer Reliability × 10%) + (Payment Settlement × 5%)
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Factor Weights & Normalization
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-emerald-800">1. Net Realization (30%):</span>
              <p className="text-slate-600 mt-1">
                Net proceeds in farmer pocket after deducting transport freight and handling charges per quintal.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-teal-800">2. Quoted Nominal Price (20%):</span>
              <p className="text-slate-600 mt-1">
                Raw benchmark price per quintal quoted by buyer or APMC auction.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-blue-800">3. Quality Compatibility (15%):</span>
              <p className="text-slate-600 mt-1">
                Alignment between farmer-declared / assayed grade (e.g. Grade A 50-70mm) and buyer specification.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-indigo-800">4. Quantity Compatibility (10%):</span>
              <p className="text-slate-600 mt-1">
                Matching lot size (e.g. 10 tonnes) to buyer's minimum/maximum intake batch size.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-amber-800">5. Distance & Logistics (10%):</span>
              <p className="text-slate-600 mt-1">
                Proximity, farmgate pickup availability, road infrastructure, and transit shrinkage hazard.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="font-bold text-purple-800">6. Buyer Reliability & Track (10%):</span>
              <p className="text-slate-600 mt-1">
                Audited fulfillment percentage, dispute rate, GSTIN compliance, and past trade history.
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 sm:col-span-2">
              <span className="font-bold text-rose-800">7. Payment Settlement Speed (5%):</span>
              <p className="text-slate-600 mt-1">
                Time to liquidity: same-day / 48-hour RTGS vs 5–15 days industrial credit windows.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Integrated Data Categories */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t('about.data_categories')}
            </h3>
            <p className="text-xs text-slate-500">
              Multi-source data federation pipeline
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 block">1. Government & Mandi Data</span>
            <p className="text-slate-600 leading-relaxed">
              API integrations planned with AGMARKNET, e-NAM portal, and Maharashtra State Agricultural Marketing Board (MSAMB) for live modal prices and arrival quantities.
            </p>
          </div>

          <div className="p-4 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 block">2. Farmer & FPO Lot Data</span>
            <p className="text-slate-600 leading-relaxed">
              Crop type, harvest date, location coordinates, batch size, selling urgency window, and self-declared preliminary parameters.
            </p>
          </div>

          <div className="p-4 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 block">3. Institutional Buyer Data</span>
            <p className="text-slate-600 leading-relaxed">
              Procurement orders, accepted grade bands, payment SLAs, farmgate pickup capabilities, and audited credit ratings.
            </p>
          </div>

          <div className="p-4 border border-slate-200 rounded-xl space-y-1">
            <span className="font-bold text-slate-900 block">4. Logistics & Fleet Data</span>
            <p className="text-slate-600 leading-relaxed">
              Dynamic freight rates based on distance (₹/km/tonne), vehicle availability (open vs ventilated vs cold-chain), and transit timings.
            </p>
          </div>

          <div className="p-4 border border-slate-200 rounded-xl space-y-1 sm:col-span-2">
            <span className="font-bold text-slate-900 block">5. Quality Assaying Data (Two-Tier Model)</span>
            <p className="text-slate-600 leading-relaxed">
              Strict separation between <strong>Farmer Declared</strong> (preliminary baseline for initial matchmaking) and <strong>Assayed Verified</strong> (authorized testing labs with tamper-evident digital certificates).
            </p>
          </div>
        </div>
      </div>

      {/* Future Production Roadmap */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Production Architecture Roadmap
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          The KisanSetu backend is architected in FastAPI with Pydantic schemas, ready for PostgreSQL database migration and production integrations with e-NAM, GSTN e-Way bills, and state quality assaying systems.
        </p>

        <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium">
          "Current prototype uses representative demo data. Production deployment would integrate official market feeds, verified buyers, logistics partners and authorized quality-assaying systems."
        </div>
      </div>
    </div>
  );
};
