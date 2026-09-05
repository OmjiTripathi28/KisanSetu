import React, { useState } from 'react';
import { useTransaction } from '../../context/TransactionContext';
import { Lot } from '../../types';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  XCircle,
  X,
  FlaskConical
} from 'lucide-react';

export const QualityAssaying: React.FC = () => {
  const { lots, verifyLotQuality } = useTransaction();

  // Tabs: Pending | In Progress | Verified | Rejected
  const [activeTab, setActiveTab] = useState<'pending' | 'in_progress' | 'verified' | 'rejected'>('pending');

  // Assaying Modal
  const [assayLot, setAssayLot] = useState<Lot | null>(null);
  const [grade, setGrade] = useState('Grade A');
  const [size, setSize] = useState('50–70 mm');
  const [moisture, setMoisture] = useState('11.8%');
  const [damage, setDamage] = useState('3.2%');
  const [otherParams, setOtherParams] = useState('Firm bulb, uniform color, low sprouting risk');
  const [assayNotes, setAssayNotes] = useState('Complies with AGMARK Grade A specifications for direct retail distribution.');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleOpenAssaying = (lot: Lot) => {
    setAssayLot(lot);
    setGrade(lot.grade || 'Grade A');
    setSize(lot.sizeRange || '50–70 mm');
    setMoisture(lot.moisture || '12%');
    setDamage(lot.visibleDamage || '<5%');
  };

  const handleVerifyQuality = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assayLot) return;

    verifyLotQuality(assayLot.id, {
      grade,
      size,
      moisture,
      damage,
      otherParams,
      notes: assayNotes
    });

    setAssayLot(null);
    setSuccessToast(`Quality Verified! Certificate ASSAY-2026-8842 issued for Lot ${assayLot.id}. Synchronized across Farmer and Buyer dashboards.`);
    setActiveTab('verified');
    setTimeout(() => setSuccessToast(null), 5000);
  };

  const pendingLots = lots.filter(
    l => l.qualityStatus !== 'Verified' && l.qualityStatus !== 'Assayed Verified'
  );
  const verifiedLots = lots.filter(
    l => l.qualityStatus === 'Verified' || l.qualityStatus === 'Assayed Verified'
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Toast */}
      {successToast && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-600 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <div className="text-xs font-bold leading-snug">{successToast}</div>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Quality Assaying & Certification Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Authorized APMC grading, lab testing, moisture measurement and electronic quality verification.
        </p>
      </div>

      {/* 4 Tabs: Pending | In Progress | Verified | Rejected */}
      <div className="flex border-b border-slate-200 gap-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'pending'
              ? 'border-amber-600 text-amber-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Pending Assaying</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800">
            {pendingLots.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('in_progress')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'in_progress'
              ? 'border-blue-600 text-blue-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>In Progress</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-800">
            2
          </span>
        </button>

        <button
          onClick={() => setActiveTab('verified')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'verified'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Verified Certificates</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
            {verifiedLots.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('rejected')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'rejected'
              ? 'border-rose-600 text-rose-800'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <XCircle className="w-4 h-4" />
          <span>Rejected / Below Grade</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-800">
            0
          </span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingLots.map(lot => (
            <div
              key={lot.id}
              className="bg-white border-2 border-amber-300 rounded-2xl p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-black text-sm shrink-0">
                    {lot.crop.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black bg-slate-100 px-2 py-0.5 rounded text-slate-900">
                        Lot ID: {lot.id}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                        Farmer Declared
                      </span>
                    </div>
                    <h3 className="text-base font-black text-slate-900 mt-1">
                      {lot.farmerName || 'Nashik Valley FPO'} • {lot.quantityTonnes} tonnes {lot.crop}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenAssaying(lot)}
                  className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <FlaskConical className="w-4 h-4" />
                  <span>Perform Assaying</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Declared Grade</span>
                  <span className="font-bold text-slate-900">{lot.grade}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Declared Size Range</span>
                  <span className="font-bold text-slate-900">{lot.sizeRange}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Declared Moisture</span>
                  <span className="font-bold text-slate-900">{lot.moisture}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Declared Damage</span>
                  <span className="font-bold text-slate-900">{lot.visibleDamage}</span>
                </div>
              </div>
            </div>
          ))}

          {pendingLots.length === 0 && (
            <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl text-xs text-slate-500">
              No pending produce lots in the queue. All current intake lots have been assayed.
            </div>
          )}
        </div>
      )}

      {activeTab === 'in_progress' && (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl text-xs text-slate-500 space-y-2">
          <FlaskConical className="w-8 h-8 text-blue-500 mx-auto animate-pulse" />
          <p className="font-bold text-slate-800">2 lots currently undergoing laboratory digital spectroscopy</p>
          <p className="text-slate-400">Pimpalgaon APMC Central Grading Laboratory Bay #2</p>
        </div>
      )}

      {activeTab === 'verified' && (
        <div className="space-y-4">
          {verifiedLots.map(lot => (
            <div
              key={lot.id}
              className="bg-white border-2 border-emerald-400 rounded-2xl p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm shrink-0">
                    <ShieldCheck className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black bg-slate-100 px-2 py-0.5 rounded text-slate-900">
                        Lot #{lot.id}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        VERIFIED
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {lot.assayId || 'ASSAY-2026-8842'}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-slate-900 mt-1">
                      {lot.farmerName || 'Nashik Valley FPO'} • {lot.quantityTonnes} tonnes {lot.crop}
                    </h3>
                  </div>
                </div>

                <div className="text-right text-xs text-slate-500">
                  <span>Assayed on: <strong>{lot.assayedDate || '04 Sep 2026'}</strong></span>
                  <span className="block text-[10px] text-emerald-700 font-bold">
                    {lot.assayedBy || 'Pimpalgaon APMC Assaying Lab'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Verified Grade</span>
                  <span className="font-bold text-emerald-900">{lot.grade}</span>
                </div>
                <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Verified Size</span>
                  <span className="font-bold text-emerald-900">{lot.sizeRange}</span>
                </div>
                <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Tested Moisture</span>
                  <span className="font-bold text-emerald-900">{lot.moisture}</span>
                </div>
                <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Visible Damage</span>
                  <span className="font-bold text-emerald-900">{lot.visibleDamage}</span>
                </div>
              </div>

              {lot.assayParameters?.notes && (
                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200">
                  <strong className="block text-[10px] uppercase font-bold text-slate-500">Lab Notes</strong>
                  {lot.assayParameters.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'rejected' && (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl text-xs text-slate-500">
          No lots rejected in today's intake.
        </div>
      )}

      {/* ASSAYING FORM MODAL */}
      {assayLot && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 border border-slate-200">
            <button
              onClick={() => setAssayLot(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-700 mb-1">
              <FlaskConical className="w-4 h-4" />
              <span>APMC Assaying Examination Protocol</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Perform Quality Assaying for Lot {assayLot.id}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Testing {assayLot.quantityTonnes} tonnes {assayLot.crop} submitted by {assayLot.farmerName || 'Nashik Valley FPO'}.
            </p>

            <form onSubmit={handleVerifyQuality} className="space-y-4 mt-5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Lot ID
                  </label>
                  <input
                    type="text"
                    disabled
                    value={assayLot.id}
                    className="w-full p-2.5 bg-slate-100 border border-slate-300 rounded-xl font-mono font-bold text-slate-700"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Commodity
                  </label>
                  <input
                    type="text"
                    disabled
                    value={assayLot.crop}
                    className="w-full p-2.5 bg-slate-100 border border-slate-300 rounded-xl font-bold text-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Certified Grade (A / B / C) *
                  </label>
                  <select
                    value={grade}
                    onChange={e => setGrade(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                  >
                    <option value="Grade A">Grade A (Premium Quality)</option>
                    <option value="Grade B">Grade B (Standard Commercial)</option>
                    <option value="Grade C">Grade C (Processing Grade)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Calibrated Size Specification *
                  </label>
                  <input
                    type="text"
                    required
                    value={size}
                    onChange={e => setSize(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="50–70 mm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Measured Moisture (%) *
                  </label>
                  <input
                    type="text"
                    required
                    value={moisture}
                    onChange={e => setMoisture(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="11.8%"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                    Visible Damage (%) *
                  </label>
                  <input
                    type="text"
                    required
                    value={damage}
                    onChange={e => setDamage(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                    placeholder="3.2%"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Other Lab Parameters
                </label>
                <input
                  type="text"
                  value={otherParams}
                  onChange={e => setOtherParams(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
                  placeholder="Skin integrity, color uniformity, pungency index..."
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">
                  Assay Notes & Certification Remarks
                </label>
                <textarea
                  rows={2}
                  value={assayNotes}
                  onChange={e => setAssayNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
                  placeholder="Official observations, compliance statement..."
                />
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-[11px]">
                <strong>Certification Outcome:</strong> Submitting will generate electronic assay certificate{' '}
                <span className="font-mono font-bold">ASSAY-2026-8842</span> and immediately update this lot to{' '}
                <strong className="text-emerald-800">VERIFIED</strong> across Farmer, Buyer, and Mandi screens.
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAssayLot(null)}
                  className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Quality</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
