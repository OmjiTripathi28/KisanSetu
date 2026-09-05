import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { Lot } from '../../types';
import {
  Package,
  ShieldCheck,
  AlertCircle,
  Eye,
  CheckCircle2,
  Calendar,
  MapPin,
  Clock,
  FlaskConical,
  X
} from 'lucide-react';

export const MandiLots: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lots } = useTransaction();

  const [lotStatuses, setLotStatuses] = useState<Record<string, string>>({
    'KS-ON-1048': 'Arrived',
    'KS-ON-1052': 'Registered',
    'KS-ON-1042': 'Under Assaying',
    'KS-TM-1060': 'Verified',
    'KS-PT-1075': 'Registered'
  });

  const [selectedLot, setSelectedLot] = useState<Lot | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleStatusChange = (lotId: string, newStatus: string) => {
    setLotStatuses(prev => ({ ...prev, [lotId]: newStatus }));
    setToastMessage(`Lot ${lotId} intake status updated to: ${newStatus}`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const statuses = [
    'Registered',
    'Arrived',
    'Under Assaying',
    'Verified',
    'Dispatched',
    'Completed'
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Mandi Lot Management & Intake Registry
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor farmgate registration, yard arrivals, weighbridge logs, and laboratory quality assaying states.
        </p>
      </div>

      {/* Lots Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Registered Produce Lots ({lots.length})
          </span>
          <span className="text-[11px] text-slate-500">
            Pimpalgaon APMC Intake Yard Log
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
                <th className="p-3.5 pl-6">Lot ID</th>
                <th className="p-3.5">Farmer / FPO</th>
                <th className="p-3.5">Commodity</th>
                <th className="p-3.5">Quantity</th>
                <th className="p-3.5">Quality Status</th>
                <th className="p-3.5">Mandi Status</th>
                <th className="p-3.5 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {lots.map(lot => {
                const currentMandiStatus = lotStatuses[lot.id] || (lot.qualityStatus === 'Verified' ? 'Verified' : 'Arrived');
                const isVerified = lot.qualityStatus === 'Verified' || lot.qualityStatus === 'Assayed Verified';

                return (
                  <tr key={lot.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 pl-6 font-mono font-black text-slate-900">
                      {lot.id}
                    </td>
                    <td className="p-3.5 text-slate-800 font-bold">
                      {lot.farmerName || 'Nashik Valley FPO'}
                    </td>
                    <td className="p-3.5 text-slate-700 font-semibold">
                      {lot.crop}
                    </td>
                    <td className="p-3.5 text-slate-700">
                      {lot.quantityTonnes} tonnes
                    </td>
                    <td className="p-3.5">
                      {isVerified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                          <AlertCircle className="w-3 h-3 text-amber-600" />
                          Farmer Declared
                        </span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <select
                        value={currentMandiStatus}
                        onChange={e => handleStatusChange(lot.id, e.target.value)}
                        className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-800"
                      >
                        {statuses.map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3.5 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedLot(lot)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
                        >
                          View
                        </button>
                        {!isVerified && (
                          <button
                            onClick={() => navigate('/mandi/assaying')}
                            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold"
                          >
                            Verify Quality
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lot Details Modal */}
      {selectedLot && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
            <button
              onClick={() => setSelectedLot(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-black text-slate-900">
              Lot Details — {selectedLot.id}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {selectedLot.farmerName || 'Nashik Valley FPO'}
            </p>

            <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Commodity:</span>
                <strong className="text-slate-900">{selectedLot.crop}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Quantity:</span>
                <strong className="text-slate-900">{selectedLot.quantityTonnes} tonnes</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Declared Grade:</span>
                <strong className="text-slate-900">{selectedLot.grade} ({selectedLot.sizeRange})</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Moisture:</span>
                <strong className="text-slate-900">{selectedLot.moisture}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Quality Status:</span>
                <strong className="text-slate-900">{selectedLot.qualityStatus}</strong>
              </div>
              {selectedLot.assayId && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Assay Certificate:</span>
                  <strong className="text-emerald-700 font-mono">{selectedLot.assayId}</strong>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedLot(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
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
