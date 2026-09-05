import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { StatusBadge } from '../components/Common/StatusBadge';
import { Timeline } from '../components/Common/Timeline';
import {
  Package,
  Calendar,
  MapPin,
  TrendingUp,
  Tag,
  Truck,
  CreditCard,
  ChevronRight,
  Info,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Lot } from '../types';

export const MyLots: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lots, status, setDemoStage } = useTransaction();
  const [selectedLot, setSelectedLot] = useState<Lot | null>(lots[0] || null);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {t('my_lots.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {t('my_lots.subtitle')}
          </p>
        </div>

        <button
          onClick={() => navigate('/create-lot')}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          + Create New Lot
        </button>
      </div>

      {/* Lot Cards Grid */}
      <div className="space-y-4">
        {lots.map(lot => {
          const isSelected = selectedLot?.id === lot.id;
          return (
            <div
              key={lot.id}
              className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-xs transition-all ${
                isSelected ? 'border-emerald-500 ring-2 ring-emerald-50' : 'border-slate-200'
              }`}
            >
              {/* Card Top: ID, Status, Quality */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm">
                    {lot.crop.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-slate-900">
                        LOT #{lot.id}
                      </h3>
                      <StatusBadge quality={lot.qualityStatus} type="quality" />
                    </div>
                    <span className="text-xs text-slate-400">
                      Created: {lot.createdAt}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <StatusBadge status={lot.id === 'KS-ON-1048' ? status : lot.status} />
                </div>
              </div>

              {/* Card Middle: Key Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Crop</span>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">{lot.crop}</p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Quantity</span>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    {lot.quantityTonnes} {lot.unit} <span className="text-xs font-normal text-slate-500">(100 q)</span>
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Location</span>
                  <p className="text-sm font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {lot.location}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Quality Parameters</span>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5">
                    {lot.grade} • Size {lot.sizeRange} • Moist. {lot.moisture}
                  </p>
                </div>
              </div>

              {/* Visual Transaction Lifecycle Stepper */}
              <div className="pt-2 pb-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    {t('my_lots.timeline_title')}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-semibold">
                    Current Stage: {lot.id === 'KS-ON-1048' ? status : lot.status}
                  </span>
                </div>
                <Timeline
                  currentStatus={lot.id === 'KS-ON-1048' ? status : lot.status}
                  interactive={true}
                  onStepClick={newStatus => {
                    if (lot.id === 'KS-ON-1048') setDemoStage(newStatus);
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                  <span>Click steps above to jump lifecycle stage during presentation</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/intelligence')}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1 transition-colors"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Market Opps</span>
                  </button>

                  <button
                    onClick={() => navigate('/offers')}
                    className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 shadow-xs transition-colors"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>View Buyer Offer</span>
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
