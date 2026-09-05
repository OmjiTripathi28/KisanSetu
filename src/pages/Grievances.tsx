import React, { useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { useTransaction } from '../context/TransactionContext';
import { Grievance } from '../types';
import {
  AlertTriangle,
  PlusCircle,
  CheckCircle2,
  Clock,
  ShieldAlert,
  FileText,
  Search,
  MessageSquare
} from 'lucide-react';

export const Grievances: React.FC = () => {
  const { t } = useTranslation();
  const { grievances, addGrievance, activeLot } = useTransaction();

  const [modalOpen, setModalOpen] = useState(false);
  const [issueType, setIssueType] = useState<Grievance['issueType']>('Payment delayed');
  const [description, setDescription] = useState('');
  const [newTicketId, setNewTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const ticketId = addGrievance(issueType, description);
    setNewTicketId(ticketId);
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Success Alert */}
      {newTicketId && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between gap-3 text-emerald-900 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold">Grievance Ticket {newTicketId} Registered!</span>
              <p className="text-emerald-700 mt-0.5">
                Assigned to Maharashtra Agri Marketing Conciliation Desk. Status: <strong>Under Review</strong> (Target SLA: 48 hours).
              </p>
            </div>
          </div>
          <button
            onClick={() => setNewTicketId(null)}
            className="text-xs font-bold text-emerald-700 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {t('grievances.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {t('grievances.subtitle')}
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('grievances.create_ticket')}</span>
        </button>
      </div>

      {/* Tickets List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Active Grievance Dossiers
          </h3>
          <span className="text-xs text-slate-400 font-medium">
            {grievances.length} Tickets on Record
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {grievances.map(g => (
            <div key={g.ticketId} className="p-5 hover:bg-slate-50/80 transition-colors space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded">
                    {g.ticketId}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    for Transaction: <strong className="text-slate-800">{g.transactionId}</strong>
                  </span>
                </div>

                <div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      g.status === 'Resolved'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {g.status}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Category: {g.issueType}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {g.description}
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg text-[11px] text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>Resolution Target: {g.resolutionEstimate}</span>
                <span className="font-mono">Logged: {g.createdAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* File Grievance Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h3 className="text-base font-bold text-slate-900">
                {t('grievances.create_ticket')}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Transaction / Lot
                </label>
                <input
                  type="text"
                  readOnly
                  value={`#${activeLot.id} — Onion 10 tonnes`}
                  className="w-full text-xs font-mono font-bold text-slate-600 bg-slate-100 p-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t('grievances.issue_type')} *
                </label>
                <select
                  value={issueType}
                  onChange={e => setIssueType(e.target.value as any)}
                  className="w-full text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Payment delayed">Payment delayed</option>
                  <option value="Quality dispute">Quality dispute</option>
                  <option value="Quantity dispute">Quantity dispute</option>
                  <option value="Logistics issue">Logistics issue</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t('grievances.description')} *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe the discrepancy, delay, or dispute with evidence..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full text-xs text-slate-800 p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-xs"
                >
                  {t('grievances.submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
