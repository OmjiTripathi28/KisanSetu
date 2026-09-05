import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { Offer } from '../../types';
import {
  Tag,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Eye,
  Trash2,
  Package,
  Calendar,
  DollarSign,
  X
} from 'lucide-react';

export const MyOffers: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { offers, withdrawOffer } = useTransaction();

  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleWithdraw = (offerId: string) => {
    if (window.confirm('Are you sure you want to withdraw this offer?')) {
      withdrawOffer(offerId);
      setToastMessage('Offer withdrawn successfully.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const getStatusBadge = (status: Offer['status']) => {
    switch (status) {
      case 'Accepted':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Accepted
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            Pending Farmer Review
          </span>
        );
      case 'Countered':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
            <AlertTriangle className="w-3.5 h-3.5 text-purple-600" />
            Counter Offer Received
          </span>
        );
      case 'Rejected':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            Declined
          </span>
        );
      case 'Withdrawn':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-300">
            Withdrawn
          </span>
        );
      default:
        return (
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          My Procurement Offers
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Track formal purchase offers issued to farmers and FPOs. Once accepted, offers convert into Active Deals.
        </p>
      </div>

      {/* Offers Table / Cards */}
      <div className="space-y-4">
        {offers.map(off => (
          <div
            key={off.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-black text-sm">
                  {off.crop.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                      Offer {off.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Target Lot: <strong>{off.lotId}</strong>
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    Nashik Valley FPO • {off.quantityTonnes} tonnes {off.crop}
                  </h3>
                </div>
              </div>

              <div>{getStatusBadge(off.status)}</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Offered Price</span>
                <span className="font-black text-emerald-700 text-sm">₹{off.offeredPricePerQ.toLocaleString()} / q</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Commitment</span>
                <span className="font-black text-slate-900 text-sm">
                  ₹{(off.quantityTonnes * 10 * off.offeredPricePerQ).toLocaleString()}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Pickup & Terms</span>
                <span className="font-bold text-slate-800">
                  {off.pickupOffered ? 'Buyer Pickup' : 'Seller Delivery'} • {off.paymentTerms}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Submission Date</span>
                <span className="font-bold text-slate-800">{off.timestamp}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              {off.status === 'Accepted' ? (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Offer Accepted by FPO! Contract locked into Active Deals.</span>
                </div>
              ) : off.status === 'Pending' ? (
                <div className="text-xs text-amber-700 font-medium">
                  Awaiting response from farmer / FPO executive committee.
                </div>
              ) : (
                <div className="text-xs text-slate-500">
                  Status: {off.status}
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedOffer(off)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>

                {off.status === 'Pending' && (
                  <button
                    onClick={() => handleWithdraw(off.id)}
                    className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Withdraw Offer</span>
                  </button>
                )}

                {off.status === 'Accepted' && (
                  <button
                    onClick={() => navigate('/buyer/deals')}
                    className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center gap-1"
                  >
                    <span>View Deal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Offer Detail Modal */}
      {selectedOffer && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setSelectedOffer(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-black text-slate-900">
              Procurement Offer {selectedOffer.id}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Issued to Nashik Valley FPO for Lot {selectedOffer.lotId}
            </p>

            <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Commodity:</span>
                <strong className="text-slate-900">{selectedOffer.crop}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Quantity:</span>
                <strong className="text-slate-900">{selectedOffer.quantityTonnes} tonnes (100 quintals)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Price Offered:</span>
                <strong className="text-emerald-700">₹{selectedOffer.offeredPricePerQ} / quintal</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gross Value:</span>
                <strong className="text-slate-900">
                  ₹{(selectedOffer.quantityTonnes * 10 * selectedOffer.offeredPricePerQ).toLocaleString()}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup Mode:</span>
                <strong className="text-slate-900">
                  {selectedOffer.pickupOffered ? 'Buyer Arrange Pickup' : 'Seller Delivery'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Terms:</span>
                <strong className="text-slate-900">{selectedOffer.paymentTerms}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Offer Status:</span>
                <strong className="text-slate-900">{selectedOffer.status}</strong>
              </div>
            </div>

            {selectedOffer.message && (
              <div className="mt-4 p-3 bg-blue-50/60 border border-blue-200 rounded-xl text-xs text-blue-900">
                <span className="font-bold block text-[10px] uppercase text-blue-700">Message</span>
                {selectedOffer.message}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedOffer(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
