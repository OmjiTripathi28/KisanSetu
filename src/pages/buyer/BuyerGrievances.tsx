import React, { useState } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { useTransaction } from '../../context/TransactionContext';
import { Grievance } from '../../types';
import {
  AlertTriangle,
  PlusCircle,
  Clock,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Building,
  Upload,
  X
} from 'lucide-react';

export const BuyerGrievances: React.FC = () => {
  const { t } = useTranslation();
  const { grievances, addGrievance, deals, activeDeal } = useTransaction();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dealId, setDealId] = useState(activeDeal.id);
  const [issueType, setIssueType] = useState<Grievance['issueType']>('Quality mismatch');
  const [description, setDescription] = useState('');
  const [evidenceRef, setEvidenceRef] = useState('Lot KS-ON-1048 delivery inspection report');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      alert('Please enter a description for the grievance.');
      return;
    }

    const ticketId = addGrievance(issueType, description, 'Buyer', dealId, evidenceRef);
    setIsModalOpen(false);
    setDescription('');
    setSuccessToast(`Grievance ${ticketId} raised successfully! Assigned to Pimpalgaon APMC conciliation desk.`);
    setTimeout(() => setSuccessToast(null), 4500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Success Toast */}
      {successToast && (
        <div className="fixed top-16 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Buyer Dispute Resolution & Grievances
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            File structured grievance tickets for APMC mediation and digital settlement resolution.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Raise Grievance</span>
        </button>
      </div>

      {/* Grievances List */}
      <div className="space-y-4">
        {grievances.map(ticket => (
          <div
            key={ticket.ticketId}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                  {ticket.ticketId}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  Deal: {ticket.dealId || ticket.transactionId}
                </span>
                {ticket.raisedBy && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                    Raised by {ticket.raisedBy}
                  </span>
                )}
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                  ticket.status === 'Resolved' || ticket.status === 'Closed'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : ticket.status === 'Under Review'
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}
              >
                {ticket.status}
              </span>
            </div>

            <div>
              <div className="text-xs font-bold text-rose-700 mb-1">
                {ticket.issueType}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {ticket.description}
              </p>
            </div>

            {ticket.resolutionEstimate && (
              <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-slate-600 border border-slate-200 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-bold text-[10px] uppercase">
                    Conciliation Status ({ticket.assignedMediator || 'Pimpalgaon APMC Mediation Officer'})
                  </strong>
                  {ticket.resolutionEstimate}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* RAISE GRIEVANCE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase text-rose-600 mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span>Official Dispute Filing</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Raise Commercial Grievance
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tickets are reviewed by Pimpalgaon APMC Conciliation Desk with a 48h resolution SLA.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 mt-5 text-xs">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Deal ID *
                </label>
                <select
                  value={dealId}
                  onChange={e => setDealId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                >
                  {deals.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.id} ({d.farmerName} • {d.commodity})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Issue Type *
                </label>
                <select
                  value={issueType}
                  onChange={e => setIssueType(e.target.value as Grievance['issueType'])}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                >
                  <option value="Quality mismatch">Quality mismatch</option>
                  <option value="Quantity mismatch">Quantity mismatch</option>
                  <option value="Delivery issue">Delivery issue</option>
                  <option value="Payment issue">Payment issue</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Description of Dispute *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Detailed discrepancy report, observed condition vs declared specifications..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Evidence / Reference Document
                </label>
                <input
                  type="text"
                  value={evidenceRef}
                  onChange={e => setEvidenceRef(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-900"
                  placeholder="e.g. Weighbridge slip WB-2026-9901, packhouse lab report..."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Raise Grievance</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
