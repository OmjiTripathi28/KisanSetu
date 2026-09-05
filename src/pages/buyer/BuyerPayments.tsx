import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import {
  CreditCard,
  CheckCircle2,
  Circle,
  Receipt,
  Download,
  ShieldCheck,
  Building,
  ArrowRight,
  Clock,
  AlertTriangle,
  Info
} from 'lucide-react';

export const BuyerPayments: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    payment,
    markPaymentInitiated,
    markPaymentCompleted,
    status,
    activeDeal,
    activeLot
  } = useTransaction();

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isInitiated = payment.status === 'Payment Initiated' || status === 'PAYMENT_INITIATED';
  const isCompleted = payment.status === 'Payment Received' || payment.status === 'Payment Completed' || status === 'PAYMENT_RECEIVED';

  const handleInitiatePayment = () => {
    markPaymentInitiated();
    setToastMessage('Payment Initiated via digital escrow! Farmer notified.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCompletePayment = () => {
    markPaymentCompleted();
    setToastMessage('Payment Completed! ₹266,000 credited to Nashik Valley FPO.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3 border border-emerald-600 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Procurement Payment Settlement
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Commercial escrow disbursement and milestone-linked payment reconciliation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isInitiated && !isCompleted && (
            <button
              onClick={handleInitiatePayment}
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
            >
              Mark Payment Initiated
            </button>
          )}

          {isInitiated && !isCompleted && (
            <button
              onClick={handleCompletePayment}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Mark Payment Completed</span>
            </button>
          )}
        </div>
      </div>

      {/* Representative Prototype Disclaimer Notice */}
      <div className="p-3.5 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl flex items-start gap-2.5 text-xs text-blue-900">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold block uppercase text-[10px] tracking-wider text-blue-800">
            Prototype Notice
          </strong>
          Payment tracking workflow — representative prototype. Financial ledger and escrow milestones reflect simulated transaction settlement.
        </div>
      </div>

      {/* Ledger Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Payment Reference
              </span>
              <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                {payment.paymentReference}
              </span>
              <span className="text-xs font-bold text-slate-500">
                Deal {activeDeal.id}
              </span>
            </div>
            <h3 className="text-base font-black text-slate-900 mt-1">
              Payee: {payment.fpoName} • {activeLot.quantityTonnes} tonnes {payment.crop}
            </h3>
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : isInitiated
                  ? 'bg-blue-100 text-blue-800 border-blue-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}
            >
              {isCompleted ? 'Payment Completed' : isInitiated ? 'Payment Initiated' : 'Pending Settlement'}
            </span>
          </div>
        </div>

        {/* Ledger Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">
              Gross Invoice Value
            </span>
            <div className="text-xl font-black text-slate-900 mt-1">
              ₹{payment.grossAmount.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              100 quintals @ ₹2,700/q
            </div>
          </div>

          <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase text-rose-700 block">
              Logistics Deduction
            </span>
            <div className="text-xl font-black text-rose-800 mt-1">
              - ₹{payment.logisticsDeduction.toLocaleString()}
            </div>
            <div className="text-[11px] text-rose-600 mt-0.5">
              Dedicated transit freight
            </div>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
            <span className="text-[10px] font-bold uppercase text-emerald-700 block">
              Net Payable to FPO
            </span>
            <div className="text-xl font-black text-emerald-800 mt-1">
              ₹{payment.netRealization.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 mt-0.5">
              48h payment window
            </div>
          </div>
        </div>

        {/* Payment Timeline */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Milestone-Linked Escrow Timeline
          </h4>

          <div className="space-y-2">
            {payment.timeline.map((step, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                  step.completed
                    ? 'bg-emerald-50/60 border-emerald-300 text-emerald-900 font-semibold'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  {step.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                  )}
                  <span className="text-xs">{step.stage}</span>
                </div>

                {step.date && (
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">
                    {step.date}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions Strip */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/buyer/grievances')}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
            >
              Raise Grievance
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!isInitiated && !isCompleted && (
              <button
                onClick={handleInitiatePayment}
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
              >
                Mark Payment Initiated
              </button>
            )}

            {isInitiated && !isCompleted && (
              <button
                onClick={handleCompletePayment}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Payment Completed</span>
              </button>
            )}

            {isCompleted && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Settlement Finalized
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
