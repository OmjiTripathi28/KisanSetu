import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { Grievance } from '../../types';
import {
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  UserCheck,
  Building,
  Eye,
  X
} from 'lucide-react';

export const MandiGrievances: React.FC = () => {
  const { t } = useTranslation();
  const { grievances, updateGrievanceStatus } = useTransaction();

  const [selectedTicket, setSelectedTicket] = useState<Grievance | null>(null);
  const [assignModalTicket, setAssignModalTicket] = useState<Grievance | null>(null);
  const [mediatorName, setMediatorName] = useState('Shri Sanjay Gaikwad (APMC Senior Inspector)');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const statuses: Grievance['status'][] = ['Open', 'Under Review', 'Resolved', 'Closed'];

  const handleStatusChange = (ticketId: string, newStatus: Grievance['status']) => {
    updateGrievanceStatus(ticketId, newStatus);
    setToastMessage(`Grievance ${ticketId} status updated to: ${newStatus}`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignModalTicket) return;

    handleStatusChange(assignModalTicket.ticketId, 'Under Review');
    setAssignModalTicket(null);
    setToastMessage(`Mediator assigned: ${mediatorName} for Ticket ${assignModalTicket.ticketId}`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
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
          APMC Grievance & Conciliation Desk
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Institutional dispute redressal, mediation assignment, and statutory reconciliation under APMC charter.
        </p>
      </div>

      {/* Grievances List */}
      <div className="space-y-4">
        {grievances.map(ticket => (
          <div
            key={ticket.ticketId}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black bg-slate-100 text-slate-900 px-2 py-0.5 rounded">
                  {ticket.ticketId}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  Lot: <strong>{ticket.transactionId}</strong>
                </span>
                {ticket.raisedBy && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                    Raised by {ticket.raisedBy}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 font-bold">Status:</span>
                <select
                  value={ticket.status}
                  onChange={e => handleStatusChange(ticket.ticketId, e.target.value as Grievance['status'])}
                  className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-800"
                >
                  {statuses.map(s => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-rose-700 mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                <span>Issue: {ticket.issueType}</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {ticket.description}
              </p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Mediator</span>
                <span className="font-bold text-slate-800">{ticket.assignedMediator || 'Pimpalgaon APMC Conciliation Desk'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAssignModalTicket(ticket)}
                  className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-xs font-bold transition-colors"
                >
                  Assign Mediator
                </button>
                <button
                  onClick={() => setSelectedTicket(ticket)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Assign Mediator Modal */}
      {assignModalTicket && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
            <button
              onClick={() => setAssignModalTicket(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-black text-slate-900">
              Assign APMC Conciliation Officer
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ticket {assignModalTicket.ticketId} • {assignModalTicket.issueType}
            </p>

            <form onSubmit={handleAssignSubmit} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Designated Officer *
                </label>
                <select
                  value={mediatorName}
                  onChange={e => setMediatorName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                >
                  <option value="Shri Sanjay Gaikwad (APMC Senior Inspector)">
                    Shri Sanjay Gaikwad (APMC Senior Inspector)
                  </option>
                  <option value="Dr. Anita Patil (Chief Quality Assayer)">
                    Dr. Anita Patil (Chief Quality Assayer)
                  </option>
                  <option value="Shri V. R. Shinde (APMC Legal Conciliator)">
                    Shri V. R. Shinde (APMC Legal Conciliator)
                  </option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAssignModalTicket(null)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-xl shadow-md"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 border border-slate-200">
            <button
              onClick={() => setSelectedTicket(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-black text-slate-900">
              Dispute Dossier — {selectedTicket.ticketId}
            </h3>

            <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Transaction Lot:</span>
                <strong className="text-slate-900">{selectedTicket.transactionId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Raised By:</span>
                <strong className="text-slate-900">{selectedTicket.raisedBy || 'Buyer'}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Issue Category:</span>
                <strong className="text-rose-700">{selectedTicket.issueType}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Status:</span>
                <strong className="text-slate-900">{selectedTicket.status}</strong>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block mb-1">Description:</span>
                <p className="text-slate-800 font-medium">{selectedTicket.description}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedTicket(null)}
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
