import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { StatusBadge } from '../components/Common/StatusBadge';
import {
  Tag,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Clock,
  Truck,
  ArrowRight,
  ShieldCheck,
  Building,
  Check,
  AlertCircle
} from 'lucide-react';

export const Offers: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { offer, acceptOffer, counterOffer, rejectOffer, status } = useTransaction();

  const [counterModalOpen, setCounterModalOpen] = useState(false);
  const [counterPrice, setCounterPrice] = useState('2750');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isAccepted = status !== 'LOT_CREATED' && status !== 'BUYERS_MATCHED' && status !== 'OFFER_RECEIVED';

  const handleAccept = () => {
    acceptOffer();
    setToastMessage("Deal Confirmed with Nashik Fresh Foods! Proceeding to logistics dispatch.");
  };

  const handleCounterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(counterPrice) || 2750;
    counterOffer(p);
    setCounterModalOpen(false);
    setToastMessage(`Counter offer of ₹${p}/q submitted to buyer!`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('offers.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('offers.subtitle')}
        </p>
      </div>

      {/* Deal Confirmed Banner if Accepted */}
      {isAccepted && (
        <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-emerald-900">
                  {t('offers.deal_confirmed')}
                </h3>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-200 text-emerald-900">
                  Legally Locked
                </span>
              </div>
              <p className="text-xs text-emerald-800 mt-1">
                {t('offers.deal_confirmed_sub')}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/logistics')}
            className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>{t('offers.proceed_logistics')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Active Offer Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black text-lg">
              <Tag className="w-6 h-6 text-purple-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-slate-900">
                  {offer.buyerName}
                </h3>
                <StatusBadge type="verification" />
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Target Lot: <span className="font-bold text-slate-800">#{offer.lotId}</span> • Received {offer.timestamp}
              </p>
            </div>
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isAccepted
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : offer.status === 'Countered'
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-purple-100 text-purple-800 border-purple-300'
              }`}
            >
              {isAccepted ? 'Deal Confirmed' : offer.status}
            </span>
          </div>
        </div>

        {/* Offer Financial Terms & Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
            <span className="text-[11px] font-semibold text-emerald-800 uppercase block">
              Quoted Purchase Price
            </span>
            <div className="text-2xl font-black text-emerald-900 mt-1">
              ₹{offer.offeredPricePerQ.toLocaleString()}
              <span className="text-xs font-normal text-emerald-700"> /quintal</span>
            </div>
            <div className="text-[11px] text-emerald-700 mt-1 font-medium">
              Gross Value: ₹{(offer.offeredPricePerQ * 100).toLocaleString()} (10 tonnes)
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500 uppercase block">
              Logistics & Farmgate Pickup
            </span>
            <div className="text-base font-bold text-slate-800 mt-1 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-emerald-600" />
              Pickup Arranged
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Dedicated cold-chain truck dispatched to FPO hub
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500 uppercase block">
              Payment Settlement
            </span>
            <div className="text-base font-bold text-slate-800 mt-1 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-purple-600" />
              Within 48 Hours
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Direct RTGS to FPO Bank Account post assaying
            </div>
          </div>
        </div>

        {/* Specifications Match Verification */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Terms & Specification Alignment
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Quantity: <strong>10 tonnes</strong> (100% allotment matched)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Grade: <strong>Grade A (50-70mm)</strong> accepted</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Estimated Net Realization: <strong>₹2,610/quintal</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Assaying: Standardized digital quality assay at farmgate</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {!isAccepted && (
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => rejectOffer()}
              className="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold transition-colors"
            >
              {t('offers.reject_btn')}
            </button>

            <button
              onClick={() => setCounterModalOpen(true)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors"
            >
              {t('offers.counter_btn')}
            </button>

            <button
              onClick={handleAccept}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md flex items-center gap-2 transition-all"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>{t('offers.accept_btn')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Counter Offer Modal */}
      {counterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Submit Counter Offer to Nashik Fresh Foods
            </h3>
            <p className="text-xs text-slate-500">
              Current Buyer Offer: ₹{offer.offeredPricePerQ}/quintal
            </p>

            <form onSubmit={handleCounterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Proposed Price (₹/quintal)
                </label>
                <input
                  type="number"
                  value={counterPrice}
                  onChange={e => setCounterPrice(e.target.value)}
                  min="2400"
                  max="3500"
                  step="10"
                  required
                  className="w-full text-sm font-bold text-slate-900 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCounterModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                >
                  Send Counter Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
