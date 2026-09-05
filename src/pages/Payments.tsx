import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import {
  CreditCard,
  CheckCircle2,
  Circle,
  Receipt,
  Download,
  ShieldCheck,
  Building,
  ArrowDownLeft,
  Sparkles,
  Clock
} from 'lucide-react';

export const Payments: React.FC = () => {
  const { t } = useTranslation();
  const { payment, simulatePaymentReceived, status } = useTransaction();
  const [copiedTxn, setCopiedTxn] = useState(false);

  const isReceived = payment.status === 'Payment Received' || status === 'PAYMENT_RECEIVED';

  const copyTxn = () => {
    navigator.clipboard.writeText(payment.paymentReference || 'TXN-KSETU-20260904-8491');
    setCopiedTxn(true);
    setTimeout(() => setCopiedTxn(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          {t('payments.title')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {t('payments.subtitle')}
        </p>
      </div>

      {/* Main Ledger Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        {/* Ledger Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Payment Reference
              </span>
              <button
                onClick={copyTxn}
                className="font-mono text-xs font-black text-slate-800 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded transition-colors"
                title="Click to copy"
              >
                {payment.paymentReference} {copiedTxn ? '✓ Copied' : ''}
              </button>
            </div>
            <h3 className="text-base font-black text-slate-900 mt-1">
              Lot #{payment.transactionId} • {payment.crop}
            </h3>
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                isReceived
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}
            >
              {isReceived ? t('payments.payment_received') : payment.status}
            </span>
          </div>
        </div>

        {/* Ledger Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500 uppercase block">
              {t('payments.gross_value')}
            </span>
            <div className="text-xl font-black text-slate-900 mt-1">
              ₹{payment.grossAmount.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              100 quintals @ ₹2,700/q
            </div>
          </div>

          <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-xl">
            <span className="text-[11px] font-semibold text-rose-700 uppercase block">
              {t('payments.logistics_deduction')}
            </span>
            <div className="text-xl font-black text-rose-800 mt-1">
              - ₹{payment.logisticsDeduction.toLocaleString()}
            </div>
            <div className="text-[11px] text-rose-600 mt-0.5">
              Dedicated transit freight
            </div>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-300 rounded-xl">
            <span className="text-[11px] font-bold text-emerald-800 uppercase block">
              {t('payments.net_realization')}
            </span>
            <div className="text-2xl font-black text-emerald-900 mt-1">
              ₹{payment.netRealization.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
              Direct Net Realization to FPO
            </div>
          </div>
        </div>

        {/* 5-Stage Payment Escrow Lifecycle */}
        <div className="py-2">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
            Escrow Disbursement Milestones
          </h4>

          <div className="space-y-4">
            {payment.timeline.map((step, idx) => {
              const isDone = isReceived || step.completed;
              return (
                <div key={idx} className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-400 border border-slate-300'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Circle className="w-3 h-3" />
                    )}
                  </div>
                  <div>
                    <span className={`text-xs font-bold ${isDone ? 'text-slate-900' : 'text-slate-500'}`}>
                      {step.stage}
                    </span>
                    {step.date && (
                      <span className="text-[11px] text-slate-400 ml-2 font-mono">
                        ({step.date})
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ledger Simulation Footer */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-400 italic">
            * {t('payments.prototype_txn')}
          </div>

          <div className="flex items-center gap-2">
            {!isReceived && (
              <button
                onClick={simulatePaymentReceived}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t('payments.simulate_btn')}</span>
              </button>
            )}

            {isReceived && (
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
                <span>Settled: ₹266,000 Transferred to Bank Account</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
