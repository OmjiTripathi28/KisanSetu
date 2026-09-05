import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import {
  FileCheck,
  CheckCircle2,
  Circle,
  Truck,
  CreditCard,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const ActiveDeals: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { deals, status, activeLot, logistics, payment } = useTransaction();

  // 5 Progress stages: Offer Accepted -> Quality Verification -> Logistics -> Delivery -> Payment
  const getDealStages = (dealStatus: string, qualityStatus: string) => {
    const isQualityVerified = qualityStatus === 'Verified' || qualityStatus === 'Assayed Verified';
    const isLogisticsAssigned = status === 'LOGISTICS_ASSIGNED' || status === 'IN_TRANSIT' || status === 'DELIVERED' || status === 'PAYMENT_INITIATED' || status === 'PAYMENT_RECEIVED';
    const isDelivered = status === 'DELIVERED' || status === 'PAYMENT_INITIATED' || status === 'PAYMENT_RECEIVED';
    const isPaymentCompleted = status === 'PAYMENT_RECEIVED' || payment.status === 'Payment Received' || payment.status === 'Payment Completed';

    return [
      { id: '1', title: 'Offer Accepted', completed: true, current: false },
      { id: '2', title: 'Quality Verification', completed: isQualityVerified, current: !isQualityVerified },
      { id: '3', title: 'Logistics', completed: isLogisticsAssigned, current: isQualityVerified && !isLogisticsAssigned },
      { id: '4', title: 'Delivery', completed: isDelivered, current: isLogisticsAssigned && !isDelivered },
      { id: '5', title: 'Payment', completed: isPaymentCompleted, current: isDelivered && !isPaymentCompleted }
    ];
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Active Procurement Deals
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor locked contracts across quality assaying, transport dispatch, delivery acceptance and payment settlement.
        </p>
      </div>

      {/* Deals List */}
      <div className="space-y-6">
        {deals.map(deal => {
          const stages = getDealStages(deal.status, activeLot.qualityStatus);
          return (
            <div
              key={deal.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black bg-blue-100 text-blue-900 px-2.5 py-0.5 rounded">
                      Deal {deal.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      Lot #{deal.lotId}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      Contract Locked
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-1.5">
                    {deal.farmerName} • {deal.quantityTonnes} tonnes {deal.commodity}
                  </h3>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-400 font-bold uppercase">Contract Value</div>
                  <div className="text-xl font-black text-slate-900">
                    ₹{deal.totalGross.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-emerald-700 font-bold">
                    @ ₹{deal.pricePerQ.toLocaleString()}/q
                  </div>
                </div>
              </div>

              {/* Connected 5-Stage Progress Pipeline */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Transaction Fulfilment Pipeline
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {stages.map((stage, idx) => (
                    <div
                      key={stage.id}
                      className={`p-3 rounded-xl border flex flex-col justify-between transition-all ${
                        stage.completed
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                          : stage.current
                          ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold ring-2 ring-blue-400/30'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-wider">Step {idx + 1}</span>
                        {stage.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : stage.current ? (
                          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-300" />
                        )}
                      </div>
                      <div className="text-xs font-bold mt-2">{stage.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deal Metadata Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Quality Status</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    {activeLot.qualityStatus === 'Verified' ? (
                      <>
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700">✓ Verified Quality ({activeLot.assayId || 'ASSAY-2026-8842'})</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        <span className="text-amber-700">Farmer Declared (Pending Mandi Assaying)</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Logistics Status</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>{logistics.status} ({logistics.vehicleNumber})</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Payment Settlement</span>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    <span>{payment.status}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-500">
                  Origin: <strong>{deal.pickupLocation}</strong> → Destination: <strong>{deal.destination}</strong>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/buyer/logistics')}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <Truck className="w-3.5 h-3.5 text-slate-600" />
                    <span>Manage Logistics</span>
                  </button>

                  <button
                    onClick={() => navigate('/buyer/payments')}
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Process Payment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
