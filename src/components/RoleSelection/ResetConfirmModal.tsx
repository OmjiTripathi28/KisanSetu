import React from 'react';
import { useTransaction } from '../../context/TransactionContext';
import { RotateCcw, AlertTriangle, X } from 'lucide-react';

export const ResetConfirmModal: React.FC = () => {
  const { isResetConfirmOpen, setIsResetConfirmOpen, resetDemo } = useTransaction();

  if (!isResetConfirmOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
        <button
          onClick={() => setIsResetConfirmOpen(false)}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Reset KisanSetu Demo Ecosystem?
            </h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Reset all demo data and restore the original KisanSetu transaction scenario?
            </p>

            <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-[11px] text-slate-600 font-mono">
              <div>• Farmer: Nashik Valley FPO (KS-ON-1048, 10t Onion)</div>
              <div>• Quality: Farmer Declared (Pending Assaying)</div>
              <div>• Buyer: Nashik Fresh Foods (Pending ₹2,700/q offer)</div>
              <div>• Logistics: Not Dispatched</div>
              <div>• Payment: Pending Settlement</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={() => setIsResetConfirmOpen(false)}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              resetDemo();
            }}
            className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
